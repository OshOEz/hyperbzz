// An act: a table of cues on the clock of the pictures, and what holds between two of them (keyframe interpolation). Pure: it knows neither the page nor the scene.
import type { Kind, Site } from '../../../commun/kinds.ts';
import type { PoseName } from '../bee/poses.ts';
import type { Aim } from '../camera.ts';

/** Metres from the line, `ahead` along it from the axis of the station. */
export type Place = [right: number, up: number, ahead: number];
export type Framing = Aim & { back: number };
/**
 * What holds at an instant; `posture` and `say` begin there. `yaw`: radians from the line, positive to her left. `door`: 0 shut, 1 open by 100°. `chair`: radians, tipped backwards.
 * `wave`: metres ahead that the light of the rings has reached. `ease`: how she comes to this cue, both ends slow when absent.
 * `prop`: where a gag has what it moves, 0 when absent: see `loose` in scene/kinds/index.ts.
 * `lift`: where the carrier of the village is, 0 up and 1 down. `winch`: how it comes to this cue, as `ease` when absent. `ride`: she comes to this cue along the way of the carrier, or falls beside it: the landscape goes by, and the view with her.
 */
export type Cue = { at: number; place: Place; yaw: number; posture: PoseName | 'rest'; view: Framing; door?: number; chair?: number; wave?: number; ease?: 'in' | 'out'; say?: string; prop?: number; lift?: number; winch?: 'in' | 'out'; ride?: true };
/** `posture.at`: seconds since it began. `long`: how much the tube stretches her, 1 for none. */
export type Staged = { place: Place; yaw: number; posture: { name: PoseName | 'rest'; at: number }; view: Framing; door: number; chair: number; wave: number | null; long: number; prop: number; lift: number };

export const LEFT = Math.PI / 2, SEATED = Math.PI + 0.3, RIGHT = 1.5 * Math.PI, ROUND = 2 * Math.PI; // yaws: she always turns to her left, once round in all
export const WAY: Framing = { turn: 0, tilt: 0, back: 5.2 }; // the usual view
export const AXIS: Place = [0, 0, 0], DECK: Place = [-5, 0.1, 1.4], INSIDE: Place = [-2.1, 0, 1.4], ASTERN: Place = [-6, 0.1, -2.6], LOW: Place = [-6.6, -2.9, -3.2], INN: Place = [-7.5, -3.2, 0];

/** Metres: from the floor of the inn up to her place on her chair, and from what she stands on up to her place. */
export const CHAIR = 1.25, STANDS = 0.78;
/** Her place on her chair: that of the inn that hangs under the tube, without a site. */
export const innOf = (site?: Site): Place => (site ? [site.inn.at[0], site.inn.at[1] + CHAIR, site.inn.at[2]] : INN);
/** A place of the acts around INN, around the inn of the site. */
export const byInn = (site: Site, place: Place): Place => { const inn = innOf(site); return place.map((v, axis) => inn[axis] + v - INN[axis]) as Place; };
export const ABOARD: Framing = { turn: -0.36, tilt: 0.2, back: 8 }; // from right behind her, between two posts of the tower and under its gable: from further right, the nearest post would hide her all the way down
/** Seconds for metres of way: down in the carrier and up, beside it in a dive, and up when she is in a hurry. Over 60 m, a great mast. */
export const RIDES = { ride: (high: number) => (high > 60 ? 3.5 : 1.2 + high / 24), climb: (high: number) => (high > 60 ? 4 : 1.2 + high / 24), dive: (high: number) => 1 + high / 150, rush: (high: number) => 1.3 + high / 100 };
/** How she rides: she hangs from the handle of a cable, and stands in all the others. */
export const riding = (kind?: Kind): PoseName => (kind === 'canopy' ? 'hang' : 'ride');
/** Where she stands in the carrier, at both ends of its way, and the metres of that way, aslant or not. */
export function aboard({ ride }: Site): { top: Place; foot: Place; high: number } {
  const { top, foot } = ride!, on = ([right, up, ahead]: Place): Place => [right, up + STANDS, ahead];
  return { top: on(top), foot: on(foot), high: Math.hypot(...top.map((v, axis) => v - foot[axis])) };
}
/** The ledge of a tower in the axes of the station, see `perchOn`. */
export type Ledge = { place: Place; yaw: number; view: Framing; rise?: number };
/** Where she comes in to a ledge from, and leaves it to: 6 m before it, over the void, and 1.5 m higher. */
export const before = ({ place: [right, up, ahead], yaw }: Ledge): Place => [right - 6 * Math.sin(yaw), up + 1.5, ahead + 6 * Math.cos(yaw)];
/** Above a ledge: she comes down on it and goes up from it there, clear of a railing 1 m high, however near it stands, unless the ledge says its own `rise`. */
export const over = ({ place: [right, up, ahead], rise = 1.4 }: Ledge): Place => [right, up + rise, ahead];
/** Where she stops a moment between the platform and a tower, beside what carries down to the village: straight from one to the other she would go through the sign of the station, and through the posts of the carrier. */
export const BESIDE: Place = [ASTERN[0] - 4.6, 0.6, ASTERN[2]];
/** Where she stops between the platform and a ledge. The station is to the left of the line: to a tower on its right she goes up and back, from under the crane of a canopy, which hangs over the platform, then over the tube. */
export const stops = ({ place: [right] }: Ledge): Place[] => (right > 0 ? [[DECK[0], 7.5, DECK[2] - 5.4]] : [ASTERN, BESIDE]);
/** The nearest yaw to `from` that looks the same way: she turns by the shorter side. */
export const turned = (yaw: number, from: number): number => yaw + 2 * Math.PI * Math.round((from - yaw) / (2 * Math.PI));
/** Metres from a place to another. */
export const between = (a: Place, b: Place): number => Math.hypot(...a.map((v, axis) => v - b[axis]));
/** Seconds to fly some metres from rest to rest: never over 0.34 m a picture. */
export const flies = (metres: number): number => 0.4 + metres / 16;
/** Seconds from the platform to a place at the top of the way, over the gangway if there is one. */
export const reaches = (place: Place): number => Math.max(0.5, flies(between(DECK, place)));
/** Where she dives from: over the void, beside the platform; from the end of a gangway, beside its last steps, where it has no post. */
export function brinks(site: Site): Place[] {
  const { top } = aboard(site), [first] = roundInn(site).dive, right = top[0] - DECK[0], ahead = top[2] - DECK[2], far = Math.hypot(right, ahead);
  if (far < 4) { const over: Place = [top[0] + 1.4, top[1] + 0.22, top[2] - 4]; return first[0] < top[0] && top[1] - first[1] < 8 ? [over, [first[0], over[1], over[2]]] : [over]; } // on a low roof the eaves of the inn are right under her: past them first
  const k = 1 - 3 / far, last: Place = [DECK[0] + right * k, top[1] + 0.22, DECK[2] + ahead * k], side = Math.sign((first[0] - last[0]) * ahead - (first[2] - last[2]) * right) || 1;
  return [last, [last[0] + side * ahead / far * 2.6, last[1], last[2] - side * right / far * 2.6]];
}
/** From the foot of the carrier to behind the inn, on the side where it lands, round the corner of the inn when that is in the way. `dive`: the same from the air, past what the carrier comes down along. `aboard`: how she is seen on the way, with the carrier too; `near`: behind the inn. */
export function roundInn(site: Site): { places: Place[]; dive: Place[]; aboard: Framing; near: Framing } {
  const { foot } = aboard(site), inn = innOf(site), at = (right: number, ahead: number): Place => [inn[0] + right, inn[1] + 0.3, inn[2] + ahead];
  /** Where the landing is higher than the inn, off its planks before she goes down. */
  const off = (places: Place[]): Place[] => { const [to] = places, far = Math.hypot(to[0] - foot[0], to[2] - foot[2]), k = far < 3 ? 1 : 2.4 / far; return foot[1] - to[1] > 0.3 ? [[foot[0] + (to[0] - foot[0]) * k, foot[1], foot[2] + (to[2] - foot[2]) * k], ...places] : places; };
  const left = [at(-2.75, Math.min(4.3, foot[2] - inn[2] - 2.7)), at(-2.75, -2.6)]; // where the landing is right beside, past its planks and its leaves before she goes down
  if (foot[0] < inn[0] - 0.4) return { places: off(left), dive: left, aboard: { turn: -1.3, tilt: 0.25, back: 8 }, near: { turn: -1.3, tilt: 0.25, back: 5.2 } }; // along its wall, seen from that side
  const right = foot[0] - inn[0], ahead = foot[2] - inn[2], straight = right >= 1.9 && right - 2.6 < 0.43 * ahead; // or she would leave the tower through one of its posts
  return { places: off(straight ? [at(2.6, 0)] : [at(2.6, Math.min(4.3, ahead)), at(2.6, 0)]), dive: [at(2.6, 0)], aboard: ABOARD, near: { turn: 0, tilt: 0.1, back: 5.2 } };
}

const smooth = (t: number) => t * t * (3 - 2 * t);
const EASE = { in: (t: number) => t * t, out: (t: number) => t * (2 - t), both: smooth };

/** `stills`: the last cue begun, and nothing between two of them. */
export function stagedAt(cues: Cue[], seconds: number, stills = false): Staged {
  const begun = Math.max(0, cues.findLastIndex(({ at }) => at <= seconds)), from = cues[begun], to = stills ? from : cues[begun + 1] ?? from;
  const gone = to === from ? 0 : Math.max(0, seconds - from.at) / (to.at - from.at), k = EASE[to.ease ?? 'both'](gone), mix = (a: number, b: number, by = k) => a + (b - a) * by;
  let first = begun;
  while (cues[first - 1]?.posture === from.posture) first--;
  return {
    place: from.place.map((v, axis) => mix(v, to.place[axis])) as Place, yaw: mix(from.yaw, to.yaw), posture: { name: from.posture, at: Math.max(0, seconds - cues[first].at) },
    view: { turn: mix(from.view.turn, to.view.turn), tilt: mix(from.view.tilt, to.view.tilt), back: mix(from.view.back, to.view.back) },
    door: mix(from.door ?? 0, to.door ?? 0), chair: mix(from.chair ?? 0, to.chair ?? 0), wave: from.wave === undefined || to.wave === undefined ? null : mix(from.wave, to.wave), long: 1, prop: mix(from.prop ?? 0, to.prop ?? 0),
    lift: mix(from.lift ?? 0, to.lift ?? 0, EASE[to.winch ?? to.ease ?? 'both'](gone)),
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
/** `first`: the gag of a kind of village, the first time she meets one. */
export type ExitVersion = Version | 'first';
const winks = (stage: number) => stage % 6 === 0; // the same picture at each reload
/** `seen`: exits already played on this device. `met`: so is this kind of village, or it has nothing of its own to show. */
export const exitVersion = ({ seen, stage, calm, met }: { seen: number; stage: number; calm: boolean; met: boolean }): ExitVersion => calm ? 'calm' : !seen ? 'long' : !met ? 'first' : winks(stage) ? 'wink' : seen < 4 ? 'short' : 'quick';
/** `seen`: long ones only. */
export const joinVersion = ({ seen, stage, morning, calm }: { seen: number; stage: number; morning: boolean; calm: boolean }): Version => calm ? 'calm' : morning && !seen ? 'long' : winks(stage) ? 'wink' : morning ? 'short' : 'quick';
