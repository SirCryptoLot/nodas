import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readDist, distFiles } from './dist.js';
import { SITE } from '../../src/data/site.ts';

test('robots follows SITE.indexable and names the sitemap', () => {
  const r = readDist('robots.txt');
  if (SITE.indexable) {
    assert.match(r, /Allow: \/\n/);
    assert.doesNotMatch(r, /Disallow/);
    assert.match(r, /Sitemap: https:\/\/nodas\.lt\/sitemap-index\.xml/);
  } else assert.match(r, /Disallow: \/\n/);
});

test('sitemap lists home and excludes 404', () => {
  const maps = distFiles().filter((f) => /^sitemap-\d+\.xml$/.test(f)).map(readDist).join('\n');
  assert.match(maps, /<loc>https:\/\/nodas\.lt\/?<\/loc>/);
  assert.doesNotMatch(maps, /404/);
});
