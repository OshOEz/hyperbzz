// The strip of portraits: one button for each bee of the player, what she waits for, and the seats still free (conception of the collection, section 5.6). Also her drawing and her card, for the other screens. The shapes are original drawings, made by code.
import type { Brief, Player } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { GUESTS } from '../../../commun/plateau.ts';
import type { Coat, Town } from '../../../commun/towns.ts';
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import type { Net } from '../net.ts';
import type { Guest } from '../scene/rucher.ts';
import { adder } from './birth.ts';
import { at, type Language } from './format.ts';

export const TOWNS = new Map((towns as Town[]).map(town => [town.id, town]));
/** Her first name, with her rank among the bees of her town from the second one on. A town newer than this page has none. */
export const nameOf = (town: string, nth = 1): string => [TOWNS.get(town)?.bee ?? '?', ...(nth > 1 ? [nth] : [])].join('\u00a0');
/** « à Marseille », « au Havre ». */
export function whereOf(texts: Texts, lang: Language, town: string): string {
  const { key, name } = at(TOWNS.get(town)?.name ?? '?', lang);
  return t(texts, key === 'stamp.atLe' ? 'town.atLe' : 'town.at', { name });
}

/** A bee seen from the front, with an initial in place of her face. */
export const medal = (name: string): string => `<svg class="medal" viewBox="0 0 44 44" aria-hidden="true"><path class="wing" d="M13 21C2 21 0 11 6 9s11 5 11 9M31 21c11 0 13-10 7-12s-11 5-11 9" /><path class="feeler" d="M18 11c0-5-2-7-5-8M26 11c0-5 2-7 5-8" /><circle class="face" cx="22" cy="25" r="15.500" /><path class="feeler" d="M9 33c8 5 18 5 26 0" /><text x="22" y="26">${[...name][0]}</text></svg>`;

/** The identity card of the bee of a town. `stamp`: a drawing over its corner. */
export function writeCard(texts: Texts, lang: Language, body: HTMLElement, town: string, name = nameOf(town), stamp = ''): void {
  const card = adder(body)('div'), add = adder(card);
  card.className = 'card'; card.innerHTML = medal(name) + stamp;
  add('small', t(texts, 'card.title')); add('b', name); add('i', whereOf(texts, lang, town));
}

/** Why she needs her player, null when she does not. */
export const waitsFor = ({ talk, canLeave }: Pick<Brief, 'talk' | 'canLeave'>): 'talk' | 'leave' | null => (talk ? 'talk' : canLeave ? 'leave' : null);
/** The first bee that needs her player, among those that are not on show. */
export const otherWaiting = ({ bees }: Player, shown: number | null): Brief | undefined => bees.find(bee => bee.sister !== shown && waitsFor(bee));
/** Those on their way, and the one on show. One who has arrived stays as long as she has something to tell. */
export const inStrip = ({ bees, scenes }: Player, shown: number | null): Brief[] =>
  bees.filter(({ sister, phase, talk }) => phase !== 'arrived' || sister === shown || talk || scenes.some(scene => scene.sister === sister));

/** The coat of the bees of a town, and none for a town newer than this page: she keeps the painted one. */
export const coatOf = (town: string): Coat | undefined => TOWNS.get(town)?.coat;
/** The bees at the little hive of Valensole: drawn among all those who have arrived, without the one on show. */
export const guestsOf = ({ bees }: Player, shown: number | null, random = Math.random): Guest[] =>
  bees.filter(({ sister, phase }) => phase === 'arrived' && sister !== shown).map(({ outfit, town }) => ({ outfit, coat: coatOf(town), at: random() })).sort((a, b) => a.at - b.at).slice(0, GUESTS).map(({ outfit, coat }) => ({ outfit, coat }));

/** `pass`: shows the bee of this rank. `openAlbum`: what a free seat does, the next bee is chosen there. `ground`: the button of the plateau, at the end of the row: once it is open there are two seats, and so a strip. */
export function createPortraits(texts: Texts, pass: (sister: number) => void, openAlbum: () => void, ground?: HTMLElement): { bar: HTMLElement; show(player: Player | null, shown: number | null): void } {
  const bar = document.createElement('div'), buttons = new Map<number, HTMLButtonElement>(), say = (key: string) => t(texts, `bees.${key}`);
  let drawn = '';
  bar.id = 'portraits'; bar.hidden = true;
  if (ground) bar.append(ground);
  bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', say('label'));
  function portrait({ sister, town, nth, ...bee }: Brief, shown: boolean): HTMLElement {
    const known = buttons.get(sister), button = known ?? document.createElement('button'), add = adder(button), name = nameOf(town, nth), why = waitsFor(bee), state = say(why ?? bee.phase);
    buttons.set(sister, button);
    button.innerHTML = medal(name);
    add('b', name); add('small', state);
    button.className = why ? 'waits' : '';
    button.ariaLabel = `${name}, ${state}`;
    button.setAttribute('aria-current', String(shown));
    button.onclick = () => pass(sister);
    return button;
  }
  function seat(): HTMLElement {
    const free = document.createElement('button');
    free.className = 'seat'; free.ariaLabel = say('seatAlbum'); adder(free)('small', say('seat'));
    free.onclick = openAlbum;
    return free;
  }
  return {
    bar,
    /** At each picture. A player with one bee and one seat has nowhere to go: no strip. */
    show(player, shown) {
      const bees = player ? inStrip(player, shown) : [], free = player ? Math.max(0, player.seats - player.bees.filter(bee => bee.phase !== 'arrived').length) : 0;
      const wanted = JSON.stringify([shown, free, bees.map(({ sister, town, phase, talk, canLeave }) => [sister, town, phase, talk, canLeave])]);
      if (wanted === drawn) return;
      drawn = wanted;
      const held = document.activeElement as HTMLElement | null, had = [...buttons.values(), ground].some(button => button && button === held);
      bar.hidden = bees.length + free < 2;
      bar.replaceChildren(...bees.map(bee => portrait(bee, bee.sister === shown)), ...Array.from({ length: free }, seat), ...(ground ? [ground] : []));
      if (had) held!.focus(); // moved in the page, it has lost it
    },
  };
}

const FADE = 200; // milliseconds, as in style.css
/**
 * To another bee: the picture fades out, she is asked for, and it comes back with her. `asked`: from then on the page waits for her first state,
 * over the last picture of the bee before. `drawn`: to call after each picture; `there`: the page has the journey of the new one. `hide`: she comes another way, sent
 * from the album or by another screen. `fail`: says what went wrong.
 */
export function createPass(net: Pick<Net, 'state' | 'sister' | 'offline' | 'hive' | 'watch'>, fail: (code: string) => void): { pass(sister: number): void; hide(): void; drawn(there?: boolean): void; readonly step: 'fading' | 'asked' | null } {
  let step: 'fading' | 'asked' | null = null;
  return {
    get step() { return step; },
    pass(sister) {
      if (step === 'fading' || sister === net.sister) return;
      if (net.offline && net.state) { fail('offline'); return; } // she would leave the screen, and nobody would come
      step = 'fading'; document.body.dataset.pass = '';
      setTimeout(() => { step = 'asked'; net.watch(sister); }, FADE);
    },
    hide() { if (!step) { step = 'asked'; document.body.dataset.pass = ''; } },
    drawn(there = true) {
      if (step !== 'asked') return;
      if ((net.state && there) || net.hive !== 'open') step = null;
      if (!step || net.offline) delete document.body.dataset.pass;
    },
  };
}
