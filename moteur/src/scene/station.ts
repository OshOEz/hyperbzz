// The station: a place beside the line, where she leaves the tube and gets back in. The inn hangs under it.
import type { Line } from '../../../commun/line.ts';
import type { Place } from '../acts/act.ts';
import { poseAt, yawOf, type Pose } from '../camera.ts';

/** Where a flight halts, in metres along the line, and the name of the village: null at an inn of fortune. */
export type Halt = { s: number; name: string | null };
/** Metres from the halt to the axis of its station: what she takes to brake. */
export const BEFORE = 9;

/** The pose of a place of the station of the halt at `s`: along the line, then sideways on the level. Every object of the station stands there by this alone. */
export function placeAt(line: Line, s: number, [right, up, ahead]: Place): Pose {
  const pose = poseAt(line, s + BEFORE + ahead), yaw = yawOf(pose);
  return { ...pose, x: pose.x + right * Math.cos(yaw), y: pose.y + right * Math.sin(yaw), z: pose.z + up };
}
