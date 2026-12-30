// The journeys that this page can draw, and their files: read and joined when a bee needs one, then kept, so that the way back to the first bee is quick.
import type { Brief } from '../../commun/api.ts';
import { t, type Texts } from '../../commun/i18n.ts';
import { journeyOf, type Ground, type Journey, type Route } from '../../commun/journey.ts';
import type { Sites } from '../../commun/kinds.ts';
import routes from '../../referentiel/trajets.json' with { type: 'json' };

/** By town. Built in the page, as the towns are: another version of one is another page. */
export const ROUTES = new Map((routes as Route[]).map(route => [route.id, route]));
const A_DAY = 100, RETRY = 5000; // kilometres, for a player who comes back each day; milliseconds before a file that failed is asked for again

/** « 4 jours environ », for a bee who leaves from this town. Empty as long as no journey starts there. */
export function daysFrom(texts: Texts, town: string): string {
  const parts = ROUTES.get(town)?.parts;
  if (!parts) return '';
  const days = Math.max(1, Math.round(parts.reduce((sum, { from, to }) => sum + to! - from, 0) / 1000 / A_DAY)); // `to`: always written in the file, journeys.test.ts holds it to that
  return t(texts, days > 1 ? 'town.days' : 'town.day', { days });
}

/** Where a bee is that is not on show, in metres along her way. Her last news can be hours old: she flies on, evenly, to the halt she will reach. `since`: of the news. Instants by the server's clock. */
export function briefS({ km, halt, landsAt }: Brief, { villages }: Pick<Ground, 'villages'>, since: number, now: number): number {
  const s = km * 1000, to = villages.find(({ name }) => name === halt)?.s;
  return landsAt === null || to === undefined ? s : s + (to - s) * Math.min(1, Math.max(0, (now - since) / (landsAt - since)) || 0);
}

/** `read`: a file of referentiel/. */
export function createJourneys(read: <T>(path: string) => Promise<T>) {
  const sites: Sites = {}, ready = new Map<string, Journey>();
  /** Asks once for each id, and again only for what has failed. */
  const once = <T>(ask: (id: string) => Promise<T>) => {
    const asked = new Map<string, Promise<T>>();
    return (id: string): Promise<T> => {
      const known = asked.get(id);
      if (known) return known;
      const answer = ask(id);
      asked.set(id, answer);
      answer.catch(() => setTimeout(() => asked.delete(id), RETRY));
      return answer;
    };
  };
  const ground = once(async (id): Promise<Ground> => {
    const [line, places, villages, known] = await Promise.all([read<Ground['line']>(`lignes/${id}/ligne.json`), read<Ground['places']>(`lignes/${id}/lieux.json`), read<Ground['villages']>(`lignes/${id}/villages.json`), read<Sites>(`lignes/${id}/sites.json`)]);
    Object.assign(sites, known);
    return { line, places, villages, spots: [] }; // the server alone draws from the spots
  });
  const load = once(async town => {
    const route = ROUTES.get(town);
    if (!route) throw new Error(`no journey leaves from ${town}`);
    const journey = journeyOf(route, await Promise.all(route.parts.map(({ line }) => ground(line))));
    ready.set(town, journey);
    return journey;
  });
  return {
    /** What stands under every village read so far: an id is the one of a single village, whatever the line. */
    sites, load,
    /** The journey if it is there, or else asks for it. */
    known(town: string): Journey | undefined { if (!ready.has(town)) load(town).catch(() => {}); return ready.get(town); },
  };
}
