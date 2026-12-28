// Counts what every view of every line of referentiel/lignes/ draws, every 20 m, at the formats of a phone and of a desktop, without a browser.
// Fails with the kilometres that go over the budget of moteur/src/budget.ts.
//   node outils/budget.mjs [--de 85] [--a 100] [--pas 20]     only from one kilometre to another, a place every so many metres; every metre is counted where little is left
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { LINES, conclude, countLine } from './budget-vues.mjs';

const { values: { de, a, pas } } = parseArgs({ options: { de: { type: 'string', default: '0' }, a: { type: 'string', default: 'Infinity' }, pas: { type: 'string', default: '20' } } }), step = Number(pas);
if (!(step > 0)) throw new Error('--pas wants metres, such as 20');
let wrong = 0;
for (const id of LINES) {
  const { length } = JSON.parse(readFileSync(new URL(`../referentiel/lignes/${id}/ligne.json`, import.meta.url), 'utf8'));
  if (!(Number(de) * 1000 < length)) { console.log(`${id}: ends before kilometre ${de}, not counted`); continue; }
  wrong += await countLine({ id, from: Number(de) * 1000, to: Math.min(length, Number(a) * 1000), step });
}
conclude(wrong);
