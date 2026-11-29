import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Replace with the real domain once it is chosen.
export default defineConfig({
  site: 'https://www.bramstoneatthill.co.uk',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
