-- SIMS College of Physiotherapy Headless CMS — PostgreSQL Schema Migration
-- Compatible with Cloud SQL for PostgreSQL and Supabase PostgreSQL

CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  uid TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL DEFAULT 'Administrator',
  role TEXT NOT NULL DEFAULT 'editor',
  password_hash TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  id SERIAL PRIMARY KEY,
  site_key TEXT NOT NULL UNIQUE DEFAULT 'default',
  site_title TEXT NOT NULL DEFAULT 'SIMS College of Physiotherapy',
  logo_url TEXT NOT NULL DEFAULT '/assets/sims/branding/sims-crest.webp',
  favicon_url TEXT NOT NULL DEFAULT '/assets/sims/branding/sims-crest.webp',
  colors_json JSONB NOT NULL,
  typography_json JSONB NOT NULL,
  header_nav_json JSONB NOT NULL,
  footer_json JSONB NOT NULL,
  seo_json JSONB NOT NULL,
  ticker_items_json JSONB NOT NULL,
  publish_version INTEGER NOT NULL DEFAULT 1,
  last_published_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pages (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  page_key TEXT,
  meta_title TEXT NOT NULL DEFAULT '',
  meta_description TEXT NOT NULL DEFAULT '',
  banner_image TEXT NOT NULL DEFAULT '',
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  show_in_navbar BOOLEAN NOT NULL DEFAULT TRUE,
  nav_order INTEGER NOT NULL DEFAULT 0,
  nav_group TEXT,
  template TEXT NOT NULL DEFAULT 'custom',
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sections (
  id SERIAL PRIMARY KEY,
  page_id INTEGER NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  section_key TEXT NOT NULL,
  section_type TEXT NOT NULL,
  title TEXT NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  content_json JSONB NOT NULL,
  published_content_json JSONB,
  style_json JSONB NOT NULL,
  is_dirty BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_library (
  id SERIAL PRIMARY KEY,
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL DEFAULT 'image/jpeg',
  url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Campus',
  width INTEGER,
  height INTEGER,
  size_bytes INTEGER,
  data_base64 TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS revision_history (
  id SERIAL PRIMARY KEY,
  entity_type TEXT NOT NULL,
  entity_id INTEGER NOT NULL,
  label TEXT NOT NULL,
  snapshot_json JSONB NOT NULL,
  author_email TEXT NOT NULL DEFAULT 'system',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS activity_log (
  id SERIAL PRIMARY KEY,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_title TEXT NOT NULL,
  actor_email TEXT NOT NULL DEFAULT 'system',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS password_resets (
  id SERIAL PRIMARY KEY,
  email TEXT NOT NULL,
  token_hash TEXT NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  used_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cms_enquiries (
  id SERIAL PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  program TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sections_page_order ON sections(page_id, order_index);
CREATE INDEX IF NOT EXISTS idx_revision_entity ON revision_history(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_media_category ON media_library(category);
