// The journey of a bee, computed from the sun and the wind. Pure: the server and the phone run the same code.
import { COFFEE, GAUGE, PER_KM, REST_PER_HOUR } from './dosage.ts';
import { pointAt, type Line } from './line.ts';
import { DAY, HORIZON, HOUR, MINUTE, dayOf, sunAt, sunTimes } from './sun.ts';
import { CALM, CRUISE, cellOf, groundSpeed, type Weather } from './weather.ts';

/**
 * `s`: metres along the line at instant `t`, in milliseconds since 1970. In flight `t` is a whole minute, or the wake-up:
 * up to a minute behind the clock, so extrapolate from it. At rest `t` stays the instant she landed, or was born.
 * `stage` 0: never flown. `wokenAt`: her last wake-up. `landing`: why she rests, null when she was sent there.
 */
export type Flight = {
  phase: 'resting' | 'flying' | 'arrived'; s: number; t: number; stage: number;
  wokenAt: number | null; landing: 'sunset' | 'energy' | null;
  /** Metres: where she flies to. Null unless she flies. */ destination: number | null; // shortcut: null in flight too, for a bee that `wake` sent; goes with `wake`
  /** This flight costs nothing: it began before the villages. */ free: boolean;
  /** The gauge at `t`: ask `energyAt` for the one of now. */ energy: number;
};
export type Sample = { t: number; s: number; speed: number; weather: Weather };
export type FlightEvent = { kind: 'wake' | 'landed' | 'arrived'; t: number; s: number };
export type Refusal = 'flying' | 'arrived' | 'behind' | 'far';
export type WeatherLookup = (cell: string, t: number) => Weather;

const SAMPLE = 5 * MINUTE;

export function isDay(line: Line, s: number, t: number): boolean {
  const { lon, lat } = pointAt(line, s);
  return sunAt(lon, lat, t).elevation >= HORIZON;
}

/** Kilometres not flown since `since`, when she began to wait. 0 at night, and in flight. */
export function lostKm(line: Line, f: Flight, since: number, t: number): number {
  return f.phase === 'resting' && isDay(line, f.s, t) ? Math.max(0, Math.floor((t - since) / HOUR * CRUISE)) : 0;
}

export function wake(line: Line, f: Flight, t: number): { flight: Flight } | { refused: 'night' | 'flying' | 'arrived' } {
  if (f.phase !== 'resting') return { refused: f.phase };
  if (!isDay(line, f.s, t)) return { refused: 'night' };
  const leaves = f.stage ? Math.max(t, f.t + 1) : t; // as in `depart`
  return { flight: { phase: 'flying', s: f.s, t: leaves, stage: f.stage + 1, wokenAt: leaves, landing: null, destination: null, free: false, energy: GAUGE } };
}

/** Points of energy, for metres. */
export const costOf = (from: number, to: number): number => (to - from) / 1000 * PER_KM;

/** The gauge at `t`. At rest it climbs; in flight, `s` says how far she is by then. A flight without a destination costs nothing. */
export function energyAt(f: Flight, t: number, s = f.s): number {
  if (f.phase === 'resting') return Math.min(GAUGE, f.energy + (t - f.t) / HOUR * REST_PER_HOUR);
  return f.destination === null || f.free ? f.energy : Math.max(0, f.energy - costOf(f.s, s));
}

/**
 * The first departure since today's sunrise where she is. shortcut: in June a take-off in the two minutes after sunrise can count for the
 * next inn's morning too; keep the instant of the coffee if that ever matters.
 */
export function hasCoffee(line: Line, f: Flight, t: number): boolean {
  const { lon, lat } = pointAt(line, f.s), { sunrise } = sunTimes(lon, lat, t);
  return t >= sunrise && dayOf(sunrise) === dayOf(t) && (f.wokenAt === null || f.wokenAt < sunrise);
}

/** The gauge she would leave with. */
export const energyToLeave = (line: Line, f: Flight, t: number): number => Math.min(GAUGE, energyAt(f, t) + (hasCoffee(line, f, t) ? COFFEE : 0));

/** Sends her to `to`, in metres, by day or by night. */
export function depart(line: Line, f: Flight, to: number, t: number): { flight: Flight } | { refused: Refusal } {
  if (f.phase !== 'resting') return { refused: f.phase };
  if (to <= f.s) return { refused: 'behind' };
  const energy = energyToLeave(line, f, t), leaves = f.stage ? Math.max(t, f.t + 1) : t; // her landing has a sample at `f.t`, and two cannot share an instant
  if (costOf(f.s, to) > energy) return { refused: 'far' };
  return { flight: { phase: 'flying', s: f.s, t: leaves, stage: f.stage + 1, wokenAt: leaves, landing: null, destination: to, free: false, energy } };
}

/**
 * Flies until the clock says `until`. Without a destination, the sun and the energy can stop her. Only whole steps are flown,
 * each one to the next UTC minute: however often it is called, the journey is the same to the last digit. Gives a sample at
 * each five-minute mark, at the wake-up and at the end.
 */
export function advance(line: Line, f: Flight, until: number, weather: WeatherLookup): { flight: Flight; samples: Sample[]; events: FlightEvent[] } {
  const samples: Sample[] = [], events: FlightEvent[] = [], flight = { ...f };
  while (flight.phase === 'flying') {
    const { s, t } = flight, { lon, lat, heading } = pointAt(line, s), sent = flight.destination !== null, goal = flight.destination ?? line.length;
    const w = weather(cellOf(lon, lat), t), speed = groundSpeed(w, heading), pace = speed / 3600; // metres per millisecond
    const day = sent || isDay(line, s, t);
    if (!day || (!sent && flight.energy <= 0)) {
      Object.assign(flight, { phase: 'resting', landing: day ? 'energy' : 'sunset' });
      samples.push({ t, s, speed, weather: w }); events.push({ kind: 'landed', t, s });
      break;
    }
    const minute = (Math.floor(t / MINUTE) + 1) * MINUTE, there = Math.ceil(t + (goal - s) / pace), next = Math.min(minute, there);
    if (next > until) break;
    if (t === flight.wokenAt) events.push({ kind: 'wake', t, s });
    if (t === flight.wokenAt || t % SAMPLE === 0) samples.push({ t, s, speed, weather: w });
    const to = there > minute ? s + pace * (next - t) : goal;
    Object.assign(flight, { s: to, t: next, energy: energyAt(flight, next, to) });
    if (there > minute) continue;
    const over = goal === line.length;
    Object.assign(flight, { phase: over ? 'arrived' : 'resting', destination: null, free: false });
    samples.push({ t: next, s: goal, speed, weather: w }); events.push({ kind: over ? 'arrived' : 'landed', t: next, s: goal });
  }
  return { flight, samples, events };
}

const knownUntil = (horizon: number, weather: WeatherLookup): WeatherLookup => (cell, t) => (t < horizon ? weather(cell, t) : CALM);

/** When she would be at each of `stops`, metres in order, if she left now for the last one. Past `horizon` she is counted at 25 km/h. */
export function arrivals(line: Line, f: Flight, stops: number[], t: number, weather: WeatherLookup, horizon: number): number[] {
  const known = knownUntil(horizon, weather);
  let flight: Flight = { ...f, t };
  return stops.map(destination => (flight = advance(line, { ...flight, phase: 'flying', destination }, Infinity, known).flight).t);
}

/**
 * Where and when she lands. Past `horizon` she is counted at 25 km/h. A resting bee is counted as woken at `f.t`, or at
 * the next sunrise when it is night. `stagesLeft`: the stages after this one, each with a wake-up at sunrise.
 */
export function forecast(line: Line, f: Flight, weather: WeatherLookup, horizon: number): { landsAt: number; landsS: number; stagesLeft: number } {
  const known = knownUntil(horizon, weather);
  const fly = (from: Flight): Flight => {
    const { flight, events } = advance(line, from, from.t + DAY, known);
    return { ...flight, t: events.at(-1)!.t }; // no day lasts 24 hours: she always lands or arrives
  };
  const atSunrise = (from: Flight): Flight => {
    const { lon, lat } = pointAt(line, from.s), today = sunTimes(lon, lat, from.t).sunrise;
    return (wake(line, from, today > from.t ? today : sunTimes(lon, lat, from.t + DAY).sunrise) as { flight: Flight }).flight;
  };
  if (f.phase === 'arrived') return { landsAt: f.t, landsS: f.s, stagesLeft: 0 };
  const now = wake(line, f, f.t), landed = fly(f.phase === 'flying' ? f : 'flight' in now ? now.flight : atSunrise(f));
  let last = landed, stagesLeft = 0;
  for (; last.phase !== 'arrived'; stagesLeft++) last = fly(atSunrise(last));
  return { landsAt: landed.t, landsS: landed.s, stagesLeft };
}
