// What a bee gives her player (conception of the collection, section 5.4). Pure: the server draws.
import type { Accessory } from './api.ts';
import { RARE, SURE_AFTER } from './dosage.ts';
import type { Town } from './towns.ts';

export type Gift = { card: string } | { item: string }; // the id of a town, or of an accessory
export type Owned = { cards: ReadonlySet<string>; items: ReadonlySet<string> };

const pick = <T>(among: T[], random: () => number): T => among[Math.floor(random() * among.length)];
/** The towns of a tier whose card she may still be given: a closed one never is. */
const missing = (towns: Town[], tier: Town['tier'], owned: Owned): string[] => towns.filter(town => town.open && town.tier === tier && !owned.cards.has(town.id)).map(town => town.id);

/** What a wheel or a level gives: a card of the twenty, then a rare one, then an object, then nothing. */
export function mainGift(towns: Town[], loot: string[], owned: Owned, random: () => number): Gift | null {
  for (const tier of ['main', 'rare'] as const) {
    const cards = missing(towns, tier, owned);
    if (cards.length) return { card: pick(cards, random) };
  }
  const items = loot.filter(item => !owned.items.has(item));
  return items.length ? { item: pick(items, random) } : null;
}

/** What a bee met at an inn has: a rare card or nothing. `quiet`: the talks in a row without one. */
export function rareGift(towns: Town[], owned: Owned, quiet: number, random: () => number): Gift | null {
  const cards = missing(towns, 'rare', owned);
  return cards.length && (quiet >= SURE_AFTER || random() < RARE) ? { card: pick(cards, random) } : null;
}

/** The objects that can be found or given: with a model, and the pet object of no town. */
export function lootOf(accessories: Accessory[], towns: Town[]): string[] {
  const pets = new Set(towns.map(town => town.item));
  return accessories.filter(x => x.model && !pets.has(x.id)).map(x => x.id);
}
