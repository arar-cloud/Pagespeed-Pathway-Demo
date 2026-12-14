import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: {
    // Inline bundled stylesheets to remove render-blocking CSS requests
    inlineStylesheets: 'always',
  },
});
