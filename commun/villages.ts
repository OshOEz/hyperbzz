import type { Stop } from './api.ts';
import { COFFEE, GAUGE, REST_PER_HOUR } from './dosage.ts';
import { arrivals, costOf, energyAt, energyToLeave, hasCoffee, type Flight, type WeatherLookup } from './flight.ts';
import { pointAt, type Line, type Village } from './line.ts';
import { HOUR, sunTimes } from './sun.ts';

/** The one at exactly `s`. */
export const villageAt = (villages: Village[], s: number): Village | null => villages.find(v => v.s === s) ?? null;

/** Those strictly after `s`, in the order of the line. */
export const villagesAhead = (villages: Village[], s: number): Village[] => villages.filter(v => v.s > s);

/** When a bee at rest can first pay `cost`, more than she can at `t`: by the rest alone, or sooner with the coffee, from a sunrise to midnight. */
function readyAt(line: Line, f: Flight, cost: number, t: number): number {
  const rested = Math.ceil(t + (cost - energyAt(f, t)) / REST_PER_HOUR * HOUR), sooner = Math.max(t, rested - COFFEE / REST_PER_HOUR * HOUR);
  if (hasCoffee(line, f, sooner)) return sooner;
  const { lon, lat } = pointAt(line, f.s);
  return hasCoffee(line, f, rested) ? sunTimes(lon, lat, rested).sunrise : rested; // the sun rises between the two
}

/** Whether this much energy pays the way to a village. */
const reaches = (f: Flight, village: Village, energy: number): boolean => costOf(f.s, village.s) <= energy;

/** Whether a bee can leave at `t`: she rests, and `stopsFrom` would give a halt in reach. */
export function canLeave(line: Line, villages: Village[], f: Flight, t: number): boolean {
  if (f.phase !== 'resting') return false;
  const energy = energyToLeave(line, f, t);
  return villagesAhead(villages, f.s).some(village => reaches(f, village, energy));
}

/** All the halts ahead of a bee at rest, in order; none for one who flies or has arrived. Past `horizon` the wind is not known: calm air. */
export function stopsFrom(line: Line, villages: Village[], f: Flight, t: number, weather: WeatherLookup, horizon: number): Omit<Stop, 'visited'>[] {
  if (f.phase !== 'resting') return [];
  const ahead = villagesAhead(villages, f.s), times = arrivals(line, f, ahead.map(v => v.s), t, weather, horizon), energy = energyToLeave(line, f, t);
  return ahead.map((village, i) => {
    const cost = costOf(f.s, village.s), inReach = reaches(f, village, energy);
    return { ...village, km: (village.s - f.s) / 1000, cost, lasts: times[i] - t, inReach, readyAt: inReach || cost > GAUGE ? null : readyAt(line, f, cost, t) };
  });
}
