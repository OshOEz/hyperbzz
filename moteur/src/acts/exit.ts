// The way out: she brakes, opens the door of the station and goes down to the inn. Data, read by `stagedAt`; the durations and the places are held by act.test.ts.
import { ASTERN, AXIS, INN, INSIDE, LEFT, LOW, SEATED, WAY, type Cue, type Place, type Version } from './act.ts';

const TOUCH: Place = [-2.6, 0, 0.7], HANDLE: Place = [-2.6, 0, 0.32], GIVES: Place = [-2.4, 0, 0.32], OUT_OF_THE_WAY: Place = [-2.12, 0, -0.1], BACKED: Place = [-2, 0, -1], DECK: Place = [-5, 0.1, 1.4], OVER: Place = [-7.5, -2.9, -0.3];
// At the door she is seen from three quarters behind: from right behind, her body hides her arms. While she pulls, the view goes round to the platform: on a phone the door would swing out of the picture.
const AT_DOOR = { turn: 0.45, tilt: 0.12, back: 6.2 }, PULLED = { turn: 0.45, tilt: 0.15, back: 7.2 }, AJAR = { turn: 0.4, tilt: 0.15, back: 7.4 }, OPEN = { turn: 0.2, tilt: 0.42, back: 7 }, DOWN = { turn: -0.6, tilt: 0.25, back: 9 };
const FACING = { turn: 0.55, tilt: 0.1, back: 7 }; // the still picture of the tube shows the door she is about to open
const LAND = { turn: -0.6, tilt: 0, back: 9.5 }, UNDER = { turn: 0, tilt: -0.1, back: 5.2 }; // she, the inn and the station in one picture; then the view comes down before her: from above, the eaves would hide her face
/** `posture`: at the end of it. */
const brake = (stop: number, posture: Cue['posture'] = 'hover'): Cue[] => [
  { at: 0, place: [0, 0, -9], yaw: 0, posture: 'cruise', view: WAY, say: 'act.exit.brake' },
  { at: stop, place: AXIS, yaw: 0, posture, view: WAY, ease: 'out' }];
const pull = (at: number, open: number): Cue[] => [
  { at, place: HANDLE, yaw: LEFT - 0.35, posture: 'pull', view: PULLED, say: 'act.exit.door' }, // her hands are already out
  { at: at + (open - at) * 0.45, place: GIVES, yaw: LEFT - 0.35, posture: 'pull', view: PULLED, door: 0.08, ease: 'in' },
  { at: at + (open - at) * 0.62, place: OUT_OF_THE_WAY, yaw: LEFT - 0.2, posture: 'pull', view: PULLED, door: 0.18 }, // it gives all at once, and she goes back with her own weight
  { at: open, place: BACKED, yaw: LEFT, posture: 'cruise', view: AJAR, door: 1 }];
const leave = (inside: number, deck: number, astern: number, low: number): Cue[] => [
  { at: inside, place: INSIDE, yaw: LEFT, posture: 'cruise', view: OPEN, door: 1, ease: 'in' },
  { at: deck, place: DECK, yaw: LEFT, posture: 'hover', view: OPEN, door: 1, ease: 'out', say: 'act.exit.out' },
  { at: astern, place: ASTERN, yaw: 2.6, posture: 'hover', view: DOWN, ease: 'in' },
  { at: low, place: LOW, yaw: SEATED, posture: 'hover', view: LAND, ease: 'out' },
  { at: low + 0.4, place: LOW.map((v, axis) => (v + OVER[axis]) / 2) as Place, yaw: SEATED, posture: 'rest', view: UNDER, ease: 'in' }, // she sits down on her way to the chair
  { at: low + 0.8, place: OVER, yaw: SEATED, posture: 'rest', view: UNDER, ease: 'out' },
  { at: low + 1.2, place: INN, yaw: SEATED, posture: 'rest', view: WAY }];
const against = (at: number, right: number, door = 0): Cue => ({ at, place: [right, 0, TOUCH[2]], yaw: LEFT, posture: 'push', view: AT_DOOR, door });
/** Twice she takes a run at it, the second time a longer one, and leans on it with all her weight: the door only rattles, and its plate. Then she steps back, and turns to the plate. */
const gag: Cue[] = [
  { ...against(3, -2.4), say: 'act.exit.push' }, against(3.15, -2.2), { ...against(3.35, -2.6, 0.005), ease: 'in' }, against(3.45, -2.55), against(3.55, -2.55, 0.003), against(3.65, -2.55),
  against(3.8, -2.1), { ...against(3.95, -2.57, 0.005), ease: 'in' }, against(4.03, -2.57), against(4.11, -2.57, 0.004), against(4.19, -2.57), against(4.27, -2.57, 0.003), against(4.35, -2.57),
  { ...against(4.4, -2.58), posture: 'puzzled' }, ...[4.65, 5.25].map((at): Cue => ({ ...against(at, -2.3), yaw: LEFT - 0.2, posture: at < 5 ? 'puzzled' : 'pull' }))];
export const EXIT: Record<Version, Cue[]> = {
  long: [...brake(2.4), ...gag, ...pull(5.5, 6.3), ...leave(6.9, 7.5, 8.6, 9.7)],
  wink: [...brake(2), { ...against(2.4, 0), place: HANDLE }, { ...against(2.95, 0), place: HANDLE, yaw: LEFT - 0.35, posture: 'pull' }, ...pull(3.2, 3.8), ...leave(4.3, 4.8, 5.4, 6)],
  short: [...brake(2, 'pull'), ...pull(2.4, 3), ...leave(3.5, 4, 4.6, 5.2)],
  quick: [...brake(1.6, 'pull'), ...pull(1.8, 2.1), ...leave(2.4, 2.7, 3.15, 3.6)],
  calm: [
    { at: 0, place: AXIS, yaw: LEFT - 0.4, posture: 'hover', view: FACING, say: 'act.exit.brake' },
    { at: 0.6, place: AXIS, yaw: LEFT - 0.4, posture: 'hover', view: FACING, say: 'act.exit.door' },
    { at: 1.2, place: LOW, yaw: SEATED, posture: 'hover', view: LAND, say: 'act.exit.out' },
    { at: 2.4, place: LOW, yaw: SEATED, posture: 'hover', view: LAND }],
};
