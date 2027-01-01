// Struktūrizuoti duomenys (schema.org JSON-LD) Google'ui.
import type { Product } from '../data/catalog.ts';

type Site = { name: string; url: string; email: string; phone: string; areaServed: string };

const country = (site: Site) => ({ '@type': 'Country', name: site.areaServed });
const LOGO = '/logo.png';
const orgId = (site: Site) => site.url + '/#organization';
const ref = (site: Site) => ({ '@type': 'Organization', '@id': orgId(site), name: site.name, url: site.url });

/** Kas esame. Tuščių kontaktų į duomenis nededame. */
export function organization(site: Site): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(site),
    name: site.name,
    url: site.url,
    logo: { '@type': 'ImageObject', url: site.url + LOGO, width: 512, height: 512 },
    image: site.url + '/og.png',
    description: 'Svetainės, privatus AI ir jam skirta įranga įmonėms.',
    ...(site.email && { email: site.email }),
    ...(site.phone && { telephone: site.phone }),
    areaServed: country(site),
  };
}

/** Pavadinimas, kurį Google rodo virš rezultato. */
export function website(site: Site): object {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': site.url + '/#website', name: site.name, alternateName: 'nodas.lt', url: site.url + '/', inLanguage: 'lt', publisher: { '@id': orgId(site) } };
}

/** Google prekės be kainos laiko klaida, todėl puslapiai šiuos duomenis deda tik prekėms su kaina. */
export function product(p: Product, site: Site): object {
  const out: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.short,
    url: `${site.url}/iranga/${p.slug}`,
    image: site.url + '/og.png',
    brand: { '@type': 'Brand', name: p.slug.startsWith('dgx') ? 'NVIDIA' : site.name },
  };
  if (p.priceEur !== null) {
    out.offers = {
      '@type': 'Offer',
      price: p.priceEur,
      priceCurrency: 'EUR',
      url: `${site.url}/iranga/${p.slug}`,
      seller: ref(site),
    };
  }
  return out;
}

/** priceFrom yra „nuo“ kaina, todėl ji rašoma kaip mažiausia, o ne tiksli. */
export function service(s: { name: string; short: string; priceFrom?: number; unit?: string; path?: string }, site: Site): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.short,
    ...(s.path && { url: site.url + s.path }),
    provider: ref(site),
    areaServed: country(site),
    ...(s.priceFrom !== undefined && { offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      priceSpecification: { '@type': s.unit ? 'UnitPriceSpecification' : 'PriceSpecification', minPrice: s.priceFrom, priceCurrency: 'EUR', ...(s.unit && { unitText: 'MONTH' }) },
    } }),
  };
}

export function faqPage(items: { q: string; a: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}

export function breadcrumbs(items: { name: string; path: string }[], site: Site): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((i, n) => ({
      '@type': 'ListItem',
      position: n + 1,
      name: i.name,
      item: site.url + (i.path === '/' ? '/' : i.path),
    })),
  };
}

export function article(a: { title: string; description: string; path: string; date: string }, site: Site): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    mainEntityOfPage: site.url + a.path,
    inLanguage: 'lt',
    author: ref(site),
    publisher: { ...ref(site), logo: { '@type': 'ImageObject', url: site.url + LOGO } },
    image: site.url + '/og.png',
  };
}
