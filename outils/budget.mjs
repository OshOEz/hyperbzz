// Counts what every view of every line of referentiel/lignes/ draws, every 100 m, at the formats of a phone and of a desktop, without a browser.
// Fails with the kilometres that go over the budget of moteur/src/budget.ts.
//   node outils/budget.mjs [--de 85] [--a 100] [--pas 20]     only from one kilometre to another, and every 20 m: a view can be heavier between two hundreds of metres
// The count is that of the tests: moteur/src/build/views.ts.
import { readdirSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { pointAt } from '../commun/line.ts';
import { tileKey } from '../commun/tile.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { VIEWS, openViews } from '../moteur/src/build/views.ts';

const { values: { de, a, pas } } = parseArgs({ options: { de: { type: 'string', default: '0' }, a: { type: 'string', default: 'Infinity' }, pas: { type: 'string', default: '100' } } }), STEP = Number(pas); // metres
if (!(STEP > 0)) throw new Error('--pas wants metres, such as 20');
let wrong = 0;
for (const id of readdirSync(new URL('../referentiel/lignes/', import.meta.url))) {
  const { line, drawn, drawnSwapping } = openViews(id), views = [];
  for (let s = Math.ceil(Number(de) * 1000 / STEP) * STEP; s <= Math.min(line.length, Number(a) * 1000); s += STEP) {
    const { x, y } = pointAt(line, s);
    for (const [format, screens] of Object.entries(VIEWS)) for (const screen of screens) {
      const place = { format, screen: screen.join(' × '), km: s / 1000, tile: tileKey(Math.floor(x / 1000), Math.floor(y / 1000)) }, swapping = drawnSwapping(s, STEP, screen);
      views.push({ ...place, when: 'settled', ...drawn(s, screen) });
      if (swapping) views.push({ ...place, when: 'while a level takes the place of another', ...swapping });
    }
  }
  if (!views.length) throw new Error(`${id}: no view between kilometres ${de} and ${a}`);
  for (const [name, mine] of Object.entries(Object.groupBy(views, ({ format, screen, when }) => `${format} ${screen}, ${when}`))) {
    const most = (what) => mine.reduce((top, view) => (view[what] > top[what] ? view : top)), heavy = most('triangles'), many = most('calls');
    const over = mine.filter(({ triangles, calls }) => triangles > BUDGET.triangles || calls > BUDGET.drawCalls);
    console.log(`${id}, ${name}: ${over.length} of ${mine.length} views over budget; at most ${heavy.triangles} triangles (km ${heavy.km}, tile ${heavy.tile}) and ${many.calls} draw calls (km ${many.km}, tile ${many.tile})`);
    wrong += over.length;
    const runs = [];
    for (const view of over) if (view.km - runs.at(-1)?.at(-1).km < 1) runs.at(-1).push(view); else runs.push([view]);
    for (const run of runs) console.log(`  km ${run[0].km} to ${run.at(-1).km}: ${run.length} views, up to ${Math.max(...run.map(view => view.triangles))} triangles and ${Math.max(...run.map(view => view.calls))} draw calls`);
  }
}
if (wrong) { console.error(`budget: ${wrong} view(s) over ${BUDGET.triangles} triangles or ${BUDGET.drawCalls} draw calls`); process.exit(1); }
console.log('budget: every view holds');
