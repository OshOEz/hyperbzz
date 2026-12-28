// The way out: she brakes, opens the door of the station and goes down to the inn. Data, read by `stagedAt`; the durations and the places are held by act.test.ts.
import { ASTERN, AXIS, INN, INSIDE, LEFT, LOW, SEATED, WAY, type Cue, type Place, type Version } from './act.ts';

const PUSH: Place = [-2.5, 0, 0.7], HANDLE: Place = [-2.6, 0, -0.45], BACKED: Place = [-2, 0, -1], DECK: Place = [-5, 0.1, 1.4], OVER: Place = [-7.5, -2.9, -0.3];
// While she pulls, the view goes round to the platform: on a phone the door would swing out of the picture.
const AT_DOOR = { turn: 1.2, tilt: 0.15, back: 6 }, PULLED = { turn: 0.75, tilt: 0.15, back: 7.2 }, AJAR = { turn: 0.4, tilt: 0.15, back: 7.4 }, OPEN = { turn: 0.5, tilt: 0.15, back: 7 }, DOWN = { turn: 0, tilt: 0.35, back: 7 };
const LAND = { turn: 0, tilt: 0.1, back: 7 }, UNDER = { turn: 0, tilt: -0.1, back: 5.2 }; // the view comes down before her: from above, the eaves would hide her face
const brake = (stop: number): Cue[] => [
  { at: 0, place: [0, 0, -9], yaw: 0, posture: 'cruise', view: WAY, say: 'act.exit.brake' },
  { at: stop, place: AXIS, yaw: 0, posture: 'hover', view: WAY, ease: 'out' }];
const pull = (at: number, open: number): Cue[] => [
  { at, place: HANDLE, yaw: LEFT, posture: 'pull', view: PULLED, say: 'act.exit.door' },
  { at: open, place: BACKED, yaw: LEFT, posture: 'cruise', view: AJAR, door: 1 }];
const leave = (inside: number, deck: number, astern: number, low: number): Cue[] => [
  { at: inside, place: INSIDE, yaw: LEFT, posture: 'cruise', view: OPEN, door: 1, ease: 'in' },
  { at: deck, place: DECK, yaw: LEFT, posture: 'hover', view: OPEN, door: 1, ease: 'out', say: 'act.exit.out' },
  { at: astern, place: ASTERN, yaw: 2.6, posture: 'hover', view: DOWN, ease: 'in' },
  { at: low, place: LOW, yaw: SEATED, posture: 'hover', view: LAND, ease: 'out' },
  { at: low + 0.8, place: OVER, yaw: SEATED, posture: 'rest', view: UNDER },
  { at: low + 1.2, place: INN, yaw: SEATED, posture: 'rest', view: WAY }];
const against = (at: number, right: number, door = 0): Cue => ({ at, place: [right, 0, PUSH[2]], yaw: LEFT, posture: 'push', view: AT_DOOR, door });
/** Twice she takes a run at it, the second time a longer one, and the door only rattles. Then she steps back, and turns to the plate. */
const gag: Cue[] = [
  against(3, PUSH[0]), against(3.2, -2.3), { ...against(3.35, -2.6, 0.005), ease: 'in' }, against(3.45, PUSH[0]),
  against(3.8, -2), { ...against(3.95, -2.6, 0.005), ease: 'in' }, against(4.02, -2.6), against(4.09, -2.57, 0.004), against(4.16, PUSH[0]),
  ...[4.4, 4.9].map((at): Cue => ({ ...against(at, -2.3), yaw: LEFT - 0.35, posture: 'puzzled' }))];
export const EXIT: Record<Version, Cue[]> = {
  long: [...brake(2.4), ...gag, ...pull(5.2, 6), ...leave(6.6, 7.2, 8.3, 9.4)],
  wink: [...brake(2), { ...against(2.4, PUSH[0]), place: HANDLE }, ...pull(3.2, 3.8), ...leave(4.3, 4.8, 5.4, 6)],
  short: [...brake(2), ...pull(2.4, 3), ...leave(3.5, 4, 4.6, 5.2)],
  quick: [...brake(1.6), ...pull(1.8, 2.1), ...leave(2.4, 2.7, 3.15, 3.6)],
  calm: [
    { at: 0, place: AXIS, yaw: 0, posture: 'hover', view: WAY, say: 'act.exit.brake' },
    { at: 0.6, place: AXIS, yaw: 0, posture: 'hover', view: WAY, say: 'act.exit.door' },
    { at: 1.2, place: LOW, yaw: SEATED, posture: 'hover', view: DOWN, say: 'act.exit.out' },
    { at: 2.4, place: LOW, yaw: SEATED, posture: 'hover', view: DOWN }],
};
