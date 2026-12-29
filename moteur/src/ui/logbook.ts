// The logbook (rules, section 6.3): the server keeps the facts, a day at a time, and the words are found here. A touch on a line replays it.
import type { LogLine } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { dayOf } from '../../../commun/sun.ts';
import { adder } from './birth.ts';
import { calendarDay, clock, skyOf, type Language } from './format.ts';
import { nameOf, whereOf } from './portraits.ts';
import type { Show } from './replay.ts';
import { levelName } from './scenes.ts';

export function lineWords(texts: Texts, lang: Language, { kind, stage, name, sample, days = 0 }: LogLine): string {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `logbook.${key}`, values);
  if (kind === 'rest') return days > 1 ? say('rests', { days }) : say('rest');
  if (kind === 'sky') return say('sky', { sky: t(texts, `sky.${skyOf(sample!.weather.code)}`) });
  if (kind === 'record') return say('record', { speed: Math.round(sample!.speed) });
  if (kind === 'department') return say('department', { name: t(texts, `department.${name}`) });
  if (kind === 'find') return say('find', { name: t(texts, `item.${name}`) });
  if (kind === 'city') return say('city', { name: name! });
  if (kind === 'level') return say('level', { name: levelName(texts, Number(name)) });
  if (kind === 'item') return say('item', { name: t(texts, `item.${name}`) });
  if (kind === 'card') return say('card', { name: nameOf(name!), where: whereOf(texts, lang, name!) });
  const what = say(kind === 'wake' && stage === 1 ? 'takeoff' : kind);
  return name ? say('at', { what, name }) : what;
}

/** `name`: of the bee. */
export function writeLogbook(texts: Texts, lang: Language, body: HTMLElement, name: string, lines: LogLine[], show: Show, openSheet: (stage: number) => void): void {
  const add = adder(body), say = (key: string, values?: Record<string, string | number>) => t(texts, `logbook.${key}`, values);
  add('h2', t(texts, 'logbook.title', { name }));
  add('p', say(lines.length ? 'hint' : 'empty'));
  for (const day of Object.values(Object.groupBy(lines, line => dayOf(line.t))).reverse() as LogLine[][]) {
    const title = calendarDay(day[0].t, lang);
    add('h3', title);
    const rows = adder(add('ol'));
    for (const line of day) {
      const { kind, t: at, sample } = line, words = lineWords(texts, lang, line), time = clock(at, lang).replaceAll(' ', '\u00a0');
      if (!sample) { rows('li', words); continue; }
      const row = adder(rows('li'))('button'), put = adder(row);
      row.className = 'entry';
      put('time', time); put('b', words);
      row.onclick = () => show(sample, kind === 'landed' || kind === 'arrived', t(texts, 'replay.words', { day: title, time, words }));
    }
    for (const { kind, stage } of day) if (kind === 'landed' || kind === 'arrived') add('button', say('sheet', { stage })).onclick = () => openSheet(stage);
  }
}
