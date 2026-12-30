// A trial opens every town before its line is drawn: `npm run essai`, never the real game. The page and the server both take their towns from here.
import type { Town } from './towns.ts';

/** All but Ajaccio, which the sea keeps away. */
export const trialTowns = (towns: Town[]): Town[] => towns.map(town => ({ ...town, open: town.id !== 'ajaccio' }));

/** By town: her own journey, or the one of Lyon until hers is drawn. The server gives the lines already joined, the page their parts. */
export const trialJourneys = <T extends { id: string }>(towns: Town[], journeys: Map<string, T>): Map<string, T> =>
  new Map(towns.filter(town => town.open).map(({ id }) => [id, journeys.get(id) ?? { ...journeys.get('lyon')!, id }]));
