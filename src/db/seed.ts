import * as dotenv from 'dotenv';
dotenv.config();

import { count } from 'drizzle-orm';
import { db } from './index.ts';
import {
  activityLog,
  mediaLibrary,
  pages,
  sections,
  siteSettings,
} from './schema.ts';
import {
  buildInitialMedia,
  buildInitialPages,
  buildInitialSettings,
} from './seedData.ts';

export async function runCmsSeed(force = false): Promise<{ seeded: boolean; summary: string }> {
  const existingSettings = await db.select({ value: count() }).from(siteSettings);
  const existingPages = await db.select({ value: count() }).from(pages);

  if (!force && (existingSettings[0]?.value ?? 0) > 0 && (existingPages[0]?.value ?? 0) > 0) {
    return { seeded: false, summary: 'Database already seeded.' };
  }

  if ((existingSettings[0]?.value ?? 0) === 0) {
    const s = buildInitialSettings();
    await db
      .insert(siteSettings)
      .values(s)
      .onConflictDoNothing({ target: siteSettings.siteKey });
  }

  let pagesInserted = 0;
  let sectionsInserted = 0;

  if ((existingPages[0]?.value ?? 0) === 0) {
    const initialPages = buildInitialPages();
    for (const p of initialPages) {
      const [insertedPage] = await db
        .insert(pages)
        .values({
          title: p.title,
          slug: p.slug,
          pageKey: p.pageKey,
          metaTitle: p.metaTitle,
          metaDescription: p.metaDescription,
          bannerImage: p.bannerImage,
          isPublished: p.isPublished,
          showInNavbar: p.showInNavbar,
          navOrder: p.navOrder,
          navGroup: p.navGroup,
          template: p.template,
        })
        .onConflictDoNothing({ target: pages.slug })
        .returning();

      if (insertedPage) {
        pagesInserted++;
        for (const s of p.sections) {
          await db.insert(sections).values({
            pageId: insertedPage.id,
            sectionKey: s.sectionKey,
            sectionType: s.sectionType,
            title: s.title,
            orderIndex: s.orderIndex,
            isVisible: s.isVisible,
            contentJson: s.contentJson,
            publishedContentJson: s.contentJson,
            styleJson: s.styleJson,
            isDirty: false,
          });
          sectionsInserted++;
        }
      }
    }
  }

  const existingMedia = await db.select({ value: count() }).from(mediaLibrary);
  let mediaInserted = 0;
  if ((existingMedia[0]?.value ?? 0) === 0) {
    const mediaRows = buildInitialMedia();
    for (const m of mediaRows) {
      await db.insert(mediaLibrary).values(m);
      mediaInserted++;
    }
  }

  await db.insert(activityLog).values({
    action: 'Initialized CMS content seed',
    entityType: 'system',
    entityTitle: `${pagesInserted} pages, ${sectionsInserted} sections, ${mediaInserted} media assets`,
    actorEmail: 'system',
  });

  return {
    seeded: true,
    summary: `Seeded ${pagesInserted} pages, ${sectionsInserted} sections, and ${mediaInserted} media files.`,
  };
}

// Allow direct CLI execution via `npx tsx src/db/seed.ts`
const isDirect =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1]?.endsWith('seed.ts');

if (isDirect) {
  runCmsSeed(false)
    .then((res) => {
      console.log(res.summary);
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}
