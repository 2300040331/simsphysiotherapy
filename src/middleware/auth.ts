import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';
import { count, eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { db } from '../db/index.ts';
import { adminUsers } from '../db/schema.ts';
import type { AdminRole, AdminUserProfile } from '../lib/cmsTypes.ts';

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');

function getSessionSecret(): string {
  const configured = process.env['CMS_SESSION_SECRET'];
  return configured && configured.length >= 16 ? configured : EPHEMERAL_SECRET;
}

const OWNER_EMAILS = new Set<string>(
  [
    'varshapabbathi123@gmail.com',
    process.env['CMS_INITIAL_ADMIN_EMAIL'] ?? '',
  ]
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
);

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = crypto.scryptSync(password, salt, 64);
  if (keyBuf.length !== derived.length) return false;
  return crypto.timingSafeEqual(keyBuf, derived);
}

export function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function hashResetToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

interface SessionPayload {
  uid: string;
  email: string;
  exp: number;
}

export function signSessionToken(uid: string, email: string): string {
  const payload: SessionPayload = {
    uid,
    email,
    exp: Date.now() + 1000 * 60 * 60 * 12, // 12 hours
  };
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(body)
    .digest('base64url');
  return `cms.${body}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  if (!token.startsWith('cms.')) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [, body, sig] = parts;
  if (!body || !sig) return null;
  const expected = crypto
    .createHmac('sha256', getSessionSecret())
    .update(body)
    .digest('base64url');
  if (!safeEqualString(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.uid || !parsed.email || typeof parsed.exp !== 'number') return null;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export interface AuthRequest extends Request {
  adminUser?: AdminUserProfile;
}

function toProfile(row: typeof adminUsers.$inferSelect): AdminUserProfile {
  return {
    id: row.id,
    uid: row.uid,
    email: row.email,
    displayName: row.displayName,
    role: (row.role === 'super_admin' ? 'super_admin' : 'editor') as AdminRole,
    lastLoginAt: row.lastLoginAt ? row.lastLoginAt.toISOString() : null,
    createdAt: row.createdAt ? row.createdAt.toISOString() : null,
  };
}

export async function resolveOrAuthorizeFirebaseUser(
  uid: string,
  email: string,
  displayName?: string
): Promise<AdminUserProfile | null> {
  const normalizedEmail = email.trim().toLowerCase();
  const [byUid] = await db.select().from(adminUsers).where(eq(adminUsers.uid, uid)).limit(1);
  if (byUid) {
    const [updated] = await db
      .update(adminUsers)
      .set({ lastLoginAt: new Date(), email: normalizedEmail })
      .where(eq(adminUsers.id, byUid.id))
      .returning();
    return toProfile(updated ?? byUid);
  }

  const [byEmail] = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.email, normalizedEmail))
    .limit(1);
  if (byEmail) {
    const [updated] = await db
      .update(adminUsers)
      .set({
        uid,
        displayName: displayName || byEmail.displayName,
        lastLoginAt: new Date(),
      })
      .where(eq(adminUsers.id, byEmail.id))
      .returning();
    return toProfile(updated ?? byEmail);
  }

  // First-user bootstrap or explicitly configured owner email becomes super_admin
  const totalAdmins = await db.select({ value: count() }).from(adminUsers);
  const isFirst = (totalAdmins[0]?.value ?? 0) === 0;
  if (isFirst || OWNER_EMAILS.has(normalizedEmail)) {
    const [created] = await db
      .insert(adminUsers)
      .values({
        uid,
        email: normalizedEmail,
        displayName: displayName || normalizedEmail.split('@')[0] || 'Administrator',
        role: 'super_admin',
        lastLoginAt: new Date(),
      })
      .onConflictDoUpdate({
        target: adminUsers.email,
        set: { uid, lastLoginAt: new Date() },
      })
      .returning();
    return created ? toProfile(created) : null;
  }

  return null;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token) {
    res.status(401).json({ error: 'Authentication token is empty.' });
    return;
  }

  try {
    // 1. Check server-signed CMS session token
    const session = verifySessionToken(token);
    if (session) {
      const [user] = await db
        .select()
        .from(adminUsers)
        .where(eq(adminUsers.uid, session.uid))
        .limit(1);
      if (!user) {
        res.status(401).json({ error: 'Session is no longer valid.' });
        return;
      }
      req.adminUser = toProfile(user);
      next();
      return;
    }

    // 2. Otherwise verify Firebase ID token
    const decoded = await adminAuth.verifyIdToken(token);
    if (!decoded.email) {
      res.status(403).json({ error: 'Verified email is required for admin access.' });
      return;
    }
    const profile = await resolveOrAuthorizeFirebaseUser(
      decoded.uid,
      decoded.email,
      decoded.name
    );
    if (!profile) {
      res.status(403).json({
        error: 'This account does not have CMS editor access. Contact a Super Admin to be invited.',
      });
      return;
    }
    req.adminUser = profile;
    next();
  } catch (error) {
    console.error('Auth verification failed:', error);
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
};

export const requireSuperAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  if (!req.adminUser || req.adminUser.role !== 'super_admin') {
    res.status(403).json({ error: 'Super Admin role is required for this action.' });
    return;
  }
  next();
};
