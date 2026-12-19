import {
  boolean,
  integer,
  jsonb,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const adminUsers = pgTable('admin_users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull().unique(),
  displayName: text('display_name').notNull().default('Administrator'),
  role: text('role').notNull().default('editor'), // 'super_admin' | 'editor'
  passwordHash: text('password_hash'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  lastLoginAt: timestamp('last_login_at').defaultNow(),
});

export const siteSettings = pgTable('site_settings', {
  id: serial('id').primaryKey(),
  siteKey: text('site_key').notNull().unique().default('default'),
  siteTitle: text('site_title').notNull().default('SIMS College of Physiotherapy'),
  logoUrl: text('logo_url').notNull().default('/assets/sims/branding/sims-crest.webp'),
  faviconUrl: text('favicon_url').notNull().default('/assets/sims/branding/sims-crest.webp'),
  colorsJson: jsonb('colors_json').$type<Record<string, string>>().notNull(),
  typographyJson: jsonb('typography_json').$type<{
    headingFont: string;
    bodyFont: string;
  }>().notNull(),
  headerNavJson: jsonb('header_nav_json').$type<{
    brandName: string;
    ctaLabel: string;
    ctaUrl: string;
    ctaOpenNewTab: boolean;
    items: Array<{
      id: string;
      label: string;
      url: string;
      openNewTab?: boolean;
      children?: Array<{ id: string; label: string; url: string; description?: string }>;
    }>;
  }>().notNull(),
  footerJson: jsonb('footer_json').$type<{
    tagline: string;
    copyrightText: string;
    collegeName: string;
    address: string;
    phones: string[];
    emails: string[];
    fax: string;
    mapEmbedUrl: string;
    socials: Array<{ label: string; url: string }>;
    columns: Array<{
      id: string;
      heading: string;
      links: Array<{ label: string; url: string; openNewTab?: boolean }>;
    }>;
  }>().notNull(),
  seoJson: jsonb('seo_json').$type<{
    defaultMetaTitle: string;
    defaultMetaDescription: string;
    ogImage: string;
  }>().notNull(),
  tickerItemsJson: jsonb('ticker_items_json').$type<string[]>().notNull(),
  publishVersion: integer('publish_version').notNull().default(1),
  lastPublishedAt: timestamp('last_published_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const pages = pgTable('pages', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  slug: text('slug').notNull().unique(),
  pageKey: text('page_key'),
  metaTitle: text('meta_title').notNull().default(''),
  metaDescription: text('meta_description').notNull().default(''),
  bannerImage: text('banner_image').notNull().default(''),
  isPublished: boolean('is_published').notNull().default(true),
  showInNavbar: boolean('show_in_navbar').notNull().default(true),
  navOrder: integer('nav_order').notNull().default(0),
  navGroup: text('nav_group'),
  template: text('template').notNull().default('custom'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const sections = pgTable('sections', {
  id: serial('id').primaryKey(),
  pageId: integer('page_id')
    .references(() => pages.id, { onDelete: 'cascade' })
    .notNull(),
  sectionKey: text('section_key').notNull(),
  sectionType: text('section_type').notNull(),
  title: text('title').notNull(),
  orderIndex: integer('order_index').notNull().default(0),
  isVisible: boolean('is_visible').notNull().default(true),
  contentJson: jsonb('content_json').$type<Record<string, unknown>>().notNull(),
  publishedContentJson: jsonb('published_content_json').$type<Record<string, unknown>>(),
  styleJson: jsonb('style_json').$type<{
    background?: string;
    spacing?: string;
    alignment?: string;
    accent?: string;
  }>().notNull(),
  isDirty: boolean('is_dirty').notNull().default(false),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const mediaLibrary = pgTable('media_library', {
  id: serial('id').primaryKey(),
  fileName: text('file_name').notNull(),
  mimeType: text('mime_type').notNull().default('image/jpeg'),
  url: text('url').notNull(),
  altText: text('alt_text').notNull().default(''),
  category: text('category').notNull().default('Campus'),
  width: integer('width'),
  height: integer('height'),
  sizeBytes: integer('size_bytes'),
  dataBase64: text('data_base64'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const revisionHistory = pgTable('revision_history', {
  id: serial('id').primaryKey(),
  entityType: text('entity_type').notNull(), // 'page' | 'section' | 'settings'
  entityId: integer('entity_id').notNull(),
  label: text('label').notNull(),
  snapshotJson: jsonb('snapshot_json').$type<Record<string, unknown>>().notNull(),
  authorEmail: text('author_email').notNull().default('system'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const activityLog = pgTable('activity_log', {
  id: serial('id').primaryKey(),
  action: text('action').notNull(),
  entityType: text('entity_type').notNull(),
  entityTitle: text('entity_title').notNull(),
  actorEmail: text('actor_email').notNull().default('system'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const passwordResets = pgTable('password_resets', {
  id: serial('id').primaryKey(),
  email: text('email').notNull(),
  tokenHash: text('token_hash').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  usedAt: timestamp('used_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const cmsEnquiries = pgTable('cms_enquiries', {
  id: serial('id').primaryKey(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull(),
  program: text('program').notNull(),
  message: text('message').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
