// The flight bulletin, open as long as she waits to be woken (rules, section 5.1): the time already lost, the wind to come, what is left of the day.
import type { State } from '../../../commun/api.ts';
import { HOUR } from '../../../commun/sun.ts';

type Side = 'push' | 'brake' | 'none';
const sideOf = (along: number): Side => (along >= 0.5 ? 'push' : along <= -0.5 ? 'brake' : 'none');

/** The hours of the wind strip that go the same way, from one hour to the end of another. */
export function windRuns(wind48: State['wind48']): { side: Side; from: number; to: number }[] {
  const runs: ReturnType<typeof windRuns> = [];
  for (const { t, along } of wind48) {
    const side = sideOf(along), last = runs.at(-1);
    if (last?.side === side) last.to = t + HOUR; else runs.push({ side, from: t, to: t + HOUR });
  }
  return runs;
}
