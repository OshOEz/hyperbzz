import type { Line, Village } from './line.ts';

/** Made-up villages for the tests: one every `metres` from the start, and one at the very end of the line. */
export function villagesEvery(line: Line, metres: number): Village[] {
  const villages: Village[] = [];
  for (let n = 0; n * metres < line.length; n++) villages.push({ id: `v${n}`, s: n * metres, name: `Village ${n}`, place: `Place ${n}` });
  return [...villages, { id: 'end', s: line.length, name: 'End', place: 'End' }];
}
