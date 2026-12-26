import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, mock } from 'node:test';
import { advance, wake as takeOff, type Flight } from '../commun/flight.ts';
import type { Line } from '../commun/line.ts';
import { HOUR, MINUTE, sunTimes } from '../commun/sun.ts';
import { CALM, weatherAt, type Weather, type WeatherSeries } from '../commun/weather.ts';
import { openStore, type Store } from './store.ts';
import { createWorld } from './world.ts';

const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-world-'));
after(() => rmSync(folder, { recursive: true }));

// A straight test line between Lyon and Valensole.
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 7, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const at = (iso: string) => Date.parse(`${iso}Z`), MORNING = at('2026-06-21T07:52:03.456'), MIDNIGHT = at('2026-06-21T00:00');
const START = '45.8,4.8';

const tailwind = (): Weather => ({ ...CALM, windSpeed: 20, windFrom: 337 });
/** Another wind each hour and in each cell. */
const changing = (cell: string, hour: number): Weather => ({ ...CALM, windSpeed: 12 + 9 * Math.sin(hour) + Number(cell.split(',')[0]) - 44, windFrom: (hour * 47) % 360 });

function setup({ t = MORNING, weather = changing as (cell: string, hour: number) => Weather, file = ':memory:' } = {}) {
  const clock = { t, advance: (ms: number) => { clock.t += ms; } }, asked: string[] = [];
  let down = false;
  const series = (cell: string): WeatherSeries => {
    const from = Math.floor(clock.t / HOUR) - 240;
    return { cell, start: from * HOUR, hours: Array.from({ length: 288 }, (_, i) => weather(cell, from + i)) };
  };
  const source = Object.assign(async (cell: string) => { asked.push(cell); if (down) throw new Error('down'); return series(cell); }, {
    calls: (cell: string) => asked.filter(c => c === cell).length, asked, series, fail: () => { down = true; },
  });
  const open = (store: Store) => createWorld({ store, source, now: () => clock.t, random: Math.random, line });
  const store = openStore(file), world = open(store), hive = world.create('hash', 'Miellette');
  return { clock, source, store, world, hive, open };
}

test('a hive is born with a bee that rests at the start of the line', async () => {
  const { world, hive, store } = setup();
  const state = await world.state(hive);
  assert.deepEqual([state.now, state.pseudo, state.sister, state.speed, state.lostKm], [MORNING, 'Miellette', 1, 0, 0]);
  assert.deepEqual(state.flight, { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, landing: null, energy: 100 });
  assert.equal(store.bee(hive).lineVersion, 7);
});
test('two wake-ups make one take-off', async () => {
  const { world, hive, store, clock } = setup();
  const [a, b] = await Promise.all([world.wake(hive), world.wake(hive)]);
  assert.equal(a.flight.wokenAt, MORNING);
  assert.equal(a.flight.wokenAt, b.flight.wokenAt);
  clock.advance(MINUTE); // the take-off is written with the first step
  const late = await world.wake(hive);
  assert.deepEqual([late.flight.wokenAt, late.flight.stage], [MORNING, 1]);
  assert.equal(store.events(hive).filter(e => e.kind === 'wake').length, 1);
});
test('she flies through the weather of the cells she crosses, all known before she leaves', async () => {
  const { world, hive, store, clock, source } = setup();
  const { flight: born } = await world.state(hive), { flight } = takeOff(line, born, MORNING) as { flight: Flight };
  await world.wake(hive);
  clock.advance(9 * HOUR);
  const expected = advance(line, flight, clock.t, (cell, t) => weatherAt(source.series(cell), t));
  assert.ok(expected.flight.s > 100_000);
  assert.deepEqual((await world.state(hive)).flight, expected.flight);
  assert.deepEqual([store.samples(store.bee(hive).id), store.events(hive)], [expected.samples, expected.events]);
});
test('a server stopped overnight loses nothing', async () => {
  const t = at('2026-06-21T12:00:03.456'), file = join(folder, 'stopped.sqlite'), stopped = setup({ t, file }), other = setup({ t });
  const { clock } = stopped, neverStopped = other.world, hive = stopped.hive;
  await stopped.world.wake(hive); await neverStopped.wake(other.hive);
  clock.advance(HOUR); await stopped.world.tick();
  stopped.store.close();
  for (let i = 0; i < 15 * 4; i++) { other.clock.advance(HOUR / 4); await neverStopped.tick(); }
  clock.advance(14 * HOUR);
  const store = openStore(file), reopened = stopped.open(store);
  await reopened.tick();
  const { flight } = await reopened.state(hive);
  assert.deepEqual([flight.phase, flight.landing], ['resting', 'sunset']);
  assert.deepEqual(flight, (await neverStopped.state(other.hive)).flight);
  assert.deepEqual([store.samples(store.bee(hive).id), store.events(hive)], [other.store.samples(other.store.bee(other.hive).id), other.store.events(other.hive)]);
  store.close();
});
test('weather down: last forecast, then calm, never a stop', async () => {
  const log = mock.method(console, 'error', () => {});
  const { world, hive, clock, source } = setup({ t: at('2026-06-21T15:00'), weather: tailwind });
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
  const { world, hive, clock, source } = setup();
  const readsDuring = async (ms: number) => { for (let i = 0; i < ms / MINUTE; i++) { clock.advance(MINUTE); await world.state(hive); } };
  await world.state(hive);
  await readsDuring(179 * MINUTE); assert.equal(source.calls(START), 1);
  await readsDuring(2 * MINUTE); assert.equal(source.calls(START), 2); // a resting bee, watched, still in that cell
});
test('a bee that fails does not hold back those after her', async () => {
  const log = mock.method(console, 'error', () => {}), { world, hive, store, clock } = setup(), second = world.create('other', 'Butineuse');
  await world.wake(hive); await world.wake(second);
  store.addSample(store.bee(hive).id, { t: MORNING, s: 0, speed: 25, weather: CALM }); // in the way of her take-off
  clock.advance(HOUR);
  await world.tick();
  assert.equal(store.bee(hive).flight.s, 0);
  assert.ok(store.bee(second).flight.s > 5000);
  assert.equal(log.mock.callCount(), 1);
  const written = String(log.mock.calls[0].arguments);
  assert.match(written, /^tick.*UNIQUE/);
  for (const hidden of ['Miellette', 'hash']) assert.ok(!written.includes(hidden));
  log.mock.restore();
});
test('nobody asks for the weather behind her, nor for a bee that rests unwatched', async () => {
  const { world, hive, clock, source } = setup({ weather: tailwind });
  await world.tick();
  assert.deepEqual(source.asked, []);
  await world.wake(hive);
  assert.equal(new Set(source.asked).size, source.asked.length);
  clock.advance(HOUR); await world.tick(); clock.advance(2 * HOUR); await world.tick();
  assert.deepEqual([source.calls(START), source.calls('43.8,6.0')], [1, 2]);
});
test('the state in flight: speed, sky and forecast', async () => {
  const { world, hive, clock } = setup({ weather: tailwind });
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
  const { world, hive, clock, store } = setup({ t: at('2026-06-21T18:00') });
  await world.wake(hive);
  clock.t = MIDNIGHT + 24 * HOUR;
  const asleep = await world.wake(hive);
  assert.deepEqual([asleep.flight.phase, asleep.flight.landing, asleep.flight.stage, asleep.lostKm], ['resting', 'sunset', 1, 0]);
  clock.t = sunTimes(4.9, 45.6, MORNING + 24 * HOUR).sunrise + 2 * HOUR;
  assert.ok(Math.abs((await world.state(hive)).lostKm - 50) <= 1);
  const woken = await world.wake(hive);
  assert.deepEqual([woken.flight.phase, woken.flight.stage, woken.flight.s, woken.lostKm], ['flying', 2, asleep.flight.s, 0]);
  clock.advance(MINUTE); await world.tick();
  assert.deepEqual(store.events(hive).map(e => e.kind), ['wake', 'landed', 'wake']);
});
