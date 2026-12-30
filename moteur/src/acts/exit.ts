// The way out: she brakes, opens the door of the station and goes down to the inn. Data, read by `stagedAt`; the durations and the places are held by act.test.ts.
import type { Kind, Site } from '../../../commun/kinds.ts';
import { ASTERN, AXIS, DECK, INN, INSIDE, LEFT, LOW, RIDES, SEATED, WAY, aboard, before, between, brinks, byInn, flies, innOf, over, reaches, riding, roundInn, stops, turned, type Cue, type ExitVersion, type Ledge, type Place, type Version } from './act.ts';
import { GAGS } from './gags/index.ts';

const TOUCH: Place = [-2.6, 0, 0.7], HANDLE: Place = [-2.6, 0, 0.32], GIVES: Place = [-2.4, 0, 0.32], OUT_OF_THE_WAY: Place = [-2.12, 0, -0.1], BACKED: Place = [-2, 0, -1], OVER: Place = [-7.5, -2.9, -0.3];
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
const TABLES: Record<Version, Cue[]> = {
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
export const EXIT: Record<ExitVersion, Cue[]> = { ...TABLES, first: TABLES.short }; // without a village under her there is nothing to meet

/** The way out to the ledge of a tower: the table of today up to the platform, then out beside the station, over the village, and down on the ledge, where she turns to the void. */
function toLedge(all: Cue[], calm: boolean, ledge: Ledge): Cue[] {
  const { place, yaw, view } = ledge, lands = { place, yaw, view, posture: 'rest' as const, lift: 1 };
  if (calm) return all.map(cue => (cue.place === LOW ? { ...lands, at: cue.at, say: cue.say && 'act.exit.tower' } : cue));
  const door = all.slice(0, all.findIndex(({ place }) => place === ASTERN)), out = door.at(-1)!, near = before(ledge), leaves = { yaw: LEFT, posture: 'hover' as const, view: DOWN };
  const past: Cue[] = [], places = stops(ledge);
  for (const place of places) { const last = past.at(-1) ?? out; past.push({ ...leaves, at: last.at + flies(between(last.place, place)), place, ...(places.length > 1 && { ease: past.length ? 'out' : 'in' }) }); }
  const last = past.at(-1)!, there = last.at + flies(between(last.place, near)), way = turned(Math.atan2(last.place[0] - near[0], near[2] - last.place[2]), LEFT);
  door[door.length - 1] = { ...out, say: undefined }; // she says where she is once she is there
  return [...door, ...past, { at: there, place: near, yaw: way, posture: 'hover', view: { ...view, back: 13 }, lift: 1 }, { ...lands, at: there + 0.9, place: over(ledge), yaw: turned(yaw, way), posture: 'hover' }, { ...lands, at: there + 1.5, yaw: turned(yaw, way), say: 'act.exit.tower' }];
}

/** The way out above a village: the table of today up to the platform, then the way down, then how she sits, around the inn of the site. Without a way down, that very table. `first`: the gag of the kind, or the plain ride when it has none. */
export function exitOf(version: ExitVersion, site?: Site, kind?: Kind, ledge?: Ledge): Cue[] {
  const all = EXIT[version];
  if (ledge) return toLedge(all, version === 'calm', ledge);
  if (!site?.ride) return all;
  const { top, foot, high } = aboard(site), round = roundInn(site), down = (cue: Cue): Cue => ({ ...cue, lift: 1 }), there = (place: Place) => (place === INN ? innOf(site) : byInn(site, place));
  if (version === 'calm') return all.map(cue => (cue.place === LOW ? { ...down(cue), place: there(LOW), say: cue.say && 'act.exit.at' } : cue));
  const from = all.findIndex(({ place }) => place === ASTERN), door = all.slice(0, from), last = all.slice(from + 1), out = door.at(-1)!.at, stands = { yaw: 2.6, posture: 'hover' as const, view: round.aboard }, way: Cue[] = [];
  door[from - 1] = { ...door[from - 1], say: undefined }; // she is not outside, under the station: she goes down to it
  /** From where she is down there to behind the inn. */
  const around = (at: number, places: Place[]) => { for (const place of places) { at += flies(between(way.at(-1)!.place, place)); way.push(down({ ...stands, at, place })); } return at; };
  let at: number;
  if (version === 'quick') { // she dives from the platform, and the carrier comes after her, empty
    const [first, ...others] = round.dive, late = flies(between(first, others[0] ?? there(LOW)));
    at = out;
    for (const place of brinks(site)) { at += Math.max(0.45, flies(between(way.at(-1)?.place ?? DECK, place))); way.push({ ...stands, at, place }); } // a moment over the void, then down
    way.at(-1)!.say = 'act.exit.ride';
    const lasts = RIDES.dive(between(way.at(-1)!.place, first)); at += lasts;
    way.push(
      { ...stands, at, place: first, ride: true, lift: lasts / (lasts + late), winch: 'in', say: 'act.exit.at' });
    at = around(at, others);
  } else {
    const gag = version === 'first' && kind ? GAGS[kind]?.(site, out) : undefined, begins = out + reaches(top);
    at = gag?.landed ?? begins + RIDES.ride(high);
    way.push(...gag?.way ?? [
      { ...stands, at: begins, place: top, posture: riding(kind), say: 'act.exit.ride' },
      { ...stands, at, place: foot, ride: true as const, lift: 1, say: 'act.exit.at' }]);
    at = around(at, round.places);
  }
  const late = at + flies(between(way.at(-1)!.place, there(LOW))) - last[0].at;
  return [...door, ...way, ...last.map((cue, i) => down({ ...cue, at: cue.at + late, place: there(cue.place), view: i ? cue.view : round.near }))];
}
