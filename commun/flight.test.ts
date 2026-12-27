import assert from 'node:assert/strict';
import test from 'node:test';
import { advance, arrivals, depart, energyAt, energyToLeave, forecast, hasCoffee, lostKm, wake, type Flight, type WeatherLookup } from './flight.ts';
import { pointAt, type Line } from './line.ts';
import { DAY, HOUR, MINUTE, sunTimes } from './sun.ts';
import { CALM, cellOf } from './weather.ts';

// A straight test line between Lyon and Valensole.
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const calm: WeatherLookup = () => CALM;
const storm: WeatherLookup = (cell, t) => ({ ...CALM, windSpeed: 20 + 15 * Math.sin(t / HOUR) + Number(cell.split(',')[0]) - 45, windFrom: (t / MINUTE) % 360 });

const at = (iso: string) => Date.parse(`${iso}Z`);
const rise = (lon: number, lat: number, day: string) => sunTimes(lon, lat, at(`${day}T12:00`)).sunrise;
const newborn: Flight = { phase: 'resting', s: 0, t: at('2026-06-20T12:00'), stage: 0, wokenAt: null, landing: null, destination: null, free: false, energy: 100 };
const woken = (f: Flight, t: number): Flight => { const done = wake(line, f, t); assert.ok('flight' in done, JSON.stringify(done)); return done.flight; };
const left = (f: Flight, to: number, t: number) => { const done = depart(line, f, to, t); assert.ok('flight' in done, JSON.stringify(done)); return done.flight; };
const near = (t: number, s: number, iso: string, km: number) => assert.ok(Math.abs(t - at(iso)) <= 2 * MINUTE && Math.abs(s / 1000 - km) <= 1.5, `${new Date(t).toISOString()} at ${s} m, expected ${iso} at km ${km}`);

test('21 June, from sunrise: Valensole the same day', () => {
  const { flight, events } = advance(line, woken(newborn, rise(4.832, 45.7578, '2026-06-21')), at('2026-06-22T00:00'), calm);
  assert.deepEqual(events.map(e => e.kind), ['wake', 'arrived']);
  near(events[1].t, events[1].s, '2026-06-21T13:08', 232);
  assert.deepEqual([flight.phase, flight.s, flight.landing, flight.stage], ['arrived', line.length, null, 1]);
});
test('21 June, from noon: she lands at sunset', () => {
  const { flight, events } = advance(line, woken(newborn, at('2026-06-21T12:00')), at('2026-06-22T00:00'), calm);
  assert.deepEqual(events.map(e => e.kind), ['wake', 'landed']);
  near(events[1].t, events[1].s, '2026-06-21T19:25', 185);
  assert.deepEqual([flight.phase, flight.landing], ['resting', 'sunset']);
});
const december = woken(newborn, rise(4.832, 45.7578, '2026-12-21'));
test('21 December, from sunrise: two days', () => {
  const first = advance(line, december, at('2026-12-22T00:00'), calm), landed = first.events[1];
  near(landed.t, landed.s, '2026-12-21T16:02', 218);
  const { sunrise } = sunTimes(5.91, 43.96, at('2026-12-22T12:00'));
  near(sunrise, landed.s, '2026-12-22T07:09', 218);
  const second = advance(line, woken(first.flight, sunrise + MINUTE), at('2026-12-23T00:00'), calm), arrived = second.events[1];
  assert.equal(arrived.kind, 'arrived');
  near(arrived.t, arrived.s, '2026-12-22T07:43', 232);
  assert.equal(second.flight.stage, 2);
});

// She slept at kilometre 50; the next morning is 21 June.
const share = 50 / 232, SUNRISE = rise(4.832 + (5.98 - 4.832) * share, 45.7578 + (43.84 - 45.7578) * share, '2026-06-21');
const rested: Flight = { ...newborn, s: 50_000, stage: 1, wokenAt: at('2026-06-20T17:00'), landing: 'sunset', t: at('2026-06-20T20:00') };
const NOON = at('2026-06-21T12:00'), MIDNIGHT = at('2026-06-21T00:00'), T0 = at('2026-06-21T07:52');
const wokenAt0752 = woken(rested, T0);

test('one long catch-up equals minute-by-minute steps', () => {
  const starts = [T0, T0 + 23_456, T0 + 5 * HOUR]; // woken at the last one, she lands on the way
  for (const [f0, start] of starts.flatMap(t => [[woken(rested, t), t], [left(rested, 120_000, t), t]] as const)) {
    const all = advance(line, f0, start + 10 * HOUR, storm);
    let f = f0; const samples = [], events = [];
    for (let t = start; t <= start + 10 * HOUR; t += MINUTE) { const step = advance(line, f, t, storm); f = step.flight; samples.push(...step.samples); events.push(...step.events); }
    assert.deepEqual(all, { flight: f, samples, events });
  }
});
test('the state never runs ahead of the clock', () => {
  const { flight } = advance(line, wokenAt0752, T0 + 90_000, calm);
  assert.deepEqual([flight.t, Math.round(flight.s)], [T0 + MINUTE, 50_417]); // whole minutes: `t` says which instant `s` is for
});
test('a late wake-up loses the hours since she began to wait', () => {
  assert.equal(lostKm(line, rested, SUNRISE, SUNRISE + 78 * MINUTE), 32);         // the rules' own example
  assert.equal(lostKm(line, rested, SUNRISE, SUNRISE + 120 * MINUTE), 50);
  assert.equal(lostKm(line, newborn, NOON - 2 * HOUR, NOON), 50);                 // the first morning counts like the others
  assert.equal(lostKm(line, rested, SUNRISE, MIDNIGHT), 0);
  assert.equal(lostKm(line, rested, SUNRISE, at('2026-06-21T21:00')), 0);
  assert.equal(lostKm(line, wokenAt0752, SUNRISE, NOON), 0);
});
test('samples fall on five-minute marks, plus take-off and landing', () => {
  const { samples, flight: landed } = advance(line, wokenAt0752, T0 + 20 * HOUR, calm), short = advance(line, woken(rested, NOON), T0 + 20 * HOUR, calm);
  assert.ok(samples.length > 50 && samples.slice(1, -1).every(x => x.t % (5 * MINUTE) === 0));
  assert.equal(samples[0].t, wokenAt0752.t); assert.equal(samples.at(-1)!.s, landed.s);
  assert.equal(short.samples.at(-1)!.s, short.flight.s);
  assert.equal(short.samples.filter(x => x.t === NOON).length, 1); // woken on a mark: one sample, not two
});
test('no wake-up, no departure', () => assert.equal(advance(line, rested, T0 + 3 * DAY, calm).flight.s, rested.s));
test('sunset three kilometres short: she sleeps there', () => {
  const close = woken({ ...rested, s: 219_000 }, at('2026-06-21T18:59')), shortOfValensole = advance(line, close, at('2026-06-22T12:00'), calm).flight;
  assert.equal(shortOfValensole.phase, 'resting');
  assert.ok(line.length - shortOfValensole.s > 2000 && line.length - shortOfValensole.s < 4000, String(shortOfValensole.s));
});
test('night refuses a wake-up', () => {
  assert.deepEqual(wake(line, rested, MIDNIGHT), { refused: 'night' });
  assert.deepEqual(wake(line, wokenAt0752, NOON), { refused: 'flying' });
  assert.deepEqual(wake(line, { ...rested, phase: 'arrived', s: line.length }, NOON), { refused: 'arrived' });
});
test('sunrise itself is day, one millisecond before is not', () => {
  assert.ok('flight' in wake(line, rested, SUNRISE));
  assert.deepEqual(wake(line, rested, SUNRISE - 1), { refused: 'night' });
});
test('without energy she lands where she is, and a wake-up fills the gauge', () => {
  const { flight, events } = advance(line, { ...wokenAt0752, energy: 0 }, NOON, calm);
  assert.deepEqual([flight.phase, flight.s, flight.landing], ['resting', rested.s, 'energy']);
  assert.deepEqual(events.at(-1), { kind: 'landed', t: T0, s: rested.s });
  assert.equal(woken({ ...rested, energy: 0 }, T0).energy, 100);
});

test('the forecast is what then happens', () => {
  const real = advance(line, december, december.t + DAY, storm).events.at(-1)!, said = forecast(line, december, storm, Infinity);
  assert.deepEqual([said.landsAt, said.landsS], [real.t, real.s]);
  const calmOne = forecast(line, december, calm, Infinity);
  near(calmOne.landsAt, calmOne.landsS, '2026-12-21T16:02', 218);
  assert.equal(calmOne.stagesLeft, 1); // the next morning's
});
test('beyond the horizon she is counted at 25 km/h, and the weather is not asked', () => {
  const asked: number[] = [], horizon = december.t + 2 * HOUR;
  const gale: WeatherLookup = (_, t) => { asked.push(t); return { ...CALM, windSpeed: 40, windFrom: 157 }; };
  const { landsS } = forecast(line, december, gale, horizon), hours = (at('2026-12-21T16:02') - horizon) / HOUR;
  assert.ok(Math.abs(landsS / 1000 - (2 * 5 + hours * 25)) < 1.5, String(landsS));
  assert.ok(asked.length && Math.max(...asked) < horizon);
});
test('a resting bee is forecast as woken now, or at sunrise when it is night', () => {
  const now = { ...rested, t: NOON }, day = forecast(line, now, calm, Infinity), night = forecast(line, rested, calm, Infinity);
  assert.deepEqual(day, forecast(line, woken(now, NOON), calm, Infinity));
  assert.deepEqual(night, forecast(line, woken(rested, SUNRISE), calm, Infinity));
});
test('an arrival leaves nothing to fly', () => {
  const { landsAt, landsS, stagesLeft } = forecast(line, wokenAt0752, calm, Infinity);
  assert.deepEqual([landsS, stagesLeft], [line.length, 0]);
  const { flight } = advance(line, wokenAt0752, landsAt, calm);
  assert.deepEqual([flight.phase, flight.t], ['arrived', landsAt]);
  assert.deepEqual(forecast(line, flight, calm, Infinity), { landsAt, landsS, stagesLeft });
});
test('the weather is read in the cell she flies over', () => {
  const cells = new Set<string>();
  advance(line, wokenAt0752, T0 + HOUR, cell => { cells.add(cell); return CALM; });
  assert.ok(cells.has(cellOf(5.08, 45.34)) && cells.size > 1);
});
test('every instant that comes out is a whole millisecond', () => {
  for (const weather of [calm, storm]) for (const start of [T0, T0 + 23_456, SUNRISE]) {
    const f0 = woken(rested, start), { flight, samples, events } = advance(line, f0, start + DAY, weather), { landsAt } = forecast(line, f0, weather, Infinity);
    for (const t of [flight.t, landsAt, ...samples.map(x => x.t), ...events.map(e => e.t)]) assert.ok(Number.isInteger(t), String(t));
  }
});

// The road: she flies to a village, a point of energy for each kilometre.
const T1 = at('2026-06-21T08:00');
const inn = (facts: Partial<Flight> = {}): Flight => ({ ...newborn, s: 50_000, t: T1, stage: 1, wokenAt: T1 - 2 * HOUR, ...facts }); // she took off this morning: no coffee left
const dawnAt = (s: number, day: string) => { const { lon, lat } = pointAt(line, s); return rise(lon, lat, day); };

test('she lands where she was sent, by night too, and a kilometre costs a point', () => {
  const evening = at('2026-06-21T21:00'), { flight, events } = advance(line, left(inn({ t: evening }), 90_000, evening), evening + 5 * HOUR, calm);
  assert.deepEqual(events.map(e => [e.kind, e.s]), [['wake', 50_000], ['landed', 90_000]]);
  assert.deepEqual([flight.phase, flight.s, flight.destination, flight.free, flight.t], ['resting', 90_000, null, false, events[1].t]);
  assert.ok(Math.abs(flight.energy - 60) < 1e-6 && Math.abs(flight.t - evening - 1.6 * HOUR) < MINUTE);
});
test('a headwind makes the flight longer, not dearer', () => {
  const go = (weather: WeatherLookup) => advance(line, left(inn(), 70_000, T1), T1 + DAY, weather).flight, against = go(() => ({ ...CALM, windSpeed: 20, windFrom: 157 })), none = go(calm);
  assert.deepEqual([Math.round((against.t - T1) / MINUTE), Math.round((none.t - T1) / MINUTE)], [240, 48]);
  assert.ok(Math.abs(against.energy - 80) < 1e-6 && Math.abs(none.energy - 80) < 1e-6);
});
test('the end of the line is an arrival', () => assert.deepEqual((({ phase, s, destination }) => [phase, s, destination])(advance(line, left(inn({ s: 200_000 }), line.length, T1), T1 + DAY, calm).flight), ['arrived', line.length, null]));
test('a free flight costs nothing', () => assert.equal(advance(line, { ...left(inn(), 70_000, T1), free: true }, T1 + DAY, calm).flight.energy, 100));
test('at rest the gauge climbs ten points an hour, to a hundred, and the row does not move', () => {
  const f = inn({ energy: 20 });
  assert.deepEqual([0, 6 * MINUTE, 3 * HOUR, 8 * HOUR, 72 * HOUR].map(rest => energyAt(f, T1 + rest)), [20, 21, 50, 100, 100]);
  assert.deepEqual(advance(line, f, T1 + 3 * DAY, calm).flight, f);
});
test('in flight the gauge follows her place, and never goes under zero', () => {
  const f = { ...inn({ energy: 30 }), phase: 'flying', destination: 80_000 } as Flight;
  assert.deepEqual([energyAt(f, T1), energyAt(f, T1, 62_000), energyAt(f, T1, 80_001), energyAt({ ...f, free: true }, T1, 62_000)], [30, 18, 0, 30]);
});
test('what refuses a departure', () => {
  const why = (f: Flight, to: number) => { const done = depart(line, f, to, T1); return 'refused' in done ? done.refused : 'left'; };
  assert.deepEqual([why(inn(), 50_000), why(inn(), 20_000), why(inn({ energy: 39 }), 90_000), why(inn({ energy: 40 }), 90_000)], ['behind', 'behind', 'far', 'left']);
  assert.deepEqual([why({ ...inn(), phase: 'flying', destination: 60_000 }, 90_000), why({ ...inn(), phase: 'arrived' }, 90_000)], ['flying', 'arrived']);
});
test('the coffee: the first departure after sunrise, once a day, a hundred at most', () => {
  const rise = dawnAt(50_000, '2026-06-21'), yesterday = { energy: 0, wokenAt: rise - 10 * HOUR };
  const coffee = (facts: Partial<Flight>, t: number) => hasCoffee(line, inn(facts), t);
  assert.deepEqual([coffee(yesterday, rise - 1), coffee(yesterday, rise), coffee(yesterday, rise + 15 * HOUR)], [false, true, true]);
  assert.deepEqual([coffee({ wokenAt: rise + HOUR }, rise + 5 * HOUR), coffee({ wokenAt: rise - HOUR }, rise + 5 * HOUR), coffee({ wokenAt: null, stage: 0 }, rise + HOUR)], [false, true, true]);
  assert.equal(coffee(yesterday, at('2026-06-21T22:30')), false); // half past midnight in France: that morning is over, the next one has not come
  assert.equal(energyToLeave(line, inn({ ...yesterday, t: rise, energy: 30 }), rise), 40);
  assert.equal(left(inn({ ...yesterday, t: rise, energy: 95 }), 60_000, rise).energy, 100);
});
test('she never leaves at the very instant she landed: two samples would have one key', () => {
  const landed = inn({ t: T1 });
  assert.deepEqual([woken(landed, T1).wokenAt, woken(landed, T1).t, woken(landed, T1 + 5).wokenAt, woken({ ...newborn, t: T1 }, T1).wokenAt], [T1 + 1, T1 + 1, T1 + 5, T1]);
  assert.deepEqual([left(landed, 60_000, T1).wokenAt, left(landed, 60_000, T1 + 5).wokenAt, left({ ...newborn, t: T1 }, 60_000, T1).wokenAt], [T1 + 1, T1 + 5, T1]);
});
test('the hours of arrival are those of the flight', () => {
  const real = (to: number) => advance(line, left(inn(), to, T1), T1 + DAY, storm).flight.t, [near, far] = arrivals(line, inn(), [70_000, 90_000], T1, storm, Infinity);
  assert.ok(near < far && Math.abs(near - real(70_000)) < MINUTE && Math.abs(far - real(90_000)) < MINUTE);
  assert.deepEqual(arrivals(line, inn(), [], T1, storm, Infinity), []);
});
test('past the horizon the hours of arrival are those of a calm air', () => {
  const against: WeatherLookup = () => ({ ...CALM, windSpeed: 20, windFrom: 157 }), hours = (horizon: number) => arrivals(line, inn(), [60_000, 85_000], T1, against, horizon).map(t => Math.round((t - T1) / MINUTE));
  assert.deepEqual([hours(Infinity), hours(T1 + 2 * HOUR), hours(T1)], [[120, 420], [120, 180], [24, 84]]); // 5 km/h, then 25
});
