import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { request as open } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, mock } from 'node:test';
import type { Line } from '../commun/line.ts';
import { HOUR, MINUTE } from '../commun/sun.ts';
import { createHttp, networkOf } from './http.ts';
import { secretHash } from './secret.ts';
import { openStore } from './store.ts';
import { recorded } from './weather.ts';
import { createWorld } from './world.ts';

const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-http-'));
after(() => rmSync(folder, { recursive: true }));

const PEPPER = 'a pepper for the tests, long enough', JSON_TYPE = { 'Content-Type': 'application/json' };
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };

async function setup(file = ':memory:') {
  const clock = { t: Date.parse('2026-06-21T07:52Z') }, now = () => clock.t;
  const store = openStore(file), world = createWorld({ store, source: recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), now), now, random: Math.random, line });
  const server = createHttp({ store, world, pepper: PEPPER, now }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const { port } = server.address() as AddressInfo;
  const call = async (route: string, body?: unknown, headers: Record<string, string> = {}) => {
    const [method, path] = route.split(' ');
    const response = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: { ...(body !== undefined && JSON_TYPE), ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
    const text = await response.text(), set = response.headers.get('set-cookie');
    return { status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null, set, cookie: { Cookie: set?.split(';')[0] ?? '' } };
  };
  return { clock, store, world, server, port, call };
}
const wrong = (n: number) => ({ secret: String(n).padStart(16, '0') });

test('a hive is created, and its cookie opens it', async () => {
  const { call } = await setup(), made = await call('POST /api/hive', { pseudo: '  Miellette ' });
  assert.equal(made.status, 201);
  assert.match(made.body.secret, /^\d{16}$/);
  assert.match(made.set!, /^hive=[^;]+; Path=\/api; Max-Age=31536000; HttpOnly; Secure; SameSite=Strict$/);
  assert.equal(made.headers.get('cache-control'), 'no-store');
  const state = await call('GET /api/state', undefined, { Cookie: `other=1; ${made.cookie.Cookie}; last=2` });
  assert.deepEqual([state.status, state.body.pseudo, state.body.flight.phase], [200, 'Miellette', 'resting']);
  assert.deepEqual((await call('GET /api/secret', undefined, made.cookie)).body, { secret: made.body.secret });
});
test('without a cookie this server signed, nothing opens', async () => {
  const { call } = await setup(), { body: { secret } } = await call('POST /api/hive', { pseudo: 'Miellette' });
  for (const Cookie of ['', 'hive=', `hive=${secret}`, `hive=${secret}.${secretHash(secret, PEPPER)}`]) {
    for (const route of ['GET /api/state', 'GET /api/secret', 'POST /api/wake']) assert.equal((await call(route, undefined, { Cookie })).status, 401, `${route} ${Cookie}`);
  }
});
test('two touches on the wake-up: one take-off; at night, 409 and the state', async () => {
  const { call, clock } = await setup(), { cookie } = await call('POST /api/hive', { pseudo: 'Miellette' });
  const touches = await Promise.all([call('POST /api/wake', undefined, cookie), call('POST /api/wake', undefined, cookie)]);
  assert.deepEqual(touches.map(({ status, body }) => [status, body.flight.wokenAt]), Array(2).fill([200, clock.t]));
  clock.t += 10 * MINUTE;
  assert.ok((await call('GET /api/state', undefined, cookie)).body.flight.s > 500);
  clock.t = Date.parse('2026-06-22T01:00Z');
  const night = await call('POST /api/wake', undefined, cookie);
  assert.deepEqual([night.status, night.body.flight.phase, night.body.flight.landing], [409, 'resting', 'sunset']);
});
test('the number opens the hive again, however it is typed', async () => {
  const { call } = await setup(), { body: { secret } } = await call('POST /api/hive', { pseudo: 'Miellette' });
  const again = await call('POST /api/session', { secret: ` ${secret.replace(/(\d{4})(?=\d)/g, '$1 ')}\n` });
  assert.deepEqual([again.status, again.body], [204, null]);
  assert.equal((await call('GET /api/state', undefined, again.cookie)).body.pseudo, 'Miellette');
  const no = await call('POST /api/session', wrong(1));
  assert.deepEqual([no.status, no.set], [401, null]);
});
test('the eleventh guess is refused, for an hour, at that address', async () => {
  const { call, clock, port } = await setup(), { body: { secret } } = await call('POST /api/hive', { pseudo: 'Miellette' });
  for (const secret of ['12', '', null, 1234567890123456, '12345678901234567']) assert.equal((await call('POST /api/session', { secret })).status, 400); // not a guess: not counted
  const guess = async (nth: number) => { for (let i = 1; i < nth; i++) { assert.equal((await call('POST /api/session', wrong(i))).status, 401); clock.t += MINUTE; } return call('POST /api/session', { secret }); };
  assert.equal((await guess(11)).status, 429); // even with the right number
  const elsewhere = open({ port, host: '127.0.0.1', localAddress: '127.0.0.2', method: 'POST', path: '/api/session', headers: JSON_TYPE }).end(JSON.stringify({ secret }));
  const [response] = await once(elsewhere, 'response');
  response.resume();
  assert.equal(response.statusCode, 204);
  clock.t += 50 * MINUTE; // an hour after the first one
  assert.deepEqual([(await call('POST /api/session', wrong(1))).status, (await call('POST /api/session', wrong(2))).status], [401, 429]);
});
test('the eleventh hive of the hour is refused, a refused pseudo does not count', async () => {
  const { call, clock } = await setup(), create = async () => (await call('POST /api/hive', { pseudo: 'Miellette' })).status;
  assert.equal((await call('POST /api/hive', { pseudo: '' })).status, 400);
  for (let i = 0; i < 10; i++) assert.equal(await create(), 201);
  assert.equal(await create(), 429);
  assert.equal((await call('POST /api/session', wrong(1))).status, 401); // counted apart
  clock.t += HOUR;
  assert.equal(await create(), 201);
});
test('an address is counted with its neighbours in IPv6, alone in IPv4', () => {
  assert.equal(networkOf('203.0.113.7'), '203.0.113.7');
  assert.equal(networkOf('::ffff:203.0.113.7'), '203.0.113.7');
  assert.equal(networkOf('2001:db8:1:2:3:4:5:6'), '2001:db8:1:2');
  assert.equal(networkOf('2001:db8:1:2::9'), '2001:db8:1:2');
  assert.equal(networkOf('2001:db8::9'), '2001:db8:0:0');
  assert.equal(networkOf('2001::3:4:5:6:7:8'), '2001:0:3:4');
  assert.equal(networkOf('::1'), '0:0:0:0');
});
test('only small JSON gets in', async () => {
  const { call } = await setup(), status = async (body: string, type = 'application/json') => (await call('POST /api/hive', body, { 'Content-Type': type })).status;
  assert.equal(await status('{"pseudo":"Miellette"}', 'text/plain'), 415);
  assert.equal(await status('{"pseudo":"Miellette"}', 'application/json; charset=utf-8'), 201);
  for (const body of ['', '{"pseudo":', 'null', '[]', '"Miellette"', '{"pseudo":7}']) assert.equal(await status(body), 400, body);
  const padded = (size: number) => '{"pseudo":"Miellette"}'.padEnd(size);
  assert.deepEqual([await status(padded(4096)), await status(padded(4097)), await status(padded(3_000_000))], [201, 413, 413]);
});
test('a pseudo: 1 to 24 characters, none that hides or reorders', async () => {
  const { call } = await setup(), pseudo = async (pseudo: string) => (await call('POST /api/hive', { pseudo })).status;
  for (const bad of ['', '   ', 'a'.repeat(25), 'a\nb', 'a\0b', 'a\u007fb', 'a\u202eb', 'a\u2028b', 'a\ud800', '\u200b', '\u2060\u200b', '\u3164', '\u2800', '\u200d\ufe0f']) assert.equal(await pseudo(bad), 400, JSON.stringify(bad));
  for (const good of ['é', 'Zoé-Anaïs', 'e\u0301', '👩\u200d🚀', '❤\ufe0f', '🐝'.repeat(24), '<b>Zoé</b>']) assert.equal(await pseudo(good), 201, good);
});
test('what does not exist is a 404', async () => {
  const { call } = await setup();
  for (const route of ['GET /', 'GET /api/hive', 'POST /api/state', 'GET /api/constructor', 'GET //']) assert.equal((await call(route)).status, 404, route);
});
test('the secret is not in the database file, nor in a log, nor in an error', async () => {
  const log = mock.method(console, 'error', () => {}), db = join(folder, 'secret.sqlite'), pseudo = 'Miellette', { call, store, world } = await setup(db);
  const { body: { secret }, cookie } = await call('POST /api/hive', { pseudo });
  await call('POST /api/session', { secret }); await call('GET /api/secret', undefined, cookie); await call('POST /api/wake', undefined, cookie);
  await call(`GET /api/${secret}`); await call('POST /api/session', `{"secret":"${secret}"`);
  world.state = async () => { throw new Error('broken'); };
  const failed = await call('GET /api/state', undefined, cookie);
  assert.deepEqual([failed.status, failed.body], [500, { error: 'server' }]);
  store.close(); // empties the WAL into the file
  assert.ok(readFileSync(db).includes(pseudo)); assert.ok(!readFileSync(db).includes(secret));
  assert.equal(log.mock.callCount(), 1);
  const written = JSON.stringify(log.mock.calls[0].arguments);
  assert.match(written, /GET \/api\/state.*broken/);
  for (const hidden of [secret, pseudo, '127.0.0.1']) assert.ok(!written.includes(hidden));
  log.mock.restore();
});
test('a failure is logged even when the player has left, his leaving is not', async () => {
  const log = mock.method(console, 'error', () => {}), { call, server, world, port } = await setup(), { cookie } = await call('POST /api/hive', { pseudo: 'Miellette' });
  let left = () => {};
  const gone = new Promise<void>(resolve => { left = resolve; });
  world.state = async () => { asked.destroy(); await gone; throw new Error('disk full'); };
  server.once('request', request => request.socket.once('close', left));
  const asked = open({ port, path: '/api/state', headers: cookie }).on('error', () => {}).end();
  await gone; await new Promise(setImmediate);
  assert.equal(log.mock.callCount(), 1);
  assert.match(String(log.mock.calls[0].arguments), /GET \/api\/state.*disk full/);

  const closed = new Promise<void>(resolve => server.once('request', request => { request.once('data', () => half.destroy()); request.once('close', resolve); }));
  const half = open({ port, method: 'POST', path: '/api/hive', headers: { ...JSON_TYPE, 'Content-Length': 100 } }).on('error', () => {});
  half.write('{"pseudo":');
  await closed; await new Promise(setImmediate);
  assert.equal(log.mock.callCount(), 1);
  log.mock.restore();
});

test('the server refuses to start without a pepper, or with the settings of a trial in production', () => {
  const start = (env: Record<string, string>) => {
    const { status, stderr } = spawnSync(process.execPath, [join(import.meta.dirname, 'main.ts')], { env: { HYPERBZZ_DB: ':memory:', HYPERBZZ_PORT: '0', ...env }, encoding: 'utf8', timeout: 5000 });
    assert.equal(status, 1, stderr);
    return stderr;
  };
  const HYPERBZZ_PEPPER = PEPPER, NODE_ENV = 'production', HYPERBZZ_SCENARIO = 'vent-de-face';
  assert.match(start({}), /HYPERBZZ_PEPPER/);
  assert.match(start({ HYPERBZZ_PEPPER: 'short' }), /HYPERBZZ_PEPPER/);
  assert.match(start({ HYPERBZZ_PEPPER, NODE_ENV, HYPERBZZ_SCENARIO }), /HYPERBZZ_SCENARIO.*production/);
  assert.match(start({ HYPERBZZ_PEPPER, NODE_ENV, HYPERBZZ_SPEED: '600' }), /HYPERBZZ_SPEED.*production/);
  assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_SPEED: '600' }), /HYPERBZZ_SPEED.*HYPERBZZ_SCENARIO/); // a fast clock would call Open-Meteo 600 times too often
  for (const HYPERBZZ_SPEED of ['fast', '0', '-1']) assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_SCENARIO, HYPERBZZ_SPEED }), /HYPERBZZ_SPEED/);
});
