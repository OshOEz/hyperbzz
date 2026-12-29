// The eight badges of a player, and what a stage of flight adds to them (conception of the collection, section 5.10).
import { BADGES } from './dosage.ts';
import { isDay, type Sample } from './flight.ts';
import { pointAt, type Line } from './line.ts';
import { skyClass } from './moments.ts';
import { HOUR } from './sun.ts';
import { headwind } from './weather.ts';

export type Tally = { hours: number; night: number; rain: number; tailwind: number }; // of flight; kilometres by night; hours under rain or storm; the best km/h in her back

/** Of several stages: `tailwind` is the best one, the others add up. */
export const addTallies = (tallies: Tally[]): Tally => tallies.reduce(
  (a, b) => ({ hours: a.hours + b.hours, night: a.night + b.night, rain: a.rain + b.rain, tailwind: Math.max(a.tailwind, b.tailwind) }),
  { hours: 0, night: 0, rain: 0, tailwind: 0 });

/** What one stage adds. `samples`: from the take-off to the landing. */
export function tallyOf(line: Line, samples: Sample[]): Tally {
  // Between two samples, the sun, the rain and the wind are those of the first.
  return addTallies(samples.slice(1).map(({ t, s }, i) => {
    const from = samples[i], hours = (t - from.t) / HOUR, sky = skyClass(from.weather.code); // as in the logbook: `precipitation` holds the snow too, and slides from a wet hour to a dry one
    return {
      hours, night: isDay(line, from.s, from.t) ? 0 : (s - from.s) / 1000, rain: sky === 'rain' || sky === 'storm' ? hours : 0,
      tailwind: Math.max(0, -headwind(from.weather, pointAt(line, from.s).heading)),
    };
  }));
}

export type Counts = Record<keyof typeof BADGES, number>;
export type Badge = { id: keyof typeof BADGES; value: number; rank: 0 | 1 | 2 | 3; next: number | null };

/** `all`: how many open towns and open regions there are. The steps are climbed in order, and none asks for more than there is: with seven towns, 5 then 7 then 7. */
export function badgesOf(counts: Counts, all: { gatherer: number; tour: number }): Badge[] {
  return (Object.keys(BADGES) as (keyof typeof BADGES)[]).map(id => {
    const most = (all as Partial<Counts>)[id] ?? Infinity, steps = BADGES[id].map(step => Math.min(step ?? most, most)), value = Math.round(counts[id] * 1e6) / 1e6; // sixty times five minutes add up to a hair less than five hours
    return { id, value, rank: steps.filter(step => value >= step).length as Badge['rank'], next: steps.find(step => value < step) ?? null };
  });
}
