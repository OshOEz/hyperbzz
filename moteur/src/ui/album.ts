// The album: a cell for each town, the twenty then the rare ones (conception of the collection, section 6).
import type { Player } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Town } from '../../../commun/towns.ts';
import { adder } from './birth.ts';
import { standingClass, standingOf, standingWords } from './identity.ts';
import { medal } from './portraits.ts';

/** `pick`: opens the card of a town. Gives back the cell of each one, by its id. */
export function writeAlbum(texts: Texts, body: HTMLElement, towns: Town[], player: Player, pick: (town: Town) => void): Map<string, HTMLButtonElement> {
  const add = adder(body), cells = new Map<string, HTMLButtonElement>();
  for (const tier of ['main', 'rare'] as const) {
    const mine = towns.filter(town => town.tier === tier), back = mine.filter(town => ['arrived', 'sister'].includes(standingOf(player, town))).length;
    add('h3', t(texts, `album.${tier}`)); add('p', t(texts, 'album.count', { count: back, total: mine.length }));
    const list = adder(add('ul'));
    for (const town of mine) {
      const cell = adder(list('li'))('button'), put = adder(cell), standing = standingOf(player, town), known = standing !== 'unknown';
      cell.className = `cell ${standingClass(standing)}`; cell.innerHTML = medal(known ? town.bee : '?');
      if (known) { put('b', town.bee); put('i', town.name); } else put('b', t(texts, `region.${town.region}`));
      put('small', standingWords(texts, town, standing));
      cell.onclick = () => pick(town);
      cells.set(town.id, cell);
    }
  }
  return cells;
}
