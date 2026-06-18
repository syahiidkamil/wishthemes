// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Used to generate absolute URLs in the static /registry.json that AI agents/CLIs fetch.
  site: 'https://wishthemes.com',
});
