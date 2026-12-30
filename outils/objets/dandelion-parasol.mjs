// A dandelion clock for a parasol, with the crook of an umbrella. She has just sneezed: two of its seeds are gone, and one is still leaving. It stands along y.
import { Quaternion, SphereGeometry, Vector3 } from 'three';
import { allAround, cord, paint, sheet } from '../formes.mjs';

const UP = new Vector3(0, 1, 0), HEART = [0.05, 0.98, 0], COUNT = 28, POINTS = 6, GONE = new Vector3(-0.62, 0.72, 0.3).normalize();
/** A star of thick down on its stalk, along y. */
function seed(from, to, size) {
  const tuft = sheet(POINTS * 2, 2, (u, v) => { const i = Math.round(u * POINTS * 2) % (POINTS * 2), a = i / POINTS * Math.PI, [r, y] = [[0, to - 0.055], [i % 2 ? 0.58 * size : size, to + 0.02], [0, to + 0.035]][Math.round(v * 2)]; return [r * Math.sin(a), y, r * Math.cos(a)]; });
  return [paint(tuft, 'white', 80), paint(cord([[0, from, 0], [0, to - 0.03, 0]], 0.02, { steps: 1, sides: 3 }), 'cream', 80)];
}
const turned = (parts, way, from) => parts.map((part) => part.applyQuaternion(new Quaternion().setFromUnitVectors(UP, way)).translate(...from));
/** The last ones, below, would be in the stem, and the two nearest to the sneeze are gone. */
const WAYS = allAround(COUNT).filter((way) => way.y > -0.93).sort((a, b) => a.distanceTo(GONE) - b.distanceTo(GONE)).slice(2);

export default () => [
  paint(cord([[0, -0.2, 0], [-0.02, 0.2, 0], [0, 0.6, 0], HEART], 0.04, { steps: 4, sides: 6 }), 'leaf', 80),
  paint(cord([[0, -0.19, 0], [0, -0.34, 0], [-0.09, -0.43, 0], [-0.18, -0.34, 0], [-0.18, -0.29, 0]], 0.04, { steps: 7, sides: 6 }), 'leaf', 80),
  paint(new SphereGeometry(0.1, 8, 5).translate(...HEART), 'bark', 80),
  ...WAYS.flatMap((way) => turned(seed(0.06, 0.37, 0.14), way, HEART)),
  ...turned(seed(0.16, 0.37, 0.14), new Vector3(-0.5, 0.85, 0.2).normalize(), GONE.clone().multiplyScalar(0.27).add(new Vector3(...HEART)).toArray()),
];
