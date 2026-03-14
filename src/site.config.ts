// site.config.ts — Edit this file to configure your site
// This single file controls all branding, nav, CTAs, footer, analytics, and blog settings.

export const site = {
  name: 'My Brand',
  tagline: 'Your tagline here',
  description: 'A brief description of your product for meta tags.',
  url: 'https://example.com',

  colors: {
    accent: 'lime',        // Tailwind color name (used for reference/docs)
    accentHex: '#a3e635',  // Hex for OG images, emails
  },

  nav: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Blog', href: '/blog' },
  ] as NavItem[],

  cta: {
    text: 'Get Started',
    href: '/pricing',
    subtext: 'Free 14-day trial',
    login: { text: 'Log In', href: '/login' },
  },

  footer: {
    tagline: 'Your short brand tagline.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '/features' },
          { label: 'Pricing', href: '/pricing' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Blog', href: '/blog' },
          { label: 'Documentation', href: '/docs' },
        ],
      },
    ] as FooterColumn[],
    legal: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
    copyright: 'My Brand',
  },

  social: {
    twitter: '',   // '@yourbrand' or leave empty
    github: '',    // 'https://github.com/yourbrand' or leave empty
  },

  blog: {
    supabaseTable: 'content',
    supabaseCollection: 'blog',
    categories: ['how-to', 'news', 'guides'] as string[],
  },

  analytics: {
    cloudflareBeaconToken: '',  // Cloudflare Web Analytics token
    posthogKey: '',             // PostHog project API key
    posthogHost: 'https://us.i.posthog.com',
  },
};

export type NavItem = {
  label: string;
  href?: string;
  children?: { href: string; label: string; desc?: string }[];
};

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};
