import assert from 'node:assert/strict';
import { once } from 'node:events';
import type { AddressInfo } from 'node:net';
import test, { after, mock } from 'node:test';
import type { LogLine, StageSheet, State } from '../commun/api.ts';
import type { FlightEvent, Sample } from '../commun/flight.ts';
import type { Line, Place } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM, type Weather } from '../commun/weather.ts';
import realLine from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import realPlaces from '../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import { createHttp } from './http.ts';
import { stagesOf, writeLog, writeSheet } from './stage.ts';
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const PEPPER = 'a pepper for the tests, long enough', NOON = Date.parse('2026-06-21T12:00Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 100, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 500_000, points: [end(0, 4.832, 45.7578), end(500_000, 5.98, 43.84)] };
const town = (name: string, s: number, population: number, department = '69'): Place => ({ s, at: s + 500, kind: 'commune', name, population, department });
const places = [town('Lyon', 0, 500_000), town('Vienne', 25_000, 31_000, '38'), town('Hameau', 60_000, 400, '38'), town('Valence', 100_000, 64_000, '26')];

const TOWNS: Town[] = [{ id: 'lyon', name: 'Lyon', tier: 'main', lon: 4.832, lat: 45.7578, region: '84', bee: 'Test', item: 'pot', open: true }];
const born = { town: 'lyon', outfit: [] };

async function setup() {
  const clock = { t: NOON }, now = () => clock.t, db = await freshDatabase(), store = await openStore(db), sky = { of: (_: number): Partial<Weather> => ({}) };
  const source = async (cell: string) => { const from = Math.floor(clock.t / HOUR - 240); return { cell, start: from * HOUR, hours: Array.from({ length: 288 }, (_, i) => ({ ...CALM, ...sky.of((from + i) * HOUR) })) }; };
  const world = await createWorld({ store, source, now, random: Math.random, journeys: sameWay(TOWNS, line, villagesEvery(line, 100_000), { places }), towns: TOWNS });
  const server = createHttp({ store, world, pepper: PEPPER, now }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  const { port } = server.address() as AddressInfo;
  const call = async <T = { error: string }>(method: string, path: string, cookie = '', body?: unknown) => {
    const response = await fetch(`http://127.0.0.1:${port}/api/${path}`, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined }), text = await response.text();
    return { status: response.status, text, body: JSON.parse(text) as T, cookie: response.headers.get('set-cookie')?.split(';')[0] ?? '' };
  };
  /** A hive of its own: `get` and `leave` are asked with its cookie. */
  const hive = async (pseudo: string) => {
    const { cookie, body: { secret } } = await call<{ secret: string }>('POST', 'hive', '', { pseudo, town: 'lyon' });
    let rank = 1; // the last bee she sent
    return { secret, cookie, get: <T = { error: string }>(path = '') => call<T>('GET', `bees/${rank}${path && `/${path}`}`, cookie), leave: (village = 'v1') => call<State>('POST', `bees/${rank}/depart`, cookie, { village }), sister: async () => { const { body: { sent } } = await call<{ sent: number }>('POST', 'bees', cookie, { town: 'lyon' }); return rank = sent; } };
  };
  return { clock, db, store, world, sky, call, hive };
}

test('a sheet comes when she lands, and says what the stage was', async () => {
  const { clock, hive } = await setup(), { get, leave } = await hive('Miellette');
  assert.deepEqual([(await get('stages/1')).status, (await get('stages/1')).body], [404, { error: 'no-sheet' }]); // never flown
  await leave(); clock.t += HOUR;
  assert.equal((await get('stages/1')).status, 404); // she flies
  clock.t += 12 * HOUR;
  const { status, body } = await get<StageSheet>('stages/1'), { flight } = (await get<State>()).body;
  assert.deepEqual([status, body.title, body.wokenAt, body.finds], [200, { stage: 1, from: 'Village 0', to: 'Village 1' }, NOON, []]);
  assert.ok(Math.abs(body.km - flight.s / 1000) < 1e-6 && Math.abs(body.hours - body.km / 25) < 0.01);
  assert.deepEqual([+body.average.toFixed(1), body.max, body.wind], [25, 25, 0]);
  assert.deepEqual([body.moments.at(-1)!.slot, body.moments.at(-1)!.s, body.moments[0].slot, body.moments[0].t], ['landing', flight.s, 'wake', NOON]);
  assert.equal(body.moments.find(m => m.slot === 'place')!.place, 'Vienne'); // she lands short of the middle of Valence
});
test('a rest day has no sheet, and neither has a number that is not a stage', async () => {
  const { clock, hive } = await setup(), { get, leave } = await hive('Miellette');
  await leave(); clock.t += 2 * DAY;
  assert.equal((await get('stages/1')).status, 200);
  for (const n of ['2', '0', '-1', '1.5', 'x', '', '1/2', '99999999999']) assert.equal((await get(`stages/${n}`)).status, 404, n);
  await leave('v2'); clock.t += 12 * HOUR;
  const { body } = await get<StageSheet>('stages/2');
  assert.deepEqual([body.title.stage, body.title.from], [2, 'Village 1']);
  assert.ok(body.moments[0].t >= NOON + 2 * DAY); // nothing of the first stage
});
test('a sheet never changes, whatever the server learns later', async () => {
  const { clock, db, sky, hive } = await setup(), { get, leave } = await hive('Miellette');
  sky.of = t => ({ code: t >= NOON + 3 * HOUR && t < NOON + 5 * HOUR ? 61 : 1 });
  await leave(); clock.t += 12 * HOUR;
  const first = await get<StageSheet>('stages/1');
  assert.ok(first.body.moments.some(m => m.slot === 'sky' && m.weather.code === 61));
  sky.of = () => ({ code: 61 }); clock.t += 3 * DAY; // rain is the usual sky now
  await (await hive('Butineuse')).get(); // born at the start of the line: the cells flown over are read again
  assert.equal((await get('stages/1')).text, first.text);
  await db.query('DELETE FROM stage');
  assert.notEqual((await get('stages/1')).text, first.text); // written again today, it would be another one
});
test('the sheet is written by the tick that lands her, with the hours known then, and no hour after her landing', async () => {
  const { clock, store, world, sky, hive } = await setup(), { leave } = await hive('Miellette');
  sky.of = t => ({ code: t > NOON + 5 * HOUR || (t > NOON + HOUR && t < NOON + 3 * HOUR) ? 61 : 1 }); // forty hours of rain are forecast behind her landing, at four
  await leave(); clock.t += 12 * HOUR; await world.tick();
  const sheet = (await store.sheet((await store.bee(1))!.id, 1))!, rain = sheet.moments.find(m => m.slot === 'sky')!;
  assert.ok(rain.note > 9.8, String(rain.note)); // two hours out of the 240 before
});
test('a sheet that fails does not hold back her flight, and is written when it is asked for', async () => {
  const log = mock.method(console, 'error', () => {}), { clock, db, store, world, hive } = await setup(), { get, leave } = await hive('Miellette'), { id } = (await store.bee(1))!;
  await db.query('ALTER TABLE stage ADD CONSTRAINT broken CHECK (false)');
  await leave(); clock.t += 12 * HOUR; await world.tick();
  assert.deepEqual([(await store.bee(1))!.flight.phase, await store.sheet(id, 1)], ['resting', null]);
  assert.match(String(log.mock.calls[0].arguments), /sheet, hive 1.*broken/);
  log.mock.restore();
  await db.query('ALTER TABLE stage DROP CONSTRAINT broken');
  assert.equal((await get('stages/1')).status, 200);
  assert.ok(await store.sheet(id, 1));
});

test('a hive reads its own stages and its own logbook, never those of another', async () => {
  const { clock, call, hive } = await setup(), mine = await hive('Miellette'), other = await hive('Butineuse');
  await mine.leave(); clock.t += 3 * HOUR; await other.leave(); clock.t += 12 * HOUR;
  const [a, b] = [await mine.get<StageSheet>('stages/1'), await other.get<StageSheet>('stages/1')];
  assert.deepEqual([a.body.wokenAt, b.body.wokenAt], [NOON, NOON + 3 * HOUR]);
  assert.deepEqual([(await mine.get<LogLine[]>('log')).body[0].t, (await other.get<LogLine[]>('log')).body[0].t], [NOON, NOON + 3 * HOUR]);
  const third = await hive('Dormeuse');
  assert.deepEqual([(await third.get('stages/1')).status, (await third.get('log')).body], [404, []]);
  for (const path of ['bees/1/log', 'bees/1/stages/1']) for (const cookie of ['', 'hive=', `${mine.cookie}x`, `hive=${mine.secret}`]) assert.deepEqual([(await call('GET', path, cookie)).status, (await call('GET', path, cookie)).body], [401, { error: 'no-hive' }], `${path} ${cookie}`);
  for (const { text } of [a, b, await mine.get('log')]) for (const hidden of [mine.secret, other.secret, 'Miellette', 'Butineuse', '127.0.0.1', 'secret', 'hash', 'hive']) assert.ok(!text.includes(hidden), hidden);
});
test('a sister begins with an empty logbook', async () => {
  const { clock, hive } = await setup(), { get, leave, sister } = await hive('Miellette');
  for (const village of ['v1', 'v2', 'v3', 'v4', 'end']) { await leave(village); clock.t += DAY; }
  assert.equal((await get<LogLine[]>('log')).body.findLast(line => line.sample)!.kind, 'arrived'); // then what she won
  assert.equal(await sister(), 2);
  assert.deepEqual([(await get('log')).body, (await get('stages/1')).status], [[], 404]);
});

test('a stage that has no sheet gets one, from what was noted in flight', async () => {
  const { world, store, clock } = await setup(), samples: Sample[] = Array.from({ length: 25 }, (_, i) => ({ t: NOON + i * 5 * MINUTE, s: i * 25_000 / 12, speed: 25, weather: CALM })), last = samples.at(-1)!;
  const flight = { phase: 'resting', s: last.s, t: last.t, stage: 1, wokenAt: NOON, destination: null, free: false, energy: 100 } as const, hive = await store.addHive('hash', 'Miellette', born, 1, flight);
  await store.save((await store.bee(hive))!.id, { flight, samples, events: [{ kind: 'wake', t: NOON, s: 0 }, { kind: 'landed', t: last.t, s: last.s }] });
  clock.t += 10 * HOUR;
  const sheet = (await world.sheet(hive, 1, 1))!;
  assert.deepEqual([sheet.title, sheet.km, sheet.hours, sheet.moments.map(m => m.slot)], [{ stage: 1, from: 'Village 0', to: 'Vienne' }, 50, 2, ['wake', 'highest', 'place', 'middle', 'landing']]);
});

test('no sheet is made up for a journey flown on another line', async () => {
  const { store, world } = await setup(), flight = { phase: 'arrived', s: 50_000, t: NOON - HOUR, stage: 1, wokenAt: NOON - 3 * HOUR, destination: null, free: false, energy: 100 } as const;
  const hive = await store.addHive('old', 'Ancienne', born, 99, flight), { id } = (await store.bee(hive))!;
  await store.save(id, { flight, ...flown({ t: NOON - 3 * HOUR, hours: 2 }) });
  assert.equal(await world.sheet(hive, 1, 1), null);
});

/* ---------- the logbook: pure ---------- */
/** A stage at 25 km/h from kilometre `from`. `sky` and `speed` are given the hour of the flight. */
type Plan = { t?: number; from?: number; hours?: number; sky?: (hour: number) => number; speed?: (hour: number) => number; landed?: boolean };
function flown({ t = NOON, from = 0, hours = 8, sky = () => 1, speed = () => 25, landed = true }: Plan = {}): { samples: Sample[]; events: FlightEvent[] } {
  const samples: Sample[] = [];
  for (let m = 0, s = from; m <= hours * 60; s += speed(m / 60) * 1000 / 12, m += 5) samples.push({ t: t + m * MINUTE, s, speed: speed(m / 60), weather: { ...CALM, code: sky(m / 60) } });
  const last = samples.at(-1)!;
  return { samples, events: [{ kind: 'wake', t, s: from }, ...(landed ? [{ kind: 'landed', t: last.t, s: last.s } as const] : [])] };
}
const journey = (...stages: ReturnType<typeof flown>[]) => stagesOf({ samples: stages.flatMap(x => x.samples), events: stages.flatMap(x => x.events) });
const told = (lines: LogLine[]) => lines.map(({ kind, name }) => (name ? `${kind} ${name}` : kind));

test('the logbook tells a day in order, each line with what she noted there', () => {
  const lines = writeLog(places, [], journey(flown({ sky: h => (h < 6 ? 1 : 61), speed: h => (h === 1.5 ? 48 : 25) })), NOON + 9 * HOUR);
  assert.deepEqual(told(lines), ['wake Lyon', 'department 38', 'city Vienne', 'record Vienne', 'department 26', 'city Valence', 'sky Valence', 'landed Valence']);
  assert.deepEqual(lines.map(l => l.t), lines.map(l => l.t).toSorted((a, b) => a - b));
  for (const { sample, t, stage } of lines) assert.deepEqual([sample!.t, stage], [t, 1]);
  const by = (kind: string) => lines.find(l => l.kind === kind)!.sample!;
  assert.deepEqual([by('department').s, by('city').s, by('record').speed, by('sky').weather.code], [25_000, 25_500, 48, 61]);
});
test('a sheet and the logbook name the villages, or the communes away from them', () => {
  const villages = villagesEvery(line, 25_000), named = (from: number, to: number) => {
    const { samples, events } = flown({ from, hours: 2 });
    samples.at(-1)!.s = to; // she lands at the very metre of a village: the sum of the steps misses it by a hair
    const { title } = writeSheet(line, places, villages, 1, samples, [], () => []);
    return [title.from, title.to, ...told(writeLog(places, villages, stagesOf({ samples, events }), NOON + 2 * HOUR))];
  };
  assert.deepEqual(named(0, 50_000), ['Village 0', 'Village 2', 'wake Village 0', 'city Lyon', 'department 38', 'city Vienne', 'landed Village 2']);
  assert.deepEqual(named(33_333, 83_333), ['Vienne', 'Hameau', 'wake Vienne', 'landed Hameau']);
});
test('the first and last moments of a sheet have the names of its title, those between keep their commune', () => {
  const villages = villagesEvery(line, 25_000), shown = (from: number, to: number) => {
    const { samples } = flown({ from, hours: 2 });
    samples.at(-1)!.s = to; samples[12].s = from + 25_000; // the middle one, at the very metre of a village too
    return writeSheet(line, places, villages, 1, samples, [], () => []).moments.map(m => [m.slot, m.place]);
  };
  const inn = shown(0, 50_000), wild = shown(33_333, 83_333);
  assert.deepEqual([inn[0], inn.at(-1)], [['wake', 'Village 0'], ['landing', 'Village 2']]);
  assert.deepEqual([wild[0], wild.at(-1)], [['wake', 'Vienne'], ['landing', 'Hameau']]);
  assert.deepEqual(inn.find(([slot]) => slot === 'middle'), ['middle', 'Vienne']);
});
test('from a village before the middle of a town, she flies over that town; from one past it, she does not', () => {
  const leaves = (from: number) => told(writeLog(places, [{ id: 'here', s: from, name: 'Here', place: 'Vienne' }], journey(flown({ from, hours: 1, landed: false })), NOON));
  assert.deepEqual(leaves(25_100), ['wake Here', 'city Vienne']); // its inn has its own name: nothing else tells of the town
  assert.deepEqual(leaves(25_600), ['wake Here']);
});
test('while she flies the logbook stops where she is; before her first take-off it is empty', () => {
  assert.deepEqual(told(writeLog(places, [], journey(flown({ hours: 2, landed: false })), NOON + 2 * HOUR)), ['wake Lyon', 'department 38', 'city Vienne']);
  assert.deepEqual(writeLog(places, [], [], NOON), []);
});
test('a town is told once, and not where she has just taken off', () => {
  const twice = [...places, town('Vienne', 28_000, 31_000, '38')].sort((a, b) => a.s - b.s);
  assert.deepEqual(told(writeLog(twice, [], journey(flown({ hours: 2, landed: false })), NOON)).filter(x => x.startsWith('city')), ['city Vienne']);
  assert.ok(!told(writeLog(places, [], journey(flown({ from: 25_100, hours: 1, landed: false })), NOON)).includes('city Vienne'));
});
test('a department is told once in a journey, though the Rhône goes back and forth between two', () => {
  const river = [town('A', 0, 1, '26'), town('B', 10_000, 1, '07'), town('C', 20_000, 1, '26'), town('D', 30_000, 1, '07'), town('E', 40_000, 1, '26')];
  const lines = writeLog(river, [], journey(flown({ hours: 1 }), flown({ t: NOON + DAY, from: 25_000, hours: 1 })), NOON + DAY);
  assert.deepEqual(told(lines).filter(x => x.startsWith('department')), ['department 07']);
});
test('a record is one line a day, over 30 km/h, and only when it beats the days before', () => {
  const at = (top: number, day: number) => flown({ t: NOON + day * DAY, from: 110_000 + day * 40_000, hours: 1, speed: h => (h === 0.5 ? top : 25) });
  const records = (...tops: number[]) => writeLog(places, [], journey(...tops.map(at)), NOON + 9 * DAY).filter(l => l.kind === 'record').map(l => l.sample!.speed);
  assert.deepEqual([records(40, 38, 45), records(30), records(41, 41)], [[40, 45], [], [41]]);
});
test('the days without a flight are one line of rest: not the day she landed, nor the one she leaves, nor today', () => {
  const days = (...at: [number, number]) => writeLog(places, [], journey(flown({ hours: 1 }), ...(at[0] ? [flown({ t: NOON + at[0] * DAY, from: 25_000, hours: 1 })] : [])), NOON + at[1] * DAY).filter(l => l.kind === 'rest').map(l => [l.days, l.sample]);
  assert.deepEqual([days(0, 0), days(0, 1), days(0, 2), days(0, 4), days(1, 1), days(3, 3)], [[], [], [[1, null]], [[3, null]], [], [[2, null]]]);
});
test('an arrived bee does not rest: her journey is over', () => {
  const { samples, events } = flown({ hours: 1 });
  events[1] = { ...events[1], kind: 'arrived' };
  assert.deepEqual(told(writeLog(places, [], stagesOf({ samples, events }), NOON + 9 * DAY)), ['wake Lyon', 'arrived Lyon']);
});
test('twelve lines a day at most: the least peopled towns fall first, then the plainest skies', () => {
  const towns = [town('Lyon', 0, 500_000), ...Array.from({ length: 14 }, (_, i) => town(`T${i}`, 12_000 + i * 12_000, 6_000 + ((i * 5) % 14) * 1_000))];
  const cities = told(writeLog(towns, [], journey(flown()), NOON)).filter(x => x.startsWith('city')).map(x => x.slice(5));
  const biggest = towns.slice(1).sort((a, b) => b.population! - a.population!).slice(0, 11).map(p => p.name).sort();
  assert.deepEqual(cities.toSorted(), biggest);
  const codes = [1, 3, 61, 3, 1, 95, 1, 3], restless = writeLog(towns, [], journey(flown({ sky: h => codes[Math.floor(h * 2) % 8] })), NOON);
  assert.equal(restless.length, 13); // the landing comes on top
  assert.deepEqual([...new Set(told(restless).map(x => x.split(' ')[0]))], ['wake', 'sky', 'landed']);
  assert.equal(restless.filter(l => l.sample!.weather.code === 95 && l.kind === 'sky').length, 2); // both storms are kept
});
test('two stages of one day share its twelve lines', () => {
  const towns = [town('Lyon', 0, 500_000), ...Array.from({ length: 20 }, (_, i) => town(`T${i}`, 5_000 + i * 5_000, 6_000 + i * 1_000))];
  assert.equal(writeLog(towns, [], journey(flown({ hours: 2 }), flown({ t: NOON + 3 * HOUR, from: 50_000, hours: 2 })), NOON).length, 12 + 2);
});
test('a full day still tells every landing and all that it brought', () => {
  const flights = Array.from({ length: 8 }, (_, i) => flown({ t: NOON - 9 * HOUR + i * 75 * MINUTE, from: i * 25_000, hours: 1 })), gains = Array.from({ length: 8 }, (_, i) => ({ kind: 'item' as const, stage: i + 1, name: 'acc-bob', t: null }));
  flights[7].events[1].kind = 'arrived';
  const kinds = told(writeLog([], [], journey(...flights), NOON, gains));
  assert.deepEqual(['landed', 'arrived', 'item acc-bob'].map(kind => kinds.filter(one => one === kind).length), [7, 1, 8]);
});
test('the real line, one long day of June: twelve lines at most, all of them with a name of the line', () => {
  const PLACES = realPlaces as Place[], [stage] = journey(flown({ t: NOON - 8 * HOUR, hours: 12 })), lines = writeLog(PLACES, [], [stage], NOON), names = new Set(PLACES.flatMap(p => [p.name, p.department]));
  assert.ok(lines.length <= 13 && lines.length > 6, String(lines.length));
  for (const { kind, name } of lines) assert.ok(name && names.has(name), `${kind}: ${name}`);
  const { title, km, hours } = writeSheet(realLine as Line, PLACES, [], 1, stage.samples, [], () => []);
  assert.deepEqual([title.from, Math.round(km), hours], ['Lyon', 300, 12]);
});
test('the mean wind is along her way, positive when it pushes, and each minute counts the same', () => {
  const { samples } = flown({ hours: 1 });
  samples.forEach((sample, i) => { sample.weather = { ...CALM, windSpeed: 20, windFrom: i < 6 ? 337 : 157 }; }); // in her back, then in her face
  const both = writeSheet(line, places, [], 1, samples, [], () => []).wind;
  assert.ok(Math.abs(both) < 1e-9, String(both));
  assert.equal(Math.round(writeSheet(line, places, [], 1, samples.slice(0, 7), [], () => []).wind), 20);
});
