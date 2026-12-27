import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { advance, depart, energyAt, type Flight } from '../commun/flight.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, MINUTE } from '../commun/sun.ts';
import { villagesEvery } from '../commun/villages.fake.ts';
import { CALM, parseOpenMeteo, weatherAt, type Weather, type WeatherSeries } from '../commun/weather.ts';
import snowyDays from './scenarios/neige.json' with { type: 'json' };
import { freshDatabase } from './database.fake.ts';
import { VERSIONS, openStore, type Store } from './store.ts';
import { createWorld } from './world.ts';

// A straight test line between Lyon and Valensole.
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 7, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const at = (iso: string) => Date.parse(`${iso}Z`), MORNING = at('2026-06-21T07:52:03.456'), MIDNIGHT = at('2026-06-21T00:00');
const START = '45.8,4.8', villages = villagesEvery(line, 20_000);

const CALM_AIR = { weather: () => CALM };
const tailwind = (): Weather => ({ ...CALM, windSpeed: 20, windFrom: 337 });
/** Another wind each hour and in each cell. */
const changing = (cell: string, hour: number): Weather => ({ ...CALM, windSpeed: 12 + 9 * Math.sin(hour) + Number(cell.split(',')[0]) - 44, windFrom: (hour * 47) % 360 });

async function setup({ t = MORNING, weather = changing as (cell: string, hour: number) => Weather } = {}) {
  const clock = { t, advance: (ms: number) => { clock.t += ms; } }, asked: string[] = [];
  let down = false;
  const series = (cell: string): WeatherSeries => {
    const from = Math.floor(clock.t / HOUR) - 240;
    return { cell, start: from * HOUR, hours: Array.from({ length: 288 }, (_, i) => weather(cell, from + i)) };
  };
  const source = Object.assign(async (cell: string) => { asked.push(cell); if (down) throw new Error('down'); return series(cell); }, {
    calls: (cell: string) => asked.filter(c => c === cell).length, asked, series, fail: () => { down = true; },
  });
  const open = (store: Store) => createWorld({ store, source, now: () => clock.t, random: Math.random, line, places: [], villages });
  const db = await freshDatabase(), store = await openStore(db), world = await open(store), hive = await world.create('hash', 'Miellette');
  return { clock, source, db, store, world, hive, open };
}

test('a hive is born with a bee that rests at the start of the line', async () => {
  const { world, hive, store } = await setup();
  const state = await world.state(hive);
  assert.deepEqual([state.now, state.pseudo, state.sister, state.speed, state.lostKm], [MORNING, 'Miellette', 1, 0, 0]);
  assert.deepEqual(state.flight, { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, landing: null, destination: null, free: false, energy: 100 });
  assert.equal((await store.bee(hive)).lineVersion, 7);
});
test('the bees on their way when the villages came: a free flight to the next one, a full gauge, never backwards', async () => {
  const log = mock.method(console, 'log', () => {}), db = await freshDatabase(), clock = { t: MORNING + 5 * MINUTE, advance: (ms: number) => { clock.t += ms; } };
  await openStore(db, VERSIONS.slice(0, 1));
  await db.query("INSERT INTO hive (secret_hash, pseudo) VALUES ('a', 'A'), ('b', 'B'), ('c', 'C')");
  await db.query(`INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, landing, energy) VALUES
    (1, 1, 7, 'flying', 61000, $1, 2, $2, NULL, 40), (2, 1, 7, 'resting', 33333, $2, 1, $2, 'sunset', 40), (3, 1, 7, 'flying', 225000, $1, 3, $2, NULL, 40)`, [MORNING, MORNING - 3 * HOUR]);
  const source = async (cell: string) => ({ cell, start: MIDNIGHT - 24 * HOUR, hours: Array(96).fill(CALM) });
  const world = await createWorld({ store: await openStore(db), source, now: () => clock.t, random: Math.random, line, places: [], villages });
  const place = async (hive: number) => { const { phase, s, energy } = (await world.state(hive)).flight; return [phase, s, energy]; };
  const { flight, halt } = await world.state(1);
  assert.deepEqual([flight.phase, flight.destination, flight.free, flight.energy, halt!.id], ['flying', 80_000, true, 100, 'v4']); assert.ok(flight.s > 61_000);
  const resting = await world.state(2);
  assert.deepEqual([resting.flight.phase, resting.flight.s, resting.flight.energy, resting.halt, resting.stops[0].id], ['resting', 33_333, 100, null, 'v2']);
  clock.advance(2 * HOUR); await world.tick();
  assert.deepEqual([await place(1), await place(3)], [['resting', 80_000, 100], ['arrived', line.length, 100]]);
  assert.equal((await world.depart(2, 'v2'))!.left, true); // an inn of fortune is an inn
  log.mock.restore();
});
test('two departures to the same village make one flight', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), both = await Promise.all([world.depart(hive, 'v3'), world.depart(hive, 'v3')]);
  assert.deepEqual(both.map(a => [a!.left, a!.state.flight.stage, a!.state.flight.energy, a!.state.flight.wokenAt]), Array(2).fill([true, 1, 100, MORNING]));
  clock.advance(MINUTE); // the take-off is written with the first step
  const other = (await world.depart(hive, 'v4'))!;
  assert.deepEqual([other.left, other.state.flight.destination, (await store.events(hive)).filter(e => e.kind === 'wake').length], [false, 60_000, 1]);
});
test('two departures and a tick at the very instant she lands: one stage more, paid once, a millisecond later', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), landsAt = (await world.depart(hive, 'v1'))!.state.forecast.landsAt;
  clock.t = landsAt;
  const [a, b] = await Promise.all([world.depart(hive, 'v2'), world.depart(hive, 'v2'), world.tick()]);
  for (const answer of [a, b]) {
    const { left, state: { flight } } = answer!;
    assert.deepEqual([left, flight.stage, flight.wokenAt, flight.s, flight.destination, Math.round(flight.energy)], [true, 2, landsAt + 1, 20_000, 40_000, 80]);
  }
  clock.advance(HOUR); await world.tick();
  const { flight } = await store.bee(hive);
  assert.deepEqual([flight.phase, flight.s, Math.round(flight.energy)], ['resting', 40_000, 60]);
  assert.deepEqual((await store.events(hive)).map(e => [e.kind, e.s]), [['wake', 0], ['landed', 20_000], ['wake', 20_000], ['landed', 40_000]]);
});
test('two departures at once to two villages: one is taken, the other refused', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), answers = await Promise.all([world.depart(hive, 'v2'), world.depart(hive, 'v3')]);
  assert.deepEqual(answers.map(a => a!.left).sort(), [false, true]);
  const goal = answers.find(a => a!.left)!.state.flight.destination;
  assert.deepEqual(answers.map(a => [a!.state.flight.destination, a!.state.flight.stage]), Array(2).fill([goal, 1]));
  clock.advance(MINUTE); await world.tick();
  assert.deepEqual((await store.events(hive)).map(e => e.kind), ['wake']);
});
test('a departure that cannot be changes nothing', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), { id } = await store.bee(hive);
  const flight: Flight = { phase: 'resting', s: 60_000, t: clock.t, stage: 1, wokenAt: clock.t - HOUR, landing: null, destination: null, free: false, energy: 30 };
  await store.save(id, { flight, samples: [], events: [] });
  for (const to of ['v5', 'v1', 'v3']) assert.deepEqual([(await world.depart(hive, to))!.left, (await store.bee(hive)).flight], [false, flight], to); // 40 points away, behind her, here
  for (const to of ['nowhere', '__proto__', 7, null, undefined]) assert.equal(await world.depart(hive, to), null);
  assert.equal((await world.depart(hive, 'v4'))!.left, true);
});
test('the state at the inn: the halts ahead, what they cost, those the hive has seen', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), seen = async () => (await world.state(hive)).stops.filter(stop => stop.visited).map(stop => stop.id);
  const born = await world.state(hive);
  assert.deepEqual([born.halt!.id, born.stops.length, born.coffee, await seen()], ['v0', villages.length - 1, true, []]);
  const { state } = (await world.depart(hive, 'v2'))!;
  assert.deepEqual([state.stops, state.halt, state.coffee], [[], villages[2], false]);
  clock.advance(2 * HOUR);
  const inn = await world.state(hive), rested = (inn.now - inn.flight.t) / HOUR * 10; // she landed 24 minutes ago, with 60 points
  assert.deepEqual([inn.halt, inn.coffee, inn.stops.length], [villages[2], false, villages.length - 3]);
  assert.deepEqual(inn.stops.slice(0, 4).map(({ id, km, cost, inReach, visited }) => [id, km, cost, inReach, visited]), [['v3', 20, 20, true, false], ['v4', 40, 40, true, false], ['v5', 60, 60, true, false], ['v6', 80, 80, false, false]]);
  assert.ok(Math.abs(inn.stops[3].readyAt! - (inn.now + (20 - rested) / 10 * HOUR)) <= 1);
  await store.save(1, { flight: { ...inn.flight, s: 140_000, energy: 100 }, samples: [], events: [] }); // the rest of her way, without the halts
  await world.depart(hive, 'end'); clock.advance(5 * HOUR);
  const there = await world.state(hive);
  assert.deepEqual([there.flight.phase, there.halt!.id, there.stops, there.coffee], ['arrived', 'end', [], false]);
  await world.sister(hive);
  assert.deepEqual([(await world.state(hive)).halt!.id, await seen()], ['v0', ['v2', 'end']]);
});
test('the page of before can still wake her: she flies to the next village', async () => { // goes with `wake`
  const { world, hive, store, clock } = await setup(CALM_AIR), { flight } = await world.wake(hive);
  assert.deepEqual([flight.phase, flight.destination, flight.wokenAt], ['flying', 20_000, MORNING]);
  clock.advance(HOUR);
  const { flight: landed } = await world.state(hive);
  assert.deepEqual([landed.phase, landed.s, landed.energy], ['resting', 20_000, 100]);
  assert.equal((await world.wake(hive)).flight.destination, 40_000);
  clock.advance(MINUTE); await world.tick();
  assert.deepEqual((await store.events(hive)).map(e => e.kind), ['wake', 'landed', 'wake']);
});
test('the tick, two states, a departure and a sheet at once, while she lands: her journey is written once, as if nobody had looked', async () => {
  const log = mock.method(console, 'error', () => {}), t = at('2026-06-21T17:00'), watched = await setup({ t }), alone = await setup({ t });
  for (const { world, hive, clock } of [watched, alone]) { await world.depart(hive, 'v2'); clock.advance(HOUR); }
  const { world, hive } = watched;
  await Promise.all([world.tick(), world.state(hive), world.state(hive), world.depart(hive, 'v2'), world.presence(hive, 0)]);
  await alone.world.tick();
  for (const { clock } of [watched, alone]) clock.advance(6 * HOUR); // she is there
  const [, state, , again, sheet] = await Promise.all([world.tick(), world.state(hive), world.state(hive), world.depart(hive, 'v2'), world.sheet(hive, 1)]);
  await alone.world.tick();
  const written = async ({ store }: typeof alone) => { const { id, flight } = await store.bee(1); return [flight, await store.samples(id), await store.events(1), await store.sheet(id, 1)]; };
  assert.deepEqual(await written(watched), await written(alone));
  assert.deepEqual([state.flight.phase, again!.state.flight.phase, again!.left, sheet?.title.stage], ['resting', 'resting', false, 1]);
  assert.equal(log.mock.callCount(), 0);
  log.mock.restore();
});
test('she flies through the weather of the cells she crosses, all known before she leaves', async () => {
  const { world, hive, store, clock, source } = await setup();
  const { flight: born } = await world.state(hive), { flight } = depart(line, born, 100_000, MORNING) as { flight: Flight };
  await world.depart(hive, 'v5');
  clock.advance(3 * HOUR);
  const expected = advance(line, flight, clock.t, (cell, t) => weatherAt(source.series(cell), t));
  assert.ok(expected.flight.phase === 'flying' && expected.flight.s > 40_000);
  assert.deepEqual((await world.state(hive)).flight, expected.flight);
  assert.deepEqual([await store.samples((await store.bee(hive)).id), await store.events(hive)], [expected.samples, expected.events]);
});
test('a server stopped in flight, then at rest, loses nothing', async () => {
  const t = at('2026-06-21T20:00'), stopped = await setup({ t, ...CALM_AIR }), other = await setup({ t, ...CALM_AIR });
  for (const { world, hive } of [stopped, other]) await world.depart(hive, 'v4'); // 80 km: 3 h 12
  for (let i = 0; i < 14 * 4; i++) { other.clock.advance(HOUR / 4); await other.world.tick(); }
  stopped.clock.advance(14 * HOUR);
  const store = await openStore(stopped.db), world = await stopped.open(store); await world.tick();
  const { flight } = await world.state(stopped.hive);
  assert.deepEqual(flight, (await other.world.state(other.hive)).flight);
  assert.deepEqual([flight.phase, flight.s, ...[0, 1, 9].map(h => Math.round(energyAt(flight, flight.t + h * HOUR)))], ['resting', 80_000, 20, 30, 100]);
  assert.deepEqual([await store.samples(1), await store.events(1)], [await other.store.samples(1), await other.store.events(1)]);
});
test('weather down: last forecast, then calm, never a stop', async () => {
  const log = mock.method(console, 'error', () => {});
  const { world, hive, clock, source } = await setup({ t: at('2026-06-21T15:00'), weather: tailwind });
  await world.state(hive);
  source.fail(); clock.advance(3 * HOUR);
  assert.ok((await world.depart(hive, 'v3'))!.state.speed > 25); // cached tailwind
  clock.advance(60 * HOUR);
  const { state: again } = (await world.depart(hive, 'v6'))!;
  assert.deepEqual([again.flight.phase, again.speed, again.weather, again.wind48], ['flying', 25, CALM, []]);
  clock.advance(HOUR);
  assert.ok((await world.state(hive)).flight.s > again.flight.s + 24_000);
  assert.ok(log.mock.callCount() > 0);
  log.mock.restore();
});
test('one fetch per cell every three hours', async () => {
  const { world, hive, clock, source } = await setup();
  const readsDuring = async (ms: number) => { for (let i = 0; i < ms / MINUTE; i++) { clock.advance(MINUTE); await world.state(hive); } };
  await world.state(hive);
  await readsDuring(179 * MINUTE); assert.equal(source.calls(START), 1);
  await readsDuring(2 * MINUTE); assert.equal(source.calls(START), 2); // a resting bee, watched, still in that cell
});
/** A source that answers only when `release` is called, unless `fast`. */
function slow() {
  const source = { fast: true, wind: 0, waiting: [] as (() => void)[], release: () => { source.fast = true; source.waiting.splice(0).forEach(go => go()); } };
  const ask = async (cell: string): Promise<WeatherSeries> => {
    if (!source.fast) await new Promise<void>(go => { source.waiting.push(go); });
    return { cell, start: MIDNIGHT - 10 * 24 * HOUR, hours: Array(400).fill({ ...CALM, windSpeed: source.wind, windFrom: 337 }) };
  };
  return Object.assign(source, { ask });
}
const pending = (promise: Promise<unknown>) => Promise.race([promise.then(() => false), new Promise(done => { setImmediate(() => setImmediate(done, true)); })]);

test('a slow weather service holds back nobody who has a forecast', async () => {
  const clock = { t: MORNING }, weather = slow(), store = await openStore(await freshDatabase()), world = await createWorld({ store, source: weather.ask, now: () => clock.t, random: Math.random, line, places: [], villages });
  const [resting, flying] = [await world.create('a', 'Miellette'), await world.create('b', 'Butineuse')];
  await world.depart(flying, 'v5');
  for (let i = 0; i < 179; i++) { clock.t += MINUTE; await world.tick(); }
  clock.t += MINUTE; weather.fast = false; weather.wind = 20; // three hours: every cell is due
  const ticking = world.tick();
  for (const hive of [resting, flying]) assert.equal((await world.state(hive)).weather.windSpeed, 0); // the last forecast, at once
  assert.ok(weather.waiting.length > 0); // and the next one is on its way
  weather.release(); await ticking;
  assert.equal(Math.round((await world.state(resting)).weather.windSpeed), 20);
});
test('the first weather of all: a player waits six seconds at most, and the rest comes behind', async () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  const weather = slow(), world = await createWorld({ store: await openStore(await freshDatabase()), source: weather.ask, now: () => MORNING, random: Math.random, line, places: [], villages }), hive = await world.create('hash', 'Miellette');
  weather.fast = false; weather.wind = 20;
  const first = world.state(hive);
  while (!weather.waiting.length) await new Promise(setImmediate); // the database has answered, and the six seconds begin
  assert.equal(await pending(first), true);
  mock.timers.tick(5999); assert.equal(await pending(first), true);
  mock.timers.tick(1);
  const { flight, weather: sky, wind48 } = await first;
  assert.deepEqual([flight.phase, sky, wind48], ['resting', CALM, []]);
  weather.release(); mock.timers.reset();
  await new Promise(done => setTimeout(done, 20));
  assert.equal(Math.round((await world.state(hive)).weather.windSpeed), 20);
});
test('a journey is never written from a weather that is on its way', async () => {
  const clock = { t: MORNING }, weather = slow(), store = await openStore(await freshDatabase()), open = () => createWorld({ store, source: weather.ask, now: () => clock.t, random: Math.random, line, places: [], villages });
  const world = await open(), hive = await world.create('hash', 'Miellette');
  await world.state(hive); clock.t += 2 * HOUR;
  await world.depart(hive, 'v5');
  clock.t += 2 * HOUR; weather.fast = false; weather.wind = 20; // the server stopped for two hours: the forecast it kept still covers them
  const state = (await open()).state(hive);
  assert.equal(await pending(state), true);
  weather.release();
  assert.ok((await state).flight.s > 2 * 44_000); // with the wind that blew, not the one it kept
});
test('a bee that fails does not hold back those after her', async () => {
  const log = mock.method(console, 'error', () => {}), { world, hive, store, clock } = await setup(), second = await world.create('other', 'Butineuse');
  await world.depart(hive, 'v3'); await world.depart(second, 'v3');
  await store.addSample((await store.bee(hive)).id, { t: MORNING, s: 0, speed: 25, weather: CALM }); // in the way of her take-off
  clock.advance(HOUR);
  await world.tick();
  assert.equal((await store.bee(hive)).flight.s, 0);
  assert.ok((await store.bee(second)).flight.s > 5000);
  await world.tick(); await world.tick();
  assert.equal(log.mock.callCount(), 1); // not one more each minute
  const written = String(log.mock.calls[0].arguments);
  assert.match(written, /^tick.*duplicate key/);
  for (const hidden of ['Miellette', 'hash']) assert.ok(!written.includes(hidden));
  log.mock.restore();
});
test('nobody asks for the weather behind her, nor for a bee that rests unwatched', async () => {
  const { world, hive, clock, source } = await setup({ weather: tailwind });
  await world.tick();
  assert.deepEqual(source.asked, []);
  await world.depart(hive, 'v5');
  assert.equal(new Set(source.asked).size, source.asked.length);
  clock.advance(HOUR); await world.tick(); clock.advance(2 * HOUR); await world.tick();
  assert.deepEqual([source.calls(START), source.calls('43.8,6.0')], [1, 2]);
});
test('the state in flight: speed, sky and forecast', async () => {
  const { world, hive, store, clock } = await setup({ weather: tailwind });
  await store.save(1, { flight: { ...(await store.bee(hive)).flight, s: 140_000 }, samples: [], events: [] }); // the end of the line is in reach
  await world.depart(hive, 'end');
  clock.advance(90_000);
  const state = await world.state(hive);
  assert.equal(Math.round(state.speed), 45);
  assert.equal(state.weather.windSpeed.toFixed(6), '20.000000');
  assert.ok(state.sunrise < MORNING && state.sunset > state.now);
  assert.deepEqual([state.lostKm, state.forecast.landsS, state.forecast.stagesLeft], [0, line.length, 0]);
  assert.ok(Math.abs(state.forecast.landsAt - (MORNING + 92 / 45 * HOUR)) < 5 * MINUTE);
  assert.equal(state.wind48[0].t, at('2026-06-21T07:00'));
  assert.ok(state.wind48.length === 48 && state.wind48.every(({ t, along }, i) => t === state.wind48[0].t + i * HOUR && Math.round(along) === 20)); // positive: it pushes
  clock.t = state.forecast.landsAt + HOUR;
  const arrived = await world.state(hive);
  assert.deepEqual([arrived.flight.phase, arrived.flight.t, arrived.speed], ['arrived', state.forecast.landsAt, 0]);
  const again = (await world.depart(hive, 'end'))!;
  assert.deepEqual([again.left, again.state.flight.phase], [false, 'arrived']);
});
test('the snow on the ground is kept with each sample of the journey, for the day it is drawn again', async () => {
  const START_OF_SNOW = at('2026-01-07T09:00'), clock = { t: START_OF_SNOW }, answer = structuredClone(snowyDays);
  answer.hourly.snowfall = answer.hourly.snowfall.map(() => 0.5); answer.hourly.temperature_2m = answer.hourly.temperature_2m.map(() => -3);
  const store = await openStore(await freshDatabase()), world = await createWorld({ store, source: async cell => parseOpenMeteo(answer, cell), now: () => clock.t, random: Math.random, line, places: [], villages }), hive = await world.create('hash', 'Miellette');
  await world.depart(hive, 'v5');
  clock.t += 2 * HOUR;
  assert.equal((await world.state(hive)).weather.snowDepth, 18); // 36 hours of half a centimetre: what the phone draws now
  const samples = await store.samples((await store.bee(hive)).id);
  assert.deepEqual([samples[0].weather.snowDepth, Math.round(samples.at(-1)!.weather.snowDepth)], [17, 18]); // and what it will draw when she comes back to that place
});
