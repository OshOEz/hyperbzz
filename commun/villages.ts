import type { Village } from './line.ts';

/** The one at exactly `s`. */
export const villageAt = (villages: Village[], s: number): Village | null => villages.find(v => v.s === s) ?? null;

/** Those strictly after `s`, in the order of the line. */
export const villagesAhead = (villages: Village[], s: number): Village[] => villages.filter(v => v.s > s);
