// The sheet of a stage (rules, section 6.4): its title, its numbers, and its moments, which a touch replays.
import type { StageSheet } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { ChosenMoment } from '../../../commun/moments.ts';
import { HOUR } from '../../../commun/sun.ts';
import { postmark } from './arrival.ts';
import { adder } from './birth.ts';
import { calendarDay, clock, duration, skyOf, type Language } from './format.ts';
import type { Show } from './replay.ts';

const READ = 'hyperbzz.sheet'; // on this device: when she left on the last stage whose sheet was read
/** Which sheet this device has read last, by the instant of her departure. A private window forgets it with the page. */
export function createRead(): { has(wokenAt: number | null): boolean; add(wokenAt: number | null): void } {
  let last: string | null = null;
  try { last = localStorage.getItem(READ); } catch { /* it is then offered again at each opening */ }
  return {
    has: wokenAt => last === String(wokenAt),
    add(wokenAt) { last = String(wokenAt); try { localStorage.setItem(READ, last); } catch { /* it lasts as long as the page */ } },
  };
}

/**
 * What came when the sheet of `stage` was asked for: is it dealt with, so that the button goes on to the choice, and which code to say. `flight`: by the
 * last answer of the server. The page can see her land a little before it: her sheet is then on its way.
 */
export function answered(found: StageSheet | string, stage: number, flight: Flight | undefined): { read: boolean; wrong: string | null } {
  if (typeof found !== 'string') return { read: stage === flight?.stage, wrong: null };
  const mine = stage === flight?.stage, never = found === 'no-sheet' && !(mine && flight.phase === 'flying');
  return { read: mine && flight.phase === 'resting' && found === 'no-sheet', wrong: never ? 'never-sheet' : found };
}

/** Why a moment was chosen, and what a place is. `length`: of the line, in metres. */
export function momentWords(texts: Texts, { slot, kind, nature, s, speed, weather }: ChosenMoment, stage: number, length: number): string {
  if (slot === 'place') return t(texts, nature ? `nature.${nature}` : `place.${kind}`);
  const key = slot === 'wake' && stage === 1 ? 'takeoff' : slot === 'landing' && s >= length ? 'arrival' : slot;
  return t(texts, `sheet.${key}`, { speed: Math.round(speed), sky: t(texts, `sky.${skyOf(weather.code)}`) });
}

/** `name`: of the bee. The kilometres are rounded up, as the choice of the halt does (`stopWords`). */
export function writeSheet(texts: Texts, lang: Language, length: number, body: HTMLElement, name: string, sheet: StageSheet, show: Show): void {
  const { title: { stage, from, to }, km, hours, wokenAt, average, max, wind, finds, moments } = sheet, add = adder(body);
  const say = (key: string, values?: Record<string, string | number>) => t(texts, key, values), hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0'), day = calendarDay(wokenAt, lang);
  const stamp = add('div');
  stamp.setAttribute('aria-hidden', 'true'); // the title and the day are written beside it
  stamp.innerHTML = postmark('sheet-arc', say('sheet.title', { stage }).toUpperCase(), wokenAt, lang);
  add('h2', say('sheet.of', { name, stage }));
  const towns = [...new Set([from, to].filter(name => name !== null))];
  if (towns.length) add('p', towns.join(' – ')).className = 'towns';
  add('p', day);
  add('p', say('sheet.total', { km: Math.ceil(km), time: duration(Math.round(hours * HOUR)).replaceAll(' ', '\u00a0') })).className = 'stub';

  const list = adder(add('dl')), along = Math.round(Math.abs(wind));
  for (const [key, value] of [
    ['woken', hour(wokenAt)], ['average', say('deck.speed', { speed: Math.round(average) })], ['max', say('deck.speed', { speed: Math.round(max) })],
    ['wind', say(`sheet.wind.${along ? (wind > 0 ? 'push' : 'brake') : 'none'}`, { speed: along })],
  ]) { list('dt', say(`sheet.${key}`)); list('dd', value); }

  if (finds.length) { add('h3', say('sheet.finds')); add('p', finds.map(({ item }) => say(`item.${item}`)).join(', ')); }

  add('h3', say('sheet.moments'));
  const rows = adder(add('ol'));
  for (const moment of moments) {
    const words = momentWords(texts, moment, stage, length), row = adder(rows('li'))('button'), put = adder(row), { weather, place, speed, slot } = moment;
    row.className = 'entry';
    put('time', hour(moment.t)); put('b', words);
    if (place) put('i', place);
    put('small', [say('deck.sky', { degrees: Math.round(weather.temperature) || 0, sky: say(`sky.${skyOf(weather.code)}`) }), ...(slot === 'landing' ? [] : [say('deck.speed', { speed: Math.round(speed) })])].join(', '));
    row.onclick = () => show(moment, slot === 'landing', say('replay.words', { day, time: hour(moment.t), words: [words, ...(place ? [place] : [])].join('. ') }));
  }
}
