import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import test, { after } from 'node:test';
import type { FlockMap } from '../commun/api.ts';
import { pointAt, type Line } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { BEES } from './admin.ts';
import { freshDatabase } from './database.fake.ts';
import { FRESH, createFlock } from './flock.ts';
import { createHttp } from './http.ts';
import { openStore } from './store.ts';
import { recorded } from './weather.ts';
import { createWorld } from './world.ts';

const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const towns: Town[] = [{ id: 'lyon', name: 'Lyon', tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: 'Test', item: 'pot', open: true }], born = { town: 'lyon', outfit: [] };
const MORNING = Date.parse('2026-06-21T07:52Z'), newborn = { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 } as const;

async function setup() {
  const clock = { t: MORNING }, now = () => clock.t, read = { times: 0, fails: false };
  const database = await freshDatabase(), whole = await openStore(database), store = { ...whole, flock: (...only: Parameters<typeof whole.flock>) => { read.times++; if (read.fails) throw new Error('down'); return whole.flock(...only); } };
  const journeys = sameWay(towns, line, villagesEvery(line, 20_000)), world = await createWorld({ store, source: recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), now), now, random: Math.random, journeys, towns });
  const server = createHttp({ store, world, pepper: 'a pepper for the tests, long enough', now, flock: createFlock({ now, store, world, journeys, clock: now }) }).listen(0, '127.0.0.1'); // no panel: the last visit does not hang on it
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const ask = (cookie = '') => fetch(`${origin}/api/map`, { headers: { Cookie: cookie } });
  const map = async (cookie: string): Promise<FlockMap> => (await ask(cookie)).json() as Promise<FlockMap>;
  const join_ = async (pseudo: string) => (await fetch(`${origin}/api/hive`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pseudo, town: 'lyon' }) })).headers.get('set-cookie')!.split(';')[0];
  return { clock, store, world, read, ask, map, join: join_ };
}

test('the bees on their way, without one that never left nor one that arrived; the counts have them all', async () => {
  const { store, world, clock, map, join, ask } = await setup(), cookie = await join('Miellette');
  assert.equal((await ask()).status, 401); // no hive, no map
  assert.equal((await ask('hive=forged')).status, 401);
  const doyenne = await store.addHive('b', 'Doyenne', born, 1, { ...newborn, phase: 'arrived', s: line.length, t: MORNING - DAY, stage: 9, wokenAt: MORNING - 2 * DAY });
  await store.addTally((await store.bee(doyenne))!.id, 1, { hours: 12, night: 0, rain: 0, tailwind: 0 }, null);
  await store.addHive('c', '<b>Zoé</b>', born, 1, { ...newborn, s: 60_000, stage: 3, t: MORNING - DAY, wokenAt: MORNING - 2 * DAY });
  await store.addHive('d', 'Casanière', born, 1, newborn);
  await world.depart(1, 1, 'v1');
  clock.t += 30 * MINUTE; await world.tick(); clock.t += MINUTE / 2;
  const { now, km, hours, flying, arrived, bees } = await map(cookie), { s } = (await store.bee(1))!.flight;
  assert.deepEqual([now, flying, arrived, hours], [clock.t, 1, 1, 13]); // twelve hours and a half
  assert.equal(km, Math.round((line.length + 60_000 + s) / 1000));
  assert.deepEqual(bees.map(({ pseudo, phase, here, mine }) => [pseudo, phase, here, mine]), [['Miellette', 'flying', true, true], ['<b>Zoé</b>', 'resting', false, false]]);
  const at = pointAt(line, 60_000);
  assert.deepEqual(bees[1].at, [at.lon, at.lat].map(v => Math.round(v * 1000) / 1000));
  assert.ok(bees[0].at[1] <= pointAt(line, s).lat + 0.0005); // at least where the database has her
});
test('nothing else of a player leaves: no number of a hive nor of a bee', async () => {
  const { store, map, join } = await setup(), cookie = await join('Miellette');
  await store.addHive('the-hash-of-a-secret', 'Zoé', born, 1, { ...newborn, s: 60_000, stage: 3 });
  const told = await map(cookie);
  assert.deepEqual(Object.keys(told).sort(), ['arrived', 'bees', 'flying', 'hours', 'km', 'now']);
  assert.deepEqual(Object.keys(told.bees[0]).sort(), ['at', 'here', 'mine', 'phase', 'pseudo', 'town']);
  assert.doesNotMatch(JSON.stringify(told), /secret|hash|sister|"id"|"hive"/);
});
test('one read serves everybody for half a minute, and each one still knows her own', async () => {
  const { store, clock, read, map, ask, join } = await setup(), cookies = [await join('Miellette'), await join('Butineuse')];
  for (const hive of [1, 2]) await store.save(hive, { flight: { ...newborn, s: 20_000 * hive, stage: 1 }, samples: [], events: [] });
  read.times = 0;
  const seen = await Promise.all([...cookies, ...cookies].map(map));
  assert.equal(read.times, 1);
  assert.deepEqual(seen.slice(0, 2).map(({ bees }) => bees.map(({ pseudo, mine }) => [pseudo, mine])), [[['Miellette', true], ['Butineuse', false]], [['Butineuse', true], ['Miellette', false]]]);
  clock.t += FRESH - 1; await map(cookies[0]); assert.equal(read.times, 1);
  clock.t += 1; await map(cookies[0]); assert.equal(read.times, 2);
  clock.t += FRESH; read.fails = true; assert.equal((await ask(cookies[0])).status, 500);
  read.fails = false; assert.equal((await map(cookies[0])).bees.length, 2); // a failure is not kept
});
test('a player is there five minutes after each request, and the panel has no part in it', async () => {
  const { store, clock, map, join } = await setup(), cookie = await join('Miellette'), other = await join('Butineuse');
  for (const hive of [1, 2]) await store.save(hive, { flight: { ...newborn, s: 20_000, stage: 1 }, samples: [], events: [] });
  await map(other);
  const here = async () => (await map(cookie)).bees.find(({ mine }) => !mine)!.here;
  assert.equal(await here(), true);
  clock.t += 4 * MINUTE; assert.equal(await here(), true);
  clock.t += MINUTE; assert.equal(await here(), false);
});
test('two thousand bees at most, the counts are of all, and my own is never the one left out', async () => {
  const { store, map, join } = await setup(), cookie = await join('Miellette');
  await store.save(1, { flight: { ...newborn, s: 1000, t: 1, stage: 1, wokenAt: 1 }, samples: [], events: [] });
  const whole = store.flock;
  store.flock = async () => { const [mine] = await whole(); return [...Array.from({ length: BEES + 5 }, (_, i) => ({ ...mine, hive: i + 2, flight: { ...mine.flight, phase: 'flying' as const, wokenAt: MORNING - HOUR, t: MORNING, destination: 2000 } })), mine]; };
  const { bees, flying } = await map(cookie);
  assert.deepEqual([bees.length, flying, bees[0].mine, bees.filter(({ mine }) => mine).length], [BEES, BEES + 5, true, 1]);
});
