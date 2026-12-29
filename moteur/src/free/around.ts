// Where she may fly freely, and from where: around a village of ours or the plateau. Pure, and no list to keep: a village set down in a decor.json has all of it.
import { gridConvergence } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { zoneAround } from '../../../commun/zone.ts';
import type { Perch } from '../scene/perch.ts';

/** `start`: where she rests. `off`: where her take-off leads, in Lambert-93 metres and altitude; without it she is in the air at once. `perch`: how she stands on the ledge of a tower, and is seen there. */
export type Around = Plateau & { off?: { x: number; y: number; z: number }; perch?: Perch };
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
