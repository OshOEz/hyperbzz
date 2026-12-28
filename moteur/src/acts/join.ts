// The way back: she gets up from her chair, flies to the door, and the tube takes her. Data, read by `stagedAt`; the durations and the places are held by act.test.ts.
import { ASTERN, AXIS, INN, INSIDE, LOW, RIGHT, ROUND, SEATED, WAY, type Cue, type Place, type Version } from './act.ts';

const DOORSTEP: Place = [-3.98, 0.1, 1.2];
// From outside, the back of the plate is read over her shoulder. The view stays on that side until the tube takes her: from behind, her head would hide her antennas.
const FACE = { turn: 0, tilt: -0.15, back: 5 }, RISE = { turn: 0, tilt: 0.2, back: 6 }, PLATE = { turn: -1.1, tilt: 0.05, back: 5.5 }, IN = { turn: -1.4, tilt: -0.12, back: 5 };
const seat = (at: number, posture: Cue['posture'], chair = 0): Cue => ({ at, place: INN, yaw: SEATED, posture, view: FACE, chair });
const step = (at: number, posture: Cue['posture']): Cue => ({ at, place: DOORSTEP, yaw: RIGHT, posture, view: PLATE });
/** `posture`: how she comes to the door, with her hands already out unless she reads the plate first. */
const rise = (at: number, low: number, astern: number, there: number, posture: Cue['posture'] = 'push'): Cue[] => [
  { ...seat(at, 'hover'), say: 'act.join.rise' },
  { at: low, place: LOW, yaw: 4, posture: 'hover', view: RISE, ease: 'in' },
  { at: astern, place: ASTERN, yaw: RIGHT, posture, view: PLATE, ease: 'out' },
  step(there, posture === 'push' ? 'push' : 'proud')];
const enter = (open: number, inside: number, axis: number, taken: number): Cue[] => [
  { ...step(open, 'hover'), door: 1, say: 'act.join.in' },
  { at: inside, place: INSIDE, yaw: RIGHT, posture: 'hover', view: IN, door: 1, ease: 'in' },
  { at: axis, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, door: 0.6, ease: 'out', wave: -8 },
  { at: taken, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, ease: 'in', wave: 20, say: 'act.join.gone' }];
const topple: Cue[] = [seat(1.4, 'stretch'), seat(1.75, 'stretch', 0.105), { ...seat(2.05, 'stretch'), ease: 'in' }]; // the chair goes with her, and falls back on its feet
export const JOIN: Record<Version, Cue[]> = {
  // On this side the plate says "push": she reads it, nods, and the door opens under her hands.
  long: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, seat(2.2, 'glance'), ...rise(3.2, 3.6, 3.95, 4.3, 'hover'), step(4.75, 'push'), step(5.05, 'push'), ...enter(5.33, 5.57, 5.87, 6.3)],
  wink: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, ...rise(2.2, 2.6, 3, 3.4), ...enter(3.65, 3.95, 4.25, 4.4)],
  short: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...rise(1.2, 1.6, 2, 2.4), ...enter(2.65, 2.95, 3.25, 3.4)],
  quick: [...rise(0, 0.4, 0.8, 1.2), ...enter(1.45, 1.75, 2.05, 2.2)],
  calm: [
    { at: 0, place: DOORSTEP, yaw: RIGHT, posture: 'hover', view: PLATE, say: 'act.join.rise' },
    { at: 1.2, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.in' },
    { at: 2.4, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.gone' }],
};
/** Seconds that the tube takes to bring her to where she truly is, after the last cue. */
export const PULL: Record<Version, number> = { long: 2.1, wink: 1.2, short: 1.2, quick: 1.2, calm: 0 };
