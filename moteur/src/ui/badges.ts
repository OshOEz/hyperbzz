// The badges of a player (conception of the collection, sections 5.5 and 5.10): a postmark in the shape of a cell of wax, in flat inks. Original drawings, made by code.
import type { Player } from '../../../commun/api.ts';
import type { Badge } from '../../../commun/badges.ts';
import { LEVEL_KM } from '../../../commun/dosage.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { LEVELS } from '../../../commun/levels.ts';
import { adder } from './birth.ts';
import type { Language } from './format.ts';

type Mark = [solid: string, cut?: string]; // in a square of 32; `cut`: lines over the solid
const LEVEL_MARKS: Mark[] = [
  ['M3 6h26v5H3zM5 13h22v15H5zM9 17v5h5v-5zm9 0v5h5v-5z'], // two eyes in a crate
  ['M11 9V4h10v5h7v18H4V9zm3 0h4V7h-4z', 'M9 10v16M23 10v16'],
  ['M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26z', 'M4 12h24M4 20h24M16 3v26M16 3c-9 8-9 18 0 26M16 3c9 8 9 18 0 26'],
  ['M2 11h18a8.500 8.500 0 1 1-8.300 10.300L10 18H2zM20 16.500a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM13 8l-2-5h3l1.500 5zM19 8V2h3v6zM25.500 9l3-5 2.500 1.500-3 5z'], // a whistle
  ['M3 9l7 6 6-11 6 11 7-6-3 14H6zM6 25h20v3H6z'],
];
const MARKS: Record<Badge['id'], Mark> = {
  gatherer: ['M9 3l6.500 3.750v7.500L9 18l-6.500-3.750v-7.500zM23 3l6.500 3.750v7.500L23 18l-6.500-3.750v-7.500zM16 15.500l6.500 3.750v7.500L16 30.500l-6.500-3.750v-7.500z'],
  digger: ['M13 3a10 10 0 1 0 5.500 18.300l7 7 3.500-3.500-7-7A10 10 0 0 0 13 3zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12z'],
  chatter: ['M5 4h22a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H15l-7 7v-7H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M8 10h16M8 16h10'],
  regular: ['M4 9a4 4 0 0 1 5-4 5 5 0 0 1 8 0 4 4 0 0 1 5 4v2h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-3v5H4zm18 6v5h3v-5z', 'M10 14v10M16 14v10'],
  nightowl: ['M18 3a13 13 0 1 0 10 19A12 12 0 0 1 18 3zM25 4l1.500 3.500L30 9l-3.500 1.500L25 14l-1.500-3.500L20 9l3.500-1.500z'],
  soaked: ['M16 3C8 3 3 10 3 17c3-2 5-2 6.500 0 2-2 4.500-2 6.500 0 2-2 4.500-2 6.500 0 1.500-2 3.500-2 6.500 0 0-7-5-14-13-14zM14.500 18h3v7a1.500 1.500 0 0 0 3 0h3a4.500 4.500 0 0 1-9 0z'],
  windswept: ['M3 3h3.500v27H3zM8 4l21 5v6L8 20z', 'M15 5v14M22 7v10'],
  tour: ['M16 2A10.500 10.500 0 0 0 5.500 12.500C5.500 20 16 30 16 30s10.500-10 10.500-17.500A10.500 10.500 0 0 0 16 2zm0 6a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9z'],
};
/** `ink`: outline, wax, honey or royal jelly, the colour of the cell. `pips`: one dot for each rank, so that the colour does not say it alone. */
const draw = ([solid, cut]: Mark, ink: 0 | 1 | 2 | 3, pips = 0, more = ''): string => `<svg class="badge ink-${ink}" viewBox="0 0 64 64" aria-hidden="true">${more}<path class="cell" d="M32 2l26 15v30L32 62 6 47V17z" /><path class="teeth" d="M32 6.500l22 12.750v25.500L32 57.500 10 44.750v-25.500z" />
  <g transform="translate(16 ${pips ? 12 : 16})"><path class="mark" fill-rule="evenodd" d="${solid}" />${cut ? `<path class="cut" d="${cut}" />` : ''}</g>${Array.from({ length: pips }, (_, i) => `<circle cx="${32 + (i - (pips - 1) / 2) * 7}" cy="50" r="2.400" />`).join('')}</svg>`;
export const drawBadge = ({ id, rank }: Pick<Badge, 'id' | 'rank'>): string => draw(MARKS[id], rank, rank);
/** `struck`: with the waves of a postmark on its right. */
export const drawLevel = (level: number, won: boolean, struck = false): string => draw(LEVEL_MARKS[level - 1], won ? 2 : 0, 0, struck ? '<path class="waves" d="M56 22q9-7 18 0t18 0M56 32q9-7 18 0t16 0M56 42q9-7 18 0t18 0" />' : '');

/** The five of the level, then the eight families: the rank and the way to the next one, in words. */
export function writeBadges(texts: Texts, lang: Language, parent: HTMLElement, { level, badges }: Pick<Player, 'level' | 'badges'>): void {
  const add = adder(parent), say = (key: string, values?: Record<string, string | number>) => t(texts, `badge.${key}`, values), count = new Intl.NumberFormat(lang);
  const levels = add('ul'), families = add('ul');
  levels.className = 'levels'; families.className = 'families';
  LEVELS.forEach((name, i) => {
    const row = adder(levels)('li'), put = adder(row), won = i < level;
    row.innerHTML = drawLevel(i + 1, won);
    put('b', t(texts, `level.${name}`)); put('small', won ? say('won') : say('at', { km: count.format(LEVEL_KM[i]) }));
  });
  for (const badge of badges) {
    if (!Object.hasOwn(MARKS, badge.id)) continue; // a server newer than the page
    const { id, value, rank, next } = badge, row = adder(families)('li'), put = adder(row), what = say(`${id}.what`), done = count.format(Math.floor(value)); // rounded down: never a step that is not reached
    row.innerHTML = drawBadge(badge);
    put('b', say(id)); put('span', say(`rank.${rank}`));
    put('small', next === null ? say('done', { what, value: done }) : say('next', { what, value: done, next: count.format(next) }));
  }
}
