import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import test, { after, mock } from 'node:test';
import catalogue from '../referentiel/accessoires.json' with { type: 'json' };
import type { Accessory, Find, Glimmer, LogLine, StageSheet, State } from '../commun/api.ts';
import { FRESH } from '../commun/draws.ts';
import type { Line, Place, Spot } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM } from '../commun/weather.ts';
import { createAdmin } from './admin.ts';
import { createHttp } from './http.ts';
import { secretHash } from './secret.ts';
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const PEPPER = 'a pepper for the tests, long enough', KEY = 'a key for the tests, long enough', MORNING = Date.parse('2026-06-21T07:52Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const spots: Spot[] = Array.from({ length: 460 }, (_, i) => ({ id: `tree-${i}`, s: i * 500, x: 0, y: 0, z: 0, kind: 'tree' }));
const commune = (name: string, s: number): Place => ({ kind: 'commune', name, s, at: s, offset: 0, department: '69' }) as Place;
// More towns than bees can arrive in a month: a wheel gives a card, never an object.
const towns = Array.from({ length: 40 }, (_, i): Town => ({ id: i ? `town-${i}` : 'lyon', name: `Town ${i}`, tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: 'Test', item: `pet-${i}`, open: true }));
const PILOTS = ['acc-canotier', 'acc-masque-concombre', 'acc-sac-a-dos', 'acc-ordinateur', 'acc-botte'];

type Reply<T> = { status: number; body: T; cookie: string };
/** `chance`: what the next draws of the server give, 0.2 for an object. `slow`: the instant when the weather answers. */
async function setup({ t = MORNING, on = spots } = {}) {
  const clock = { t, set: (to: number) => { clock.t = to; } }, now = () => clock.t, chance = { is: 0.2 }, slow = { until: 0 }, store = await openStore(await freshDatabase());
  const source = async (cell: string) => (clock.t = Math.max(clock.t, slow.until), { cell, start: Math.floor(clock.t / HOUR - 240) * HOUR, hours: Array.from({ length: 288 }, () => CALM) });
  const world = await createWorld({ store, source, now, random: () => chance.is, journeys: sameWay(towns, line, villagesEvery(line, 20_000), { places: [commune('Lyon', 0), commune('Vienne', 20_000)], spots: on }), towns, accessories: catalogue as Accessory[] });
  const admin = createAdmin({ key: KEY, now, store, world, journeys: new Map(), build: null });
  const server = createHttp({ store, world, pepper: PEPPER, now, admin }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const { port } = server.address() as AddressInfo;
  async function call<T = { error: string }>(method: string, path: string, cookie = '', body?: unknown): Promise<Reply<T>> {
    const response = await fetch(`http://127.0.0.1:${port}/api/${path}`, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json', Origin: `http://127.0.0.1:${port}` }, body: body === undefined ? undefined : JSON.stringify(body) }), text = await response.text();
    return { status: response.status, body: text ? JSON.parse(text) : null, cookie: response.headers.get('set-cookie')?.split(';')[0] ?? '' };
  }
  /** A player and her hive, who has what every hive of before the collection had: the pilots are what is left to find. `sister` sends another bee, and looks at her. */
  async function player() {
    const { cookie, body: { secret } } = await call<{ secret: string }>('POST', 'hive', '', { pseudo: 'Miellette', town: 'lyon' }), hive = (await store.hiveOf(secretHash(secret, PEPPER)))!;
    for (const { id } of catalogue.filter(x => x.model && !PILOTS.includes(x.id))) await store.addItem(hive, id, 'given', 0);
    let rank = 1;
    const state = async () => (await call<State>('GET', `bees/${rank}`, cookie)).body, leave = (village = 'v5') => call<State>('POST', `bees/${rank}/depart`, cookie, { village }); // 100 km: four hours
    /** Ten hours of rest, a full gauge, and the farthest halt in reach. */
    const onwards = async () => { clock.t += 10 * HOUR; return leave((await state()).stops.findLast(stop => stop.inReach)!.id); };
    return {
      cookie, state, leave, onwards,
      /** From halt to halt, to the end of the line. */
      async arrive() { for (let now = await state(); now.flight.phase !== 'arrived'; now = await state()) { if (now.flight.phase === 'flying') clock.t = now.forecast.landsAt; else await onwards(); } },
      sister: async () => { const { body: { sent } } = await call<{ sent: number }>('POST', 'bees', cookie, { town: 'lyon' }); assert.equal(sent, ++rank); },
      presence: async (gestureAgo: unknown = 0) => (await call<{ glimmer: Glimmer | null }>('POST', `bees/${rank}/presence`, cookie, { gestureAgo })).body,
      touch: (id: number | string) => call<Find>('POST', `bees/${rank}/finds/${id}`, cookie), wear: (items: unknown) => call('PUT', `bees/${rank}/outfit`, cookie, { items }),
      trunk: async () => (await call<Find[]>('GET', 'finds', cookie)).body.map(find => find.item),
      get: <T>(path: string) => call<T>('GET', path, cookie),
    };
  }
  const one = await player();
  return { clock, chance, slow, store, world, call, player, ...one };
}
/** In the air, with something ahead. `other`: the player of another hive, in the air before anything is drawn. */
async function flying(options = {}) {
  const game = await setup(options), other = await game.player();
  await game.leave(); await other.leave();
  game.clock.t += MINUTE;
  return { ...game, other, glimmer: (await game.presence()).glimmer! };
}
const energy = async (store: Awaited<ReturnType<typeof setup>>['store'], value?: number) => {
  const { id, flight } = (await store.bee(1))!;
  if (value !== undefined) await store.save(id, { flight: { ...flight, energy: value }, samples: [], events: [] });
  return flight.energy;
};

test('a late request still wins, once', async () => {
  const { clock, touch, trunk, glimmer: { id, item, passesAt } } = await flying();
  clock.set(passesAt + 15_000);
  const given = await touch(id);
  assert.equal(given.status, 200); assert.equal((await touch(id)).status, 409);
  clock.t += 17_000; // the phone lost the first answer, and asks again: too late to take, not to be told
  assert.deepEqual(await touch(id), { ...given, status: 409 });
  clock.t = Date.parse('2026-06-21T22:00Z'); // she has landed
  assert.deepEqual(await touch(id), { ...given, status: 409 });
  assert.equal((await trunk()).filter(i => i === item).length, 1);
});
test('three touches at once: one is given, the others are told so, and she eats once', async () => {
  const { clock, touch, trunk, state, store, glimmer: { id, item, passesAt } } = await flying();
  clock.set(passesAt); await state(); await energy(store, 50); // caught up first: a kilometre costs a point
  const answers = await Promise.all([touch(id), touch(id), touch(id)]);
  assert.deepEqual(answers.map(({ status }) => status).sort(), [200, 409, 409]);
  assert.deepEqual([answers[1].body, answers[2].body], [answers[0].body, answers[0].body]);
  assert.deepEqual([await trunk(), await energy(store), (await store.hive(1)).draws.today], [[item], 60, 1]);
});
test('signals at once from two windows: one draw, and the same object for all', async () => {
  const { clock, leave, presence, store } = await setup();
  await leave(); clock.t += MINUTE;
  const glimmers = await Promise.all(Array.from({ length: 5 }, () => presence()));
  assert.equal(new Set(glimmers.map(({ glimmer }) => glimmer?.id)).size, 1);
  assert.deepEqual([(await store.encounters(1)).length, (await store.hive(1)).draws.today], [1, 0]);
});
test('a touch counts from when it was asked, however long the weather takes', async () => {
  const { clock, slow, leave, presence, touch } = await setup();
  await leave();
  clock.t += 3 * HOUR - 30_000; // the forecast is read again every three hours: after the signal, and before the touch
  const { id, passesAt } = (await presence()).glimmer!;
  clock.set(passesAt); slow.until = passesAt + 25_000;
  const { status, body } = await touch(id);
  assert.deepEqual([status, body.t, clock.t], [200, passesAt, slow.until]);
});
test('one missed, another comes the same day; one caught, nothing more until the next', async () => {
  const { clock, touch, presence, leave, store, glimmer } = await flying(), today = async () => (await store.hive(1)).draws.today;
  clock.set(glimmer.passesAt + 21_000);
  assert.deepEqual([(await touch(glimmer.id)).status, await today()], [410, 0]);
  clock.t += 31 * MINUTE;
  const second = (await presence()).glimmer!;
  assert.notEqual(second.id, glimmer.id);
  clock.set(second.passesAt);
  assert.deepEqual([(await touch(second.id)).status, await today()], [200, 1]);
  for (let i = 0; i < 4; i++) { clock.t += 31 * MINUTE; assert.equal((await presence()).glimmer, null); } // she still flies
  assert.equal((await store.hive(1)).draws.lastDraw, clock.t);
  clock.t = MORNING + DAY; await leave('v7'); clock.t += MINUTE;
  assert.notEqual((await presence()).glimmer, null);
});
test('no draw while she rests', async () => {
  const { presence, store, clock, leave } = await setup();
  assert.equal((await presence()).glimmer, null);
  assert.deepEqual((await store.hive(1)).draws, FRESH); // nor is it spent
  await leave(); clock.t += MINUTE;
  assert.notEqual((await presence()).glimmer, null);
  clock.t = Date.parse('2026-06-21T22:00Z');
  assert.equal((await presence()).glimmer, null);
});
test('never the same object twice, then nothing left', { timeout: 60_000 }, async () => {
  const game = await setup(), found: string[] = [];
  game.store.saveWeather = async () => {}; // read thousands of times in this month, and never asked back: half of the time of the test
  for (let until = MORNING + 30 * DAY; game.clock.t < until;) {
    const { phase } = (await game.state()).flight;
    if (phase === 'arrived') await game.sister();
    if (phase !== 'flying') await game.onwards();
    game.clock.t += 31 * MINUTE;
    const { glimmer } = await game.presence();
    if (!glimmer) continue;
    game.clock.t = glimmer.passesAt;
    assert.equal((await game.touch(glimmer.id)).status, 200);
    found.push(glimmer.item);
    if (found.length === 5) until = game.clock.t + 3 * DAY; // three more mornings, and nothing left to find
  }
  assert.equal(found.length, 5); assert.equal(new Set(found).size, 5);
  assert.deepEqual([found.toSorted(), (await game.trunk()).toSorted()], [PILOTS.toSorted(), PILOTS.toSorted()]);
  assert.ok((await game.state()).sister > 1); // several bees took part in it
});
test('she cannot wear what the hive does not own', async () => {
  const { wear, state } = await setup();
  assert.equal((await wear(['acc-canotier'])).status, 403);
  assert.deepEqual((await state()).outfit, ['pet-0']);
});
test('she wears what the hive owns, given or found, and her sister too', async () => {
  const { clock, touch, wear, state, arrive, sister, glimmer: { id, item, passesAt } } = await flying();
  assert.equal(item, PILOTS[Math.floor(0.2 * 5)]);
  clock.set(passesAt); await touch(id);
  assert.equal((await wear([item, 'acc-bob'])).status, 204);
  const worn = (await state()).outfit;
  assert.deepEqual(worn, [item, 'acc-bob']);
  await arrive();
  await sister();
  assert.deepEqual([(await state()).outfit, (await wear(worn)).status, (await state()).outfit], [['pet-0'], 204, worn]);
});
test('an outfit is checked at the door', async () => {
  const { wear, call, cookie, state } = await setup();
  for (const items of [undefined, null, 'acc-bob', { 0: 'acc-bob' }, ['nothing-like-this'], [7], [null], ['__proto__'], ['acc-bob', 'acc-bob'], ['acc-bob', 'acc-casquette'], Array(300).fill('acc-bob')]) {
    const { status, body } = await wear(items);
    assert.deepEqual([status, body.error], [400, 'bad-outfit'], JSON.stringify(items));
  }
  assert.equal((await call('PUT', 'bees/1/outfit', cookie, Array(3000).fill(7))).status, 413);
  assert.deepEqual((await state()).outfit, ['pet-0']);
});
test('a signal is checked too', async () => {
  const { call, cookie } = await flying();
  for (const gestureAgo of [undefined, null, '0', -1, [0]]) assert.deepEqual((await call('POST', 'bees/1/presence', cookie, { gestureAgo })), { status: 400, body: { error: 'bad-presence' }, cookie: '' });
});
test('the same object waits from one signal to the next, and nothing once it is found or behind her', async () => {
  const { clock, touch, presence, glimmer } = await flying();
  clock.t += 10_000;
  const again = (await presence()).glimmer!;
  assert.deepEqual([again.id, again.item, again.spot], [glimmer.id, glimmer.item, glimmer.spot]);
  assert.ok(Math.abs(again.passesAt - glimmer.passesAt) < 1000);
  assert.ok(spots.some(spot => spot.id === glimmer.spot.id && spot.x === glimmer.spot.x));
  clock.set(glimmer.passesAt); await touch(glimmer.id);
  assert.equal((await presence()).glimmer, null);
  const other = await flying();
  other.clock.set(other.glimmer.passesAt + 21_000);
  assert.equal((await other.presence()).glimmer, null);
});
test('too early, too late, never drawn, or another hive\'s: the same answer', async () => {
  const { clock, touch, other, trunk, glimmer: { id, passesAt } } = await flying();
  const refused = { status: 410, body: { error: 'out-of-reach' }, cookie: '' };
  clock.set(passesAt - 31_000); assert.deepEqual(await touch(id), refused);
  clock.set(passesAt); assert.deepEqual([await other.touch(id), await touch(id + 1)], [refused, refused]);
  clock.set(passesAt + 21_000); assert.deepEqual(await touch(id), refused);
  assert.deepEqual([await trunk(), (await touch('0')).status, (await touch('1x')).status], [[], 404, 404]);
});
test('each hive has its own finds and its own outfit, and no route gives or changes those of another', async () => {
  const { clock, touch, wear, other, state, trunk, glimmer: { id, passesAt, item } } = await flying();
  await other.wear(['acc-bob']);
  clock.set(passesAt); await touch(id); await wear([item]);
  assert.deepEqual([await trunk(), await other.trunk(), (await state()).outfit, (await other.state()).outfit], [[item], [], [item], ['acc-bob']]);
  assert.deepEqual([(await other.touch(id)).status, (await other.wear([item])).status, await other.trunk()], [410, 403, []]);
});
test('none of these routes opens without the cookie of a hive, not even to the maintainer, whose panel stays closed to players', async () => {
  const { call, cookie } = await flying(), { cookie: session } = await call('POST', 'admin/session', '', { key: KEY });
  assert.match(session, /^admin=/);
  for (const [method, path, body] of [['POST', 'bees/1/presence', { gestureAgo: 0 }], ['POST', 'bees/1/finds/1'], ['GET', 'finds'], ['PUT', 'bees/1/outfit', { items: [] }]] as const) {
    for (const who of ['', session, 'hive=1234567890123456']) assert.deepEqual([(await call(method, path, who, body)).status], [401], `${path} ${who}`);
  }
  assert.deepEqual([(await call('GET', 'admin/report', cookie)).status, (await call('GET', 'admin/report', session)).status], [401, 200]);
});
test('no answer and no line of the log carries a number, its hash or an address', async () => {
  const lines: string[] = [], logs = (['log', 'error'] as const).map(kind => mock.method(console, kind, (...text: unknown[]) => { lines.push(text.join(' ')); }));
  const { clock, get, call, cookie, glimmer: { id, passesAt } } = await flying(), { secret } = (await get<{ secret: string }>('secret')).body;
  clock.set(passesAt);
  const answers = [];
  for (const [method, path, body] of [['POST', 'bees/1/presence', { gestureAgo: 0 }], ['POST', `bees/1/finds/${id}`], ['POST', `bees/1/finds/${id}`], ['GET', 'finds'], ['PUT', 'bees/1/outfit', { items: ['acc-bob'] }], ['PUT', 'bees/1/outfit', { items: ['nope'] }], ['GET', 'bees/1'], ['GET', 'player'], ['GET', 'state']] as const) answers.push(JSON.stringify(await call(method, path, cookie, body)));
  logs.forEach(log => log.mock.restore());
  assert.doesNotMatch([...answers, ...lines].join('\n'), new RegExp(`${secret}|[\\da-f]{64}|127\\.0\\.0\\.1|"hive"`));
});
test('taking an object gives 10 of energy, 100 at most, once', async () => {
  const { clock, touch, state, store, glimmer: { id, passesAt } } = await flying();
  clock.set(passesAt); await state(); await energy(store, 85);
  await touch(id); assert.equal(await energy(store), 95);
  await touch(id); assert.equal(await energy(store), 95);
  const full = await flying();
  full.clock.set(full.glimmer.passesAt); await full.state(); await energy(full.store, 95); await full.touch(full.glimmer.id);
  assert.equal(await energy(full.store), 100);
});
test('the stamp says where and when, and the trunk keeps it', async () => {
  const { clock, touch, get, glimmer: { id, item, passesAt, spot } } = await flying();
  clock.set(Math.round(passesAt));
  const { body } = await touch(id);
  assert.deepEqual({ ...body, s: Math.round(body.s) }, { t: clock.t, s: spot.s, speed: 25, weather: CALM, item, place: 'Lyon' });
  assert.deepEqual((await get<Find[]>('finds')).body, [body]);
});
test('what she found is on the sheet of the stage and in the logbook, and takes a slot, minutes after the take-off', async () => {
  const { clock, touch, get, leave, arrive, sister, glimmer } = await flying();
  clock.set(glimmer.passesAt);
  const { body: find } = await touch(glimmer.id);
  clock.set(Date.parse('2026-06-21T22:00Z'));
  const { body: sheet } = await get<StageSheet>('bees/1/stages/1'), slot = sheet.moments.find(m => m.slot === 'find');
  assert.deepEqual([sheet.finds, slot?.t, slot?.s], [[find], find.t, find.s]);
  assert.ok(!('item' in slot!));
  const { item, place, ...sample } = find;
  assert.deepEqual((await get<LogLine[]>('bees/1/log')).body.filter(x => x.kind === 'find'), [{ kind: 'find', t: find.t, stage: 1, name: item, sample }]);
  assert.equal(place, 'Lyon');
  await arrive(); await sister(); await leave(); clock.t += 5 * HOUR;
  assert.deepEqual((await get<StageSheet>('bees/2/stages/1')).body.finds, []); // her sister found nothing
});
test('a draw that gives nothing leaves nothing in the database', async () => {
  const { clock, chance, leave, presence, store } = await flying();
  clock.t = MORNING + DAY; await leave('v7'); clock.t += MINUTE; // the object of the day is to be had again: only the draw says no
  chance.is = 0.5;
  assert.deepEqual(await presence(), { glimmer: null });
  const { empty, today, lastDraw } = (await store.hive(1)).draws;
  assert.deepEqual([empty, today, lastDraw, (await store.encounters(1)).map(e => e.kind)], [1, 0, clock.t, ['object']]);
});
test('an ambush drawn before the villages waits for nobody', async () => {
  const { clock, leave, presence, state, store } = await setup();
  await leave(); clock.t += MINUTE;
  await store.saveDraws(1, 1, { ...FRESH, lastDraw: clock.t, lastSeen: clock.t }, { t: clock.t, kind: 'ambush', item: null, spot: null });
  assert.deepEqual(await presence(), { glimmer: null });
  assert.deepEqual([(await state()).flight.phase, (await store.encounters(1)).map(e => e.kind)], ['flying', ['ambush']]);
});
test('with no spot ahead nothing appears, and the first object is not lost', async () => {
  const { store, glimmer } = await flying({ on: [] });
  const { lastDraw, today, empty } = (await store.hive(1)).draws;
  assert.deepEqual([glimmer, lastDraw, today, empty, await store.encounters(1)], [null, null, 0, 1, []]);
});
test('what waited on a stage that is over waits no more, even further on her way', async () => {
  const { clock, chance, leave, state, presence, touch, store } = await setup({ t: Date.parse('2026-06-21T14:00Z') });
  await leave('v4'); clock.t += MINUTE;
  await store.saveDraws(1, 1, { ...FRESH, lastDraw: clock.t, lastSeen: clock.t }, { t: clock.t, kind: 'object', item: PILOTS[0], spot: 'tree-400' }); // further than she was sent
  const { id } = (await presence()).glimmer!;
  clock.t = Date.parse('2026-06-22T06:00Z'); await leave('v9'); clock.t += MINUTE; chance.is = 0.9;
  const { phase, stage, s } = (await state()).flight;
  assert.deepEqual([phase, stage, s < 200_000], ['flying', 2, true]);
  assert.deepEqual([(await presence()).glimmer, (await touch(id)).status], [null, 410]);
});
test('nothing appears that would still be in reach when her flight ends', async () => {
  const last = async (seconds: number) => {
    const { leave, clock, presence } = await setup({ on: [{ ...spots[0], s: 100_000 - seconds * 25 / 3.6 }] }), { body } = await leave();
    clock.t = Math.round(body.forecast.landsAt - 150_000);
    return (await presence()).glimmer;
  };
  assert.deepEqual([(await last(30))?.spot.id, await last(10)], ['tree-0', null]);
});
test('the object of the day is for the hive: a sister does not start again', async () => {
  const { clock, touch, sister, leave, presence, store, glimmer } = await flying();
  clock.set(glimmer.passesAt); await touch(glimmer.id);
  const { id, flight } = (await store.bee(1))!;
  await store.save(id, { flight: { ...flight, phase: 'arrived', s: line.length, t: clock.t, destination: null }, samples: [], events: [] }); // the same day
  await sister(); await leave(); clock.t += 31 * MINUTE;
  assert.deepEqual(await presence(), { glimmer: null });
  const { today, empty, lastDraw } = (await store.hive(1)).draws;
  assert.deepEqual([today, empty, lastDraw], [1, 1, clock.t]); // a draw was due, and there is no second object
});
test('an object found by one bee stays with the hive when her sister leaves', async () => {
  const { clock, touch, arrive, sister, trunk, glimmer } = await flying();
  clock.set(glimmer.passesAt); await touch(glimmer.id);
  await arrive();
  await sister();
  assert.deepEqual(await trunk(), [glimmer.item]);
});

test('whatever can be found may lie anywhere on the line', () => {
  const SOMEWHERE = ['france', 'seasons', 'weather', 'night', 'nature']; // the families that the rules tie to a place, a season, a sky or an hour
  assert.deepEqual(catalogue.filter(x => PILOTS.includes(x.id) && SOMEWHERE.includes(x.family)), []); // the day one is, the draw has to look at where she is
  assert.equal(new Set(catalogue.map(x => x.id)).size, 200);
  assert.deepEqual([catalogue.filter(x => x.model).length, catalogue.filter(x => x.model && PILOTS.includes(x.id)).length], [83, 5]);
});
