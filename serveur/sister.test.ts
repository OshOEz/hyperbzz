import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import test, { after, mock } from 'node:test';
import type { State } from '../commun/api.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, sunTimes } from '../commun/sun.ts';
import { CALM } from '../commun/weather.ts';
import { createHttp } from './http.ts';
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const PEPPER = 'a pepper for the tests, long enough', MORNING = Date.parse('2026-06-21T07:52:03.456Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'short', version: 3, length: 50_000, points: [end(0, 4.832, 45.7578), end(50_000, 5.1, 45.35)] }; // two hours of flight

async function setup(t = MORNING) {
  const clock = { t }, now = () => clock.t, store = await openStore(await freshDatabase());
  const source = async (cell: string) => ({ cell, start: Math.floor(clock.t / HOUR - 240) * HOUR, hours: Array.from({ length: 288 }, () => CALM) });
  const server = createHttp({ store, world: await createWorld({ store, source, now, random: Math.random, line, places: [] }), pepper: PEPPER, now }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const { port } = server.address() as AddressInfo;
  const call = async (method: string, path: string, { body, cookie = '' }: { body?: unknown; cookie?: string } = {}) => {
    const response = await fetch(`http://127.0.0.1:${port}/api/${path}`, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, body: await response.json() as State & { secret: string; error: string }, cookie: response.headers.get('set-cookie')?.split(';')[0] ?? '' };
  };
  const { cookie, body: { secret } } = await call('POST', 'hive', { body: { pseudo: 'Miellette' } });
  return { clock, store, call, cookie, secret, sister: () => call('POST', 'sister', { cookie }), wake: () => call('POST', 'wake', { cookie }) };
}

test('no sister leaves while the first one rests on her way or flies', async () => {
  const { clock, sister, wake } = await setup();
  const born = await sister();
  assert.deepEqual([born.status, born.body.sister, born.body.flight.phase], [409, 1, 'resting']);
  await wake(); clock.t += HOUR;
  const flying = await sister();
  assert.deepEqual([flying.status, flying.body.sister, flying.body.flight.phase], [409, 1, 'flying']);
});
test('a sister leaves from Lyon, keeps the hive and takes the next rank', async () => {
  const { clock, call, cookie, secret, sister, wake, store } = await setup();
  await wake(); clock.t += 3 * HOUR;
  const { status, body } = await sister();
  assert.deepEqual([status, body.sister, body.pseudo, body.speed, body.lostKm, body.tookOffAt], [200, 2, 'Miellette', 0, 0, null]);
  assert.deepEqual(body.flight, { phase: 'resting', s: 0, t: clock.t, stage: 0, wokenAt: null, landing: null, destination: null, free: false, energy: 100 });
  assert.equal((await call('GET', 'secret', { cookie })).body.secret, secret);
  assert.deepEqual((await store.events(1)).map(e => e.kind), ['wake', 'arrived']); // the first one's journey is kept
  clock.t += HOUR;
  const woken = (await wake()).body;
  assert.deepEqual([woken.sister, woken.flight.phase, woken.flight.stage], [2, 'flying', 1]);
});
test('two touches send one sister, and there are never two on their way', async () => {
  const { clock, sister, wake } = await setup();
  await wake(); clock.t += 3 * HOUR;
  const touches = await Promise.all([sister(), sister()]);
  assert.deepEqual(touches.map(({ status, body }) => [status, body.sister]).sort(), [[200, 2], [409, 2]]);
  await wake(); clock.t += HOUR;
  assert.deepEqual([(await sister()).status, (await sister()).body.sister], [409, 2]);
});
test('a sister asks for a cookie, is counted like the hives, and nothing of the player is logged', async () => {
  const log = mock.method(console, 'error', () => {}), { call, clock, sister } = await setup();
  assert.equal((await call('POST', 'sister')).status, 401);
  for (let i = 0; i < 10; i++) assert.equal((await sister()).status, 409);
  assert.equal((await sister()).status, 429);
  clock.t += HOUR;
  assert.equal((await sister()).status, 409);
  assert.equal(log.mock.callCount(), 0);
  log.mock.restore();
});
test('the state says when she first took off, and which line and which clock it speaks of', async () => {
  const { clock, call, cookie, wake } = await setup(), state = async () => (await call('GET', 'state', { cookie })).body;
  assert.deepEqual([(await state()).lineVersion, (await state()).pace, (await state()).tookOffAt], [3, 1, null]);
  await wake();
  assert.equal((await state()).tookOffAt, MORNING); // at once, before the first step is written
  clock.t += 3 * HOUR;
  const { flight, tookOffAt } = await state();
  assert.deepEqual([flight.phase, tookOffAt], ['arrived', MORNING]);
});
test('a birth over the hive of this phone asks first', async () => {
  const { call, cookie, secret } = await setup(), again = (body: object) => call('POST', 'hive', { cookie, body: { pseudo: 'Butineuse', ...body } });
  const refused = await again({});
  assert.deepEqual([refused.status, refused.body, refused.cookie], [409, { error: 'has-hive' }, '']);
  assert.equal((await again({ replace: 'yes' })).status, 409);
  const other = await again({ replace: true });
  assert.equal(other.status, 201);
  assert.notEqual(other.body.secret, secret);
  assert.equal((await call('GET', 'state', { cookie })).body.pseudo, 'Miellette'); // the first number still opens the first hive
});
test('she waits since sunrise, or since her birth when it came later; the next stage has nothing left of it', async () => {
  const riseOn = (day: string) => sunTimes(4.832, 45.7578, Date.parse(`${day}T12:00Z`)).sunrise, near = (a: number, b: number) => assert.ok(Math.abs(a - b) <= 1, `${a}, expected ${b}`);
  const night = await setup(Date.parse('2026-06-20T21:00Z')), read = async ({ call, cookie }: typeof night) => (await call('GET', 'state', { cookie })).body;
  assert.equal((await read(night)).lostKm, 0);
  night.clock.t = Date.parse('2026-06-21T09:00Z'); // 11 in the morning
  const morning = await read(night);
  assert.equal(morning.waitsSince, riseOn('2026-06-21'));
  near(morning.lostKm, (night.clock.t - morning.waitsSince) / HOUR * 25);

  const day = await setup(); day.clock.t += 2 * HOUR;
  assert.deepEqual([(await read(day)).waitsSince, (await read(day)).lostKm], [MORNING, 50]);
  day.clock.t = Date.parse('2026-06-22T07:00Z'); // nobody woke her: a new day, a new wait
  assert.equal((await read(day)).waitsSince, riseOn('2026-06-22'));

  day.clock.t = Date.parse('2026-06-22T18:30Z'); await day.wake(); // an hour before sunset: she lands on her way
  day.clock.t = Date.parse('2026-06-23T07:00Z');
  const second = await read(day);
  assert.deepEqual([second.flight.phase, second.flight.stage], ['resting', 1]);
  assert.equal(second.waitsSince, second.sunrise);

  await day.wake(); day.clock.t = Date.parse('2026-06-23T20:00Z'); // she has arrived; her sister is sent in the evening
  assert.equal((await day.sister()).status, 200);
  day.clock.t = Date.parse('2026-06-24T09:00Z');
  const sister = await read(day);
  assert.deepEqual([sister.sister, sister.waitsSince], [2, riseOn('2026-06-24')]);
  near(sister.lostKm, (day.clock.t - sister.waitsSince) / HOUR * 25);
});
