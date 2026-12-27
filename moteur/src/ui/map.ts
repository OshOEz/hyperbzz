// The map of her journey: a small one over the landscape, and behind it the one that guides, over the whole screen.
import type { LogLine } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { pointAt, type Line, type Place } from '../../../commun/line.ts';
import { liveS, type Reading } from '../live.ts';
import { around, frameOf, gridHeading, matrixOf, namesIn, nextTown, prepare, toPicture, type Mode } from './chart.ts';
import { MARKER, journeyWords, placeWords } from './deck.ts';
import type { Language } from './format.ts';

const PACE = 1000; // milliseconds between two looks at where she is: a pixel is 7 seconds of flight on the big map, and 50 on the small one
const BEE = 'M0-12L9 10L0 5L-9 10Z', NORTH = 'M0-17L7-2H-7Z';
const FADE = [[80_000, 0.3], [60_000, 0.4], [40_000, 1]] as const; // metres across, and how much shows: the relief is known 48 km around the line, and ends in squares
let nth = 0; // a mask is found by its name

/** What is said of the time to come: the name of her halt, as `Outlook` has it, and where she lands. Null when the map shows an instant drawn again. */
export type Ahead = { halt: string | null; landsS: number } | null;
/** `relief`: the contour lines, as fabrique/far.py writes them. `log`: the logbook, for where she has slept. */
type Sources = { relief(): Promise<number[][]>; log(): Promise<LogLine[] | string> };

export const svg = <K extends keyof SVGElementTagNameMap>(tag: K, parent: Element, attributes: Record<string, string | number>): SVGElementTagNameMap[K] => {
  const element = parent.appendChild(document.createElementNS('http://www.w3.org/2000/svg', tag));
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  return element;
};

/** Returns the button that holds the small map. `show`: at each picture where the landscape is seen, and at no other: nothing is drawn or read before. */
export function createMap(texts: Texts, lang: Language, line: Line, places: Place[], sources: Sources): { button: HTMLButtonElement; show(reading: Reading, ahead: Ahead, localNow: number): void; close(): void } {
  const chart = prepare(line, places), say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  const button = document.createElement('button'), dialog = document.body.appendChild(document.createElement('dialog'));
  const add = <K extends 'p' | 'div' | 'button'>(tag: K, className: string, parent: HTMLElement = dialog) => Object.assign(parent.appendChild(document.createElement(tag)), { className });
  let told: Parameters<ReturnType<typeof createMap>['show']> | null = null, due = 0, whole = false, contours: string | null = null, slept: { stage: number; s: number }[] = [];

  /** A picture of the map in `parent`. The contour lines are written once, the rest when it has moved. */
  const picture = (parent: HTMLElement, name: number) => {
    const root = svg('svg', parent, { class: 'chart', 'aria-hidden': 'true' }), id = `relief-${nth++}`, mask = svg('mask', root, { id, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: '100%', height: '100%' }), fades = FADE.map(([, shown]) => svg('path', mask, { class: 'fade', opacity: shown }));
    const land = svg('g', root, { mask: `url(#${id})` }), relief = svg('path', land, { class: 'relief' }), [behind, edge, way] = ['behind', 'edge', 'way'].map(name => svg('path', root, { class: name })), marks = svg('g', root, {});
    let drawn = '', lines = false;
    return (mode: Mode) => {
      const [reading, ahead, localNow] = told!, { width, height } = root.getBoundingClientRect(), s = liveS(reading, localNow, line), frame = frameOf(mode, line, chart, s, width, height), { scale, up } = frame;
      const tonight = ahead && reading.flight.phase === 'flying' && ahead.landsS < line.length ? [{ stage: reading.flight.stage, s: ahead.landsS }] : [], stages = mode === 'near' ? [] : [...slept.filter(night => night.s <= s), ...tonight]; // the logbook knows them all, an instant drawn again only the ones before it
      const now = [mode, width, height, Math.round(s / scale), !!contours, ...stages.map(({ s }) => Math.round(s / scale))].join();
      if (now === drawn) return;
      drawn = now;
      const matrix = matrixOf(frame), here = toPicture(matrix, pointAt(line, s)), path = (points: { x: number; y: number }[]) => `M${points.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}`;
      if (contours && !lines) { relief.setAttribute('d', contours); lines = true; }
      relief.setAttribute('transform', `matrix(${matrix}) scale(100)`); // it is in hectometres
      relief.setAttribute('stroke-width', String((mode === 'whole' ? 0.7 : 1) * scale / 100));
      const all = path(chart.points.map(p => toPicture(matrix, p)));
      fades.forEach((fade, i) => { fade.setAttribute('d', all); fade.setAttribute('stroke-width', String(FADE[i][0] / scale)); });
      behind.setAttribute('d', path([...chart.points.filter(p => p.s < s).map(p => toPicture(matrix, p)), here]));
      for (const part of [edge, way]) part.setAttribute('d', path([here, ...chart.points.filter(p => p.s > s).map(p => toPicture(matrix, p))]));

      marks.replaceChildren();
      const taken = [around(here, 13)];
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
      for (const { name: town, x, y, tx, ty, anchor } of namesIn(mode === 'whole' ? { ...chart, towns: chart.towns.filter(p => chart.landmarks.includes(p)) } : chart, frame, name, taken)) {
        svg('circle', marks, { cx: x, cy: y, r: 3, class: 'town' });
        svg('text', marks, { x: tx, y: ty, 'text-anchor': anchor, class: 'name' }).textContent = town;
      }
      svg('path', marks, { d: BEE, transform: `translate(${here.x} ${here.y}) rotate(${gridHeading(line, s) - up})${mode === 'near' ? ' scale(.8)' : ''}`, class: 'bee' });
    };
  };

  Object.assign(button, { id: 'minimap', type: 'button', ariaLabel: say('map.open') });
  dialog.className = 'map'; dialog.ariaLabel = say('map.label');
  const small = picture(button, 12), head = add('div', 'head'), above = add('p', 'over', head), commune = add('p', 'commune', head), next = add('p', 'next', head), big = picture(dialog, 16), foot = add('div', 'foot');
  const rest = add('div', 'rest', foot);
  rest.innerHTML = MARKER;
  const left = add('p', 'left', rest), halt = add('p', 'halt', rest), sun = add('p', 'sun', foot), row = add('div', 'row', foot), turn = add('button', 'turn', row), close = add('button', 'close', row);
  const [over, figure] = rest.querySelectorAll('.marker text');
  over.textContent = say('deck.marker'); close.textContent = say('buttons.close');

  const draw = () => {
    if (!told) return;
    if (!dialog.open) return small('near');
    const [reading, ahead, localNow] = told, s = liveS(reading, localNow, line), town = nextTown(chart, s), where = placeWords(texts, lang, places, s), words = journeyWords(texts, lang, line, reading, ahead?.halt ?? null, localNow);
    const write = (node: Element, text: string) => { if (node.textContent !== text) node.textContent = text; };
    const km = town && town.metres / 1000;
    write(above, where.over); write(commune, where.commune);
    write(next, km ? say('map.next', { name: town.name, km: Math.max(0.1, km).toLocaleString(lang, { maximumFractionDigits: km < 9.95 ? 1 : 0 }) }) : '');
    write(figure, words.left); write(left, say('deck.left', { km: words.left }));
    write(halt, ahead || reading.flight.phase === 'arrived' ? words.halt : ''); write(sun, ahead ? words.sun : '');
    write(turn, say(whole ? 'map.follow' : 'map.whole'));
    big(whole ? 'whole' : 'follow'); // last: the words have changed the room it has
  };
  turn.onclick = () => { whole = !whole; draw(); };
  close.onclick = () => dialog.close();
  dialog.onclose = () => { button.focus(); draw(); }; // a browser may give no focus to a button that was touched, so none back either
  button.onclick = () => {
    if (!told) return;
    whole = told[0].flight.phase === 'arrived'; // nothing is ahead any more: the whole journey (choix de l'agent)
    slept = [];
    dialog.showModal();
    draw();
    sources.log().then(log => { if (typeof log !== 'string') { slept = log.flatMap(({ kind, stage, sample }) => (kind === 'landed' && sample ? [{ stage, s: sample.s }] : [])); draw(); } });
  };
  addEventListener('resize', () => { due = 0; });

  let asked = false;
  return {
    button,
    close: () => dialog.close(),
    show(...what) {
      told = what;
      if (!asked) {
        asked = true;
        sources.relief().then(rows => { contours = rows.map(([, x, y, ...steps]) => `M${x} ${y}l${steps.join(' ')}`).join(''); due = 0; }, () => {}); // a map without its relief is still a map
      }
      if (performance.now() < due) return;
      due = performance.now() + PACE;
      draw();
    },
  };
}
