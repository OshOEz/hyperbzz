// The journey of a bee, computed from the sun and the wind. Pure: the server and the phone run the same code.
import { pointAt, type Line } from './line.ts';
import { DAY, HORIZON, HOUR, MINUTE, sunAt, sunTimes } from './sun.ts';
import { CALM, CRUISE, cellOf, groundSpeed, type Weather } from './weather.ts';

/**
 * `s`: metres along the line at instant `t`, in milliseconds since 1970. In flight `t` is a whole minute, or the wake-up:
 * up to a minute behind the clock, so extrapolate from it. At rest `t` follows the clock. After the arrival it stays there.
 * `stage` 0: never flown. `wokenAt`: her last wake-up. `landing`: why she rests.
 */
export type Flight = {
  phase: 'resting' | 'flying' | 'arrived'; s: number; t: number; stage: number;
  wokenAt: number | null; landing: 'sunset' | 'energy' | null; energy: number;
};
export type Sample = { t: number; s: number; speed: number; weather: Weather };
export type FlightEvent = { kind: 'wake' | 'landed' | 'arrived'; t: number; s: number };
export type WeatherLookup = (cell: string, t: number) => Weather;

const SAMPLE = 5 * MINUTE;

function isDay(line: Line, s: number, t: number): boolean {
  const { lon, lat } = pointAt(line, s);
  return sunAt(lon, lat, t).elevation >= HORIZON;
}

/** Kilometres not flown since today's sunrise. 0 at night, in flight, and before the first take-off. */
export function lostKm(line: Line, f: Flight, t: number): number {
  if (f.phase !== 'resting' || !f.stage || !isDay(line, f.s, t)) return 0;
  const { lon, lat } = pointAt(line, f.s);
  return Math.floor((t - sunTimes(lon, lat, t).sunrise) / HOUR * CRUISE);
}

export function wake(line: Line, f: Flight, t: number): { flight: Flight } | { refused: 'night' | 'flying' | 'arrived' } {
  if (f.phase !== 'resting') return { refused: f.phase };
  if (!isDay(line, f.s, t)) return { refused: 'night' };
  return { flight: { phase: 'flying', s: f.s, t, stage: f.stage + 1, wokenAt: t, landing: null, energy: 100 } };
}

/**
 * Flies until the clock says `until`. Only whole steps are flown, each one to the next UTC minute: however often it is
 * called, the journey is the same to the last digit. Gives a sample at each five-minute mark, at the wake-up and at the end.
 */
export function advance(line: Line, f: Flight, until: number, weather: WeatherLookup): { flight: Flight; samples: Sample[]; events: FlightEvent[] } {
  const samples: Sample[] = [], events: FlightEvent[] = [], flight = { ...f };
  while (flight.phase === 'flying') {
    const { s, t } = flight, { lon, lat, heading } = pointAt(line, s), day = isDay(line, s, t);
    const w = weather(cellOf(lon, lat), t), speed = groundSpeed(w, heading), pace = speed / 3600; // metres per millisecond
    if (!day || flight.energy <= 0) {
      Object.assign(flight, { phase: 'resting', landing: day ? 'energy' : 'sunset' });
      samples.push({ t, s, speed, weather: w }); events.push({ kind: 'landed', t, s });
      break;
    }
    const minute = (Math.floor(t / MINUTE) + 1) * MINUTE, there = Math.ceil(t + (line.length - s) / pace), next = Math.min(minute, there);
    if (next > until) break;
    if (t === flight.wokenAt) events.push({ kind: 'wake', t, s });
    if (t === flight.wokenAt || t % SAMPLE === 0) samples.push({ t, s, speed, weather: w });
    flight.t = next;
    if (there > minute) { flight.s = s + pace * (next - t); continue; }
    Object.assign(flight, { phase: 'arrived', s: line.length });
    samples.push({ t: next, s: line.length, speed, weather: w }); events.push({ kind: 'arrived', t: next, s: line.length });
  }
  if (flight.phase === 'resting') flight.t = Math.max(flight.t, until);
  return { flight, samples, events };
}

/**
 * Where and when she lands. Past `horizon` she is counted at 25 km/h. A resting bee is counted as woken at `f.t`, or at
 * the next sunrise when it is night. `stagesLeft`: the stages after this one, each with a wake-up at sunrise.
 */
export function forecast(line: Line, f: Flight, weather: WeatherLookup, horizon: number): { landsAt: number; landsS: number; stagesLeft: number } {
  const known: WeatherLookup = (cell, t) => (t < horizon ? weather(cell, t) : CALM);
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
