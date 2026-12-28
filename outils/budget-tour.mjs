// Counts what the pictures draw all around the bee, wherever a drag may take the view, against the budget: calculated, nothing is drawn. Fails with the kilometres that go over it.
//   node outils/budget-tour.mjs [--de 0] [--a 6] [--pas 20] [--recul 7]     from one kilometre to another, a place every so many metres; every 10 m where little is left
// --recul: metres from her, as a zoom puts the view. Without it: the usual distance, then as near and as far as a zoom goes.
// For each place: 144 views, every ten degrees and at four heights, also while a level of detail takes the place of another. The usual view is that of budget.mjs.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { LINES, conclude, countLine } from './budget-vues.mjs';

const { values: { de, a, pas, recul } } = parseArgs({ options: { de: { type: 'string', default: '0' }, a: { type: 'string', default: 'Infinity' }, pas: { type: 'string', default: '20' }, recul: { type: 'string' } } }), step = Number(pas);
if (!(step > 0)) throw new Error('--pas wants metres, such as 20');
let wrong = 0;
for (const id of LINES) {
  const { length } = JSON.parse(readFileSync(new URL(`../referentiel/lignes/${id}/ligne.json`, import.meta.url), 'utf8'));
  if (!(Number(de) * 1000 < length)) { console.log(`${id}: ends before kilometre ${de}, not counted`); continue; }
  wrong += await countLine({ id, from: Number(de) * 1000, to: Math.min(length, Number(a) * 1000), step, turned: true, ...(recul && { zooms: [Number(recul) / 5.2] }) });
}
conclude(wrong);
