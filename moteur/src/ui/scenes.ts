// What the server has to tell the player, one at a time and in its order: she has arrived, a level is reached, the wheel turns (conception of the collection, sections 5.4, 5.5 and 5.8). Each one is seen once: it is told to the server as it closes.
import type { Player, Scene } from '../../../commun/api.ts';
import { LEVEL_KM } from '../../../commun/dosage.ts';
import type { Gift } from '../../../commun/gifts.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { LEVELS, seatsOf } from '../../../commun/levels.ts';
import type { Net } from '../net.ts';
import { postmark } from './arrival.ts';
import { adder } from './birth.ts';
import { createSheet } from './credits.ts';
import type { Language } from './format.ts';
import { DOUBLE } from './moment.ts';
import { TOWNS, nameOf, whereOf, writeCard } from './portraits.ts';

const SPIN = 2000, TURNS = 14; // milliseconds, as in style.css, and the names that go by before the gift
/** « Voyageuse ». */
export const levelName = (texts: Texts, level: number): string => t(texts, `level.${LEVELS[level - 1]}`);
/** What the wheel or a level gave, in words. */
export function giftWords(texts: Texts, lang: Language, gift: Gift | null): string {
  if (!gift) return t(texts, 'scene.nothing');
  return 'card' in gift ? t(texts, 'scene.card', { name: nameOf(gift.card), where: whereOf(texts, lang, gift.card) }) : t(texts, 'scene.item', { item: t(texts, `item.${gift.item}`) });
}
/** A cell of wax with the number of the level: a plain stamp, until the badges are drawn. */
const levelStamp = (level: number): string => `<svg class="level" viewBox="0 0 120 120" aria-hidden="true"><path d="M60 5l48 27.500v55L60 115 12 87.500v-55z" /><path d="M60 14l40 23v46l-40 23-40-23V37z" /><text x="60" y="63">${level}</text></svg>`;

export function createScenes(texts: Texts, lang: Language, net: Pick<Net, 'player' | 'saw'>, calm = matchMedia('(prefers-reduced-motion: reduce)').matches): { next(idle: boolean): void } {
  const sheet = createSheet(texts, 'scene', 'scene.next'), say = (key: string, values?: Record<string, string | number>) => t(texts, `scene.${key}`, values), count = new Intl.NumberFormat(lang);
  let playing = false, promised = '', settle: (() => void) | null = null; // `promised`: the landing whose gift someone will hand over. `settle`: ends the wheel that turns

  function arrived(body: HTMLElement, { bees }: Player, { sister, town, item, first, t: at }: Scene & { kind: 'arrived' }): void {
    const add = adder(body), name = nameOf(town, bees.find(bee => bee.sister === sister)?.nth);
    add('h2', say('arrived', { name }));
    writeCard(texts, lang, body, town, name, postmark('card-arc', say('stamp').toUpperCase(), at, lang));
    add('p', item ? say('item', { item: t(texts, `item.${item}`) }) : first ? '' : say('sister')).className = item ? 'stub' : '';
  }
  function level(body: HTMLElement, { bees }: Player, { sister, stage, level, gift }: Scene & { kind: 'level' }): void {
    const add = adder(body), landing = `${sister}/${stage}`, handed = bees.find(bee => bee.sister === sister)?.talk && promised !== landing; // of two levels at one landing, she tells the first
    if (handed) promised = landing;
    add('h2', say('level')).className = 'shout';
    add('div').innerHTML = levelStamp(level);
    add('h3', levelName(texts, level)); add('p', say('rank', { level }));
    const row = adder(add('dl')), next = LEVEL_KM[level];
    for (const [key, words] of [
      ['unlocked', say('seats', { count: seatsOf(level) })], ['after', next === undefined ? say('last') : say('nextAt', { name: levelName(texts, level + 1), km: count.format(next) })],
      ...(gift ? [['gift', handed ? say('handed') : giftWords(texts, lang, gift)]] : []),
    ]) { row('dt', say(key)); row('dd', words); }
  }
  /** `still`: the result alone. */
  function wheel(body: HTMLElement, { id, gift }: Scene & { kind: 'wheel' }, still: boolean): void {
    const add = adder(body), names = [...TOWNS.values()].filter(({ tier }) => tier === 'main').map(({ name }) => name), last = gift && 'card' in gift ? TOWNS.get(gift.card)?.name ?? '?' : gift ? t(texts, `item.${gift.item}`) : '…';
    add('h2', say('wheel'));
    const reel = add('div'), list = adder(adder(reel)('ul')), result = add('div');
    reel.className = 'reel'; reel.setAttribute('aria-hidden', 'true'); // its end is said below
    for (let i = 0; i < TURNS; i++) list('li', names[(id + i) % names.length]);
    list('li', last);
    result.className = 'result'; result.setAttribute('role', 'status');
    const end = () => {
      settle = null; reel.className = 'reel still';
      if (gift && 'card' in gift) writeCard(texts, lang, result, gift.card);
      adder(result)('p', giftWords(texts, lang, gift)).className = 'stub';
    };
    if (still) end();
    else { settle = end; setTimeout(() => { if (settle === end) end(); }, SPIN); }
  }

  function play(scene: Scene, still: boolean): void {
    const { player } = net;
    let since = performance.now();
    playing = true;
    sheet.read(body => {
      if (scene.kind === 'arrived') arrived(body, player!, scene); else if (scene.kind === 'level') level(body, player!, scene); else wheel(body, scene, still);
      body.onclick = () => { if (settle) { settle(); since = performance.now(); } else if (performance.now() - since > DOUBLE) sheet.close(); };
    }, () => {
      if (settle) { settle = null; play(scene, true); return; } // closed while it turned: what it gave is still to be read
      playing = false; net.saw(scene.id);
    });
  }
  return {
    /** At each picture. `idle`: nothing else holds the screen. */
    next(idle) { const scene = net.player?.scenes[0]; if (idle && !playing && scene) play(scene, calm); },
  };
}
