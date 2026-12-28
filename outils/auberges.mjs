// Looks for where no inn of fortune may hang: its floor, or the view at rest around it, would touch a roof or a tree. Writes moteur/src/scene/blocked.ts.
//   node outils/auberges.mjs     under a minute. To run again when the line, its tiles, the place of the inn or the reach of the view change: moteur/src/scene/blocked.test.ts then fails.
import { writeFileSync } from 'node:fs';
import { line } from '../moteur/src/build/cost.fake.ts';
import { airAtRest } from '../moteur/src/scene/room.fake.ts';

const STEP = 5, AIR = 0.5; // metres: between two places, and what must be left there, since the tops are known to 0.6 m
const blocked = [];
let clear = 0, inside = false;
for (let s = 0; s < line.length; s += STEP) {
  const { floor, view } = airAtRest(s), free = Math.min(floor, view) >= AIR;
  if (free && inside) blocked.push([clear, s]);
  if (free) clear = s;
  inside = !free;
}
if (inside) blocked.push([clear, Math.ceil(line.length)]);
writeFileSync(new URL('../moteur/src/scene/blocked.ts', import.meta.url), `// Written by outils/auberges.mjs, from the tiles of the line: do not edit.
/** Metres of the line between which no station may stand: its inn, or the view at rest around it, would touch a roof or a tree. Both ends are free. */
export const BLOCKED: [from: number, to: number][] = [
${blocked.map(([from, to], i) => `${i % 12 ? ' ' : '  '}[${from}, ${to}],${i % 12 === 11 || i === blocked.length - 1 ? '\n' : ''}`).join('')}];
`);
console.log(`${blocked.length} stretches, ${blocked.reduce((sum, [from, to]) => sum + to - from, 0)} m of ${Math.round(line.length)}, the longest ${Math.max(...blocked.map(([from, to]) => to - from))} m`);
