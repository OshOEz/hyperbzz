// « Les villages »: the villages of bees to make in 3D, on the map of France, how far each one is, and the list that says the same.
import { PROGRESS, progressOf, stepOf, STEPS, type Progress, type Village3d } from '../../../commun/villages3d.ts';
import { boxOf, createAtlas, lettering, spot, type Point, type Scene } from './atlas.ts';
import type { Ground } from './bees.ts';
import { drawer, make, SVG } from './draw.ts';
import type { Words } from './words.ts';

/** The shape says the state as well as the ink: a tick, a half disc, a square with its « ! », a small ring. */
function drawState(draw: ReturnType<typeof drawer>, state: Progress): void {
  if (state === 'blocked') draw('path', '', { class: 'hamlet blocked', d: 'M-7-7H7V7H-7Z' }); else draw('circle', '', { class: `hamlet ${state}`, r: state === 'todo' ? 5 : 8 });
  if (state === 'underway') draw('path', '', { class: 'half', d: 'M0-8A8 8 0 0 1 0 8Z' });
  if (state === 'finished') draw('path', '', { class: 'inside', d: 'M-4 0L-1 3.5L4-3' });
  if (state === 'blocked') draw('path', '', { class: 'inside', d: 'M0-4.5V1M0 3.5V4.5' });
}
function sign(parent: HTMLElement, state: Progress): void {
  const icon = parent.appendChild(document.createElementNS(SVG, 'svg'));
  icon.setAttribute('viewBox', '-10 -10 20 20'); icon.setAttribute('class', 'sign'); icon.setAttribute('aria-hidden', 'true');
  drawState(drawer(icon), state);
}

const PICTURED = 7; // steps: from there on, the game can show it
const DOT = 8, TOUCH = 24, CLOSE = 3; // pixels: a mark, how far from one a finger still means it, and a kilometre at the nearest when a village is shown

export function createVillages(words: Words, { villages, france }: Ground) {
  const { texts, say } = words, view = document.createElement('div'), figures = make(view, 'div', '', 'figures'), body = make(view, 'div', '', 'body'), label = (state: Progress) => say(`state.${state}`);
  view.className = 'view';
  let chosen: Village3d | null = null, opener: HTMLElement | null = null;

  const states = PROGRESS.map(state => ({ state, count: villages.filter(one => progressOf(one) === state).length })), told = states.filter(({ count }) => count).map(({ state, count }) => say('stateCount', { state: label(state), count })).join(', ');
  const key = make(make(figures, 'section', villages.length ? '' : say('villagesMissing'), 'states'), 'ul', '', 'key');
  if (villages.length) for (const { state, count } of states) { const row = make(key, 'li'); sign(row, state); make(row, 'strong', String(count)); make(row, 'span', label(state)); }

  const marks = villages.flatMap(village => village.places.map(({ name, at }) => ({ village, name, at: spot(at) })));
  /** What is under way over what is to do, and the chosen one over all. */
  const rank = (village: Village3d) => (village === chosen ? 2 : progressOf(village) === 'todo' ? 0 : 1);
  const atlas = createAtlas(texts, villages.length ? say('villagesMap', { states: told }) : say('villagesMissing'), france, { draw, tap }), { card } = atlas;
  body.append(atlas.stage);
  const list = make(make(body, 'section', '', 'side'), 'ul', '', 'rows');
  const items = new Map(villages.map(village => {
    const item = make(list, 'li', '', 'road'), button = make(item, 'button', '', 'route'), state = progressOf(village);
    button.type = 'button';
    sign(button, state); make(button, 'strong', village.name); make(button, 'span', say('villageRow', { region: village.region, state: label(state) }));
    button.onclick = () => choose(village);
    writeSteps(item, village);
    return [village, { item, button }];
  }));

  function writeSteps(parent: HTMLElement, village: Village3d): void {
    const fold = make(parent, 'details', '', 'steps');
    make(fold, 'summary', say('steps', { done: village.done, count: STEPS }));
    const all = make(fold, 'ol');
    for (let step = 0; step < STEPS; step++) { const row = make(all, 'li', '', 'leg'), state = stepOf(village, step); sign(row, state); make(row, 'span', say('stepState', { step: say(`step.${step + 1}`), state: label(state) })); }
  }

  function draw({ size, at, marks: add, covered, zoom }: Scene): void {
    const seen = marks.map(mark => ({ ...mark, at: at(mark.at), rank: rank(mark.village) })).sort((a, b) => a.rank - b.rank), letters = lettering(size, covered);
    for (const { village, at: [x, y], rank } of seen) {
      const group = drawer(add('g', '', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }));
      if (rank === 2) group('circle', '', { class: 'glow', r: DOT + 4 });
      drawState(group, progressOf(village));
      letters.keep([x, y], [5, DOT, DOT + 4][rank]);
    }
    const large = size.width > 700 || zoom > 1.5;
    for (const { name, at, rank } of seen.toReversed()) if (rank || large) letters.town(name, at, [5, DOT, DOT + 6][rank], rank ? 16 : 14, true);
    for (const { text, x, y, anchor, size: px } of letters.names) add('text', text, { x, y, 'text-anchor': anchor, 'font-size': px });
  }
  function tap([x, y]: Point): void {
    const { k, x: dx, y: dy } = atlas.view(), near = marks.map(({ village, at: [a, b] }) => ({ village, far: Math.hypot(a * k + dx - x, b * k + dy - y) })).filter(({ far }) => far < TOUCH).sort((a, b) => a.far - b.far)[0];
    if (near) choose(near.village); else if (!card.hidden) close();
  }

  function mark(village: Village3d | null): void {
    if (chosen) items.get(chosen)!.button.setAttribute('aria-current', 'false');
    chosen = village;
    if (village) items.get(village)!.button.setAttribute('aria-current', 'true');
  }
  function choose(village: Village3d): void {
    if (card.hidden) opener = document.activeElement as HTMLElement | null;
    mark(village); atlas.open(village.name, close);
    make(card, 'p', say('villageRow', { region: village.region, state: label(progressOf(village)) }), 'status');
    words.facts(make(card, 'dl'), village.places.map(({ name, fixed = 'none' }) => [name, say(`fixed.${fixed}`)]));
    if (village.done >= PICTURED) for (const time of ['day', 'night'] as const) {
      const figure = make(card, 'figure'), picture = make(figure, 'img');
      picture.onerror = () => figure.remove(); // not taken yet
      picture.alt = say(`picture.${time}`, { name: village.name }); picture.src = `./villages/${village.id}-${time === 'day' ? 'jour' : 'nuit'}.webp`;
    }
    writeSteps(card, village);
    list.scrollTop = items.get(village)!.item.offsetTop;
    atlas.show(boxOf(village.places.map(({ at }) => spot(at))), CLOSE);
  }
  function close(): void {
    const last = chosen;
    card.hidden = true; mark(null); atlas.redraw();
    (opener && opener !== document.body ? opener : items.get(last!)!.button).focus({ preventScroll: true });
  }

  return { view, show() {}, escape(): void { if (!card.hidden) close(); } };
}
