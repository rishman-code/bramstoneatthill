import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.bramstoneatthill.co.uk',
  trailingSlash: 'never',
  build: { format: 'directory' },
  integrations: [sitemap({ lastmod: new Date() })],
});
