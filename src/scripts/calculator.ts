// Skaičiuoklės atnaujinimas naršyklėje.
import { calcView, rowStatus } from '../lib/calc';

function el<T extends Element>(root: Element, name: string): T | null {
  return root.querySelector<T>(`[data-out="${name}"]`);
}

function update(root: HTMLElement) {
  const form = root.querySelector('form')!;
  const data = new FormData(form);
  const model = String(data.get('model') ?? '32b');
  const tps = Number(data.get('tps') ?? 20);
  const users = Number(data.get('users') ?? 1);
  const v = calcView(model, tps, users);

  el(root, 'tps')!.textContent = String(tps);
  el(root, 'reading')!.textContent = v.reading;
  el(root, 'memory')!.textContent = String(v.memory);

  const tbody = el<HTMLTableSectionElement>(root, 'rows')!;
  tbody.replaceChildren(...v.rows.map((r) => {
    const tr = document.createElement('tr');
    if (r.device.id === v.best?.id) tr.className = 'is-rec';
    const th = document.createElement('th');
    th.scope = 'row';
    th.textContent = r.device.name;
    const td = document.createElement('td');
    const st = rowStatus(r);
    td.textContent = st.text;
    if (st.cls) td.className = st.cls;
    tr.append(th, td);
    return tr;
  }));

  el(root, 'result')!.textContent = v.result;
  el(root, 'note')!.textContent = v.note;
  el<HTMLAnchorElement>(root, 'cta')!.href = v.cta;
}

export function initCalculators() {
  document.querySelectorAll<HTMLElement>('[data-calc]').forEach((root) => {
    const form = root.querySelector('form')!;
    form.addEventListener('input', () => update(root));
    form.addEventListener('submit', (e) => e.preventDefault());
    update(root);
  });
}
