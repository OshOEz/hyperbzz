import assert from 'node:assert/strict';
import test from 'node:test';
import type { Brief, Find, Player, State } from '../../../commun/api.ts';
import { CALM } from '../../../commun/weather.ts';
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Net } from '../net.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { at, skyOf } from './format.ts';
import { SHAPES, createTrunk, dressed, stampWords } from './trunk.ts';

const MAY = Date.parse('2026-05-03T12:00Z'), RAIN = { ...CALM, code: 63 };
const boots: Find = { t: MAY, s: 150_000, speed: 25, weather: RAIN, item: 'acc-botte', place: 'Montélimar' };
const settle = () => new Promise(done => setImmediate(done));

/** A trunk over a player who has `items`, some of them found by the road; null: no player. `wear` answers `refusal`, `readPlayer` answers `lost`. The first of `bees` is on show. */
function setup(finds: Find[] | string = [boots], refusal: string | null = null, items: string[] | null = ['acc-bob', 'acc-beret', 'acc-botte'], lost: string | null = null, bees: Partial<Brief>[] = []) {
  const { page } = fakePage(), asked: string[][] = [], state = { outfit: ['acc-bob'] } as State;
  const net = { state, sister: 1, player: null as Player | null, async readPlayer() { net.player = items && { items, bees } as Player; return lost; }, finds: async () => finds, async wear(items: string[]) { asked.push(items); if (!refusal) { state.outfit = items; for (const bee of bees.slice(1)) bee.outfit = bee.outfit!.filter(id => !items.includes(id)); } return refusal; } };
  const trunk = createTrunk(fr, 'fr', net as unknown as Net), shown = () => page.body.all('button').filter(b => b.className === 'item');
  return { page, trunk, asked, items: shown, item: (name: string): FakeNode => shown().find(b => b.textContent.includes(name))! };
}

test('the trunk shows what the player has, the last one first, the finds with their stamp, and a nameless shape for each of the others', async () => {
  const { page, trunk, items, item } = setup();
  trunk.open(); await settle();
  assert.deepEqual(items().map(node => node.all('b')[0].textContent), ['Bottes de pluie', 'Béret', 'Bob']);
  assert.match(item('Bottes de pluie').textContent, /Trouvé à Montélimar, le 3 mai, sous la pluie/);
  assert.match(page.body.textContent, /À trouver\u00a0: 197/);
  assert.ok(!page.body.textContent.includes('Canotier')); // not found: no name
  assert.equal(page.body.all('p').find(p => p.className === 'missing')!.innerHTML.match(/<svg/g)!.length, 197);
});
test('a player who has nothing yet, and one who has the object of a town, which has no model', async () => {
  const empty = setup([], null, []); empty.trunk.open(); await settle();
  assert.deepEqual([empty.items().length, /À trouver\u00a0: 200/.test(empty.page.body.textContent)], [0, true]);
  const pet = setup([], null, ['lyon-candle']); pet.trunk.open(); await settle();
  assert.deepEqual([pet.items().length, pet.item('Lumignon de Lyon').ariaPressed], [1, 'false']);
});
test('an object that this page does not know yet is left out, and the others show', async () => {
  const { page, trunk, items } = setup([], null, ['acc-bob', 'acc-of-tomorrow']);
  trunk.open(); await settle();
  assert.deepEqual([items().length, /À trouver\u00a0: 199/.test(page.body.textContent)], [1, true]);
});
test('a touch puts an item on in place of the one it replaces, another takes it off', async () => {
  const { trunk, asked, item } = setup();
  trunk.open(); await settle();
  assert.equal(item('Bob').ariaPressed, 'true');
  item('Béret').click(); await settle(); // a head has room for one
  item('Bottes de pluie').click(); await settle();
  item('Béret').click(); await settle();
  assert.deepEqual(asked, [['acc-beret'], ['acc-beret', 'acc-botte'], ['acc-botte']]);
  assert.deepEqual(['Bob', 'Béret', 'Bottes de pluie'].map(name => item(name).ariaPressed), ['false', 'false', 'true']);
});
test('a server that refuses or does not answer is told, in words', async () => {
  const refused = setup([], 'offline');
  refused.trunk.open(); await settle();
  refused.item('Béret').click(); await settle();
  assert.match(refused.page.body.textContent, /Pas de réseau/);
  const { page, trunk, items } = setup('offline');
  trunk.open(); await settle();
  assert.deepEqual([items().length, /Pas de réseau/.test(page.body.textContent)], [0, true]);
  const alone = setup([], null, ['acc-bob'], 'offline'); // the finds came, and what she has did not
  alone.trunk.open(); await settle();
  assert.deepEqual([alone.items().length, /Pas de réseau/.test(alone.page.body.textContent)], [0, true]);
  const gone = setup([], null, null); // another hive has opened meanwhile, and nobody knows its player yet
  gone.trunk.open(); await settle();
  assert.deepEqual([gone.items().length, gone.page.body.textContent.includes(fr['error.server'])], [0, true]);
});
const lucie = { sister: 1, town: 'lyon', nth: 1, phase: 'resting', outfit: ['acc-bob'] } as const, flo = { sister: 2, town: 'paris', nth: 1, phase: 'flying', outfit: ['zinc-roof-hat', 'acc-botte'] } as const;
const bees = (first: Partial<Brief> = {}) => [{ ...lucie, ...first }, flo].map(bee => ({ ...bee, outfit: [...bee.outfit!] })) as Brief[];
test('what another bee wears says so, and is taken after a yes only', async () => {
  const { page, trunk, asked, item } = setup([], null, ['acc-bob', 'acc-botte'], null, bees()), answer = (words: string) => page.body.all('button').find(b => b.textContent === words)!;
  trunk.open(); await settle();
  assert.ok(page.body.textContent.includes('Tu habilles Lucie.') && item('Bottes').textContent.includes('Porté par Flo'));
  item('Bottes').click(); item('Bottes').click();
  assert.deepEqual([asked, page.body.all('p').filter(p => p.textContent === 'Flo le porte en ce moment. Le lui prendre ?').length], [[], 1]);
  answer(fr['trunk.leave']).click(); await settle(); assert.deepEqual(asked, []);
  item('Bottes').click(); answer(fr['trunk.take']).click(); await settle();
  assert.deepEqual([asked, item('Bottes').ariaPressed, item('Bottes').textContent.includes('Porté par')], [[['acc-bob', 'acc-botte']], 'true', false]);
});
test('the object of a bee on her first journey is hers: she can take it off and on, nobody else can wear it', async () => {
  const { page, trunk, asked, item } = setup([], null, [], null, bees());
  trunk.open(); await settle();
  assert.ok(page.body.textContent.includes(fr['trunk.empty']) && !page.body.textContent.includes(fr['trunk.hint']));
  assert.match(page.body.textContent, /À trouver\u00a0: 198/);
  item('Chapeau toit de Paris').click(); await settle(); assert.deepEqual(asked, []);
  item('Lumignon').click(); await settle(); assert.deepEqual(asked, [['acc-bob', 'lyon-candle']]);
});
test('a bee who has arrived keeps her outfit', async () => {
  const { page, trunk, asked, item } = setup([], null, ['acc-beret'], null, bees({ phase: 'arrived' }));
  trunk.open(); await settle(); item('Béret').click(); await settle();
  assert.deepEqual([asked, page.body.textContent.includes(fr['error.arrived'])], [[], true]);
});
test('the stamp of a find opens the trunk in one touch', async () => {
  const { page, trunk, items } = setup();
  trunk.stamp(boots);
  assert.match(page.body.textContent, /Bottes de pluie.*Trouvé à Montélimar, le 3 mai, sous la pluie/s);
  page.body.all('button').find(b => b.textContent === 'Le Sac à dos')!.click(); await settle();
  assert.deepEqual([items().length, page.body.all('dialog').filter(d => d.open).length], [3, 1]);
});
test('one item for each anchor', () => {
  assert.deepEqual(dressed(['acc-bob', 'acc-jetpack'], 'acc-beret'), ['acc-jetpack', 'acc-beret']);
  assert.deepEqual(dressed(['acc-bob', 'acc-jetpack'], 'acc-bob'), ['acc-jetpack']);
  assert.deepEqual(dressed(['acc-bob'], 'acc-casque-audio'), ['acc-casque-audio']); // both go around the head
});
test('French says « au Pouzin », « aux Mées », « à Orange », and nothing before the first commune', () => {
  assert.deepEqual(['Le Pouzin', 'Les Mées', 'Orange', 'La Palud'].map(name => { const { key, name: rest } = at(name, 'fr'); return fr[key as keyof typeof fr] + rest; }), ['Trouvé au Pouzin', 'Trouvé aux Mées', 'Trouvé à Orange', 'Trouvé à La Palud']);
  assert.equal(stampWords(fr, 'fr', { ...boots, place: null }), 'Trouvé le 3 mai, sous la pluie');
  assert.equal(stampWords(en, 'en', { ...boots, place: 'Les Mées' }), 'Found at Les Mées, 3 May, in the rain');
});
test('each family has its shape, each item with a model or of a town its name, and each sky its words, in both languages', () => {
  assert.deepEqual([...new Set(accessories.map(x => x.family))].filter(family => !SHAPES[family]), []);
  for (const texts of [fr, en] as Record<string, string>[]) {
    assert.deepEqual(accessories.filter(x => x.model && !texts[`item.${x.id}`]), []);
    assert.deepEqual(towns.filter(({ item }) => !texts[`item.${item}`]), []); // without it, the trunk no longer opens after the first arrival
    for (let code = 0; code < 100; code++) assert.ok(texts[`stamp.sky.${skyOf(code)}`], `${code}`);
  }
});
