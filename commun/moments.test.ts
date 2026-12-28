import assert from 'node:assert/strict';
import test from 'node:test';
import realLine from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import realPlaces from '../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import { advance, depart, type Flight, type Sample } from './flight.ts';
import type { Line, Place } from './line.ts';
import { chooseMoments, placeNote, skyClass, type StageInput } from './moments.ts';
import { DAY, MINUTE } from './sun.ts';
import { CALM, cellOf, type Weather } from './weather.ts';

const at = (s: number, kind: Place['kind'], facts: Partial<Place>): Place => ({ s, at: s, kind, name: null, ...facts });
const commune = (population: number, s = 0, name = 'Commune') => at(s, 'commune', { population, name });
const water = (width: 15 | 50, s = 0) => at(s, 'water', { width });
const relief = (drop: number, s = 0) => at(s, 'relief', { drop });
const building = (facts: Partial<Place>, s = 0) => at(s, 'building', facts);

// A straight test line from Lyon to Valensole. Its highest point is at kilometre 60, and both sides go down.
const end = (s: number, z: number) => ({ s, x: 0, y: 0, z, lon: 4.832 + 1.148 * s / 300_000, lat: 45.7578 - 1.9178 * s / 300_000, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 300_000, points: [end(0, 100), end(60_000, 500), end(300_000, 100)] };
const T0 = Date.parse('2026-12-21T07:20Z'), CLEAR = 1, CLOUD = 3, FOG = 45, RAIN = 61, SNOW = 73, STORM = 95;
const hours = (...runs: [code: number, count: number][]): Weather[] => runs.flatMap(([code, count]) => Array<Weather>(count).fill({ ...CALM, code }));

/** Eight hours from kilometre 0 at 25 km/h, one sample every five minutes. `speed` and `sky` are given the minute of the flight. */
type Plan = Partial<StageInput> & { minutes?: number; speed?: (minute: number) => number; sky?: (minute: number) => number };
function day({ minutes = 480, speed = () => 25, sky = () => CLEAR, ...rest }: Plan = {}): StageInput {
  const samples: Sample[] = [];
  for (let m = 0, s = 0; m <= minutes; s += speed(m) * 5 / 60 * 1000, m += 5) samples.push({ t: T0 + m * MINUTE, s, speed: speed(m), weather: { ...CALM, code: sky(m) } });
  return { line, samples, places: [], finds: [], fights: [], past: () => hours([CLEAR, 240]), ...rest };
}
const between = (from: number, to: number, inside: number, outside: number) => (m: number) => (m >= from && m <= to ? inside : outside);
const slots = (stage: StageInput) => chooseMoments(stage).map(m => m.slot);
const chosenIn = (stage: StageInput, slot: string) => { const found = chooseMoments(stage).find(m => m.slot === slot); assert.ok(found, `no ${slot} in ${slots(stage)}`); return found; };
const minuteOf = (stage: StageInput, slot: string) => (chosenIn(stage, slot).t - T0) / MINUTE;
const pairs = <T>(all: T[]): [T, T][] => all.flatMap((a, i) => all.slice(i + 1).map((b): [T, T] => [a, b]));

const flatDay = day();
const fullPlan: Plan = { speed: between(120, 120, 45, 25), sky: between(240, 290, STORM, CLEAR), places: [commune(150_000, 180_000, 'Big town')] };
const fullDay = day(fullPlan), findAt = (...minutes: number[]) => fullDay.samples.filter(x => minutes.includes((x.t - T0) / MINUTE));

test('notes follow the rules', () => {
  assert.equal(placeNote(commune(20_001)), 10);  assert.equal(placeNote(commune(20_000)), 6);
  assert.equal(placeNote(commune(5_001)), 6);    assert.equal(placeNote(commune(5_000)), 3);
  assert.equal(placeNote(commune(1_001)), 3);    assert.equal(placeNote(commune(1_000)), 0); assert.equal(placeNote(commune(400)), 0);
  assert.equal(placeNote(water(50)), 10);        assert.equal(placeNote(water(15)), 6);
  assert.equal(placeNote(relief(210)), 10);      assert.equal(placeNote(relief(200)), 6);    assert.equal(placeNote(relief(100)), 0);
  assert.equal(placeNote(building({ height: 31 })), 5); assert.equal(placeNote(building({ height: 30 })), 0);
  assert.equal(placeNote(building({ height: 12, nature: 'Château' })), 8);
  assert.equal(placeNote(building({ nature: 'Chapelle' })), 8); // some real ones have no height
});
test('every WMO code Open-Meteo gives has its class', () => {
  const classes = { clear: [0, 1], cloud: [2, 3], fog: [45, 48], rain: [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82], snow: [71, 73, 75, 77, 85, 86], storm: [95, 96, 99] };
  for (const [kind, codes] of Object.entries(classes)) for (const code of codes) assert.equal(skyClass(code), kind, String(code));
});
test('a full day: the five slots, in flight order, each with its note and its place', () => {
  const chosen = chooseMoments(fullDay);
  assert.deepEqual(chosen.map(m => [m.slot, m.note, m.place]), [['wake', 10, null], ['peak', 5, null], ['sky', 10, null], ['place', 10, 'Big town'], ['landing', 10, 'Big town']]);
  assert.deepEqual([minuteOf(fullDay, 'peak'), minuteOf(fullDay, 'sky'), chosen[3].s], [120, 240, 180_000]);
  assert.deepEqual([chosen[0].t, chosen[4].t], [fullDay.samples[0].t, fullDay.samples.at(-1)!.t]);
});

test('a flat day falls back to the highest point, then the middle', () => {
  assert.deepEqual(slots(flatDay), ['wake', 'highest', 'middle', 'landing']);
  assert.ok(Math.abs(chosenIn(flatDay, 'highest').s - 60_000) < 2_100 && Math.abs(chosenIn(flatDay, 'middle').s - 100_000) < 1);
});
test('one flat slot gives the highest point only', () => {
  assert.deepEqual(slots(day({ ...fullPlan, speed: undefined })).sort(), ['highest', 'landing', 'place', 'sky', 'wake']);
  assert.deepEqual(slots(day({ ...fullPlan, sky: undefined })).sort(), ['highest', 'landing', 'peak', 'place', 'wake']);
  assert.deepEqual(slots(day({ ...fullPlan, places: [commune(1_000, 180_000)] })).sort(), ['highest', 'landing', 'peak', 'sky', 'wake']);
});
test('30 km/h is still flat, a little more is not', () => {
  assert.ok(slots(day({ speed: () => 30 })).includes('highest') && !slots(day({ speed: () => 30 })).includes('peak'));
  assert.ok(slots(day({ speed: () => 30.1 })).includes('peak'));
});

test('never two within a fifth of the stage, 10 km and 20 minutes at most, except around a find, which always has its place', () => {
  for (const stage of randomDays(500)) {
    const before = structuredClone([stage.samples, stage.finds]), chosen = chooseMoments(stage);
    assert.ok(chosen.length >= 1 && chosen.length <= 5);
    assert.deepEqual(chosen.filter(m => m.slot === 'find').map(m => m.t), stage.finds.map(x => x.t)); // three at most, in flight order
    const first = stage.samples[0], last = stage.samples.at(-1)!, apart = Math.min(10_000, (last.s - first.s) / 5), apartTime = Math.min(20 * MINUTE, (last.t - first.t) / 5);
    for (const [a, b] of pairs(chosen.filter(m => m.slot !== 'find'))) assert.ok(Math.abs(a.s - b.s) >= apart && Math.abs(a.t - b.t) >= apartTime);
    assert.deepEqual(chosen, chosen.toSorted((a, b) => a.t - b.t));
    assert.deepEqual([chosen.at(-1)!.slot, chosen.at(-1)!.t], ['landing', stage.samples.at(-1)!.t]);
    assert.ok(chosen.every(m => m.note >= 0 && m.note <= 10 && Number.isInteger(m.t)));
    assert.deepEqual([chooseMoments(stage), stage.samples, stage.finds], [chosen, ...before]); // same input, same output, input untouched
  }
});
test('on a short stage the moments keep a fifth of it between them, 10 km and 20 minutes at most', () => {
  const short = day({ minutes: 48, speed: m => (m === 20 ? 40 : 25), places: [commune(6_000, 14_000)] }); // 20 km in 45 minutes
  assert.deepEqual(slots(short), ['wake', 'highest', 'peak', 'place', 'landing']);
  for (const [a, b] of pairs(chooseMoments(short))) assert.ok(Math.abs(a.s - b.s) >= 4_000 && Math.abs(a.t - b.t) >= 9 * MINUTE);
});
test('the lower note gives way, to the next one of its slot', () => {
  const speed = (m: number) => (m === 240 ? 40 : m === 360 ? 36 : 25); // minute 240: kilometre 100
  assert.equal(minuteOf(day({ speed, places: [commune(150_000, 105_000)] }), 'peak'), 360); // 10 beats 3.3
  const beaten = day({ speed, places: [commune(1_500, 105_000), commune(1_400, 40_000)] });
  assert.deepEqual([minuteOf(beaten, 'peak'), chosenIn(beaten, 'place').s], [240, 40_000]);  // 3.3 beats 3
});
test('a slot is compared by what it can still take', () => {
  // The best peak is too near the wake-up. The next one, 2, is under the place, 3, which stays.
  const stage = day({ speed: m => (m === 10 ? 60 : m === 240 ? 36 : 25), places: [commune(1_500, 105_000)] });
  assert.deepEqual([chosenIn(stage, 'place').s, slots(stage).includes('peak')], [105_000, false]);
});
test('over 60 km/h the note stays at 10, and the fastest still wins', () => {
  const peak = chosenIn(day({ speed: m => (m === 120 ? 65 : m === 240 ? 80 : 25) }), 'peak');
  assert.deepEqual([peak.speed, peak.note], [80, 10]);
});
test('at equal notes the first in flight wins', () => {
  assert.equal(minuteOf(day({ speed: m => (m === 120 || m === 240 ? 45 : 25) }), 'peak'), 120);
  assert.equal(chosenIn(day({ places: [relief(150, 90_000), relief(150, 60_000)] }), 'place').s, 60_000);
});

const shown = (...places: Place[]) => { const { kind, s } = chosenIn(day({ places }), 'place'); return [kind, s]; };
const waters = Array.from({ length: 20 }, (_, i) => water(50, 20_000 + i * 8_000)), towns = [commune(30_000, 50_000), commune(60_000, 90_000), commune(40_000, 130_000)];
test('among places of equal note the rarest kind wins, then the biggest, then the first', () => {
  assert.deepEqual(shown(...waters, ...towns, relief(250, 150_000)), ['relief', 150_000]);
  assert.deepEqual(shown(...waters, ...towns), ['commune', 90_000]);
  assert.deepEqual(shown(...waters), ['water', 20_000]);
  assert.deepEqual(shown(relief(210, 40_000), relief(300, 80_000)), ['relief', 80_000]);
  assert.deepEqual(shown(building({ nature: 'Chapelle' }, 40_000), building({ nature: 'Tour, donjon', height: 20 }, 80_000)), ['building', 80_000]);
  assert.deepEqual(shown(...waters, commune(6_000, 90_000)), ['water', 20_000]); // a lower note never wins by being rare
});
test('as many of each kind: relief, then commune, then water', () => {
  assert.deepEqual(shown(water(50, 40_000), commune(30_000, 80_000), relief(250, 120_000)), ['relief', 120_000]);
  assert.deepEqual(shown(water(50, 40_000), commune(30_000, 80_000)), ['commune', 80_000]);
});
test('a kind is not counted through places too near a moment already placed', () => {
  // The storm is placed first, at kilometre 100: two of the three towns are too near it, so one town is left against two waters.
  const stage = day({ sky: between(240, 240, STORM, CLEAR), places: [commune(90_000, 95_000), commune(80_000, 105_000), commune(30_000, 150_000), water(50, 40_000), water(50, 60_000)] });
  assert.deepEqual([minuteOf(stage, 'sky'), chosenIn(stage, 'place').s], [240, 150_000]);
});
test('only the place slot says a kind, and what a remarkable building is', () => {
  assert.deepEqual(chooseMoments(fullDay).map(m => [m.kind, m.nature]), [[null, null], [null, null], [null, null], ['commune', null], [null, null]]);
  assert.equal(chosenIn(day({ places: [building({ nature: 'Château' }, 90_000)] }), 'place').nature, 'Château');
  assert.equal(chosenIn(day({ places: [building({ height: 40 }, 90_000)] }), 'place').nature, null); // only tall
  assert.ok(chooseMoments({ ...flatDay, finds: findAt(60) }).every(m => m.kind === null));
});

const skyOf = (stage: StageInput) => skyClass(chosenIn(stage, 'sky').weather.code);
const tiedOf = (...codes: number[]) => day({ sky: m => codes[Math.floor(m / 90)] ?? CLEAR, past: () => hours([CLEAR, 120], [CLOUD, 24], [RAIN, 24], [FOG, 24], [SNOW, 24], [STORM, 24]) });
const tied = tiedOf(CLOUD, RAIN, FOG, SNOW, STORM);
test('a tie of rare skies: storm, snow, fog, rain', () => {
  assert.equal(skyOf(tied), 'storm');
  assert.equal(skyOf(tiedOf(CLOUD, RAIN, FOG, SNOW)), 'snow'); assert.equal(skyOf(tiedOf(CLOUD, RAIN, FOG)), 'fog'); assert.equal(skyOf(tiedOf(CLOUD, RAIN)), 'rain');
});
test('the rarest sky wins over the most spectacular', () => {
  const stage = day({ sky: m => (m < 240 ? STORM : FOG), past: () => hours([CLEAR, 180], [STORM, 48], [FOG, 12]) });
  assert.deepEqual([skyOf(stage), chosenIn(stage, 'sky').note], ['fog', 9.5]);
});
test('a sky is rare or usual in the cell she flies over', () => {
  const border = 45.0, past = (cell: string) => (Number(cell.split(',')[0]) > border ? hours([SNOW, 200], [CLEAR, 40]) : hours([CLEAR, 200], [SNOW, 40]));
  const { s } = chosenIn(day({ sky: () => SNOW, past }), 'sky');
  assert.ok(Number(cellOf(end(s, 0).lon, end(s, 0).lat).split(',')[0]) <= border, String(s));
});
test('the same sky all day: rare, it is shown once; usual, it is flat', () => {
  const rare = day({ sky: () => RAIN });
  assert.deepEqual([slots(rare).filter(x => x === 'sky').length, minuteOf(rare, 'sky')], [1, 25]); // the first one 10 km after the wake-up
  assert.deepEqual(slots(day({ sky: () => RAIN, past: () => hours([RAIN, 130], [CLEAR, 110]) })), slots(flatDay));
});
test('fewer than 240 hours: the share is taken over those there are, and none says nothing', () => {
  assert.equal(chosenIn(day({ sky: () => RAIN, past: () => hours([CLEAR, 15], [RAIN, 5]) }), 'sky').note, 7.5);
  assert.deepEqual(slots(day({ sky: () => RAIN, past: () => [] })), slots(flatDay));
});

test('a find takes the peak slot, then the sky slot, then the place', () => {
  const oneFind = { ...fullDay, finds: findAt(60) }, twoFinds = { ...fullDay, finds: findAt(60, 360) };
  assert.deepEqual(slots(oneFind).sort(), ['find', 'landing', 'place', 'sky', 'wake']);
  assert.deepEqual(slots(twoFinds).sort(), ['find', 'find', 'landing', 'place', 'wake']);
  assert.deepEqual(slots({ ...fullDay, finds: findAt(60, 180, 360) }), ['wake', 'find', 'find', 'find', 'landing']); // then the one of the place
});
test('a fight takes the same slots, once the finds have theirs, and keeps its distance', () => {
  assert.deepEqual(slots({ ...fullDay, fights: findAt(60) }).sort(), ['fight', 'landing', 'place', 'sky', 'wake']);
  assert.deepEqual(slots({ ...fullDay, fights: findAt(180), finds: findAt(360) }), ['wake', 'fight', 'find', 'place', 'landing']);
  assert.deepEqual(slots({ ...fullDay, fights: findAt(180), finds: findAt(60, 360) }), ['wake', 'find', 'find', 'place', 'landing']);
  assert.ok(!slots({ ...fullDay, fights: findAt(10) }).includes('fight') && !slots({ ...fullDay, fights: findAt(185), finds: findAt(180) }).includes('fight'));
});
test('a find comes before a place as well noted', () => {
  const chosen = chooseMoments({ ...fullDay, finds: findAt(430) }); // 4 km before the big town
  assert.deepEqual(chosen.map(m => m.slot), ['wake', 'sky', 'find', 'landing']);
});
test('a find has its place however near the wake-up, the landing or another find it is', () => {
  const near = { ...fullDay.samples[0], t: T0 + 2 * MINUTE, s: 833 }, found = (...finds: Sample[]) => chooseMoments({ ...fullDay, finds }).map(m => [m.slot, (m.t - T0) / MINUTE]);
  assert.deepEqual(found(near).slice(0, 2), [['wake', 0], ['find', 2]]);
  assert.deepEqual(found(...findAt(475)).slice(-2), [['find', 475], ['landing', 480]]);
  assert.deepEqual(found(...findAt(480)).slice(-2), [['find', 480], ['landing', 480]]); // the landing stays the last
  assert.deepEqual(found(...findAt(60, 65)).filter(([slot]) => slot === 'find'), [['find', 60], ['find', 65]]);
  assert.deepEqual(found(near, ...findAt(60, 65, 360)), [['wake', 0], ['find', 2], ['find', 60], ['find', 65], ['landing', 480]]); // five at most: the earliest
});

test('a place is seen between two samples, and says its name or its commune', () => {
  const stage = day({ speed: m => (m === 240 ? 40 : 25), sky: m => (m >= 245 ? RAIN : CLEAR), past: () => hours([RAIN, 200], [CLEAR, 40]) });
  const a = stage.samples[48], b = stage.samples[49], s = a.s + (b.s - a.s) / 4;
  b.weather = { ...b.weather, temperature: 10 };
  const place = chosenIn({ ...stage, places: [commune(500, 0, 'Village'), relief(250, s)] }, 'place');
  assert.deepEqual([place.t, place.s, +place.speed.toFixed(6), +place.weather.temperature.toFixed(6), place.weather.code], [a.t + 75_000, s, 36.25, 17.5, CLEAR]);
  assert.deepEqual([place.place, place.note], ['Village', 10]);
  assert.equal(chosenIn({ ...stage, places: [commune(500, 0, 'Village'), { ...water(50, s), name: 'River' }] }, 'place').place, 'River');
});
test('a place exactly at the wake-up or the landing gives way to the next', () => {
  const last = flatDay.samples.at(-1)!.s, ends = [commune(150_000, 0, 'Start'), commune(150_000, last, 'End')];
  assert.equal(chosenIn(day({ places: [...ends, commune(1_500, 50_000, 'Between')] }), 'place').place, 'Between');
  assert.deepEqual(chooseMoments(day({ places: ends })).filter(m => ['wake', 'landing', 'place'].includes(m.slot)).map(m => [m.slot, m.place]), [['wake', 'Start'], ['landing', 'End']]);
});
test('places before the wake-up or after the landing are not seen', () => {
  const stage = day({ places: [commune(1_500, 50_000, 'Seen'), commune(150_000, 5_000, 'Before'), commune(150_000, 210_000, 'After')] });
  assert.equal(chosenIn({ ...stage, samples: stage.samples.slice(5) }, 'place').place, 'Seen');
  assert.deepEqual(slots(day({ ...fullPlan, places: [commune(150_000, 210_000)] })).sort(), ['highest', 'landing', 'peak', 'sky', 'wake']); // none seen: the slot is flat
});
test('one sample is one moment, and none is none', () => {
  assert.deepEqual([slots(day({ minutes: 0 })), slots({ ...flatDay, samples: [] })], [['landing'], []]);
});
test('a stage with no place at all has its other moments', () => {
  const chosen = chooseMoments(day({ ...fullPlan, places: [] }));
  assert.deepEqual(chosen.map(m => [m.slot, m.place]).sort(), [['highest', null], ['landing', null], ['peak', null], ['sky', null], ['wake', null]]);
});
test('a hole of two hours in the samples: a place inside is still seen, on the way between its two sides', () => {
  const samples = fullDay.samples.filter(x => x.t <= T0 + 360 * MINUTE || x.t >= T0 + 470 * MINUTE);
  const place = chosenIn({ ...fullDay, samples }, 'place'), whole = chosenIn(fullDay, 'place');
  assert.deepEqual([place.s, place.place], [180_000, 'Big town']);
  assert.ok(Math.abs(place.t - whole.t) < MINUTE);
});

const LINE = realLine as Line, PLACES = realPlaces as Place[];
test('a real December stage, from kilometre 60 at 11:00 in Paris, a full gauge away', () => {
  const start = Date.parse('2026-12-21T10:00Z'), rested: Flight = { phase: 'resting', s: 60_000, t: start, stage: 1, wokenAt: null, destination: null, free: false, energy: 100 };
  const sent = depart(LINE, rested, 160_000, start);
  assert.ok('flight' in sent);
  const { samples, flight } = advance(LINE, sent.flight, start + DAY, (_, t) => ({ ...CALM, windSpeed: 8, windFrom: 350, code: t > start + 100 * MINUTE ? RAIN : CLEAR }));
  assert.deepEqual([flight.phase, flight.s], ['resting', 160_000]);
  const chosen = chooseMoments({ line: LINE, samples, places: PLACES, finds: [], fights: [], past: () => hours([CLEAR, 200], [RAIN, 40]) });
  assert.deepEqual(chosen.map(m => m.slot).sort(), ['landing', 'peak', 'place', 'sky', 'wake']);
  assert.deepEqual(chosen, chosen.toSorted((a, b) => a.t - b.t));
  const names = new Set(PLACES.map(p => p.name)), place = chosen.find(m => m.slot === 'place')!;
  for (const m of chosen) assert.ok(m.place && names.has(m.place), `${m.slot}: ${m.place}`);
  assert.ok(PLACES.some(p => p.at === place.s && placeNote(p) === place.note && p.kind === place.kind));
});
test('calm stages of 100 km from every 5 km of the real line: water is not the only kind of place', t => {
  const start = Date.parse('2026-12-21T09:00Z'), kinds: Record<string, number> = {}; // 14 of them show the relief of kilometre 76.6: all 14 fly over it, and no other one is noted 10
  for (let s = 0; s < LINE.length; s += 5_000) {
    const { samples } = advance(LINE, { phase: 'flying', s, t: start, stage: 1, wokenAt: start, destination: Math.min(LINE.length, s + 100_000), free: false, energy: 100 }, start + DAY, () => CALM);
    const place = chooseMoments({ line: LINE, samples, places: PLACES, finds: [], fights: [], past: () => hours([CLEAR, 240]) }).find(m => m.slot === 'place');
    if (place) assert.ok(place.s >= s && place.s <= samples.at(-1)!.s && PLACES.some(p => p.at === place.s && p.kind === place.kind), `from ${s}: ${place.s}`); // of its own stage, shown where it is
    if (place) kinds[String(place.kind)] = (kinds[String(place.kind)] ?? 0) + 1;
  }
  t.diagnostic(JSON.stringify(kinds));
  assert.ok(Object.keys(kinds).some(kind => kind !== 'water' && kind !== 'undefined'), JSON.stringify(kinds));
});

function mulberry32(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Stages of the real line: any start, up to ten hours, holes in the samples, any wind and sky, up to three finds. */
function* randomDays(count: number): Generator<StageInput> {
  const random = mulberry32(12), pick = <T>(all: T[]) => all[Math.floor(random() * all.length)], codes = [CLEAR, CLOUD, FOG, RAIN, SNOW, STORM];
  for (let n = 0; n < count; n++) {
    const samples: Sample[] = [], top = 20 + 60 * random(), stop = T0 + 600 * MINUTE * random();
    for (let t = T0 + Math.floor(random() * MINUTE), s = LINE.length * random(); s <= LINE.length && (t <= stop || !samples.length);) {
      const speed = 5 + (top - 5) * random(), gap = (random() < 0.02 ? 90 : 5) * MINUTE;
      samples.push({ t, s, speed, weather: { ...CALM, code: pick(codes) } });
      t += gap; s += speed * gap / 3600;
    }
    const known = Array.from({ length: Math.floor(241 * random()) }, () => ({ ...CALM, code: pick(codes) })), finds = samples.filter(() => random() < 0.02).slice(0, 3);
    yield { line: LINE, samples, places: PLACES, finds, fights: [], past: () => known };
  }
}
