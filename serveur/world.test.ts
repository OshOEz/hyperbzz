import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { advance, depart, energyAt, type Flight } from '../commun/flight.ts';
import type { Accessory } from '../commun/api.ts';
import type { Line, Spot } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { sameWay, villagesEvery } from '../commun/villages.fake.ts';
import { CALM, parseOpenMeteo, weatherAt, type Weather, type WeatherSeries } from '../commun/weather.ts';
import snowyDays from './scenarios/neige.json' with { type: 'json' };
import { freshDatabase } from './database.fake.ts';
import { VERSIONS, openStore, type Store } from './store.ts';
import { createWorld } from './world.ts';

// A straight test line between Lyon and Valensole.
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 7, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const at = (iso: string) => Date.parse(`${iso}Z`), MORNING = at('2026-06-21T07:52:03.456'), MIDNIGHT = at('2026-06-21T00:00');
// Every bee flies the same line, whatever her town: the last town has no way out yet.
const town = (id: string, region: string, open = true): Town => ({ id, name: id.toUpperCase(), tier: 'main', lon: 4.832, lat: 45.7578, region, bee: `Bee ${id}`, item: `pet-${id}`, open });
const towns = [town('a', '84'), town('b', '84'), town('c', '93'), town('d', '11'), town('shut', '94', false)];
const accessory = (id: string, anchor: string): Accessory => ({ id, family: 'test', anchor, model: `${id}.glb` });
const accessories = [accessory('hat', 'head'), accessory('cap', 'head'), accessory('bag', 'back'), ...towns.map(({ item }) => accessory(item, item))];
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
  const open = (store: Store) => createWorld({ store, source, now: () => clock.t, random: Math.random, journeys: sameWay(towns, line, villages), towns });
  const db = await freshDatabase(), store = await openStore(db), world = await open(store), hive = (await world.create('hash', 'Miellette', 'a'))!;
  return { clock, source, db, store, world, hive, open };
}

test('a hive is born with a bee that rests at the start of the line', async () => {
  const { world, hive, store } = await setup();
  const state = (await world.state(hive, 1))!;
  assert.deepEqual([state.now, state.pseudo, state.sister, state.speed], [MORNING, 'Miellette', 1, 0]);
  assert.deepEqual(state.flight, { phase: 'resting', s: 0, t: MORNING, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 });
  assert.equal((await store.bee(hive))!.lineVersion, 7);
});
test('the bees on their way when the villages came: a free flight to the next one, a full gauge, never backwards', async () => {
  const log = mock.method(console, 'log', () => {}), db = await freshDatabase(), journeys = sameWay([...towns, town('lyon', '84')], line, villages), clock = { t: MORNING + 5 * MINUTE, advance: (ms: number) => { clock.t += ms; } };
  await openStore(db, VERSIONS.slice(0, 1));
  await db.query("INSERT INTO hive (secret_hash, pseudo) VALUES ('a', 'A'), ('b', 'B'), ('c', 'C')");
  await db.query(`INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, landing, energy) VALUES
    (1, 1, 7, 'flying', 61000, $1, 2, $2, NULL, 40), (2, 1, 7, 'resting', 33333, $2, 1, $2, 'sunset', 40), (3, 1, 7, 'flying', 225000, $1, 3, $2, NULL, 40)`, [MORNING, MORNING - 3 * HOUR]);
  const source = async (cell: string) => ({ cell, start: MIDNIGHT - 24 * HOUR, hours: Array(96).fill(CALM) });
  const store = await openStore(db, VERSIONS.slice(0, 3)), world = await createWorld({ store, source, now: () => clock.t, random: Math.random, journeys, towns });
  await db.query("INSERT INTO hive (secret_hash, pseudo) VALUES ('d', 'D'), ('e', 'E')");
  await db.query(`INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, energy, town) VALUES (4, 1, 7, 'flying', 45000, $1, 1, $1, 100, 'a'), (5, 1, 7, 'flying', 45000, $1, 1, $1, 100, 'a')`, [MORNING]);
  const place = async (hive: number) => { const { phase, s, energy } = (await world.state(hive, 1))!.flight; return [phase, s, energy]; };
  const { flight, halt } = (await world.state(1, 1))!;
  assert.deepEqual([flight.phase, flight.destination, flight.free, flight.energy, halt!.id], ['flying', 80_000, true, 100, 'v4']); assert.ok(flight.s > 61_000);
  const resting = (await world.state(2, 1))!;
  assert.deepEqual([resting.flight.phase, resting.flight.s, resting.flight.energy, resting.halt, resting.stops[0].id], ['resting', 33_333, 100, null, 'v2']);
  await world.tick(); // nobody looks at her: the clock of the server is enough
  assert.deepEqual((({ phase, destination, free }) => [phase, destination, free])((await store.bee(4))!.flight), ['flying', 60_000, true]);
  const asked = (await world.depart(5, 1, 'v4'))!; // the first thing her player asks is another halt
  assert.deepEqual([asked.left, asked.state.flight.destination], [false, 60_000]);
  clock.advance(2 * HOUR); await world.tick();
  assert.deepEqual([await place(1), await place(3)], [['resting', 80_000, 100], ['arrived', line.length, 100]]);
  assert.equal((await world.depart(2, 1, 'v2'))!.left, true); // an inn of fortune is an inn
  log.mock.restore();
});
test('two departures to the same village make one flight', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), both = await Promise.all([world.depart(hive, 1, 'v3'), world.depart(hive, 1, 'v3')]);
  assert.deepEqual(both.map(a => [a!.left, a!.state.flight.stage, a!.state.flight.energy, a!.state.flight.wokenAt]), Array(2).fill([true, 1, 100, MORNING]));
  clock.advance(MINUTE); // the take-off is written with the first step
  const other = (await world.depart(hive, 1, 'v4'))!;
  assert.deepEqual([other.left, other.state.flight.destination, (await store.events(hive)).filter(e => e.kind === 'wake').length], [false, 60_000, 1]);
});
test('two departures and a tick at the very instant she lands: one stage more, paid once, a millisecond later', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), landsAt = (await world.depart(hive, 1, 'v1'))!.state.forecast.landsAt;
  clock.t = landsAt;
  const [a, b] = await Promise.all([world.depart(hive, 1, 'v2'), world.depart(hive, 1, 'v2'), world.tick()]);
  for (const answer of [a, b]) {
    const { left, state: { flight } } = answer!;
    assert.deepEqual([left, flight.stage, flight.wokenAt, flight.s, flight.destination, Math.round(flight.energy)], [true, 2, landsAt + 1, 20_000, 40_000, 80]);
  }
  clock.advance(HOUR); await world.tick();
  const { flight } = (await store.bee(hive))!;
  assert.deepEqual([flight.phase, flight.s, Math.round(flight.energy)], ['resting', 40_000, 60]);
  assert.deepEqual((await store.events(hive)).map(e => [e.kind, e.s]), [['wake', 0], ['landed', 20_000], ['wake', 20_000], ['landed', 40_000]]);
});
test('two departures at once to two villages: one is taken, the other refused', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), answers = await Promise.all([world.depart(hive, 1, 'v2'), world.depart(hive, 1, 'v3')]);
  assert.deepEqual(answers.map(a => a!.left).sort(), [false, true]);
  const goal = answers.find(a => a!.left)!.state.flight.destination;
  assert.deepEqual(answers.map(a => [a!.state.flight.destination, a!.state.flight.stage]), Array(2).fill([goal, 1]));
  clock.advance(MINUTE); await world.tick();
  assert.deepEqual((await store.events(hive)).map(e => e.kind), ['wake']);
});
test('a departure that cannot be changes nothing', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), { id } = (await store.bee(hive))!;
  const flight: Flight = { phase: 'resting', s: 60_000, t: clock.t, stage: 1, wokenAt: clock.t - HOUR, destination: null, free: false, energy: 30 };
  await store.save(id, { flight, samples: [], events: [] });
  for (const to of ['v5', 'v1', 'v3']) assert.deepEqual([(await world.depart(hive, 1, to))!.left, (await store.bee(hive))!.flight], [false, flight], to); // 40 points away, behind her, here
  for (const to of ['nowhere', '__proto__', 7, null, undefined]) assert.equal(await world.depart(hive, 1, to), null);
  assert.equal((await world.depart(hive, 1, 'v4'))!.left, true);
});
test('the state at the inn: the halts ahead, what they cost, those the hive has seen', async () => {
  const { world, hive, store, clock } = await setup(CALM_AIR), seen = async (sister = 1) => (await world.state(hive, sister))!.stops.filter(stop => stop.visited).map(stop => stop.id);
  const born = (await world.state(hive, 1))!;
  assert.deepEqual([born.halt!.id, born.stops.length, born.coffee, await seen()], ['v0', villages.length - 1, true, []]);
  const { state } = (await world.depart(hive, 1, 'v2'))!;
  assert.deepEqual([state.stops, state.halt, state.coffee], [[], villages[2], false]);
  clock.advance(2 * HOUR);
  const inn = (await world.state(hive, 1))!, rested = (inn.now - inn.flight.t) / HOUR * 10; // she landed 24 minutes ago, with 60 points
  assert.deepEqual([inn.halt, inn.coffee, inn.stops.length], [villages[2], false, villages.length - 3]);
  assert.deepEqual(inn.stops.slice(0, 4).map(({ id, km, cost, inReach, visited }) => [id, km, cost, inReach, visited]), [['v3', 20, 20, true, false], ['v4', 40, 40, true, false], ['v5', 60, 60, true, false], ['v6', 80, 80, false, false]]);
  assert.ok(Math.abs(inn.stops[3].readyAt! - (inn.now + (20 - rested) / 10 * HOUR)) <= 1);
  await store.save(1, { flight: { ...inn.flight, s: 140_000, energy: 100 }, samples: [], events: [] }); // the rest of her way, without the halts
  await world.depart(hive, 1, 'end'); clock.advance(5 * HOUR);
  const there = (await world.state(hive, 1))!;
  assert.deepEqual([there.flight.phase, there.halt!.id, there.stops, there.coffee], ['arrived', 'end', [], false]);
  await world.send(hive, 'a');
  assert.deepEqual([(await world.state(hive, 2))!.halt!.id, await seen(2)], ['v0', ['v2', 'end']]);
});
test('the tick, two states, a departure and a sheet at once, while she lands: her journey is written once, as if nobody had looked', async () => {
  const log = mock.method(console, 'error', () => {}), t = at('2026-06-21T17:00'), watched = await setup({ t }), alone = await setup({ t });
  for (const { world, hive, clock } of [watched, alone]) { await world.depart(hive, 1, 'v2'); clock.advance(HOUR); }
  const { world, hive } = watched;
  await Promise.all([world.tick(), world.state(hive, 1), world.state(hive, 1), world.depart(hive, 1, 'v2'), world.presence(hive, 1, 0)]);
  await alone.world.tick();
  for (const { clock } of [watched, alone]) clock.advance(6 * HOUR); // she is there
  const [, state, , again, sheet] = await Promise.all([world.tick(), world.state(hive, 1), world.state(hive, 1), world.depart(hive, 1, 'v2'), world.sheet(hive, 1, 1)]);
  await alone.world.tick();
  const written = async ({ store }: typeof alone) => { const { id, flight } = (await store.bee(1))!; return [flight, await store.samples(id), await store.events(1), await store.sheet(id, 1)]; };
  assert.deepEqual(await written(watched), await written(alone));
  assert.deepEqual([state!.flight.phase, again!.state.flight.phase, again!.left, sheet?.title.stage], ['resting', 'resting', false, 1]);
  assert.equal(log.mock.callCount(), 0);
  log.mock.restore();
});
test('she flies through the weather of the cells she crosses, all known before she leaves', async () => {
  const { world, hive, store, clock, source } = await setup();
  const { flight: born } = (await world.state(hive, 1))!, { flight } = depart(line, born, 100_000, MORNING) as { flight: Flight };
  await world.depart(hive, 1, 'v5');
  clock.advance(3 * HOUR);
  const expected = advance(line, flight, clock.t, (cell, t) => weatherAt(source.series(cell), t));
  assert.ok(expected.flight.phase === 'flying' && expected.flight.s > 40_000);
  assert.deepEqual((await world.state(hive, 1))!.flight, expected.flight);
  assert.deepEqual([await store.samples((await store.bee(hive))!.id), await store.events(hive)], [expected.samples, expected.events]);
});
test('a server stopped in flight, then at rest, loses nothing', async () => {
  const t = at('2026-06-21T20:00'), stopped = await setup({ t, ...CALM_AIR }), other = await setup({ t, ...CALM_AIR });
  for (const { world, hive } of [stopped, other]) await world.depart(hive, 1, 'v4'); // 80 km: 3 h 12
  for (let i = 0; i < 14 * 4; i++) { other.clock.advance(HOUR / 4); await other.world.tick(); }
  stopped.clock.advance(14 * HOUR);
  const store = await openStore(stopped.db), world = await stopped.open(store); await world.tick();
  const { flight } = (await world.state(stopped.hive, 1))!;
  assert.deepEqual(flight, (await other.world.state(other.hive, 1))!.flight);
  assert.deepEqual([flight.phase, flight.s, ...[0, 1, 9].map(h => Math.round(energyAt(flight, flight.t + h * HOUR)))], ['resting', 80_000, 20, 30, 100]);
  assert.deepEqual([await store.samples(1), await store.events(1)], [await other.store.samples(1), await other.store.events(1)]);
});
test('weather down: last forecast, then calm, never a stop', async () => {
  const log = mock.method(console, 'error', () => {});
  const { world, hive, clock, source } = await setup({ t: at('2026-06-21T15:00'), weather: tailwind });
  await world.state(hive, 1);
  source.fail(); clock.advance(3 * HOUR);
  assert.ok((await world.depart(hive, 1, 'v3'))!.state.speed > 25); // cached tailwind
  clock.advance(60 * HOUR);
  const { state: again } = (await world.depart(hive, 1, 'v6'))!;
  assert.deepEqual([again.flight.phase, again.speed, again.weather, again.wind48], ['flying', 25, CALM, []]);
  clock.advance(HOUR);
  assert.ok((await world.state(hive, 1))!.flight.s > again.flight.s + 24_000);
  assert.ok(log.mock.callCount() > 0);
  log.mock.restore();
});
test('one fetch per cell every three hours', async () => {
  const { world, hive, clock, source } = await setup();
  const readsDuring = async (ms: number) => { for (let i = 0; i < ms / MINUTE; i++) { clock.advance(MINUTE); await world.state(hive, 1); } };
  await world.state(hive, 1);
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
  const clock = { t: MORNING }, weather = slow(), store = await openStore(await freshDatabase()), world = await createWorld({ store, source: weather.ask, now: () => clock.t, random: Math.random, journeys: sameWay(towns, line, villages), towns });
  const [resting, flying] = [(await world.create('a', 'Miellette', 'a'))!, (await world.create('b', 'Butineuse', 'a'))!];
  await world.depart(flying, 1, 'v5');
  for (let i = 0; i < 179; i++) { clock.t += MINUTE; await world.tick(); }
  clock.t += MINUTE; weather.fast = false; weather.wind = 20; // three hours: every cell is due
  const ticking = world.tick();
  for (const hive of [resting, flying]) assert.equal((await world.state(hive, 1))!.weather.windSpeed, 0); // the last forecast, at once
  assert.ok(weather.waiting.length > 0); // and the next one is on its way
  weather.release(); await ticking;
  assert.equal(Math.round((await world.state(resting, 1))!.weather.windSpeed), 20);
});
test('the first weather of all: a player waits six seconds at most, and the rest comes behind', async () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  const weather = slow(), world = await createWorld({ store: await openStore(await freshDatabase()), source: weather.ask, now: () => MORNING, random: Math.random, journeys: sameWay(towns, line, villages), towns }), hive = (await world.create('hash', 'Miellette', 'a'))!;
  weather.fast = false; weather.wind = 20;
  const first = world.state(hive, 1);
  while (!weather.waiting.length) await new Promise(setImmediate); // the database has answered, and the six seconds begin
  assert.equal(await pending(first), true);
  mock.timers.tick(5999); assert.equal(await pending(first), true);
  mock.timers.tick(1);
  const { flight, weather: sky, wind48 } = (await first)!;
  assert.deepEqual([flight.phase, sky, wind48], ['resting', CALM, []]);
  weather.release(); mock.timers.reset();
  await new Promise(done => setTimeout(done, 20));
  assert.equal(Math.round((await world.state(hive, 1))!.weather.windSpeed), 20);
});
test('a journey is never written from a weather that is on its way', async () => {
  const clock = { t: MORNING }, weather = slow(), store = await openStore(await freshDatabase()), open = () => createWorld({ store, source: weather.ask, now: () => clock.t, random: Math.random, journeys: sameWay(towns, line, villages), towns });
  const world = await open(), hive = (await world.create('hash', 'Miellette', 'a'))!;
  await world.state(hive, 1); clock.t += 2 * HOUR;
  await world.depart(hive, 1, 'v5');
  clock.t += 2 * HOUR; weather.fast = false; weather.wind = 20; // the server stopped for two hours: the forecast it kept still covers them
  const state = (await open()).state(hive, 1);
  assert.equal(await pending(state), true);
  weather.release();
  assert.ok((await state)!.flight.s > 2 * 44_000); // with the wind that blew, not the one it kept
});
test('a bee that fails does not hold back those after her', async () => {
  const log = mock.method(console, 'error', () => {}), { world, hive, store, clock } = await setup(), second = (await world.create('other', 'Butineuse', 'a'))!;
  await world.depart(hive, 1, 'v3'); await world.depart(second, 1, 'v3');
  await store.addSample((await store.bee(hive))!.id, { t: MORNING, s: 0, speed: 25, weather: CALM }); // in the way of her take-off
  clock.advance(HOUR);
  await world.tick();
  assert.equal((await store.bee(hive))!.flight.s, 0);
  assert.ok((await store.bee(second))!.flight.s > 5000);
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
  await world.depart(hive, 1, 'v5');
  assert.equal(new Set(source.asked).size, source.asked.length);
  clock.advance(HOUR); await world.tick(); clock.advance(2 * HOUR); await world.tick();
  assert.deepEqual([source.calls(START), source.calls('43.8,6.0')], [1, 2]);
});
test('the state in flight: speed, sky and forecast', async () => {
  const { world, hive, store, clock } = await setup({ weather: tailwind });
  await store.save(1, { flight: { ...(await store.bee(hive))!.flight, s: 140_000 }, samples: [], events: [] }); // the end of the line is in reach
  await world.depart(hive, 1, 'end');
  clock.advance(90_000);
  const state = (await world.state(hive, 1))!;
  assert.equal(Math.round(state.speed), 45);
  assert.equal(state.weather.windSpeed.toFixed(6), '20.000000');
  assert.ok(state.sunrise < MORNING && state.sunset > state.now);
  assert.deepEqual(state.forecast, { landsAt: state.forecast.landsAt, landsS: line.length });
  assert.ok(Math.abs(state.forecast.landsAt - (MORNING + 92 / 45 * HOUR)) < 5 * MINUTE);
  assert.equal(state.wind48[0].t, at('2026-06-21T07:00'));
  assert.ok(state.wind48.length === 48 && state.wind48.every(({ t, along }, i) => t === state.wind48[0].t + i * HOUR && Math.round(along) === 20)); // positive: it pushes
  clock.t = state.forecast.landsAt + HOUR;
  const arrived = (await world.state(hive, 1))!;
  assert.deepEqual([arrived.flight.phase, arrived.flight.t, arrived.speed], ['arrived', state.forecast.landsAt, 0]);
  const again = (await world.depart(hive, 1, 'end'))!;
  assert.deepEqual([again.left, again.state.flight.phase], [false, 'arrived']);
});
test('the snow on the ground is kept with each sample of the journey, for the day it is drawn again', async () => {
  const START_OF_SNOW = at('2026-01-07T09:00'), clock = { t: START_OF_SNOW }, answer = structuredClone(snowyDays);
  answer.hourly.snowfall = answer.hourly.snowfall.map(() => 0.5); answer.hourly.temperature_2m = answer.hourly.temperature_2m.map(() => -3);
  const store = await openStore(await freshDatabase()), world = await createWorld({ store, source: async cell => parseOpenMeteo(answer, cell), now: () => clock.t, random: Math.random, journeys: sameWay(towns, line, villages), towns }), hive = (await world.create('hash', 'Miellette', 'a'))!;
  await world.depart(hive, 1, 'v5');
  clock.t += 2 * HOUR;
  assert.equal((await world.state(hive, 1))!.weather.snowDepth, 18); // 36 hours of half a centimetre: what the phone draws now
  const samples = await store.samples((await store.bee(hive))!.id);
  assert.deepEqual([samples[0].weather.snowDepth, Math.round(samples.at(-1)!.weather.snowDepth)], [17, 18]); // and what it will draw when she comes back to that place
});

// Several bees.
type Options = { t?: number; weather?: (cell: string, hour: number) => Weather };
/** A hive in calm air, with these cards besides the first one, these objects, and this level. */
async function hiveWith({ cards = [] as string[], items = [] as string[], level = 1, random = Math.random as () => number, spots = [] as Spot[], ...options }: Options & { cards?: string[]; items?: string[]; level?: number; random?: () => number; spots?: Spot[] } = {}) {
  const game = await setup({ ...CALM_AIR, ...options }), { store, hive, clock, source } = game;
  const world = await createWorld({ store, source, now: () => clock.t, random, journeys: sameWay(towns, line, villages, { spots }), towns, accessories });
  for (const card of cards) await store.addCard(hive, card, 'talk', game.clock.t);
  for (const item of items) await store.addItem(hive, item, 'road', game.clock.t);
  await store.setLevel(hive, level);
  return {
    ...game, world, outfits: async () => (await store.bees(hive)).map(bee => bee.outfit),
    /** Puts her at the end of the line, or on the last kilometre before it, in flight: she arrives at `landsAt`. */
    async arrive(sister: number) { const { id, flight } = (await store.bee(hive, sister))!; await store.save(id, { flight: { ...flight, phase: 'arrived', s: line.length, t: clock.t, stage: 1, destination: null }, samples: [], events: [] }); },
    async nearTheEnd(sister: number) {
      const { id, flight } = (await store.bee(hive, sister))!;
      await store.save(id, { flight: { ...flight, phase: 'flying', s: line.length - 1000, t: clock.t, stage: 1, wokenAt: clock.t, destination: line.length }, samples: [], events: [] });
      return (await world.state(hive, sister))!.forecast.landsAt;
    },
  };
}

test('two bees fly at once, each on her own way', async () => {
  const { world, hive, clock } = await hiveWith({ cards: ['b'], level: 2 });
  await world.depart(hive, 1, 'v5'); clock.advance(HOUR);
  const { sent, refused } = await world.send(hive, 'b');
  assert.deepEqual([sent, refused], [2, null]);
  await world.depart(hive, 2, 'v3'); clock.advance(HOUR);
  const { now, bees, level, seats, km, nextAt, pseudo, canMove, villages: seen } = await world.player(hive), [one, two] = [(await world.state(hive, 1))!, (await world.state(hive, 2))!];
  assert.deepEqual([one, two].map(state => [state.sister, state.town, state.flight.phase, state.halt!.id, state.talk, Math.round(state.flight.s / 1000)]), [[1, 'a', 'flying', 'v5', null, 50], [2, 'b', 'flying', 'v3', null, 25]]);
  assert.deepEqual(bees, [one, two].map(({ flight, forecast }, i) => ({
    sister: i + 1, town: 'ab'[i], nth: 1, phase: 'flying', km: flight.s / 1000, halt: ['Village 5', 'Village 3'][i], landsAt: forecast.landsAt, energy: flight.energy, outfit: [`pet-${'ab'[i]}`], arrivedAt: null, talk: false, canLeave: false,
  })));
  assert.deepEqual([now, pseudo, level, seats, nextAt, canMove, seen, Math.round(km)], [clock.t, 'Miellette', 2, 2, 1500, false, 0, 75]);
});
test('the player knows which bee can leave: one who rests, with a halt in reach now', async () => {
  const { world, hive, store, clock } = await hiveWith({ cards: ['b'], level: 2 }), can = async () => (await world.player(hive)).bees.map(bee => bee.canLeave);
  await world.send(hive, 'b');
  assert.deepEqual(await can(), [true, true]);
  const { id, flight } = (await store.bee(hive, 1))!;
  await store.save(id, { flight: { ...flight, s: 20_000, stage: 1, energy: 0, t: clock.t, wokenAt: clock.t }, samples: [], events: [] });
  await world.depart(hive, 2, 'v5'); clock.advance(MINUTE);
  assert.deepEqual([await can(), (await world.state(hive, 1))!.stops.some(stop => stop.inReach)], [[false, false], false]);
  clock.advance(2 * HOUR);
  assert.deepEqual([await can(), (await world.state(hive, 1))!.stops.some(stop => stop.inReach)], [[true, false], true]);
});
test('what the player has, and what her bees have done', async () => {
  const { world, hive, store, clock, arrive } = await hiveWith({ cards: ['c'], items: ['hat'], level: 5 }), born = await world.player(hive);
  assert.deepEqual([born.canMove, born.km, born.nextAt, born.hours, born.items, born.scenes, born.pace], [true, 0, null, 0, ['hat'], [], 1]);
  assert.deepEqual(born.cards, [{ town: 'a', source: 'first', t: MORNING }, { town: 'c', source: 'talk', t: MORNING }]);
  await world.depart(hive, 1, 'v2'); clock.advance(2 * HOUR);
  await store.addTally(1, 1, { hours: 1.5, night: 12, rain: 6, tailwind: 21 }, 'v2'); // before the first look at the player, which would count that stage
  const landed = (await world.player(hive)).bees[0];
  assert.deepEqual([landed.phase, landed.halt, landed.landsAt, Math.round(landed.energy)], ['resting', 'Village 2', null, 64]); // 60 at the landing, and 24 minutes of rest
  await arrive(1); await world.send(hive, 'a'); await world.send(hive, 'c');
  await store.addTally(2, 1, { hours: 2, night: 90, rain: 1, tailwind: 9 }, null); await store.addTalk(1, 1, null, true);
  await store.addScene(hive, clock.t, { kind: 'level', sister: 1, stage: 1, level: 2, gift: null });
  const player = await world.player(hive), badge = Object.fromEntries(player.badges.map(({ id, value, rank, next }) => [id, [value, rank, next]]));
  assert.deepEqual(player.bees.map(bee => [bee.sister, bee.town, bee.nth, bee.phase, bee.arrivedAt]), [[1, 'a', 1, 'arrived', clock.t], [2, 'a', 2, 'resting', null], [3, 'c', 1, 'resting', null]]);
  assert.deepEqual([player.hours, player.villages, player.km, player.canMove, player.scenes.map(({ kind }) => kind)], [3.5, 1, 232, false, ['level', 'arrived', 'wheel']]);
  assert.deepEqual(player.items, ['hat', 'pet-a']); // she brought hers
  // Four open towns in three regions: the steps never ask for more.
  assert.deepEqual(badge, { gatherer: [1, 0, 4], digger: [2, 0, 10], chatter: [1, 0, 10], regular: [1, 0, 10], nightowl: [102, 1, 1000], soaked: [7, 1, 25], windswept: [21, 1, 35], tour: [1, 0, 3] });
});
test('a hive is born in an open town only, with the object of its bee', async () => {
  const { world, store, outfits } = await hiveWith();
  for (const [i, from] of ['nowhere', 'shut', '__proto__', 7, null, undefined].entries()) assert.deepEqual([await world.create(`no-${i}`, 'Miellette', from), await store.hiveOf(`no-${i}`)], [null, undefined]);
  assert.deepEqual([await outfits(), (await store.bee((await world.create('yes', 'Butineuse', 'd'))!))!.outfit], [[['pet-a']], ['pet-d']]);
});
test('why a bee does not leave', async () => {
  const { world, hive, store, clock } = await hiveWith();
  assert.deepEqual([(await world.send(hive, 'nowhere')).refused, (await world.send(hive, 'shut')).refused, (await world.send(hive, 'b')).refused, (await world.send(hive, 'a')).refused], ['bad-town', 'bad-town', 'no-card', 'on-her-way']);
  await store.addCard(hive, 'b', 'talk', clock.t);
  const { sent, refused, player } = await world.send(hive, 'b');
  assert.deepEqual([sent, refused, player.bees.length], [null, 'full', 1]); // the first level has one seat
});
test('a seat is free as soon as she arrives, before any tick', async () => {
  const { world, hive, clock, nearTheEnd } = await hiveWith({ cards: ['b'] });
  clock.t = await nearTheEnd(1);
  const { sent, player } = await world.send(hive, 'b');
  assert.deepEqual([sent, player.bees.map(bee => bee.phase)], [2, ['arrived', 'resting']]);
});
test('two touches send one bee', async () => {
  const { world, hive, store } = await hiveWith({ cards: ['b'], level: 3 }), touches = await Promise.all([world.send(hive, 'b'), world.send(hive, 'b')]);
  assert.deepEqual([touches.map(x => x.sent), touches.map(x => x.refused), touches.map(x => x.player.bees.length)], [[2, null], [null, 'on-her-way'], [2, 2]]);
  assert.equal((await store.bees(hive)).length, 2);
});
test('a sister leaves without the object that another one wears', async () => {
  const { world, hive, store, clock, outfits, arrive } = await hiveWith({ cards: ['b'], level: 2 });
  await arrive(1); await store.addItem(hive, 'pet-a', 'pet', clock.t);
  await world.send(hive, 'b');
  assert.equal(await world.wear(hive, 2, ['pet-b', 'pet-a']), null);
  assert.equal((await world.send(hive, 'a')).sent, 3);
  assert.deepEqual(await outfits(), [['pet-a'], ['pet-b', 'pet-a'], []]);
  await arrive(2);
  await world.send(hive, 'b'); // her object never reached the trunk
  assert.deepEqual((await outfits())[3], []);
  await arrive(4); await store.addItem(hive, 'pet-b', 'pet', clock.t);
  await world.send(hive, 'b'); // free: she who wore it has arrived
  assert.deepEqual(await outfits(), [['pet-a'], ['pet-b', 'pet-a'], [], [], ['pet-b']]);
});
test('an object changes bee in flight, and she who has arrived keeps her picture', async () => {
  const { world, hive, outfits, nearTheEnd, clock } = await hiveWith({ cards: ['b', 'c'], items: ['hat'], level: 3 });
  assert.equal(await world.wear(hive, 1, ['hat']), null);
  clock.t = await nearTheEnd(1); await world.tick();
  await world.send(hive, 'b'); await world.send(hive, 'c');
  await world.depart(hive, 2, 'v3'); await world.depart(hive, 3, 'v3'); clock.advance(MINUTE);
  assert.equal(await world.wear(hive, 2, ['hat']), null);
  assert.deepEqual((await outfits()).slice(0, 2), [['hat'], ['hat']]);
  assert.equal(await world.wear(hive, 3, ['hat']), null);
  assert.deepEqual(await outfits(), [['hat'], [], ['hat']]);
  assert.deepEqual([await world.wear(hive, 1, []), await world.wear(hive, 1, ['hat'])], ['arrived', 'arrived']);
  assert.deepEqual(await outfits(), [['hat'], [], ['hat']]); // refused, it takes nothing off the others
});
test('what cannot be worn', async () => {
  const { world, hive, outfits } = await hiveWith({ items: ['hat', 'cap'] });
  for (const items of [undefined, 'hat', ['nothing'], ['hat', 'cap'], ['hat', 'hat'], [null]]) assert.equal(await world.wear(hive, 1, items), 'bad-outfit');
  assert.deepEqual([await world.wear(hive, 1, ['bag']), await world.wear(hive, 1, ['pet-b']), await world.wear(hive, 2, ['hat'])], ['not-owned', 'not-owned', 'no-bee']);
  assert.deepEqual(await outfits(), [['pet-a']]);
});
test('two bees dressed at once in the same object: one has it', async () => {
  const { world, hive, outfits } = await hiveWith({ cards: ['b', 'c'], items: ['hat'], level: 3 });
  await world.send(hive, 'b'); await world.send(hive, 'c');
  assert.deepEqual(await Promise.all([world.wear(hive, 2, ['hat']), world.wear(hive, 3, ['hat'])]), [null, null]);
  assert.equal((await outfits()).filter(outfit => outfit.includes('hat')).length, 1);
});
test('she who has just arrived, before any tick, keeps what she wore', async () => {
  const { world, hive, clock, outfits, nearTheEnd } = await hiveWith({ cards: ['b'], items: ['hat'], level: 2 });
  await world.send(hive, 'b'); await world.wear(hive, 1, ['hat']);
  clock.t = await nearTheEnd(1);
  assert.equal(await world.wear(hive, 2, ['hat']), null);
  assert.deepEqual(await outfits(), [['hat'], ['hat']]);
});
test('the pet object of a bee on her way is hers alone', async () => {
  const { world, hive, outfits, arrive } = await hiveWith({ cards: ['b'], items: ['pet-b', 'hat'], level: 2 });
  assert.equal(await world.wear(hive, 1, ['hat', 'pet-b']), null); // nobody has left from there yet
  await world.depart(hive, 1, 'v5');
  await world.send(hive, 'b');
  assert.deepEqual(await outfits(), [['hat'], ['pet-b']]);
  assert.equal(await world.wear(hive, 1, ['pet-b']), 'reserved');
  assert.equal(await world.wear(hive, 2, []), null);
  assert.equal(await world.wear(hive, 1, ['pet-b']), 'reserved'); // hers, even in the trunk
  assert.equal(await world.wear(hive, 2, ['pet-b']), null);
  await arrive(2);
  assert.equal(await world.wear(hive, 1, ['pet-b']), null);
  assert.deepEqual(await outfits(), [['pet-b'], ['pet-b']]);
});
test('one object a day for the player, whichever bee she looks at', async () => {
  const spots = Array.from({ length: 460 }, (_, i): Spot => ({ id: `tree-${i}`, s: i * 500, x: 0, y: 0, z: 0, kind: 'tree' })), { world, hive, store, clock } = await hiveWith({ cards: ['b'], items: ['hat'], level: 2, random: () => 0, spots });
  await world.send(hive, 'b');
  await world.depart(hive, 1, 'v5'); await world.depart(hive, 2, 'v5'); clock.advance(MINUTE);
  const glimmer = (await world.presence(hive, 1, 0))!;
  assert.equal(glimmer.item, 'cap'); // neither what she has, nor the pet object of a town
  assert.equal(await world.presence(hive, 2, 0), null);
  assert.equal(await world.touch(hive, 2, glimmer.id), null); // it waits for the other one
  clock.t = glimmer.passesAt;
  assert.deepEqual([(await world.touch(hive, 1, glimmer.id))!.given, (await world.touch(hive, 1, glimmer.id))!.given, await store.items(hive)], [true, false, ['hat', 'cap']]);
  clock.advance(31 * MINUTE);
  assert.equal(await world.presence(hive, 2, 0), null); // a draw is due, and the object of the day is gone
  assert.deepEqual([await store.encounters(2), (await store.hive(hive)).draws.today, (await store.hive(hive)).draws.empty], [[], 1, 1]);
  clock.t = MORNING + DAY; // both have landed: they leave again
  await world.depart(hive, 2, 'v7'); clock.advance(MINUTE);
  assert.equal((await world.presence(hive, 2, 0))!.item, 'bag');
});
test('while an object waits for one bee, a draw puts nothing before her sister', async () => {
  const spots: Spot[] = [18_000, 40_000].map(s => ({ id: `tree-${s}`, s, x: 0, y: 0, z: 0, kind: 'tree' })), { world, hive, store, clock } = await hiveWith({ cards: ['b'], level: 2, random: () => 0, spots }); // the first one is 43 minutes away
  await world.send(hive, 'b');
  await world.depart(hive, 1, 'v5'); await world.depart(hive, 2, 'v5'); clock.advance(MINUTE);
  const glimmer = (await world.presence(hive, 1, 0))!;
  clock.advance(31 * MINUTE);
  assert.equal(await world.presence(hive, 2, 0), null);
  assert.deepEqual([(await store.hive(hive)).draws.lastDraw, (await world.presence(hive, 1, 0))!.id, await store.encounters(2)], [clock.t, glimmer.id, []]); // the draw is spent, and the first object still waits
  clock.t = glimmer.passesAt + 21_000; // missed
  clock.advance(31 * MINUTE);
  assert.equal((await world.presence(hive, 2, 0))!.spot.id, 'tree-40000');
});
test('the first town can change until she flies', async () => {
  const { world, hive, store, clock } = await hiveWith();
  for (const to of ['nowhere', 'shut', 7]) assert.equal((await world.firstTown(hive, to)).refused, 'bad-town');
  const { refused, player } = await world.firstTown(hive, 'b');
  assert.deepEqual([refused, player.canMove, player.cards, player.bees.map(bee => [bee.town, bee.outfit])], [null, true, [{ town: 'b', source: 'first', t: MORNING }], [['b', ['pet-b']]]]);
  await world.depart(hive, 1, 'v1');
  const late = await world.firstTown(hive, 'c');
  assert.deepEqual([late.refused, late.player.canMove, late.player.bees[0].town], ['too-late', false, 'b']);
  clock.advance(HOUR); // at rest again, but she has flown
  assert.deepEqual([(await world.firstTown(hive, 'c')).refused, (await store.cards(hive)).map(card => card.town)], ['too-late', ['b']]);
});
test('another hive’s bee does not exist', async () => {
  const { world, hive, store, outfits } = await hiveWith({ items: ['hat'] }), other = (await world.create('other', 'Butineuse', 'b'))!;
  await store.addBee(other, { town: 'c', outfit: [] }, line.version, (await store.bee(other))!.flight);
  for (const sister of [2, 7]) {
    assert.deepEqual(await Promise.all([world.state(hive, sister), world.depart(hive, sister, 'v1'), world.log(hive, sister), world.sheet(hive, sister, 1), world.presence(hive, sister, 0), world.touch(hive, sister, 1), world.out(hive, sister)]), Array(7).fill(null));
    assert.equal(await world.wear(hive, sister, ['hat']), 'no-bee');
  }
  assert.deepEqual([await outfits(), (await store.bees(other)).map(bee => bee.flight.phase)], [[['pet-a']], ['resting', 'resting']]);
});
test('the way out opens for the hive, whichever bee she looks at', async () => {
  const { world, hive, clock, nearTheEnd } = await hiveWith({ cards: ['b'], level: 2 });
  await world.send(hive, 'b');
  const landsAt = await nearTheEnd(2);
  assert.deepEqual((({ out, state }) => [out, state.sister, state.plateau])((await world.out(hive, 1))!), [false, 1, null]);
  clock.t = landsAt; // no tick has seen her arrive
  assert.deepEqual((({ out, state }) => [out, state.sister, state.plateau!.sister, state.plateau!.outAt])((await world.out(hive, 1))!), [true, 1, 2, landsAt]);
});
test('a bee whose weather cannot be read flies in calm air, and one that fails stays where she was: the others go on', async () => {
  const log = mock.method(console, 'error', () => {}), db = await freshDatabase(), store = await openStore(db), clock = { t: MORNING };
  const source = async (cell: string) => {
    if (Number(cell.split(',')[0]) > 45.65) throw new Error('down'); // the first kilometres
    return { cell, start: MIDNIGHT - 240 * HOUR, hours: Array(400).fill(tailwind()) };
  };
  const world = await createWorld({ store, source, now: () => clock.t, random: Math.random, journeys: sameWay(towns, line, villages), towns, accessories }), hive = (await world.create('hash', 'Miellette', 'a'))!;
  await store.setLevel(hive, 3);
  for (const card of ['b', 'c']) { await store.addCard(hive, card, 'talk', MORNING); await world.send(hive, card); }
  const ahead = (await store.bee(hive, 2))!;
  await store.save(ahead.id, { flight: { ...ahead.flight, s: 100_000 }, samples: [], events: [] });
  await world.depart(hive, 1, 'v4'); await world.depart(hive, 2, 'v9'); await world.depart(hive, 3, 'v4');
  clock.t += 5 * MINUTE;
  const flown = async () => (await world.player(hive)).bees.map(bee => bee.km);
  const [one, two, three] = await flown();
  assert.ok(Math.abs(one - 25 / 12) < 0.05 && one === three && two > 103.5, `${one} ${two}`); // 25 km/h in calm air, 45 with the wind
  await store.addSample(1, { t: clock.t - clock.t % (5 * MINUTE) + 5 * MINUTE, s: 0, speed: 25, weather: CALM }); // in the way of the first one
  clock.t += 10 * MINUTE;
  const after = await flown();
  assert.deepEqual([after[0], after[1] > two, after[2] > three], [one, true, true]);
  assert.equal(await world.wear(hive, 2, []), null);
  await assert.rejects(world.state(hive, 1), /duplicate key/);
  assert.ok(log.mock.calls.every(({ arguments: [text] }) => !/Miellette|hash/.test(String(text))));
  log.mock.restore();
});
