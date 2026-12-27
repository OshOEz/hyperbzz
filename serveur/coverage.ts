// What is made of France, for the maintainer's panel: the tiles of each line of referentiel/, and what they weigh.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { Coverage } from '../commun/api.ts';
import type { Line, Place } from '../commun/line.ts';
import type { TileIndex } from '../commun/tile.ts';

const LIMIT = 100e6; // bytes, as in commun/referentiel.test.ts

/** A line without tiles is not there yet. */
export function coverageOf(data = join(import.meta.dirname, '../referentiel')): Coverage {
  const read = <T>(id: string, file: string): T => JSON.parse(readFileSync(join(data, 'lignes', id, file), 'utf8')), tiles = new Set<string>(), far = new Set<string>();
  const lines = readdirSync(join(data, 'lignes')).filter(id => existsSync(join(data, 'lignes', id, 'carreaux.json'))).sort().map(id => {
    const index = read<TileIndex>(id, 'carreaux.json'), keys = Object.keys(index.tiles), communes = read<Place[]>(id, 'lieux.json').filter(({ kind }) => kind === 'commune');
    for (const key of keys) tiles.add(key);
    for (const key of Object.keys(index.far)) far.add(key);
    return { id, from: communes.reduce((a, b) => (b.s < a.s ? b : a)).name!, to: communes.reduce((a, b) => (b.at > a.at ? b : a)).name!, km: read<Line>(id, 'ligne.json').length / 1000, tiles: keys };
  });
  const weigh = (folder: string, keys: Set<string>) => [...keys].reduce((sum, key) => sum + statSync(join(data, folder, `${key}.json`)).size, 0);
  return { lines, tiles: tiles.size, far: far.size, bytes: weigh('carreaux', tiles) + weigh('lointain', far), limit: LIMIT };
}
