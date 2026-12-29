// Where she may fly freely, and from where: around a halt, a village of ours or the plateau. Pure, and no list to keep: a village set down in a decor.json has all of it.
import { gridConvergence, type Line } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { zoneAround } from '../../../commun/zone.ts';
import { LOW, byInn, innOf } from '../acts/act.ts';
import type { Perch } from '../scene/perch.ts';
import { placeAt, type Halt } from '../scene/station.ts';

/** `start`: where she rests. `off`: where her take-off leads, in Lambert-93 metres and altitude; without it she is in the air at once. `perch`: how she stands on the ledge of a tower, and is seen there. `station`: the one of the halt. */
export type Around = Plateau & { off?: { x: number; y: number; z: number }; perch?: Perch; station?: Halt };
const OUT = 6, UP = 1.5; // metres: how far and how high the take-off from a ledge leads

/** On the ledge, and off it. */
export function overPerch(perch: Perch): Pick<Around, 'start' | 'off' | 'perch'> {
  const { x, y, z, heading } = perch.pose, way = (heading - gridConvergence(x, y)) * Math.PI / 180;
  return { start: { x, y, z, heading }, off: { x: x + OUT * Math.sin(way), y: y + OUT * Math.cos(way), z: z + UP }, perch };
}

/** Around a village of ours, wherever it stands. Null without a zone. */
export function aroundPerch(tiles: ReadonlySet<string>, perch: Perch): Around | null {
  const zone = zoneAround(tiles, perch.pose.x, perch.pose.y);
  return zone && { ...zone, ...overPerch(perch) };
}

/** Around the station of a halt, from her chair at the inn, by the way she came to it. */
export function aroundHalt(line: Line, tiles: ReadonlySet<string>, halt: Halt): Around | null {
  const { x, y, z } = placeAt(line, halt.s, innOf(halt.site)), off = placeAt(line, halt.s, halt.site ? byInn(halt.site, LOW) : LOW), zone = zoneAround(tiles, x, y);
  const heading = (Math.atan2(off.x - x, off.y - y) * 180 / Math.PI + gridConvergence(x, y) + 360) % 360;
  return zone && { ...zone, start: { x, y, z, heading }, off: { x: off.x, y: off.y, z: off.z }, station: halt };
}
