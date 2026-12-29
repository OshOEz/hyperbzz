// The journeys of referentiel/, read from the disk: one for each town that bees leave from.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { journeyOf, type Ground, type Journey, type Route } from '../commun/journey.ts';

/** By town. Throws when a join is refused. */
export function readJourneys(data = join(import.meta.dirname, '../referentiel')): Map<string, Journey> {
  const read = <T>(file: string): T => JSON.parse(readFileSync(join(data, file), 'utf8'));
  const groundOf = (id: string): Ground => ({ line: read(`lignes/${id}/ligne.json`), places: read(`lignes/${id}/lieux.json`), spots: read(`lignes/${id}/emplacements.json`), villages: read(`lignes/${id}/villages.json`) });
  return new Map(read<Route[]>('trajets.json').map(route => [route.id, journeyOf(route, route.parts.map(part => groundOf(part.line)))]));
}
