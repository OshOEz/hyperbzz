// One bee of the album: her identity card, her journeys, and « Faire partir » or why not (conception of the collection, sections 5.4, 5.9 and 6).
import type { Player, SendRefusal } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Town } from '../../../commun/towns.ts';
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import { adder, wrong } from './birth.ts';
import { calendarDay, type Language } from './format.ts';

export const TOWNS = new Map((towns as Town[]).map(town => [town.id, town]));
/** Her first name, with her rank among the bees of her town from the second one on. A town newer than this page has none. */
export const nameOf = (town: string, nth = 1): string => [TOWNS.get(town)?.bee ?? '?', ...(nth > 1 ? [nth] : [])].join('\u00a0');
/** A bee seen from the front, with an initial in place of her face. An original drawing. */
export const medal = (name: string): string => `<svg class="medal" viewBox="0 0 44 44" aria-hidden="true"><path class="wing" d="M13 21C2 21 0 11 6 9s11 5 11 9M31 21c11 0 13-10 7-12s-11 5-11 9" /><path class="feeler" d="M18 11c0-5-2-7-5-8M26 11c0-5 2-7 5-8" /><circle class="face" cx="22" cy="25" r="15.500" /><path class="feeler" d="M9 33c8 5 18 5 26 0" /><text x="22" y="26">${[...name][0]}</text></svg>`;

const SEA = 'ajaccio'; // she waits for the jet-ski (section 5.13)
export type Standing = 'unknown' | 'card' | 'away' | 'arrived' | 'sister';
/** Where the player is with a town. One that is not open keeps its secret, whatever the card. */
export function standingOf({ bees, cards }: Pick<Player, 'bees' | 'cards'>, { id, open }: Town): Standing {
  if (!open || !cards.some(card => card.town === id)) return 'unknown';
  const hers = bees.filter(bee => bee.town === id), away = hers.some(bee => bee.phase !== 'arrived'), back = hers.some(bee => bee.phase === 'arrived');
  return away ? (back ? 'sister' : 'away') : back ? 'arrived' : 'card';
}
export const standingWords = (texts: Texts, { id, open }: Town, standing: Standing): string => t(texts, `album.${id === SEA && !open ? 'sea' : standing}`);
/** Why she cannot leave, by what the page knows: the server has the last word, and the same rules. */
export function refusalOf(player: Pick<Player, 'bees' | 'cards' | 'seats'>, town: Town): SendRefusal | null {
  const standing = standingOf(player, town);
  if (standing === 'unknown') return town.open ? 'no-card' : 'bad-town';
  if (standing === 'away' || standing === 'sister') return 'on-her-way';
  return player.bees.filter(bee => bee.phase !== 'arrived').length >= player.seats ? 'full' : null;
}

/** `send`: gives the code of what went wrong, null once she is on show. */
export function writeIdentity(texts: Texts, lang: Language, body: HTMLElement, town: Town, player: Player, send: (town: string) => Promise<string | null>): void {
  const standing = standingOf(player, town), known = standing !== 'unknown', refusal = refusalOf(player, town), count = new Intl.NumberFormat(lang);
  const add = adder(body), card = add('div'), put = adder(card);
  card.className = `identity ${standing}`; card.innerHTML = medal(known ? town.bee : '?');
  put('b', known ? town.bee : t(texts, 'identity.nobody')); put('i', known ? town.name : t(texts, `region.${town.region}`));
  put('small', standingWords(texts, town, standing));
  if (known) {
    for (const part of ['job', 'age', 'words']) if (Object.hasOwn(texts, `bee.${town.id}.${part}`)) put('p', t(texts, `bee.${town.id}.${part}`)); // written one bee after the other
    put('p', t(texts, 'birth.card.item', { item: t(texts, `item.${town.item}`) }));
    const hers = player.bees.filter(bee => bee.town === town.id);
    add('h3', t(texts, 'identity.trips'));
    if (!hers.length) add('p', t(texts, 'identity.none'));
    else {
      const list = adder(add('ul'));
      for (const { nth, phase, km, arrivedAt } of hers) list('li', t(texts, `identity.${phase}`, { name: nameOf(town.id, nth), km: count.format(Math.floor(km)), ...(arrivedAt !== null && { day: calendarDay(arrivedAt, lang) }) }));
    }
  }
  const said = add('p', refusal && standingWords(texts, town, standing) !== t(texts, 'album.sea') ? wrong(texts, refusal) : ''); // that one has said why
  said.className = 'said'; said.setAttribute('role', 'status');
  if (refusal) return;
  const go = add('button', t(texts, standing === 'arrived' ? 'moment.sister' : 'identity.send'));
  go.className = 'go';
  let busy = false;
  go.onclick = async () => {
    if (busy) return;
    busy = true; go.ariaBusy = 'true'; said.textContent = '';
    const code = await send(town.id);
    busy = false; go.ariaBusy = 'false';
    if (code) said.textContent = wrong(texts, code);
  };
}
