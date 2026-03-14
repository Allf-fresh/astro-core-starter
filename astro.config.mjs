// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Update `site` to your production URL before deploying.
// This controls canonical URLs, sitemaps, OG image links, etc.
export default defineConfig({
  site: 'https://example.com',
  // 'never' ensures sitemap URLs match hardcoded canonical tags (no trailing slash).
  // CF Pages serves dist/page/index.html at both /page and /page/ — no redirect needed.
  trailingSlash: 'never',
  integrations: [
    react(),
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      serialize: (item) => {
        const url = item.url;
        // Homepage
        if (url === 'https://example.com/' || url === 'https://example.com') {
          return { ...item, changefreq: 'weekly', priority: 1.0 };
        }
        // Core pages
        if (/\/(pricing|features)\/?$/.test(url)) {
          return { ...item, changefreq: 'weekly', priority: 0.9 };
        }
        // Category indexes
        if (/\/blog\/(how-to|news|guides)\/?$/.test(url)) {
          return { ...item, changefreq: 'weekly', priority: 0.8 };
        }
        // Blog posts
        if (/\/blog\//.test(url)) {
          return { ...item, changefreq: 'monthly', priority: 0.7 };
        }
        // Policy/legal pages
        if (/\/(privacy|terms)\/?$/.test(url)) {
          return { ...item, changefreq: 'yearly', priority: 0.3 };
        }
        // Default
        return { ...item, changefreq: 'monthly', priority: 0.6 };
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: {
    defaultStrategy: 'hover',
  },
});
