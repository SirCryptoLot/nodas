import { test } from 'node:test';
import assert from 'node:assert/strict';
import { page, allPages } from './dist.js';

test('header has an icon menu button and a compact quote button on every page', () => {
  for (const p of allPages()) {
    const h = page(p);
    assert.match(h, /class="nav-toggle"[^>]*aria-label="Meniu"/, p);
    assert.match(h, /class="nav-toggle"[\s\S]*?<svg/, p);
    assert.match(h, /class="btn btn-primary nav-cta"[^>]*href="\/kontaktai"|href="\/kontaktai"[^>]*class="btn btn-primary nav-cta"/, p);
  }
});

test('ai page guides are a horizontal scroller', () => {
  const h = page('/ai');
  assert.ok((h.match(/class="[^"]*\bscroller\b/g) || []).length >= 1);
});
