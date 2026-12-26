// The moment button: the one thing to do now (rules, section 5.4).
import type { State } from '../../../commun/api.ts';
import { pointAt, type Line } from '../../../commun/line.ts';
import { DAY, HOUR, sunTimes } from '../../../commun/sun.ts';

export type MomentAction = 'wake' | 'sheet' | 'glimmer' | 'vision' | 'sister' | 'sleep';

/** She sleeps at night, and through the rest of a day that took all her energy. */
const asleep = ({ now, sunrise, sunset, flight }: State): boolean => now < sunrise || now > sunset || (flight.landing === 'energy' && flight.wokenAt! >= sunrise);

/** `sheet`: there is a stage sheet to read. `glimmer`: something shines beside the way. */
export function momentAction(state: State, { sheet = false, glimmer = false } = {}): MomentAction {
  const { phase } = state.flight;
  if (phase === 'arrived') return 'sister';
  if (phase === 'flying') return glimmer ? 'glimmer' : 'vision';
  return !asleep(state) ? 'wake' : sheet ? 'sheet' : 'sleep';
}

/** When a sleeping bee can be woken. */
export function nextSunrise(line: Line, { now, sunrise, flight }: State): number {
  if (now < sunrise) return sunrise;
  const { lon, lat } = pointAt(line, flight.s);
  return sunTimes(lon, lat, now + DAY).sunrise;
}

/** On the table of the terrace: one for each hour since sunrise, five at most. */
export const emptyCups = (sunrise: number, now: number): number => Math.min(5, Math.max(0, Math.floor((now - sunrise) / HOUR)));
