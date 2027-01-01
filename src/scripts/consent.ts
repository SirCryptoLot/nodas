// Google Analytics tik gavus lankytojo sutikimą (kaip parted.lt). Kol nepaspausta „Sutinku“, iš Google nieko neįkeliama.
export const GA_ID = 'G-QC3MQYL22K';
const KEY = 'nodas-slapukai';
const YEAR_MS = 365 * 24 * 3600 * 1000;
const LIVE_HOSTS = ['nodas.lt', 'www.nodas.lt'];
const OFF = `ga-disable-${GA_ID}`; // Google jungiklis: kol true, gtag.js nieko nesiunčia

export type Consent = 'granted' | 'denied';
type GaWindow = { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<string, unknown>;
const win = () => window as unknown as GaWindow;

/** Adresas, kurį gali matyti Google: lieka tik kampanijų žymos, nes ?tema= gali turėti žmogaus tekstą. */
export function safeLocation(href: string): string {
  const url = new URL(href);
  const kept = new URLSearchParams();
  url.searchParams.forEach((value, key) => { if (/^utm_(source|medium|campaign|term|content)$/.test(key)) kept.append(key, value); });
  const query = kept.toString();
  return url.origin + url.pathname + (query ? `?${query}` : '');
}

/** Pasirinkimas galioja metus, tada klausiame iš naujo. */
export function readConsent(saved: string | null, now = Date.now()): Consent | null {
  try {
    const value = JSON.parse(saved ?? 'null') as { v?: unknown; at?: unknown } | null;
    if (value?.v !== 'granted' && value?.v !== 'denied') return null;
    return typeof value.at === 'number' && now - value.at < YEAR_MS ? value.v : null;
  } catch { return null; }
}

function getConsent(): Consent | null {
  try { return readConsent(localStorage.getItem(KEY)); } catch { return null; }
}

function start() {
  const w = win();
  if (w.gtag || !LIVE_HOSTS.includes(location.hostname)) return;
  w.dataLayer = w.dataLayer || [];
  // gtag.js skaito patį arguments objektą, kaip Google pavyzdyje
  w.gtag = function gtag() { w.dataLayer!.push(arguments); };
  w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  // „set“, o ne „config“ parametrai: Google žyma pati paleidžia savo config ir mūsiškį praleidžia.
  // cookie_domain none: slapukas lieka tik nodas.lt, jo negauna klientų pavyzdžiai *.nodas.lt
  w.gtag('set', { page_location: safeLocation(location.href), page_referrer: document.referrer && safeLocation(document.referrer), cookie_domain: 'none' });
  w.gtag('js', new Date());
  w.gtag('config', GA_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

function stop() {
  const w = win();
  w.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  w[OFF] = true;
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]!.trim();
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    for (const domain of ['', `; domain=${location.hostname}`]) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
}

/** Vienas veiksmas ataskaitoms, pvz. išsiųsta užklausa. Be sutikimo nieko nedaro. */
export function gaEvent(name: string) {
  if (getConsent() === 'granted') win().gtag?.('event', name);
}

export function initConsent() {
  const banner = document.getElementById('slapukai');
  if (!banner) return;
  const choose = (v: Consent) => {
    try { localStorage.setItem(KEY, JSON.stringify({ v, at: Date.now() })); } catch { /* privatus langas */ }
    banner.hidden = true;
    if (v === 'denied') return stop();
    delete win()[OFF];
    if (win().gtag) win().gtag!('consent', 'update', { analytics_storage: 'granted' });
    else start();
  };
  banner.querySelector('[data-sutinku]')!.addEventListener('click', () => choose('granted'));
  banner.querySelector('[data-nesutinku]')!.addEventListener('click', () => choose('denied'));
  // Poraštėje: pakeisti pasirinkimą bet kada
  document.querySelector('[data-slapukai]')?.addEventListener('click', () => { banner.hidden = false; banner.focus(); });
  const consent = getConsent();
  if (consent === null) banner.hidden = false;
  if (consent === 'granted') start();
}
