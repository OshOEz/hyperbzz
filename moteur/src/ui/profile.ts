// The profile of the player, and what opens from it in the same sheet: the album, a card, the passport (conception of the collection, section 5.12). The key is on the passport only.
import type { Player } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { LEVELS } from '../../../commun/levels.ts';
import { HOUR } from '../../../commun/sun.ts';
import type { Town } from '../../../commun/towns.ts';
import type { Net } from '../net.ts';
import { writeAlbum } from './album.ts';
import { drawLevel, writeBadges } from './badges.ts';
import { adder, wrong } from './birth.ts';
import { createSheet } from './credits.ts';
import { duration, type Language } from './format.ts';
import { writeIdentity } from './identity.ts';
import { writePassport } from './passport.ts';
import { createPlace, type Outline } from './place.ts';

/** How far the next level is: a share of the bar, which stops when it is full, and the words. */
export function progressOf(texts: Texts, lang: Language, { level, km, nextAt }: Pick<Player, 'level' | 'km' | 'nextAt'>): { share: number; words: string } {
  if (nextAt === null) return { share: 1, words: t(texts, 'profile.last') };
  const name = t(texts, `level.${LEVELS[level]}`), left = nextAt - km, count = new Intl.NumberFormat(lang);
  return left <= 0 ? { share: 1, words: t(texts, 'profile.won', { name }) } : { share: km / nextAt, words: t(texts, 'profile.next', { name, left: count.format(Math.ceil(left)) }) };
}

/** Gives what opens the profile, or its album at once, or the card of a town. `openCredits`: from here too, where the row of the buttons has no room for them. `outline`: of France, as for a birth. */
export function createProfile(texts: Texts, lang: Language, net: Pick<Net, 'player' | 'readPlayer' | 'secret' | 'send' | 'firstTown'>, towns: Town[], openCredits: () => void, outline: () => Promise<Outline>): { open(): void; openAlbum(): void; openCard(town: string): void } {
  const sheet = createSheet(texts, 'profile'), say = (key: string, values?: Record<string, string | number>) => t(texts, `profile.${key}`, values), count = new Intl.NumberFormat(lang);
  /** Starts a page of the sheet: the way back, and its title, which a screen reader reads. */
  function begin(body: HTMLElement, title: string, back?: { to: string; act(): void }): ReturnType<typeof adder> {
    const add = adder(body);
    if (back) Object.assign(add('button', t(texts, back.to)), { className: 'back' }).onclick = back.act;
    const head = add('h2', title);
    head.tabIndex = -1; head.focus();
    body.scrollTop = 0;
    return add;
  }
  const button = (parent: HTMLElement, words: string, act: () => void) => { const made = adder(parent)('button', words); made.onclick = act; return made; };

  function home(body: HTMLElement): void {
    const { player } = net;
    if (!player) { begin(body, t(texts, 'buttons.profile'))('p', wrong(texts, 'offline')); return; }
    const { pseudo, level, km, nextAt, hours, villages, bees, items, canMove } = player, add = begin(body, pseudo), { share, words } = progressOf(texts, lang, player);
    const rank = add('div'), put = adder(rank);
    rank.className = 'rank'; rank.innerHTML = drawLevel(level, true, true);
    put('b', t(texts, `level.${LEVELS[level - 1]}`)); put('span', say('level', { level }));
    const bar = add('div');
    bar.className = 'bar'; bar.setAttribute('aria-hidden', 'true'); // the words below say it
    adder(bar)('i').style.width = `${share * 100}%`;
    if (nextAt !== null) add('p', say('km', { km: count.format(Math.floor(km)), next: count.format(nextAt) })).className = 'way';
    add('p', words);
    const acts = add('div');
    acts.className = 'acts';
    button(acts, say('album'), () => sheet.read(body => album(body))).className = 'go'; button(acts, t(texts, 'passport.title'), passport);
    if (canMove) button(body, say('move'), () => sheet.read(move)).className = 'plain';
    add('h3', say('totals'));
    const row = adder(add('dl'));
    for (const [key, value] of [['kilometres', count.format(Math.floor(km))], ['bees', bees.length], ['items', items.length], ['villages', count.format(villages)], ['hours', duration(hours * HOUR)]] as const) { row('dt', say(key)); row('dd', String(value)); }
    add('h3', say('badges'));
    writeBadges(texts, lang, body, player);
    button(body, t(texts, 'buttons.credits'), openCredits).className = 'plain';
  }
  const toHome = { to: 'profile.back', act: () => sheet.read(home) }, toAlbum = (town: Town) => ({ to: 'album.back', act: () => sheet.read(body => album(body, town)) });
  /** `from`: the town whose card was open. */
  function album(body: HTMLElement, from?: Town): void {
    const { player } = net;
    if (!player) { home(body); return; }
    begin(body, t(texts, 'album.title'), toHome);
    const cell = writeAlbum(texts, body, towns, player, town => sheet.read(body => identity(body, town))).get(from?.id ?? '');
    cell?.focus(); cell?.scrollIntoView({ block: 'center' });
  }
  function identity(body: HTMLElement, town: Town): void {
    const { player } = net;
    if (!player) { home(body); return; }
    begin(body, t(texts, 'identity.title'), toAlbum(town));
    writeIdentity(texts, lang, body, town, player, async id => { const code = await net.send(id); if (!code) sheet.close(); return code; }); // the game shows her
  }
  /** Another town for the first bee, until she leaves: the choice of the birth, again. */
  function move(body: HTMLElement): void {
    const add = begin(body, say('move'), toHome), place = createPlace(texts, towns, outline, () => { said.textContent = ''; });
    body.append(place.box);
    const go = add('button', say('moveHere')), said = add('p');
    go.className = 'go'; said.className = 'said'; said.setAttribute('role', 'status');
    go.onclick = async () => {
      if (go.ariaBusy === 'true') return;
      place.show();
      go.ariaBusy = 'true'; said.textContent = '';
      const code = place.town ? await net.firstTown(place.town) : 'no-town';
      go.ariaBusy = 'false';
      if (!code) { sheet.close(); return; } // the game shows her there
      said.textContent = wrong(texts, code);
      if (code === 'too-late') { place.box.remove(); go.remove(); }
    };
  }
  const passport = () => sheet.load(Promise.all([net.secret(), net.readPlayer()]), (body, [secret, code]) => { // together: another tab may have opened another hive
    const { player } = net, add = begin(body, t(texts, 'passport.title'), toHome);
    if (secret && player && !code) writePassport(texts, body, { ...player, secret }); else add('p', wrong(texts, 'offline'));
  });
  const opens = (page: (body: HTMLElement) => void) => () => { sheet.load(net.readPlayer(), body => page(body)); };
  return { open: opens(home), openAlbum: opens(album), openCard: id => { const town = towns.find(town => town.id === id); if (town) opens(body => identity(body, town))(); } };
}
