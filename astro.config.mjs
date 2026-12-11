import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: {
    // Inline small stylesheets to remove render-blocking stylesheet requests
    inlineStylesheets: 'auto',
  },
});
