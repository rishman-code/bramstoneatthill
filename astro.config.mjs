import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Pages stay static. The Vercel adapter is only here so that
// src/pages/api/notify.ts can run as a serverless function.
export default defineConfig({
  site: 'https://www.bramstoneatthill.co.uk',
  trailingSlash: 'never',
  build: { format: 'directory' },
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/api/') })],
});
