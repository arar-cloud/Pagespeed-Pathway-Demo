import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  build: {
    // Deliberately disabled for PageSpeed Pathway demo (render-blocking CSS audit)
    inlineStylesheets: 'always',
  },
});
