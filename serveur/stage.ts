// What the server writes of a flight once flown: the sheet of a stage, and the lines of the logbook. Pure: data only, the words are in traductions/.
import type { Find, LogLine, StageSheet, Told } from '../commun/api.ts';
import type { FlightEvent, Sample } from '../commun/flight.ts';
import type { Gift } from '../commun/gifts.ts';
import { pointAt, type Line, type Place, type Village } from '../commun/line.ts';
import { RAREST_FIRST, chooseMoments, communeOver, sampleAt, skyClass } from '../commun/moments.ts';
import { DAY, HOUR, dayOf, days } from '../commun/sun.ts';
import { villageAt } from '../commun/villages.ts';
import { headwind, type Weather } from '../commun/weather.ts';

/** `end`: null while she flies. */
export type Stage = { samples: Sample[]; finds: Find[]; end: FlightEvent | null };

/** What a bee won at the end of a stage, by a scene or by a talk. `t`: null for the instant she landed. */
export type Gain = { kind: 'level' | 'card' | 'item'; stage: number; name: string; t: number | null };
const gainOf = (gift: Gift, stage: number, t: number | null = null): Gain => ('card' in gift ? { kind: 'card', stage, name: gift.card, t } : { kind: 'item', stage, name: gift.item, t });
/** Of one bee, in the order she won them. `last`: her stage, for an arrival. `told`: the cards she was given at an inn. */
export function gainsOf(sister: number, last: number, scenes: Told[], told: { stage: number; town: string; t: number }[]): Gain[] {
  return [
    ...scenes.filter(scene => scene.sister === sister).flatMap((scene): Gain[] => (scene.kind === 'arrived'
      ? (scene.item ? [gainOf({ item: scene.item }, last)] : [])
      : [...(scene.kind === 'level' ? [{ kind: 'level' as const, stage: scene.stage, name: String(scene.level), t: null }] : []), ...(scene.gift ? [gainOf(scene.gift, scene.stage)] : [])])),
    ...told.map(({ stage, town, t }) => gainOf({ card: town }, stage, t)),
  ];
}

/** One for each take-off, in order. */
export function stagesOf({ samples, events, finds = [] }: { samples: Sample[]; events: FlightEvent[]; finds?: Find[] }): Stage[] {
  const wakes = events.filter(e => e.kind === 'wake');
  return wakes.map(({ t: from }, i) => {
    const to = wakes[i + 1]?.t ?? Infinity, inside = ({ t }: { t: number }) => t >= from && t < to;
    return { samples: samples.filter(inside), finds: finds.filter(inside), end: events.find(e => e.kind !== 'wake' && inside(e)) ?? null };
  });
}

/** The stamp without the object: what the drawing of a moment needs. */
const noted = ({ t, s, speed, weather }: Find): Sample => ({ t, s, speed, weather });

/** The village at exactly `s`, or else the commune under her. */
const nameAt = (places: Place[], villages: Village[], s: number): string | null => villageAt(villages, s)?.name ?? communeOver(places, s);

/** `samples` and `finds`: those of the stage, from the take-off to the landing. `past`: the hours known before the landing in a weather cell. */
export function writeSheet(line: Line, places: Place[], villages: Village[], stage: number, samples: Sample[], finds: Find[], past: (cell: string) => Weather[]): StageSheet {
  const first = samples[0], last = samples.at(-1)!, km = (last.s - first.s) / 1000, hours = (last.t - first.t) / HOUR;
  const pushed = samples.slice(1).reduce((sum, { t }, i) => sum - headwind(samples[i].weather, pointAt(line, samples[i].s).heading) * (t - samples[i].t), 0);
  return {
    title: { stage, from: nameAt(places, villages, first.s), to: nameAt(places, villages, last.s) },
    km, hours, wokenAt: first.t, average: km / hours, max: Math.max(...samples.map(x => x.speed)), wind: pushed / (last.t - first.t), finds,
    moments: chooseMoments({ line, samples, places, finds: finds.map(noted), fights: [], past })
      .map(m => (m.slot === 'wake' || m.slot === 'landing' ? { ...m, place: nameAt(places, villages, m.s) } : m)), // as in the title
  };
}

const TOWN = 5_000, RECORD = 30, A_DAY = 12; // inhabitants, km/h, lines; the first two: choix de l'agent
const UNCAPPED: LogLine['kind'][] = ['landed', 'arrived', 'level', 'card', 'item']; // told whatever the day held

/** The whole journey so far, the first line first. */
export function writeLog(places: Place[], villages: Village[], stages: Stage[], now: number, gains: Gain[] = []): LogLine[] {
  const communes = places.filter(p => p.kind === 'commune').sort((a, b) => a.s - b.s);
  const entered = communes.filter((p, i) => i && !communes.slice(0, i).some(before => before.department === p.department)); // the first commune of each new department
  const lines: { line: LogLine; keep: number }[] = []; // when a day is too full, the smallest `keep` falls first
  let fastest = RECORD;
  stages.forEach(({ samples, finds, end }, i) => {
    const first = samples[0], last = samples.at(-1)!, flownOver = (s: number) => s > first.s && s <= last.s;
    const add = (kind: LogLine['kind'], sample: Sample, name = nameAt(places, villages, sample.s), keep = Infinity) => { lines.push({ line: { kind, t: sample.t, stage: i + 1, name, sample }, keep }); };
    add('wake', first);
    for (const { s, department } of entered) if (flownOver(s)) add('department', sampleAt(samples, s), department);
    const start = communes.findLast(p => p.s <= first.s), ahead = start && start.at > first.s && villageAt(villages, first.s); // the line of her departure has the name of the village: the town whose middle is still ahead is then told
    const named = new Set(ahead ? [] : [start?.name]);
    for (const { at, name, population = 0 } of communes) if (population > TOWN && flownOver(at) && !named.has(name)) { named.add(name); add('city', sampleAt(samples, at), name, population); }
    samples.forEach((sample, j) => {
      const sky = skyClass(sample.weather.code);
      if (j && sky !== skyClass(samples[j - 1].weather.code)) add('sky', sample, undefined, 1e9 * (RAREST_FIRST.length - RAREST_FIRST.indexOf(sky))); // over any town; a storm falls after a clear sky
    });
    for (const find of finds) add('find', noted(find), find.item); // few: the draws cap them by the day
    const top = samples.reduce((a, b) => (b.speed > a.speed ? b : a));
    if (top.speed > fastest) { fastest = top.speed; add('record', top); }
    if (!end) return;
    if (end.kind !== 'wake') add(end.kind, last);
    for (const { kind, stage, name, t } of gains) if (stage === i + 1) lines.push({ line: { kind, t: t ?? end.t, stage, name, sample: null }, keep: Infinity });
    const rested = days(end.t, stages[i + 1]?.samples[0].t ?? now) - 2; // neither the day she landed nor the one she leaves, which may be today
    if (end.kind === 'landed' && rested > 0) lines.push({ line: { kind: 'rest', t: end.t + DAY, stage: i + 1, name: null, sample: null, days: rested }, keep: Infinity });
  });
  return Object.values(Object.groupBy(lines, ({ line }) => dayOf(line.t))).flatMap(day => {
    const capped = day!.filter(({ line }) => !UNCAPPED.includes(line.kind)), fallen = new Set(capped.toSorted((a, b) => a.keep - b.keep || b.line.t - a.line.t).slice(0, Math.max(0, capped.length - A_DAY)));
    return day!.filter(x => !fallen.has(x)).map(x => x.line);
  }).sort((a, b) => a.t - b.t);
}
