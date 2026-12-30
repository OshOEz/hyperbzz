// Counts what the pictures draw all around the bee, wherever a drag may take the view, against the budget: calculated, nothing is drawn. Fails with the kilometres that go over it.
//   node outils/budget-tour.mjs [--de 0] [--a 6] [--pas 20] [--recul 7]     from one kilometre to another, a place every so many metres; every 10 m where little is left
//   node outils/budget-tour.mjs --raccords [chalon-lyon]     where the journeys go from one line to the next, all of them or those of one line: 500 m on both sides, with the tiles of the two lines
// --recul: metres from her, as a zoom puts the view. Without it: the usual distance, then as near and as far as a zoom goes.
// For each place: 144 views, every ten degrees and at four heights, also while a level of detail takes the place of another. The usual view is that of budget.mjs.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { LINES, conclude, countLine } from './budget-vues.mjs';

const { values: { de, a, pas, recul, raccords }, positionals: [only] } = parseArgs({ allowPositionals: true, options: { raccords: { type: 'boolean' }, de: { type: 'string', default: '0' }, a: { type: 'string', default: 'Infinity' }, pas: { type: 'string', default: '20' }, recul: { type: 'string' } } }), step = Number(pas);
if (!(step > 0)) throw new Error('--pas wants metres, such as 20');
let wrong = 0;
const read = (path) => JSON.parse(readFileSync(new URL(`../referentiel/${path}`, import.meta.url), 'utf8')), lengthOf = (id) => read(`lignes/${id}/ligne.json`).length, zooms = recul && { zooms: [Number(recul) / 5.2] };
if (raccords) {
  const joins = new Map(read('trajets.json').flatMap(({ parts }) => parts.slice(1).map(({ line, from }, i) => [`${parts[i].line} ${line} ${from}`, { before: parts[i], line, from }]))), asked = [...joins.values()].filter(({ before, line }) => !only || [before.line, line].includes(only));
  if (!asked.length) throw new Error(`no journey goes from ${only} to another line`);
  for (const { before, line, from } of asked) {
    wrong += await countLine({ id: before.line, beside: line, from: Math.max(0, before.to - 500), to: before.to, step, turned: true, ...zooms });
    wrong += await countLine({ id: line, beside: before.line, from, to: Math.min(lengthOf(line), from + 500), step, turned: true, ...zooms });
  }
} else for (const id of LINES) {
  const length = lengthOf(id);
  if (!(Number(de) * 1000 < length)) { console.log(`${id}: ends before kilometre ${de}, not counted`); continue; }
  wrong += await countLine({ id, from: Number(de) * 1000, to: Math.min(length, Number(a) * 1000), step, turned: true, ...zooms });
}
conclude(wrong);
