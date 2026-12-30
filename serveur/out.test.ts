import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import test, { after, mock } from 'node:test';
import type { State } from '../commun/api.ts';
import type { Line } from '../commun/line.ts';
import { HOUR } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM, type Weather } from '../commun/weather.ts';
import { createAdmin } from './admin.ts';
import { createHttp } from './http.ts';
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const PEPPER = 'a pepper for the tests, long enough', KEY = 'a key for the tests, long enough', MORNING = Date.parse('2026-06-21T07:52:03.456Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'short', version: 3, length: 50_000, points: [end(0, 5.7, 44.2), end(50_000, 5.98, 43.84)] }; // two hours of flight
const towns: Town[] = [{ id: 'lyon', name: 'Lyon', tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: 'Test', item: 'pot', open: true }];
const FINE: Weather = { ...CALM, temperature: 10, windSpeed: 23.9 };

/** A server, a hive and its first bee, at rest. `sky.now` is the weather of every cell. */
async function setup() {
  const clock = { t: MORNING }, now = () => clock.t, store = await openStore(await freshDatabase()), sky = { now: FINE as Weather | null }; // null: the weather service is down
  const source = async (cell: string) => { const { now } = sky; if (!now) throw new Error('HTTP 503'); return { cell, start: Math.floor(clock.t / HOUR - 240) * HOUR, hours: Array.from({ length: 288 }, () => now) }; };
  const world = await createWorld({ store, source, now, random: Math.random, journeys: sameWay(towns, line, villagesEvery(line, 25_000)), towns }), admin = createAdmin({ key: KEY, now, store, world, journeys: new Map(), build: null });
  const server = createHttp({ store, world, pepper: PEPPER, now, admin }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const call = async (method: string, path: string, { body, cookie = '' }: { body?: unknown; cookie?: string } = {}) => {
    const response = await fetch(`${origin}/api/${path}`, { method, headers: { Origin: origin, Cookie: cookie, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, body: (response.status === 204 ? null : await response.json()) as State, cookie: response.headers.get('set-cookie')?.split(';')[0] ?? '' };
  };
  const { cookie } = await call('POST', 'hive', { body: { pseudo: 'Miellette', town: 'lyon' } });
  let rank = 1; // the bee that the player looks at: the last one she sent
  const post = (path: string, body?: unknown) => () => call('POST', `bees/${rank}/${path}`, { cookie, body }), state = () => call('GET', `bees/${rank}`, { cookie });
  const sister = async () => { assert.equal((await call('POST', 'bees', { cookie, body: { town: 'lyon' } })).status, 201); rank++; };
  /** Another sky: the weather is read again after three hours, behind the first answer. */
  const under = async (weather: Weather) => { sky.now = weather; clock.t += 3 * HOUR; await state(); };
  return { clock, store, call, sky, under, out: post('out'), leave: post('depart', { village: 'end' }), sister, state };
}
type Game = Awaited<ReturnType<typeof setup>>;
const flying = async (game: Game) => { await game.leave(); game.clock.t += HOUR / 2; return game; };
const arrived = async (game: Game) => { await game.leave(); game.clock.t += 3 * HOUR; return game; };

test('she comes out at 9 °C, at night, in the rain and in 30 km/h of wind, and that is recorded once', async () => {
  const early = await flying(await setup()), before = await early.out();
  assert.deepEqual([before.status, before.body.flight.phase, before.body.plateau], [409, 'flying', null]);
  const night = Date.parse('2026-06-21T22:00Z'), skies = { cold: { temperature: 9 }, frost: { temperature: 0 }, rain: { precipitation: 4 }, wind: { windSpeed: 30 }, all: { temperature: 9, precipitation: 4, windSpeed: 30 } };
  for (const [name, sky] of [...Object.entries(skies), ['night', {}] as const]) {
    const game = await arrived(await setup());
    await game.under({ ...FINE, ...sky });
    if (name === 'night' || name === 'all') game.clock.t = night;
    const at = game.clock.t, first = await game.out();
    assert.deepEqual([first.status, first.body.plateau!.outAt, first.body.plateau!.weather], [200, at, { ...FINE, ...sky }], name);
    game.clock.t += HOUR;
    const again = await game.out();
    assert.deepEqual([again.status, again.body.plateau!.outAt], [200, at], name);
  }
});
test('the state says who arrived last, and what the sky is there', async () => {
  const game = await setup();
  assert.equal((await game.state()).body.plateau, null);
  await arrived(game);
  const { plateau } = (await game.state()).body;
  assert.deepEqual(plateau, { sister: 1, outAt: null, weather: FINE, elevation: 90 }); // 90: never the night, for a page opened before the way out was free
});
test('the plateau is open for good once one bee of the hive came out: neither her sister on her way nor her arrival closes it', async () => {
  const game = await arrived(await setup()), { outAt } = (await game.out()).body.plateau!;
  await game.sister(); game.clock.t = Date.parse('2026-06-22T07:52Z');
  await flying(game);
  const travelling = (await game.state()).body;
  assert.deepEqual([travelling.sister, travelling.flight.phase, travelling.plateau!.sister, travelling.plateau!.outAt], [2, 'flying', 1, outAt]);
  assert.equal((await game.out()).status, 200);
  game.clock.t += 3 * HOUR;
  const there = (await game.state()).body;
  assert.deepEqual([there.flight.phase, there.plateau!.sister, there.plateau!.outAt], ['arrived', 2, outAt]);
  const again = await game.out();
  assert.deepEqual([again.status, again.body.plateau!.outAt], [200, outAt]);
});
test('one bee out in June, her sister there under the December rain: the plateau stays open', async () => {
  const game = await arrived(await setup()), { outAt } = (await game.out()).body.plateau!, wet = { ...FINE, temperature: 4, precipitation: 2 };
  await game.sister();
  game.clock.t = Date.parse('2026-12-21T09:00Z'); game.sky.now = wet;
  await arrived(game); await game.under(wet);
  const { plateau, flight } = (await game.state()).body;
  assert.deepEqual([flight.phase, plateau!.sister, plateau!.outAt, plateau!.weather.precipitation], ['arrived', 2, outAt, 2]);
  const { status, body } = await game.out();
  assert.deepEqual([status, body.plateau!.outAt], [200, outAt]);
});
test('the way out of one hive opens nothing for another', async () => {
  const game = await arrived(await setup());
  assert.equal((await game.out()).status, 200);
  const { cookie } = await game.call('POST', 'hive', { body: { pseudo: 'Butineuse', town: 'lyon' } });
  await game.call('POST', 'bees/1/depart', { cookie, body: { village: 'end' } }); game.clock.t += 3 * HOUR;
  const { body } = await game.call('GET', 'bees/1', { cookie });
  assert.deepEqual([body.flight.phase, body.plateau!.outAt], ['arrived', null]);
});
test('a sky that nobody knows holds her back no more than another', async () => {
  const log = mock.method(console, 'error', () => {}), game = await arrived(await setup());
  game.sky.now = null; game.clock.t = Date.parse('2026-06-27T10:00Z'); // the forecast it kept has run out
  const { status, body } = await game.out();
  assert.deepEqual([status, body.plateau!.outAt, body.skyKnown], [200, game.clock.t, false]);
  await game.under(FINE); // the service is back
  assert.equal((await game.state()).body.skyKnown, true);
  log.mock.restore();
});
test('the way out asks for the cookie of a hive: neither nothing nor the session of the panel opens it', async () => {
  const log = mock.method(console, 'error', () => {}), game = await arrived(await setup()), session = await game.call('POST', 'admin/session', { body: { key: KEY } });
  assert.equal(session.status, 204);
  for (const cookie of ['', session.cookie]) assert.equal((await game.call('POST', 'bees/1/out', { cookie })).status, 401);
  assert.equal((await game.state()).body.plateau!.outAt, null);
  log.mock.restore();
});
