// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/** SITE_URL is the domain, BASE_PATH the folder the site is served from. */
export default defineConfig({
  site: process.env.SITE_URL || 'https://kopecvisuals.nagweeb.workers.dev',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Keeps a PostCSS config in a parent folder from being picked up.
  vite: { css: { postcss: { plugins: [] } } },
});
