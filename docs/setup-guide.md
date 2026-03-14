# Setup Guide

## Prerequisites

- Node.js >= 22.12.0
- A [Supabase](https://supabase.com) account (free tier works)
- A [Cloudflare Pages](https://pages.cloudflare.com) account (for deployment)

---

## 1. Clone and install

```bash
git clone https://github.com/Allf-fresh/astro-core-starter.git my-site
cd my-site
npm install
```

---

## 2. Supabase setup

1. Create a new project at [app.supabase.com](https://app.supabase.com)
2. Go to **SQL Editor** and run the contents of `docs/supabase-schema.sql`
3. Go to **Settings > API** and copy:
   - **Project URL** → `PUBLIC_SUPABASE_URL`
   - **anon public key** → `PUBLIC_SUPABASE_ANON_KEY`

---

## 3. Configure environment variables

```bash
cp .env.example .env
```

Edit `.env`:

```
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

---

## 4. Configure your site

Edit `src/site.config.ts`:

```typescript
export const site = {
  name: 'Your Brand',
  tagline: 'Your tagline here',
  url: 'https://yourdomain.com',
  // ... see file for all options
};
```

---

## 5. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:4321](http://localhost:4321).

The site builds even without Supabase credentials — it just shows empty states where content would appear.

---

## 6. Add content

Insert a row into your Supabase `content` table:

```sql
insert into content (collection, slug, title, meta_description, body_html, category, status, publish_date, author)
values (
  'blog',
  'my-first-post',
  'My First Blog Post',
  'A short description for SEO.',
  '<p>Hello world! This is my first post.</p>',
  'how-to',
  'published',
  current_date,
  'Your Name'
);
```

Restart `npm run dev` to see it appear.

---

## 7. Deploy to Cloudflare Pages

1. Push your repo to GitHub
2. Go to [Cloudflare Pages](https://pages.cloudflare.com) → **Create a project**
3. Connect your GitHub repo
4. Build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
5. Add environment variables:
   - `PUBLIC_SUPABASE_URL`
   - `PUBLIC_SUPABASE_ANON_KEY`
6. Deploy

### Custom domain

In Cloudflare Pages → your project → **Custom domains**, add your domain.

Then update `site.url` in `src/site.config.ts` and `astro.config.mjs` to match your production URL.

Also update `public/robots.txt` to use your real domain.
