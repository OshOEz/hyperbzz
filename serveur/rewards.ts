// What is due to a player when a bee lands: objects, levels, cards, and the scenes that tell them (conception of the collection, sections 5.4 to 5.9).
import type { Source } from '../commun/api.ts';
import { mainGift, type Gift, type Owned } from '../commun/gifts.ts';
import { levelOf } from '../commun/levels.ts';
import type { Town } from '../commun/towns.ts';
import type { Bee, Held } from './store.ts';

export const ownedBy = async (held: Held, hive: number): Promise<Owned> => ({ cards: new Set((await held.cards(hive)).map(card => card.town)), items: new Set(await held.items(hive)) });
/** Puts a gift with what the hive has. */
export async function keep(held: Held, hive: number, gift: Gift | null, source: Source, t: number): Promise<void> {
  if (gift) await ('card' in gift ? held.addCard(hive, gift.card, source, t) : held.addItem(hive, gift.item, source, t));
}

/** Gives what is due, and nothing twice: call it whenever. `landed`: the bee that has just landed, and her stage. */
export async function settle(held: Held, hive: number, t: number, { towns, loot, random }: { towns: Town[]; loot: string[]; random: () => number }, landed: { bee: number; stage: number } | null): Promise<void> {
  const bees = await held.bees(hive), byInstant = bees.toSorted((a, b) => a.flight.t - b.flight.t), arrived = byInstant.filter(bee => bee.flight.phase === 'arrived');
  const last = byInstant.findLast(({ flight }) => flight.phase !== 'flying' && flight.stage > 0), teller = landed ?? (last && { bee: last.id, stage: last.flight.stage });
  const due = levelOf(await held.landedMetres(hive) / 1000, arrived.length);
  let { level } = await held.hive(hive);
  /** The bee of a scene, and the last stage she has finished. */
  const by = ({ sister, flight: { phase, stage } }: Bee) => ({ sister, stage: phase === 'flying' ? stage - 1 : stage });

  async function give(source: Source): Promise<Gift | null> {
    const gift = mainGift(towns, loot, await ownedBy(held, hive), random);
    await keep(held, hive, gift, source, t);
    return gift;
  }
  async function levelUp(winner: Bee): Promise<void> {
    while (level < due) {
      await held.setLevel(hive, ++level);
      const gift = await give('level');
      await held.addScene(hive, t, { kind: 'level', ...by(winner), level, gift });
      if (teller) await held.addTalk(teller.bee, teller.stage, gift, false); // of two levels at one landing, she tells the first
    }
  }

  for (const bee of arrived.filter(bee => !bee.rewarded)) {
    const town = towns.find(town => town.id === bee.town), first = bees.find(other => other.town === bee.town) === bee; // two of a town are never on their way at once: the first by rank arrived first
    if (!town) continue; // data of an older version: hers stays due until the town is known again (choix de l'agent)
    let item: string | null = null;
    if (first) {
      const { items } = await ownedBy(held, hive), left = loot.filter(id => !items.has(id));
      item = items.has(town.item) ? left[Math.floor(random() * left.length)] ?? null : town.item;
      if (item) await held.addItem(hive, item, item === town.item ? 'pet' : 'arrival', t);
    }
    await held.addScene(hive, t, { kind: 'arrived', sister: bee.sister, town: bee.town, item, first });
    await levelUp(bee);
    await held.addScene(hive, t, { kind: 'wheel', ...by(bee), gift: await give('arrival') });
    await held.reward(bee.id);
  }
  await levelUp(bees.find(bee => bee.id === teller?.bee) ?? byInstant.at(-1)!); // won at an inn
}
