// The small flat place near the top of the tower of a village of ours, where she lands, rests and takes off (OshOEz, 2026-12-29). Pure: the scene, the acts, the free flight and the tests share it.
import { spotAt, type Decor } from '../../../commun/decor.ts';
import { gridConvergence } from '../../../commun/line.ts';
import { SEATED, STANDS, type Framing } from '../acts/act.ts';
import { yawAt } from '../build/decor.ts';
import { STYLES } from '../build/styles.ts';
import { ALONG, BACK as NEAR, type Pose } from '../camera.ts';

/** `pose`: standing there, her nose to the void. `view`: from there, she in front and the middle of the village behind her. `rise`: that of its ledge. */
export type Perch = { pose: Pose; view: Framing; rise?: number };
const rad = Math.PI / 180, turned = (degrees: number) => (degrees % 360 + 360) % 360;
/** Metres back, and radians above her, choix de l'agent: from there nothing of the villages hides her, on a phone nor on a desktop (perch.test.ts). The view is as level as that allows, for the land and the sky behind her; it looks down no more than it takes to keep a village that lies deep under her in the picture, `UNDER` its own depth. */
const BACK = 9, LEVEL = 0.42, STEEP = 0.65, UNDER = 0.12;

/** Null when no piece of the village has a ledge. Its tower needs an `up` and the village a `land`: without them its height would hang on the tile. */
export function perchOf(decor: Decor): Perch | null {
  const { pieces } = STYLES[decor.style], tower = decor.pieces.find(({ name }) => pieces[name].ledge);
  if (!tower || tower.up === undefined || !decor.land) return null;
  const { at: [right, up, front], way, rise } = pieces[tower.name].ledge!, { scale = 1 } = tower, [wide, high, deep] = typeof scale === 'number' ? [scale, scale, scale] : scale;
  const yaw = yawAt(decor, tower.turn), cos = Math.cos(yaw), sin = Math.sin(yaw), [e, n] = spotAt(decor, tower.at), a = right * wide, b = front * deep;
  const x = e + a * cos + b * sin, y = n - b * cos + a * sin, convergence = gridConvergence(x, y), heading = turned(180 - yaw / rad - way + convergence);
  const village = turned(Math.atan2(decor.x - x, decor.y - y) / rad + convergence), aside = turned(village - heading + 180) - 180; // degrees to her right
  const z = decor.land.z + tower.up + up * high + STANDS, depth = Math.atan2(z - decor.land.z - 2, Math.hypot(decor.x - x, decor.y - y));
  return { pose: { x, y, z, heading, pitch: 0, bank: 0 }, view: { turn: -aside * rad - ALONG.side, tilt: Math.min(STEEP, Math.max(LEVEL, depth - UNDER)) - ALONG.tilt, back: BACK }, ...(rise && { rise }) };
}

/** There, how far she is turned from straight back, as in scene.ts, and the view of her. `dressing`: the trunk is open, so she turns to the view, as on her chair, and it comes near, from the same side: from any other it could go into the tower. */
export const standsOn = (view: Framing, dressing = false): { facing: number; view: Framing } => (dressing ? { facing: SEATED - Math.PI + view.turn, view: { ...view, back: NEAR } } : { facing: Math.PI, view });
