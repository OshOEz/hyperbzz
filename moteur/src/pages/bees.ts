// « Les abeilles »: the big map of the maintainer's panel, the counters that filter it, the card of a bee, and the list that says the same.
import type { AdminReport, BeeDetail, PanelBee } from '../../../commun/api.ts';
import { FILTERS, type Filter } from '../../../commun/bees.ts';
import { t } from '../../../commun/i18n.ts';
import type { Journey } from '../../../commun/journey.ts';
import { pointAt } from '../../../commun/line.ts';
import { communeOver } from '../../../commun/moments.ts';
import type { Network } from '../../../commun/network.ts';
import type { Town } from '../../../commun/towns.ts';
import type { Village3d } from '../../../commun/villages3d.ts';
import { wrong } from '../ui/birth.ts';
import { windSide } from '../ui/format.ts';
import { boxOf, cluster, createAtlas, flat, lettering, pathOf, spot, type Point, type Scene } from './atlas.ts';
import { drawer, make, SVG } from './draw.ts';
import type { Words } from './words.ts';

/** What the page draws and does not ask the server for, null or empty when it could not be read. `journeys`: by town, without their spots. `france`: its outline, closed rings of longitudes and latitudes. */
export type Ground = { journeys: Map<string, Journey>; towns: Town[]; network: Network | null; france: Point[][]; villages: Village3d[] };

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
export const matches = (pseudo: string, query: string): boolean => plain(pseudo).includes(plain(query));

/** An open town whose journey could not be read, or no journey at all. */
const isLacking = ({ journeys, towns }: Ground): boolean => !journeys.size || towns.some(({ id, open }) => open && !journeys.has(id));
/** Her first name and her town; only the id of the town when nobody knows it. */
const nameOf = ({ towns }: Ground, { town }: PanelBee): { bee: string; town: string } => { const known = towns.find(({ id }) => id === town); return { bee: known?.bee ?? '?', town: known?.name ?? town }; };
const whoIs = ({ say }: Words, ground: Ground, bee: PanelBee) => say('who', { ...nameOf(ground, bee), sister: bee.sister });

/** The village where she flies to or rests. An arrival is always at the end of the line. */
const boundOf = ({ say }: Words, { phase, halt }: PanelBee) => (phase === 'resting' ? (halt ? say('inn', { name: halt }) : say('camp')) : phase === 'flying' && halt ? say('bound', { name: halt }) : '');
/** The lines of a card: [what, value]. */
export function factsOf(words: Words, ground: Ground, bee: BeeDetail): [string, string][] {
  const { texts, say, ago, when, figure } = words, { now, s, weather, visitAt, trace, finds } = bee, { line, places = [] } = ground.journeys.get(bee.town) ?? {}, place = communeOver(places, s), km = Math.floor(s / 1000), item = (id: string) => texts[`item.${id}`] ?? id, nothing = say('nothing');
  const side = weather && line && windSide(weather, pointAt(line, s).heading), wind = side ? t(texts, `deck.wind.${side}`, side === 'none' ? {} : { speed: Math.round(weather.windSpeed) }) : say('airUnknown');
  return [
    [say('bee'), whoIs(words, ground, bee)],
    [say('hive'), say('hiveNo', { pseudo: bee.pseudo, hive: bee.hive })],
    [say('where'), place ? say('whereAt', { km, place }) : `km ${km}`],
    [say('speed'), say('speedAt', { speed: Math.round(bee.speed), wind })],
    [say('energy'), figure(bee.energy)],
    [say('stage'), bee.stage ? String(bee.stage) : say('stageNone')],
    [say('trace'), trace.length ? say('traceKm', { km: figure((s - trace[0].s) / 1000) }) : say('traceNone')],
    [say('visit'), visitAt === null ? say('unknown') : ago(now - visitAt)],
    [say(bee.flown ? 'firstFlight' : 'bornOn'), when(bee.seenAt)],
    [say('finds'), finds.map(find => (find.place ? say('find', { item: item(find.item), place: find.place }) : item(find.item))).join(', ') || nothing],
    [say('wears'), bee.outfit.map(item).join(', ') || nothing],
  ];
}

type Draw = ReturnType<typeof drawer>;
/** In the air she is a dart that points where she goes; at rest, a ring; arrived, a lavender lozenge. */
function drawBee(draw: Draw, phase: PanelBee['phase'], heading = 0): void {
  if (phase === 'flying') draw('path', '', { class: 'flying', d: 'M0-10L7.5 8L0 4.5L-7.5 8Z', transform: `rotate(${heading.toFixed(0)})` });
  else if (phase === 'arrived') draw('path', '', { class: 'arrived', d: 'M0-9L9 0L0 9L-9 0Z' });
  else draw('circle', '', { class: 'resting', r: 6.5 });
}
const RING = 13; // pixels: somebody is there
function sign(parent: HTMLElement, name: Filter | PanelBee['phase'], here = name === 'here'): void {
  const icon = parent.appendChild(document.createElementNS(SVG, 'svg')), draw = drawer(icon);
  icon.setAttribute('viewBox', '-15 -15 30 30'); icon.setAttribute('class', 'sign'); icon.setAttribute('aria-hidden', 'true');
  if (here) draw('circle', '', { class: 'here', r: RING });
  if (name === 'flying' || name === 'resting' || name === 'arrived') drawBee(draw, name);
}

const REACH = 30, TOUCH = 24; // pixels: marks closer than the first are one, and a finger this far from one still means it
const CITY = 20_000, TOWN = 5_000; // inhabitants
type Mark = { bees: PanelBee[]; at: Point };

/** `read`: the detail of a bee, or the code of what went wrong. */
export function createBees(words: Words, ground: Ground, read: (id: number) => Promise<BeeDetail | string>) {
  const { texts, say, ago, figure } = words, { journeys, network, france } = ground;
  const view = document.createElement('div'), strip = make(view, 'div', '', 'counters'), body = make(view, 'div', '', 'body');
  view.className = 'view';
  let report: AdminReport | null = null, filter: Filter = 'total', open: number | null = null, following = false, opener: HTMLElement | null = null, marks: Mark[] = [];
  let fill: ((detail: BeeDetail | string) => void) | null = null; // the card that is open
  const where = new Map<number, Point>(), rows = new Map<number, HTMLElement>();

  // The towns under the journeys, the largest first, then the others of France, to know where one is.
  const under = new Map<string, { name: string; at: Point; population: number }>(), communes = new Map([...journeys].map(([town, { places }]) => [town, places.filter(({ kind }) => kind === 'commune')]));
  for (const { line, name, at, population = 0 } of [...journeys].flatMap(([town, { line }]) => communes.get(town)!.map(place => ({ ...place, line }))).sort((a, b) => b.population! - a.population!)) if (!under.has(name!)) under.set(name!, { name: name!, at: flat(pointAt(line, at)), population: at === line.length ? Infinity : population }); // their end is the end of the game
  const towns = [...under.values()].sort((a, b) => b.population - a.population), cities = Object.entries(network?.towns ?? {}).filter(([name]) => !under.has(name)).map(([name, at]) => ({ name, at: spot(at) }));

  const atlas = createAtlas(texts, say('beesMap'), france, { draw, tap, moved() { follow(false); } }), { card } = atlas;
  body.append(atlas.stage);
  // Each journey down to where it meets one already drawn: from there on they are the same to the end.
  const drawn = new Set<string>(), ways = [...journeys.values()].map(({ line }) => { const way = line.points.map(flat), meets = way.findIndex(point => drawn.has(`${point}`)), own = meets < 0 ? way : way.slice(0, meets + 1); for (const point of own) drawn.add(`${point}`); return own; });
  for (const name of ['way under', 'way over']) atlas.ground('path', '', { class: name, d: ways.map(pathOf).join('') });
  const trace = atlas.ground('path', '', { class: 'trace' });
  if (ways.length) atlas.offer(say('line'), () => atlas.show(boxOf(ways.flat())));
  if (isLacking(ground)) make(atlas.stage, 'p', say('lineMissing'), 'missing');

  const side = make(body, 'section', '', 'side'), label = make(side, 'label', say('search')), field = label.appendChild(document.createElement('input')), shown = make(side, 'p', '', 'shown'), list = make(side, 'ul', '', 'rows'), capped = make(side, 'p', '', 'capped');
  field.type = 'search'; shown.setAttribute('role', 'status');
  field.addEventListener('input', update);

  const counters = (Object.keys(FILTERS) as Filter[]).map(key => {
    const button = make(strip, 'button', '', 'counter'), value = make(button, 'strong');
    button.type = 'button';
    if (['here', 'flying', 'resting', 'arrived'].includes(key)) sign(button, key);
    make(button, 'span', say(`filter.${key}`));
    button.onclick = () => { filter = filter === key ? 'total' : key; update(); };
    return { key, button, value };
  });
  strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', say('filters'));

  const chosen = () => (report ? report.bees.filter(bee => FILTERS[filter](bee, report!.now) && matches(bee.pseudo, field.value)) : []);
  let seen: PanelBee[] = [];
  /** The counters, the list and the map, from the last report. */
  function update(): void {
    if (!report) return;
    const { now, counts, bees } = report, focused = [...rows].find(([, row]) => row === document.activeElement)?.[0];
    seen = chosen();
    for (const { key, button, value } of counters) { value.textContent = figure(counts[key]); button.ariaPressed = String(key === filter); }
    shown.textContent = seen.length ? say('shown', { count: figure(seen.length), total: figure(counts.total) }) : say('nobody');
    capped.textContent = counts.total > bees.length ? say('capped', { count: figure(bees.length) }) : '';
    rows.clear();
    list.replaceChildren(...seen.map(bee => { const item = document.createElement('li'); rows.set(bee.id, rowOf(item, bee, now)); return item; }));
    if (focused !== undefined) rows.get(focused)?.focus({ preventScroll: true });
    atlas.redraw();
  }
  function rowOf(parent: HTMLElement, bee: PanelBee, now: number): HTMLElement {
    const row = make(parent, 'button', '', 'row');
    row.type = 'button';
    sign(row, bee.phase, FILTERS.here(bee, now));
    make(row, 'strong', bee.pseudo);
    make(row, 'time', ago(now - Math.max(bee.since, bee.visitAt ?? 0)));
    make(row, 'span', [whoIs(words, ground, bee), say('row', { status: say(`one.${bee.phase}`), km: Math.floor(bee.s / 1000) }), boundOf(words, bee), communeOver(communes.get(bee.town) ?? [], bee.s)].filter(Boolean).join(', '));
    if (bee.id === open) row.setAttribute('aria-current', 'true');
    row.onclick = () => choose(bee.id);
    return row;
  }

  function draw({ view: { k }, size, at, marks: over, covered }: Scene): void {
    if (!report) return;
    const outside = ([x, y]: Point) => x < -20 || y < -20 || x > size.width + 20 || y > size.height + 20, others = seen.filter(({ id }) => id !== open && where.has(id)), mine = report.bees.find(({ id }) => id === open);
    marks = cluster(others.map(({ id }) => where.get(id)!), k, REACH).map(group => ({ bees: group.map(i => others[i]), at: at(where.get(others[group[0]].id)!) })).filter(mark => !outside(mark.at));
    const names = lettering(size, [...covered, ...marks.map(({ at: [x, y], bees }): [number, number, number, number] => { const r = bees.length > 1 ? 16 : 11; return [x - r, y - r, x + r, y + r]; })]);
    for (const way of ways) names.along(way.filter((_, i) => i % 5 === 0).map(at));
    const dots = drawer(over('g', '', { class: 'dots' })), signs = drawer(over('g')), texts = drawer(over('g'));
    if (mine && where.has(mine.id)) { const point = at(where.get(mine.id)!); names.keep(point, 20); marks.push({ bees: [mine], at: point }); }
    /** A mark over a town hides its dot, not its name; over several, only the largest is named. */
    const town = (name: string, point: Point, r: number, px: number, kind: string) => {
      if (outside(point)) return;
      const covering = marks.find(({ at: [x, y] }) => Math.hypot(x - point[0], y - point[1]) < 20);
      if (covering && told.has(covering)) return;
      if (names.town(name, point, covering ? 18 : r, px, !!covering)) { kinds.push(kind); if (covering) told.add(covering); else dots('circle', '', { class: kind, cx: point[0], cy: point[1], r }); }
    };
    const kinds: string[] = [], told = new Set<Mark>(), alone = marks.filter(({ bees }) => bees.length === 1);
    for (const { name, at: point, population } of towns) if (population >= CITY) town(name, at(point), 4, 17, 'town');
    for (const { bees: [bee], at: point } of alone) if (names.town(`${bee.pseudo}, ${nameOf(ground, bee).bee}`, point, bee.id === open ? 21 : 12, 14, true)) kinds.push('pseudo');
    for (const { name, at: point } of cities) town(name, at(point), 2.5, 14, 'city');
    for (const { name, at: point, population } of towns) if (population < CITY && (population >= TOWN ? k > 2.5 : k > 6)) town(name, at(point), 3, 14, 'town');
    names.names.forEach(({ text, x, y, anchor, size: px }, i) => texts('text', text, { x, y, 'text-anchor': anchor, class: kinds[i], 'font-size': px }));
    for (const { bees, at: [x, y] } of marks) drawMark(signs, bees, x, y);
  }
  function drawMark(over: Draw, bees: PanelBee[], x: number, y: number): void {
    const now = report!.now, here = bees.some(bee => FILTERS.here(bee, now)), [bee] = bees, transform = `translate(${x.toFixed(1)} ${y.toFixed(1)})`;
    if (bees.length === 1) {
      const inside = drawer(over('g', '', { class: bee.id === open ? 'bee chosen' : 'bee', transform }));
      if (bee.id === open) inside('circle', '', { class: 'glow', r: 20 });
      if (here) inside('circle', '', { class: 'here', r: RING });
      drawBee(inside, bee.phase, pointAt(journeys.get(bee.town)!.line, bee.s).heading);
      return;
    }
    const inside = drawer(over('g', '', { class: 'group', transform })), r = 14;
    if (here) inside('circle', '', { class: 'here', r: r + 5 });
    inside('circle', '', { class: 'disc', r: r + 1.5 });
    let from = 0;
    for (const phase of ['flying', 'resting', 'arrived'] as const) { // a ring, in shares
      const share = bees.filter(one => one.phase === phase).length / bees.length * 100;
      if (share) inside('circle', '', { class: `share ${phase}`, r: r - 1.5, pathLength: 100, 'stroke-dasharray': `${share} ${100 - share}`, 'stroke-dashoffset': -from });
      from += share;
    }
    inside('circle', '', { class: 'heart', r: r - 4 });
    inside('text', String(bees.length), { y: 4, 'text-anchor': 'middle' });
  }

  function tap([x, y]: Point): void {
    const away = ({ at: [a, b] }: Mark) => Math.hypot(a - x, b - y), mark = marks.reduce<Mark | null>((near, one) => (away(one) < Math.min(TOUCH, near ? away(near) : TOUCH) ? one : near), null);
    if (!mark) { if (!card.hidden) close(); return; }
    if (mark.bees.length === 1) { choose(mark.bees[0].id); return; }
    const box = boxOf(mark.bees.map(({ id }) => where.get(id)!));
    if (Math.max(box[2] - box[0], box[3] - box[1]) * atlas.closest > REACH) atlas.show(box); else openGroup(mark.bees); // as near as can be, they would still be one
  }

  function openCard(title: string): void {
    if (card.hidden) opener = document.activeElement as HTMLElement | null;
    atlas.open(title, close);
  }
  function close(): void {
    const last = open;
    card.hidden = true; open = null; fill = null; following = false;
    trace.setAttribute('d', '');
    update();
    const row = last === null ? null : rows.get(last);
    (row ?? (opener && opener !== document.body && opener !== card ? opener : field)).focus({ preventScroll: true });
  }
  function openGroup(bees: PanelBee[]): void {
    open = null; fill = null; follow(false); trace.setAttribute('d', '');
    openCard(say('group', { count: bees.length }));
    const list = make(card, 'ul', '', 'rows');
    for (const bee of bees) rowOf(make(list, 'li'), bee, report!.now);
    atlas.centre(where.get(bees[0].id)!);
  }
  let follow: (on: boolean) => void = on => { following = on; };
  function choose(id: number): void {
    const bee = report?.bees.find(one => one.id === id);
    if (!bee) return;
    open = id; following = false; trace.setAttribute('d', '');
    openCard(`${bee.pseudo}, ${nameOf(ground, bee).bee}`);
    const head = make(card, 'div', '', 'head'), status = make(head, 'p', '', 'status'), button = make(head, 'button', say('follow'), 'follow'), error = make(card, 'p', '', 'error'), facts = make(card, 'dl');
    button.type = 'button';
    follow = on => { following = on; button.ariaPressed = String(on); };
    follow(false);
    button.onclick = () => { follow(!following); if (following) centre(); };
    let first = true;
    const tell = (one: PanelBee, now: number) => { status.textContent = [say(one.phase === 'resting' ? 'rests' : 'statusSince', { status: say(`one.${one.phase}`), time: words.lasted(now - one.since) }), boundOf(words, one)].filter(Boolean).join(', '); };
    tell(bee, report!.now);
    fill = detail => {
      error.textContent = typeof detail === 'string' ? wrong(texts, detail) : '';
      if (typeof detail !== 'string') {
        tell(detail, detail.now); words.facts(facts, factsOf(words, ground, detail));
        const line = journeys.get(detail.town)?.line, flown = line && detail.trace.length ? [flat(pointAt(line, detail.trace[0].s)), ...line.points.filter(({ s }) => s > detail.trace[0].s && s < detail.s).map(flat), flat(pointAt(line, detail.s))] : [];
        trace.setAttribute('d', pathOf(flown));
        if (first && flown.length > 1) atlas.show(boxOf(flown), CLOSE); else if (first) centre();
      } else if (first) centre();
      first = false;
    };
    update();
    void ask(id);
  }
  const centre = () => { const point = where.get(open!); if (point) atlas.centre(point); };
  async function ask(id: number): Promise<void> {
    const mine = fill, detail = await read(id);
    if (mine && mine === fill) mine(detail);
  }

  return {
    view,
    escape(): void { if (!card.hidden) close(); },
    show(news: AdminReport): void {
      const first = !report;
      report = news; where.clear();
      for (const { id, town, s } of news.bees) { const line = journeys.get(town)?.line; if (line) where.set(id, flat(pointAt(line, s))); }
      update();
      if (first && ways.length) atlas.start(boxOf(ways.flat()));
      if (open === null) return;
      if (following) centre();
      void ask(open);
    },
  };
}
const CLOSE = 12; // pixels for a kilometre: a short trace does not fill the map
