// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Used to generate absolute URLs in /registry.json, canonical links, Open
  // Graph tags, and the sitemap.
  site: 'https://wishthemes.com',
  integrations: [
    sitemap({
      // Full-screen previews are a viewer around the theme's own page, not
      // content of their own; the theme detail page is the one to index.
      filter: (page) => !/\/themes\/[^/]+\/preview\/?$/.test(page),
    }),
  ],
});
