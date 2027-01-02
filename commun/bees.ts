// The seven ways to count the bees on the maintainer's panel. The server counts with them and the page filters with them: a figure and its list always agree.
import type { PanelBee } from './api.ts';
import { DAY, HOUR, MINUTE, dayOf } from './sun.ts';

export const HERE = 5 * MINUTE;
export const FILTERS = {
  total: () => true,
  here: ({ visitAt }, now) => visitAt !== null && now - visitAt < HERE,
  flying: ({ phase }) => phase === 'flying',
  resting: ({ phase }) => phase === 'resting',
  arrived: ({ phase }) => phase === 'arrived',
  today: ({ seenAt }, now) => now - seenAt < DAY + HOUR && dayOf(seenAt) === dayOf(now), // an autumn day has 25 hours
  week: ({ seenAt }, now) => now - seenAt < 7 * DAY,
} satisfies Record<string, (bee: PanelBee, now: number) => boolean>;
export type Filter = keyof typeof FILTERS;
