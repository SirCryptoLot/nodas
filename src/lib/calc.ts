// Skaičiuoklė „Kokio kompiuterio reikia AI?“. Nieko neparduoda: rodo, kiek atminties reikia
// ir kaip veiktų kelios žinomos vaizdo plokštės. Greitį skaičiuoja src/lib/perf.ts (llama.cpp matavimai).
import { models } from '../data/catalog.ts';
import type { ModelPreset } from '../data/catalog.ts';
import { gpus, cpus } from '../data/parts.ts';
import type { Model } from '../data/parts.ts';
import { estimate, needGB } from './perf.ts';
import type { System } from './perf.ts';

export const WORDS_PER_TOKEN = 0.6;

export type Device = { id: string; name: string; system: System };
export type Row = { device: Device; fits: boolean; tps: number; meets: boolean };

const pc = (id: string, name: string): Device => ({
  id, name, system: { kind: 'pc', gpu: gpus.find((g) => g.id === id)!, gpuCount: 1, cpu: cpus.find((c) => c.id === 'r9-9950x')!, ramGB: 64 },
});

// Nuo mažiausios iki didžiausios: rezultatas yra pirmoji, kurios užtenka.
export const devices: Device[] = [
  pc('rtx3060', 'NVIDIA RTX 3060, 12 GB'),
  pc('rtx5060ti', 'NVIDIA RTX 5060 Ti, 16 GB'),
  pc('rtx4090', 'NVIDIA RTX 4090, 24 GB'),
  pc('rtx5090', 'NVIDIA RTX 5090, 32 GB'),
  pc('rtxpro6000', 'NVIDIA RTX PRO 6000, 96 GB'),
  { id: 'mac-m4max', name: 'Mac Studio M4 Max, 128 GB', system: { kind: 'unified', device: { id: 'mac-m4max', name: 'Mac Studio M4 Max', usableGB: 96, bandwidthGBs: 546, tg7b: null } } },
];

const asModel = (m: ModelPreset): Model => ({
  id: m.id, name: m.label, sizeGB: m.sizeGB, totalB: m.paramsB, activeB: m.activeB, uncensored: false,
});

// Lyginame tik tai, kas telpa į vaizdo plokštės / bendrą atmintį.
export function tokensPerSecond(device: Device, model: ModelPreset, users: number): number {
  const e = estimate(device.system, asModel(model), 'llamacpp', users);
  return e.mode === 'vram' ? e.tps : 0;
}

export function readingLabel(tps: number): string {
  const words = tps * WORDS_PER_TOKEN;
  if (words < 3) return 'lėčiau nei skaitote';
  if (words <= 6) return 'maždaug kaip skaitote';
  return 'greičiau nei skaitote';
}

export type CalcView = { memory: number; reading: string; rows: Row[]; best: Device | null; result: string; note: string; cta: string };

// Tą pačią funkciją naudoja serveris (pradinis vaizdas) ir naršyklė.
export function calcView(modelId: string, tps: number, users: number): CalcView {
  const model = models.find((m) => m.id === modelId) ?? models[1];
  const memory = Math.round(needGB(asModel(model), users) * 10) / 10;
  const rows = devices.map((device) => {
    const speed = tokensPerSecond(device, model, users);
    return { device, fits: speed > 0, tps: speed, meets: speed >= tps };
  });
  const enough = rows.find((r) => r.meets);
  const fitting = rows.filter((r) => r.fits);
  const best = enough ?? (fitting.length ? fitting.reduce((a, b) => (b.tps > a.tps ? b : a)) : null);
  return {
    memory,
    reading: readingLabel(tps),
    rows,
    best: best?.device ?? null,
    result: best ? best.device.name : 'Reikia serverio',
    note: enough
      ? 'Mažiausia iš sąrašo, kurios užtenka. Tiks ir kita, jei atminties turi ne mažiau ir ji panašaus greičio.'
      : best
        ? 'Norimo greičio nepasiekia nė viena iš sąrašo. Ši būtų greičiausia.'
        : 'Nė viena iš sąrašo šio modelio netalpina.',
    cta: `/kontaktai?plan=idiegimas&tema=${encodeURIComponent(`Skaičiuoklė: ${model.label}, ${tps} tok/s, ${users} vart.`)}`,
  };
}

export function rowStatus(r: Row): { text: string; cls: string } {
  if (!r.fits) return { text: 'netelpa', cls: 'no' };
  return { text: `~${r.tps} tok/s${r.meets ? ' ✓' : ''}`, cls: r.meets ? 'ok' : '' };
}
