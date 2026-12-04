# Pagespeed Pathway Demo

Cloudflare Pages static Astro showcase built to demonstrate Swayashin's `pagespeed@1.0.0` Core Web Vitals remediation workflow.

## Seeded Performance Audits
- **Render-blocking stylesheets** (`astro.config.mjs` sets `build.inlineStylesheets: 'never'`)
- **Font display & preconnect** (`BaseLayout.astro` loads external Google Fonts without `display=swap` or `rel="preconnect"`)
- **LCP image discovery & compression** (`Hero.astro` renders oversized uncompressed PNG `/images/hero-dashboard.png` with `loading="lazy"`, missing `width`/`height`, and no `fetchpriority="high"`)
- **Unsized secondary images** (`FeatureShowcase.astro` renders `/images/feature-workflow.png` without explicit geometry)
- **Render-blocking / unminified client script** (`public/scripts/telemetry-widget.js` loaded without `defer`)

## Local Build & Cloudflare Pages Deploy (Separate Demo Account)

```bash
npm install
npm run build
npm test
```

Connect this repository to your dedicated demo Cloudflare Pages account (`Build command: npm run build`, `Build output directory: dist`), or deploy from an authenticated demo session:

```bash
npx wrangler pages deploy dist --project-name pagespeed-pathway-demo
```
