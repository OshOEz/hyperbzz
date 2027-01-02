// « Carte de France »: every bee on her way, over the whole screen, and what they have flown together. The map of her own journey is ui/map.ts.
import type { FlockMap, MapBee } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Coat } from '../../../commun/towns.ts';
import { cluster, spot, type Box, type Point, type Scene } from '../pages/atlas.ts';
import { drawer, make, SVG } from '../pages/draw.ts';
import { wrong } from './birth.ts';
import { createCountry, type readCountry } from './country.ts';
import type { Language } from './format.ts';
import { coatOf, nameOf, whereOf } from './portraits.ts';

export const EVERY = 45_000; // milliseconds between two reads, choix de l'agent: the server itself reads the bees twice a minute at most
const REACH = 26, TOUCH = 24, TOLD = 5; // pixels: marks closer than the first are one, and a finger this far from one still means it; bees named beside a mark

type Draw = ReturnType<typeof drawer>;
/** Seen from above, in the coat of her town: her wings open in the air, along her back at an inn. A ring: her player is there. */
function drawBee(draw: Draw, { phase, here }: Pick<MapBee, 'phase' | 'here'>, { fur, bands }: Pick<Coat, 'fur' | 'bands'> = { fur: '#ffd76a', bands: '#2b1d4a' }): void {
  if (here) draw('circle', '', { class: 'here', r: 13 });
  const wings = () => { for (const side of [-1, 1]) draw('ellipse', '', phase === 'flying' ? { class: 'wing', cx: 7 * side, cy: -2.5, rx: 6, ry: 3.4, transform: `rotate(${20 * side} ${7 * side} -2.5)` } : { class: 'wing', cx: 2.4 * side, cy: 3, rx: 2.2, ry: 6, transform: `rotate(${-14 * side} ${2.4 * side} 3)` }); };
  if (phase === 'flying') wings();
  draw('circle', '', { class: 'body', cy: -6.5, r: 3.2, fill: bands });
  draw('ellipse', '', { class: 'body', cy: 1.5, rx: 4.8, ry: 7, fill: fur });
  draw('path', '', { class: 'bands', d: 'M-4.4 0H4.4M-4.4 4H4.4', stroke: bands });
  if (phase === 'resting') wings();
}
function sign(parent: HTMLElement, bee: Pick<MapBee, 'phase' | 'here'>, coat?: Coat): void {
  const icon = parent.appendChild(document.createElementNS(SVG, 'svg'));
  icon.setAttribute('viewBox', '-15 -15 30 30'); icon.setAttribute('class', 'sign'); icon.setAttribute('aria-hidden', 'true');
  drawBee(drawer(icon), bee, coat);
}

type Mark = { bees: MapBee[]; at: Point; node: SVGElement };
/** `read`: the bees, or the code of what went wrong. `files`: what is under them, asked for at the first opening alone. */
export function createFlock(texts: Texts, lang: Language, read: () => Promise<FlockMap | string>, files: () => ReturnType<typeof readCountry>): { open(): void; close(): void } {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `country.${key}`, values), figure = (v: number) => v.toLocaleString(lang), label = say('label');
  const dialog = document.body.appendChild(document.createElement('dialog')), head = make(dialog, 'header'), body = make(dialog, 'div', '', 'ground'), foot = make(dialog, 'footer');
  dialog.className = 'flock'; dialog.ariaLabel = label;
  make(head, 'h2', label);
  const facts = make(head, 'dl'), news = make(head, 'p', '', 'said');
  news.setAttribute('role', 'status'); // never hidden: one that comes with its words is not read aloud
  const values = ['km', 'hours', 'flying', 'arrived'].map(key => { const row = make(facts, 'div'); make(row, 'dt', say(key)); return make(row, 'dd', '–'); });
  const key = make(foot, 'p'), shut = make(foot, 'button', t(texts, 'buttons.close'));
  sign(key, { phase: 'flying', here: true }); key.append(say('here'));
  shut.type = 'button'; shut.onclick = () => dialog.close();

  let country: ReturnType<typeof createCountry> | null = null, flock: FlockMap | null = null, layer: SVGElement | null = null, marks: Mark[] = [], drawn = 0, askedAt = -Infinity, asking = false, listed: Mark | null = null; // the one whose list is open
  const words = (bee: MapBee) => [`${nameOf(bee.town)}, ${whereOf(texts, lang, bee.town)}`, t(texts, `bees.${bee.phase}`), ...(bee.here ? [say('here')] : [])];
  /** Her player's name is typed by a player: `make` writes it as a text, and nothing else. */
  function row(parent: HTMLElement, bee: MapBee): void {
    const line = make(parent, 'div', '', 'bee');
    sign(line, bee, coatOf(bee.town));
    make(line, 'b', bee.mine ? `${bee.pseudo} (${say('mine')})` : bee.pseudo);
    const [who, ...state] = words(bee);
    make(line, 'span', who); make(line, 'small', state.join(' · '));
  }

  /** The marks follow the map; they are made again when the bees change, or when to come nearer parts them. */
  function draw({ view: { k }, at }: Scene): Box[] {
    if (!flock || !country) return [];
    if (k !== drawn) { drawn = k; gather(flock.bees, k); } else marks.forEach(country.put);
    return marks.map(({ at: ground, bees }): Box => { const [x, y] = at(ground), r = 14; return [x - r, y - r, x + r, y + (bees.some(({ mine }) => mine) ? 30 : r)]; });
  }
  function gather(bees: MapBee[], k: number): void {
    const held = marks.find(({ node }) => node === document.activeElement), places = bees.map(({ at }) => spot(at));
    country!.hide();
    layer!.replaceChildren();
    marks = cluster(places, k, REACH).map(group => {
      const own = group.map(i => bees[i]), node = layer!.appendChild(document.createElementNS(SVG, 'g')), mark: Mark = { bees: own, at: places[group[0]], node }, mine = own.some(bee => bee.mine), draw = drawer(node);
      node.setAttribute('class', `mark${mine ? ' mine' : ''}`);
      node.setAttribute('tabindex', '0'); node.setAttribute('role', 'button');
      node.setAttribute('aria-label', own.length > 1 ? say('group', { count: own.length, names: own.slice(0, TOLD).map(({ pseudo }) => pseudo).join(', ') }) : [own[0].pseudo, ...words(own[0])].join(', '));
      draw('circle', '', { class: 'hit', r: 15 });
      if (own.length === 1) drawBee(draw, own[0], coatOf(own[0].town));
      else { if (own.some(({ here }) => here)) draw('circle', '', { class: 'here', r: 15 }); draw('circle', '', { class: 'disc', r: 11.5 }); draw('text', String(own.length), { class: 'count', y: 4.5, 'text-anchor': 'middle' }); }
      if (mine) draw('text', say('mine'), { class: 'whose', y: 27, 'text-anchor': 'middle' });
      country!.pin({ node, at: mark.at, tip(box) { for (const bee of own.slice(0, TOLD)) row(box, bee); if (own.length > TOLD) make(box, 'span', say('more', { count: figure(own.length - TOLD) })); } });
      node.addEventListener('keydown', event => { if (!['Enter', ' '].includes((event as KeyboardEvent).key)) return; event.preventDefault(); list(mark); });
      return mark;
    });
    for (const { node, bees } of marks) if (bees.some(({ mine }) => mine)) layer!.append(node); // over its neighbours, with its word
    const focused = held && again(held);
    if (focused) country!.refocus(focused.node);
    if (listed) { listed = again(listed); if (listed) fill(listed); }
  }
  /** The mark that now has the first of these bees still there. Two players can have one name: the nearest. */
  function again({ bees, at: [x, y] }: Mark): Mark | null {
    const away = ({ at: [a, b] }: Mark) => Math.hypot(a - x, b - y);
    for (const { pseudo, town } of bees) {
      const [near] = marks.filter(mark => mark.bees.some(bee => bee.pseudo === pseudo && bee.town === town)).sort((a, b) => away(a) - away(b));
      if (near) return near;
    }
    return null;
  }
  const titleOf = ({ bees }: Mark) => bees.length > 1 ? say('bees', { count: figure(bees.length) }) : bees[0].pseudo;
  /** Its button, and the focus on it, stay. */
  function fill(mark: Mark): void {
    const { card } = country!.atlas, all = card.querySelector('ul')!;
    card.ariaLabel = card.querySelector('h2')!.textContent = titleOf(mark);
    all.replaceChildren();
    for (const bee of mark.bees) row(make(all, 'li'), bee);
  }
  /** All those of a mark: a finger has nothing else, and a group can be long. */
  function list(mark: Mark): void {
    const { atlas } = country!;
    listed = mark;
    country!.hide();
    atlas.open(titleOf(mark), closeList);
    make(atlas.card, 'ul');
    fill(mark);
    atlas.redraw(); // no name under the card
  }
  function closeList(): void {
    const back = listed;
    drop();
    if (back) country!.refocus(back.node); else shut.focus({ preventScroll: true });
  }
  function drop(): void { listed = null; country!.atlas.card.hidden = true; country!.atlas.redraw(); }
  function touched([x, y]: Point): void {
    const view = country!.atlas.view(), away = ({ at: [a, b] }: Mark) => Math.hypot(a * view.k + view.x - x, b * view.k + view.y - y), [near] = marks.filter(mark => away(mark) < TOUCH).sort((a, b) => away(a) - away(b));
    if (near) list(near); else if (!country!.atlas.card.hidden) closeList();
  }

  function tell(found: FlockMap | string): void {
    if (typeof found === 'string') { news.textContent = found === 'offline' ? t(texts, 'news.offline') : wrong(texts, found); return; } // those of before stay
    flock = found; drawn = 0;
    values.forEach((value, i) => { value.textContent = [say('kmValue', { km: figure(found.km) }), say('hoursValue', { hours: figure(found.hours) }), figure(found.flying), figure(found.arrived)][i]; });
    news.textContent = found.bees.length ? '' : say('nobody');
    const { card, redraw } = country!.atlas, open = !card.hidden, inside = card.contains(document.activeElement);
    redraw();
    if (open && !listed) { drop(); if (inside) shut.focus({ preventScroll: true }); } // all of them have gone
  }
  async function load(): Promise<void> {
    if (asking || !dialog.open || document.hidden) return;
    asking = true; askedAt = Date.now();
    if (!flock) news.textContent = t(texts, 'news.wait');
    try {
      if (!country) {
        country = createCountry(texts, label, await files(), { draw, tap: touched });
        layer = country.layer('bees');
        body.append(country.stage);
      }
      tell(await read());
    } catch (error) { console.error(error); tell('offline'); }
    asking = false;
  }
  setInterval(() => { void load(); }, EVERY);
  document.addEventListener('visibilitychange', () => { if (Date.now() - askedAt >= EVERY) void load(); });
  dialog.addEventListener('cancel', event => { if (country && !country.atlas.card.hidden) { event.preventDefault(); closeList(); } }); // Escape closes what is on top first

  dialog.addEventListener('close', () => { if (country) { country.hide(); drop(); } });

  return {
    open() { if (dialog.open) return; dialog.showModal(); void load(); },
    close: () => dialog.close(),
  };
}
