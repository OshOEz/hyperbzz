import assert from 'node:assert/strict';
import { once } from 'node:events';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, mock } from 'node:test';
import type { State } from '../commun/api.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, sunAt } from '../commun/sun.ts';
import { CALM, type Weather } from '../commun/weather.ts';
import { createAdmin } from './admin.ts';
import { createHttp } from './http.ts';
import { DatabaseSync, VERSIONS, openStore } from './store.ts';
import { createWorld } from './world.ts';

const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-out-'));
after(() => rmSync(folder, { recursive: true }));
const PEPPER = 'a pepper for the tests, long enough', KEY = 'a key for the tests, long enough', MORNING = Date.parse('2026-06-21T07:52:03.456Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'short', version: 3, length: 50_000, points: [end(0, 5.7, 44.2), end(50_000, 5.98, 43.84)] }; // two hours of flight
const FINE: Weather = { ...CALM, temperature: 10, windSpeed: 23.9 };

/** A server, a hive and its first bee, at rest. `sky.now` is the weather of every cell. */
async function setup() {
  const clock = { t: MORNING }, now = () => clock.t, store = openStore(':memory:'), sky = { now: FINE as Weather | null }; // null: the weather service is down
  const source = async (cell: string) => { const { now } = sky; if (!now) throw new Error('HTTP 503'); return { cell, start: Math.floor(clock.t / HOUR - 240) * HOUR, hours: Array.from({ length: 288 }, () => now) }; };
  const world = createWorld({ store, source, now, random: Math.random, line, places: [] }), admin = createAdmin({ key: KEY, now, store, world, line, copies: folder, build: null });
  const server = createHttp({ store, world, pepper: PEPPER, now, admin }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const call = async (method: string, path: string, { body, cookie = '' }: { body?: unknown; cookie?: string } = {}) => {
    const response = await fetch(`${origin}/api/${path}`, { method, headers: { Origin: origin, Cookie: cookie, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, body: (response.status === 204 ? null : await response.json()) as State, cookie: response.headers.get('set-cookie')?.split(';')[0] ?? '' };
  };
  const { cookie } = await call('POST', 'hive', { body: { pseudo: 'Miellette' } }), post = (path: string) => () => call('POST', path, { cookie });
  const state = () => call('GET', 'state', { cookie });
  /** Another sky: the weather is read again after three hours, behind the first answer. */
  const under = async (weather: Weather) => { sky.now = weather; clock.t += 3 * HOUR; await state(); };
  return { clock, store, call, sky, under, out: post('out'), wake: post('wake'), sister: post('sister'), state };
}
type Game = Awaited<ReturnType<typeof setup>>;
const flying = async (game: Game) => { await game.wake(); game.clock.t += HOUR / 2; return game; };
const arrived = async (game: Game) => { await game.wake(); game.clock.t += 3 * HOUR; return game; };

test('the way out is recorded once, and refused in the rain', async () => {
  const early = await flying(await setup()), before = await early.out();
  assert.deepEqual([before.status, before.body.flight.phase, before.body.plateau], [409, 'flying', null]);
  const game = await arrived(await setup());
  await game.under({ ...FINE, precipitation: 0.1 });
  const wet = await game.out();
  assert.deepEqual([wet.status, wet.body.plateau!.outAt, wet.body.plateau!.weather.precipitation], [409, null, 0.1]);
  await game.under(FINE);
  const first = await game.out(), at = game.clock.t;
  game.clock.t += HOUR;
  const again = await game.out();
  assert.deepEqual([first.status, first.body.plateau!.outAt], [200, at]);
  assert.deepEqual([again.status, again.body.plateau!.outAt], [200, at]);
});
test('the state says who arrived last, what the sky is there, and where the sun stands', async () => {
  const game = await setup();
  assert.equal((await game.state()).body.plateau, null);
  await arrived(game);
  const { plateau, now } = (await game.state()).body;
  assert.deepEqual(plateau, { sister: 1, outAt: null, weather: FINE, elevation: sunAt(5.98, 43.84, now).elevation });
});
test('at night the way out waits; once out, the plateau stays open under any sky', async () => {
  const game = await arrived(await setup());
  game.clock.t = Date.parse('2026-06-21T22:00Z');
  assert.equal((await game.out()).status, 409);
  game.clock.t = Date.parse('2026-06-22T08:00Z');
  const { body: { plateau } } = await game.out();
  game.clock.t = Date.parse('2026-06-22T22:00Z');
  const night = await game.out();
  assert.deepEqual([night.status, night.body.plateau!.outAt], [200, plateau!.outAt]);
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
test('one bee out in June, her sister there under the December rain: she comes out with no wait', async () => {
  const game = await arrived(await setup()), { outAt } = (await game.out()).body.plateau!, wet = { ...FINE, temperature: 4, precipitation: 2 };
  await game.sister();
  game.clock.t = Date.parse('2026-12-21T09:00Z'); game.sky.now = wet;
  await arrived(game); await game.under(wet);
  const { plateau, flight } = (await game.state()).body;
  assert.deepEqual([flight.phase, plateau!.sister, plateau!.outAt, plateau!.weather.precipitation], ['arrived', 2, outAt, 2]);
  const { status, body } = await game.out();
  assert.deepEqual([status, body.plateau!.outAt], [200, outAt]);
});
test('the way out of one hive opens nothing for another: the bee of the second waits under the rain', async () => {
  const game = await arrived(await setup()), wet = { ...FINE, precipitation: 0.1 };
  assert.equal((await game.out()).status, 200);
  const { cookie } = await game.call('POST', 'hive', { body: { pseudo: 'Butineuse' } });
  await game.call('POST', 'wake', { cookie }); game.clock.t += 3 * HOUR;
  await game.under(wet);
  const { status, body } = await game.call('POST', 'out', { cookie });
  assert.deepEqual([status, body.flight.phase, body.plateau!.outAt, body.plateau!.weather.precipitation], [409, 'arrived', null, 0.1]);
});
test('a sky that nobody knows is not a fine one: she waits, the state offers nothing, and an open plateau stays open', async () => {
  const log = mock.method(console, 'error', () => {}), game = await arrived(await setup()), other = await arrived(await setup());
  const { outAt } = (await other.out()).body.plateau!;
  for (const { clock, sky } of [game, other]) { sky.now = null; clock.t = Date.parse('2026-06-27T10:00Z'); } // the forecast it kept has run out
  const refused = await game.out();
  assert.deepEqual([refused.status, refused.body.flight.phase, refused.body.plateau, (await game.state()).body.plateau], [409, 'arrived', null, null]);
  const open = await other.out();
  assert.deepEqual([open.status, open.body.plateau!.outAt], [200, outAt]);
  await game.under(FINE); // the service is back
  const { status, body } = await game.out();
  assert.deepEqual([status, body.plateau!.outAt], [200, game.clock.t]);
  log.mock.restore();
});
test('the way out asks for the cookie of a hive: neither nothing nor the session of the panel opens it', async () => {
  const log = mock.method(console, 'error', () => {}), game = await arrived(await setup()), session = await game.call('POST', 'admin/session', { body: { key: KEY } });
  assert.equal(session.status, 204);
  for (const cookie of ['', session.cookie]) assert.equal((await game.call('POST', 'out', { cookie })).status, 401);
  assert.equal((await game.state()).body.plateau!.outAt, null);
  log.mock.restore();
});
test('a database of version 2 is copied, then takes the way out, with all it held', () => {
  const file = join(folder, 'two.sqlite'), old = new DatabaseSync(file), log = mock.method(console, 'log', () => {});
  old.exec(`${VERSIONS.slice(0, 2).join(';')}; PRAGMA user_version = 2;
    INSERT INTO hive VALUES (4, 'hash', 'Miellette');
    INSERT INTO bee VALUES (7, 4, 1, 3, 'arrived', 50000, ${MORNING}, 1, ${MORNING - HOUR}, NULL, 100), (8, 4, 2, 3, 'flying', 12.5, ${MORNING}, 1, ${MORNING}, NULL, 100);
    INSERT INTO event VALUES (7, ${MORNING}, 'arrived', 50000)`);
  old.close();
  const store = openStore(file);
  assert.equal(VERSIONS.length, 3);
  assert.ok(existsSync(join(folder, 'sauvegardes/hyperbzz-avant-migration-2-vers-3.sqlite')));
  assert.deepEqual(store.arrived(4), { id: 7, sister: 1, outAt: null });
  assert.deepEqual([store.bee(4).sister, store.bee(4).flight.s, store.events(4)], [2, 12.5, [{ kind: 'arrived', t: MORNING, s: 50_000 }]]);
  store.goOut(7, MORNING + 1); store.goOut(7, MORNING + 2);
  store.close();
  const again = openStore(file);
  assert.deepEqual(again.arrived(4), { id: 7, sister: 1, outAt: MORNING + 1 });
  again.close(); log.mock.restore();
});
