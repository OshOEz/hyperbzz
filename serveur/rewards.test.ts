import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import type { Accessory, Player } from '../commun/api.ts';
import { tallyOf } from '../commun/badges.ts';
import { lootOf } from '../commun/gifts.ts';
import type { Flight } from '../commun/flight.ts';
import type { Line } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM, type Weather } from '../commun/weather.ts';
import { freshDatabase } from './database.fake.ts';
import { settle } from './rewards.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const MORNING = Date.parse('2026-06-21T07:52:03.456Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const straight = (length: number): Line => ({ id: 'straight', version: 7, length, points: [end(0, 4.832, 45.7578), end(length, 5.98, 43.84)] });
const town = (id: string, item: string, tier: Town['tier'] = 'main', open = true): Town => ({ id, name: id.toUpperCase(), tier, lon: 4.832, lat: 45.7578, region: '84', bee: `Bee ${id}`, item, open });
const towns = [town('a', 'hat'), town('b', 'pet-b'), town('c', 'pet-c'), town('lyon', 'pot'), town('d', 'pet-d'), town('r', 'pet-r', 'rare'), town('shut', 'pet-shut', 'main', false)];
const accessories = ['hat', 'bag', 'pet-b', 'pet-c', 'pot', 'pet-d', 'pet-r', 'pet-shut'].map((id): Accessory => ({ id, family: 'test', anchor: id, model: `${id}.glb` }));

/** A hive in calm air, whose first bee comes from `from`, on a line of `km`. The draws take the first of what is left, unless told otherwise. */
async function setup({ km = 232, from = 'a', random = () => 0, weather = CALM, every = 20, level = 1 }: { km?: number; from?: string; random?: () => number; weather?: Weather; every?: number; level?: number } = {}) {
  const line = straight(km * 1000), villages = villagesEvery(line, every * 1000), clock = { t: MORNING }, db = await freshDatabase(), store = await openStore(db);
  const source = async (cell: string) => ({ cell, start: Math.floor(MORNING / HOUR - 240) * HOUR, hours: Array<Weather>(240 + 24 * 60).fill(weather) });
  const world = await createWorld({ store, source, now: () => clock.t, random, journeys: sameWay(towns, line, villages), towns, accessories }), hive = (await world.create('hash', 'Miellette', from))!;
  await store.setLevel(hive, level);
  const idOf = async (sister: number) => (await store.bee(hive, sister))!.id;
  return {
    line, clock, db, store, world, hive, idOf,
    settle: (landed: { bee: number; stage: number } | null = null) => store.withHive(hive, held => settle(held, hive, clock.t, { towns, loot: lootOf(accessories, towns), random }, landed)),
    /** Her flight as it is, with these changes: no event, and nothing given. */
    async put(sister: number, flight: Partial<Flight>) { await store.save(await idOf(sister), { flight: { ...(await store.bee(hive, sister))!.flight, ...flight }, samples: [], events: [] }); },
    /** Another bee, at rest at the start, whatever the seats. */
    add: async (id: string) => store.addBee(hive, { town: id, outfit: [] }, line.version, { phase: 'resting', s: 0, t: clock.t, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 }),
    /** Flies her to this village, and stops the clock at the instant she lands. */
    async fly(sister: number, to: string) { clock.t = (await world.depart(hive, sister, to))!.state.forecast.landsAt; return (await world.state(hive, sister))!; },
    told: async () => (await store.scenes(hive)).map(({ id, t, ...told }) => told),
    sources: async () => (await store.cards(hive)).map(card => card.source).sort(),
  };
}

test('the first arrival: her object, the second level, two cards', async () => {
  const { store, hive, fly, told, sources, idOf, world } = await setup({ km: 50 });
  const state = await fly(1, 'end');
  assert.deepEqual(await told(), [{ kind: 'arrived', sister: 1, town: 'a', item: 'hat', first: true }, { kind: 'level', sister: 1, stage: 1, level: 2, gift: { card: 'b' } }, { kind: 'wheel', sister: 1, stage: 1, gift: { card: 'c' } }]);
  assert.deepEqual([await store.items(hive), await sources(), (await store.hive(hive)).level, (await store.bee(hive, 1))!.rewarded], [['hat'], ['arrival', 'first', 'level'], 2, true]);
  // one who stayed at the end of the line has the card of the level to tell
  assert.deepEqual([state.talk, await store.talk(await idOf(1), 1)], ['waits', { gift: { card: 'b' }, spoken: false }]);
  assert.deepEqual([await world.talk(hive, 1), await sources()], [{ gift: { card: 'b' }, first: true }, ['arrival', 'first', 'level']]); // told, not given again
});
test('called ten times, it gives once', async () => {
  const { store, hive, fly, settle } = await setup({ km: 50 }), all = async () => [await store.scenes(hive), await store.cards(hive), await store.items(hive), await store.hive(hive)];
  await fly(1, 'end');
  const once = await all();
  for (let i = 0; i < 10; i++) await settle();
  assert.deepEqual(await all(), once);
});
test('a level is won where she lands, not in the air', async () => {
  const { world, store, hive, clock, fly, told, idOf } = await setup();
  assert.deepEqual([(await fly(1, 'v4')).talk, (await world.player(hive)).level], ['waits', 1]); // 80 km
  clock.t += 10 * HOUR;
  await world.depart(hive, 1, 'v8'); clock.t += 1.6 * HOUR;
  const flying = await world.player(hive);
  assert.deepEqual([flying.level, flying.km > 100, flying.bees[0].phase, flying.scenes, (await world.state(hive, 1))!.talk], [1, true, 'flying', [], null]);
  clock.t += 2 * HOUR;
  const landed = await world.player(hive);
  assert.deepEqual([landed.level, landed.seats, landed.bees[0].phase, landed.bees[0].talk, (await world.state(hive, 1))!.talk], [2, 2, 'resting', true, 'waits']);
  assert.deepEqual([await told(), await store.talk(await idOf(1), 2)], [[{ kind: 'level', sister: 1, stage: 2, level: 2, gift: { card: 'b' } }], { gift: { card: 'b' }, spoken: false }]);
});
test('two bees land at the same instant past a threshold: one level, one card', async () => {
  const { world, store, hive, clock, add, put, told, sources } = await setup();
  await add('b');
  for (const sister of [1, 2]) { await put(sister, { s: 100_000, stage: 1 }); await world.depart(hive, sister, 'v6'); }
  clock.t += HOUR;
  const states = await Promise.all([world.state(hive, 1), world.state(hive, 2)]);
  assert.deepEqual(states.map(state => [state!.flight.phase, state!.flight.s, state!.flight.t]), Array(2).fill(['resting', 120_000, states[0]!.flight.t]));
  assert.deepEqual([(await told()).map(({ kind }) => kind), await sources(), (await store.hive(hive)).level], [['level'], ['first', 'level'], 2]);
});
/** What the page is told: the cards, the objects, and to whom the gift of each level is brought. */
const shownOf = ({ cards, items, scenes }: Player) => [cards.map(({ town }) => town).sort(), items, scenes.flatMap(scene => (scene.kind === 'level' ? [scene.to ?? null] : []))];
test('the gift of a level is not in the album while someone waits to hand it over, and is there once she has', async () => {
  const { world, store, hive, fly } = await setup();
  await fly(1, 'v5');
  assert.deepEqual([shownOf(await world.player(hive)), (await store.cards(hive)).length], [[['a'], [], [1]], 2]); // in the base it is hers already
  assert.deepEqual(await world.talk(hive, 1), { gift: { card: 'b' }, first: true });
  assert.deepEqual(shownOf(await world.player(hive)), [['a', 'b'], [], [null]]);
  assert.equal((await world.send(hive, 'b')).refused, null);
});
test('she leaves the inn without a talk: the gift of the level shows, card or object', async () => {
  for (const [has, card, item] of [[[], ['b'], []], [['b', 'c', 'lyon', 'd', 'r'], [], ['bag']]] as const) {
    const { world, store, hive, clock, fly } = await setup();
    for (const id of has) await store.addCard(hive, id, 'given', 0);
    await fly(1, 'v5');
    assert.deepEqual(shownOf(await world.player(hive)), [['a', ...has].sort(), [], [1]]);
    clock.t += 10 * HOUR; await world.depart(hive, 1, 'v6');
    assert.deepEqual(shownOf(await world.player(hive)), [['a', ...has, ...card].sort(), item, [null]]);
  }
});
test('of two levels at one landing, only the gift that is brought waits', async () => {
  const { world, hive, put, settle, idOf } = await setup();
  await put(1, { s: 1_500_000, stage: 3 });
  await settle({ bee: await idOf(1), stage: 3 });
  assert.deepEqual(shownOf(await world.player(hive)), [['a', 'c'], [], [1, null]]);
});
test('two levels at one landing: two scenes, two cards, and the first one to tell', async () => {
  const { store, hive, clock, add, put, settle, told, idOf } = await setup();
  await put(1, { s: 1_500_000, stage: 3 });
  await add('b'); await put(2, { s: 10, stage: 1, t: clock.t + 1 }); // landed later, and caught up before her
  await settle({ bee: await idOf(1), stage: 3 });
  assert.deepEqual([await told(), await store.talk(await idOf(1), 3), await store.talk(await idOf(2), 1)], [[{ kind: 'level', sister: 1, stage: 3, level: 2, gift: { card: 'b' } }, { kind: 'level', sister: 1, stage: 3, level: 3, gift: { card: 'c' } }], { gift: { card: 'b' }, spoken: false }, null]);
});
test('a level due with nobody just landed: the last one that landed tells it, or the scene alone', async () => {
  const { store, hive, clock, put, add, settle, idOf, told } = await setup();
  await add('b'); await add('c'); await add('d');
  await put(1, { s: 60_000, stage: 2, t: clock.t + 5 }); await put(2, { s: 50_000, stage: 4, t: clock.t + 9 }); await put(3, { phase: 'flying', s: 10, stage: 1, t: clock.t + 20, destination: 20_000 }); await put(4, { t: clock.t + 30 });
  await settle();
  const talks = await Promise.all([[1, 2], [2, 4], [3, 1], [4, 0]].map(async ([sister, stage]) => store.talk(await idOf(sister), stage)));
  assert.deepEqual(talks, [null, { gift: { card: 'b' }, spoken: false }, null, null]); // neither the one in the air, nor the one just born
  const other = await setup();
  await other.put(1, { s: 100_000 }); // at no stage
  await other.settle();
  assert.deepEqual([(await other.told()).length, (await told()).length, await store.talks(hive)], [1, 1, 0]);
});
test('she had the object already: another one, and no failure', async () => {
  for (const [owned, item] of [[['hat'], 'bag'], [['hat', 'bag'], null]] as const) {
    const { store, hive, fly, told } = await setup({ km: 50 });
    for (const id of owned) await store.addItem(hive, id, 'given', 0);
    await fly(1, 'end');
    assert.deepEqual([(await told())[0], (await store.items(hive)).sort()], [{ kind: 'arrived', sister: 1, town: 'a', item, first: true }, ['bag', 'hat']]);
  }
});
test('a sister brings a card, not an object', async () => {
  const { world, store, hive, fly, told } = await setup({ km: 50 });
  await fly(1, 'end');
  assert.equal((await world.send(hive, 'a')).sent, 2);
  await fly(2, 'end');
  assert.deepEqual((await told()).slice(3), [{ kind: 'arrived', sister: 2, town: 'a', item: null, first: false }, { kind: 'wheel', sister: 2, stage: 1, gift: { card: 'lyon' } }]);
  assert.deepEqual([await store.items(hive), (await store.cards(hive)).length], [['hat'], 4]);
});
test('the hive of before the collection: three arrivals, three cards, one level each time it is due', async () => {
  const { world, store, hive, clock, add, put, told, sources, idOf } = await setup({ km: 318, from: 'lyon' }), arrive = (sister: number, t: number) => put(sister, { phase: 'arrived', s: 318_000, stage: 4, t });
  await store.addItem(hive, 'bag', 'road', MORNING);
  for (const [i, sister] of [1, 2, 3].entries()) { if (i) await add('lyon'); await arrive(sister, MORNING + sister); }
  clock.t += DAY;
  const player = await world.player(hive), arrived = (sister: number) => ({ kind: 'arrived', sister, town: 'lyon', item: sister === 1 ? 'pot' : null, first: sister === 1 }), wheel = (sister: number, card: string) => ({ kind: 'wheel', sister, stage: 4, gift: { card } });
  const scenes = [arrived(1), { kind: 'level', sister: 1, stage: 4, level: 2, gift: { card: 'a' } }, wheel(1, 'b'), arrived(2), wheel(2, 'c'), arrived(3), wheel(3, 'd')];
  assert.deepEqual([player.level, player.km, await told(), await sources()], [2, 954, scenes, ['arrival', 'arrival', 'arrival', 'first', 'level']]);
  assert.deepEqual([player.scenes.length, player.cards.length, player.items], [7, 4, ['bag', 'pot']]); // the answer that gives them shows them, but the card of the level, which waits for its talk
  assert.deepEqual([await store.talk(await idOf(3), 4), player.bees.map(bee => bee.talk)], [{ gift: { card: 'a' }, spoken: false }, [false, false, true]]);
  await world.player(hive); await world.state(hive, 1);
  assert.deepEqual(await told(), scenes);
});
test('they are rewarded in the order they arrived, and a town that the server does not know holds nobody back', async () => {
  const { store, hive, clock, add, put, settle, told } = await setup({ km: 50 });
  await add('gone'); await add('b');
  await put(1, { phase: 'arrived', s: 50_000, stage: 1, t: clock.t + 2 }); await put(2, { phase: 'arrived', s: 50_000, stage: 1, t: clock.t }); await put(3, { phase: 'arrived', s: 50_000, stage: 1, t: clock.t + 1 });
  await settle();
  assert.deepEqual((await told()).map(scene => (scene.kind === 'arrived' ? scene.sister : scene.kind)), [3, 'level', 'wheel', 1, 'wheel']);
  assert.deepEqual([(await store.bees(hive)).map(bee => bee.rewarded), await store.items(hive)], [[true, false, true], ['hat', 'pet-b']]);
});
test('two bees arrive between two catch-ups: served in the order they arrived, whatever their rank, once each', async () => {
  const { world, store, hive, clock, add, put, told, idOf } = await setup({ km: 50 });
  await add('b');
  for (const [sister, s] of [[1, 20_000], [2, 40_000]]) { await put(sister, { s, stage: 1 }); await world.depart(hive, sister, 'end'); }
  clock.t += 2 * HOUR;
  assert.deepEqual((await store.bees(hive)).map(bee => bee.flight.phase), ['flying', 'flying']); // nobody has looked yet
  await world.send(hive, 'nowhere'); // catches both up in one call, and settles nothing of its own
  const scenes = [{ kind: 'arrived', sister: 2, town: 'b', item: 'pet-b', first: true }, { kind: 'level', sister: 2, stage: 2, level: 2, gift: { card: 'b' } }, { kind: 'wheel', sister: 2, stage: 2, gift: { card: 'c' } }, { kind: 'arrived', sister: 1, town: 'a', item: 'hat', first: true }, { kind: 'wheel', sister: 1, stage: 2, gift: { card: 'lyon' } }];
  assert.deepEqual(await told(), scenes);
  assert.deepEqual([await store.talk(await idOf(1), 2), await store.talk(await idOf(2), 2)], [{ gift: { card: 'b' }, spoken: false }, null]); // the last to arrive tells the level
  await world.player(hive);
  assert.deepEqual([await told(), (await store.bees(hive)).map(bee => bee.rewarded)], [scenes, [true, true]]);
});
test('two bees arrive between two catch-ups and the reward fails: both are there, and both have it next time', async () => {
  const log = mock.method(console, 'error', () => {}), draws = { nth: 0 }, { world, store, hive, clock, add, put, told } = await setup({ km: 50, random: () => { if (++draws.nth === 3) throw new Error('no luck'); return 0; } }); // the wheel of the second one
  await add('b');
  for (const [sister, s] of [[1, 20_000], [2, 40_000]]) { await put(sister, { s, stage: 1 }); await world.depart(hive, sister, 'end'); }
  clock.t += 2 * HOUR; await world.send(hive, 'nowhere');
  assert.deepEqual([(await store.bees(hive)).map(({ flight, rewarded }) => [flight.phase, rewarded]), await told(), await store.items(hive), (await store.events(hive)).filter(({ kind }) => kind === 'arrived').length], [[['arrived', false], ['arrived', false]], [], [], 2]);
  assert.equal(log.mock.callCount(), 1);
  log.mock.restore();
  await world.player(hive);
  assert.deepEqual([(await told()).map(({ kind }) => kind), (await store.bees(hive)).map(bee => bee.rewarded)], [['arrived', 'level', 'wheel', 'arrived', 'wheel'], [true, true]]);
});
test('a reward that fails at an arrival leaves nothing of itself, and the next call gives all of it, once', async () => {
  const log = mock.method(console, 'error', () => {}), draws = { nth: 0 }, { world, store, hive, fly, told, sources, idOf } = await setup({ km: 50, random: () => { if (++draws.nth === 2) throw new Error('no luck'); return 0; } }); // the wheel: her object and the level are written
  assert.deepEqual((({ flight, talk }) => [flight.phase, flight.s, talk])(await fly(1, 'end')), ['arrived', 50_000, null]);
  assert.deepEqual([await told(), await store.items(hive), await sources(), (await store.hive(hive)).level, (await store.bee(hive, 1))!.rewarded, await store.talk(await idOf(1), 1)], [[], [], ['first'], 1, false, null]);
  assert.equal(log.mock.callCount(), 1);
  assert.match(String(log.mock.calls[0].arguments), /^reward, hive 1: Error: no luck/);
  log.mock.restore();
  const scenes = [{ kind: 'arrived', sister: 1, town: 'a', item: 'hat', first: true }, { kind: 'level', sister: 1, stage: 1, level: 2, gift: { card: 'b' } }, { kind: 'wheel', sister: 1, stage: 1, gift: { card: 'c' } }];
  for (let i = 0; i < 2; i++) {
    await world.player(hive);
    assert.deepEqual([await told(), await store.items(hive), await sources(), (await store.hive(hive)).level, (await store.bee(hive, 1))!.rewarded, await store.talk(await idOf(1), 1)], [scenes, ['hat'], ['arrival', 'first', 'level'], 2, true, { gift: { card: 'b' }, spoken: false }]);
  }
});
test('every card is hers: the wheel gives an object, then nothing', async () => {
  const { store, hive, fly, told, world } = await setup({ km: 50, level: 5 });
  for (const id of ['b', 'c', 'lyon', 'd', 'r']) await store.addCard(hive, id, 'talk', MORNING);
  await fly(1, 'end'); await world.send(hive, 'a'); await fly(2, 'end');
  assert.deepEqual([(await told()).filter(({ kind }) => kind === 'wheel'), await store.items(hive)], [[{ kind: 'wheel', sister: 1, stage: 1, gift: { item: 'bag' } }, { kind: 'wheel', sister: 2, stage: 1, gift: null }], ['bag', 'hat']]);
});
test('a reward that fails leaves the landing, and comes next time', async () => {
  const log = mock.method(console, 'error', () => {}), draws = { broken: true }, random = () => { if (draws.broken) { draws.broken = false; throw new Error('no luck'); } return 0; };
  const { store, hive, fly, told, world, idOf } = await setup({ random });
  assert.deepEqual((({ flight, talk }) => [flight.phase, flight.s, talk])(await fly(1, 'v5')), ['resting', 100_000, 'waits']);
  const { flight } = (await store.bee(hive, 1))!;
  assert.deepEqual([flight.phase, (await store.events(hive)).map(({ kind }) => kind), await told(), (await store.hive(hive)).level, (await store.cards(hive)).length], ['resting', ['wake', 'landed'], [], 1, 1]);
  assert.equal(log.mock.callCount(), 1);
  assert.match(String(log.mock.calls[0].arguments), /^reward, hive 1: Error: no luck/);
  assert.ok((await store.sheet(await idOf(1), 1))!.km === 100); // written on its own
  log.mock.restore();
  assert.deepEqual([(await world.player(hive)).level, await told(), await store.talk(await idOf(1), 1)], [2, [{ kind: 'level', sister: 1, stage: 1, level: 2, gift: { card: 'b' } }], { gift: { card: 'b' }, spoken: false }]);
});
test('someone to talk to at each inn: the same words however often', async () => {
  const { world, store, hive, clock, fly, put, sources } = await setup({ random: () => 0.99, every: 10, level: 5 }), says = async () => (await world.state(hive, 1))!.talk;
  assert.deepEqual([await world.talk(hive, 1), await says(), await world.talk(hive, 2)], [null, null, null]); // never flown; no such bee
  await world.depart(hive, 1, 'v1'); clock.t += 60_000;
  assert.deepEqual([await world.talk(hive, 1), await says()], [null, null]);
  clock.t += HOUR;
  assert.deepEqual([await says(), (await world.player(hive)).bees[0].talk], ['waits', true]);
  assert.deepEqual([await world.talk(hive, 1), await says(), (await world.player(hive)).bees[0].talk], [{ gift: null, first: true }, 'told', false]);
  assert.deepEqual([await world.talk(hive, 1), await world.talk(hive, 1), (await store.hive(hive)).quiet, await store.talks(hive)], [{ gift: null, first: false }, { gift: null, first: false }, 1, 1]);
  for (let inn = 2; inn <= 12; inn++) { clock.t += HOUR; await fly(1, `v${inn}`); assert.deepEqual(await world.talk(hive, 1), { gift: null, first: true }, `inn ${inn}`); }
  clock.t += HOUR; await fly(1, 'v13');
  const both = await Promise.all([world.talk(hive, 1), world.talk(hive, 1)]); // two touches
  assert.deepEqual([both, await sources(), (await store.hive(hive)).quiet], [[{ gift: { card: 'r' }, first: true }, { gift: { card: 'r' }, first: false }], ['first', 'talk'], 0]);
  await put(1, { s: 133_333, stage: 20 }); // an inn of fortune
  assert.deepEqual([await world.talk(hive, 1), await says()], [null, null]);
  await put(1, { s: 220_000, stage: 21, energy: 100 });
  await fly(1, 'end');
  assert.deepEqual([await world.talk(hive, 1), await says()], [null, null]); // no inn at the end of the line, and no level this time
});
test('the logbook of a bee tells what she won, seen or not, at the landing that gave it, and nothing of the others', async () => {
  const { world, hive, clock, store, fly, add } = await setup({ km: 200 }), won = async (sister: number) => (await world.log(hive, sister))!.filter(({ kind }) => ['level', 'card', 'item'].includes(kind)).map(({ kind, name, stage, t, sample }) => [kind, name, stage, t, sample]);
  const first = (await fly(1, 'v4')).flight.t; clock.t += MINUTE;
  assert.deepEqual(await world.talk(hive, 1), { gift: { card: 'r' }, first: true }); // a rare one, at the inn
  const met = clock.t; clock.t += 10 * HOUR;
  const second = (await fly(1, 'v8')).flight.t; await world.talk(hive, 1); // she tells the card of the level: once in the logbook
  clock.t += 10 * HOUR;
  const last = (await fly(1, 'end')).flight.t, expected = [['card', 'r', 1, met, null], ['level', '2', 2, second, null], ['card', 'b', 2, second, null], ['item', 'hat', 3, last, null], ['card', 'c', 3, last, null]];
  assert.ok(first < met);
  assert.deepEqual(await won(1), expected);
  for (const { id } of await store.scenes(hive)) await world.sawScene(hive, id);
  await add('b');
  assert.deepEqual([await won(1), await won(2)], [expected, []]);
});
test('a scene that was seen does not come back', async () => {
  const { world, hive, fly } = await setup({ km: 50 });
  await fly(1, 'end');
  const { scenes } = await world.player(hive);
  await world.sawScene(hive, scenes[0].id); await world.sawScene(hive, scenes[0].id); await world.sawScene(hive + 1, scenes[1].id);
  assert.deepEqual((await world.player(hive)).scenes, scenes.slice(1));
});
test('the badges of a hive that has flown before they existed', async () => {
  const { world, db, store, hive, clock, line, fly, add, idOf } = await setup({ weather: { ...CALM, code: 61, windSpeed: 10, windFrom: 337 }, level: 5 });
  await add('b');
  await fly(1, 'v2'); clock.t += 16 * HOUR; await fly(1, 'v4'); clock.t += HOUR; await fly(2, 'v3'); // the second stage by night
  await world.depart(hive, 1, 'v6'); clock.t += HOUR / 2;
  await db.query('DELETE FROM tally'); // as the migration leaves it: today a stage is counted when she lands
  const player = await world.player(hive), [one, two] = [await store.journey(await idOf(1)), await store.journey(await idOf(2))], [, second, third] = one.events.filter(({ kind }) => kind === 'wake').map(({ t }) => t);
  const expected = [
    { bee: await idOf(1), stage: 1, village: 'v2', ...tallyOf(line, one.samples.filter(({ t }) => t < second)) }, { bee: await idOf(1), stage: 2, village: 'v4', ...tallyOf(line, one.samples.filter(({ t }) => t >= second && t < third)) },
    { bee: await idOf(2), stage: 1, village: 'v3', ...tallyOf(line, two.samples) }];
  assert.deepEqual(await store.tallies(hive), expected); // the stage she flies is not over
  const sum = (key: 'hours' | 'night') => expected.reduce((all, tally) => all + tally[key], 0), value = (id: string) => player.badges.find(badge => badge.id === id)!.value;
  assert.ok(sum('night') > 0 && Math.abs(player.hours - 140 / 35) < 0.01, `${sum('night')} ${player.hours}`);
  assert.deepEqual([player.hours, value('nightowl').toFixed(5), value('soaked').toFixed(5), Math.round(value('windswept')), value('regular'), value('chatter')], [sum('hours'), sum('night').toFixed(5), sum('hours').toFixed(5), 10, 3, 0]);
  await world.player(hive);
  assert.deepEqual(await store.tallies(hive), expected);
});
