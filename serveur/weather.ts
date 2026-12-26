// One door for real and recorded weather, and what the server remembers of it.
import { readFileSync } from 'node:fs';
import { HOUR, MINUTE } from '../commun/sun.ts';
import { parseOpenMeteo, weatherAt, type Weather, type WeatherSeries } from '../commun/weather.ts';
import type { Store } from './store.ts';

/** The weather of a cell, from 240 hours ago to 48 hours ahead. */
export type WeatherSource = (cell: string) => Promise<WeatherSeries>;
const BACK = 240, AHEAD = 48; // hours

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

/** The last forecast of each cell. Kept in the database, so a restart asks for nothing twice. */
export function weatherCache({ store, source, now }: { store: Store; source: WeatherSource; now: () => number }) {
  const known = new Map<string, WeatherSeries>(), notBefore = new Map<string, number>();
  for (const { series, fetchedAt } of store.weather()) { known.set(series.cell, series); notBefore.set(series.cell, fetchedAt + FRESH); }
  const due = (cells: string[]) => cells.filter(cell => now() >= (notBefore.get(cell) ?? 0));
  let queue = Promise.resolve(); // one caller at a time: the second finds the cells of the first

  async function ask(cell: string): Promise<boolean> {
    try {
      const series = await source(cell), t = now();
      known.set(cell, series); notBefore.set(cell, t + FRESH);
      store.saveWeather(series, t);
      return true;
    } catch (error) {
      const { message, cause } = error as Error & { cause?: { code?: string } };
      console.error(`weather ${cell}: ${message}${cause?.code ? ` (${cause.code})` : ''}`); // `fetch` says only "fetch failed"
      notBefore.set(cell, now() + RETRY);
      return false;
    }
  }
  async function askAll(cells: string[]): Promise<void> {
    for (let i = 0; i < cells.length; i += AT_ONCE) {
      const answered = await Promise.all(cells.slice(i, i + AT_ONCE).map(ask));
      if (answered.includes(true)) continue;
      for (const cell of cells.slice(i + AT_ONCE)) notBefore.set(cell, now() + RETRY); // the service is down: nobody waits for the others
      return;
    }
  }
  return {
    /** Asks for the cells not asked for in three hours. Never fails: without an answer, the last forecast stays. */
    async load(cells: string[]): Promise<void> {
      if (due(cells).length) await (queue = queue.then(() => askAll(due(cells))));
    },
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
  console.log(`${cell}: ${hours.length} hours from ${new Date(start).toISOString()}, no empty value`); // parseOpenMeteo refuses one
}
