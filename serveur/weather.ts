// One door for real and recorded weather, and what the server remembers of it.
import { readFileSync } from 'node:fs';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import { parseOpenMeteo, weatherAt, type Weather, type WeatherSeries } from '../commun/weather.ts';
import { createLog } from './log.ts';
import type { Store } from './store.ts';

/** The weather of a cell, from 240 hours ago to 48 hours ahead. */
export type WeatherSource = (cell: string) => Promise<WeatherSeries>;
const BACK = 240, AHEAD = 48; // hours

const spent = { calls: 0, cost: 0 };
/** What Open-Meteo has counted since the last time this was asked: its free access has a daily limit, for each IP address. */
export function takeSpent(): { calls: number; cost: number } {
  const since = { ...spent };
  spent.calls = spent.cost = 0;
  return since;
}

/** The call of E4, section 4.1. Only the coordinates of the cell leave the server. */
export const openMeteo: WeatherSource = async cell => {
  const url = new URL(process.env.OPEN_METEO_URL || 'https://api.open-meteo.com/v1/forecast'), [latitude, longitude] = cell.split(',');
  const query = {
    latitude, longitude, hourly: 'temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code',
    models: 'meteofrance_seamless', past_hours: String(BACK), forecast_hours: String(AHEAD), timezone: 'UTC',
    ...(process.env.OPEN_METEO_KEY && { apikey: process.env.OPEN_METEO_KEY }),
  };
  for (const [name, value] of Object.entries(query)) url.searchParams.set(name, value);
  const response = await fetch(url, { signal: AbortSignal.timeout(5000) }); // a player waits behind it (choix de l'agent)
  spent.calls++; spent.cost += Number(response.headers.get('X-RateLimit-Cost')) || 1;
  if (!response.ok) { await response.body?.cancel(); throw new Error(`Open-Meteo, ${cell}: HTTP ${response.status}`); }
  return parseOpenMeteo(await response.json(), cell);
};

/** A recorded answer, for every cell: its first hour is the one that runs now, and it repeats both ways. */
export function recorded(file: string, now: () => number): WeatherSource {
  const { hours } = parseOpenMeteo(JSON.parse(readFileSync(file, 'utf8')), file), hour = () => Math.floor(now() / HOUR), first = hour();
  return async cell => {
    const from = hour() - BACK;
    return { cell, start: from * HOUR, hours: Array.from({ length: BACK + AHEAD }, (_, i) => hours[(((from + i - first) % hours.length) + hours.length) % hours.length]) };
  };
}

const FRESH = 3 * HOUR, RETRY = 5 * MINUTE, AT_ONCE = 5; // E4, section 7; the last two: choix de l'agent

/** What this server allows itself in any lapse of this length. Open-Meteo gives 600 calls a minute and 5 000 an hour, for each IP address: the rest is a margin (choix de l'agent). */
const BRAKE = [{ within: MINUTE, calls: 500 }, { within: HOUR, calls: 4500 }];
/** The same between two midnights, UTC: Open-Meteo gives 10 000 a day (choix de l'agent). shortcut: only the last call for each cell is known after a restart, so a server started again counts too few; keep the count in the database if it happens on a busy day. */
const DAILY = 9000;
const AT_REST = 0.5; // the share of it that the bees at rest may use: what is left is for those in flight (choix de l'agent)

/** The last forecast of each cell. Kept in the database, so a restart asks for nothing twice. */
export async function weatherCache({ store, source, now }: { store: Store; source: WeatherSource; now: () => number }) {
  const known = new Map<string, WeatherSeries>(), notBefore = new Map<string, number>(), log = createLog(), kept = await store.weather();
  for (const { series, fetchedAt } of kept) { known.set(series.cell, series); notBefore.set(series.cell, fetchedAt + FRESH); }
  const due = (cells: string[]) => cells.filter(cell => now() >= (notBefore.get(cell) ?? 0));
  let readAt = kept.reduce<number | null>((last, { fetchedAt }) => Math.max(last ?? 0, fetchedAt), null), failingSince: number | null = null;
  const jobs: { cells: string[]; flying: boolean; done: () => void }[] = []; // one group of calls at a time: the second caller finds the cells of the first
  let calls = kept.map(({ fetchedAt }) => fetchedAt); // when each one left, the last one for each cell before a restart included
  /** How many calls may leave now. */
  function left(flying: boolean): number {
    const midnight = now() - now() % DAY, room = (most: number, from: number) => Math.floor(most * (flying ? 1 : AT_REST)) - calls.filter(t => t >= from).length;
    calls = calls.filter(t => t >= midnight || t > now() - HOUR);
    return Math.min(room(DAILY, midnight), ...BRAKE.map(({ within, calls: most }) => room(most, now() - within + 1)));
  }

  async function ask(cell: string): Promise<boolean> {
    calls.push(now());
    try {
      const series = await source(cell), t = now();
      known.set(cell, series); notBefore.set(cell, t + FRESH);
      readAt = t;
      await store.saveWeather(series, t);
      return true;
    } catch (error) {
      const { message, cause } = error as Error & { cause?: { code?: string } };
      const said = `${message}${cause?.code ? ` (${cause.code})` : ''}`; // `fetch` says only "fetch failed"
      log(`weather: ${said.replaceAll(cell, 'a cell')}`, `weather ${cell}: ${said}`);
      notBefore.set(cell, now() + RETRY);
      return false;
    }
  }
  /** Group after group until nobody waits, the bees in flight first. What the brake holds back stays due: the next caller asks for it, a minute later for a bee in flight. */
  async function work(): Promise<void> {
    for (let job; (job = jobs.find(({ flying }) => flying) ?? jobs[0]);) {
      const cells = due(job.cells), room = left(job.flying);
      if (cells.length && room > 0) {
        const answered = await Promise.all(cells.slice(0, Math.min(AT_ONCE, room)).map(ask));
        if (answered.includes(true)) failingSince = null;
        else { failingSince ??= now(); for (const cell of due(job.cells)) notBefore.set(cell, now() + RETRY); } // the service is down: nobody waits for the others
        continue;
      }
      if (cells.length) log('weather: the brake holds', `weather: the brake holds ${cells.length} cells back, to stay under the limits of Open-Meteo`);
      jobs.splice(jobs.indexOf(job), 1); job.done();
    }
  }
  return {
    /** Asks for the cells not asked for in three hours. Never fails, nor waits for the brake: without an answer, the last forecast stays. `flying`: for a bee in flight, so before the others. */
    async load(cells: string[], flying: boolean): Promise<void> {
      if (!due(cells).length) return;
      await new Promise<void>(done => { if (jobs.push({ cells, flying, done }) === 1) void work(); }); // `work` holds its job in the list until it is over
    },
    /** The hours known of the cell before `t`, ten days at most, and none of the forecast behind it. */
    before(cell: string, t: number): Weather[] {
      const series = known.get(cell);
      return series ? series.hours.slice(0, Math.max(0, Math.ceil((t - series.start) / HOUR))).slice(-BACK) : [];
    },
    /** When a cell was last read, and since when no question has had an answer: null when the last ones had one. */
    health: () => ({ readAt, failingSince }),
    /** Null outside the hours known of the cell. */
    at(cell: string, t: number): Weather | null {
      const series = known.get(cell);
      return series && t >= series.start && t < series.start + series.hours.length * HOUR ? weatherAt(series, t) : null;
    },
  };
}

// `node serveur/weather.ts 44.9,4.9`: one real call, by hand.
if (import.meta.main) {
  const { cell, start, hours } = await openMeteo(process.argv[2]);
  console.log(`${cell}: ${hours.length} hours from ${new Date(start).toISOString()}, no empty value; cost ${takeSpent().cost}`); // parseOpenMeteo refuses one
}
