import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test, { afterEach, beforeEach, mock } from 'node:test';
import type { Town } from '../../../commun/towns.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from './dom.fake.ts';
import { createPlace, isInFrance, type Outline } from './place.ts';

const outline: Outline = JSON.parse(readFileSync(new URL('../../../referentiel/france.json', import.meta.url), 'utf8'));
const town = (id: string, name: string, lon: number, lat: number, open = true): Town => ({ id, name, lon, lat, open, tier: 'main', region: '84', bee: 'Lucie', item: 'lyon-candle' });
const LYON = town('lyon', 'Lyon', 4.835, 45.768), LILLE = town('lille', 'Lille', 3.071, 50.63), PARIS = town('paris', 'Paris', 2.352, 48.856, false);
type Asked = { ok(at: { coords: { longitude: number; latitude: number } }): void; no(error: { code: number }): void };

function setup(towns: Town[]) {
  fakePage();
  const asked: Asked[] = [], picked: string[] = [], place = createPlace(fr, towns, async () => outline, () => { picked.push(place.town); }), box = place.box as unknown as FakeNode, [locate, byHand] = box.all('button'), [list] = box.all('select');
  Object.defineProperty(navigator, 'geolocation', { configurable: true, value: { getCurrentPosition: (ok: Asked['ok'], no: Asked['no']) => asked.push({ ok, no }) } });
  return { picked, place, asked, locate, byHand, list, said: () => box.querySelector('p')!.textContent, options: () => list.all('option').map(node => node.textContent), here: async (longitude: number, latitude: number) => { await asked.at(-1)!.ok({ coords: { longitude, latitude } }); } };
}
beforeEach(() => mock.timers.enable({ apis: ['setTimeout'] }));
afterEach(() => mock.timers.reset());

test('the position is asked for after a touch only, and gives the closest open town, which can still be changed', async () => {
  const { picked, place, asked, locate, list, said, here } = setup([LYON, PARIS, LILLE]);
  assert.deepEqual([asked.length, place.town, list.hidden], [0, '', true]);
  locate.click(); locate.click();
  assert.equal(asked.length, 1);
  await here(2.35, 48.85); // in Paris, which is closed
  assert.deepEqual([place.town, said(), list.hidden], ['lille', fr['town.found'].replace('{town}', 'Lille'), false]);
  list.value = 'lyon'; list.onchange!();
  assert.deepEqual([place.town, said(), picked], ['lyon', '', ['lille', 'lyon']]);
});
test('refused, too slow, or outside France: the list opens and says why', async () => {
  for (const [why, answer] of [
    ['refused', async (asked: Asked) => asked.no({ code: 1 })], ['refused', async (asked: Asked) => asked.no({ code: 2 })], ['slow', async (asked: Asked) => asked.no({ code: 3 })],
    ['slow', async () => mock.timers.tick(10_000)], ['abroad', async (asked: Asked) => asked.ok({ coords: { longitude: 4.35, latitude: 50.85 } })],
  ] as const) {
    const { place, asked, locate, list, said, options } = setup([LYON, PARIS, LILLE]);
    locate.click(); await answer(asked[0]); await new Promise(setImmediate);
    assert.deepEqual([said(), list.hidden, place.town, options()], [fr[`town.${why}`], false, '', [fr['town.pick'], 'Lille, 13\u00a0jours environ', 'Lyon, 3\u00a0jours environ']], why); // a closed town is not offered
  }
});
test('a position that comes after the ten seconds still counts, unless a town was chosen meanwhile', async () => {
  for (const chosen of [false, true]) {
    const { place, locate, list, here } = setup([LYON, LILLE]);
    locate.click(); mock.timers.tick(10_000);
    if (chosen) { list.value = 'lyon'; list.onchange!(); }
    await here(3, 50.6);
    assert.equal(place.town, chosen ? 'lyon' : 'lille');
  }
});
test('with one open town the page says so, and the list has it already', () => {
  const { place, byHand, said, options } = setup([LYON, PARIS]);
  assert.deepEqual([said(), place.town], [fr['town.only'].replace('{town}', 'Lyon'), '']);
  byHand.click();
  assert.deepEqual([place.town, options()], ['lyon', ['Lyon, 3\u00a0jours environ']]);
});
test('thirty-five towns, in the order of the alphabet', () => {
  const { options } = setup(Array.from({ length: 35 }, (_, i) => town(`t${i}`, `${'ÉZAD'[i % 4]}${i}`, i / 10, 46)));
  assert.equal(options().length, 36);
  assert.ok(options()[1].startsWith('A') && options().at(-1)!.startsWith('Z'));
});
test('the outline of France: its harbours and Corsica are in, its neighbours are not', () => {
  for (const [name, lon, lat] of [['Paris', 2.35, 48.85], ['Nice', 7.265, 43.692], ['Le Havre', 0.1, 49.49], ['Ajaccio', 8.737, 41.92], ['Strasbourg', 7.752, 48.573]] as const) assert.ok(isInFrance(outline, lon, lat), name);
  for (const [name, lon, lat] of [['Genève', 6.143, 46.204], ['Bruxelles', 4.35, 50.85], ['Barcelone', 2.17, 41.39], ['Saint-Denis', 55.45, -20.88], ['nowhere', 0, 0]] as const) assert.ok(!isInFrance(outline, lon, lat), name);
});
