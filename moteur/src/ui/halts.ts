// The halts ahead of her as a list of buttons, and the one that leaves: the choice on the big map, for a keyboard and a screen reader too.
import type { State, Stop } from '../../../commun/api.ts';
import { COFFEE, GAUGE, REST_PER_HOUR } from '../../../commun/dosage.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { atLeast } from './format.ts';
import { HIVE, writeText } from './nectar.ts';

/** The answer may be older than the rest: a halt can have come in reach since. */
export const isInReach = ({ inReach, readyAt }: Stop, now: number): boolean => inReach || (readyAt !== null && readyAt <= now);
/** Whole points that the coffee of the morning really gives: none to a full gauge. */
export const giftOf = (energy: number, coffee: boolean): number => (coffee ? Math.floor(Math.min(COFFEE, GAUGE - energy)) : 0);

/** What a cost is said to be, everywhere: rounded up, and never nothing. */
export const priceOf = (cost: number): number => Math.max(1, Math.ceil(cost));

/** How far, how long, and what is missing, all rounded up. The cost is said by the map, once the halt is picked. `energy`: what she would leave with now, the coffee included. */
export function stopWords(texts: Texts, stop: Stop, now: number, energy: number): string {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `halts.${key}`, values);
  const way = { km: Math.ceil(stop.km), time: atLeast(stop.lasts) }, visited = stop.visited ? say('visited') : '';
  if (isInReach(stop, now)) return say('plain', way) + visited;
  return (stop.readyAt === null ? say('never', way) : say('missing', { ...way, points: priceOf(stop.cost - energy), wait: atLeast(stop.readyAt - now) })) + visited;
}

/** What to say once the page has asked for a departure of bee `sister` to `village`, as a code: null when she flies there. `wrong`: what the server said. `state`: of the bee on show, who may be another one by now. */
export function departed(wrong: string | null, state: State | null, village: string, sister: number | null): string | null {
  if (state?.sister !== sister) return wrong;
  if (state?.flight.phase !== 'flying') return wrong ?? 'not-left';
  return wrong ?? (state.halt && state.halt.id !== village ? 'elsewhere' : null);
}

type Row = { button: HTMLButtonElement; words: HTMLElement; stop: Stop };
/** `picked`: another halt is, or none. `leave`: to the one that is picked, only when it is in reach. */
export function createHalts(texts: Texts, picked: () => void, leave: (village: string) => void): { box: HTMLElement; readonly picked: string | null; pick(id: string | null): void; show(stops: Stop[], now: number, energy: number): void } {
  const box = document.createElement('div'), list = box.appendChild(document.createElement('div')), go = box.appendChild(document.createElement('button')), note = box.appendChild(document.createElement('p'));
  let rows: Row[] = [], chosen: string | null = null, at = 0;
  box.className = 'halts'; list.className = 'list'; go.className = 'go'; go.type = 'button'; note.id = 'no-return'; note.textContent = t(texts, 'halts.noReturn');
  go.setAttribute('aria-describedby', note.id); list.setAttribute('role', 'group'); list.setAttribute('aria-label', t(texts, 'halts.label'));
  const write = (node: Element, text: string) => { if (node.textContent !== text) node.textContent = text; };

  const mark = () => {
    const row = rows.find(({ stop }) => stop.id === chosen);
    if (!row) chosen = null;
    for (const { button, stop } of rows) button.ariaPressed = String(stop.id === chosen);
    write(go, row ? t(texts, 'halts.leave', { name: row.stop.name }) : t(texts, 'halts.pick'));
    const refused = !row || !isInReach(row.stop, at);
    if (refused && !go.disabled && document.activeElement === go) (row ?? rows[0])?.button.focus(); // a button that is disabled loses the focus
    go.disabled = refused; note.hidden = !row;
  };
  const pick = (id: string | null) => {
    chosen = id; mark();
    rows.find(({ stop }) => stop.id === chosen)?.button.scrollIntoView({ block: 'nearest' });
    picked();
  };
  const add = (stop: Stop): Row => {
    const button = list.appendChild(document.createElement('button')), put = (tag: 'b' | 'i' | 'small', text = '') => Object.assign(button.appendChild(document.createElement(tag)), { textContent: text });
    button.type = 'button'; button.onclick = () => pick(stop.id);
    writeText(put('b'), HIVE + stop.name); put('i', stop.place);
    return { button, words: put('small'), stop };
  };
  go.onclick = () => { if (chosen) leave(chosen); };
  mark();
  return {
    box, pick,
    get picked() { return chosen; },
    show(stops, now, energy) {
      at = now;
      if (stops.map(({ id }) => id).join() !== rows.map(({ stop }) => stop.id).join()) { list.replaceChildren(); rows = stops.map(add); } // or the focus would go at each picture
      rows.forEach((row, i) => { row.stop = stops[i]; row.button.className = isInReach(row.stop, now) ? '' : 'far'; writeText(row.words, stopWords(texts, row.stop, now, energy), t(texts, 'nectar.said')); });
      mark();
    },
  };
}
