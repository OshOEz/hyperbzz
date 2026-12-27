import assert from 'node:assert/strict';
import test from 'node:test';
import { stateOf, STATES, stretchesOf, type Network } from '../../../commun/network.ts';
import france from '../../../referentiel/france.json' with { type: 'json' };
import reseau from '../../../referentiel/reseau.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import { drawNetwork, MAP, namesOf, spot } from './network.ts';

const network = reseau as unknown as Network;

test('all of France fits in the drawing, north up and east to the right', () => {
  for (const [x, y] of (france as [number, number][][]).flat().map(spot)) assert.ok(x > 0 && x < MAP.width && y > 0 && y < MAP.height, `${x} ${y}`);
  const [lille, nice, brest] = ['Lille', 'Nice', 'Brest'].map(name => spot(network.towns[name]));
  assert.ok(lille[1] < nice[1] && brest[0] < nice[0]);
});
test('a route half made is under way, and each stretch keeps its own state', () => {
  const leg = (from: string, to: string, state: 'todo' | 'built') => ({ from, to, km: 10, state });
  const half = { number: 1, name: 'x', legs: [leg('a', 'b', 'built'), leg('b', 'c', 'todo'), leg('c', 'd', 'todo')] };
  assert.deepEqual(stretchesOf(half), [{ towns: ['a', 'b'], km: 10, state: 'built' }, { towns: ['b', 'c', 'd'], km: 20, state: 'todo' }]);
  assert.equal(stateOf(half), 'underway');
  assert.equal(stateOf({ ...half, legs: half.legs.slice(1) }), 'todo');
});
test('the network: the map and the list say the same thing, state by state', () => {
  fakePage();
  const drawing = drawNetwork(fr, 'fr', network, france as [number, number][][]), map = drawing.map as unknown as FakeNode, rows = (drawing.list as unknown as FakeNode).all('li').map(one => one.textContent);
  const drawn = map.all('path').filter(one => one.attributes.class?.startsWith('way ')), stretches = network.routes.flatMap(route => stretchesOf(route).map(stretch => ({ route, stretch })));
  assert.equal(rows.length, network.routes.length);
  assert.equal(drawn.length, stretches.length);
  stretches.forEach(({ route, stretch }, i) => {
    const state = fr[`admin.state.${stretch.state}`], row = rows[network.routes.indexOf(route)];
    assert.equal(drawn[i].attributes.class, `way ${stretch.state}`);
    for (const told of [drawn[i].textContent, row]) assert.ok(told.includes(`${route.number}. ${route.name}`) && told.includes(stretch.towns.join(' → ')) && told.includes(state), told);
  });
  for (const state of new Set(network.routes.map(stateOf))) assert.ok(map.attributes['aria-label'].includes(`${fr[`admin.state.${state}`]} : ${network.routes.filter(route => stateOf(route) === state).length}`), state);
});
test('no two names of the map are written one over the other', () => {
  const names = namesOf(network), over = names.flatMap((a, i) => names.slice(i + 1).filter(b => a.box[0] < b.box[2] && b.box[0] < a.box[2] && a.box[1] < b.box[3] && b.box[1] < a.box[3]).map(b => `${a.text} ${b.text}`));
  assert.deepEqual(over, []);
  const dots = names.filter(({ dot }) => dot), gap = ([x0, y0, x1, y1]: number[], [x, y]: number[]) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
  for (const one of dots) assert.equal(dots.reduce((near, other) => (gap(one.box, other.dot!) < gap(one.box, near.dot!) ? other : near), one).text, one.text); // each name reads with its own dot
  for (const town of ['Paris', 'Lyon', 'Valensole', 'Sens', 'Chartres', 'Brest', 'Lille', 'Nice', 'Bastia']) assert.ok(names.some(({ text }) => text === town), town);
});
test('every state has its name in both languages', () => {
  for (const state of [...STATES, 'underway']) for (const texts of [fr, en] as Record<string, string>[]) assert.ok(texts[`admin.state.${state}`], state);
});
