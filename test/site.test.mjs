import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('Astro static Cloudflare Pages build outputs index.html and media assets', () => {
  const distDir = path.resolve(import.meta.dirname, '..', 'dist');
  const indexPath = path.join(distDir, 'index.html');
  assert.equal(fs.existsSync(indexPath), true, 'Expected dist/index.html after astro build');
  const html = fs.readFileSync(indexPath, 'utf8');
  assert.match(html, /VertexCloud/);
  assert.equal(fs.existsSync(path.join(distDir, 'images', 'hero-dashboard.png')), true);
  assert.equal(fs.existsSync(path.join(distDir, 'images', 'feature-workflow.png')), true);
});
