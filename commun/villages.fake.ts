import type { Ground, Journey } from './journey.ts';
import type { Line, Village } from './line.ts';
import type { Town } from './towns.ts';

/** Made-up villages for the tests: one every `metres` from the start, and one at the very end of the line. */
export function villagesEvery(line: Line, metres: number): Village[] {
  const villages: Village[] = [];
  for (let n = 0; n * metres < line.length; n++) villages.push({ id: `v${n}`, s: n * metres, name: `Village ${n}`, place: `Place ${n}` });
  return [...villages, { id: 'end', s: line.length, name: 'End', place: 'End' }];
}

/** The same way for the bees of every town. */
export const sameWay = (towns: Town[], line: Line, villages: Village[], told: Partial<Ground> = {}): Map<string, Journey> => new Map(towns.map(({ id }) => [id, { id, line, villages, places: [], spots: [], ...told }]));
