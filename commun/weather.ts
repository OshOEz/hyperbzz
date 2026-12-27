import { snowDepths } from './snow.ts';
import { HOUR } from './sun.ts';

/** The weather of one place at one instant, in the units Open-Meteo gives (E4, section 3.4). */
export type Weather = {
  temperature: number;   // °C
  precipitation: number; // mm over the past hour, snow included
  snowfall: number;      // cm over the past hour
  snowDepth: number;     // cm on the ground, which `parseOpenMeteo` works out from the hours before (snow.ts)
  cloudCover: number;    // %
  windSpeed: number;     // km/h
  windFrom: number;      // degrees from true north, where the wind comes from
  gusts: number;         // km/h
  code: number;          // WMO weather code
};

/** One hour per entry, the first at `start`, in milliseconds since 1970. */
export type WeatherSeries = { cell: string; start: number; hours: Weather[] };

export const CALM: Weather = { temperature: 20, precipitation: 0, snowfall: 0, snowDepth: 0, cloudCover: 20, windSpeed: 0, windFrom: 0, gusts: 0, code: 1 }; // a fair day without wind (choix de l'agent)

const COLUMNS = {
  temperature: 'temperature_2m', precipitation: 'precipitation', snowfall: 'snowfall', cloudCover: 'cloud_cover',
  windSpeed: 'wind_speed_10m', windFrom: 'wind_direction_10m', gusts: 'wind_gusts_10m', code: 'weather_code',
} as const;

/** Reads an answer to the call of E4, section 4.1. Throws when a value is missing: a hole would become a wind of 0. */
export function parseOpenMeteo(json: unknown, cell: string): WeatherSeries {
  const { hourly, utc_offset_seconds: offset, reason } = json as { hourly?: Record<string, unknown[]>; utc_offset_seconds?: number; reason?: string };
  if (!hourly) throw new Error(`Open-Meteo, ${cell}: ${reason ?? 'no hourly data'}`);
  if (offset !== 0) throw new Error(`Open-Meteo, ${cell}: hours are not in UTC`);
  const times = (hourly.time ?? []).map(time => Date.parse(`${time}Z`)), start = times[0];
  if (!times.length || times.some((time, i) => time !== start + i * HOUR)) throw new Error(`Open-Meteo, ${cell}: time does not go hour by hour`);
  for (const name of Object.values(COLUMNS)) {
    if (hourly[name]?.length !== times.length || !hourly[name].every(Number.isFinite)) throw new Error(`Open-Meteo, ${cell}: ${name} is incomplete`);
  }
  const at = (column: keyof typeof COLUMNS, i: number) => hourly[COLUMNS[column]][i] as number;
  const hours = times.map((_, i): Weather => ({
    temperature: at('temperature', i), precipitation: at('precipitation', i), snowfall: at('snowfall', i), snowDepth: 0, cloudCover: at('cloudCover', i),
    windSpeed: at('windSpeed', i), windFrom: at('windFrom', i), gusts: at('gusts', i), code: at('code', i),
  })), depths = snowDepths(hours);
  return { cell, start, hours: hours.map((hour, i) => ({ ...hour, snowDepth: depths[i] })) };
}

/** The weather cell of a place, a tenth of a degree wide: "43.8,6.0", latitude first. */
export const cellOf = (lon: number, lat: number): string => [lat, lon].map(v => (Math.round(v * 10) / 10).toFixed(1)).join(); // rounded first: toFixed alone gives "-0.0"

/** Between two hours the wind turns the short way, and the code is the one of the hour that began. The last hour holds until its end. */
export function weatherAt({ cell, start, hours }: WeatherSeries, t: number): Weather {
  const i = Math.floor((t - start) / HOUR), a = hours[i], b = hours[i + 1] ?? a, k = (t - start) / HOUR - i;
  if (!a) throw new RangeError(`no weather for ${cell} at ${new Date(t).toISOString()}`);
  const mix = (from: number, to: number) => from + (to - from) * k, rad = Math.PI / 180;
  const x = mix(a.windSpeed * Math.sin(a.windFrom * rad), b.windSpeed * Math.sin(b.windFrom * rad)), y = mix(a.windSpeed * Math.cos(a.windFrom * rad), b.windSpeed * Math.cos(b.windFrom * rad));
  return {
    temperature: mix(a.temperature, b.temperature), precipitation: mix(a.precipitation, b.precipitation), snowfall: mix(a.snowfall, b.snowfall), snowDepth: mix(a.snowDepth, b.snowDepth),
    cloudCover: mix(a.cloudCover, b.cloudCover), windSpeed: Math.hypot(x, y), windFrom: (Math.atan2(x, y) / rad + 360) % 360, gusts: mix(a.gusts, b.gusts), code: a.code,
  };
}

export const CRUISE = 25; // km/h, without wind
/** The part of the wind that blows against her, in km/h, negative when it pushes. `heading` in degrees from true north. */
export const headwind = ({ windSpeed, windFrom }: Weather, heading: number): number => windSpeed * Math.cos((windFrom - heading) * Math.PI / 180);
/** km/h over the ground: her cruise speed less the headwind, never under 5. */
export const groundSpeed = (weather: Weather, heading: number): number => Math.max(5, CRUISE - headwind(weather, heading));
