import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { page, allPages, jsonld, attr, exists, distFiles, readDist } from './dist.js';
import { SITE } from '../../src/data/site.ts';

const cfg = JSON.parse(readFileSync(new URL('../../vercel.json', import.meta.url), 'utf8'));
const real = allPages().filter((p) => p !== '/404');

test('paieškai atveriame tik su tikrais kontaktais', () => {
  if (SITE.indexable) for (const k of ['email', 'phone', 'rekvizitai']) assert.ok(SITE[k], k);
});

test('pavadinimai ir aprašymai skirtingi ir telpa paieškos rezultate', () => {
  const titles = new Set(), descriptions = new Set();
  for (const p of real) {
    const h = page(p), t = attr(h, /<title>([^<]+)/), d = attr(h, /name="description" content="([^"]+)/);
    assert.ok(t.length <= 66, `${p}: ${t.length}`);
    assert.ok(d.length >= 70 && d.length <= 170, `${p}: ${d.length}`);
    assert.equal((h.match(/<h1/g) || []).length, 1, p);
    titles.add(t); descriptions.add(d);
  }
  assert.equal(titles.size, real.length);
  assert.equal(descriptions.size, real.length);
});

test('canonical sutampa su puslapiu, o sitemap turi visus puslapius', () => {
  const map = distFiles().filter((f) => /^sitemap-\d+\.xml$/.test(f)).map(readDist).join('');
  for (const p of real) {
    assert.equal(attr(page(p), /rel="canonical" href="([^"]+)"/), 'https://nodas.lt' + p, p);
    assert.ok(map.includes(`<loc>https://nodas.lt${p}</loc>`), p);
  }
  assert.match(map, /dgx-spark-lietuvoje<\/loc><lastmod>20/);
});

test('visos vidinės nuorodos ir nukreipimai veda į esamus puslapius', () => {
  for (const p of allPages()) {
    for (const [, u] of page(p).matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) assert.ok(exists(u), `${p} -> ${u}`);
  }
  for (const r of cfg.redirects) {
    assert.ok(!exists(r.source), r.source);
    assert.ok(r.destination.endsWith('.xml') ? distFiles().includes(r.destination.slice(1)) : exists(r.destination), r.destination);
  }
});

test('struktūrizuoti duomenys: be tuščių laukų ir be prekių be kainos', () => {
  for (const p of real) {
    const text = JSON.stringify(jsonld(page(p)));
    assert.doesNotMatch(text, /:""|:null|\[TEL/, p);
    for (const item of jsonld(page(p))) if (item['@type'] === 'Product') assert.ok(item.offers, p);
  }
  assert.deepEqual(jsonld(page('/')).map((i) => i['@type']), ['WebSite', 'Organization']);
});

test('logotipas ir piktogramos yra', () => {
  for (const f of ['logo.png', 'favicon.png', 'apple-touch-icon.png', 'favicon.svg']) assert.ok(distFiles().includes(f), f);
});
