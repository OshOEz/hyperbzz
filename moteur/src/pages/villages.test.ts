import assert from 'node:assert/strict';
import test from 'node:test';
import { PROGRESS, progressOf, STEPS, type Village3d } from '../../../commun/villages3d.ts';
import france from '../../../referentiel/france.json' with { type: 'json' };
import hamlets from '../../../referentiel/villages-3d.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import type { Point } from './atlas.ts';
import { createVillages } from './villages.ts';
import { createWords } from './words.ts';

const real = hamlets as Village3d[], one = (id: string, more: Partial<Village3d>): Village3d => ({ id, name: `Le ${id}`, region: 'Ici', places: [{ name: 'Tours', at: [0.689, 47.391] }], done: 0, ...more });
function setup(villages = real) {
  const { page } = fakePage(), made = createVillages(createWords(fr, 'fr'), { journeys: new Map(), towns: [], network: null, france: france as Point[][], villages }), view = made.view as unknown as FakeNode;
  const [card] = view.all('section').filter(({ className }) => className === 'card'), [map] = view.all('div').find(({ className }) => className === 'stage')!.all('svg');
  return { page, made, view, card, map, rows: view.all('li').filter(({ className }) => className === 'road'), hamlets: () => map.all('g').filter(({ attributes }) => attributes.transform && attributes.class !== 'ground') };
}

test('the state of a village', () => {
  assert.deepEqual([one('a', {}), one('a', { doing: true }), one('a', { done: 3 }), one('a', { done: 3, doing: true, waits: 'x' }), one('a', { done: STEPS })].map(progressOf), ['todo', 'underway', 'underway', 'blocked', 'finished']);
});
test('every village is in the list with its region, its state and its nine steps, and every place is on the map', () => {
  const { rows, hamlets } = setup();
  assert.deepEqual([rows.length, hamlets().length], [real.length, real.flatMap(({ places }) => places).length]);
  real.forEach((village, i) => {
    for (const part of [village.name, village.region, fr[`admin.state.${progressOf(village)}`]]) assert.ok(rows[i].all('button')[0].textContent.includes(part), part);
    const steps = rows[i].all('details')[0].all('li').map(({ textContent }) => textContent), ending = (state: 'finished' | 'underway' | 'todo') => steps.filter(text => text.endsWith(` : ${fr[`admin.state.${state}`]}`)).length;
    assert.deepEqual([ending('finished'), ending('underway'), ending('todo')], [village.done, village.doing ? 1 : 0, STEPS - village.done - (village.doing ? 1 : 0)], village.id);
  });
});
test('a village touched in the list opens its card, with how sure its places are; Escape closes it and gives the focus back', () => {
  const { page, made, rows, card, hamlets } = setup([one('a', {}), one('b', { places: [{ name: 'Lyon', at: [4.832, 45.758], fixed: 'halt' }, { name: 'Vienne', at: [4.877, 45.536] }, { name: 'Valensole', at: [5.977, 43.838], fixed: 'site' }] })]), button = rows[1].all('button')[0];
  button.focus(); button.click();
  assert.ok(!card.hidden && button.attributes['aria-current'] === 'true');
  assert.deepEqual(card.all('dl')[0].children.map(row => (row as FakeNode).textContent), [`Lyon${fr['admin.fixed.halt']}`, `Vienne${fr['admin.fixed.none']}`, `Valensole${fr['admin.fixed.site']}`]);
  assert.equal(hamlets().filter(group => group.all('circle').some(({ attributes }) => attributes.class === 'glow')).length, 3);
  made.escape();
  assert.deepEqual([card.hidden, page.activeElement, button.attributes['aria-current']], [true, button, 'false']);
});
test('a mark touched on the map opens the same card, and the ground closes it', () => {
  const { map, card, hamlets } = setup([one('a', {})]), touch = (clientX: number, clientY: number) => { for (const type of ['pointerdown', 'pointerup']) map.dispatchEvent(Object.assign(new Event(type), { clientX, clientY, pointerId: 1 })); };
  const [x, y] = hamlets()[0].attributes.transform.match(/[\d.]+/g)!.map(Number);
  touch(x + 5, y); assert.ok(!card.hidden && card.textContent.includes('Le a'));
  touch(3, 3); assert.equal(card.hidden, true);
});
test('the pictures of the game: from the seventh step on, and one that is missing leaves no hole', () => {
  const { rows, card } = setup([one('a', { done: 6 }), one('b', { done: 7 })]);
  rows[0].all('button')[0].click(); assert.equal(card.all('img').length, 0);
  rows[1].all('button')[0].click();
  const pictures = card.all('img') as unknown as { src: string; alt: string; onerror(): void }[];
  assert.deepEqual(pictures.map(({ src }) => src), ['./villages/b-jour.webp', './villages/b-nuit.webp']);
  assert.ok(pictures.every(({ alt }) => alt.includes('Le b')));
  pictures[0].onerror(); assert.deepEqual([card.all('figure').length, card.all('img').length], [1, 1]);
});
test('the words of the maintainer are not shown: only that it is blocked', () => {
  const { view, rows, card } = setup([one('a', { waits: 'secret wait', note: 'secret note' })]);
  rows[0].all('button')[0].click();
  assert.ok(card.textContent.includes(fr['admin.state.blocked']) && !view.textContent.includes('secret'));
});
test('without the list, the page says so and keeps the map', () => {
  const { view, map, rows } = setup([]);
  assert.ok(view.textContent.includes(fr['admin.villagesMissing']) && rows.length === 0 && map.all('path').length > 1);
});
test('every state, step and certainty has its name in both languages', () => {
  for (const texts of [fr, en] as Record<string, string>[]) for (const key of [...PROGRESS.map(state => `state.${state}`), ...Array.from({ length: STEPS }, (_, i) => `step.${i + 1}`), 'fixed.halt', 'fixed.site', 'fixed.none']) assert.ok(texts[`admin.${key}`], key);
});
