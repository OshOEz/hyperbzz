// Two journeys at once, on the real lines: Lyon, and Saint-Étienne that joins its line at Vienne.
import assert from 'node:assert/strict';
import test from 'node:test';
import accessories from '../referentiel/accessoires.json' with { type: 'json' };
import villes from '../referentiel/villes.json' with { type: 'json' };
import type { Accessory } from '../commun/api.ts';
import { HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { CALM } from '../commun/weather.ts';
import { freshDatabase } from './database.fake.ts';
import { readJourneys } from './journeys.ts';
import { openStore, type Store } from './store.ts';
import { createWorld } from './world.ts';

const MORNING = Date.parse('2026-06-21T07:52:03.456Z'), towns = villes as Town[], journeys = readJourneys();
const LYON = journeys.get('lyon')!, LOIRE = journeys.get('saint-etienne')!;

async function setup() {
  const clock = { t: MORNING }, asked: string[] = [], store = await openStore(await freshDatabase());
  const source = async (cell: string) => { asked.push(cell); return { cell, start: Math.floor(clock.t / HOUR - 240) * HOUR, hours: Array.from({ length: 288 }, () => CALM) }; };
  const open = (on = journeys, from: Store = store) => createWorld({ store: from, source, now: () => clock.t, random: () => 0, journeys: on, towns, accessories: accessories as Accessory[] });
  return { clock, asked, store, open };
}

test('one hive, two bees on two journeys: each one flies hers, up to Valensole', async () => {
  const { clock, store, open } = await setup(), world = await open(), hive = (await world.create('hash', 'Miellette', 'saint-etienne'))!;
  await store.addCard(hive, 'lyon', 'talk', MORNING); await store.setLevel(hive, 2);
  assert.equal((await world.send(hive, 'lyon')).sent, 2);
  const [first, second] = [(await world.state(hive, 1))!, (await world.state(hive, 2))!];
  assert.deepEqual([first, second].map(({ town, halt, stops }) => [town, halt!.id, stops[0].id, stops.length]), [['saint-etienne', 'saint-etienne', 'le-bessat', 18], ['lyon', 'lyon', 'vienne', 16]]);
  assert.deepEqual([await world.depart(hive, 1, 'vienne'), await world.depart(hive, 2, 'longes')], [null, null]); // the halts of the other one

  assert.deepEqual([(await world.depart(hive, 1, 'longes'))!.left, (await world.depart(hive, 2, 'roussillon'))!.left], [true, true]);
  clock.t += HOUR; await world.tick();
  const flown = await world.player(hive);
  assert.deepEqual(flown.bees.map(({ phase, halt }) => [phase, halt]), [['flying', 'Crêt-du-Pollen'], ['flying', 'Tuile-Rousse']]);
  assert.equal(flown.km, flown.bees[0].km + flown.bees[1].km);
  clock.t += 2 * HOUR; await world.tick();
  const shared = (await world.state(hive, 1))!.stops.find(stop => stop.id === 'roussillon')!;
  assert.deepEqual([shared.visited, shared.s], [true, 80_233.5]); // the other one landed there, at metre 44,100 of her own journey
  const sheet = (await world.sheet(hive, 1, 1))!;
  assert.deepEqual([sheet.title.from, sheet.title.to, sheet.km], ['Puits-de-Propolis', 'Crêt-du-Pollen', 47.12]);

  for (const sister of [1, 2]) for (;;) { // each one as far as she can, stage after stage
    const { flight, stops, now } = (await world.state(hive, sister))!;
    if (flight.phase === 'arrived') break;
    const stop = stops.findLast(stop => stop.inReach);
    clock.t = stop ? (await world.depart(hive, sister, stop.id))!.state.forecast.landsAt : Math.max(now, Math.min(...stops.map(stop => stop.readyAt ?? Infinity))) + MINUTE;
  }
  const { bees, badges, villages } = await world.player(hive), landed = (await store.tallies(hive)).map(({ village }) => village);
  assert.deepEqual(bees.map(({ phase, km, halt }) => [phase, km, halt]), [['arrived', LOIRE.line.length / 1000, 'Valensole'], ['arrived', LYON.line.length / 1000, 'Valensole']]);
  const ids = new Set(landed);
  assert.ok(ids.size < landed.length && !landed.includes(null), `${landed.length} landings`); // Valensole at least is on both
  assert.deepEqual([villages, badges.find(badge => badge.id === 'gatherer')!.value], [ids.size, 2]);
  const log = (await world.log(hive, 1))!;
  assert.deepEqual([log[0].name, log.find(({ kind }) => kind === 'arrived')!.name, log.filter(({ kind, name }) => kind === 'city' && name === 'Lyon')], ['Puits-de-Propolis', 'Valensole', []]);
});
test('a journey is corrected later: the villages where she landed stay visited, and the rank they gave stays won', async () => {
  const { clock, store, open } = await setup(), world = await open(), hive = (await world.create('hash', 'Miellette', 'lyon'))!, stops = (await world.state(hive, 1))!.stops.slice(0, 10), { id } = (await store.bee(hive))!;
  for (const [i, stop] of stops.entries()) { // ten short stages, the first step of the badge
    await store.save(id, { flight: { ...(await store.bee(hive))!.flight, energy: 100 }, samples: [], events: [] });
    clock.t = (await world.depart(hive, 1, stop.id))!.state.forecast.landsAt;
    if (i < 9) await world.state(hive, 1); else await world.tick(); // the last one lands while nobody looks
  }
  await store.save(id, { flight: { ...(await store.bee(hive))!.flight, phase: 'arrived', s: LYON.line.length }, samples: [], events: [] });
  const moved = { ...LYON, line: { ...LYON.line, version: 2 }, villages: LYON.villages.map(village => ({ ...village, s: village.s + 2000 })) }, later = await open(new Map(journeys).set('lyon', moved));
  const { villages, badges } = await later.player(hive), { value, rank } = badges.find(badge => badge.id === 'regular')!;
  assert.deepEqual([villages, value, rank], [10, 10, 1]);
  await store.addCard(hive, 'saint-etienne', 'talk', clock.t);
  assert.equal((await later.send(hive, 'saint-etienne')).sent, 2);
  assert.equal((await later.state(hive, 2))!.stops.find(stop => stop.id === 'roussillon')!.visited, true);
});
test('in flight the weather is read up to the next halt and a little more; the rest of the way, when she lands', async () => {
  const { clock, asked, open, store } = await setup(), world = await open(), hive = (await world.create('hash', 'Miellette', 'saint-etienne'))!, { id, flight } = (await store.bee(hive))!;
  await store.save(id, { flight: { ...flight, phase: 'flying', stage: 1, wokenAt: MORNING, destination: 16_040 }, samples: [], events: [] }); // she left, and no weather is known
  clock.t += 5 * MINUTE; await world.tick();
  const { skyKnown, forecast: { landsAt } } = (await world.state(hive, 1))!, inFlight = asked.length;
  assert.ok(skyKnown && Math.abs(landsAt - MORNING - 16.04 / 25 * HOUR) < 1000);
  clock.t = landsAt;
  assert.equal((await world.state(hive, 1))!.stops.length, 17); // she chooses among all of them
  assert.ok(inFlight >= 4 && inFlight < asked.length / 4, `${inFlight} cells, then ${asked.length}`);
  assert.equal(new Set(asked).size, asked.length);
});
test('a journey that changed, or that is gone, while a bee flies it: the server does not start', async () => {
  const { store, open } = await setup(), changed = (town: string, version: number) => new Map(journeys).set(town, { ...journeys.get(town)!, line: { ...journeys.get(town)!.line, version } });
  const world = await open(changed('saint-etienne', 5)), hive = (await world.create('hash', 'Miellette', 'lyon'))!;
  await assert.rejects(open(changed('lyon', 2)), /^Error: journey lyon: some bees fly on version 1, and this server has version 2\./);
  await open(changed('saint-etienne', 6)); // nobody is on her way there
  await world.firstTown(hive, 'saint-etienne');
  assert.equal((await world.state(hive, 1))!.lineVersion, 5);
  await assert.rejects(open(), /journey saint-etienne: some bees fly on version 5, and this server has version 1\./);
  const gone = changed('saint-etienne', 5); gone.delete('saint-etienne');
  await assert.rejects(open(gone), /no journey from saint-etienne/); // open, and without a way
  const bee = (await store.bee(hive))!;
  await store.save(bee.id, { flight: { ...bee.flight, phase: 'arrived', s: LOIRE.line.length, stage: 1 }, samples: [], events: [] });
  await open(); // she has arrived: she holds nothing back
});
