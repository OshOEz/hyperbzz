// Looks for where no inn of fortune may hang: its floor, or the view at rest around it, would touch a roof or a tree. Writes moteur/src/scene/blocked.ts; and moteur/src/scene/cleared.ts, the trees that stand on her way in a village.
//   node outils/auberges.mjs     under a minute. To run again when the line, its tiles, the place of the inn or the reach of the view change: or the way in a village change: moteur/src/scene/blocked.test.ts then fails.
import { writeFileSync } from 'node:fs';
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { cleared, stretches } from '../moteur/src/scene/room.fake.ts';

const blocked = stretches();
writeFileSync(new URL('../moteur/src/scene/blocked.ts', import.meta.url), `// Written by outils/auberges.mjs, from the tiles of the line: do not edit.
/** Metres of the line between which no station may stand: its inn, or the view at rest around it, would touch a roof or a tree. Both ends are free. */
export const BLOCKED: [from: number, to: number][] = [
${blocked.map(([from, to], i) => `${i % 12 ? ' ' : '  '}[${from}, ${to}],${i % 12 === 11 || i === blocked.length - 1 ? '\n' : ''}`).join('')}];
`);
console.log(`${blocked.length} stretches, ${blocked.reduce((sum, [from, to]) => sum + to - from, 0)} m of ${Math.round(line.length)}, the longest ${Math.max(...blocked.map(([from, to]) => to - from))} m`);

const trees = cleared();
writeFileSync(new URL('../moteur/src/scene/cleared.ts', import.meta.url), `// Written by outils/auberges.mjs, from the tiles and the villages of the line: do not edit.
/** The trees that are not drawn, tile by tile: they stand on her way from the foot of a carrier to her chair. Metres from the south-west corner of the tile, east then south. */
export const CLEARED: Record<string, [x: number, z: number][]> = ${JSON.stringify(trees)};
`);
console.log(`${Object.values(trees).flat().length} trees on the ways of the villages`);
