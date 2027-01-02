// Paslaugos, jų kainos ir skaičiuoklės modeliai vienoje vietoje. Kainos galutinės.

export type ModelPreset = { id: string; label: string; paramsB: number; activeB: number; sizeGB: number; example: string; hint: string };

export const models: ModelPreset[] = [
  { id: '8b', label: 'Mažas (8B)', paramsB: 8, activeB: 8, sizeGB: 4.92, example: 'Llama 3.1 8B', hint: 'paprasti tekstai, santraukos' },
  { id: '32b', label: 'Vidutinis (32B)', paramsB: 32, activeB: 32, sizeGB: 19.8, example: 'Qwen3 32B', hint: 'rimtas darbas su dokumentais' },
  { id: '70b', label: 'Didelis (70B)', paramsB: 70, activeB: 70, sizeGB: 42.5, example: 'Llama 3.3 70B', hint: 'arti ChatGPT lygio' },
  { id: '120b', label: 'Labai didelis (120B)', paramsB: 117, activeB: 5.1, sizeGB: 63.4, example: 'gpt-oss-120b (MoE)', hint: 'didžiausi atviri modeliai' },
];

export type Service = { slug: string; group: 'web' | 'ai'; name: string; priceFrom: number; unit?: '€/mėn.'; audience: string; short: string };

export const services: Service[] = [
  { slug: 'remontas', group: 'web', name: 'Svetainių remontas', priceFrom: 39, audience: 'Įmonėms', short: 'Sutaisome lėtą, sugedusią ar nulaužtą svetainę.' },
  { slug: 'prieziura', group: 'web', name: 'Svetainių priežiūra', priceFrom: 29, unit: '€/mėn.', audience: 'Įmonėms', short: 'Stebime, atnaujiname, darome atsargines kopijas ir smulkius pakeitimus.' },
  { slug: 'idiegimas', group: 'ai', name: 'AI diegimas ir konfigūravimas', priceFrom: 149, audience: 'Namams ir įmonėms', short: 'Įdiegiame ir sukonfigūruojame privatų AI jūsų kompiuteryje ar serveryje. Paiešką dokumentuose ir kelis vartotojus pridedame pagal poreikį.' },
  { slug: 'palaikymas-namams', group: 'ai', name: 'AI palaikymas namams', priceFrom: 29, unit: '€/mėn.', audience: 'Namams', short: 'Atnaujinimai, nauji modeliai ir pagalba, kai kas nors neveikia.' },
  { slug: 'palaikymas-verslui', group: 'ai', name: 'AI palaikymas verslui', priceFrom: 99, unit: '€/mėn.', audience: 'Įmonėms', short: 'Atnaujinimai, nauji modeliai, vartotojų pagalba, prioritetinis atsakymas.' },
];

const fmtEur = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// „nuo 149 €“ / „nuo 29 €/mėn.“ iš paslaugos kainos. Visur svetainėje naudokite šią funkciją.
export function priceText(serviceSlug: string): string {
  const s = services.find((x) => x.slug === serviceSlug);
  if (!s) throw new Error(`Nežinoma paslauga: ${serviceSlug}`);
  return `nuo ${fmtEur(s.priceFrom)} €${s.unit ? '/mėn.' : ''}`;
}
