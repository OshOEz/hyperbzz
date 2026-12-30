// What the maintainer's panel draws and does not ask the server's routes for: files of referentiel/.
import { journeyOf, type Ground as Told, type Route } from '../../../commun/journey.ts';
import type { Line, Place, Village } from '../../../commun/line.ts';
import type { Ground } from './bees.ts';

/** A file that cannot be read, or that is not there, is empty or null: the panel then shows the rest. */
export async function readGround(get: (path: string) => Promise<Response> = fetch): Promise<Ground> {
  const read = async <T>(path: string, none: T): Promise<T> => {
    try {
      const response = await get(`./referentiel/${path}.json`);
      if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`); // the server says it in JSON too
      return await response.json();
    } catch (error) { console.error(error); return none; }
  };
  const [routes, towns, network, france, villages] = await Promise.all([read<Route[]>('trajets', []), read<Ground['towns']>('villes', []), read<Ground['network']>('reseau', null), read<Ground['france']>('france', []), read<Ground['villages']>('villages-3d', [])]);
  const lines = new Map<string, Told>(), journeys: Ground['journeys'] = new Map();
  await Promise.all([...new Set(routes.flatMap(({ parts }) => parts.map(({ line }) => line)))].map(async id => {
    const [line, places, villages] = await Promise.all([read<Line | null>(`lignes/${id}/ligne`, null), read<Place[]>(`lignes/${id}/lieux`, []), read<Village[]>(`lignes/${id}/villages`, [])]);
    if (line) lines.set(id, { line, places, spots: [], villages });
  }));
  for (const route of routes) {
    if (!route.parts.every(({ line }) => lines.has(line))) continue;
    try { journeys.set(route.id, journeyOf(route, route.parts.map(({ line }) => lines.get(line)!))); } catch (error) { console.error(error); }
  }
  return { journeys, towns, network, france, villages };
}
