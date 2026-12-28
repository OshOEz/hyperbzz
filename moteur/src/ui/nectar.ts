// Her nectar, as the player reads it: the comb that holds it, the sign that counts it, and the hive that says that a name is the one of a village.
import { GAUGE } from '../../../commun/dosage.ts';

/** In a text of traductions/: ¤ stands for the sign of the nectar, ⌂ for the hive. */
export const HIVE = '⌂';
const CELLS = 10, R = 16, r = 14.2, HALF = Math.sqrt(3) / 2;

const drawing = (kind: string, box: string, inside: string) => `<svg class="${kind}" viewBox="${box}" aria-hidden="true">${inside}</svg>`;
/** On a grid of 14 by 16 pixels: never smaller. */
const SIGN = drawing('sign', '0 0 14 16', '<path class="drop" d="M7 .8C8.300 3.200 13.300 6 13.300 9.500A6.300 5.800 0 0 1 .7 9.500C.7 6 5.700 3.200 7 .8Z" /><path class="full" d="M5 6.500H7.200L10.500 13H8.300Z" /><path class="thin" d="M5.500 6.500V11.200C5.500 13 3.900 13.500 3 11.900M10 13V6.500" />');
/** The whole drawing, from 23 pixels up. */
export const BIG_SIGN = drawing('sign big', '0 0 24 24', '<path class="drop" d="M12 .9C14.300 5 21.600 9.600 21.600 14.700A9.600 8.700 0 0 1 2.400 14.700C2.400 9.600 9.700 5 12 .9Z" /><path class="full" transform="translate(2 3.100) scale(0.820)" d="M8.22 13.39L7.41 16.88L7.15 17.00L6.76 17.02L6.42 16.86L6.12 16.51L5.97 16.16L5.89 15.70L5.91 15.12L5.89 14.96L5.81 14.82L5.68 14.72L5.52 14.68L5.36 14.70L5.22 14.77L3.94 17.11L3.89 17.28L3.88 17.99L3.99 18.62L4.22 19.16L4.56 19.59L4.93 19.87L5.22 20.00L5.66 20.08L5.92 20.07L6.49 19.90L6.92 19.62L7.18 19.38L7.57 18.86L9.05 16.02L9.36 15.02L9.74 13.44L11.21 16.72L12.94 20.29L13.10 20.47L13.26 20.52L13.43 20.51L13.58 20.43L13.68 20.30L14.90 17.97L15.57 14.33L16.25 11.64L16.67 11.42L16.97 11.36L17.26 11.39L17.61 11.56L17.87 11.88L17.97 12.19L18.00 12.59L17.90 13.28L17.97 13.44L18.09 13.56L18.25 13.62L18.42 13.61L18.57 13.53L18.68 13.40L19.90 11.09L20.01 10.46L20.01 10.10L19.91 9.58L19.68 9.09L19.47 8.84L19.12 8.56L18.83 8.43L18.34 8.32L17.82 8.35L17.36 8.50L16.87 8.79L16.61 9.03L16.23 9.49L16.06 9.79L14.73 12.33L14.29 13.55L13.77 15.49L12.11 11.87L10.87 8.93L10.66 8.72L10.51 8.68L10.22 8.78L8.94 11.11L8.81 11.46Z" />');
export const HIVE_PATHS = '<path d="M9.500 7.500C7 7.500 7.300 2 10.500 2H13.500C16.700 2 17 7.500 14.500 7.500Z" /><path d="M7.500 13.200C4.300 13.200 4.500 7.500 7.500 7.500H16.500C19.500 7.500 19.700 13.200 16.500 13.200Z" /><path d="M6 19C2.600 19 2.600 13.200 6 13.200H18C21.400 13.200 21.400 19 18 19ZM2 21.700H22" /><path class="door" d="M9.600 19V16.600A2.400 2.400 0 0 1 14.400 16.600V19Z" />';
const HIVE_PICTURE = drawing('hive', '0 0 24 24', HIVE_PATHS);

const written = new WeakMap<Element, string>(); // the letters of the page do not say which pictures are there
/** Writes a text with its pictures, when it has changed. `said`: what a screen reader hears for the sign; '' where the word is already there. `sign`: `BIG_SIGN` beside big figures. */
export function writeText(node: Element, text: string, said = '', sign = SIGN): void {
  if (written.get(node) === text) return;
  written.set(node, text);
  node.replaceChildren(...text.split(/([^ ]*¤|⌂[^ ]*)/).filter(Boolean).map(part => { // a number and its sign, a hive and its name: no line ends between them
    if (!/[¤⌂]/.test(part)) return part;
    const together = document.createElement('span'), picture = document.createElement('span'), money = part.endsWith('¤');
    together.className = 'together'; picture.innerHTML = money ? sign : HIVE_PICTURE;
    if (money) together.append(part.slice(0, -1), picture, ...(said ? [Object.assign(document.createElement('span'), { className: 'unseen', textContent: said })] : []));
    else together.append(picture, part.slice(1));
    return together;
  }));
}

/** What each cell holds, from 0 to 1: `full` now, `left` once `cost` is paid. */
export function cellsOf(energy: number, cost = 0): { full: number; left: number }[] {
  const part = (nectar: number, i: number) => Math.min(1, Math.max(0, nectar * CELLS / GAUGE - i));
  return Array.from({ length: CELLS }, (_, i) => ({ full: part(energy, i), left: part(energy - cost, i) }));
}

const path = (points: number[][]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** The slice of a cell between two levels, from 0 at the bottom to 1 at the top. */
function slice(x: number, y: number, size: number, from: number, to: number): string {
  const half = size * HALF, levels = [from, ...(from < 0.5 && to > 0.5 ? [0.5] : []), to].map(level => half - 2 * half * level), wide = (v: number) => size - Math.abs(v) / Math.sqrt(3);
  return path([...levels.map(v => [x + wide(v), y + v]), ...levels.toReversed().map(v => [x - wide(v), y + v])]);
}

let nth = 0; // a pattern is found by its name
/** The comb: ten cells in a zigzag, filled one after the other. `show` takes whole numbers. Nothing in it moves by itself. */
export function createComb(): { node: SVGSVGElement; show(energy: number, cost?: number): void } {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), id = `spent-${nth++}`;
  let drawn = '';
  for (const [name, value] of Object.entries({ class: 'comb', viewBox: `0 0 ${15.5 * R} ${(3 * R * HALF).toFixed(1)}`, 'aria-hidden': 'true' })) node.setAttribute(name, value);
  return {
    node,
    show(energy, cost = 0) {
      const now = `${energy} ${cost}`;
      if (now === drawn) return;
      drawn = now;
      node.innerHTML = `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="ink" width="2" height="5" /></pattern>${cellsOf(energy, cost).map(({ full, left }, i) => {
        const x = R * (1 + 1.5 * i), y = R * HALF * (i % 2 ? 1 : 2);
        if (!full) return `<path class="empty" d="${slice(x, y, 12.4, 0, 1)}" />`;
        return `<path class="room" d="${slice(x, y, r, 0, 1)}" /><path class="honey" d="${slice(x, y, r, 0, full)}" />${left < full ? `<path fill="url(#${id})" d="${slice(x, y, r, left, full)}" />` : ''}
          ${left > 0 && left < full ? `<path class="wall" d="${slice(x, y, r, 0, left)}" />` : ''}${full < 1 ? `<path class="wall" d="${slice(x, y, r, 0, full)}" />` : ''}${left >= 0.9 ? `<path class="glint" d="M${x - 8.5} ${y - 1}L${x - 4.6} ${y - 7.6}H${x + 0.5}" />` : ''}<path class="wall" d="${slice(x, y, r, 0, 1)}" />`;
      }).join('')}`;
    },
  };
}
/** The comb as a gauge for a screen reader: not inside a button, which would hide it. `name`: what it measures. */
export function createMeter(name: string): { box: HTMLElement; show(energy: number, cost?: number): void } {
  const box = document.createElement('div'), comb = createComb();
  box.className = 'meter'; box.append(comb.node);
  for (const [key, value] of Object.entries({ role: 'meter', 'aria-label': name, 'aria-valuemin': '0', 'aria-valuemax': String(GAUGE) })) box.setAttribute(key, value);
  return { box, show(energy, cost) { box.setAttribute('aria-valuenow', String(energy)); comb.show(energy, cost); } };
}
