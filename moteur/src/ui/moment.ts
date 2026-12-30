// The moment button: the one thing to do now (rules, section 5.4).
import type { Rest } from '../bee/bee.ts';
import type { State } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';

export type MomentAction = 'depart' | 'sheet' | 'glimmer' | 'vision' | 'out' | 'sister' | 'talk' | 'other';

/** `sheet`: there is a stage sheet that this device has not read. `glimmer`: something shines beside the way. `other`: another bee needs her player. */
export function momentAction({ plateau, talk, flight: { phase } }: State, { sheet = false, glimmer = false, other = false } = {}): MomentAction {
  if (phase !== 'flying' && talk === 'waits') return 'talk'; // before the sheet: a level that has just been won says that someone waits (choix de l'agent)
  if (phase === 'arrived') return plateau && plateau.outAt !== null ? 'sister' : 'out'; // the first way out is the hive's
  if (phase === 'flying') return glimmer ? 'glimmer' : other ? 'other' : 'vision';
  return sheet ? 'sheet' : 'depart';
}

/** She sleeps from the sunset to the sunrise. */
export const restBy = ({ now, sunrise, sunset }: Pick<State, 'now' | 'sunrise' | 'sunset'>): Rest => (now < sunrise || now > sunset ? 'sleep' : 'coffee');

/** How she rests, undefined in flight. */
export function restOf(state: State): Rest | undefined {
  const { phase } = state.flight;
  if (phase !== 'resting') return phase === 'arrived' ? 'arrived' : undefined;
  return restBy(state);
}

/** The phase that a picture shows, from how she rests in it: `restOf` read backwards, for an instant drawn again. */
export const phaseOf = (rest: Rest | undefined): Flight['phase'] => (!rest ? 'flying' : rest === 'arrived' ? 'arrived' : 'resting');

export const DOUBLE = 700; // milliseconds (choix de l'agent)
/** The button itself, over the picture, or under the bulletin and the arrival. An empty `label` hides it. `hail`: the bubble « ! » over it, for someone who wants to talk. `hint`: what else she can do, under it. The end of a double touch does not do the next thing. */
export function createMoment(act: () => void): { bar: HTMLElement; show(label: string, busy: boolean, hail?: boolean, hint?: string): void } {
  const bar = document.createElement('div'), button = bar.appendChild(document.createElement('button')), also = bar.appendChild(document.createElement('p'));
  let since = 0;
  bar.id = 'moment';
  button.onclick = () => { if (performance.now() - since > DOUBLE) act(); };
  return {
    bar,
    show(label, busy, hail = false, hint = '') {
      if (bar.className !== (hail ? 'hail' : '')) bar.className = hail ? 'hail' : '';
      if (bar.hidden !== !label) bar.hidden = !label;
      if (button.textContent !== label) { button.textContent = label; since = performance.now(); }
      if (also.textContent !== hint) also.textContent = hint;
      if (button.ariaBusy !== String(busy)) button.ariaBusy = String(busy); // not disabled: a second touch does no harm, and the focus stays
    },
  };
}
