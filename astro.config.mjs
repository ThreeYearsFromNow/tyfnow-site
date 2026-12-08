// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import site from './src/content/site.json' with { type: 'json' };

// Strict content security policy: no inline scripts or styles, so Astro must
// write every stylesheet and script to its own file.
export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  build: {
    format: 'directory',
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
