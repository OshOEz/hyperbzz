// The sun, from NOAA's solar equations: https://gml.noaa.gov/grad/solcalc/calcdetails.html
export const MINUTE = 60_000, HOUR = 60 * MINUTE, DAY = 24 * HOUR; // milliseconds
/** Centre of the sun when its edge touches the horizon, refraction included: she flies from here up. */
export const HORIZON = -0.833;

const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' });
/** The day in the French calendar: "2026-06-21". */
export const dayOf = (t: number): string => date.format(t);
/** The days from one instant to another in the French calendar, the first and the last included. */
export const days = (from: number, to: number): number => Math.round((Date.parse(dayOf(to)) - Date.parse(dayOf(from))) / DAY) + 1;

const rad = Math.PI / 180;
const sin = (d: number) => Math.sin(d * rad);
const cos = (d: number) => Math.cos(d * rad);
const tan = (d: number) => Math.tan(d * rad);

/** Declination in degrees, and the hour angle at a longitude: 0 at solar noon, negative before. */
function solar(lon: number, t: number): { declination: number; hourAngle: number } {
  const T = (t / DAY - 10957.5) / 36525; // Julian centuries since 2000-01-01 12:00
  const L = 280.46646 + T * (36000.76983 + T * 0.0003032);
  const M = 357.52911 + T * (35999.05029 - T * 0.0001537);
  const e = 0.016708634 - T * (0.000042037 + T * 0.0000001267);
  const center = sin(M) * (1.914602 - T * (0.004817 + T * 0.000014)) + sin(2 * M) * (0.019993 - T * 0.000101) + sin(3 * M) * 0.000289;
  const node = 125.04 - 1934.136 * T;
  const longitude = L + center - 0.00569 - 0.00478 * sin(node);
  const tilt = 23.439291 - T * (0.0130042 + T * (0.00000016 - T * 0.000000504)) + 0.00256 * cos(node);
  const y = tan(tilt / 2) ** 2;
  const equationOfTime = (y * sin(2 * L) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L) - 0.5 * y * y * sin(4 * L) - 1.25 * e * e * sin(2 * M)) / rad; // degrees
  const turned = (t % DAY) / DAY * 360 + lon + equationOfTime; // 0 at solar midnight
  return { declination: Math.asin(sin(tilt) * sin(longitude)) / rad, hourAngle: ((turned % 360) + 360) % 360 - 180 };
}

/** Degrees: elevation above the horizon, without refraction, and azimuth from true north, clockwise. `t`: milliseconds since 1970. */
export function sunAt(lon: number, lat: number, t: number): { elevation: number; azimuth: number } {
  const { declination: d, hourAngle: h } = solar(lon, t);
  return {
    elevation: Math.asin(sin(lat) * sin(d) + cos(lat) * cos(d) * cos(h)) / rad,
    azimuth: Math.atan2(sin(h), cos(h) * sin(lat) - tan(d) * cos(lat)) / rad + 180,
  };
}

/**
 * The solar day of `t`, from one solar midnight to the next. Both are the outermost instants with the sun at or above
 * the horizon, so a wake-up at `sunrise` is a day flight. shortcut: a sun that never sets or never rises gives noon
 * plus or minus 12 h, or noon twice; enough for France.
 */
export function sunTimes(lon: number, lat: number, t: number): { sunrise: number; sunset: number } {
  const noon = Math.round(t - solar(lon, t).hourAngle / 360 * DAY);
  const last = (way: 1 | -1) => {
    let up = 0, down = DAY / 2;
    while (down - up > 1) { const mid = (up + down) >> 1; if (sunAt(lon, lat, noon + way * mid).elevation >= HORIZON) up = mid; else down = mid; }
    return noon + way * up;
  };
  return { sunrise: last(-1), sunset: last(1) };
}
