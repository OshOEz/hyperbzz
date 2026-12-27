// The sheet of a stage (rules, section 6.4): its title, its numbers, and its moments, which a touch replays.
import type { StageSheet } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { ChosenMoment } from '../../../commun/moments.ts';
import { HOUR } from '../../../commun/sun.ts';
import { postmark } from './arrival.ts';
import { adder } from './birth.ts';
import { weatherLink } from './credits.ts';
import { calendarDay, clock, duration, skyOf, type Language } from './format.ts';
import type { Show } from './replay.ts';

/** Why a moment was chosen, and what a place is. `length`: of the line, in metres. */
export function momentWords(texts: Texts, { slot, kind, nature, s, speed, weather }: ChosenMoment, stage: number, length: number): string {
  if (slot === 'place') return t(texts, nature ? `nature.${nature}` : `place.${kind}`);
  const key = slot === 'wake' && stage === 1 ? 'takeoff' : slot === 'landing' && s >= length ? 'arrival' : slot;
  return t(texts, `sheet.${key}`, { speed: Math.round(speed), sky: t(texts, `sky.${skyOf(weather.code)}`) });
}

/** `note`: one more thing to say, under the title. */
export function writeSheet(texts: Texts, lang: Language, length: number, body: HTMLElement, sheet: StageSheet, note: string | null, show: Show): void {
  const { title: { stage, from, to }, km, hours, wokenAt, average, max, wind, finds, moments } = sheet, add = adder(body);
  const say = (key: string, values?: Record<string, string | number>) => t(texts, key, values), hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0'), day = calendarDay(wokenAt, lang);
  const stamp = add('div');
  stamp.setAttribute('aria-hidden', 'true'); // the title and the day are written beside it
  stamp.innerHTML = postmark('sheet-arc', say('sheet.title', { stage }).toUpperCase(), wokenAt, lang);
  add('h2', say('sheet.title', { stage }));
  const towns = [...new Set([from, to].filter(name => name !== null))];
  if (towns.length) add('p', towns.join(' – ')).className = 'towns';
  add('p', day);
  add('p', say('sheet.total', { km: Math.round(km), time: duration(Math.round(hours * HOUR)).replaceAll(' ', '\u00a0') })).className = 'stub';
  if (note) add('p', note);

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
  body.append(weatherLink(texts));
}
