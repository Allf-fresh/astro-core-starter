-- astro-core-starter: Supabase Schema
-- Run this in your Supabase SQL Editor to create the required tables.

-- ── content table ──────────────────────────────────────────────────────────
create table if not exists content (
  id            uuid primary key default gen_random_uuid(),
  collection    text not null check (collection in ('blog', 'guides', 'pages')),
  slug          text not null,
  title         text not null,
  meta_description text not null default '',
  body          text not null default '',      -- markdown source
  body_html     text not null default '',      -- rendered HTML
  category      text,
  tags          text[] not null default '{}',
  schema_type   text not null default 'Article' check (schema_type in ('Article', 'HowTo', 'FAQPage', 'WebPage')),
  faq_items     jsonb,
  how_to_steps  jsonb,
  featured_image text,
  author        text not null default '',
  publish_date  date not null default current_date,
  updated_at    timestamptz not null default now(),
  status        text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  noindex       boolean not null default false,
  wp_slug       text,
  created_at    timestamptz not null default now(),

  unique (collection, slug)
);

-- Indexes for common query patterns
create index if not exists content_collection_status_idx on content (collection, status, noindex, publish_date desc);
create index if not exists content_category_idx on content (collection, category, status);

-- Row Level Security (public read for published, non-noindex content)
alter table content enable row level security;

create policy "Public read published content"
  on content for select
  using (status = 'published' and noindex = false);

-- ── leads table ────────────────────────────────────────────────────────────
create table if not exists leads (
  id         uuid primary key default gen_random_uuid(),
  email      text not null unique,
  source     text not null default 'website',
  created_at timestamptz not null default now()
);

-- Row Level Security (allow anonymous inserts, no reads)
alter table leads enable row level security;

create policy "Allow anonymous email inserts"
  on leads for insert
  with check (true);

-- ── redirects table (optional) ─────────────────────────────────────────────
-- Used to store redirect rules in the DB if needed.
-- Most redirects should go in public/_redirects for CF Pages.
create table if not exists redirects (
  id               serial primary key,
  old_url          text not null unique,
  new_url          text not null,
  status_code      smallint not null default 301 check (status_code in (301, 302, 410)),
  clicks_16mo      integer not null default 0,
  impressions_16mo integer not null default 0,
  priority         text not null default 'P3' check (priority in ('P0', 'P1', 'P2', 'P3', 'P4'))
);
