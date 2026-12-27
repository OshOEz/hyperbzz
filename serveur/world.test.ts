import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { advance, wake as takeOff, type Flight } from '../commun/flight.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, MINUTE, sunTimes } from '../commun/sun.ts';
import { CALM, parseOpenMeteo, weatherAt, type Weather, type WeatherSeries } from '../commun/weather.ts';
import snowyDays from './scenarios/neige.json' with { type: 'json' };
import { freshDatabase } from './database.fake.ts';
import { openStore, type Store } from './store.ts';
import { createWorld } from './world.ts';

// A straight test line between Lyon and Valensole.
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 7, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const at = (iso: string) => Date.parse(`${iso}Z`), MORNING = at('2026-06-21T07:52:03.456'), MIDNIGHT = at('2026-06-21T00:00');
const START = '45.8,4.8';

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
  const open = (store: Store) => createWorld({ store, source, now: () => clock.t, random: Math.random, line, places: [] });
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
test('two wake-ups make one take-off', async () => {
  const { world, hive, store, clock } = await setup();
  const [a, b] = await Promise.all([world.wake(hive), world.wake(hive)]);
  assert.equal(a.flight.wokenAt, MORNING);
  assert.equal(a.flight.wokenAt, b.flight.wokenAt);
  clock.advance(MINUTE); // the take-off is written with the first step
  const late = await world.wake(hive);
  assert.deepEqual([late.flight.wokenAt, late.flight.stage], [MORNING, 1]);
  assert.equal((await store.events(hive)).filter(e => e.kind === 'wake').length, 1);
});
test('the tick, two states, a wake-up and a sheet at once, while she lands: her journey is written once, as if nobody had looked', async () => {
  const log = mock.method(console, 'error', () => {}), t = at('2026-06-21T17:00'), watched = await setup({ t }), alone = await setup({ t });
  for (const { world, hive, clock } of [watched, alone]) { await world.wake(hive); clock.advance(HOUR); }
  const { world, hive } = watched;
  await Promise.all([world.tick(), world.state(hive), world.state(hive), world.wake(hive), world.presence(hive, 0)]);
  await alone.world.tick();
  for (const { clock } of [watched, alone]) clock.advance(6 * HOUR); // the sun has set
  const [, state, , woken, sheet] = await Promise.all([world.tick(), world.state(hive), world.state(hive), world.wake(hive), world.sheet(hive, 1)]);
  await alone.world.tick();
  const written = async ({ store }: typeof alone) => { const { id, flight } = await store.bee(1); return [flight, await store.samples(id), await store.events(1), await store.sheet(id, 1)]; };
  assert.deepEqual(await written(watched), await written(alone));
  assert.deepEqual([state.flight.phase, woken.flight.phase, sheet?.title.stage], ['resting', 'resting', 1]);
  assert.equal(log.mock.callCount(), 0);
  log.mock.restore();
});
test('she flies through the weather of the cells she crosses, all known before she leaves', async () => {
  const { world, hive, store, clock, source } = await setup();
  const { flight: born } = await world.state(hive), { flight } = takeOff(line, born, MORNING) as { flight: Flight };
  await world.wake(hive);
  clock.advance(9 * HOUR);
  const expected = advance(line, flight, clock.t, (cell, t) => weatherAt(source.series(cell), t));
  assert.ok(expected.flight.s > 100_000);
  assert.deepEqual((await world.state(hive)).flight, expected.flight);
  assert.deepEqual([await store.samples((await store.bee(hive)).id), await store.events(hive)], [expected.samples, expected.events]);
});
test('a server stopped overnight loses nothing', async () => {
  const t = at('2026-06-21T12:00:03.456'), stopped = await setup({ t }), other = await setup({ t });
  const { clock } = stopped, neverStopped = other.world, hive = stopped.hive;
  await stopped.world.wake(hive); await neverStopped.wake(other.hive);
  clock.advance(HOUR); await stopped.world.tick();
  for (let i = 0; i < 15 * 4; i++) { other.clock.advance(HOUR / 4); await neverStopped.tick(); }
  clock.advance(14 * HOUR);
  const store = await openStore(stopped.db), reopened = await stopped.open(store);
  await reopened.tick();
  const { flight } = await reopened.state(hive);
  assert.deepEqual([flight.phase, flight.landing], ['resting', 'sunset']);
  assert.deepEqual(flight, (await neverStopped.state(other.hive)).flight);
  assert.deepEqual([await store.samples((await store.bee(hive)).id), await store.events(hive)], [await other.store.samples((await other.store.bee(other.hive)).id), await other.store.events(other.hive)]);
});
test('weather down: last forecast, then calm, never a stop', async () => {
  const log = mock.method(console, 'error', () => {});
  const { world, hive, clock, source } = await setup({ t: at('2026-06-21T15:00'), weather: tailwind });
  await world.wake(hive);
  source.fail(); clock.advance(3 * HOUR);
  assert.ok((await world.state(hive)).speed > 25); // cached tailwind
  clock.advance(60 * HOUR);
  const wokenAgain = await world.wake(hive);
  assert.deepEqual([wokenAgain.flight.phase, wokenAgain.speed, wokenAgain.weather, wokenAgain.wind48], ['flying', 25, CALM, []]);
  clock.advance(HOUR);
  assert.ok((await world.state(hive)).flight.s > wokenAgain.flight.s + 24_000);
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
  const clock = { t: MORNING }, weather = slow(), store = await openStore(await freshDatabase()), world = await createWorld({ store, source: weather.ask, now: () => clock.t, random: Math.random, line, places: [] });
  const [resting, flying] = [await world.create('a', 'Miellette'), await world.create('b', 'Butineuse')];
  await world.wake(flying);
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
  const weather = slow(), world = await createWorld({ store: await openStore(await freshDatabase()), source: weather.ask, now: () => MORNING, random: Math.random, line, places: [] }), hive = await world.create('hash', 'Miellette');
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
  const clock = { t: MORNING }, weather = slow(), store = await openStore(await freshDatabase()), open = () => createWorld({ store, source: weather.ask, now: () => clock.t, random: Math.random, line, places: [] });
  const world = await open(), hive = await world.create('hash', 'Miellette');
  await world.wake(hive);
  clock.t += 5 * HOUR; weather.fast = false; weather.wind = 20; // the server stopped for five hours: the forecast it kept still covers them
  const state = (await open()).state(hive);
  assert.equal(await pending(state), true);
  weather.release();
  assert.ok((await state).flight.s > 5 * 44_000); // with the wind that blew, not the one it kept
});
test('a bee that fails does not hold back those after her', async () => {
  const log = mock.method(console, 'error', () => {}), { world, hive, store, clock } = await setup(), second = await world.create('other', 'Butineuse');
  await world.wake(hive); await world.wake(second);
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
  await world.wake(hive);
  assert.equal(new Set(source.asked).size, source.asked.length);
  clock.advance(HOUR); await world.tick(); clock.advance(2 * HOUR); await world.tick();
  assert.deepEqual([source.calls(START), source.calls('43.8,6.0')], [1, 2]);
});
test('the state in flight: speed, sky and forecast', async () => {
  const { world, hive, clock } = await setup({ weather: tailwind });
  await world.wake(hive);
  clock.advance(90_000);
  const state = await world.state(hive);
  assert.equal(Math.round(state.speed), 45);
  assert.equal(state.weather.windSpeed.toFixed(6), '20.000000');
  assert.ok(state.sunrise < MORNING && state.sunset > state.now);
  assert.deepEqual([state.lostKm, state.forecast.landsS, state.forecast.stagesLeft], [0, line.length, 0]);
  assert.ok(Math.abs(state.forecast.landsAt - (MORNING + 232 / 45 * HOUR)) < 5 * MINUTE);
  assert.equal(state.wind48[0].t, at('2026-06-21T07:00'));
  assert.ok(state.wind48.length === 48 && state.wind48.every(({ t, along }, i) => t === state.wind48[0].t + i * HOUR && Math.round(along) === 20)); // positive: it pushes
  clock.t = state.forecast.landsAt + HOUR;
  const arrived = await world.state(hive);
  assert.deepEqual([arrived.flight.phase, arrived.flight.t, arrived.speed], ['arrived', state.forecast.landsAt, 0]);
  assert.equal((await world.wake(hive)).flight.phase, 'arrived');
});
test('she sleeps until a wake-up by day, and the hours since sunrise are lost', async () => {
  const { world, hive, clock, store } = await setup({ t: at('2026-06-21T18:00') });
  await world.wake(hive);
  clock.t = MIDNIGHT + 24 * HOUR;
  const asleep = await world.wake(hive);
  assert.deepEqual([asleep.flight.phase, asleep.flight.landing, asleep.flight.stage, asleep.lostKm], ['resting', 'sunset', 1, 0]);
  clock.t = sunTimes(4.9, 45.6, MORNING + 24 * HOUR).sunrise + 2 * HOUR;
  assert.ok(Math.abs((await world.state(hive)).lostKm - 50) <= 1);
  const woken = await world.wake(hive);
  assert.deepEqual([woken.flight.phase, woken.flight.stage, woken.flight.s, woken.lostKm], ['flying', 2, asleep.flight.s, 0]);
  clock.advance(MINUTE); await world.tick();
  assert.deepEqual((await store.events(hive)).map(e => e.kind), ['wake', 'landed', 'wake']);
});
test('the snow on the ground is kept with each sample of the journey, for the day it is drawn again', async () => {
  const START_OF_SNOW = at('2026-01-07T09:00'), clock = { t: START_OF_SNOW }, answer = structuredClone(snowyDays);
  answer.hourly.snowfall = answer.hourly.snowfall.map(() => 0.5); answer.hourly.temperature_2m = answer.hourly.temperature_2m.map(() => -3);
  const store = await openStore(await freshDatabase()), world = await createWorld({ store, source: async cell => parseOpenMeteo(answer, cell), now: () => clock.t, random: Math.random, line, places: [] }), hive = await world.create('hash', 'Miellette');
  await world.wake(hive);
  clock.t += 2 * HOUR;
  assert.equal((await world.state(hive)).weather.snowDepth, 18); // 36 hours of half a centimetre: what the phone draws now
  const samples = await store.samples((await store.bee(hive)).id);
  assert.deepEqual([samples[0].weather.snowDepth, Math.round(samples.at(-1)!.weather.snowDepth)], [17, 18]); // and what it will draw when she comes back to that place
});
