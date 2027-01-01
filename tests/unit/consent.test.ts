import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readConsent, safeLocation } from '../../src/scripts/consent.ts';

test('Google mato tik puslapį ir kampanijos žymas, ne žmogaus tekstą', () => {
  assert.equal(safeLocation('https://nodas.lt/kontaktai?tema=Jonas%20a@b.lt&plan=x&utm_source=fb#forma'), 'https://nodas.lt/kontaktai?utm_source=fb');
  assert.equal(safeLocation('https://nodas.lt/'), 'https://nodas.lt/');
});

test('sutikimas galioja metus, o sugadintas įrašas reiškia „neklausta“', () => {
  const now = Date.now(), day = 86_400_000;
  assert.equal(readConsent(JSON.stringify({ v: 'granted', at: now - 300 * day }), now), 'granted');
  assert.equal(readConsent(JSON.stringify({ v: 'denied', at: now }), now), 'denied');
  assert.equal(readConsent(JSON.stringify({ v: 'granted', at: now - 366 * day }), now), null);
  for (const bad of [null, '', '{', '{"v":"yes","at":1}', '{"v":"granted"}']) assert.equal(readConsent(bad, now), null);
});
