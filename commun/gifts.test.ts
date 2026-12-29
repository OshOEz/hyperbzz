import assert from 'node:assert/strict';
import test from 'node:test';
import catalogue from '../referentiel/accessoires.json' with { type: 'json' };
import villes from '../referentiel/villes.json' with { type: 'json' };
import type { Accessory } from './api.ts';
import { lootOf, mainGift, rareGift } from './gifts.ts';
import type { Town } from './towns.ts';

/** Four towns: a and b main, r rare, z main but closed. */
const TOWNS = ([['a', 'main', true], ['b', 'main', true], ['r', 'rare', true], ['z', 'main', false]] as const).map(([id, tier, open]) => ({ id, tier, open }) as Town);

test('a gift is a card of the twenty as long as one is missing, then a rare one, then an object, then nothing', () => {
  const give = (cards: string[], items: string[] = [], at = 0) => mainGift(TOWNS, ['hat', 'bag'], { cards: new Set(cards), items: new Set(items) }, () => at);
  assert.deepEqual([give(['a']), give(['a', 'b']), give(['a', 'b', 'r']), give(['a', 'b', 'r'], ['hat']), give(['a', 'b', 'r'], ['hat', 'bag'])], [{ card: 'b' }, { card: 'r' }, { item: 'hat' }, { item: 'bag' }, null]);
  assert.deepEqual([give([], [], 0), give([], [], 0.999)], [{ card: 'a' }, { card: 'b' }]); // never z, whatever the draw
});

test('one talk in ten has a rare card, and the thirteenth has one for sure', () => {
  const none = { cards: new Set<string>(), items: new Set<string>() };
  assert.deepEqual([rareGift(TOWNS, none, 0, () => 0.0999), rareGift(TOWNS, none, 0, () => 0.1), rareGift(TOWNS, none, 11, () => 0.99), rareGift(TOWNS, none, 12, () => 0.99)], [{ card: 'r' }, null, null, { card: 'r' }]);
  assert.equal(rareGift(TOWNS, { ...none, cards: new Set(['r']) }, 40, () => 0), null); // all of them are hers
});

test('the loot of the real catalogue: 48 objects today, and no pet object', () => {
  const loot = lootOf(catalogue as Accessory[], villes as Town[]);
  assert.equal(loot.length, 48);
  assert.ok(!loot.includes('acc-lunettes-aviateur') && !loot.includes('acc-pot-miel'));
});
