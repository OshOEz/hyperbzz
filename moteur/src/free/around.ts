// Where she may fly freely, and from where: around a halt, a village of ours or the plateau. Pure, and no list to keep: a village set down in a decor.json has all of it.
import { gridConvergence, type Line } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { zoneAround } from '../../../commun/zone.ts';
import { AXIS, LOW, byInn, innOf } from '../acts/act.ts';
import { DECORS } from '../build/decor.ts';
import { perchOf, type Perch } from '../scene/perch.ts';
import { placeAt, type Halt } from '../scene/station.ts';
import { CEILING } from './pilot.ts';

/** `start`: where she rests, and comes back to. `off`: where her take-off leads, in Lambert-93 metres and altitude; without it she is in the air at once. `perch`: how she stands on the ledge of a tower, and is seen there. `station`: the one of the halt, and `axis` where it is, for the ceiling. `home`: what the arrow calls the place to come back to; without it nothing brings her back. `margin`: see `Below`. */
export type Around = Plateau & { off?: { x: number; y: number; z: number }; perch?: Perch; station?: Halt; axis?: { x: number; y: number; z: number }; home?: 'tower' | 'inn'; margin?: number };
const ABOVE = 15;        // metres over a station that the ceiling lets her go
const OUT = 6, UP = 1.5; // metres: how far and how high the take-off from a ledge leads
const NEAR = 6;          // metres: the U-turn of a village, so near the edge that she meets it first, as a bee meets a window

/** Metres above the ground that she may climb there: over the station, or at Cavaillon she could not climb back to it. */
export const ceilingOf = ({ axis }: Around, heightAt: (x: number, y: number) => number): number => (axis ? Math.max(CEILING, axis.z + ABOVE - heightAt(axis.x, axis.y)) : CEILING);

/** On the ledge, and off it. */
export function overPerch(perch: Perch): Pick<Around, 'start' | 'off' | 'perch' | 'home'> {
  const { x, y, z, heading } = perch.pose, way = (heading - gridConvergence(x, y)) * Math.PI / 180;
  return { start: { x, y, z, heading }, off: { x: x + OUT * Math.sin(way), y: y + OUT * Math.cos(way), z: z + UP }, perch, home: 'tower' };
}

/** Around a village of ours, wherever it stands. Null without a zone. */
export function aroundPerch(tiles: ReadonlySet<string>, perch: Perch): Around | null {
  const zone = zoneAround(tiles, perch.pose.x, perch.pose.y);
  return zone && { ...zone, ...overPerch(perch), margin: NEAR };
}

/** Around the village of a halt, or the first one of a style, as an address names it. Null when there is none, or when these tiles do not hold it. */
export function aroundVillage(tiles: ReadonlySet<string>, asked: string): Around | null {
  const decor = DECORS.find(({ halt }) => halt === asked) ?? DECORS.find(({ style }) => style === asked), perch = decor && perchOf(decor);
  return perch ? aroundPerch(tiles, perch) : null;
}

/** Around the station of a halt: from the ledge of its tower, or from her chair at the inn by the way she came to it. */
export function aroundHalt(line: Line, tiles: ReadonlySet<string>, halt: Halt): Around | null {
  const { x, y, z } = placeAt(line, halt.s, innOf(halt.site)), off = placeAt(line, halt.s, halt.site ? byInn(halt.site, LOW) : LOW), { perch } = halt, zone = zoneAround(tiles, perch?.pose.x ?? x, perch?.pose.y ?? y);
  const heading = (Math.atan2(off.x - x, off.y - y) * 180 / Math.PI + gridConvergence(x, y) + 360) % 360;
  return zone && { ...zone, start: { x, y, z, heading }, off: { x: off.x, y: off.y, z: off.z }, station: halt, axis: placeAt(line, halt.s, AXIS), home: 'inn', margin: NEAR, ...(perch && overPerch(perch)) };
}
