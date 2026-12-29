import assert from 'node:assert/strict';
import { execFile, spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { request as open } from 'node:http';
import { createServer } from 'node:net';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, mock } from 'node:test';
import type { Accessory } from '../commun/api.ts';
import type { Flight } from '../commun/flight.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { openServer, type Database } from './database.ts';
import { createHttp, frontOf, networkOf } from './http.ts';
import { secretHash } from './secret.ts';
import { freshDatabase, wire } from './database.fake.ts';
import { openStore } from './store.ts';
import { recorded } from './weather.ts';
import { createWorld } from './world.ts';

const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-http-'));
// Linux answers on all of 127.0.0.0/8, macOS on 127.0.0.1 alone: without a second loopback address, nothing can call "from elsewhere".
const SECOND_LOOPBACK = await new Promise<boolean>(resolve => { const probe = createServer().once('error', () => resolve(false)).listen(0, '127.0.0.2', () => probe.close(() => resolve(true))); });
const NEEDS_LOOPBACK = { skip: !SECOND_LOOPBACK && 'this machine has no 127.0.0.2 (macOS): sudo ifconfig lo0 alias 127.0.0.2 up, and .3, .4' };

after(() => rmSync(folder, { recursive: true }));

const PEPPER = 'a pepper for the tests, long enough', JSON_TYPE = { 'Content-Type': 'application/json' };
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const town = (id: string, item: string, open = true): Town => ({ id, name: id.toUpperCase(), tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: `Bee ${id}`, item, open });
const towns = [town('lyon', 'pot'), town('b', 'pet-b'), town('shut', 'pet-shut', false)], accessories = ['hat', 'pot', 'pet-b'].map((id): Accessory => ({ id, family: 'test', anchor: id, model: `${id}.glb` }));

async function setup(options: { front?: string; commit?: string } = {}) {
  const clock = { t: Date.parse('2026-06-21T07:52Z') }, now = () => clock.t;
  const db = await freshDatabase(), store = await openStore(db), world = await createWorld({ store, source: recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), now), now, random: Math.random, journeys: sameWay(towns, line, villagesEvery(line, 20_000)), towns, accessories });
  const server = createHttp({ store, world, pepper: PEPPER, now, ...options }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const { port } = server.address() as AddressInfo;
  const call = async (route: string, body?: unknown, headers: Record<string, string> = {}) => {
    const [method, path] = route.split(' ');
    const response = await fetch(`http://127.0.0.1:${port}${path}`, { method, headers: { ...(body !== undefined && JSON_TYPE), ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
    const text = await response.text(), set = response.headers.get('set-cookie');
    return { status: response.status, headers: response.headers, body: text ? JSON.parse(text) : null, set, cookie: { Cookie: set?.split(';')[0] ?? '' } };
  };
  return { clock, db, store, world, server, port, call };
}
const MALFORMED = ['jeu.example', '127.0.0.1, 127.0.0.2', '127.0.0.1,', ',127.0.0.1', '192.0.2.7,,192.0.2.8', '192.0.2.0/24,jeu.example', '192.0.2.0/24,0.0.0.0/0', '192.0.2.0/', '/24', '192.0.2.0/33', '192.0.2.0/-1', '192.0.2.0/2x', '192.0.2.0/024', '192.0.2.0/24/24', '192.0.2/24', '192.0.2.0/255.255.255.0', ' 192.0.2.0/24', '2001:db8::/129', '0.0.0.0/0', '::/0'];
const HOLDS_IPV4 = ['::ffff:192.0.2.0/24', '::/1', '::/8', '::ffff:0:0/96', '::ffff:192.0.2.0/120', '::ffff:c000:200/120', '192.0.2.0/24,::ffff:0:0/96'];
/** Each address of one bee, with a body that it takes. */
const BEE_ROUTES: [string, unknown?][] = [['GET /api/bees/RANK'], ['POST /api/bees/RANK/depart', { village: 'v1' }], ['POST /api/bees/RANK/presence', { gestureAgo: 0 }], ['POST /api/bees/RANK/out'], ['POST /api/bees/RANK/talk'],
  ['GET /api/bees/RANK/log'], ['GET /api/bees/RANK/stages/1'], ['POST /api/bees/RANK/finds/7'], ['PUT /api/bees/RANK/outfit', { items: [] }]];
/** All that the database holds. */
async function everything(db: Database): Promise<string> {
  const tables = await db.query<{ name: string }>('SELECT table_name AS name FROM information_schema.tables WHERE table_schema = current_schema()');
  return JSON.stringify(await Promise.all(tables.map(({ name }) => db.query(`SELECT * FROM ${name}`))));
}
const wrong = (n: number) => ({ secret: String(n).padStart(16, '0') });

test('a hive is created, and its cookie opens it', async () => {
  const { call } = await setup(), made = await call('POST /api/hive', { pseudo: '  Miellette ', town: 'lyon' });
  assert.equal(made.status, 201);
  assert.match(made.body.secret, /^\d{16}$/);
  assert.match(made.set!, /^hive=[^;]+; Path=\/api; Max-Age=31536000; HttpOnly; Secure; SameSite=Strict$/);
  assert.equal(made.headers.get('cache-control'), 'no-store');
  const state = await call('GET /api/state', undefined, { Cookie: `other=1; ${made.cookie.Cookie}; last=2` });
  assert.deepEqual([state.status, state.body.pseudo, state.body.flight.phase], [200, 'Miellette', 'resting']);
  assert.deepEqual((await call('GET /api/secret', undefined, made.cookie)).body, { secret: made.body.secret });
});
test('the first read of a page writes the cookie for a year again, and no other one does', async () => {
  const { call } = await setup(), { set, cookie } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' }), opening = await call('GET /api/player?opening', undefined, cookie);
  assert.deepEqual([opening.status, opening.body.pseudo, opening.set], [200, 'Miellette', set]);
  for (const route of ['GET /api/player', 'GET /api/bees/1', 'GET /api/secret']) assert.equal((await call(route, undefined, cookie)).set, null, route);
  const nobody = await call('GET /api/player?opening');
  assert.deepEqual([nobody.status, nobody.set], [401, null]);
});
test('without a cookie this server signed, nothing opens', async () => {
  const { call } = await setup(), { body: { secret } } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' });
  for (const Cookie of ['', 'hive=', `hive=${secret}`, `hive=${secret}.${secretHash(secret, PEPPER)}`]) {
    for (const route of ['GET /api/state', 'GET /api/secret', 'POST /api/bees/1/depart']) assert.equal((await call(route, undefined, { Cookie })).status, 401, `${route} ${Cookie}`);
  }
});
test('two touches on the departure: one flight, two 200; too far, 409 and the state; an unknown village, 400', async () => {
  const { call, clock } = await setup(), { cookie } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' }), leave = (body: unknown) => call('POST /api/bees/1/depart', body, cookie);
  assert.equal((await call('POST /api/wake', undefined, cookie)).status, 404); // nobody wakes her any more
  const far = await leave({ village: 'v6' });
  assert.deepEqual([far.status, far.body.flight.phase, far.body.halt.id], [409, 'resting', 'v0']);
  for (const body of [{ village: 'nowhere' }, { village: '__proto__' }, { village: ['v1'] }, {}, null]) { const { status, body: said } = await leave(body); assert.deepEqual([status, said], [400, { error: 'bad-village' }]); }
  const touches = await Promise.all([leave({ village: 'v2' }), leave({ village: 'v2' })]);
  assert.deepEqual(touches.map(({ status, body }) => [status, body.flight.wokenAt, body.flight.stage, body.halt.id]), Array(2).fill([200, clock.t, 1, 'v2']));
  clock.t += 10 * MINUTE;
  assert.ok((await call('GET /api/state', undefined, cookie)).body.flight.s > 500);
  assert.deepEqual([(await leave({ village: 'v2' })).status, (await leave({ village: 'v3' })).status], [200, 409]);
});
/** A hive born in Lyon. */
const bornWith = (call: Awaited<ReturnType<typeof setup>>['call']) => async (pseudo: string) => { const { body, cookie } = await call('POST /api/hive', { pseudo, town: 'lyon' }); return { secret: body.secret as string, cookie }; };

test('each route of the player and of her bees: what it answers, and 401 without a cookie', async () => {
  const { call, store, clock } = await setup(), { cookie } = await bornWith(call)('Miellette'), first = (await store.bee(1))!;
  const put = (flight: Partial<Flight>) => store.save(first.id, { flight: { ...first.flight, ...flight }, samples: [], events: [] });
  /** Asks without the cookie, then with it. */
  const ask = async (route: string, body?: unknown) => {
    const { status, body: refused } = await call(route, body);
    assert.deepEqual([status, refused], [401, { error: 'no-hive' }], route);
    const answer = await call(route, body, cookie);
    return [answer.status, answer.body] as const;
  };
  const refused = async (route: string, body: unknown, status: number, error: string) => assert.deepEqual(await ask(route, body), [status, { error }], `${route} ${JSON.stringify(body)}`);
  const told = async (route: string, body?: unknown) => { const [status, { player, ...rest }] = await ask(route, body); return [status, rest, player.bees.map((bee: { town: string }) => bee.town)]; };

  assert.deepEqual((({ body: { pseudo, level, canMove, bees } }) => [pseudo, level, canMove, bees.length])({ body: (await ask('GET /api/player'))[1] }), ['Miellette', 1, true, 1]);
  for (const body of [{ town: 'shut' }, { town: ['b'] }, {}]) assert.deepEqual(await told('PUT /api/first-town', body), [409, { refused: 'bad-town' }, ['lyon']]);
  assert.deepEqual(await told('PUT /api/first-town', { town: 'b' }), [200, { refused: null }, ['b']]);
  for (const [town, why] of [['shut', 'bad-town'], ['lyon', 'no-card'], ['b', 'on-her-way']]) assert.deepEqual(await told('POST /api/bees', { town }), [409, { sent: null, refused: why }, ['b']]);

  const [status, state] = await ask('GET /api/bees/1');
  assert.deepEqual([status, state.sister, state.town, state.lineVersion], [200, 1, 'b', 1]);
  for (const [route, body] of BEE_ROUTES) await refused(route.replace('RANK', '2'), body, 404, 'no-bee');
  await refused('POST /api/bees/1/depart', { village: 'nowhere' }, 400, 'bad-village');
  assert.equal((await ask('POST /api/bees/1/depart', { village: 'v9' }))[0], 409);
  await refused('POST /api/bees/1/presence', { gestureAgo: -1 }, 400, 'bad-presence');
  assert.deepEqual(await ask('POST /api/bees/1/presence', { gestureAgo: 0 }), [200, { glimmer: null }]);
  assert.deepEqual((({ 0: status, 1: { plateau } }) => [status, plateau])(await ask('POST /api/bees/1/out')), [409, null]);
  await refused('POST /api/bees/1/talk', undefined, 409, 'nobody');
  assert.deepEqual(await ask('GET /api/bees/1/log'), [200, []]);
  await refused('GET /api/bees/1/stages/3', undefined, 404, 'no-sheet');
  await refused('POST /api/bees/1/finds/7', undefined, 410, 'out-of-reach');
  await refused('PUT /api/bees/1/outfit', { items: 'hat' }, 400, 'bad-outfit');
  await refused('PUT /api/bees/1/outfit', { items: ['hat'] }, 403, 'not-owned');
  assert.deepEqual(await ask('PUT /api/bees/1/outfit', { items: [] }), [204, null]);

  await put({ s: 20_000, stage: 1 }); // at an inn
  assert.deepEqual([(await ask('POST /api/bees/1/talk')), (await ask('POST /api/bees/1/talk'))], [[200, { gift: null, first: true }], [200, { gift: null, first: false }]]);
  assert.deepEqual(await told('PUT /api/first-town', { town: 'lyon' }), [409, { refused: 'too-late' }, ['b']]);
  assert.equal((await ask('POST /api/bees/1/depart', { village: 'v2' }))[0], 200);

  await put({ phase: 'arrived', s: line.length, stage: 2, t: clock.t });
  await refused('PUT /api/bees/1/outfit', { items: [] }, 409, 'arrived');
  assert.deepEqual((({ 0: status, 1: { plateau } }) => [status, plateau.outAt])(await ask('POST /api/bees/1/out')), [200, clock.t]);
  assert.deepEqual(await told('POST /api/bees', { town: 'b' }), [201, { sent: 2, refused: null }, ['b', 'b']]);
  assert.equal((await ask('GET /api/bees/2'))[1].sister, 2);
  const scenes = async () => (await ask('GET /api/player'))[1].scenes.map(({ id }: { id: number }) => id), due = await scenes();
  assert.equal(due.length, 3); // she has arrived, a level, the wheel
  for (let i = 0; i < 2; i++) assert.deepEqual(await ask(`POST /api/scenes/${due[0]}/seen`), [204, null]);
  assert.deepEqual(await scenes(), due.slice(1));
  for (const route of ['POST /api/sister', 'POST /api/depart', 'POST /api/presence', 'POST /api/out', 'GET /api/log', 'GET /api/stages/1', 'POST /api/finds/1', 'PUT /api/outfit']) assert.equal((await call(route, undefined, cookie)).status, 404, route); // the addresses of before
});
test('a number too large for the database is a number that nobody has, and nothing breaks', async () => {
  const log = mock.method(console, 'error', () => {}), { call } = await setup(), { cookie } = await bornWith(call)('Miellette'), ask = async (route: string, body?: unknown) => { const { status, body: said } = await call(route, body, cookie); return [status, said]; };
  const nobody = BEE_ROUTES.map(([route, body]) => [route, body, 404, { error: 'no-bee' }] as const);
  for (const [route, body, ...unknown] of [...nobody, ['GET /api/bees/1/stages/RANK', undefined, 404, { error: 'no-sheet' }], ['POST /api/bees/1/finds/RANK', undefined, 410, { error: 'out-of-reach' }], ['POST /api/scenes/RANK/seen', undefined, 204, null]] as const) {
    for (const n of ['99', '2147483647', '2147483648', '99999999999', '9'.repeat(400)]) assert.deepEqual(await ask(route.replace('RANK', n), body), unknown, `${route} ${n.slice(0, 12)}`);
    for (const n of ['0', '-1', '1.5', '1e3', 'x', '']) assert.equal((await ask(route.replace('RANK', n), body))[0], 404, `${route} ${n}`);
  }
  assert.equal(log.mock.callCount(), 0);
  log.mock.restore();
});
test('a hive is born in an open town only', async () => {
  const { call, store } = await setup();
  for (const town of ['nowhere', 'shut', '__proto__', 7, null, undefined]) { const { status, body, set } = await call('POST /api/hive', { pseudo: 'Miellette', town }); assert.deepEqual([status, body, set], [400, { error: 'bad-town' }, null]); }
  assert.deepEqual(await store.flock(), []);
});
test('a birth refused for its town is none of the ten of the hour: a page opened before the towns does not close the door to its whole network', async () => {
  const { call } = await setup(), born = async (town?: string) => (await call('POST /api/hive', { pseudo: 'Miellette', town })).status;
  for (let i = 0; i < 12; i++) assert.equal(await born(), 400);
  for (let i = 0; i < 10; i++) assert.equal(await born('lyon'), 201);
  assert.deepEqual([await born('lyon'), await born()], [429, 400]);
});
test('a number that opens another hive asks first, and the same one does not', async () => {
  const { call } = await setup(), born = bornWith(call), mine = await born('Miellette'), other = await born('Butineuse');
  assert.deepEqual([(await call('POST /api/session', { secret: other.secret }, mine.cookie)).status, (await call('POST /api/session', { secret: mine.secret }, mine.cookie)).status], [409, 204]);
  const refused = await call('POST /api/session', { secret: other.secret, replace: 'yes' }, mine.cookie);
  assert.deepEqual([refused.status, refused.body, refused.set], [409, { error: 'has-hive' }, null]);
  const opened = await call('POST /api/session', { secret: other.secret, replace: true }, mine.cookie);
  assert.deepEqual([opened.status, (await call('GET /api/player', undefined, opened.cookie)).body.pseudo], [204, 'Butineuse']);
  assert.equal((await call('POST /api/session', { secret: '0000000000000000' }, mine.cookie)).status, 401); // unknown first: it must not say that it exists
});
test('nothing of where the player lives is written', async () => {
  const lines: string[] = [], logs = (['log', 'error'] as const).map(kind => mock.method(console, kind, (...text: unknown[]) => { lines.push(text.join(' ')); })), { call, db, world } = await setup(), here = { lon: 4.83, lat: 45.76 };
  const { status, cookie } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon', ...here });
  assert.equal(status, 201);
  assert.equal((await call('PUT /api/first-town', { town: 'b', ...here }, cookie)).status, 200);
  world.firstTown = async () => { throw new Error('broken'); };
  assert.equal((await call('PUT /api/first-town', { town: 'lyon', ...here }, cookie)).status, 500);
  logs.forEach(log => log.mock.restore());
  const kept = await everything(db);
  assert.ok(kept.includes('Miellette')); assert.match(lines.join(), /broken/);
  for (const figure of Object.values(here)) assert.ok(!kept.includes(String(figure)) && !lines.join().includes(String(figure)));
});
test('a page of before the collection is told to stop, and does not fail', async () => {
  const { call, store, clock } = await setup(), { cookie } = await bornWith(call)('Miellette'), read = async () => (await call('GET /api/state', undefined, cookie)), { status, body } = await read();
  assert.deepEqual([status, body.lineVersion, body.flight.phase, body.outfit, body.stops.length > 0], [200, -1, 'resting', ['pot'], true]);
  const { id, flight } = (await store.bee(1))!;
  await store.save(id, { flight: { ...flight, phase: 'arrived', s: line.length, stage: 1, t: clock.t }, samples: [], events: [] });
  await call('POST /api/bees', { town: 'lyon' }, cookie);
  assert.deepEqual((({ body }) => [body.sister, body.lineVersion])(await read()), [2, -1]); // the last bee
  assert.equal((await call('GET /api/state')).status, 401);
});
test('the number opens the hive again, however it is typed', async () => {
  const { call } = await setup(), { body: { secret } } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' });
  const again = await call('POST /api/session', { secret: ` ${secret.replace(/(\d{4})(?=\d)/g, '$1 ')}\n` });
  assert.deepEqual([again.status, again.body], [204, null]);
  assert.equal((await call('GET /api/state', undefined, again.cookie)).body.pseudo, 'Miellette');
  const no = await call('POST /api/session', wrong(1));
  assert.deepEqual([no.status, no.set], [401, null]);
});
test('the eleventh guess is refused, for an hour, at that address', NEEDS_LOOPBACK, async () => {
  const { call, clock, port } = await setup(), { body: { secret } } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' });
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
  const { call, clock } = await setup(), create = async () => (await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' })).status;
  assert.equal((await call('POST /api/hive', { pseudo: '', town: 'lyon' })).status, 400);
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
  for (const spelling of ['2001:DB8:0:7::1', '2001:db8:0:7::1', '2001:0db8:0000:0007::1', '2001:db8:0:7:0:0:0:1', '2001:db8::7:0:0:0:1']) assert.equal(networkOf(spelling), '2001:db8:0:7', spelling);
});
test('behind the front, each player is counted at the address the front gives', async () => {
  const { call } = await setup({ front: '127.0.0.1' });
  const guess = async (from?: string) => (await call('POST /api/session', wrong(1), from === undefined ? {} : { 'X-Forwarded-For': from })).status;
  const ten = async (from: (nth: number) => string | undefined) => { for (let i = 0; i < 10; i++) assert.equal(await guess(from(i)), 401); };
  await ten(() => '203.0.113.7');
  assert.deepEqual([await guess('203.0.113.7'), await guess('203.0.113.8')], [429, 401]);
  await ten(i => `198.51.100.${i}, 192.0.2.1`); // what the client wrote himself comes first, and changes nothing
  assert.deepEqual([await guess('192.0.2.1'), await guess('198.51.100.1')], [429, 401]);
  await ten(i => `2001:db8:1:2::${i}`); // a whole IPv6 line, as without a front
  assert.deepEqual([await guess('2001:db8:1:2::ff'), await guess('2001:db8:1:3::1')], [429, 401]);
});
test('a front that gives no readable address: everybody shares one count, nobody chooses his own', async () => {
  const log = mock.method(console, 'error', () => {}), { call } = await setup({ front: '127.0.0.1' });
  const guess = async (headers: Record<string, string>) => (await call('POST /api/session', wrong(1), headers)).status;
  const unreadable = [undefined, '', ' ', 'unknown', '203.0.113.7,', '203.0.113.7, x', '203.0.113.7:4711', '[2001:db8::1]', '999.1.1.1', '203.0.113.7 203.0.113.8'];
  for (const value of unreadable) assert.equal(await guess(value === undefined ? {} : { 'X-Forwarded-For': value }), 401, value);
  assert.deepEqual([await guess({ 'X-Forwarded-For': 'other' }), await guess({}), await guess({ 'X-Forwarded-For': '203.0.113.7' })], [429, 429, 401]);
  assert.equal(log.mock.callCount(), 1); // the maintainer is told once, without any address
  assert.match(String(log.mock.calls[0].arguments), /^[^\d]*X-Forwarded-For[^\d]*$/);
  log.mock.restore();
});
test('the header is ignored without a trusted front, or from anybody else', async () => {
  const log = mock.method(console, 'error', () => {});
  for (const front of [undefined, '127.0.0.9']) {
    const { call } = await setup({ front });
    await call('GET /api/state');
    assert.equal(log.mock.callCount(), front ? 1 : 0); // from the first request on, once
    for (let i = 0; i < 10; i++) assert.equal((await call('POST /api/session', wrong(1), { 'X-Forwarded-For': `203.0.113.${i}` })).status, 401);
    assert.equal((await call('POST /api/session', wrong(1), { 'X-Forwarded-For': '203.0.113.99' })).status, 429, front);
  }
  assert.equal(log.mock.callCount(), 1);
  assert.match(String(log.mock.calls[0].arguments), /^front: a connection that is not the front[^\d]*$/); // without its address
  log.mock.restore();
});
test('a front is one address, a range, or a list of them; anything else is nobody', () => {
  const trusted = (front: string, address: string) => frontOf(front)!(address);
  for (const [front, inside, outside] of [
    ['192.0.2.7', ['192.0.2.7'], ['192.0.2.8', '::ffff:192.0.2.7', '']],
    ['192.0.2.64/26', ['192.0.2.64', '192.0.2.127'], ['192.0.2.63', '192.0.2.128', '2001:db8::1', '', 'x']],
    ['192.0.2.0/24,198.51.100.7,2001:db8::/64', ['192.0.2.9', '198.51.100.7', '2001:db8::1'], ['198.51.100.8', '203.0.113.7', '2001:db8:0:1::1', '::ffff:192.0.2.9', '']],
    ['192.0.2.7/32', ['192.0.2.7'], ['192.0.2.6', '192.0.2.8']],
    ['2001:db8:0:8::/61', ['2001:db8:0:8::1', '2001:DB8:0:f:ffff::'], ['2001:db8:0:7:ffff::', '2001:db8:0:10::', '192.0.2.7', '::ffff:192.0.2.7', '']],
    ['2000::/3', ['2001:db8::1'], ['192.0.2.7', '32.1.13.184', '']], // its first bits are those of 32.1.13.184
  ] as const) {
    for (const address of inside) assert.equal(trusted(front, address), true, `${front} ${address}`);
    for (const address of outside) assert.equal(trusted(front, address), false, `${front} ${address}`);
  }
  for (const front of [...MALFORMED, ...HOLDS_IPV4]) assert.equal(frontOf(front), null, front);
});
test('behind a range, the header is read from inside it, and ignored from outside', NEEDS_LOOPBACK, async () => {
  const log = mock.method(console, 'error', () => {}), { call, port } = await setup({ front: '127.0.0.2/31' });
  const guess = async (localAddress: string, from: string) => {
    const [response] = await once(open({ port, host: '127.0.0.1', localAddress, method: 'POST', path: '/api/session', headers: { ...JSON_TYPE, 'X-Forwarded-For': from } }).end(JSON.stringify(wrong(1))), 'response');
    response.resume();
    return response.statusCode;
  };
  for (let i = 0; i < 10; i++) assert.equal(await guess(`127.0.0.${2 + i % 2}`, `198.51.100.${i}, 203.0.113.7`), 401);
  assert.deepEqual([await guess('127.0.0.2', '203.0.113.7'), await guess('127.0.0.3', '203.0.113.8')], [429, 401]);
  await call('GET /api/state');
  assert.equal(log.mock.callCount(), 0); // 127.0.0.1 is the health check of the container: nothing to say
  for (let i = 0; i < 10; i++) assert.equal(await guess('127.0.0.4', `203.0.113.${100 + i}`), 401);
  assert.deepEqual([await guess('127.0.0.4', '203.0.113.200'), await guess('127.0.0.2', '203.0.113.100')], [429, 401]); // a forged address counts for nobody else
  for (let i = 0; i < 10; i++) assert.equal(await guess('127.0.0.1', `203.0.113.${100 + i}`), 401); // nor is the health check's address trusted
  assert.equal(await guess('127.0.0.1', '203.0.113.200'), 429);
  assert.equal(log.mock.callCount(), 1);
  assert.match(String(log.mock.calls[0].arguments), /^front: a connection that is not the front[^\d]*$/);
  log.mock.restore();
});
test('behind a range, only a health check from 127.0.0.1 goes without a word: it sends no X-Forwarded-For', async () => {
  const log = mock.method(console, 'error', () => {}), { call } = await setup({ front: '2001:db8::/32' }); // an IPv6 range, and a caller in IPv4
  await call('GET /api/state');
  assert.equal(log.mock.callCount(), 0);
  for (let i = 0; i < 10; i++) assert.equal((await call('POST /api/session', wrong(1), { 'X-Forwarded-For': `203.0.113.${i}` })).status, 401);
  assert.equal((await call('POST /api/session', wrong(1), { 'X-Forwarded-For': '203.0.113.99' })).status, 429); // a front on this machine, and a wrong range
  assert.equal(log.mock.callCount(), 1);
  assert.match(String(log.mock.calls[0].arguments), /^front: a connection that is not the front/);
  log.mock.restore();
});
test('only small JSON gets in', async () => {
  const { call, port } = await setup(), status = async (body: string, type = 'application/json') => (await call('POST /api/hive', body, { 'Content-Type': type })).status;
  assert.equal(await status('{"pseudo":"Miellette","town":"lyon"}', 'text/plain'), 415);
  assert.equal(await status('{"pseudo":"Miellette","town":"lyon"}', 'application/json; charset=utf-8'), 201);
  for (const body of ['', '{"pseudo":', 'null', '[]', '"Miellette"', '{"pseudo":7}']) assert.equal(await status(body), 400, body);
  const padded = (size: number) => '{"pseudo":"Miellette","town":"lyon"}'.padEnd(size);
  assert.deepEqual([await status(padded(4096)), await status(padded(4097))], [201, 413]);
  // Three megabytes are announced, and refused before they come: this client sends no more until it has read the answer.
  const large = open({ port, method: 'POST', path: '/api/hive', headers: { ...JSON_TYPE, 'Content-Length': 3_000_000 } }).on('error', () => {});
  large.write(padded(5000));
  const [response] = await once(large, 'response');
  assert.deepEqual([response.statusCode, response.headers.connection], [413, 'close']);
  large.destroy();
});
test('a pseudo: 1 to 24 characters, none that hides or reorders', async () => {
  const { call } = await setup(), pseudo = async (pseudo: string) => (await call('POST /api/hive', { pseudo, town: 'lyon' })).status;
  for (const bad of ['', '   ', 'a'.repeat(25), 'a\nb', 'a\0b', 'a\u007fb', 'a\u202eb', 'a\u2028b', 'a\ud800', '\u200b', '\u2060\u200b', '\u3164', '\u2800', '\u200d\ufe0f']) assert.equal(await pseudo(bad), 400, JSON.stringify(bad));
  for (const good of ['é', 'Zoé-Anaïs', 'e\u0301', '👩\u200d🚀', '❤\ufe0f', '🐝'.repeat(24), '<b>Zoé</b>']) assert.equal(await pseudo(good), 201, good);
});
test('a connection is kept longer than any front keeps it: it never closes under a request', async () => {
  const { server } = await setup();
  assert.ok(server.keepAliveTimeout > 120_000); // Caddy's, the longest
  assert.ok(server.headersTimeout > server.keepAliveTimeout);
});
test('anybody can read which commit is served, and no cache keeps it', async () => {
  for (const commit of [undefined, 'a'.repeat(40)]) {
    const { status, headers, body } = await (await setup({ commit })).call('GET /api/version');
    assert.deepEqual([status, headers.get('cache-control'), body], [200, 'no-store', { commit: commit ?? '' }]);
  }
});
test('what does not exist is a 404', async () => {
  const { call } = await setup();
  for (const route of ['GET /', 'GET /api/hive', 'POST /api/state', 'GET /api/constructor', 'GET //']) assert.equal((await call(route)).status, 404, route);
});
test('the secret is not in the database, nor in a log, nor in an error', async () => {
  const log = mock.method(console, 'error', () => {}), pseudo = 'Miellette', { call, db, world } = await setup();
  const { body: { secret }, cookie } = await call('POST /api/hive', { pseudo, town: 'lyon' });
  await call('POST /api/session', { secret }); await call('GET /api/secret', undefined, cookie); await call('POST /api/bees/1/depart', { village: 'v1' }, cookie);
  await call(`GET /api/${secret}`); await call('POST /api/session', `{"secret":"${secret}"`);
  world.state = async () => { throw new Error('broken'); };
  const failed = await call('GET /api/state', undefined, cookie);
  assert.deepEqual([failed.status, failed.body], [500, { error: 'server' }]);
  const kept = await everything(db);
  assert.ok(kept.includes(pseudo)); assert.ok(!kept.includes(secret));
  assert.equal(log.mock.callCount(), 1);
  const written = JSON.stringify(log.mock.calls[0].arguments);
  assert.match(written, /GET \/api\/state.*broken/);
  for (const hidden of [secret, pseudo, '127.0.0.1']) assert.ok(!written.includes(hidden));
  log.mock.restore();
});
test('a failure is logged even when the player has left, his leaving is not', async () => {
  const log = mock.method(console, 'error', () => {}), { call, server, world, port } = await setup(), { cookie } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' });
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

const MAIN = join(import.meta.dirname, 'main.ts');
/** A folder for a server to start in: it has its database there, `base-locale`. */
const place = (name: string) => { const cwd = join(folder, name); mkdirSync(cwd); return cwd; };
/** Starts the server, and gives what it said once it listens, then the way to kill it. */
async function run(cwd: string, env: Record<string, string> = {}) {
  const server = spawn(process.execPath, [MAIN], { cwd, env: { HYPERBZZ_PEPPER: PEPPER, HYPERBZZ_PORT: '0', ...env } });
  after(() => server.kill('SIGKILL')); // a failure must not leave it behind
  let said = '';
  for await (const chunk of server.stdout) { said += chunk; if (said.includes('listens on')) break; }
  assert.match(said, /listens on/);
  return { said, kill: async () => { server.kill('SIGKILL'); if (server.exitCode === null && server.signalCode === null) await once(server, 'exit'); } };
}
test('the server refuses to start without a pepper, without a database in production, or with the settings of a trial there', async () => {
  const start = (env: Record<string, string>) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, [MAIN], { cwd: folder, env: { HYPERBZZ_PORT: '0', ...env }, encoding: 'utf8', timeout: 30_000 });
    assert.equal(status, 1, stdout + stderr); assert.ok(!stdout.includes('listens on'));
    return stderr;
  };
  const HYPERBZZ_PEPPER = PEPPER, NODE_ENV = 'production', HYPERBZZ_SCENARIO = 'vent-de-face', HYPERBZZ_DATABASE_URL = 'postgres://a-user:a-password@127.0.0.1:1/game';
  assert.match(start({}), /HYPERBZZ_PEPPER/);
  assert.match(start({ HYPERBZZ_PEPPER: 'short' }), /HYPERBZZ_PEPPER/);
  assert.match(start({ HYPERBZZ_PEPPER, NODE_ENV }), /^HYPERBZZ_DATABASE_URL/); // never a database of its own, that nobody saves
  for (const url of ['hyperbzz.sqlite', 'mysql://player:a-password@base/game', 'postgres://base/game', 'postgres://a-user:a-password@base', 'postgres://a-user:12/a-password@base/game', 'postgres://a-user:12#a-password@base/game', 'postgres://a-user:a/password@base/game']) {
    const said = start({ HYPERBZZ_PEPPER, HYPERBZZ_DATABASE_URL: url });
    assert.match(said, /^HYPERBZZ_DATABASE_URL/, url); assert.doesNotMatch(said, /a-password|a-user/);
  }
  const nobody = start({ HYPERBZZ_PEPPER, NODE_ENV, HYPERBZZ_DATABASE_URL });
  assert.match(nobody, /the database 127\.0\.0\.1:1\/game does not open: .*ECONNREFUSED/); assert.doesNotMatch(nobody, /a-password|a-user/);
  assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_DATABASE_URL, NODE_ENV, HYPERBZZ_SCENARIO }), /HYPERBZZ_SCENARIO.*production/);
  assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_DATABASE_URL, NODE_ENV, HYPERBZZ_SPEED: '600' }), /HYPERBZZ_SPEED.*production/);
  assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_DATABASE_URL, NODE_ENV, HYPERBZZ_TRIAL: '1' }), /HYPERBZZ_TRIAL.*production/);
  assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_SPEED: '600' }), /HYPERBZZ_SPEED.*HYPERBZZ_SCENARIO/); // a fast clock would call Open-Meteo 600 times too often
  for (const OPEN_METEO_URL of ['https://user:a-key@meteo.example/v1/forecast', 'https://a-key@meteo.example/v1', 'a-key']) {
    const said = start({ HYPERBZZ_PEPPER, OPEN_METEO_URL });
    assert.match(said, /OPEN_METEO_URL/); assert.ok(!said.includes('a-key'));
  }
  const base = await wire();
  after(() => base.close()); // left open by a failure, it would hold the process for ever
  const store = await openStore((await openServer(base.url, assert.ifError))!), born = { town: 'lyon', outfit: [] }, flight = { phase: 'resting', s: 5000, t: 0, stage: 1, wokenAt: 0, destination: null, free: false, energy: 100 } as const;
  try {
    await store.addHive('arrived', 'Butineuse', born, 98, { ...flight, phase: 'arrived' });
    await store.addHive('resting', 'Miellette', born, 99, flight);
  } finally { await store.close(); }
  const other = await new Promise<string>(done => { execFile(process.execPath, [MAIN], { cwd: folder, env: { HYPERBZZ_PEPPER, HYPERBZZ_PORT: '0', HYPERBZZ_DATABASE_URL: base.url } }, (error, stdout, stderr) => { assert.equal(error?.code, 1); done(stderr); }); }); // not `start`: the database answers from this process
  assert.match(other, /version 99.*version 1\b.*docs\/exploitation\.md/); assert.doesNotMatch(other, /98|Miellette/); // she has arrived: nothing moves her
  for (const HYPERBZZ_FRONT of MALFORMED.slice(0, 6)) assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_FRONT }), /HYPERBZZ_FRONT/);
  for (const HYPERBZZ_FRONT of HOLDS_IPV4.slice(0, 4)) assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_FRONT }), /HYPERBZZ_FRONT.*write the IPv4 range/);
  for (const HYPERBZZ_HOST of ['jeu.example', 'localhost', '0.0.0.0:8787', '0.0.0.0/0']) assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_HOST }), /HYPERBZZ_HOST/);
  for (const HYPERBZZ_SPEED of ['fast', '0', '-1']) assert.match(start({ HYPERBZZ_PEPPER, HYPERBZZ_SCENARIO, HYPERBZZ_SPEED }), /HYPERBZZ_SPEED/);
});
test('the server listens on this machine alone, unless HYPERBZZ_HOST says otherwise; a second one on the same database leaves, and SIGKILL frees the place', async () => {
  const cwd = place('one-server'), HYPERBZZ_FRONT = '192.0.2.0/24', { said, kill } = await run(cwd, { HYPERBZZ_FRONT, HYPERBZZ_HOST: '' });
  assert.match(said, /those that 192\.0\.2\.0\/24 gives/);
  assert.match(said, /the database: .*one-server\/base-locale, PostgreSQL 17\./);
  assert.ok(said.includes('"address":"127.0.0.1"'), said);
  const second = spawnSync(process.execPath, [MAIN], { cwd, env: { HYPERBZZ_PEPPER: PEPPER, HYPERBZZ_PORT: '0' }, encoding: 'utf8', timeout: 30_000 });
  assert.equal(second.status, 1); assert.match(second.stderr, /^another server .*one-server/);
  await kill();
  const again = await run(cwd, { HYPERBZZ_HOST: '0.0.0.0' });
  assert.ok(again.said.includes('"address":"0.0.0.0"'), again.said);
  await again.kill();
});
test('on a PostgreSQL server, the game plays; when the session of its lock falls, it stops and says why, without the password', async () => {
  const base = await wire(), cwd = place('server'), server = spawn(process.execPath, [MAIN], { cwd, env: { HYPERBZZ_PEPPER: PEPPER, HYPERBZZ_PORT: '0', NODE_ENV: 'production', HYPERBZZ_DATABASE_URL: base.url } });
  after(async () => { server.kill('SIGKILL'); await base.close(); });
  let said = '', port = '';
  server.stderr.on('data', chunk => { said += chunk; });
  for await (const chunk of server.stdout.iterator({ destroyOnReturn: false })) { said += chunk; port = /"port":(\d+)/.exec(said)?.[1] ?? ''; if (port) break; }
  const made = await fetch(`http://127.0.0.1:${port}/api/hive`, { method: 'POST', headers: JSON_TYPE, body: '{"pseudo":"Miellette","town":"lyon"}' });
  assert.equal(made.status, 201, said);
  const state = await fetch(`http://127.0.0.1:${port}/api/finds`, { headers: { Cookie: made.headers.get('set-cookie')!.split(';')[0] } }); // no route that would call the weather service
  assert.deepEqual([state.status, await state.json()], [200, []]);
  base.cut();
  const [status] = await once(server, 'exit');
  assert.equal(status, 1);
  assert.match(said, /the database 127\.0\.0\.1:\d+\/postgres: the session that keeps other servers away is lost/); assert.doesNotMatch(said, /a-password/);
});
