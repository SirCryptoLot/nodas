import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SITE } from '../../src/data/site.ts';
import { page } from './dist.js';

test('kontaktai has form with all plan options and privacy link', () => {
  const h = page('/kontaktai');
  assert.match(h, /<form[^>]*id="forma"/);
  for (const n of ['name', 'contact', 'plan', 'topic', 'message', 'website']) assert.match(h, new RegExp(`name="${n}"`), n);
  for (const v of ['svetaine', 'idiegimas', 'dgx-spark', 'rtx5090', 'rtx5090x2', 'rtxpro6000', 'dgx-station', 'verslo-serveris', 'palaikymas', 'necenzuruotas', 'nezinau']) {
    assert.match(h, new RegExp(`<option value="${v}"`), v);
  }
  assert.match(h, /id="forma-zinute"[^>]*aria-live="polite"/);
  assert.match(h, /href="\/privatumas"/);
  assert.ok(h.includes('Jūsų duomenis naudosime tik atsakyti į užklausą'));
});

test('kontaktai shows only the contacts that are filled in', () => {
  const main = page('/kontaktai').split('<main')[1].split('</main>')[0];
  assert.equal(/data-email/.test(main), SITE.email !== '');
  assert.equal(/data-phone/.test(main), SITE.phone !== '');
  assert.ok(main.includes('Visą Lietuvą'));
});

test('form posts to the API even without JavaScript (no GET with personal data)', () => {
  const h = page('/kontaktai');
  assert.match(h, /<form[^>]*method="post"/);
  assert.match(h, /<form[^>]*action="\/api\/contact"/);
  assert.doesNotMatch(h, /name="contact"[^>]*autocomplete="email"/);
});
