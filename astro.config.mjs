import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Gido data iš jo paties failo: Google tiki lastmod tik tada, kai ji tikra.
const guides = new URL('./src/content/gidai/', import.meta.url);
const dates = new Map(readdirSync(guides).map((f) => [f.replace('.md', ''), readFileSync(new URL(f, guides), 'utf8').match(/^date: "(.+)"/m)?.[1]]));

export default defineConfig({
  site: 'https://nodas.lt',
  trailingSlash: 'never',
  build: {
    format: 'file',
    // Jokių įterptų stilių: CSP leidžia tik 'self'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize: (item) => ({ ...item, lastmod: dates.get(new URL(item.url).pathname.slice(1)) }),
    }),
  ],
});
