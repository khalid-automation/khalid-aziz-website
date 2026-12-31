import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Set SITE_URL to the live domain before deploying. Canonicals, sitemap and robots.txt read it.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://example.com',
  devToolbar: { enabled: false },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: { plugins: [tailwindcss()] },
});
