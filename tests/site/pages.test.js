import { test } from 'node:test';
import assert from 'node:assert/strict';
import { page, allPages, exists, jsonld, attr, readDist } from './dist.js';

const CORE = ['/', '/ai', '/svetaines', '/svetainiu-remontas', '/svetainiu-prieziura', '/pavyzdziai', '/diegimas', '/necenzuruoti-modeliai', '/duk', '/privatumas'];
const PLACEHOLDERS = ['[TELEFONAS]', '[EL. PAŠTAS]', '[REKVIZITAI]'];

const text = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;| /g, ' ').replace(/\s+/g, ' ');

test('core pages exist', () => {
  for (const p of CORE) assert.ok(exists(p), p);
});

test('every page has unique title and description', () => {
  const titles = new Map();
  const descs = new Map();
  for (const p of allPages().filter((p) => p !== '/404')) {
    const h = page(p);
    const t = attr(h, /<title>([^<]+)<\/title>/);
    const d = attr(h, /<meta name="description" content="([^"]+)"/);
    assert.ok(t && d, p);
    assert.ok(!titles.has(t), `duplicate title ${t}: ${p} & ${titles.get(t)}`);
    assert.ok(!descs.has(d), `duplicate description: ${p} & ${descs.get(d)}`);
    assert.ok(d.length >= 70 && d.length <= 170, `${p} description length ${d.length}`);
    titles.set(t, p);
    descs.set(d, p);
  }
});

test('canonical equals https://nodas.lt + path', () => {
  for (const p of allPages().filter((p) => p !== '/404')) {
    const c = attr(page(p), /<link rel="canonical" href="([^"]+)"/);
    assert.equal(c, 'https://nodas.lt' + p, p);
  }
});

test('exactly one h1 per page', () => {
  for (const p of allPages()) {
    assert.equal((page(p).match(/<h1[\s>]/g) || []).length, 1, p);
  }
});

test('duk has FAQPage jsonld with all faq items', () => {
  const h = page('/duk');
  const faq = jsonld(h).find((j) => j['@type'] === 'FAQPage');
  assert.ok(faq);
  assert.ok(faq.mainEntity.length >= 8);
  for (const q of faq.mainEntity) assert.ok(h.includes(q.name.replace(/"/g, '&quot;')) || h.includes(q.name), q.name);
});

test('home presents all four services and has Organization jsonld', () => {
  const h = page('/');
  const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
  for (const href of ['/svetaines', '/svetainiu-remontas', '/svetainiu-prieziura', '/ai', '/pavyzdziai', '/kontaktai']) assert.ok(main.includes(`href="${href}`), href);
  assert.ok(jsonld(h).some((j) => j['@type'] === 'Organization'));
});

test('examples are labelled as made up and never name a client', () => {
  for (const p of ['/', '/pavyzdziai']) {
    const h = page(p);
    assert.ok(text(h).match(/išgalvot/), p);
    assert.doesNotMatch(h, /vlado/i, p);
  }
  assert.ok(page('/pavyzdziai').includes('href="https://studija.nodas.lt"'));
});

test('website pages promise no price', () => {
  for (const p of ['/svetaines', '/pavyzdziai']) assert.doesNotMatch(text(page(p)), /\d ?€/, p);
});

test('ai page links to diegimas, skaiciuokle, necenzuruoti-modeliai, kontaktai', () => {
  const h = page('/ai');
  const main = h.slice(h.indexOf('<main'), h.indexOf('</main>'));
  for (const href of ['/diegimas', '/skaiciuokle', '/necenzuruoti-modeliai', '/kontaktai']) {
    assert.ok(main.includes(`href="${href}`), href);
  }
});

test('necenzuruoti page states user responsibility', () => {
  assert.ok(text(page('/necenzuruoti-modeliai')).includes('atsako naudotojas'));
});

test('privatumas covers GDPR basics', () => {
  const t = text(page('/privatumas'));
  for (const s of ['Resend', 'Vercel', '12 mėnesių', 'slapukus _ga', 'Google Ireland', '14 mėnesių', 'Valstybinei duomenų apsaugos inspekcijai']) assert.ok(t.includes(s), s);
});

test('no contact placeholder is ever shown', () => {
  for (const p of allPages()) for (const ph of PLACEHOLDERS) assert.ok(!page(p).includes(ph), `${p} contains ${ph}`);
});

test('404 page exists and is not in sitemap', () => {
  assert.ok(exists('/404'));
  assert.doesNotMatch(readDist('sitemap-0.xml'), /404/);
});

test('every "nuo N €" on any page is a current catalog service price', () => {
  const allowed = new Set(['nuo 39 €', 'nuo 149 €', 'nuo 29 €/mėn.', 'nuo 99 €/mėn.']);
  for (const p of allPages()) {
    for (const m of text(page(p)).matchAll(/nuo \d[\d ]* €(\/mėn\.)?/g)) {
      assert.ok(allowed.has(m[0]), `${p}: ${m[0]}`);
    }
  }
});

test('service pages show their price on the page and in the schema', () => {
  for (const [p, price, min, n] of [['/svetainiu-remontas', 'nuo 39 €', 39, 1], ['/svetainiu-prieziura', 'nuo 29 €/mėn.', 29, 1], ['/diegimas', 'nuo 149 €', 149, 3]]) {
    const t = text(page(p));
    assert.ok(t.includes(price) && t.includes('galutin'), p);
    const found = jsonld(page(p)).filter((j) => j['@type'] === 'Service');
    assert.equal(found.length, n, p);
    assert.equal(found[0].offers.priceSpecification.minPrice, min, p);
  }
});

test('hardware is no longer sold anywhere', () => {
  for (const p of allPages()) {
    assert.doesNotMatch(page(p), /href="\/(iranga|konfiguratorius|dgx)/, p);
    assert.doesNotMatch(text(page(p)), /AI įrang|Verslo AI serveris|tiekėjo garantij/i, p);
  }
});

test('repair and care promise no response time or guarantee', () => {
  for (const p of ['/svetainiu-remontas', '/svetainiu-prieziura']) assert.doesNotMatch(text(page(p)), /24\/7|visą parą|per \d+ ?(val|min|h)|99[.,]9|garantuo/i, p);
});

test('no double full stop after a monthly price', () => {
  for (const p of allPages()) assert.doesNotMatch(page(p), /mėn\.\./, p);
});
