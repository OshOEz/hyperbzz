// The map of her journey: a small one over the landscape, and behind it the one that guides, over the whole screen. At rest that one is the choice of her next halt.
import type { LogLine, State, Stop } from '../../../commun/api.ts';
import { PER_KM } from '../../../commun/dosage.ts';
import { energyAt } from '../../../commun/flight.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { pointAt, type Line, type Place, type Village } from '../../../commun/line.ts';
import { liveS, serverTime, type Reading } from '../live.ts';
import { HIVE_WIDE, around, frameOf, gridHeading, matrixOf, namesIn, nextTown, prepare, toPicture, touched, waysBeside, type Frame, type Mode } from './chart.ts';
import { MARKER, journeyWords, placeWords } from './deck.ts';
import type { Language } from './format.ts';
import { createHalts, giftOf, isInReach, priceOf } from './halts.ts';
import { HIVE, HIVE_PATHS, createMeter, writeText } from './nectar.ts';

const PACE = 1000; // milliseconds between two looks at where she is: a pixel is 7 seconds of flight on the big map, and 50 on the small one
const BEE = 'M0-12L9 10L0 5L-9 10Z', NORTH = 'M0-17L7-2H-7Z';
const FADE = [[80_000, 0.3], [60_000, 0.4], [40_000, 1]] as const; // metres across, and how much shows: the relief is known 48 km around the line, and ends in squares
let nth = 0; // a mask is found by its name

/** What is said of the time to come: the name of her halt, as `Outlook` has it, and where she lands. Null when the map shows an instant drawn again. */
export type Ahead = { halt: string | null; landsS: number } | null;
/** What she can choose from, by the server's own list, and the gauge she has now. `halt`: null at an inn of fortune. */
export type Offer = { stops: Stop[]; energy: number; coffee: boolean; halt: Village | null };
/** Another bee of the player on her way, `s` metres along her own line. */
export type Other = { sister: number; name: string; line: Line; s: number };
/** Null unless she rests, and as long as the server has not told her halts: she has landed without it. */
export const offerOf = ({ now, flight, stops, coffee, halt }: State): Offer | null => (flight.phase === 'resting' && stops.length ? { stops, energy: energyAt(flight, now), coffee, halt } : null);
/** `relief`: the contour lines, as fabrique/far.py writes them. `log`: the logbook, for where she has slept. */
type Sources = { relief(): Promise<number[][]>; log(): Promise<LogLine[] | string> };

export const svg = <K extends keyof SVGElementTagNameMap>(tag: K, parent: Element, attributes: Record<string, string | number>): SVGElementTagNameMap[K] => {
  const element = parent.appendChild(document.createElementNS('http://www.w3.org/2000/svg', tag));
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  return element;
};

/**
 * Returns the button that holds the small map. `show`: at each picture where the landscape is seen or the big map is `on`, and at no other: nothing is drawn or read before.
 * `road`: read at each picture, another bee flies another one. `open`: the big one, at the next picture. `leave`: to the halt that was chosen. `pass`: to another bee, touched on the big one; for a keyboard there are the portraits. `tell`: what the page has to say, which the big map would hide.
 */
export function createMap(texts: Texts, lang: Language, road: { line: Line; places: Place[] }, sources: Sources, leave: (village: string) => void, pass: (sister: number) => void = () => {}): { button: HTMLButtonElement; readonly on: boolean; open(): void; show(reading: Reading, ahead: Ahead, localNow: number, offer: Offer | null, others?: Other[]): void; tell(text: string): void; close(): void } {
  let { line, places } = road, chart = prepare(line, places);
  const say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  const button = document.createElement('button'), dialog = document.body.appendChild(document.createElement('dialog'));
  const add = <K extends 'p' | 'div' | 'button'>(tag: K, className: string, parent: HTMLElement = dialog) => Object.assign(parent.appendChild(document.createElement(tag)), { className });
  let told: Parameters<ReturnType<typeof createMap>['show']> | null = null, due = 0, whole = false, wanted = false, said = '', frame: Frame | null = null, contours: string | null = null, slept: { stage: number; s: number }[] = [];

  /** A picture of the map in `parent`. The contour lines are written once, the rest when it has moved. */
  const picture = (parent: HTMLElement, name: number) => {
    let last: Frame | null = null;
    const root = svg('svg', parent, { class: 'chart', 'aria-hidden': 'true' }), id = `relief-${nth++}`, mask = svg('mask', root, { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: '100%', height: '100%' }), fades = FADE.map(([, shown]) => svg('path', mask, { class: 'fade', opacity: shown }));
    const land = svg('g', root, { mask: `url(#${id})` }), relief = svg('path', land, { class: 'relief' }), [beside, behind, edge, way] = ['beside', 'behind', 'edge', 'way'].map(name => svg('path', root, { class: name })), marks = svg('g', root, {});
    let drawn = '', lines = false;
    return (mode: Mode) => {
      const [reading, ahead, localNow, offer, others = []] = told!, { width, height } = root.getBoundingClientRect();
      if (!width) return last; // over the card the small map is not on the screen
      const s = liveS(reading, localNow, line), ways = waysBeside(line, others.map(({ line }) => line)), shown = { ...chart, points: [...chart.points, ...ways.flat()] }, frame = last = frameOf(mode, line, mode === 'whole' ? shown : chart, s, width, height), { scale, up } = frame;
      const tonight = ahead && reading.flight.phase === 'flying' && ahead.landsS < line.length ? [{ stage: reading.flight.stage, s: ahead.landsS }] : [], stages = mode === 'near' ? [] : [...slept.filter(night => night.s <= s), ...tonight]; // the logbook knows them all, an instant drawn again only the ones before it
      const choice = mode === 'near' ? [] : offer?.stops.map(stop => ({ stop, look: `stop${isInReach(stop, serverTime(reading, localNow)) ? '' : ' far'}${stop.id === halts.picked ? ' picked' : ''}` })) ?? [];
      const now = [line.id, mode, width, height, Math.round(s / scale), !!contours, ...stages.map(({ s }) => Math.round(s / scale)), ...choice.map(({ stop, look }) => stop.id + look), ...others.map(({ sister, s }) => `${sister} ${Math.round(s / scale)}`)].join();
      if (now === drawn) return last;
      drawn = now;
      const matrix = matrixOf(frame), here = toPicture(matrix, pointAt(line, s)), path = (points: { x: number; y: number }[]) => `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;
      if (contours && !lines) { relief.setAttribute('d', contours); lines = true; }
      relief.setAttribute('transform', `matrix(${matrix}) scale(100)`); // it is in hectometres
      relief.setAttribute('stroke-width', String((mode === 'whole' ? 0.7 : 1) * scale / 100));
      const aside = ways.map(way => path(way.map(p => toPicture(matrix, p)))).join(''), all = path(chart.points.map(p => toPicture(matrix, p))) + aside;
      beside.setAttribute('d', aside);
      fades.forEach((fade, i) => { fade.setAttribute('d', all); fade.setAttribute('stroke-width', String(FADE[i][0] / scale)); });
      behind.setAttribute('d', path([...chart.points.filter(p => p.s < s).map(p => toPicture(matrix, p)), here]));
      for (const part of [edge, way]) part.setAttribute('d', path([here, ...chart.points.filter(p => p.s > s).map(p => toPicture(matrix, p))]));

      marks.replaceChildren();
      const taken = [around(here, 13)];
      for (const other of others) {
        const at = toPicture(matrix, pointAt(other.line, other.s)), small = mode === 'near';
        svg('path', marks, { d: BEE, transform: `translate(${at.x} ${at.y}) rotate(${gridHeading(other.line, other.s) - up}) scale(${small ? 0.6 : 0.8})`, class: 'bee other' });
        if (!small) svg('text', marks, { x: at.x, y: at.y + 20, class: 'whose' }).textContent = other.name;
        taken.push(around(at, 10), ...(small ? [] : [{ left: at.x - other.name.length * 4, right: at.x + other.name.length * 4, top: at.y + 11, bottom: at.y + 29 }]));
      }
      for (const night of stages) {
        const { stage, s: at } = night;
        const { x, y } = toPicture(matrix, pointAt(line, at)), side = (gridHeading(line, at) - up + 90) * Math.PI / 180, mark = { x: x + 17 * Math.sin(side), y: y - 17 * Math.cos(side) }; // on the right of the way
        svg('path', marks, { d: path([{ x, y }, mark]), class: 'pin' });
        svg('circle', marks, { cx: mark.x, cy: mark.y, r: 10, class: tonight.includes(night) ? 'tonight' : 'slept' });
        svg('text', marks, { x: mark.x, y: mark.y, class: 'stage' }).textContent = String(stage);
        taken.push(around(mark, 11));
      }
      if (mode === 'follow') { // where the north is, since it is not at the top
        const compass = { x: width - 30, y: 34 };
        svg('circle', marks, { cx: compass.x, cy: compass.y, r: 20, class: 'slept' });
        svg('path', marks, { d: NORTH, transform: `translate(${compass.x} ${compass.y}) rotate(${-up})`, class: 'north' });
        svg('text', marks, { x: compass.x + 9 * Math.sin(up * Math.PI / 180), y: compass.y + 9 * Math.cos(up * Math.PI / 180), class: 'stage' }).textContent = say('deck.north');
        taken.push(around(compass, 21));
      }
      for (const { stop, look } of choice) {
        const at = toPicture(matrix, pointAt(line, stop.s)), r = look.includes('picked') ? 10 : look.includes('far') ? 5 : 7; // lit, grey and picked differ by their size and their line too
        svg('circle', marks, { cx: at.x, cy: at.y, r, class: look });
        taken.push(around(at, r + 1));
      }
      const bound = tonight.length && ahead?.halt && mode !== 'near' ? [{ ...pointAt(line, ahead.landsS), name: ahead.halt, s: ahead.landsS, at: ahead.landsS, population: 0, hive: true as const }] : []; // before the towns: it takes the place of the one it stands over
      const names = choice.length ? { ...chart, towns: choice.toSorted((a, b) => Number(b.stop.id === halts.picked) - Number(a.stop.id === halts.picked)).map(({ stop: { name, s } }) => ({ ...pointAt(line, s), name, at: s, population: 0, hive: true as const })) } : null;
      for (const { name: town, x, y, tx, ty, anchor, hive } of namesIn(names ? { ...names, points: shown.points } : { ...shown, towns: [...bound, ...(mode === 'whole' ? chart.towns.filter(p => chart.landmarks.includes(p)) : chart.towns)] }, frame, name, taken)) {
        if (!names) svg('circle', marks, { cx: x, cy: y, r: 3, class: 'town' });
        const label = svg('text', marks, { x: tx, y: ty, 'text-anchor': anchor, class: 'name' });
        label.textContent = town;
        if (!hive) continue;
        const wide = (label.getComputedTextLength?.() ?? town.length * name * 0.5) + HIVE_WIDE, left = tx - { start: 0, middle: wide / 2, end: wide }[anchor]; // the hive, then the name, as one block where the name had its place
        label.setAttribute('x', String(left + HIVE_WIDE)); label.setAttribute('text-anchor', 'start');
        svg('g', marks, { class: 'hive', transform: `translate(${left} ${ty - 10}) scale(.8)` }).innerHTML = HIVE_PATHS;
      }
      svg('path', marks, { d: BEE, transform: `translate(${here.x} ${here.y}) rotate(${gridHeading(line, s) - up})${mode === 'near' ? ' scale(.8)' : ''}`, class: 'bee' });
      return last;
    };
  };

  Object.assign(button, { id: 'minimap', type: 'button', ariaLabel: say('map.open') });
  dialog.className = 'map'; dialog.ariaLabel = say('map.label');
  const halts = createHalts(texts, () => draw(), leave), small = picture(button, 12), head = add('div', 'head'), above = add('p', 'over', head), commune = add('p', 'commune', head), next = add('p', 'next', head), meter = createMeter(say('nectar.name')), news = add('p', 'said', head), big = picture(dialog, 16), foot = add('div', 'foot');
  news.before(meter.box);
  const rest = add('div', 'rest', foot);
  rest.innerHTML = MARKER;
  const left = add('p', 'left', rest), halt = add('p', 'halt', rest), sun = add('p', 'sun', foot), choice = foot.appendChild(halts.box), row = add('div', 'row', foot), turn = add('button', 'turn', row), close = add('button', 'close', row);
  const [over, figure] = rest.querySelectorAll('.marker text');
  news.setAttribute('role', 'status'); choice.hidden = true;
  over.textContent = say('deck.marker'); close.textContent = say('buttons.close');

  /** All that the big map says around its picture. */
  const words = () => {
    const [reading, ahead, localNow, offer] = told!, s = liveS(reading, localNow, line), town = nextTown(chart, s), where = placeWords(texts, lang, places, s), journey = journeyWords(texts, lang, line, reading, ahead?.halt ?? null, localNow);
    const gift = offer ? giftOf(offer.energy, offer.coffee) : 0, reach = (points: number) => Math.floor(points / PER_KM);
    const write = (node: Element, text: string) => writeText(node, text, say('nectar.said'));
    const picked = offer?.stops.find(stop => stop.id === halts.picked && isInReach(stop, serverTime(reading, localNow))), held = offer ? Math.floor(offer.energy + (picked ? gift : 0)) : 0, cost = picked ? priceOf(picked.cost) : 0; // what she leaves with has the coffee
    const km = town && town.metres / 1000;
    dialog.className = offer ? 'map choice' : 'map'; rest.hidden = sun.hidden = !!offer; choice.hidden = !offer;
    halts.show(offer?.stops ?? [], serverTime(reading, localNow), (offer?.energy ?? 0) + gift);
    write(above, offer ? say(offer.halt ? 'map.inn' : 'map.camp') : where.over); write(commune, offer?.halt ? HIVE + offer.halt.name : where.commune);
    meter.box.hidden = !offer; if (offer) meter.show(held, cost);
    write(next, picked ? say('map.cost', { cost, left: Math.max(0, held - cost) }) + (gift ? say('map.withCoffee') : '') : offer ? say('map.energy', { energy: Math.floor(offer.energy), km: reach(offer.energy) }) + (gift ? say('map.coffee', { km: reach(gift) }) : '') : km ? say('map.next', { name: town.name, km: Math.max(0.1, km).toLocaleString(lang, { maximumFractionDigits: km < 9.95 ? 1 : 0 }) }) : '');
    write(figure, journey.left); write(left, say('deck.left', { km: journey.left }));
    write(halt, ahead || reading.flight.phase === 'arrived' ? journey.halt : ''); write(sun, ahead ? journey.sun : '');
    write(turn, say(!whole ? (told![4]?.length ? 'map.all' : 'map.whole') : offer ? 'map.ahead' : 'map.follow'));
    write(news, offer ? said : ''); // it is never hidden: a status that comes with its words is not read aloud
  };
  const draw = () => {
    if (!told) return;
    if (!dialog.open) { small('near'); return; }
    words();
    frame = big(whole ? 'whole' : told[3] ? 'reach' : 'follow'); // last: the words have changed the room it has
  };
  turn.onclick = () => { whole = !whole; draw(); };
  close.onclick = () => dialog.close();
  const land = dialog.querySelector<SVGSVGElement>('svg.chart')!; // not the comb of the gauge, which comes first
  land.onclick = event => { // the halts of the list under a finger, and the other bees; the list is what a keyboard has
    if (!told || !frame) return;
    const { left, top } = land.getBoundingClientRect(), [, , , offer, others = []] = told;
    const spots = [...offer?.stops.map(({ id, s }) => ({ ...pointAt(line, s), act: () => halts.pick(id) })) ?? [], ...others.map(({ sister, line, s }) => ({ ...pointAt(line, s), act: () => { dialog.close(); pass(sister); } }))];
    touched(spots, frame, { x: event.clientX - left, y: event.clientY - top })?.act();
  };
  dialog.onclose = () => { button.focus(); draw(); }; // a browser may give no focus to a button that was touched, so none back either
  const open = () => {
    if (!told || dialog.open) return;
    wanted = false;
    whole = told[0].flight.phase === 'arrived'; // nothing is ahead any more: the whole journey (choix de l'agent)
    slept = [];
    dialog.showModal();
    halts.pick(null); // and it draws
    if (told[3]) halts.box.querySelector('button')!.focus(); // or a browser takes the list that scrolls
    sources.log().then(log => { if (typeof log !== 'string') { slept = log.flatMap(({ kind, stage, sample }) => (kind === 'landed' && sample ? [{ stage, s: sample.s }] : [])); draw(); } });
  };
  button.onclick = open;
  addEventListener('resize', () => { due = 0; });

  let asked = false;
  return {
    button,
    get on() { return wanted || dialog.open; },
    open() { wanted = true; }, // what was shown last can be old
    tell(text) { if (text !== said) { said = text; if (dialog.open) draw(); } },
    close() { wanted = false; dialog.close(); },
    show(...what) {
      told = what;
      if (line !== road.line) { ({ line, places } = road); chart = prepare(line, places); }
      if (!asked) {
        asked = true;
        sources.relief().then(rows => { contours = rows.map(([, x, y, ...steps]) => `M${x} ${y}l${steps.join(' ')}`).join(''); due = 0; }, () => {}); // a map without its relief is still a map
      }
      if (wanted) open();
      if (performance.now() < due) return;
      due = performance.now() + PACE;
      draw();
    },
  };
}
