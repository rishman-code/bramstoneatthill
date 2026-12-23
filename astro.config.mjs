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
  // Unsplash and Pexels photos (src/data/photos.ts) are downloaded and resized at build time.
  image: { domains: ['images.unsplash.com', 'images.pexels.com', ...(process.env.PHOTO_BASE ? [new URL(process.env.PHOTO_BASE).hostname] : [])] },
  adapter: vercel(),
  integrations: [sitemap({ lastmod: new Date(), filter: (page) => !page.includes('/api/') })],
});
