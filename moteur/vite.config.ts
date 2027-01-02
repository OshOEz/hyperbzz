import { copyFileSync, createReadStream, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import { t, type Texts } from '../commun/i18n.ts';
import type { TileIndex } from '../commun/tile.ts';
import type { Route } from '../commun/journey.ts';
import { trialJourneys, trialTowns } from '../commun/trial.ts';
import en from '../traductions/en.json' with { type: 'json' };
import fr from '../traductions/fr.json' with { type: 'json' };

const DATA = join(import.meta.dirname, '../referentiel');
const LINE = 'lignes/lyon-valensole';

/** Serves referentiel/ under /referentiel/, in development and in preview. */
function serve(request: IncomingMessage, response: ServerResponse, next: () => void): void {
  const path = normalize(decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname)); // `normalize` keeps an absolute path under its root
  if (!path.startsWith('/') || !path.endsWith('.json') || !existsSync(join(DATA, path))) return next();
  response.setHeader('Content-Type', 'application/json');
  createReadStream(join(DATA, path)).pipe(response);
}

/** As serveur/static.ts does it. */
function mapPage(request: IncomingMessage, _: ServerResponse, next: () => void): void {
  const { pathname, searchParams } = new URL(request.url ?? '/', 'http://localhost');
  if (pathname === '/' && searchParams.get('page') === 'carte') request.url = '/carte.html';
  next();
}

/** The published landscape stays out of dist/, but for a private page, which carries the files its line cites. */
const landscape = (page: boolean): Plugin => ({
  name: 'hyperbzz-landscape',
  configureServer(server) { server.middlewares.use(mapPage); server.middlewares.use('/referentiel', serve); },
  configurePreviewServer(server) { server.middlewares.use(mapPage); server.middlewares.use('/referentiel', serve); },
  writeBundle({ dir }) {
    if (!page) return;
    const { tiles, far }: TileIndex = JSON.parse(readFileSync(join(DATA, LINE, 'carreaux.json'), 'utf8'));
    for (const file of [`${LINE}/ligne.json`, `${LINE}/carreaux.json`, `${LINE}/lieux.json`, `${LINE}/plateau.json`, `${LINE}/relief.json`, ...Object.keys(tiles).map(key => `carreaux/${key}.json`), ...Object.keys(far).map(key => `lointain/${key}.json`)]) {
      const to = join(dir!, 'referentiel', file);
      mkdirSync(dirname(to), { recursive: true });
      copyFileSync(join(DATA, file), to);
    }
  },
});

/** `{{fr some.key}}` in a page: the words of the translations, for what must be read before any script. */
const words: Plugin = { name: 'hyperbzz-words', transformIndexHtml: html => html.replace(/\{\{(fr|en) ([\w.]+)\}\}/g, (_, language: 'fr' | 'en', key: string) => t({ fr, en }[language] as Texts, key)) };

/** `npm run essai`: the page has the same towns and the same journeys as its server. */
const trialData: Record<string, (code: string) => unknown> = {
  [join(DATA, 'villes.json')]: code => trialTowns(JSON.parse(code)),
  [join(DATA, 'trajets.json')]: code => [...trialJourneys(trialTowns(JSON.parse(readFileSync(join(DATA, 'villes.json'), 'utf8'))), new Map((JSON.parse(code) as Route[]).map(route => [route.id, route]))).values()],
};
const trial: Plugin = { name: 'hyperbzz-trial', enforce: 'pre', transform: (code, id) => (trialData[id] ? { code: JSON.stringify(trialData[id](code)), map: null } : null) };

/** Asks for the engine as soon as the page is read: start.ts only calls it once it runs itself, a round trip later. */
const preload: Plugin = {
  name: 'hyperbzz-preload',
  transformIndexHtml: { order: 'post', handler(html, { bundle }) {
    const main = html.includes('id="loading"') && Object.values(bundle ?? {}).find(file => file.type === 'chunk' && file.name === 'main');
    return main && main.type === 'chunk' ? [main.fileName, ...main.imports].filter(file => !html.includes(file)).map(file => ({ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: `./${file}` }, injectTo: 'head' as const })) : [];
  } },
};

export default defineConfig(({ mode }) => ({
  root: import.meta.dirname,
  base: './', // the built site must open from any folder (choix de l'agent)
  server: { proxy: { '/api': `http://127.0.0.1:${process.env.HYPERBZZ_PORT || 8787}` } }, // the game server, in development and in preview
  build: {
    outDir: mode === 'essai' ? 'dist-essai' : 'dist', // apart: a page with every town open must never go online
    chunkSizeWarningLimit: 1200, // kB: three.js alone is over the default 500 (choix de l'agent)
    rolldownOptions: { input: ['index.html', 'admin.html', 'carte.html'].map(page => join(import.meta.dirname, page)) }, // the game, the maintainer's panel, and the map of the villages
  },
  plugins: [landscape(mode === 'page'), words, preload, mode === 'essai' && trial],
}));
