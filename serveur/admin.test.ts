import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, afterEach, beforeEach, mock } from 'node:test';
import type { AdminReport } from '../commun/api.ts';
import type { Line } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import { countInHour, createAdmin, perTenKm } from './admin.ts';
import { createHttp } from './http.ts';
import { lastLines, maskAddresses, note } from './log.ts';
import { secretHash } from './secret.ts';
import { openSite } from './static.ts';
import { openStore } from './store.ts';
import { recorded } from './weather.ts';
import { createWorld } from './world.ts';

const root = mkdtempSync(join(tmpdir(), 'hyperbzz-admin-'));
after(() => rmSync(root, { recursive: true }));
mkdirSync(join(root, 'dist/assets'), { recursive: true });
copyFileSync(join(import.meta.dirname, '../moteur/admin.html'), join(root, 'dist/admin.html'));
const FILES = ['/admin.html', '/assets/admin-CWbcUlUq.js', '/assets/admin-CYGnDi6W.css']; // as vite names them
for (const file of FILES.slice(1)) writeFileSync(join(root, 'dist', file), '/* the panel */');
const KEY = randomBytes(24).toString('hex'), PEPPER = randomBytes(24).toString('hex'); // drawn at each run: none is written anywhere
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const MORNING = Date.parse('2026-06-21T07:52Z');

const printed: string[] = [];
beforeEach(() => { printed.length = 0; for (const way of ['log', 'error'] as const) mock.method(console, way, (text: string) => { printed.push(text); }); });
afterEach(() => mock.restoreAll());

let nth = 0;
async function setup({ key = KEY, front = '' } = {}) {
  const folder = join(root, String(nth++)), clock = { t: MORNING }, now = () => clock.t, sky = { down: false };
  const store = openStore(':memory:'), scenario = recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), now);
  const world = createWorld({ store, source: async cell => { if (sky.down) throw new Error('fetch failed'); return scenario(cell); }, now, random: Math.random, line, places: [] });
  const admin = createAdmin({ key, now, store, world, line, copies: folder, build: '20260621-075200-abc1234' });
  const server = createHttp({ store, world, pepper: PEPPER, now, front, admin, site: openSite({ '/': join(root, 'dist') }) }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  const call = async (route: string, body?: unknown, headers: Record<string, string> = {}) => {
    const [method, path] = route.split(' ');
    const response = await fetch(origin + path, { method, headers: { ...(method === 'POST' && { Origin: origin }), ...(body !== undefined && { 'Content-Type': 'application/json' }), ...headers }, body: JSON.stringify(body) });
    return { status: response.status, headers: response.headers, text: await response.text(), set: response.headers.get('set-cookie') };
  };
  const signIn = async () => ({ Cookie: (await call('POST /api/admin/session', { key })).set!.split(';')[0] });
  const report = async (cookie: Record<string, string>): Promise<AdminReport> => JSON.parse((await call('GET /api/admin/report', undefined, cookie)).text);
  return { clock, store, world, folder, sky, origin, call, signIn, report };
}
const ROUTES = ['GET /api/admin/report', 'POST /api/admin/session', 'POST /api/admin/backup', 'POST /api/admin/logout'];

test('off, or with a key that is too short, the panel is an address like any other that does not exist', async () => {
  for (const key of ['', 'x'.repeat(23)]) {
    const { call } = await setup({ key }), all = async (route: string) => {
      const { status, text, headers } = await call(route, route.startsWith('POST') ? { key } : undefined), { date, ...told } = Object.fromEntries(headers);
      return { status, text, told };
    };
    for (const route of [...ROUTES, ...FILES.flatMap(file => [`GET ${file}`, `GET ${file}?a=1`, `HEAD ${file}`, `POST ${file}`])]) {
      const answer = await all(route);
      assert.deepEqual(answer, await all(`${route.split(' ')[0]} /nothing.html`), route); // to the last header: nothing says that it is there
      assert.equal(answer.status, 404);
    }
  }
  const { call } = await setup(), page = await call('GET /admin.html');
  assert.deepEqual([page.status, (await call(`GET ${FILES[1]}`)).status], [200, 200]);
  assert.match(page.text, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(String(page.headers.get('content-security-policy')), /unsafe/);
});
test('a wrong key: 401, a line on the output without it, and a count in the panel, whose lines it cannot push out', async () => {
  const { call, clock, signIn, report } = await setup();
  note('a fault to be seen');
  for (const key of ['a wrong one', `${KEY}x`, KEY.slice(1), '', null, 7]) {
    const { status, set, text } = await call('POST /api/admin/session', { key });
    assert.deepEqual([status, set, text], [401, null, '{"error":"bad-key"}']);
  }
  assert.deepEqual(printed.slice(1), Array(6).fill('admin: a wrong key'));
  const read = async () => (await report(await signIn())).server, { wrongKeys, log } = await read();
  assert.equal(wrongKeys, 6);
  assert.deepEqual(log.slice(-2).map(({ text }) => text), ['a fault to be seen', 'admin: a session is open']);
  clock.t += HOUR;
  assert.equal((await read()).wrongKeys, 0);
});
test('wrong keys are counted without a list that grows, even when nobody opens the panel', () => {
  const minutes = new Map<number, number>();
  for (let i = 0; i < 5 * 60 * 20; i++) countInHour(minutes, MORNING + i * MINUTE / 20, 1); // twenty a minute, for five hours
  assert.equal(minutes.size, 60);
  assert.equal(countInHour(minutes, MORNING + 5 * HOUR - 1), 1200);
  assert.equal(countInHour(minutes, MORNING + 6 * HOUR), 0);
});
test('the right key: a cookie that lasts twelve hours, and a line in the journal', async () => {
  const { call, clock } = await setup(), { status, set, text, headers } = await call('POST /api/admin/session', { key: KEY });
  assert.deepEqual([status, text, headers.get('cache-control')], [204, '', 'no-store']);
  assert.match(set!, /^admin=[\w-]{43}; Path=\/api\/admin; Max-Age=43200; HttpOnly; Secure; SameSite=Strict$/);
  assert.deepEqual(printed, ['admin: a session is open']);
  const cookie = { Cookie: `other=1; ${set!.split(';')[0]}` }, read = async () => (await call('GET /api/admin/report', undefined, cookie)).status;
  assert.equal(await read(), 200);
  clock.t += 12 * HOUR - 1; assert.equal(await read(), 200);
  clock.t += 1; assert.equal(await read(), 401);
});
test('the eleventh try of the hour is refused, even with the right key, at that address only', async () => {
  const { call } = await setup({ front: '127.0.0.1' }), attempt = async (key: string, from: string) => (await call('POST /api/admin/session', { key }, { 'X-Forwarded-For': from })).status;
  for (let i = 0; i < 10; i++) assert.equal(await attempt('wrong', '203.0.113.7'), 401);
  assert.deepEqual([await attempt(KEY, '203.0.113.7'), await attempt(KEY, '203.0.113.7'), await attempt(KEY, '203.0.113.8')], [429, 429, 204]);
  assert.equal(printed.filter(text => /too many/.test(text)).length, 1); // said once an hour: a flood does not fill the journal
  assert.ok(!printed.join().includes('203.0.113'));
});
test('without a session, nothing answers', async () => {
  const { call, folder } = await setup(), { set } = await call('POST /api/hive', { pseudo: 'Miellette' });
  for (const Cookie of ['', 'admin=', `admin=${KEY}`, `admin=${'A'.repeat(43)}`, set!.split(';')[0]]) {
    for (const route of ROUTES.filter(route => !route.endsWith('/session'))) assert.equal((await call(route, undefined, { Cookie })).status, 401, `${route} ${Cookie}`);
  }
  assert.throws(() => readdirSync(folder)); // no copy was made
});
test('a POST that does not come from the page is refused, and does nothing', async () => {
  const { call, signIn, folder, origin } = await setup(), cookie = await signIn();
  for (const Origin of ['', 'null', 'https://other.example', origin.replace('127.0.0.1', 'localhost'), `${origin}0`]) {
    assert.equal((await call('POST /api/admin/session', { key: KEY }, { Origin })).status, 403, Origin);
    for (const route of ['POST /api/admin/backup', 'POST /api/admin/logout']) assert.equal((await call(route, undefined, { ...cookie, Origin })).status, 403, `${route} ${Origin}`);
  }
  assert.throws(() => readdirSync(folder));
  assert.equal((await call('GET /api/admin/report', undefined, cookie)).status, 200); // still open
});
test('the session is found among several cookies of the same name, and closing it closes them all', async () => {
  const { call, signIn } = await setup(), [first, second] = [(await signIn()).Cookie, (await signIn()).Cookie], read = async (Cookie: string) => (await call('GET /api/admin/report', undefined, { Cookie })).status;
  assert.deepEqual([await read(`admin=x; ${first}`), await read(`${first}; admin=x`), await read('admin=x; admin=y')], [200, 200, 401]);
  assert.equal((await call('POST /api/admin/logout', undefined, { Cookie: `admin=x; ${first}; ${second}` })).status, 204);
  assert.deepEqual([await read(first), await read(second)], [401, 401]);
});
test('a session that is closed is closed on the server too, and the others stay', async () => {
  const { call, signIn } = await setup(), cookie = await signIn(), other = await signIn(), { status, set } = await call('POST /api/admin/logout', undefined, cookie);
  assert.deepEqual([status, set], [204, 'admin=; Path=/api/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict']);
  assert.deepEqual([(await call('GET /api/admin/report', undefined, cookie)).status, (await call('GET /api/admin/report', undefined, other)).status], [401, 200]);
});
test('a copy on demand is made, replaces only the one asked for before, and is in the report', async () => {
  const { call, signIn, report, folder, store, clock } = await setup(), cookie = await signIn();
  assert.deepEqual((await report(cookie)).server.backup, { count: 0, last: null });
  store.addHive('hash', 'Miellette', 1, { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, landing: null, energy: 100 });
  for (let i = 0; i < 2; i++) {
    const { status, text } = await call('POST /api/admin/backup', undefined, cookie);
    assert.equal(status, 200);
    assert.deepEqual(JSON.parse(text), (await report(cookie)).server.backup);
    clock.t += MINUTE;
  }
  assert.deepEqual(readdirSync(folder), ['hyperbzz-a-la-demande.sqlite']);
  const copy = openStore(join(folder, 'hyperbzz-a-la-demande.sqlite'));
  assert.equal(copy.hiveOf('hash'), 1);
  copy.close();
  store.close();
  assert.equal((await call('POST /api/admin/backup', undefined, cookie)).status, 500); // and the page says that it failed
});
test('a copy a minute at most, whoever asks, and a failure counts: the server answers nobody meanwhile', async () => {
  const { call, signIn, clock, store } = await setup(), cookies = [await signIn(), await signIn()], ask = (i = 0) => call('POST /api/admin/backup', undefined, cookies[i]), { copyTo } = store;
  let copies = 0, slow = 0;
  store.copyTo = to => { copies++; clock.t += slow; copyTo(to); };
  const answers = await Promise.all(Array.from({ length: 10 }, (_, i) => ask(i % 2)));
  assert.deepEqual(answers.map(({ status }) => status).sort(), [200, ...Array(9).fill(429)]);
  assert.equal(answers.find(({ status }) => status === 429)!.text, '{"error":"too-soon"}');
  clock.t += MINUTE - 1; assert.equal((await ask()).status, 429);
  clock.t += 1; slow = 2 * MINUTE; assert.equal((await ask()).status, 200);
  assert.equal((await ask()).status, 429); // counted from its end, however long it took
  clock.t += MINUTE; store.copyTo = () => { copies++; throw new Error('disk full'); };
  assert.deepEqual([(await ask()).status, (await ask()).status, copies], [500, 429, 3]);
});
test('the report: every hive once, in the state she is in', async () => {
  const { call, signIn, report, clock, store, world } = await setup(), cookie = await signIn(), day = (n: number) => MORNING - n * DAY;
  const flight = { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, landing: null, energy: 100 } as const;
  const old = store.addHive('a', 'Doyenne', 1, { ...flight, phase: 'arrived', s: line.length, t: day(8), stage: 1, wokenAt: day(9) });
  store.save(1, { flight: store.bee(old).flight, samples: [], events: [{ kind: 'wake', t: day(9), s: 0 }, { kind: 'arrived', t: day(8), s: line.length }] });
  store.addBee(old, 2, 1, { ...flight, t: day(2) }); // the sister counts, not the one that has arrived, and the hive keeps its age
  store.addHive('b', 'Butineuse', 1, { ...flight, t: day(3) });
  const flying = world.create('c', 'Miellette');
  await world.wake(flying);
  clock.t += 30 * MINUTE; await world.tick();
  store.addHive('d', '<b>Zoé</b>', 1, { ...flight, phase: 'arrived', s: line.length, t: day(1), stage: 2, wokenAt: day(1) });
  const { now, server, hives, line: strip } = await report(cookie);
  assert.equal(now, clock.t);
  assert.deepEqual([server.build, server.lineVersion, server.startedAt], ['20260621-075200-abc1234', 1, MORNING]);
  assert.ok(server.size > 0);
  assert.deepEqual([hives.total, hives.today, hives.week, hives.lastActivity], [4, 1, 3, MORNING]);
  assert.deepEqual(hives.phases, { waiting: 2, flying: 1, night: 0, arrived: 1 });
  assert.deepEqual(hives.recent.map(({ pseudo, sister, status, flown }) => [pseudo, sister, status, flown]), [['<b>Zoé</b>', 1, 'arrived', true], ['Miellette', 1, 'flying', true], ['Butineuse', 1, 'waiting', false], ['Doyenne', 2, 'waiting', true]]);
  assert.deepEqual(hives.recent.map(hive => hive.seenAt), [day(1), MORNING, day(3), day(9)]);
  assert.ok(hives.recent[1].s > 1000 && hives.recent[1].waitsSince === null);
  assert.ok(hives.recent[2].waitsSince! > MORNING - 6 * HOUR && hives.recent[2].waitsSince! < MORNING); // since this morning's sunrise, not since her birth
  assert.deepEqual([strip.length, strip.counts.length, strip.counts[0] + strip.counts[1], strip.counts.at(-1)], [232_000, 24, 3, 1]);
  clock.t = Date.parse('2026-06-22T01:00Z'); await world.tick();
  assert.deepEqual((await report(await signIn())).hives.phases, { waiting: 0, flying: 0, night: 3, arrived: 1 });
});
test('twenty hives at most are told one by one', async () => {
  const { signIn, report, world } = await setup();
  for (let i = 0; i < 25; i++) world.create(`hash ${i}`, `Abeille ${i}`);
  const { hives } = await report(await signIn());
  assert.deepEqual([hives.total, hives.recent.length, hives.recent[0].pseudo], [25, 20, 'Abeille 24']);
});
test('neither a number, nor its hash, nor the key, nor an address of a player is in an answer', async () => {
  const { call, signIn, clock } = await setup({ front: '127.0.0.1' }), from = { 'X-Forwarded-For': '203.0.113.7' };
  const made = await call('POST /api/hive', { pseudo: 'Miellette' }, from), { secret } = JSON.parse(made.text);
  await call('POST /api/wake', undefined, { ...from, Cookie: made.set!.split(';')[0] });
  await call('POST /api/admin/session', { key: 'wrong' }, from);
  note('a fault for 203.0.113.7 and for [2001:db8:1:2::9]:4711');
  clock.t += MINUTE;
  const cookie = await signIn(), answers = (await Promise.all(ROUTES.map(route => call(route, route.endsWith('/session') ? { key: KEY } : undefined, cookie)))).map(({ text }) => text).join();
  assert.match(answers, /Miellette/); assert.match(answers, /a fault for \[address\] and for \[\[address\]\]/);
  for (const hidden of [secret, secretHash(secret, PEPPER), PEPPER, KEY, cookie.Cookie.slice('admin='.length), '203.0.113.7', '2001:db8', '127.0.0.1']) assert.ok(!answers.includes(hidden));
});
test('the last fifty lines of the journal, each one cut when it is long', async () => {
  const { signIn, report } = await setup(), cookie = await signIn();
  for (let i = 0; i < 60; i++) note(`line ${i}`);
  note('x'.repeat(100_000));
  const { log } = (await report(cookie)).server;
  assert.deepEqual([log.length, log[0].text, log.at(-1)!.text.length], [50, 'line 11', 2000]);
  assert.ok(Math.abs(log[0].t - Date.now()) < MINUTE);
});
test('an address is masked before the line is cut, so no half of it stays', () => {
  note(`${'x'.repeat(1991)} 203.0.113.7`); note(`${'x'.repeat(1990)} 2001:db8:1:2::9`);
  for (const { text } of lastLines().slice(-2)) { assert.equal(text.length, 2000); assert.doesNotMatch(text, /\d/); }
});
test('the weather: when it was last read, and since when it fails', async () => {
  const { signIn, report, world, clock, sky } = await setup(), weather = async () => (await report(await signIn())).server.weather;
  assert.deepEqual(await weather(), { readAt: null, failingSince: null });
  const hive = world.create('hash', 'Miellette');
  await world.wake(hive);
  assert.deepEqual(await weather(), { readAt: MORNING, failingSince: null });
  sky.down = true; clock.t += 4 * HOUR; await world.tick();
  const broken = clock.t;
  clock.t += 10 * MINUTE; await world.tick();
  assert.deepEqual(await weather(), { readAt: MORNING, failingSince: broken });
  sky.down = false; clock.t += 10 * MINUTE; await world.tick();
  assert.deepEqual(await weather(), { readAt: clock.t, failingSince: null });
});
test('the bees by ten kilometres: every one is counted, the end of the line included', () => {
  assert.deepEqual(perTenKm([], 25_000), [0, 0, 0]);
  assert.deepEqual(perTenKm([0, 9999.9, 10_000, 24_999, 25_000], 25_000), [2, 1, 2]);
  assert.deepEqual(perTenKm([0, 20_000], 20_000), [1, 1]); // a length in whole tens
});
test('addresses are masked, and what only looks like one stays', () => {
  for (const address of ['203.0.113.7', '203.0.113.7:4711', '::ffff:203.0.113.7', '::1', '2001:db8::1', '2001:DB8:0:7:1:2:3:4', 'fe80::1']) assert.equal(maskAddresses(`from ${address}, twice ${address}`), 'from [address], twice [address]', address);
  assert.equal(maskAddresses('seen:2001:db8::1'), 'seen[address]');
  for (const text of ['weather 44.9,4.9: HTTP 429', 'at file:///srv/serveur/http.ts:120:11', 'tick, hive 12: at 12:34:56', 'node 22.23.5']) assert.equal(maskAddresses(text), text);
});
