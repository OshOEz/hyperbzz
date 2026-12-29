import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import test, { after, mock } from 'node:test';
import type { Player, State } from '../commun/api.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, sunTimes } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM } from '../commun/weather.ts';
import { createHttp } from './http.ts';
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const PEPPER = 'a pepper for the tests, long enough', MORNING = Date.parse('2026-06-21T07:52:03.456Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'short', version: 3, length: 50_000, points: [end(0, 4.832, 45.7578), end(50_000, 5.1, 45.35)] }; // two hours of flight
const towns: Town[] = [{ id: 'lyon', name: 'Lyon', tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: 'Test', item: 'pot', open: true }];

async function setup(t = MORNING) {
  const clock = { t }, now = () => clock.t, store = await openStore(await freshDatabase());
  const source = async (cell: string) => ({ cell, start: Math.floor(clock.t / HOUR - 240) * HOUR, hours: Array.from({ length: 288 }, () => CALM) });
  const server = createHttp({ store, world: await createWorld({ store, source, now, random: Math.random, journeys: sameWay(towns, line, villagesEvery(line, 25_000)), towns }), pepper: PEPPER, now }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const { port } = server.address() as AddressInfo;
  const call = async (method: string, path: string, { body, cookie = '' }: { body?: unknown; cookie?: string } = {}) => {
    const response = await fetch(`http://127.0.0.1:${port}/api/${path}`, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, body: await response.json() as State & { secret: string; error: string; sent: number | null; refused: string | null; player: Player }, cookie: response.headers.get('set-cookie')?.split(';')[0] ?? '' };
  };
  const { cookie, body: { secret } } = await call('POST', 'hive', { body: { pseudo: 'Miellette', town: 'lyon' } });
  return { clock, store, call, cookie, secret, sister: () => call('POST', 'bees', { cookie, body: { town: 'lyon' } }), leave: (rank = 1) => call('POST', `bees/${rank}/depart`, { cookie, body: { village: 'end' } }), state: async (rank = 1) => (await call('GET', `bees/${rank}`, { cookie })).body };
}

test('no sister leaves while the first one rests on her way or flies', async () => {
  const { clock, sister, leave } = await setup();
  const asked = async () => { const { status, body: { sent, refused, player } } = await sister(); return [status, sent, refused, player.bees.map(bee => bee.phase)]; };
  assert.deepEqual(await asked(), [409, null, 'on-her-way', ['resting']]);
  await leave(); clock.t += HOUR;
  assert.deepEqual(await asked(), [409, null, 'on-her-way', ['flying']]);
});
test('a sister leaves from Lyon, keeps the hive and takes the next rank', async () => {
  const { clock, call, cookie, secret, sister, leave, state, store } = await setup();
  await leave(); clock.t += 3 * HOUR;
  const { status, body: { sent, player } } = await sister(), body = await state(2);
  assert.deepEqual([status, sent, player.bees.map(({ town, nth }) => [town, nth]), body.sister, body.pseudo, body.speed, body.tookOffAt], [201, 2, [['lyon', 1], ['lyon', 2]], 2, 'Miellette', 0, null]);
  assert.deepEqual(body.flight, { phase: 'resting', s: 0, t: clock.t, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 });
  assert.equal((await call('GET', 'secret', { cookie })).body.secret, secret);
  assert.deepEqual((await store.events(1)).map(e => e.kind), ['wake', 'arrived']); // the first one's journey is kept
  clock.t += HOUR;
  const woken = (await leave(2)).body;
  assert.deepEqual([woken.sister, woken.flight.phase, woken.flight.stage], [2, 'flying', 1]);
});
test('two touches send one sister, and there are never two of a town on their way', async () => {
  const { clock, sister, leave } = await setup();
  await leave(); clock.t += 3 * HOUR;
  const touches = await Promise.all([sister(), sister()]);
  assert.deepEqual(touches.map(({ status, body }) => [status, body.sent, body.player.bees.length]).sort(), [[201, 2, 2], [409, null, 2]]);
  await leave(2); clock.t += HOUR;
  assert.deepEqual((({ status, body }) => [status, body.refused, body.player.bees.length])(await sister()), [409, 'on-her-way', 2]);
});
test('ten bees leave in an hour for each hive: a refusal does not count, nor what the neighbours do, and nothing of the player is logged', async () => {
  const log = mock.method(console, 'error', () => {}), { call, clock, sister, store } = await setup();
  assert.equal((await call('POST', 'bees', { body: { town: 'lyon' } })).status, 401);
  for (let i = 0; i < 12; i++) assert.equal((await sister()).status, 409); // one is on her way
  const arrives = async () => { const bee = (await store.bee(1))!; await store.save(bee.id, { flight: { ...bee.flight, phase: 'arrived', s: line.length }, samples: [], events: [] }); };
  for (let i = 0; i < 10; i++) { await arrives(); assert.equal((await sister()).status, 201, `${i}`); }
  await arrives();
  assert.deepEqual((({ status, body: { error } }) => [status, error])(await sister()), [429, 'too-many-sent']);
  const { cookie: neighbour } = await call('POST', 'hive', { body: { pseudo: 'Butineuse', town: 'lyon' } }); // on the same network
  assert.equal((await call('POST', 'bees', { cookie: neighbour, body: { town: 'lyon' } })).status, 409);
  clock.t += HOUR;
  assert.equal((await sister()).status, 201);
  assert.equal(log.mock.callCount(), 0);
  log.mock.restore();
});
test('the state says when she first took off, and which line and which clock it speaks of', async () => {
  const { clock, leave, state } = await setup();
  assert.deepEqual([(await state()).lineVersion, (await state()).pace, (await state()).tookOffAt], [3, 1, null]);
  await leave();
  assert.equal((await state()).tookOffAt, MORNING); // at once, before the first step is written
  clock.t += 3 * HOUR;
  const { flight, tookOffAt } = await state();
  assert.deepEqual([flight.phase, tookOffAt], ['arrived', MORNING]);
});
test('a birth over the hive of this phone asks first', async () => {
  const { call, cookie, secret } = await setup(), again = (body: object) => call('POST', 'hive', { cookie, body: { pseudo: 'Butineuse', town: 'lyon', ...body } });
  const refused = await again({});
  assert.deepEqual([refused.status, refused.body, refused.cookie], [409, { error: 'has-hive' }, '']);
  assert.equal((await again({ replace: 'yes' })).status, 409);
  const other = await again({ replace: true });
  assert.equal(other.status, 201);
  assert.notEqual(other.body.secret, secret);
  assert.equal((await call('GET', 'player', { cookie })).body.pseudo, 'Miellette'); // the first number still opens the first hive
});
