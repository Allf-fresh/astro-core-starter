# astro-core-starter

> The fastest way to launch a content site with Astro 5.

Astro 5 + Tailwind CSS 4 + Supabase blog + full SEO setup, deployable to Cloudflare Pages in minutes.

## What's included

- **Astro 5** — Static-first, zero JS by default
- **Tailwind CSS 4** — Dark mode, design tokens, ready to rebrand
- **Supabase blog** — Database-driven, 3 categories, dynamic routing
- **SEO library** — FAQPage, HowTo, Article, Breadcrumb JSON-LD schemas
- **Sitemap** — Auto-generated with custom priority rules
- **RSS feed** — Auto-generated from blog content
- **Cloudflare Pages ready** — `_redirects`, `_headers`, optimal config
- **Config-driven** — One file controls all branding, nav, CTAs, footer

## Quick Start

```bash
git clone https://github.com/Allf-fresh/astro-core-starter.git my-site
cd my-site
npm install
cp .env.example .env
# Fill in your Supabase credentials in .env
npm run dev
```

Edit `src/site.config.ts` to set your brand name, colors, nav, and CTAs.

## Configuration

Everything lives in `src/site.config.ts`:

```typescript
export const site = {
  name: 'My Brand',
  tagline: 'Your tagline here',
  url: 'https://yourdomain.com',
  nav: [...],
  cta: { text: 'Get Started', href: '/pricing' },
  footer: { columns: [...] },
};
```

## Deployment

1. Push to GitHub
2. Connect to Cloudflare Pages
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add env vars: `PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_ANON_KEY`

See `docs/setup-guide.md` for detailed instructions.

## What's NOT included

This is the core starter — minimal by design. For a full SaaS marketing site (pricing, features, compare pages), use [astro-saas-starter](https://github.com/Allf-fresh/astro-saas-starter). For a review/affiliate site, use [astro-review-starter](https://github.com/Allf-fresh/astro-review-starter).

## License

MIT — use it for anything.
