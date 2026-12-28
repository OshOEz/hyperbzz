// What the flight deck writes: pure, and the words themselves stay in traductions/.
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import { CRUISE, headwind, type Weather } from '../../../commun/weather.ts';

export type Language = 'fr' | 'en';
const two = (v: number) => String(v).padStart(2, '0');

const paris = new Intl.DateTimeFormat('en', { timeZone: 'Europe/Paris', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
/** Every hour is shown in Europe/Paris, wherever the phone is: "21 h 08", or "21:08" in English (choix de l'agent). */
export function clock(t: number, lang: Language): string {
  const part = (type: 'hour' | 'minute') => Number(paris.formatToParts(t).find(p => p.type === type)!.value), hour = part('hour'), minute = two(part('minute'));
  return lang === 'fr' ? `${hour} h ${minute}` : `${two(hour)}:${minute}`;
}

/** "21 juin", in France. */
export const calendarDay = (t: number, lang: Language): string => new Intl.DateTimeFormat(lang === 'fr' ? 'fr' : 'en-GB', { timeZone: 'Europe/Paris', day: 'numeric', month: 'long' }).format(t);

/** Milliseconds as "3 h 12" or "12 min", the same in both languages. */
export function duration(ms: number): string {
  const minutes = Math.max(0, Math.floor(ms / MINUTE)), perHour = HOUR / MINUTE;
  return minutes < perHour ? `${minutes} min` : `${Math.floor(minutes / perHour)} h ${two(minutes % perHour)}`;
}

/** A wait, never said too short: up to the next minute, and no line ends inside it. */
export const atLeast = (ms: number): string => duration(Math.ceil(ms / MINUTE) * MINUTE).replaceAll(' ', '\u00a0');

/** The speed flown, taken apart: her cruise speed and what the wind really adds, in whole km/h. */
export function speedSum(speed: number): { base: 25; wind: number; total: number } {
  const total = Math.round(speed);
  return { base: CRUISE, wind: total - CRUISE, total };
}

/** Where the wind comes from, as she feels it: within 60 degrees of her path it is against her, or behind her (choix de l'agent). */
export function windSide(weather: Weather, heading: number): 'none' | 'behind' | 'against' | 'across' {
  if (weather.windSpeed < 0.5) return 'none';
  const share = headwind(weather, heading) / weather.windSpeed;
  return share > 0.5 ? 'against' : share < -0.5 ? 'behind' : 'across';
}

const SKIES = [[0, 'clear'], [1, 'fair'], [2, 'cloudy'], [3, 'overcast'], [48, 'fog'], [57, 'drizzle'], [67, 'rain'], [77, 'snow'], [82, 'showers'], [86, 'snowShowers']] as const; // up to this code
/** The words for a WMO weather code: the end of a `sky.` key. */
export const skyOf = (code: number) => SKIES.find(([last]) => code <= last)?.[1] ?? 'storm';

/** The text key of "Above", and the name that follows it: French says « au-dessus du Thor », « d’Orange ». */
export function over(name: string, lang: Language): { key: string; name: string } {
  if (lang === 'fr') {
    if (name.startsWith('Le ')) return { key: 'deck.overDu', name: name.slice(3) };
    if (name.startsWith('Les ')) return { key: 'deck.overDes', name: name.slice(4) };
    if (/^[aeiouyœ]/i.test(name.normalize('NFD'))) return { key: 'deck.overD', name };
  }
  return { key: 'deck.over', name };
}

/** The text key of "Found at", and the name that follows it: « Trouvé au Pouzin », « aux Mées ». */
export function at(name: string, lang: Language): { key: string; name: string } {
  if (lang === 'fr' && name.startsWith('Le ')) return { key: 'stamp.atLe', name: name.slice(3) };
  if (lang === 'fr' && name.startsWith('Les ')) return { key: 'stamp.atLes', name: name.slice(4) };
  return { key: 'stamp.at', name };
}

/** Degrees and minutes, as in the margin of a map. */
export function coordinates(degrees: number): string {
  const minutes = Math.round(degrees * 60);
  return `${Math.floor(minutes / 60)}° ${two(minutes % 60)}′`;
}
