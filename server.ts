import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import multer from 'multer';
import { z } from 'zod';
import { and, asc, count, desc, eq, isNotNull, isNull } from 'drizzle-orm';
import { db } from './src/db/index.ts';
import {
  activityLog,
  adminUsers,
  cmsEnquiries,
  mediaLibrary,
  pages,
  passwordResets,
  revisionHistory,
  sections,
  siteSettings,
} from './src/db/schema.ts';
import { runCmsSeed } from './src/db/seed.ts';
import {
  hashPassword,
  hashResetToken,
  requireAuth,
  requireSuperAdmin,
  safeEqualString,
  signSessionToken,
  verifyPassword,
  type AuthRequest,
} from './src/middleware/auth.ts';
import { sanitizeSafeUrl, slugifyTitle } from './src/lib/cmsTypes.ts';

const PORT = Number(process.env['PORT'] || 3000);
const isProduction = process.env['NODE_ENV'] === 'production';

// Lazy, single-flight auto-seed so first request initializes PostgreSQL without eager startup probes
let seedPromise: Promise<void> | null = null;
async function ensureSeeded(): Promise<void> {
  if (!seedPromise) {
    seedPromise = runCmsSeed(false)
      .then(() => undefined)
      .catch((err) => {
        seedPromise = null;
        throw err;
      });
  }
  return seedPromise;
}

// Track live revalidation listeners for SSE instant updates (optional real-time push)
const liveClients = new Set<Response>();
function broadcastRevalidation(payload: { version: number; path: string; tag: string; at: string }) {
  const data = `data: ${JSON.stringify(payload)}\n\n`;
  for (const client of liveClients) {
    try {
      client.write(data);
    } catch {
      liveClients.delete(client);
    }
  }
}

async function logActivity(
  action: string,
  entityType: string,
  entityTitle: string,
  actorEmail: string
) {
  try {
    await db.insert(activityLog).values({ action, entityType, entityTitle, actorEmail });
  } catch (err) {
    console.error('Activity log insert failed:', err);
  }
}

async function saveRevision(
  entityType: 'page' | 'section' | 'settings',
  entityId: number,
  label: string,
  snapshotJson: Record<string, unknown>,
  authorEmail: string
) {
  try {
    await db.insert(revisionHistory).values({
      entityType,
      entityId,
      label,
      snapshotJson,
      authorEmail,
    });
  } catch (err) {
    console.error('Revision save failed:', err);
  }
}

async function bumpPublishVersion(pathChanged: string, tag: string, actorEmail: string) {
  const [settingsRow] = await db.select().from(siteSettings).where(eq(siteSettings.siteKey, 'default')).limit(1);
  const nextVersion = (settingsRow?.publishVersion ?? 0) + 1;
  const now = new Date();
  if (settingsRow) {
    await db
      .update(siteSettings)
      .set({ publishVersion: nextVersion, lastPublishedAt: now, updatedAt: now })
      .where(eq(siteSettings.id, settingsRow.id));
  }
  broadcastRevalidation({
    version: nextVersion,
    path: pathChanged,
    tag,
    at: now.toISOString(),
  });
  await logActivity(`Published live (${pathChanged})`, 'revalidate', tag, actorEmail);
  return { version: nextVersion, revalidatedAt: now.toISOString(), path: pathChanged, tag };
}

function sanitizeSvg(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript:/gi, '')
    .replace(/<foreignObject\b[^<]*(?:(?!<\/foreignObject>)<[^<]*)*<\/foreignObject>/gi, '');
}

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'video/mp4',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 }, // 8 MB max per asset
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(new Error('Unsupported file format. Allowed: JPG, PNG, WebP, SVG, MP4.'));
      return;
    }
    cb(null, true);
  },
});

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '10mb' }));

// Global no-store for API routes so CMS updates reflect immediately
app.use('/api', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  next();
});

// ==================== PUBLIC REAL-TIME STREAM ====================
app.get('/api/public/events', (req, res) => {
  if (process.env['VERCEL']) {
    res.status(204).end();
    return;
  }
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();
  res.write(`data: ${JSON.stringify({ connected: true })}\n\n`);
  liveClients.add(res);
  const keepAlive = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(keepAlive);
      liveClients.delete(res);
    }
  }, 25000);
  req.on('close', () => {
    clearInterval(keepAlive);
    liveClients.delete(res);
  });
});

// ==================== PUBLIC CMS READ ====================
app.get('/api/public/site', async (req, res) => {
  try {
    await ensureSeeded();
    const isPreview = req.query['preview'] === '1';

    const [settingsRow] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.siteKey, 'default'))
      .limit(1);

    const allPages = await db
      .select()
      .from(pages)
      .orderBy(asc(pages.navOrder), asc(pages.id));

    const visiblePages = isPreview ? allPages : allPages.filter((p) => p.isPublished);

    const allSections = await db
      .select()
      .from(sections)
      .orderBy(asc(sections.orderIndex), asc(sections.id));

    const mappedSections = allSections
      .filter((s) => (isPreview ? true : s.isVisible))
      .map((s) => ({
        id: s.id,
        pageId: s.pageId,
        sectionKey: s.sectionKey,
        sectionType: s.sectionType,
        title: s.title,
        orderIndex: s.orderIndex,
        isVisible: s.isVisible,
        // Live public website serves publishedContentJson; split preview serves working draft contentJson
        contentJson: isPreview ? s.contentJson : (s.publishedContentJson ?? s.contentJson),
        styleJson: s.styleJson,
        isDirty: s.isDirty,
        updatedAt: s.updatedAt,
        createdAt: s.createdAt,
      }));

    res.json({
      settings: settingsRow ?? null,
      pages: visiblePages,
      sections: mappedSections,
      version: settingsRow?.publishVersion ?? 1,
      preview: isPreview,
    });
  } catch (error) {
    console.error('Failed to load public site data:', error);
    res.status(500).json({ error: 'Unable to load website content.' });
  }
});

// Public enquiries form submission
app.post('/api/public/enquiries', async (req, res) => {
  const schema = z.object({
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(160),
    phone: z.string().trim().min(6).max(40),
    program: z.string().trim().min(2).max(140),
    message: z.string().trim().max(1500).optional().default(''),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please provide valid contact details.' });
    return;
  }
  try {
    const [row] = await db.insert(cmsEnquiries).values(parsed.data).returning();
    await logActivity('Submitted enquiry', 'enquiry', `${parsed.data.fullName} · ${parsed.data.program}`, 'visitor');
    res.status(201).json({ enquiry: { id: row?.id } });
  } catch (error) {
    console.error('Enquiry insert failed:', error);
    res.status(500).json({ error: 'Could not save your enquiry right now.' });
  }
});

// Public media serving for DB-persisted uploads
app.get('/api/media/file/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).send('Invalid asset id');
    return;
  }
  try {
    const [asset] = await db.select().from(mediaLibrary).where(eq(mediaLibrary.id, id)).limit(1);
    if (!asset || !asset.dataBase64) {
      res.status(404).send('Asset not found');
      return;
    }
    const buffer = Buffer.from(asset.dataBase64, 'base64');
    res.setHeader('Content-Type', asset.mimeType || 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    if (asset.mimeType === 'image/svg+xml') {
      res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; sandbox");
    }
    res.send(buffer);
  } catch (error) {
    console.error('Media file read failed:', error);
    res.status(500).send('Failed to serve asset');
  }
});

// ==================== AUTH ROUTES ====================
app.get('/api/auth/status', async (_req, res) => {
  try {
    const pwAdmins = await db
      .select({ value: count() })
      .from(adminUsers)
      .where(isNotNull(adminUsers.passwordHash));
    const totalAdmins = await db.select({ value: count() }).from(adminUsers);
    res.json({
      hasPasswordAdmin: (pwAdmins[0]?.value ?? 0) > 0,
      hasAnyAdmin: (totalAdmins[0]?.value ?? 0) > 0,
      passcodeConfigured: Boolean(process.env['CMS_ADMIN_PASSCODE']?.trim()),
    });
  } catch (error) {
    console.error('Auth status failed:', error);
    res.status(500).json({ error: 'Unable to check authentication status.' });
  }
});

// One-time password admin claim/bootstrap (locked once any password admin exists or env passcode is set)
app.post('/api/auth/setup', async (req, res) => {
  const schema = z.object({
    email: z.string().trim().email().max(160),
    displayName: z.string().trim().min(2).max(100),
    password: z.string().min(8).max(128),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Enter a valid email, name, and password (8+ characters).' });
    return;
  }
  try {
    if (process.env['CMS_ADMIN_PASSCODE']?.trim()) {
      res.status(403).json({ error: 'Admin access is already configured via server secrets.' });
      return;
    }
    const existingPw = await db
      .select({ value: count() })
      .from(adminUsers)
      .where(isNotNull(adminUsers.passwordHash));
    if ((existingPw[0]?.value ?? 0) > 0) {
      res.status(409).json({ error: 'An admin password has already been claimed. Please sign in.' });
      return;
    }
    const email = parsed.data.email.toLowerCase();
    const uid = `local_${crypto.randomUUID()}`;
    const pwHash = hashPassword(parsed.data.password);
    const [user] = await db
      .insert(adminUsers)
      .values({
        uid,
        email,
        displayName: parsed.data.displayName,
        role: 'super_admin',
        passwordHash: pwHash,
        lastLoginAt: new Date(),
      })
      .onConflictDoUpdate({
        target: adminUsers.email,
        set: {
          passwordHash: pwHash,
          displayName: parsed.data.displayName,
          role: 'super_admin',
          lastLoginAt: new Date(),
        },
      })
      .returning();

    await ensureSeeded();
    const token = signSessionToken(user!.uid, user!.email);
    await logActivity('Claimed initial Super Admin password', 'auth', user!.email, user!.email);
    res.status(201).json({
      token,
      user: {
        id: user!.id,
        uid: user!.uid,
        email: user!.email,
        displayName: user!.displayName,
        role: user!.role,
      },
    });
  } catch (error) {
    console.error('Admin setup failed:', error);
    res.status(500).json({ error: 'Could not complete admin setup.' });
  }
});

// Email / password login (or env CMS_ADMIN_PASSCODE override)
app.post('/api/auth/login', async (req, res) => {
  const schema = z.object({
    email: z.string().trim().email().max(160),
    password: z.string().min(1).max(128),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter both a valid email and password.' });
    return;
  }
  try {
    const email = parsed.data.email.toLowerCase();
    const envPasscode = process.env['CMS_ADMIN_PASSCODE']?.trim();

    if (envPasscode && safeEqualString(parsed.data.password, envPasscode)) {
      const uid = `env_${crypto.createHash('sha256').update(email).digest('hex').slice(0, 16)}`;
      const [user] = await db
        .insert(adminUsers)
        .values({
          uid,
          email,
          displayName: email.split('@')[0] || 'Super Admin',
          role: 'super_admin',
          lastLoginAt: new Date(),
        })
        .onConflictDoUpdate({
          target: adminUsers.email,
          set: { lastLoginAt: new Date() },
        })
        .returning();
      await ensureSeeded();
      const token = signSessionToken(user!.uid, user!.email);
      res.json({
        token,
        user: {
          id: user!.id,
          uid: user!.uid,
          email: user!.email,
          displayName: user!.displayName,
          role: user!.role,
        },
      });
      return;
    }

    const [user] = await db
      .select()
      .from(adminUsers)
      .where(eq(adminUsers.email, email))
      .limit(1);

    if (!user || !user.passwordHash || !verifyPassword(parsed.data.password, user.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    await db.update(adminUsers).set({ lastLoginAt: new Date() }).where(eq(adminUsers.id, user.id));
    await ensureSeeded();
    const token = signSessionToken(user.uid, user.email);
    await logActivity('Signed in', 'auth', user.email, user.email);
    res.json({
      token,
      user: {
        id: user.id,
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login failed:', error);
    res.status(500).json({ error: 'Sign-in failed. Please try again.' });
  }
});

// Forgot password flow (records hashed reset token without leaking account existence)
app.post('/api/auth/forgot-password', async (req, res) => {
  const schema = z.object({ email: z.string().trim().email().max(160) });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Enter a valid email address.' });
    return;
  }
  try {
    const email = parsed.data.email.toLowerCase();
    const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1);
    if (user) {
      const rawToken = crypto.randomBytes(24).toString('hex');
      await db.insert(passwordResets).values({
        email,
        tokenHash: hashResetToken(rawToken),
        expiresAt: new Date(Date.now() + 1000 * 60 * 60),
      });
      await logActivity('Password reset requested', 'auth', email, email);
    }
    res.json({
      message:
        'If that email is registered with an admin password, a reset request has been logged. Use Google Sign-In or contact your Super Admin to complete password reset.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ error: 'Could not process reset request.' });
  }
});

// Reset password via token
app.post('/api/auth/reset-password', async (req, res) => {
  const schema = z.object({
    email: z.string().trim().email(),
    token: z.string().min(10),
    newPassword: z.string().min(8).max(128),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Valid email, reset token, and 8+ character password are required.' });
    return;
  }
  try {
    const email = parsed.data.email.toLowerCase();
    const tokenHash = hashResetToken(parsed.data.token.trim());
    const [record] = await db
      .select()
      .from(passwordResets)
      .where(
        and(
          eq(passwordResets.email, email),
          eq(passwordResets.tokenHash, tokenHash),
          isNull(passwordResets.usedAt)
        )
      )
      .limit(1);
    if (!record || record.expiresAt.getTime() < Date.now()) {
      res.status(400).json({ error: 'Reset token is invalid or expired.' });
      return;
    }
    await db
      .update(adminUsers)
      .set({ passwordHash: hashPassword(parsed.data.newPassword) })
      .where(eq(adminUsers.email, email));
    await db.update(passwordResets).set({ usedAt: new Date() }).where(eq(passwordResets.id, record.id));
    res.json({ ok: true });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({ error: 'Could not reset password.' });
  }
});

app.get('/api/auth/me', requireAuth, async (req: AuthRequest, res) => {
  await ensureSeeded();
  res.json({ user: req.adminUser });
});

// ==================== ADMIN DASHBOARD OVERVIEW ====================
app.get('/api/admin/overview', requireAuth, async (_req: AuthRequest, res) => {
  try {
    await ensureSeeded();
    const [pageCount] = await db.select({ value: count() }).from(pages);
    const [sectionCount] = await db.select({ value: count() }).from(sections);
    const [mediaCount] = await db.select({ value: count() }).from(mediaLibrary);
    const [draftPages] = await db
      .select({ value: count() })
      .from(pages)
      .where(eq(pages.isPublished, false));
    const [dirtySections] = await db
      .select({ value: count() })
      .from(sections)
      .where(eq(sections.isDirty, true));
    const [settingsRow] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.siteKey, 'default'))
      .limit(1);
    const recentActivity = await db
      .select()
      .from(activityLog)
      .orderBy(desc(activityLog.createdAt))
      .limit(12);
    const recentEnquiries = await db
      .select()
      .from(cmsEnquiries)
      .orderBy(desc(cmsEnquiries.createdAt))
      .limit(10);

    res.json({
      stats: {
        totalPages: pageCount?.value ?? 0,
        totalSections: sectionCount?.value ?? 0,
        totalMedia: mediaCount?.value ?? 0,
        draftsPending: (draftPages?.value ?? 0) + (dirtySections?.value ?? 0),
        lastPublishedAt: settingsRow?.lastPublishedAt ?? null,
        publishVersion: settingsRow?.publishVersion ?? 1,
      },
      recentActivity,
      recentEnquiries,
    });
  } catch (error) {
    console.error('Overview fetch failed:', error);
    res.status(500).json({ error: 'Unable to load dashboard stats.' });
  }
});

// Team management (Super Admin only)
app.get('/api/admin/team', requireAuth, requireSuperAdmin, async (_req, res) => {
  try {
    const users = await db
      .select({
        id: adminUsers.id,
        uid: adminUsers.uid,
        email: adminUsers.email,
        displayName: adminUsers.displayName,
        role: adminUsers.role,
        lastLoginAt: adminUsers.lastLoginAt,
        createdAt: adminUsers.createdAt,
      })
      .from(adminUsers)
      .orderBy(asc(adminUsers.id));
    res.json({ users });
  } catch (error) {
    console.error('Team fetch failed:', error);
    res.status(500).json({ error: 'Unable to load team members.' });
  }
});

app.post('/api/admin/team', requireAuth, requireSuperAdmin, async (req: AuthRequest, res) => {
  const schema = z.object({
    email: z.string().trim().email().max(160),
    displayName: z.string().trim().min(2).max(100),
    role: z.enum(['super_admin', 'editor']),
    password: z.string().min(8).max(128).optional().or(z.literal('')),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Provide a valid email, name, role, and optional 8+ char password.' });
    return;
  }
  try {
    const email = parsed.data.email.toLowerCase();
    const passwordHash = parsed.data.password ? hashPassword(parsed.data.password) : null;
    const [created] = await db
      .insert(adminUsers)
      .values({
        uid: `invite_${crypto.randomUUID()}`,
        email,
        displayName: parsed.data.displayName,
        role: parsed.data.role,
        passwordHash,
      })
      .onConflictDoUpdate({
        target: adminUsers.email,
        set: {
          displayName: parsed.data.displayName,
          role: parsed.data.role,
          ...(passwordHash ? { passwordHash } : {}),
        },
      })
      .returning({
        id: adminUsers.id,
        uid: adminUsers.uid,
        email: adminUsers.email,
        displayName: adminUsers.displayName,
        role: adminUsers.role,
        lastLoginAt: adminUsers.lastLoginAt,
        createdAt: adminUsers.createdAt,
      });
    await logActivity(`Added team member (${parsed.data.role})`, 'team', email, req.adminUser!.email);
    res.status(201).json({ user: created });
  } catch (error) {
    console.error('Team invite failed:', error);
    res.status(500).json({ error: 'Could not save team member.' });
  }
});

app.delete('/api/admin/team/:id', requireAuth, requireSuperAdmin, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid user ID.' });
    return;
  }
  if (req.adminUser!.id === id) {
    res.status(400).json({ error: 'You cannot remove your own account.' });
    return;
  }
  try {
    const [deleted] = await db.delete(adminUsers).where(eq(adminUsers.id, id)).returning();
    if (!deleted) {
      res.status(404).json({ error: 'Team member not found.' });
      return;
    }
    await logActivity('Removed team member', 'team', deleted.email, req.adminUser!.email);
    res.json({ ok: true });
  } catch (error) {
    console.error('Team delete failed:', error);
    res.status(500).json({ error: 'Could not remove team member.' });
  }
});

// ==================== PAGES API ====================
app.get('/api/pages', requireAuth, async (req, res) => {
  try {
    await ensureSeeded();
    const search = String(req.query['q'] ?? '').trim().toLowerCase();
    const rows = await db.select().from(pages).orderBy(asc(pages.navOrder), asc(pages.id));
    const secRows = await db.select().from(sections);

    const enriched = rows
      .filter((p) =>
        search
          ? p.title.toLowerCase().includes(search) || p.slug.toLowerCase().includes(search)
          : true
      )
      .map((p) => {
        const pSecs = secRows.filter((s) => s.pageId === p.id);
        return {
          ...p,
          sectionCount: pSecs.length,
          dirtyCount: pSecs.filter((s) => s.isDirty).length,
        };
      });
    res.json({ pages: enriched });
  } catch (error) {
    console.error('Pages list failed:', error);
    res.status(500).json({ error: 'Failed to load pages.' });
  }
});

app.get('/api/pages/:id', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid page ID.' });
    return;
  }
  try {
    const [page] = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
    if (!page) {
      res.status(404).json({ error: 'Page not found.' });
      return;
    }
    const pageSections = await db
      .select()
      .from(sections)
      .where(eq(sections.pageId, id))
      .orderBy(asc(sections.orderIndex), asc(sections.id));
    res.json({ page, sections: pageSections });
  } catch (error) {
    console.error('Page fetch failed:', error);
    res.status(500).json({ error: 'Failed to load page.' });
  }
});

app.post('/api/pages', requireAuth, async (req: AuthRequest, res) => {
  const schema = z.object({
    title: z.string().trim().min(1).max(120),
    slug: z.string().trim().optional(),
    metaTitle: z.string().trim().max(160).optional().default(''),
    metaDescription: z.string().trim().max(320).optional().default(''),
    bannerImage: z.string().trim().max(500).optional().default(''),
    isPublished: z.boolean().optional().default(false),
    showInNavbar: z.boolean().optional().default(true),
    navGroup: z.string().trim().max(60).nullable().optional(),
    template: z.enum(['blank', 'landing', 'program', 'events']).optional().default('blank'),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please provide a valid page title.' });
    return;
  }
  try {
    const slug = parsed.data.slug
      ? parsed.data.slug.startsWith('/')
        ? parsed.data.slug.toLowerCase().replace(/[^a-z0-9/-]/g, '-')
        : slugifyTitle(parsed.data.slug)
      : slugifyTitle(parsed.data.title);

    const existing = await db.select().from(pages).where(eq(pages.slug, slug)).limit(1);
    if (existing.length > 0) {
      res.status(409).json({ error: `A page with URL slug "${slug}" already exists.` });
      return;
    }

    const allPages = await db.select({ value: count() }).from(pages);
    const [created] = await db
      .insert(pages)
      .values({
        title: parsed.data.title,
        slug,
        metaTitle: parsed.data.metaTitle || `${parsed.data.title} | SIMS College of Physiotherapy`,
        metaDescription: parsed.data.metaDescription,
        bannerImage: sanitizeSafeUrl(parsed.data.bannerImage, ''),
        isPublished: parsed.data.isPublished,
        showInNavbar: parsed.data.showInNavbar,
        navOrder: (allPages[0]?.value ?? 0) + 1,
        navGroup: parsed.data.navGroup ?? null,
        template: parsed.data.template,
      })
      .returning();

    // Seed starter sections based on chosen template
    const starterByTemplate: Record<string, Array<{ sectionType: string; title: string; contentJson: Record<string, unknown>; styleJson: Record<string, string> }>> = {
      blank: [],
      landing: [
        {
          sectionType: 'hero_carousel',
          title: 'Hero Banner',
          contentJson: {
            slides: [
              {
                id: 's1',
                kicker: 'SIMS College of Physiotherapy',
                title: parsed.data.title,
                titleAccent: parsed.data.title.split(' ').slice(-1)[0] || parsed.data.title,
                subtitle: parsed.data.metaDescription || 'Empowering movement and evidence-based physiotherapy education.',
                image: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg',
                imageCaption: parsed.data.title,
                ctaLabel: 'Admissions Enquiry',
                ctaUrl: '/admissions',
                ctaOpenNewTab: false,
              },
            ],
            metrics: [],
          },
          styleJson: { background: 'forest', spacing: 'normal', alignment: 'left' },
        },
        {
          sectionType: 'split_feature',
          title: 'Overview Split Section',
          contentJson: {
            kicker: 'Overview',
            heading: `About ${parsed.data.title}`,
            subheading: 'Clinical excellence and academic leadership since 1996.',
            body: 'Edit this text inside the Visual Section Editor to craft your page story.',
            bullets: ['Affiliated to Dr. NTRUHS', 'Hands-on clinical training', 'Modern diagnostic labs'],
            image: '/assets/sims/physio/a1e99abe6f9092f5c532cee7724031da.jpg',
            imageCaption: parsed.data.title,
            imagePosition: 'right',
            buttonLabel: 'Explore Programs',
            buttonUrl: '/programs',
            buttonOpenNewTab: false,
          },
          styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
        },
        {
          sectionType: 'cta_banner',
          title: 'Admissions CTA',
          contentJson: {
            kicker: 'Get in Touch',
            heading: 'Ready to Learn More?',
            subtitle: 'Connect with our admissions desk for schedules, eligibility, and campus visits.',
            primaryLabel: 'Contact Campus',
            primaryUrl: '/contact',
            secondaryLabel: 'View Programs',
            secondaryUrl: '/programs',
            openNewTab: false,
          },
          styleJson: { background: 'forest', spacing: 'compact', alignment: 'center' },
        },
      ],
      program: [
        {
          sectionType: 'split_feature',
          title: 'Program Overview',
          contentJson: {
            kicker: 'Academic Program',
            heading: parsed.data.title,
            subheading: 'Structured theory paired with intensive hospital postings.',
            body: 'Customize curriculum highlights, duration, and clinical training details.',
            bullets: ['Supervised clinical rotations', 'Evidence-based curriculum', 'Expert faculty mentorship'],
            image: '/assets/sims/physio/9cd7152f940b479bc52487ea73e11702.jpg',
            imageCaption: parsed.data.title,
            imagePosition: 'right',
            buttonLabel: 'Apply Now',
            buttonUrl: '/admissions',
            buttonOpenNewTab: false,
          },
          styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
        },
        {
          sectionType: 'faq_accordion',
          title: 'Program FAQs',
          contentJson: {
            kicker: 'FAQs',
            heading: 'Common Questions',
            items: [
              { question: 'What is the eligibility?', answer: 'Update eligibility requirements in the section editor.' },
              { question: 'Are internships included?', answer: 'Yes, supervised hospital internships are integrated.' },
            ],
          },
          styleJson: { background: 'white', spacing: 'normal', alignment: 'left' },
        },
      ],
      events: [
        {
          sectionType: 'custom_grid',
          title: 'Featured Events Grid',
          contentJson: {
            kicker: 'Updates & Chronicles',
            heading: parsed.data.title,
            columns: 3,
            items: [
              {
                title: 'Upcoming Campus Event',
                meta: '2026 · Guntur Campus',
                description: 'Add event summary, schedule, and registration details here.',
                image: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg',
                buttonLabel: 'Read More',
                buttonUrl: '/news',
              },
            ],
          },
          styleJson: { background: 'ivory', spacing: 'normal', alignment: 'left' },
        },
        {
          sectionType: 'image_gallery',
          title: 'Event Photo Gallery',
          contentJson: {
            kicker: 'Gallery',
            heading: 'Highlights & Moments',
            images: [
              { src: '/assets/sims/physio/331fbc39108e340e802752f10aa3cf81.jpeg', caption: 'Campus Celebration' },
            ],
          },
          styleJson: { background: 'white', spacing: 'normal', alignment: 'left' },
        },
      ],
    };

    const starters = starterByTemplate[parsed.data.template] ?? [];
    for (let i = 0; i < starters.length; i++) {
      const st = starters[i]!;
      await db.insert(sections).values({
        pageId: created!.id,
        sectionKey: `${created!.slug.replace(/\W+/g, '')}-${st.sectionType}-${i}`,
        sectionType: st.sectionType,
        title: st.title,
        orderIndex: i,
        isVisible: true,
        contentJson: st.contentJson,
        publishedContentJson: st.contentJson,
        styleJson: st.styleJson,
        isDirty: false,
      });
    }

    await logActivity('Created page', 'page', created!.title, req.adminUser!.email);
    await bumpPublishVersion(created!.slug, `page:${created!.id}`, req.adminUser!.email);
    res.status(201).json({ page: created });
  } catch (error) {
    console.error('Create page failed:', error);
    res.status(500).json({ error: 'Could not create page.' });
  }
});

app.patch('/api/pages/:id', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid page ID.' });
    return;
  }
  const schema = z.object({
    title: z.string().trim().min(1).max(120).optional(),
    slug: z.string().trim().min(1).max(160).optional(),
    metaTitle: z.string().trim().max(160).optional(),
    metaDescription: z.string().trim().max(320).optional(),
    bannerImage: z.string().trim().max(500).optional(),
    isPublished: z.boolean().optional(),
    showInNavbar: z.boolean().optional(),
    navOrder: z.number().int().min(0).max(999).optional(),
    navGroup: z.string().trim().max(60).nullable().optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid page update fields.' });
    return;
  }
  try {
    const [existing] = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Page not found.' });
      return;
    }

    await saveRevision('page', existing.id, `Page metadata before edit: ${existing.title}`, existing as unknown as Record<string, unknown>, req.adminUser!.email);

    const nextSlug =
      parsed.data.slug !== undefined && existing.slug !== '/'
        ? parsed.data.slug.startsWith('/')
          ? parsed.data.slug.toLowerCase().replace(/[^a-z0-9/-]/g, '-')
          : slugifyTitle(parsed.data.slug)
        : existing.slug;

    const [updated] = await db
      .update(pages)
      .set({
        ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
        slug: nextSlug,
        ...(parsed.data.metaTitle !== undefined ? { metaTitle: parsed.data.metaTitle } : {}),
        ...(parsed.data.metaDescription !== undefined ? { metaDescription: parsed.data.metaDescription } : {}),
        ...(parsed.data.bannerImage !== undefined ? { bannerImage: sanitizeSafeUrl(parsed.data.bannerImage, '') } : {}),
        ...(parsed.data.isPublished !== undefined ? { isPublished: parsed.data.isPublished } : {}),
        ...(parsed.data.showInNavbar !== undefined ? { showInNavbar: parsed.data.showInNavbar } : {}),
        ...(parsed.data.navOrder !== undefined ? { navOrder: parsed.data.navOrder } : {}),
        ...(parsed.data.navGroup !== undefined ? { navGroup: parsed.data.navGroup } : {}),
        updatedAt: new Date(),
      })
      .where(eq(pages.id, id))
      .returning();

    await logActivity('Updated page', 'page', updated!.title, req.adminUser!.email);
    await bumpPublishVersion(updated!.slug, `page:${updated!.id}`, req.adminUser!.email);
    res.json({ page: updated });
  } catch (error) {
    console.error('Update page failed:', error);
    res.status(500).json({ error: 'Could not update page.' });
  }
});

app.post('/api/pages/:id/duplicate', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid page ID.' });
    return;
  }
  try {
    const [source] = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
    if (!source) {
      res.status(404).json({ error: 'Page not found.' });
      return;
    }
    const suffix = crypto.randomBytes(2).toString('hex');
    const newSlug = `${source.slug === '/' ? '/home' : source.slug}-copy-${suffix}`;
    const [created] = await db
      .insert(pages)
      .values({
        title: `${source.title} (Copy)`,
        slug: newSlug,
        pageKey: null,
        metaTitle: source.metaTitle,
        metaDescription: source.metaDescription,
        bannerImage: source.bannerImage,
        isPublished: false,
        showInNavbar: false,
        navOrder: source.navOrder + 1,
        navGroup: source.navGroup,
        template: 'custom',
      })
      .returning();

    const sourceSections = await db
      .select()
      .from(sections)
      .where(eq(sections.pageId, source.id))
      .orderBy(asc(sections.orderIndex));

    for (const s of sourceSections) {
      await db.insert(sections).values({
        pageId: created!.id,
        sectionKey: `${s.sectionKey}-${suffix}`,
        sectionType: s.sectionType === 'native_page_content' ? 'rich_text' : s.sectionType,
        title: s.title,
        orderIndex: s.orderIndex,
        isVisible: s.isVisible,
        contentJson: s.contentJson,
        publishedContentJson: s.contentJson,
        styleJson: s.styleJson,
        isDirty: false,
      });
    }

    await logActivity('Duplicated page', 'page', created!.title, req.adminUser!.email);
    res.status(201).json({ page: created });
  } catch (error) {
    console.error('Duplicate page failed:', error);
    res.status(500).json({ error: 'Could not duplicate page.' });
  }
});

app.post('/api/pages/reorder', requireAuth, async (req: AuthRequest, res) => {
  const schema = z.object({
    order: z.array(
      z.object({
        id: z.number().int().positive(),
        navOrder: z.number().int().min(0),
        showInNavbar: z.boolean().optional(),
        navGroup: z.string().nullable().optional(),
      })
    ),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid reorder payload.' });
    return;
  }
  try {
    for (const item of parsed.data.order) {
      await db
        .update(pages)
        .set({
          navOrder: item.navOrder,
          ...(item.showInNavbar !== undefined ? { showInNavbar: item.showInNavbar } : {}),
          ...(item.navGroup !== undefined ? { navGroup: item.navGroup } : {}),
          updatedAt: new Date(),
        })
        .where(eq(pages.id, item.id));
    }
    await logActivity('Reordered navigation pages', 'page', `${parsed.data.order.length} pages`, req.adminUser!.email);
    await bumpPublishVersion('/', 'navbar', req.adminUser!.email);
    res.json({ ok: true });
  } catch (error) {
    console.error('Page reorder failed:', error);
    res.status(500).json({ error: 'Could not reorder pages.' });
  }
});

app.delete('/api/pages/:id', requireAuth, requireSuperAdmin, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid page ID.' });
    return;
  }
  try {
    const [existing] = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Page not found.' });
      return;
    }
    if (existing.slug === '/') {
      res.status(400).json({ error: 'The Home page cannot be deleted.' });
      return;
    }
    await db.delete(pages).where(eq(pages.id, id));
    await logActivity('Deleted page', 'page', existing.title, req.adminUser!.email);
    await bumpPublishVersion('/', 'pages', req.adminUser!.email);
    res.json({ ok: true });
  } catch (error) {
    console.error('Delete page failed:', error);
    res.status(500).json({ error: 'Could not delete page.' });
  }
});

// ==================== SECTIONS API ====================
app.post('/api/sections', requireAuth, async (req: AuthRequest, res) => {
  const schema = z.object({
    pageId: z.number().int().positive(),
    sectionType: z.string().trim().min(1).max(60),
    title: z.string().trim().min(1).max(120),
    contentJson: z.record(z.string(), z.unknown()),
    styleJson: z.record(z.string(), z.string()).optional().default({ background: 'ivory', spacing: 'normal', alignment: 'left' }),
    isVisible: z.boolean().optional().default(true),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid section payload.' });
    return;
  }
  try {
    const [page] = await db.select().from(pages).where(eq(pages.id, parsed.data.pageId)).limit(1);
    if (!page) {
      res.status(404).json({ error: 'Target page not found.' });
      return;
    }
    const existingSecs = await db
      .select({ value: count() })
      .from(sections)
      .where(eq(sections.pageId, parsed.data.pageId));
    const sectionKey = `${parsed.data.sectionType}-${crypto.randomBytes(3).toString('hex')}`;
    const [created] = await db
      .insert(sections)
      .values({
        pageId: parsed.data.pageId,
        sectionKey,
        sectionType: parsed.data.sectionType,
        title: parsed.data.title,
        orderIndex: existingSecs[0]?.value ?? 0,
        isVisible: parsed.data.isVisible,
        contentJson: parsed.data.contentJson,
        publishedContentJson: parsed.data.contentJson,
        styleJson: parsed.data.styleJson,
        isDirty: false,
      })
      .returning();

    await logActivity('Added section', 'section', `${page.title} → ${created!.title}`, req.adminUser!.email);
    await bumpPublishVersion(page.slug, `page:${page.id}`, req.adminUser!.email);
    res.status(201).json({ section: created });
  } catch (error) {
    console.error('Create section failed:', error);
    res.status(500).json({ error: 'Could not create section.' });
  }
});

app.patch('/api/sections/:id', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid section ID.' });
    return;
  }
  const schema = z.object({
    title: z.string().trim().min(1).max(120).optional(),
    isVisible: z.boolean().optional(),
    contentJson: z.record(z.string(), z.unknown()).optional(),
    styleJson: z.record(z.string(), z.string()).optional(),
    publishNow: z.boolean().optional().default(false),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid section update fields.' });
    return;
  }
  try {
    const [existing] = await db.select().from(sections).where(eq(sections.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Section not found.' });
      return;
    }

    await saveRevision(
      'section',
      existing.id,
      `${existing.title} (${parsed.data.publishNow ? 'before publish' : 'before draft save'})`,
      {
        title: existing.title,
        isVisible: existing.isVisible,
        contentJson: existing.contentJson,
        styleJson: existing.styleJson,
      },
      req.adminUser!.email
    );

    const nextContent = parsed.data.contentJson ?? existing.contentJson;
    const nextStyle = parsed.data.styleJson ?? existing.styleJson;

    const [updated] = await db
      .update(sections)
      .set({
        ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
        ...(parsed.data.isVisible !== undefined ? { isVisible: parsed.data.isVisible } : {}),
        contentJson: nextContent,
        styleJson: nextStyle,
        ...(parsed.data.publishNow
          ? { publishedContentJson: nextContent, isDirty: false }
          : parsed.data.contentJson !== undefined
            ? { isDirty: true }
            : {}),
        updatedAt: new Date(),
      })
      .where(eq(sections.id, id))
      .returning();

    const [page] = await db.select().from(pages).where(eq(pages.id, existing.pageId)).limit(1);
    if (parsed.data.publishNow || parsed.data.isVisible !== undefined) {
      await bumpPublishVersion(page?.slug ?? '/', `section:${id}`, req.adminUser!.email);
    } else {
      await logActivity('Saved draft', 'section', updated!.title, req.adminUser!.email);
    }
    res.json({ section: updated });
  } catch (error) {
    console.error('Update section failed:', error);
    res.status(500).json({ error: 'Could not update section.' });
  }
});

app.post('/api/sections/reorder', requireAuth, async (req: AuthRequest, res) => {
  const schema = z.object({
    pageId: z.number().int().positive(),
    orderedIds: z.array(z.number().int().positive()),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid section reorder payload.' });
    return;
  }
  try {
    for (let i = 0; i < parsed.data.orderedIds.length; i++) {
      const secId = parsed.data.orderedIds[i]!;
      await db
        .update(sections)
        .set({ orderIndex: i, updatedAt: new Date() })
        .where(and(eq(sections.id, secId), eq(sections.pageId, parsed.data.pageId)));
    }
    const [page] = await db.select().from(pages).where(eq(pages.id, parsed.data.pageId)).limit(1);
    await logActivity('Reordered sections', 'page', page?.title ?? `Page #${parsed.data.pageId}`, req.adminUser!.email);
    await bumpPublishVersion(page?.slug ?? '/', `page:${parsed.data.pageId}`, req.adminUser!.email);
    res.json({ ok: true });
  } catch (error) {
    console.error('Section reorder failed:', error);
    res.status(500).json({ error: 'Could not reorder sections.' });
  }
});

app.post('/api/sections/:id/duplicate', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid section ID.' });
    return;
  }
  try {
    const [source] = await db.select().from(sections).where(eq(sections.id, id)).limit(1);
    if (!source) {
      res.status(404).json({ error: 'Section not found.' });
      return;
    }
    const [created] = await db
      .insert(sections)
      .values({
        pageId: source.pageId,
        sectionKey: `${source.sectionKey}-copy-${crypto.randomBytes(2).toString('hex')}`,
        sectionType: source.sectionType,
        title: `${source.title} (Copy)`,
        orderIndex: source.orderIndex + 1,
        isVisible: false,
        contentJson: source.contentJson,
        publishedContentJson: source.contentJson,
        styleJson: source.styleJson,
        isDirty: false,
      })
      .returning();
    await logActivity('Duplicated section', 'section', created!.title, req.adminUser!.email);
    res.status(201).json({ section: created });
  } catch (error) {
    console.error('Duplicate section failed:', error);
    res.status(500).json({ error: 'Could not duplicate section.' });
  }
});

app.delete('/api/sections/:id', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid section ID.' });
    return;
  }
  try {
    const [existing] = await db.select().from(sections).where(eq(sections.id, id)).limit(1);
    if (!existing) {
      res.status(404).json({ error: 'Section not found.' });
      return;
    }
    await db.delete(sections).where(eq(sections.id, id));
    const [page] = await db.select().from(pages).where(eq(pages.id, existing.pageId)).limit(1);
    await logActivity('Deleted section', 'section', existing.title, req.adminUser!.email);
    await bumpPublishVersion(page?.slug ?? '/', `page:${existing.pageId}`, req.adminUser!.email);
    res.json({ ok: true });
  } catch (error) {
    console.error('Delete section failed:', error);
    res.status(500).json({ error: 'Could not delete section.' });
  }
});

// Publish all pending draft sections on a page
app.post('/api/pages/:id/publish', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid page ID.' });
    return;
  }
  try {
    const [page] = await db.select().from(pages).where(eq(pages.id, id)).limit(1);
    if (!page) {
      res.status(404).json({ error: 'Page not found.' });
      return;
    }
    const pageSecs = await db.select().from(sections).where(eq(sections.pageId, id));
    for (const s of pageSecs) {
      if (s.isDirty) {
        await db
          .update(sections)
          .set({ publishedContentJson: s.contentJson, isDirty: false, updatedAt: new Date() })
          .where(eq(sections.id, s.id));
      }
    }
    await db.update(pages).set({ isPublished: true, updatedAt: new Date() }).where(eq(pages.id, id));
    const result = await bumpPublishVersion(page.slug, `page:${id}`, req.adminUser!.email);
    res.json({ ok: true, ...result });
  } catch (error) {
    console.error('Page publish failed:', error);
    res.status(500).json({ error: 'Could not publish page.' });
  }
});

// ==================== REVISION HISTORY & ROLLBACK ====================
app.get('/api/revisions/:entityType/:entityId', requireAuth, async (req, res) => {
  const entityType = String(req.params.entityType);
  const entityId = Number(req.params.entityId);
  if (!['page', 'section', 'settings'].includes(entityType) || !Number.isInteger(entityId) || entityId <= 0) {
    res.status(400).json({ error: 'Invalid revision query.' });
    return;
  }
  try {
    const rows = await db
      .select()
      .from(revisionHistory)
      .where(and(eq(revisionHistory.entityType, entityType), eq(revisionHistory.entityId, entityId)))
      .orderBy(desc(revisionHistory.createdAt))
      .limit(25);
    res.json({ revisions: rows });
  } catch (error) {
    console.error('Revisions fetch failed:', error);
    res.status(500).json({ error: 'Could not load revision history.' });
  }
});

app.post('/api/revisions/:id/restore', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid revision ID.' });
    return;
  }
  try {
    const [rev] = await db.select().from(revisionHistory).where(eq(revisionHistory.id, id)).limit(1);
    if (!rev) {
      res.status(404).json({ error: 'Revision not found.' });
      return;
    }
    const snap = rev.snapshotJson;
    if (rev.entityType === 'section') {
      const [restored] = await db
        .update(sections)
        .set({
          title: typeof snap['title'] === 'string' ? snap['title'] : undefined,
          isVisible: typeof snap['isVisible'] === 'boolean' ? snap['isVisible'] : undefined,
          contentJson: (snap['contentJson'] as Record<string, unknown>) ?? {},
          styleJson: (snap['styleJson'] as Record<string, string>) ?? {},
          isDirty: true,
          updatedAt: new Date(),
        })
        .where(eq(sections.id, rev.entityId))
        .returning();
      await logActivity('Restored revision', 'section', rev.label, req.adminUser!.email);
      res.json({ restored });
      return;
    }
    if (rev.entityType === 'settings') {
      const [restored] = await db
        .update(siteSettings)
        .set({
          siteTitle: typeof snap['siteTitle'] === 'string' ? snap['siteTitle'] : undefined,
          logoUrl: typeof snap['logoUrl'] === 'string' ? snap['logoUrl'] : undefined,
          faviconUrl: typeof snap['faviconUrl'] === 'string' ? snap['faviconUrl'] : undefined,
          colorsJson: snap['colorsJson'] as Record<string, string>,
          typographyJson: snap['typographyJson'] as { headingFont: string; bodyFont: string },
          headerNavJson: snap['headerNavJson'] as typeof siteSettings.$inferSelect.headerNavJson,
          footerJson: snap['footerJson'] as typeof siteSettings.$inferSelect.footerJson,
          seoJson: snap['seoJson'] as typeof siteSettings.$inferSelect.seoJson,
          tickerItemsJson: snap['tickerItemsJson'] as string[],
          updatedAt: new Date(),
        })
        .where(eq(siteSettings.id, rev.entityId))
        .returning();
      await bumpPublishVersion('/', 'settings', req.adminUser!.email);
      res.json({ restored });
      return;
    }
    res.status(400).json({ error: 'Unsupported revision type.' });
  } catch (error) {
    console.error('Restore failed:', error);
    res.status(500).json({ error: 'Could not restore revision.' });
  }
});

// ==================== MEDIA LIBRARY API ====================
app.get('/api/media', requireAuth, async (req, res) => {
  try {
    await ensureSeeded();
    const q = String(req.query['q'] ?? '').trim().toLowerCase();
    const category = String(req.query['category'] ?? '').trim();
    const rows = await db
      .select({
        id: mediaLibrary.id,
        fileName: mediaLibrary.fileName,
        mimeType: mediaLibrary.mimeType,
        url: mediaLibrary.url,
        altText: mediaLibrary.altText,
        category: mediaLibrary.category,
        width: mediaLibrary.width,
        height: mediaLibrary.height,
        sizeBytes: mediaLibrary.sizeBytes,
        createdAt: mediaLibrary.createdAt,
      })
      .from(mediaLibrary)
      .orderBy(desc(mediaLibrary.createdAt), desc(mediaLibrary.id));

    const filtered = rows.filter((item) => {
      if (category && category !== 'All' && item.category !== category) return false;
      if (q) {
        return (
          item.fileName.toLowerCase().includes(q) ||
          item.altText.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
    res.json({ media: filtered });
  } catch (error) {
    console.error('Media list failed:', error);
    res.status(500).json({ error: 'Could not load media library.' });
  }
});

app.post('/api/media/upload', requireAuth, upload.single('file'), async (req: AuthRequest, res) => {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'Please select a valid image or MP4 video file.' });
      return;
    }
    const category = String(req.body['category'] || 'Uploads').trim().slice(0, 40) || 'Uploads';
    const altText = String(req.body['altText'] || file.originalname.replace(/\.[^.]+$/, '')).trim().slice(0, 200);
    const width = req.body['width'] ? Number(req.body['width']) : null;
    const height = req.body['height'] ? Number(req.body['height']) : null;

    let buffer = file.buffer;
    if (file.mimetype === 'image/svg+xml') {
      buffer = Buffer.from(sanitizeSvg(buffer.toString('utf8')), 'utf8');
    }

    const cleanFileName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 100);
    const [inserted] = await db
      .insert(mediaLibrary)
      .values({
        fileName: cleanFileName,
        mimeType: file.mimetype,
        url: '', // filled immediately below with DB-served route
        altText,
        category,
        width: width && Number.isFinite(width) ? width : null,
        height: height && Number.isFinite(height) ? height : null,
        sizeBytes: buffer.length,
        dataBase64: buffer.toString('base64'),
      })
      .returning();

    const assetUrl = `/api/media/file/${inserted!.id}`;
    const [updated] = await db
      .update(mediaLibrary)
      .set({ url: assetUrl })
      .where(eq(mediaLibrary.id, inserted!.id))
      .returning({
        id: mediaLibrary.id,
        fileName: mediaLibrary.fileName,
        mimeType: mediaLibrary.mimeType,
        url: mediaLibrary.url,
        altText: mediaLibrary.altText,
        category: mediaLibrary.category,
        width: mediaLibrary.width,
        height: mediaLibrary.height,
        sizeBytes: mediaLibrary.sizeBytes,
        createdAt: mediaLibrary.createdAt,
      });

    await logActivity('Uploaded media', 'media', cleanFileName, req.adminUser!.email);
    res.status(201).json({ asset: updated });
  } catch (error) {
    console.error('Media upload failed:', error);
    const msg = error instanceof Error ? error.message : 'Upload failed.';
    res.status(400).json({ error: msg });
  }
});

app.patch('/api/media/:id', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid media ID.' });
    return;
  }
  const schema = z.object({
    altText: z.string().trim().max(240).optional(),
    category: z.string().trim().min(1).max(40).optional(),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid media metadata.' });
    return;
  }
  try {
    const [updated] = await db
      .update(mediaLibrary)
      .set({
        ...(parsed.data.altText !== undefined ? { altText: parsed.data.altText } : {}),
        ...(parsed.data.category !== undefined ? { category: parsed.data.category } : {}),
      })
      .where(eq(mediaLibrary.id, id))
      .returning({
        id: mediaLibrary.id,
        fileName: mediaLibrary.fileName,
        mimeType: mediaLibrary.mimeType,
        url: mediaLibrary.url,
        altText: mediaLibrary.altText,
        category: mediaLibrary.category,
        width: mediaLibrary.width,
        height: mediaLibrary.height,
        sizeBytes: mediaLibrary.sizeBytes,
        createdAt: mediaLibrary.createdAt,
      });
    if (!updated) {
      res.status(404).json({ error: 'Media asset not found.' });
      return;
    }
    res.json({ asset: updated });
  } catch (error) {
    console.error('Media update failed:', error);
    res.status(500).json({ error: 'Could not update media item.' });
  }
});

app.delete('/api/media/:id', requireAuth, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid media ID.' });
    return;
  }
  try {
    const [deleted] = await db.delete(mediaLibrary).where(eq(mediaLibrary.id, id)).returning();
    if (!deleted) {
      res.status(404).json({ error: 'Media asset not found.' });
      return;
    }
    await logActivity('Deleted media', 'media', deleted.fileName, req.adminUser!.email);
    res.json({ ok: true });
  } catch (error) {
    console.error('Media delete failed:', error);
    res.status(500).json({ error: 'Could not delete media item.' });
  }
});

// ==================== SITE SETTINGS API ====================
app.get('/api/settings', requireAuth, async (_req, res) => {
  try {
    await ensureSeeded();
    const [row] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.siteKey, 'default'))
      .limit(1);
    res.json({ settings: row ?? null });
  } catch (error) {
    console.error('Settings read failed:', error);
    res.status(500).json({ error: 'Could not load site settings.' });
  }
});

app.put('/api/settings', requireAuth, async (req: AuthRequest, res) => {
  const schema = z.object({
    siteTitle: z.string().trim().min(1).max(120),
    logoUrl: z.string().trim().max(500),
    faviconUrl: z.string().trim().max(500),
    colorsJson: z.record(z.string(), z.string()),
    typographyJson: z.object({
      headingFont: z.string().trim().min(1).max(80),
      bodyFont: z.string().trim().min(1).max(80),
    }),
    headerNavJson: z.any(),
    footerJson: z.any(),
    seoJson: z.object({
      defaultMetaTitle: z.string().trim().max(160),
      defaultMetaDescription: z.string().trim().max(320),
      ogImage: z.string().trim().max(500),
    }),
    tickerItemsJson: z.array(z.string().trim().max(200)),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid site settings data.' });
    return;
  }
  try {
    const [existing] = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.siteKey, 'default'))
      .limit(1);

    if (existing) {
      await saveRevision(
        'settings',
        existing.id,
        'Global settings before update',
        existing as unknown as Record<string, unknown>,
        req.adminUser!.email
      );
      const [updated] = await db
        .update(siteSettings)
        .set({
          siteTitle: parsed.data.siteTitle,
          logoUrl: sanitizeSafeUrl(parsed.data.logoUrl, existing.logoUrl),
          faviconUrl: sanitizeSafeUrl(parsed.data.faviconUrl, existing.faviconUrl),
          colorsJson: parsed.data.colorsJson,
          typographyJson: parsed.data.typographyJson,
          headerNavJson: parsed.data.headerNavJson,
          footerJson: parsed.data.footerJson,
          seoJson: {
            ...parsed.data.seoJson,
            ogImage: sanitizeSafeUrl(parsed.data.seoJson.ogImage, existing.seoJson.ogImage),
          },
          tickerItemsJson: parsed.data.tickerItemsJson,
          updatedAt: new Date(),
        })
        .where(eq(siteSettings.id, existing.id))
        .returning();
      const rev = await bumpPublishVersion('/', 'settings', req.adminUser!.email);
      res.json({ settings: updated, revalidation: rev });
      return;
    }

    res.status(404).json({ error: 'Site settings not initialized.' });
  } catch (error) {
    console.error('Settings update failed:', error);
    res.status(500).json({ error: 'Could not save site settings.' });
  }
});

// ==================== ON-DEMAND REVALIDATION API ====================
app.post('/api/revalidate', requireAuth, async (req: AuthRequest, res) => {
  const schema = z.object({
    path: z.string().trim().max(200).optional().default('/'),
    tag: z.string().trim().max(80).optional().default('site'),
  });
  const parsed = schema.safeParse(req.body);
  const pathArg = parsed.success ? parsed.data.path : '/';
  const tagArg = parsed.success ? parsed.data.tag : 'site';
  try {
    const rev = await bumpPublishVersion(pathArg, tagArg, req.adminUser!.email);
    res.json({ revalidated: true, ...rev });
  } catch (error) {
    console.error('Revalidation failed:', error);
    res.status(500).json({ error: 'Failed to revalidate live site.' });
  }
});

// Express JSON error handler (e.g., multer size/type errors)
app.use((err: Error, _req: Request, res: Response, next: NextFunction) => {
  if (err && res.headersSent === false && _req.path.startsWith('/api')) {
    console.error('API error:', err);
    res.status(400).json({ error: err.message || 'Bad request.' });
    return;
  }
  next(err);
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.use((req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SIMS College of Physiotherapy & CMS listening on http://0.0.0.0:${PORT}`);
  });
}

export { app };
export default app;

if (!process.env['VERCEL']) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
