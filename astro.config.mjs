import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: {
    // Inline small stylesheets automatically to remove render-blocking CSS requests
    inlineStylesheets: 'auto',
  },
});
