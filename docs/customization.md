# Customization Guide

## Changing brand colors

The accent color is defined in `src/styles/global.css` under `@theme`:

```css
@theme {
  --color-lime-50: #f7fee7;
  /* ... */
  --color-lime-400: #a3e635;
  --color-lime-500: #84cc16;
}
```

Replace the lime color values with your brand color. All `text-lime-*`, `bg-lime-*`, and `border-lime-*` classes throughout the components will update automatically.

Also update `site.colors.accentHex` in `src/site.config.ts` to match.

---

## Changing fonts

In `src/styles/global.css`, change the `--font-sans` token:

```css
@theme {
  --font-sans: 'Your Font', system-ui, sans-serif;
}
```

Then update the Google Fonts link in `src/layouts/Base.astro` to load your font.

---

## Adding blog categories

1. Add the category slug to `site.blog.categories` in `src/site.config.ts`:

```typescript
blog: {
  categories: ['how-to', 'news', 'guides', 'your-new-category'],
},
```

2. Create the category pages:

```
src/pages/blog/your-new-category/index.astro
src/pages/blog/your-new-category/[slug].astro
```

Copy an existing category page (e.g., `src/pages/blog/how-to/`) and update the category name.

3. Add entries in the `content` Supabase table with `category = 'your-new-category'`.

---

## Adding nav items

Edit `site.nav` in `src/site.config.ts`:

```typescript
nav: [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  // Add with dropdown:
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { href: '/docs', label: 'Documentation', desc: 'Guides and API reference' },
      { href: '/blog', label: 'Blog', desc: 'Latest articles' },
    ],
  },
],
```

---

## Adding footer columns

Edit `site.footer.columns` in `src/site.config.ts`:

```typescript
footer: {
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    // Add more columns here
  ],
},
```

---

## Replacing the logo

In `src/components/Header.astro` and `src/components/Footer.astro`, find the logo section:

```astro
<span class="text-xl font-bold tracking-tight leading-none text-lime-400">
  {site.name}
</span>
```

Replace it with your SVG logo or an `<img>` tag:

```astro
<img src="/images/logo.svg" alt={site.name} class="h-8 w-auto" />
```

---

## Sitemap priorities

Edit the `serialize` function in `astro.config.mjs` to set custom priorities for your URL structure.
