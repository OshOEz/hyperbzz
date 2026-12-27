// The moment button: the one thing to do now (rules, section 5.4).
import type { Rest } from '../bee/bee.ts';
import type { State } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import { pointAt, type Line } from '../../../commun/line.ts';
import { DAY, HOUR, sunTimes } from '../../../commun/sun.ts';

export type MomentAction = 'wake' | 'sheet' | 'glimmer' | 'vision' | 'out' | 'sister' | 'sleep';

/** She sleeps at night, and through the rest of a day that took all her energy. */
const asleep = ({ now, sunrise, sunset, flight }: State): boolean => now < sunrise || now > sunset || (flight.landing === 'energy' && flight.wokenAt! >= sunrise);

/** `sheet`: there is a stage sheet to read. `glimmer`: something shines beside the way. */
export function momentAction(state: State, { sheet = false, glimmer = false } = {}): MomentAction {
  const { plateau, flight: { phase } } = state;
  if (phase === 'arrived') return plateau && plateau.outAt !== null ? 'sister' : 'out'; // the first way out is the hive's
  if (phase === 'flying') return glimmer ? 'glimmer' : 'vision';
  return !asleep(state) ? 'wake' : sheet ? 'sheet' : 'sleep';
}

/** When a sleeping bee can be woken. */
export function nextSunrise(line: Line, { now, sunrise, flight }: State): number {
  if (now < sunrise) return sunrise;
  const { lon, lat } = pointAt(line, flight.s);
  return sunTimes(lon, lat, now + DAY).sunrise;
}

/** On the table of the terrace: one for each hour of waiting, five at most. */
export const emptyCups = (since: number, now: number): number => Math.min(5, Math.max(0, Math.floor((now - since) / HOUR)));

/** How she rests, undefined in flight, and the empty cups on her table. */
export function restOf(state: State): { rest: Rest | undefined; cups: number } {
  const { now, waitsSince, flight: { phase } } = state;
  if (phase !== 'resting') return { rest: phase === 'arrived' ? 'arrived' : undefined, cups: 0 };
  return momentAction(state) === 'wake' ? { rest: 'coffee', cups: emptyCups(waitsSince, now) } : { rest: 'sleep', cups: 0 };
}

/** The phase that a picture shows, from how she rests in it: `restOf` read backwards, for an instant drawn again. */
export const phaseOf = (rest: Rest | undefined): Flight['phase'] => (!rest ? 'flying' : rest === 'arrived' ? 'arrived' : 'resting');

export const DOUBLE = 700; // milliseconds (choix de l'agent)
/** The button itself, over the picture, or under the bulletin and the arrival. An empty `label` hides it. The end of a double touch does not do the next thing. */
export function createMoment(act: () => void): { bar: HTMLElement; show(label: string, busy: boolean): void } {
  const bar = document.createElement('div'), button = bar.appendChild(document.createElement('button'));
  let since = 0;
  bar.id = 'moment';
  button.onclick = () => { if (performance.now() - since > DOUBLE) act(); };
  return {
    bar,
    show(label, busy) {
      if (bar.hidden !== !label) bar.hidden = !label;
      if (button.textContent !== label) { button.textContent = label; since = performance.now(); }
      if (button.ariaBusy !== String(busy)) button.ariaBusy = String(busy); // not disabled: a second touch does no harm, and the focus stays
    },
  };
}
