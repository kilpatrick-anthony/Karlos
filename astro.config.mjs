import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://karlosconlonmenswear.ie',
  trailingSlash: 'always',
  output: 'static',
  integrations: [sitemap()],
});
