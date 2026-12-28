// The moments of a stage sheet, five at most, chosen when she lands (rules of the game, section 6.5). Pure: the same stage gives the same sheet.
import type { Sample } from './flight.ts';
import { communeAt, pointAt, type Line, type Place } from './line.ts';
import { HOUR, MINUTE } from './sun.ts';
import { cellOf, weatherAt, type Weather } from './weather.ts';

export type Slot = 'wake' | 'peak' | 'sky' | 'place' | 'landing' | 'find' | 'fight' | 'highest' | 'middle';
/** `place`: the name of the place shown, or else the commune she flies over. `kind`: what that place is, and `nature` when it is a remarkable building, null outside the place slot. `note`: from 0 to 10, it only ranks the slots. */
export type ChosenMoment = Sample & { slot: Slot; place: string | null; kind: Place['kind'] | null; nature: string | null; note: number };
/** One stage, `samples` in flight order. `finds` and `fights`: what the player did, empty until the game has them. `past`: the hours known before the landing in a weather cell, 240 at most. */
export type StageInput = { line: Line; samples: Sample[]; places: Place[]; finds: Sample[]; fights: Sample[]; past: (cell: string) => Weather[] };

const APART = 10_000, APART_TIME = 20 * MINUTE; // metres, milliseconds: a fifth of the stage when that is less
const FLAT_SPEED = 30, FLAT_PLACE = 3;          // a peak must be over the first, a place at least the second

export function placeNote({ kind, population = 0, width, drop = 0, height = 0, nature }: Place): number {
  switch (kind) {
    case 'commune': return population > 20_000 ? 10 : population > 5_000 ? 6 : population > 1_000 ? 3 : 0;
    case 'water': return width === 50 ? 10 : width === 15 ? 6 : 0;
    case 'relief': return drop > 200 ? 10 : drop > 100 ? 6 : 0;
    case 'building': return nature ? 8 : height > 30 ? 5 : 0; // the line keeps a `nature` only when it is remarkable
  }
}

const SKIES = [[1, 'clear'], [3, 'cloud'], [48, 'fog'], [67, 'rain'], [77, 'snow'], [82, 'rain'], [86, 'snow']] as const; // up to this WMO code
export const RAREST_FIRST = ['storm', 'snow', 'fog', 'rain', 'cloud', 'clear'] as const; // at equal shares; the rules stop at rain (choix de l'agent)
export const skyClass = (code: number): (typeof RAREST_FIRST)[number] => SKIES.find(([last]) => code <= last)?.[1] ?? 'storm';

/** 10 for a sky never seen in these hours, 0 for a constant one. Null for the usual sky: no other was more frequent. */
function skyNote(sky: string, hours: Weather[]): number | null {
  const count = (kind: string) => hours.filter(hour => skyClass(hour.code) === kind).length, seen = count(sky);
  return RAREST_FIRST.some(kind => count(kind) > seen) ? 10 * (1 - seen / hours.length) : null;
}

/** What she would have noted at `s`, between two samples. The code is the one of the first. */
export function sampleAt(samples: Sample[], s: number): Sample {
  const i = samples.findLastIndex(sample => sample.s <= s), a = samples[i], b = samples[i + 1];
  if (!b) return a;
  const k = (s - a.s) / (b.s - a.s);
  return { t: Math.round(a.t + (b.t - a.t) * k), s, speed: a.speed + (b.speed - a.speed) * k, weather: weatherAt({ cell: '', start: 0, hours: [a.weather, b.weather] }, k * HOUR) };
}

/** The commune under her, null before the first one. */
export const communeOver = (places: Place[], s: number): string | null => (places.some(p => p.kind === 'commune' && p.s <= s) ? communeAt(places, s).name : null);

const size = ({ population, width, drop, height }: Place): number => population ?? width ?? drop ?? height ?? 0; // each kind has its own, only compared within it
const KINDS = ['relief', 'building', 'commune', 'water'] as const; // when as many of each (choix de l'agent)
/** The first of its best note, or for places the first of the kind that has the fewest at that note. */
function bestOf(slot: ChosenMoment[]): ChosenMoment {
  const top = slot.filter(m => m.note === slot[0].note), count = (kind: string) => top.filter(m => m.kind === kind).length;
  const [rarest] = KINDS.filter(count).sort((a, b) => count(a) - count(b));
  return top.find(m => m.kind === rarest) ?? slot[0];
}

/**
 * In flight order. The landing never gives way, then the wake-up. A find always has its place, however near another moment: past five
 * moments, the earliest finds stay. Then the fights, as long as they and the finds are two at most. Together they take the peak slot, then
 * the sky and the place. The other slots are placed from the best noted to the least, each with its best moment far enough from those already placed.
 * Ties: between slots peak, sky, place, highest, middle; within a slot the first in flight. Places of equal note: the rarest kind
 * among those far enough, then the biggest, then the first in flight, then the order of `places`.
 */
export function chooseMoments({ line, samples, places, finds, fights, past }: StageInput): ChosenMoment[] {
  if (!samples.length) return [];
  const first = samples[0], last = samples.at(-1)!;
  const moment = (sample: Sample, slot: Slot, note: number, shown?: Place): ChosenMoment =>
    ({ ...sample, slot, place: shown?.name ?? communeOver(places, sample.s), kind: shown?.kind ?? null, nature: shown?.nature ?? null, note });

  const chosen = [moment(last, 'landing', 10)];
  const gap = (most: number, stage: number) => Math.max(1, Math.min(most, stage / 5)); // 1: a stage of one sample has one moment
  const apart = gap(APART, last.s - first.s), apartTime = gap(APART_TIME, last.t - first.t);
  const isFree = (m: Sample) => chosen.every(c => Math.abs(c.s - m.s) >= apart && Math.abs(c.t - m.t) >= apartTime);
  if (isFree(first)) chosen.push(moment(first, 'wake', 10));
  const kept = finds.toSorted((a, b) => a.t - b.t).slice(0, 5 - chosen.length).map(x => moment(x, 'find', 10));
  chosen.push(...kept);
  let taken = kept.length;
  for (const fight of fights.toSorted((a, b) => a.t - b.t).map(x => moment(x, 'fight', 10))) if (taken < 2 && isFree(fight)) { chosen.push(fight); taken++; }

  // Each slot lists its moments, the best first. `sort` is stable: equals stay in flight order.
  const peaks = samples.filter(x => x.speed > FLAT_SPEED).sort((a, b) => b.speed - a.speed)
    .map(x => moment(x, 'peak', Math.min(10, (x.speed - FLAT_SPEED) / 3)));
  const skies = samples.flatMap(x => {
    const { lon, lat } = pointAt(line, x.s), sky = skyClass(x.weather.code), note = skyNote(sky, past(cellOf(lon, lat)));
    return note === null ? [] : [{ x, note, rank: RAREST_FIRST.indexOf(sky) }];
  }).sort((a, b) => b.note - a.note || a.rank - b.rank).map(({ x, note }) => moment(x, 'sky', note));
  const seen = places.filter(p => p.at >= first.s && p.at <= last.s && placeNote(p) >= FLAT_PLACE).sort((a, b) => placeNote(b) - placeNote(a) || size(b) - size(a) || a.at - b.at)
    .map(p => moment(sampleAt(samples, p.at), 'place', placeNote(p), p));

  // `highest` is the highest sample, one every 2 km or so at 25 km/h, by her flight height: treetops and roofs count, not the bare ground.
  const height = (x: Sample) => pointAt(line, x.s).z, middle = (first.s + last.s) / 2;
  const highest = samples.toSorted((a, b) => height(b) - height(a)).map(x => moment(x, 'highest', 0));
  const middles = samples.toSorted((a, b) => Math.abs(a.s - middle) - Math.abs(b.s - middle)).map(x => moment(x, 'middle', 0));

  const slots = [peaks, skies, seen].slice(taken), flat = slots.filter(slot => !slot.length).length;
  // Flat is judged on the whole day: a slot whose moments are all too near those placed stays empty, without a fallback.
  let left = [...slots, ...[highest, middles].slice(0, flat)];
  while ((left = left.map(slot => slot.filter(isFree)).filter(slot => slot.length)).length) {
    const best = left.map(bestOf).reduce((a, b) => (b.note > a.note ? b : a));
    chosen.push(best);
    left = left.filter(slot => !slot.includes(best));
  }
  const [landing, ...others] = chosen;
  return [...others.sort((a, b) => a.t - b.t), landing]; // the last, even after a find of the same instant
}
