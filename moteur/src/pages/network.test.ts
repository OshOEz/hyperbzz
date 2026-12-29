import assert from 'node:assert/strict';
import test from 'node:test';
import type { Coverage } from '../../../commun/api.ts';
import type { Line } from '../../../commun/line.ts';
import { stateOf, STATES, type Network } from '../../../commun/network.ts';
import type { Town } from '../../../commun/towns.ts';
import france from '../../../referentiel/france.json' with { type: 'json' };
import index from '../../../referentiel/lignes/lyon-valensole/carreaux.json' with { type: 'json' };
import ligne from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import reseau from '../../../referentiel/reseau.json' with { type: 'json' };
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import { boxOf, fit, flat, spot, type Point } from './atlas.ts';
import { createCoverage, namesOf, squareOf } from './network.ts';
import { createWords } from './words.ts';

const network = reseau as unknown as Network, tiles = Object.keys(index.tiles), told: Coverage = { lines: [{ id: 'lyon-valensole', from: 'Lyon', to: 'Valensole', km: 316.2, tiles }], tiles: 1037, far: 178, bytes: 160e6 };
const journeys = new Map([['lyon', { id: 'lyon', line: { ...ligne, version: 4 } as Line, places: [], spots: [], villages: [] }]]);
const settle = () => new Promise<void>(done => setImmediate(done));
function setup(answer: Coverage | string = told, map: Network | null = network) {
  fakePage();
  let asked = 0;
  const next = { answer }, made = createCoverage(createWords(fr, 'fr'), { journeys, towns: towns as Town[], network: map, france: france as Point[][], villages: [] }, async () => { asked++; return next.answer; }), view = made.view as unknown as FakeNode;
  const paths = (name: string) => view.all('path').filter(one => one.attributes.class?.split(' ')[0] === name && one.attributes.d.length > 10);
  return { made, view, next, asked: () => asked, paths, roads: () => view.all('li').filter(({ className }) => className === 'road') };
}

test('a route is in the state of its legs, or under way', () => {
  const leg = (from: string, to: string, state: 'todo' | 'built') => ({ from, to, km: 10, state });
  const half = { number: 1, name: 'x', legs: [leg('a', 'b', 'built'), leg('b', 'c', 'todo')] };
  assert.equal(stateOf(half), 'underway');
  assert.equal(stateOf({ ...half, legs: half.legs.slice(1) }), 'todo');
});
test('every leg is on the map and in the list, with the same towns, the same state and its kilometres', () => {
  const { view, roads } = setup(), legs = network.routes.flatMap(route => route.legs), drawn = view.all('path').filter(one => one.attributes.class?.startsWith('way ') && one.all('title').length), rows = view.all('li').filter(({ className }) => className === 'leg');
  assert.deepEqual([drawn.length, rows.length, roads().length], [legs.length, legs.length, network.routes.length]);
  legs.forEach(({ from, to, km, state }, i) => {
    assert.equal(drawn[i].attributes.class, `way ${state}`);
    for (const said of [drawn[i].textContent, rows[i].textContent]) for (const part of [`${from} → ${to}`, fr[`admin.state.${state}`], `${Math.round(km)} km`]) assert.ok(said.replace(/[\u202f\u00a0]/g, ' ').includes(part), `${said}: ${part}`);
  });
});
test('the kilometres of each state, and what the server says of the tiles once the view is opened', async () => {
  const { made, view, asked, paths } = setup(), sum = (state: string) => network.routes.flatMap(route => route.legs).filter(leg => leg.state === state).reduce((all, leg) => all + leg.km, 0);
  const said = () => view.textContent.replace(/[\u202f\u00a0]/g, ' ');
  for (const state of STATES) assert.ok(said().includes(`${new Intl.NumberFormat('fr', { maximumFractionDigits: 0 }).format(sum(state)).replace(/[\u202f\u00a0]/g, ' ')} km`), state);
  assert.deepEqual([asked(), paths('tiles').length], [0, 0]);
  made.opened(); await settle();
  assert.equal(paths('tiles').length, 1);
  assert.ok(said().includes('1 037') && said().includes('178') && view.all('dd').some(({ textContent }) => /^160\sMo$/.test(textContent)) && said().includes('Lyon – Valensole'));
  assert.deepEqual(view.all('section').find(({ className }) => className === 'land')!.children.map(one => (one as FakeNode).tag), ['dl']); // the weight is told, not judged: neither a bar nor an alert
  made.opened(); await settle();
  assert.equal(asked(), 1); // it only changes with the version
});
test('the open towns, each with the length of its journey, or a word when it could not be read', () => {
  const { view } = setup(), rows = view.all('li').filter(({ className }) => className === 'town').map(({ textContent }) => textContent.replace(/[\u202f\u00a0]/g, ' ')), open = towns.filter(town => town.open);
  assert.equal(rows.length, open.length);
  assert.ok(rows.includes('Lyon318 km, version 4') && rows.includes(`Saint-Étienne${fr['admin.journeyMissing']}`), rows.join());
  assert.ok(view.textContent.includes(`Villes ouvertes : ${open.length} sur ${towns.length}`));
});
test('without the tiles, the page says so, and asks again the next time', async () => {
  const { made, view, next, asked } = setup('offline');
  made.opened(); await settle();
  assert.ok(view.textContent.includes(fr['error.offline']));
  next.answer = told; made.opened(); await settle();
  assert.deepEqual([asked(), view.textContent.includes(fr['error.offline'])], [2, false]);
});
test('the squares are where the line is', () => {
  const boxes = tiles.map(squareOf);
  for (const point of ligne.points.filter((_, i) => i % 200 === 0)) { const [x, y] = flat(point); assert.ok(boxes.some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d), `${point.s}`); }
  const [lon, lat] = spot([ligne.points[0].lon, ligne.points[0].lat]), [x, y] = flat(ligne.points[0]);
  assert.ok(Math.hypot(lon - x, lat - y) < 0.01);
});
test('a route touched in the list opens its card, Escape closes it', () => {
  const { made, view, roads } = setup(), [card] = view.all('section').filter(({ className }) => className === 'card'), button = roads()[1].all('button')[0];
  button.focus(); button.click();
  assert.ok(!card.hidden && card.textContent.includes(network.routes[1].name) && card.textContent.includes('Paris → Sens'));
  made.escape();
  assert.equal(card.hidden, true);
});
test('no two names of the map are written one over the other, and each reads with its own dot', () => {
  const finished: Network = { ...network, routes: network.routes.map(route => ({ ...route, legs: route.legs.map(leg => ({ ...leg, state: 'online' as const })) })) }; // the more is made, the less room there is
  for (const [width, height, told] of [[880, 640, network], [390, 560, network], [880, 640, finished], [390, 560, finished]] as const) {
    const size = { width, height }, view = fit(boxOf((france as Point[][]).flat().map(spot)), size, { top: 14, right: 14, bottom: 14, left: 14 }, 60), { names, badges } = namesOf(told, ([x, y]) => [x * view.k + view.x, y * view.k + view.y], size, [], 1);
    const over = names.flatMap((a, i) => names.slice(i + 1).filter(b => a.box[0] < b.box[2] && b.box[0] < a.box[2] && a.box[1] < b.box[3] && b.box[1] < a.box[3]).map(b => `${a.text} ${b.text}`));
    assert.deepEqual(over, []);
    const gap = ([x0, y0, x1, y1]: number[], [x, y]: number[]) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
    for (const one of names) assert.equal(names.reduce((near, other) => (gap(one.box, other.dot!) < gap(one.box, near.dot!) ? other : near), one).text, one.text);
    for (const town of ['Paris', 'Lyon', 'Valensole', 'Brest', 'Lille', ...(width > 500 ? ['Bastia'] : [])]) assert.ok(names.some(({ text }) => text === town), `${town}, ${width}`);
    assert.ok(badges.length > (width > 500 ? 20 : 8), `${badges.length} badges, ${width}`);
  }
});
test('without the network, the page says so and keeps the tiles', async () => {
  const { made, view, paths } = setup(told, null);
  made.opened(); await settle();
  assert.ok(view.textContent.includes(fr['admin.networkMissing']) && paths('tiles').length === 1);
});
test('every state has its name in both languages', () => {
  for (const state of [...STATES, 'underway']) for (const texts of [fr, en] as Record<string, string>[]) assert.ok(texts[`admin.state.${state}`], state);
});
