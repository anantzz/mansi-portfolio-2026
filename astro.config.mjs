import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/site.ts';

export default defineConfig({
  site: SITE.url,
  integrations: [sitemap()],
});
