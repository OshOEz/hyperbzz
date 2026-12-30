import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, afterEach, beforeEach, mock } from 'node:test';
import type { AdminReport, BeeDetail } from '../commun/api.ts';
import { FRESH } from '../commun/draws.ts';
import type { Line } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM } from '../commun/weather.ts';
import { BEES, countInHour, createAdmin, perDay } from './admin.ts';
import { coverageOf } from './coverage.ts';
import { createHttp } from './http.ts';
import { lastLines, maskAddresses, note } from './log.ts';
import { secretHash } from './secret.ts';
import { openSite } from './static.ts';
import { freshDatabase } from './database.fake.ts';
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
const towns: Town[] = [{ id: 'lyon', name: 'Lyon', tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: 'Test', item: 'pot', open: true }], born = { town: 'lyon', outfit: [] };
const MORNING = Date.parse('2026-06-21T07:52Z');

const printed: string[] = [];
beforeEach(() => { printed.length = 0; for (const way of ['log', 'error'] as const) mock.method(console, way, (text: string) => { printed.push(text); }); });
afterEach(() => mock.restoreAll());

async function setup({ key = KEY, front = '' } = {}) {
  const clock = { t: MORNING }, now = () => clock.t, sky = { down: false };
  const database = await freshDatabase(), store = await openStore(database), scenario = recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), now);
  const journeys = sameWay([...towns, { ...towns[0], id: 'lille' }], line, villagesEvery(line, 20_000)).set('lille', { id: 'lille', line: { ...line, length: 100_000 }, villages: villagesEvery({ ...line, length: 100_000 }, 30_000), places: [], spots: [] });
  const world = await createWorld({ store, source: async cell => { if (sky.down) throw new Error('fetch failed'); return scenario(cell); }, now, random: Math.random, journeys, towns });
  const admin = createAdmin({ key, now, store, world, journeys, build: '20260621-075200-abc1234' });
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
  const bee = async (cookie: Record<string, string>, id: number): Promise<BeeDetail> => JSON.parse((await call(`GET /api/admin/bees/${id}`, undefined, cookie)).text);
  return { clock, database, store, world, sky, origin, call, signIn, report, bee };
}
const ROUTES = ['GET /api/admin/report', 'GET /api/admin/bees/1', 'GET /api/admin/coverage', 'POST /api/admin/session', 'POST /api/admin/logout'];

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
  const { call } = await setup(), { set } = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' });
  for (const Cookie of ['', 'admin=', `admin=${KEY}`, `admin=${'A'.repeat(43)}`, set!.split(';')[0]]) {
    for (const route of ROUTES.filter(route => !route.endsWith('/session'))) assert.equal((await call(route, undefined, { Cookie })).status, 401, `${route} ${Cookie}`);
  }
});
test('a POST that does not come from the page is refused, and does nothing', async () => {
  const { call, signIn, origin } = await setup(), cookie = await signIn();
  for (const Origin of ['', 'null', 'https://other.example', origin.replace('127.0.0.1', 'localhost'), `${origin}0`]) {
    assert.equal((await call('POST /api/admin/session', { key: KEY }, { Origin })).status, 403, Origin);
    assert.equal((await call('POST /api/admin/logout', undefined, { ...cookie, Origin })).status, 403, Origin);
  }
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
const newborn = { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 } as const;
test('the report: every bee once, in the state she is in, the last active first', async () => {
  const { signIn, report, clock, store, world } = await setup(), cookie = await signIn(), day = (n: number) => MORNING - n * DAY;
  const old = await store.addHive('a', 'Doyenne', born, 1, { ...newborn, phase: 'arrived', s: line.length, t: day(8), stage: 1, wokenAt: day(9) });
  await store.save(1, { flight: (await store.bee(old))!.flight, samples: [], events: [{ kind: 'wake', t: day(9), s: 0 }, { kind: 'arrived', t: day(8), s: line.length }] });
  await store.addBee(old, born, 1, { ...newborn, t: day(2) }); // both count, and the hive is born once
  await store.addHive('b', 'Butineuse', born, 1, { ...newborn, s: 33_000, t: day(3) }); // an inn of fortune
  const flying = (await world.create('c', 'Miellette', 'lyon'))!;
  await world.depart(flying, 1, 'v1');
  clock.t += 30 * MINUTE; await world.tick();
  await store.addHive('d', '<b>Zoé</b>', born, 1, { ...newborn, phase: 'arrived', s: line.length, t: day(1), stage: 2, wokenAt: day(1) });
  const { now, server, bees, counts, births, arrivals } = await report(cookie);
  assert.equal(now, clock.t);
  assert.deepEqual([server.build, server.startedAt], ['20260621-075200-abc1234', MORNING]);
  assert.ok(server.size > 0);
  assert.deepEqual(counts, { total: 5, here: 0, flying: 1, resting: 2, arrived: 2, today: 1, week: 4 });
  assert.deepEqual(bees.map(({ hive, pseudo, sister, phase, halt, flown }) => [hive, pseudo, sister, phase, halt, flown]), [
    [flying, 'Miellette', 1, 'flying', 'Village 1', true], [4, '<b>Zoé</b>', 1, 'arrived', 'End', true], [old, 'Doyenne', 2, 'resting', 'Village 0', false], [2, 'Butineuse', 1, 'resting', null, false], [old, 'Doyenne', 1, 'arrived', 'End', true]]);
  assert.deepEqual(bees.map(({ since, seenAt }) => [since, seenAt]), [[MORNING, MORNING], [day(1), day(1)], [day(2), day(2)], [day(3), day(3)], [day(8), day(9)]]);
  assert.ok(bees[0].s > 1000);
  assert.deepEqual([births.length, births.at(-1), births.at(-2), births.at(-10)], [30, { day: '2026-06-21', count: 1 }, { day: '2026-06-20', count: 1 }, { day: '2026-06-12', count: 1 }]);
  assert.deepEqual(arrivals.filter(({ count }) => count), [{ day: '2026-06-13', count: 1 }]); // told by the events: the one that has none is not guessed
  clock.t = Date.parse('2026-06-22T01:00Z'); await world.tick();
  const night = await report(await signIn()); // she has landed; the night itself changes nothing
  assert.deepEqual([night.counts.flying, night.counts.resting, night.counts.arrived], [0, 3, 2]);
  assert.deepEqual(night.bees.filter(({ phase }) => phase === 'resting').map(({ since }) => since), [(await store.bee(flying))!.flight.t, day(2), day(3)]); // each one since she landed there, or was born
});
test('a player is here for five minutes after each request, whatever the bee does; the visits of before the start come from the database', async () => {
  const { call, clock, signIn, report, store } = await setup(), made = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' }), player = { Cookie: made.set!.split(';')[0] };
  const other = await store.addHive('b', 'Butineuse', born, 1, newborn);
  await store.saveDraws(other, (await store.bee(other))!.id, { ...FRESH, lastSeen: MORNING - HOUR });
  await store.addHive('c', 'Doyenne', born, 1, newborn);
  await call('GET /api/state', undefined, player);
  clock.t += 5 * MINUTE - 1;
  const read = async () => { const { bees, counts } = await report(await signIn()); return [counts.here, ...bees.toSorted((a, b) => a.id - b.id).map(({ visitAt }) => visitAt)]; };
  assert.deepEqual(await read(), [1, MORNING, MORNING - HOUR, null]);
  clock.t += 1;
  assert.deepEqual(await read(), [0, MORNING, MORNING - HOUR, null]);
});
test('two thousand bees at most are told, and every one is counted', async () => {
  const { signIn, report, database } = await setup();
  await database.query("INSERT INTO hive (secret_hash, pseudo) SELECT 'hash ' || n, 'Abeille ' || n FROM generate_series(1, 2001) AS n");
  await database.query("INSERT INTO bee (hive, sister, town, line_version, phase, s, t, stage, energy) SELECT id, 1, 'lyon', 1, 'resting', 0, $1::bigint + id, 0, 100 FROM hive", [MORNING - DAY]);
  const { bees, counts } = await report(await signIn());
  assert.deepEqual([counts.total, counts.resting, bees.length, bees[0].pseudo, bees.at(-1)!.pseudo], [2001, 2001, BEES, 'Abeille 2001', 'Abeille 2']);
});
test('one bee: where she was for two days, what she found and wears, and the air around her', async () => {
  const { signIn, bee, clock, store, world, call } = await setup(), cookie = await signIn(), hive = (await world.create('a', 'Miellette', 'lyon'))!; // the first bee of the first hive: both are number 1
  const first = await bee(cookie, hive);
  assert.deepEqual([first.stage, first.speed, first.weather, first.trace, first.finds, first.outfit, first.flown], [0, 0, null, [], [], ['pot'], false]); // no weather was ever asked for: it is not said to be calm
  await world.depart(hive, 1, 'v2'); clock.t += 30 * MINUTE; await world.tick();
  const { id } = (await store.bee(hive))!;
  await store.addSample(id, { t: MORNING - 2 * DAY, s: 0, speed: 25, weather: CALM });
  await store.addFind(hive, id, { item: 'acc-bob', t: clock.t, s: 5000, speed: 25, weather: CALM, place: 'Lyon' }, 10);
  await store.wear(hive, 1, ['acc-bob']);
  const { trace, finds, outfit, weather, speed, stage, energy, pseudo, phase, halt, s } = await bee(cookie, hive);
  assert.deepEqual([pseudo, phase, halt, stage, energy, outfit, finds], ['Miellette', 'flying', 'Village 2', 1, 100, ['acc-bob'], [{ item: 'acc-bob', t: clock.t, place: 'Lyon' }]]);
  assert.deepEqual([trace.length, trace[0].t, trace[0].s], [7, MORNING, 0]); // take-off, then each five minutes; not the one of two days ago
  assert.ok(weather!.windSpeed > 0 && speed > 5 && speed < 25 && s > trace.at(-1)!.s, `${speed}`); // against the wind
  for (const unknown of ['99', '999999999']) assert.deepEqual([(await call(`GET /api/admin/bees/${unknown}`, undefined, cookie)).status], [404]);
  for (const wrong of ['0', 'x', '1%20', '-1', '9999999999']) assert.equal((await call(`GET /api/admin/bees/${wrong}`, undefined, cookie)).status, 404);
});
test('a hive with several bees: each one has her own card, with her own journey, her finds and her outfit', async () => {
  const { signIn, bee, report, store } = await setup(), hive = await store.addHive('a', 'Miellette', { town: 'lyon', outfit: ['hat'] }, 1, { ...newborn, s: 40_000, stage: 1 });
  await store.addBee(hive, { town: 'lille', outfit: ['pot'] }, 1, { ...newborn, s: 60_000, stage: 3, wokenAt: MORNING });
  await store.addFind(hive, (await store.bee(hive, 2))!.id, { item: 'acc-bob', t: MORNING, s: 5000, speed: 25, weather: CALM, place: 'Lille' }, 0);
  const cookie = await signIn(), { bees } = await report(cookie), cards = await Promise.all(bees.map(({ id }) => bee(cookie, id)));
  assert.deepEqual(cards.map(one => [one.hive, one.town, one.sister, one.stage, one.outfit, one.halt, one.finds.length]), [[hive, 'lille', 2, 3, ['pot'], 'Village 2', 1], [hive, 'lyon', 1, 1, ['hat'], 'Village 2', 0]]);
});
test('a bee that arrived on a journey since taken away still has her card', async () => {
  const { signIn, bee, report, store } = await setup();
  await store.addHive('a', 'Miellette', { town: 'gone', outfit: [] }, 1, { ...newborn, phase: 'arrived', s: 99_000, stage: 1, wokenAt: MORNING });
  const cookie = await signIn(), [{ id, halt }] = (await report(cookie)).bees, { weather, speed } = await bee(cookie, id);
  assert.deepEqual([halt, weather, speed], [null, null, 0]);
});
test('the gauge of a bee at rest is the one of now, not the one she landed with', async () => {
  const { signIn, bee, clock, store } = await setup(), hive = await store.addHive('a', 'Miellette', born, 1, { ...newborn, s: 40_000, stage: 1, energy: 20 }), gauge = async () => { const { energy, since, halt } = await bee(await signIn(), hive); return [energy, since, halt]; };
  clock.t += 3 * HOUR;
  assert.deepEqual(await gauge(), [50, MORNING, 'Village 2']);
  clock.t += 6 * HOUR;
  assert.deepEqual(await gauge(), [100, MORNING, 'Village 2']);
  assert.equal((await store.bee(hive))!.flight.energy, 20);
});
test('to read the panel writes nothing', async () => {
  const { signIn, bee, report, call, clock, store, world, database } = await setup(), hive = (await world.create('a', 'Miellette', 'lyon'))!, cookie = await signIn();
  await world.depart(hive, 1, 'v5'); clock.t += HOUR;
  const all = async () => Promise.all(['hive', 'bee', 'sample', 'event', 'stage', 'find', 'encounter', 'card', 'owned', 'scene', 'talk', 'tally'].map(table => database.query(`SELECT * FROM ${table}`))), before = await all();
  await report(cookie); await bee(cookie, hive); await call('GET /api/admin/coverage', undefined, cookie);
  assert.deepEqual(await all(), before);
  assert.equal((await store.bee(hive))!.flight.t, MORNING);
});
test('the coverage: each line that has tiles, by the towns at its ends, and what all of it weighs', async () => {
  const { call, signIn } = await setup(), told = JSON.parse((await call('GET /api/admin/coverage', undefined, await signIn())).text), one = told.lines.find(({ id }: { id: string }) => id === 'lyon-valensole');
  assert.deepEqual([one.from, one.to, Math.round(one.km), one.tiles.length], ['Lyon', 'Valensole', 316, 1037]);
  assert.ok(one.tiles.every((key: string) => /^\d+_\d+$/.test(key)));
  assert.ok(told.tiles >= 1037 && told.far >= 178 && told.bytes > 80e6);
});
test('two lines that share a tile count it once, and a folder without tiles is no line yet', () => {
  const data = join(root, 'referentiel'), write = (file: string, content: unknown) => { mkdirSync(join(data, file, '..'), { recursive: true }); writeFileSync(join(data, file), JSON.stringify(content)); };
  const place = (name: string, s: number, at: number) => ({ kind: 'commune', name, s, at });
  for (const [id, tiles, far] of [['a-b', ['1_1', '1_2'], ['0_0']], ['b-c', ['1_2'], ['0_0']]] as const) {
    write(`lignes/${id}/carreaux.json`, { tiles: Object.fromEntries(tiles.map(key => [key, 'x'])), far: Object.fromEntries(far.map(key => [key, 'x'])) });
    write(`lignes/${id}/ligne.json`, { length: 2000 }); write(`lignes/${id}/lieux.json`, [{ kind: 'water', name: 'x', s: 0, at: 0 }, place(id[0], 0, 0), place(id[2], 900, 2000), place('between', 950, 1000)]);
  }
  write('lignes/c-d/trace.json', {}); write('lignes/noeuds.json', {});
  for (const file of ['carreaux/1_1', 'carreaux/1_2', 'lointain/0_0']) write(`${file}.json`, 'abc'); // five bytes each
  assert.deepEqual(coverageOf(data), { lines: [{ id: 'a-b', from: 'a', to: 'b', km: 2, tiles: ['1_1', '1_2'] }, { id: 'b-c', from: 'b', to: 'c', km: 2, tiles: ['1_2'] }], tiles: 2, far: 1, bytes: 15 });
});
test('neither a number, nor its hash, nor the key, nor an address of a player is in an answer', async () => {
  const { call, signIn, clock } = await setup({ front: '127.0.0.1' }), from = { 'X-Forwarded-For': '203.0.113.7' };
  const made = await call('POST /api/hive', { pseudo: 'Miellette', town: 'lyon' }, from), { secret } = JSON.parse(made.text);
  await call('POST /api/bees/1/depart', { village: 'v1' }, { ...from, Cookie: made.set!.split(';')[0] });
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
  const hive = (await world.create('hash', 'Miellette', 'lyon'))!;
  await world.depart(hive, 1, 'v5');
  assert.deepEqual(await weather(), { readAt: MORNING, failingSince: null });
  sky.down = true; clock.t += 4 * HOUR; await world.tick();
  const broken = clock.t;
  clock.t += 10 * MINUTE; await world.tick();
  assert.deepEqual(await weather(), { readAt: MORNING, failingSince: broken });
  sky.down = false; clock.t += 10 * MINUTE; await world.tick();
  assert.deepEqual(await weather(), { readAt: clock.t, failingSince: null });
});
test('by day in France: thirty of them, none twice when the clocks change, and what is older is left out', () => {
  const t = Date.parse('2026-10-25T22:30Z'), days = perDay([t, t - 24 * HOUR, Date.parse('2026-10-24T22:30Z'), t - 40 * DAY], t); // 23 h 30, at the end of a day of 25 hours
  assert.deepEqual([days.length, new Set(days.map(({ day }) => day)).size, days[0].day], [30, 30, '2026-09-26']);
  assert.deepEqual(days.filter(({ count }) => count), [{ day: '2026-10-25', count: 3 }]);
});
test('a line of the journal says whether it was a fault', async () => {
  const { signIn, report } = await setup(), cookie = await signIn();
  note('all is well'); note('disk full', console.error);
  assert.deepEqual((await report(cookie)).server.log.slice(-2).map(({ text, error }) => [text, error]), [['all is well', false], ['disk full', true]]);
});
test('addresses are masked, and what only looks like one stays', () => {
  for (const address of ['203.0.113.7', '203.0.113.7:4711', '::ffff:203.0.113.7', '::1', '2001:db8::1', '2001:DB8:0:7:1:2:3:4', 'fe80::1']) assert.equal(maskAddresses(`from ${address}, twice ${address}`), 'from [address], twice [address]', address);
  assert.equal(maskAddresses('seen:2001:db8::1'), 'seen[address]');
  for (const text of ['weather 44.9,4.9: HTTP 429', 'at file:///srv/serveur/http.ts:120:11', 'tick, hive 12: at 12:34:56', 'node 22.23.5']) assert.equal(maskAddresses(text), text);
});
