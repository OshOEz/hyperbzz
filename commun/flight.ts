// The journey of a bee, computed from the sun and the wind. Pure: the server and the phone run the same code.
import { COFFEE, GAUGE, PER_KM, REST_PER_HOUR } from './dosage.ts';
import { pointAt, type Line } from './line.ts';
import { HORIZON, HOUR, MINUTE, dayOf, sunAt, sunTimes } from './sun.ts';
import { CALM, cellOf, groundSpeed, type Weather } from './weather.ts';

/**
 * `s`: metres along the line at instant `t`, in milliseconds since 1970. In flight `t` is a whole minute, or the departure:
 * up to a minute behind the clock, so extrapolate from it. At rest `t` stays the instant she landed, or was born.
 * `stage` 0: never flown. `wokenAt`: her last departure.
 */
export type Flight = {
  phase: 'resting' | 'flying' | 'arrived'; s: number; t: number; stage: number;
  wokenAt: number | null;
  /** Metres: where she flies to. Null unless she flies; null in flight too in the row of a bee from before the villages, until the server first reads it. */ destination: number | null;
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

/** Points of energy, for metres. */
export const costOf = (from: number, to: number): number => (to - from) / 1000 * PER_KM;

/** The gauge at `t`. At rest it climbs; in flight, `s` says how far she is by then. */
export function energyAt(f: Flight, t: number, s = f.s): number {
  if (f.phase === 'resting') return Math.min(GAUGE, f.energy + (t - f.t) / HOUR * REST_PER_HOUR);
  return f.free ? f.energy : Math.max(0, f.energy - costOf(f.s, s));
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
  return { flight: { phase: 'flying', s: f.s, t: leaves, stage: f.stage + 1, wokenAt: leaves, destination: to, free: false, energy } };
}

/**
 * Flies to her destination, until the clock says `until`. Only whole steps are flown,
 * each one to the next UTC minute: however often it is called, the journey is the same to the last digit. Gives a sample at
 * each five-minute mark, at the departure and at the end.
 */
export function advance(line: Line, f: Flight, until: number, weather: WeatherLookup): { flight: Flight; samples: Sample[]; events: FlightEvent[] } {
  const samples: Sample[] = [], events: FlightEvent[] = [], flight = { ...f }, goal = f.destination;
  while (flight.phase === 'flying' && goal !== null) {
    const { s, t } = flight, { lon, lat, heading } = pointAt(line, s);
    const w = weather(cellOf(lon, lat), t), speed = groundSpeed(w, heading), pace = speed / 3600; // metres per millisecond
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

/** Where and when she lands; where and since when she is there, when she does not fly. Past `horizon` she is counted at 25 km/h. */
export function forecast(line: Line, f: Flight, weather: WeatherLookup, horizon: number): { landsAt: number; landsS: number } {
  const { flight: { t, s } } = advance(line, f, Infinity, knownUntil(horizon, weather));
  return { landsAt: t, landsS: s };
}
