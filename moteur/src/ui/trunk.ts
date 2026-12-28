// The trunk of the hive (rules, section 9), « Le Sac à dos » for the player since 2026-12-27: what she can wear, what is still to be found, and the stamp of a find. The shapes are original drawings, made by code.
import type { Accessory, Brief, Find } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import type { Net } from '../net.ts';
import { postmark } from './arrival.ts';
import { adder, wrong } from './birth.ts';
import { createSheet } from './credits.ts';
import { at, calendarDay, skyOf, type Language } from './format.ts';
import { TOWNS, nameOf } from './portraits.ts';

const CATALOGUE: Accessory[] = accessories, ANCHORS = new Map(CATALOGUE.map(item => [item.id, item.anchor]));

/** One for each family, in a square of 32. An item without a model has no other picture. */
export const SHAPES: Record<string, string> = {
  hats: 'M2 23c4-3 7-3 7-3l1-11c4-3 8-3 12 0l1 11s3 0 7 3c-8 5-20 5-28 0z',
  helmets: 'M4 21C3 10 9 5 17 5s12 6 12 13l-9 1-2 5H6z',
  face: 'M2 12h28v5c0 6-10 7-13 1h-2c-3 6-13 5-13-1z',
  sound: 'M4 18a12 12 0 0 1 24 0v8h-6v-9h3a9 9 0 0 0-18 0h3v9H4z',
  neck: 'M5 6c7 5 15 5 22 0l1 6c-3 2-6 3-9 4l2 13h-7l-1-12C9 16 6 14 4 12z',
  back: 'M10 8a6 6 0 0 1 12 0c4 1 5 4 5 8v11H5V16c0-4 1-7 5-8zm3 0h6a3 3 0 0 0-6 0zM9 18v2h14v-2z',
  hands: 'M9 28v-9L5 14l2-2 4 3V6h3v7h1V4h3v9h1V5h3v9h1V8h3v12c0 5-3 8-7 8z',
  feet: 'M8 4h9v13l10 4v6H8zM8 28h19v1H8z',
  clothes: 'M11 4c3 3 7 3 10 0l8 5-3 7-4-2v14H10V14l-4 2-3-7z',
  sport: 'M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26zm0 7 6 4-2 7h-8l-2-7z',
  jobs: 'M20 4a8 8 0 0 0-7 11L4 24l4 4 9-9a8 8 0 0 0 11-9l-5 4-4-4 4-5z',
  france: 'M14.500 3h3l1 9 3 8 5 9h-5c-2-7-9-7-11 0h-5l5-9 3-8z',
  seasons: 'M16 3l3 8 9-1-6 6 6 7-9-1-3 8-3-8-9 1 6-7-6-6 9 1z',
  weather: 'M9 25a6 6 0 0 1 0-12 8 8 0 0 1 15-1 6.500 6.500 0 0 1 0 13z',
  night: 'M21 4a12 12 0 1 0 7 17A10 10 0 0 1 21 4z',
  nature: 'M15 29V17C6 17 4 10 5 5c7 0 11 4 11 9 1-4 5-7 11-6 0 7-4 11-10 11v10z',
  humour: 'M16 3a13 13 0 1 0 0 26 13 13 0 0 0 0-26zM10 11h3v4h-3zm9 0h3v4h-3zM8 18h16c-2 8-14 8-16 0z',
  trails: 'M2 9h18v3H2zm6 6h22v3H8zM2 21h18v3H2z',
};
const shape = (family: string): string => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${SHAPES[family]}" /></svg>`;

/** What she wears after a touch on `id`: put on in place of what holds the same anchor, or taken off. */
export const dressed = (worn: string[], id: string): string[] => (worn.includes(id) ? worn.filter(x => x !== id) : [...worn.filter(x => ANCHORS.get(x) !== ANCHORS.get(id)), id]);

/** « Trouvé à Montélimar, le 3 mai, sous la pluie. » */
export function stampWords(texts: Texts, lang: Language, { t: found, place, weather }: Find): string {
  const values = { day: calendarDay(found, lang), sky: t(texts, `stamp.sky.${skyOf(weather.code)}`) };
  if (!place) return t(texts, 'stamp.nowhere', values);
  const { key, name } = at(place, lang);
  return t(texts, 'stamp.found', { ...values, where: t(texts, key) + name });
}

/** `open`: the trunk. `stamp`: what is shown when an object is found, one touch away from it. */
export function createTrunk(texts: Texts, lang: Language, net: Pick<Net, 'state' | 'player' | 'sister' | 'readPlayer' | 'finds' | 'wear'>): { readonly on: boolean; open(): void; stamp(find: Find): void } {
  const sheet = createSheet(texts, 'trunk'), card = createSheet(texts), name = (id: string) => t(texts, `item.${id}`);
  const open = () => sheet.load(Promise.all([net.finds(), net.readPlayer()]), (body, [finds, lost]) => {
    const add = adder(body);
    add('h2', t(texts, 'trunk.title'));
    const { player } = net; // null when another hive has opened meanwhile
    if (typeof finds === 'string' || lost || !player) { add('p', wrong(texts, lost ?? (typeof finds === 'string' ? finds : 'server'))); return; }
    const travelling = () => net.player?.bees.filter(bee => bee.phase !== 'arrived') ?? [], mine = (bee?: Brief) => bee?.sister === net.sister, called = ({ town, nth }: Brief) => nameOf(town, nth);
    const keepers = new Map(travelling().filter(({ nth }) => nth === 1).map(bee => [TOWNS.get(bee.town)?.item, bee])); // the first bee of a town keeps its object until she arrives, worn or not
    const shown = player.bees.find(mine), still = shown?.phase === 'arrived' ? wrong(texts, 'arrived') : null;
    add('p', player.items.length ? still ?? t(texts, 'trunk.hint') : t(texts, 'trunk.empty'));
    if (shown && !still) add('p', t(texts, 'trunk.for', { name: called(shown) })).className = 'for';
    const status = add('p'), list = adder(add('ul')), rows = new Map<string, { button: HTMLButtonElement; worn: HTMLElement }>(), found = new Map(finds.map(find => [find.item, find]));
    status.setAttribute('role', 'status');
    const tell = (words: string) => { status.textContent = words; if (words) status.scrollIntoView({ block: 'nearest' }); };
    /** The other bee who has it on her. */
    const wearer = (id: string) => travelling().find(bee => !mine(bee) && bee.outfit.includes(id));
    /** Whose it is, or who wears it, in words. */
    const said = (id: string): string => {
      const keeper = keepers.get(id), other = wearer(id);
      return keeper ? t(texts, mine(keeper) ? 'trunk.hers' : 'trunk.kept', { name: called(keeper) }) : other ? t(texts, 'trunk.worn', { name: called(other) }) : '';
    };
    const draw = () => { for (const [id, { button, worn }] of rows) { button.ariaPressed = String(!!net.state?.outfit.includes(id)); worn.textContent = said(id); } };
    const put = async (id: string) => {
      const taken = !!wearer(id), answer = net.wear(dressed(net.state?.outfit ?? [], id));
      draw(); // at once: the server says later whether it agrees
      const code = await answer;
      if (taken && !code) await net.readPlayer(); // the other one no longer has it
      tell(code ? wrong(texts, code) : '');
      draw();
    };
    /** What another bee wears is taken after a yes, and what is hers is not. */
    const touch = (id: string, row: HTMLElement) => {
      const keeper = keepers.get(id), other = wearer(id);
      if (still || keeper && !mine(keeper)) { tell(still ?? said(id)); return; }
      if (!other) { put(id); return; }
      if (row.className) return; // it is being asked
      const box = adder(row)('div'), ask = adder(box), close = () => { box.remove(); row.className = ''; rows.get(id)!.button.focus(); };
      row.className = 'asking';
      ask('p', t(texts, 'trunk.sure', { name: called(other) }));
      ask('button', t(texts, 'trunk.take')).onclick = () => { close(); put(id); };
      const no = ask('button', t(texts, 'trunk.leave'));
      no.onclick = close; no.focus();
    };
    const owned = [...new Set([...player.items, ...keepers.keys()])].flatMap(id => CATALOGUE.find(item => item.id === id) ?? []).reverse(), missing = CATALOGUE.filter(item => !owned.includes(item));
    for (const { id, family } of owned) { // the last one first, without those that a page older than the server does not know
      const row = list('li'), button = adder(row)('button'), write = adder(button), find = found.get(id);
      button.className = 'item'; button.innerHTML = shape(family);
      write('b', name(id));
      if (find) write('small', stampWords(texts, lang, find));
      button.onclick = () => touch(id, row);
      rows.set(id, { button, worn: write('small') });
    }
    draw();
    add('h3', t(texts, 'trunk.missing', { count: missing.length }));
    const shapes = add('p');
    shapes.className = 'missing';
    shapes.innerHTML = missing.map(item => shape(item.family)).join('');
  });
  return {
    /** She is being dressed. */
    get on() { return sheet.on; },
    open,
    stamp: find => card.read(body => {
      const add = adder(body), mark = add('div');
      mark.setAttribute('aria-hidden', 'true'); // the words below say the same, and a name longer than the arc
      mark.innerHTML = postmark('find-arc', find.place && find.place.length <= 13 ? find.place.toUpperCase() : '', find.t, lang);
      add('h2', name(find.item));
      add('p', stampWords(texts, lang, find)).className = 'stub';
      const go = add('button', t(texts, 'trunk.title'));
      go.className = 'go';
      go.onclick = () => { card.close(); open(); };
    }),
  };
}
