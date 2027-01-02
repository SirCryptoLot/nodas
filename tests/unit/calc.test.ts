import { test } from 'node:test';
import assert from 'node:assert/strict';
import { models } from '../../src/data/catalog.ts';
import { calcView, devices, readingLabel, tokensPerSecond, rowStatus } from '../../src/lib/calc.ts';

const dev = (id: string) => devices.find((d) => d.id === id)!;
const model = (id: string) => models.find((m) => m.id === id)!;

test('70B vienam žmogui reikia apie 47 GB (42,5 GB failas ir kontekstas)', () => {
  assert.ok(Math.abs(calcView('70b', 20, 1).memory - 46.75) <= 0.1);
});

test('RTX 5090 su 8B: 226 tok/s pagal matavimą', () => {
  assert.equal(tokensPerSecond(dev('rtx5090'), model('8b'), 1), 226);
});

test('daugiau žmonių, mažesnis greitis kiekvienam', () => {
  assert.ok(tokensPerSecond(dev('rtx5090'), model('8b'), 20) < tokensPerSecond(dev('rtx5090'), model('8b'), 1) / 3);
});

test('rezultatas yra mažiausia, kurios užtenka', () => {
  assert.equal(calcView('8b', 30, 1).best!.id, 'rtx3060');
  const v = calcView('32b', 20, 1);
  assert.equal(v.best!.id, 'rtx4090');
  assert.match(v.note, /Mažiausia iš sąrašo/);
  assert.equal(rowStatus(v.rows.find((r) => r.device.id === 'rtx3060')!).text, 'netelpa');
});

test('kai greičio nepasiekia niekas, tai pasakoma', () => {
  const v = calcView('70b', 100, 20);
  assert.ok(v.rows.every((r) => !r.meets));
  assert.match(v.note, /nepasiekia nė viena/);
});

test('kiekvienam pasirinkimui yra atsakymas ir nuoroda į formą', () => {
  for (const m of models) for (const users of [1, 5, 20]) for (const tps of [5, 50, 100]) {
    const v = calcView(m.id, tps, users);
    assert.ok(v.best, `${m.id} ${users}`);
    assert.match(v.cta, /^\/kontaktai\?plan=idiegimas&tema=Skai/);
  }
});

test('skaitymo greičio ribos', () => {
  assert.equal(readingLabel(4), 'lėčiau nei skaitote');
  assert.equal(readingLabel(8), 'maždaug kaip skaitote');
  assert.equal(readingLabel(40), 'greičiau nei skaitote');
});
