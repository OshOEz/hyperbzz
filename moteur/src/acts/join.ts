// The way back: she gets up from her chair, flies to the door, and the tube takes her. Data, read by `stagedAt`; the durations and the places are held by act.test.ts.
import { ASTERN, AXIS, INN, INSIDE, LOW, RIGHT, ROUND, SEATED, WAY, type Cue, type Place, type Version } from './act.ts';

const DOORSTEP: Place = [-4.4, 0.1, 1.2];
const FACE = { turn: 0, tilt: -0.15, back: 5 }, RISE = { turn: 0, tilt: 0.2, back: 6 }, IN = { turn: 0, tilt: -0.1, back: 5.2 };
const seat = (at: number, posture: Cue['posture'], chair = 0): Cue => ({ at, place: INN, yaw: SEATED, posture, view: FACE, chair });
const rise = (at: number, low: number, astern: number, step: number, say: string): Cue[] => [
  { ...seat(at, 'hover'), say },
  { at: low, place: LOW, yaw: 4, posture: 'hover', view: RISE, ease: 'in' },
  { at: astern, place: ASTERN, yaw: RIGHT, posture: 'hover', view: RISE, ease: 'out' },
  { at: step, place: DOORSTEP, yaw: RIGHT, posture: 'push', view: RISE }];
const enter = (open: number, inside: number, axis: number, taken: number): Cue[] => [
  { at: open, place: DOORSTEP, yaw: RIGHT, posture: 'hover', view: RISE, door: 1, say: 'act.join.in' },
  { at: inside, place: INSIDE, yaw: RIGHT, posture: 'hover', view: IN, door: 1, ease: 'in' },
  { at: axis, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, door: 0.6, ease: 'out', wave: 0 },
  { at: taken, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, wave: 70, say: 'act.join.gone' }];
const topple = [seat(1.4, 'stretch'), seat(1.8, 'stretch', 0.105)];
export const JOIN: Record<Version, Cue[]> = {
  long: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, seat(2.2, 'glance'), ...rise(3, 3.5, 3.95, 4.4, 'act.join.rise'), ...enter(4.7, 5.05, 5.4, 5.9)],
  wink: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, ...rise(2.2, 2.6, 3, 3.4, 'act.join.rise'), ...enter(3.65, 3.95, 4.25, 4.4)],
  short: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...rise(1.2, 1.6, 2, 2.4, 'act.join.rise'), ...enter(2.65, 2.95, 3.25, 3.4)],
  quick: [...rise(0, 0.4, 0.8, 1.2, 'act.join.rise'), ...enter(1.45, 1.75, 2.05, 2.2)],
  calm: [
    { at: 0, place: DOORSTEP, yaw: RIGHT, posture: 'hover', view: RISE, say: 'act.join.rise' },
    { at: 1.2, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.in' },
    { at: 2.4, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.gone' }],
};
/** Seconds that the tube takes to bring her to where she truly is, after the last cue. */
export const PULL: Record<Version, number> = { long: 2.1, wink: 1.2, short: 1.2, quick: 1.2, calm: 0 };
