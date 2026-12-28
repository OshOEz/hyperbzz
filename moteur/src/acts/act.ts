// An act: a table of cues on the clock of the pictures, and what holds between two of them (keyframe interpolation). Pure: it knows neither the page nor the scene.
import type { PoseName } from '../bee/poses.ts';
import type { Aim } from '../camera.ts';

/** Metres from the line, `ahead` along it from the axis of the station. */
export type Place = [right: number, up: number, ahead: number];
export type Framing = Aim & { back: number };
/**
 * What holds at an instant; `posture` and `say` begin there. `yaw`: radians from the line, positive to her left. `door`: 0 shut, 1 open by 100°. `chair`: radians, tipped backwards.
 * `wave`: metres ahead that the light of the rings has reached. `ease`: how she comes to this cue, both ends slow when absent.
 */
export type Cue = { at: number; place: Place; yaw: number; posture: PoseName | 'rest'; view: Framing; door?: number; chair?: number; wave?: number; ease?: 'in' | 'out'; say?: string };
/** `posture.at`: seconds since it began. `long`: how much the tube stretches her, 1 for none. */
export type Staged = { place: Place; yaw: number; posture: { name: PoseName | 'rest'; at: number }; view: Framing; door: number; chair: number; wave: number | null; long: number };

export const LEFT = Math.PI / 2, SEATED = Math.PI + 0.3, RIGHT = 1.5 * Math.PI, ROUND = 2 * Math.PI; // yaws: she always turns to her left, once round in all
export const WAY: Framing = { turn: 0, tilt: 0, back: 5.2 }; // the usual view
export const AXIS: Place = [0, 0, 0], INSIDE: Place = [-2.1, 0, 1.4], ASTERN: Place = [-6, 0.1, -2.6], LOW: Place = [-6.6, -2.9, -3.2], INN: Place = [-7.5, -3.2, 0];

const smooth = (t: number) => t * t * (3 - 2 * t);
const EASE = { in: (t: number) => t * t, out: (t: number) => t * (2 - t), both: smooth };

/** `stills`: the last cue begun, and nothing between two of them. */
export function stagedAt(cues: Cue[], seconds: number, stills = false): Staged {
  const begun = Math.max(0, cues.findLastIndex(({ at }) => at <= seconds)), from = cues[begun], to = stills ? from : cues[begun + 1] ?? from;
  const k = to === from ? 0 : EASE[to.ease ?? 'both'](Math.max(0, seconds - from.at) / (to.at - from.at)), mix = (a: number, b: number) => a + (b - a) * k;
  let first = begun;
  while (cues[first - 1]?.posture === from.posture) first--;
  return {
    place: from.place.map((v, axis) => mix(v, to.place[axis])) as Place, yaw: mix(from.yaw, to.yaw), posture: { name: from.posture, at: Math.max(0, seconds - cues[first].at) },
    view: { turn: mix(from.view.turn, to.view.turn), tilt: mix(from.view.tilt, to.view.tilt), back: mix(from.view.back, to.view.back) },
    door: mix(from.door ?? 0, to.door ?? 0), chair: mix(from.chair ?? 0, to.chair ?? 0), wave: from.wave === undefined || to.wave === undefined ? null : mix(from.wave, to.wave), long: 1,
  };
}

const GATHER = 0.2; // seconds that the tube squeezes her before it lets her go
/** Metres ahead of the axis, `since` seconds after the tube took her. `real`: where she truly is, 0 or more. It ends there, whatever her speed. */
export const pulled = (since: number, lasts: number, real: number): number => real * smooth(Math.min(1, Math.max(0, since - GATHER) / (lasts - GATHER)));
/** How long the tube makes her: she gathers before she goes, is the longest while she shoots away, and ends as she was. */
export function stretched(since: number, lasts: number): number {
  const gone = (since - GATHER) / (lasts - GATHER), mix = (a: number, b: number, k: number) => a + (b - a) * smooth(Math.min(1, k));
  return gone < 0 ? mix(1, 0.85, since / GATHER) : gone < 0.25 ? mix(0.85, 1.35, gone / 0.25) : mix(1.35, 1, (gone - 0.25) / 0.75);
}

/** Seconds that the veil takes to go up, and to come down. */
export const VEIL = 0.25;
/** 1 at the cut, 0 at VEIL from it on either side. */
export const veilAt = (fromCut: number): number => Math.max(0, 1 - Math.abs(fromCut) / VEIL);

export type Version = 'long' | 'wink' | 'short' | 'quick' | 'calm';
const winks = (stage: number) => stage % 6 === 0; // the same picture at each reload
/** `seen`: exits already played on this device. */
export const exitVersion = ({ seen, stage, calm }: { seen: number; stage: number; calm: boolean }): Version => calm ? 'calm' : !seen ? 'long' : winks(stage) ? 'wink' : seen < 4 ? 'short' : 'quick';
/** `seen`: long ones only. */
export const joinVersion = ({ seen, stage, morning, calm }: { seen: number; stage: number; morning: boolean; calm: boolean }): Version => calm ? 'calm' : morning && !seen ? 'long' : winks(stage) ? 'wink' : morning ? 'short' : 'quick';
