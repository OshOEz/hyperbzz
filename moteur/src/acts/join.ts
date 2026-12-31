// The way back: she gets up from her chair, flies to the door, and the tube takes her. Data, read by `stagedAt`; the durations and the places are held by act.test.ts.
import type { Kind, Site } from '../../../commun/kinds.ts';
import { ASTERN, AXIS, INN, INSIDE, LOW, RIDES, RIGHT, ROUND, SEATED, WAY, aboard, before, between, byInn, flies, innOf, over, riding, roundInn, stops, turned, type Cue, type Ledge, type Place, type Version } from './act.ts';

const DOORSTEP: Place = [-3.98, 0.1, 1.2], HANDS_ON: Place = [-3.85, 0.1, 1.2], GIVES: Place = [-3.62, 0.1, 1.2], THROUGH: Place = [-3.1, 0.08, 1.25];
// From outside, the back of the plate is read over her shoulder; when she is proud, from her side, or her chest would be hidden. The view stays on that side until the tube takes her: from behind, her head would hide her antennas.
const ASIDE = { turn: 0.5, tilt: -0.15, back: 5 }, FACE = { turn: 0, tilt: -0.15, back: 5 }, RISE = { turn: 0, tilt: 0.2, back: 6 }, PROFILE = { turn: -0.82, tilt: 0, back: 5 }, PLATE = { turn: -1.1, tilt: 0.05, back: 5.5 }, IN = { turn: -1.7, tilt: -0.12, back: 5 };
const seat = (at: number, posture: Cue['posture'], chair = 0): Cue => ({ at, place: INN, yaw: SEATED, posture, view: FACE, chair });
const step = (at: number, posture: Cue['posture'], place = DOORSTEP): Cue => ({ at, place, yaw: RIGHT, posture, view: PLATE });
/** `posture`: how she comes to the door, with her hands already out unless she reads the plate first. */
const rise = (at: number, low: number, astern: number, there: number, posture: Cue['posture'] = 'push'): Cue[] => [
  { ...seat(at, 'hover'), say: 'act.join.rise' },
  { at: low, place: LOW, yaw: 4, posture: 'hover', view: RISE, ease: 'in' },
  { at: astern, place: ASTERN, yaw: RIGHT, posture, view: posture === 'push' ? PLATE : PROFILE, ease: 'out' },
  posture === 'push' ? step(there, 'push', HANDS_ON) : { ...step(there, 'proud'), view: PROFILE }];
/** It gives under her hands, then flies open before her. Her antennas already point where the tube will take her. */
const enter = (gives: number, inside: number, axis: number, taken: number): Cue[] => [
  { ...step(gives, 'push', GIVES), door: 0.1, ease: 'in', say: 'act.join.in' },
  { ...step((gives + inside) / 2, 'hover', THROUGH), door: 0.8, ease: 'out' },
  { at: inside, place: INSIDE, yaw: RIGHT, posture: 'taken', view: IN, door: 1 },
  { at: axis, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, door: 0.6, ease: 'out', wave: -8 },
  { at: taken, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, ease: 'in', wave: 20, say: 'act.join.gone' }];
/** The chair goes over with her, hangs there a moment, and falls back on its feet. From the side, or nobody would see it lean. */
const topple: Cue[] = [seat(1.2, 'stretch'), ...[seat(1.4, 'stretch'), seat(1.7, 'stretch', 0.17), seat(1.85, 'stretch', 0.17), { ...seat(2.05, 'stretch'), ease: 'in' as const }].map(cue => ({ ...cue, view: ASIDE }))];
export const JOIN: Record<Version, Cue[]> = {
  // On this side the plate says "push": she reads it, nods, is proud of it for a moment, and the door opens under her hands.
  long: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, seat(2.2, 'glance'), ...rise(3.2, 3.6, 3.95, 4.3, 'hover'), { ...step(5.25, 'push'), view: PROFILE }, step(5.6, 'push', HANDS_ON), ...enter(5.75, 6.07, 6.37, 6.8)],
  wink: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, ...rise(2.2, 2.6, 3, 3.4), ...enter(3.55, 3.87, 4.17, 4.4)],
  short: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...rise(1.2, 1.6, 2, 2.4), ...enter(2.55, 2.87, 3.17, 3.4)],
  quick: [...rise(0, 0.4, 0.8, 1.2), ...enter(1.35, 1.67, 1.97, 2.2)],
  calm: [
    { at: 0, place: DOORSTEP, yaw: RIGHT, posture: 'hover', view: PLATE, say: 'act.join.rise' },
    { at: 1.2, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.in' },
    { at: 2.4, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.gone' }],
};
/** From the ledge of a tower: she stretches there for `stretches` seconds, without a chair to tip over, then flies to the door, by the way she came. */
function fromLedge(all: Cue[], stretches: number, ledge: Ledge): Cue[] {
  const { place, view } = ledge, yaw = turned(ledge.yaw, RIGHT), way = stops(ledge).reverse(), at = all.findIndex(({ place }) => place === ASTERN) + (way.includes(ASTERN) ? 0 : 1); // the table has its own cue there
  const stands: Cue = { at: 0, place, yaw, view, posture: 'stretch', lift: 1, say: 'act.join.up' }, past: Cue[] = [{ ...stands, at: stretches + 1.3, place: before(ledge), posture: 'hover', say: undefined }];
  for (const place of way) if (place !== ASTERN) { const last = past.at(-1)!; past.push({ at: last.at + flies(between(last.place, place)), place, yaw: RIGHT, posture: 'hover', view: RISE, lift: 1 }); }
  const late = past.at(-1)!.at + flies(between(past.at(-1)!.place, all[at].place)) - all[at].at;
  return [...(stretches ? [stands] : []), { ...stands, at: stretches, posture: 'hover', say: 'act.join.rise' }, { ...stands, at: stretches + 0.5, place: over(ledge), posture: 'hover', say: undefined }, ...past, ...all.slice(at).map((cue, i) => ({ ...cue, at: cue.at + late, ...(!i && { ease: undefined }) }))];
}
/** The way back above a village: the table of today, with the way up in the place of the climb. Without a way up, that very table. */
export function joinOf(version: Version, site?: Site, kind?: Kind, ledge?: Ledge): Cue[] {
  const all = JOIN[version];
  if (ledge && version !== 'calm') return fromLedge(all, version === 'quick' ? 0 : 1.2, ledge);
  if (!site?.ride || version === 'calm') return all;
  const { top, foot, high } = aboard(site), round = roundInn(site), at = all.findIndex(({ place }) => place === LOW), low: Cue = { ...all[at], yaw: 3.5, place: byInn(site, LOW), view: round.near, lift: 1 }; // she faces the view all the way up, and turns to the platform
  const stands = { yaw: 3.5, posture: 'hover' as const, view: round.aboard }, way = [low];
  for (const place of [...[...round.places].reverse(), foot]) way.push({ ...stands, at: way.at(-1)!.at + 0.85 * flies(between(way.at(-1)!.place, place)), place, lift: 1 });
  const lands = way.pop()!, up = lands.at + (version === 'quick' ? RIDES.rush : RIDES.climb)(high), late = up + Math.max(0.45, flies(between(top, all[at + 2].place))) - all[at + 2].at;
  return [
    ...all.slice(0, at).map(cue => ({ ...cue, place: innOf(site), lift: 1 })), ...way,
    { ...lands, posture: riding(kind), say: 'act.join.ride' },
    { ...stands, yaw: RIGHT, at: up, place: top, posture: all[at + 1].posture, ride: true },
    ...all.slice(at + 2).map(cue => ({ ...cue, at: cue.at + late }))];
}
/** The same when she has her cup in her hand: she flicks it on to the table first, seen as she was seen on her chair. */
export const withCup = (cues: Cue[]): Cue[] => [{ ...seat(0, 'put'), place: cues[0].place, lift: cues[0].lift, view: WAY }, ...cues.map(cue => ({ ...cue, at: cue.at + 0.5 }))];
/** Seconds that the tube takes to bring her to where she truly is, after the last cue. */
export const PULL: Record<Version, number> = { long: 2.1, wink: 1.2, short: 1.2, quick: 1.2, calm: 0 };
