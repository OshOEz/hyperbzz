// The kite of the postwoman of the beaches, kept on a short string: it has caught a letter in its tail. Her hand is on the origin, and +z looks at the player.
import { ConeGeometry, SphereGeometry } from 'three';
import { cord, lathe, paint, plate, sheet } from '../formes.mjs';

const [WIDE, HIGH, LOW] = [0.36, 0.36, 0.66], AT = [-0.62, 0.42, 0.05];
const TIPS = [[1, 0], [0, 1], [-1, 0], [0, -1]];
/** A place on the sail: `turn` around it, a tip at each quarter, and `out` from its middle. The wind of her flight swells it towards the player. */
function sail(turn, out, z = 0) {
  const at = turn % 1 * 4, i = Math.floor(at), [x, y] = TIPS[i].map((k, axis) => (k + (TIPS[(i + 1) % 4][axis] - k) * (at - i)) * out);
  return [x * WIDE, y * (y > 0 ? HIGH : LOW), z + 0.15 * (1 - out ** 2)];
}
const cloth = () => sheet(12, 5, (u, v) => sail(u, ...[[0, -0.02], [0.55, -0.02], [1, -0.02], [1, 0.02], [0.55, 0.02], [0, 0.02]][Math.round(v * 5)]));
const tilted = (part) => part.rotateZ(0.3).translate(...AT);
const TIP = [0, 0.25, 0.5, 0.75].map((turn) => sail(turn, 1));
const bow = (x, y, turn, colour) => [
  ...[-1, 1].map((side) => paint(new ConeGeometry(0.105, 0.19, 7).scale(1, 1, 0.55).rotateZ(side * Math.PI / 2).translate(side * 0.1, 0, 0).rotateZ(turn).translate(x, y, 0.02), colour, 50)),
  paint(new SphereGeometry(0.058, 7, 5).translate(x, y, 0.02), 'white', 80),
];
const TAIL = [[-0.42, -0.2, 0.05], [-0.35, -0.32, 0.02], [-0.44, -0.48, 0], [-0.36, -0.64, 0], [-0.46, -0.82, 0]];
const letter = () => [
  paint(plate([[-0.15, -0.1], [0.15, -0.1], [0.15, 0.1], [-0.15, 0.1]], 0.06, 0.015, { steps: 1 }), 'white'),
  paint(plate([[-0.13, 0.085], [0, -0.03], [0.13, 0.085]], 0.09, 0.012, { steps: 1 }), 'milk'),
  paint(new SphereGeometry(0.036, 7, 4).scale(1, 1, 0.7).translate(0, -0.015, 0.045), 'coral', 80),
];

export default () => [
  tilted(paint(cloth(), (p) => (p.x * p.y > 0 ? 'coral' : 'white'), 60)),
  ...TIP.flatMap((tip, i) => [
    paint(tilted(cord([tip, TIP[(i + 1) % 4]], 0.028, { steps: 1, sides: 5 })), 'navy', 80),
    paint(tilted(new SphereGeometry(0.045, 6, 4).translate(...tip)), 'navy', 80),
  ]),
  paint(cord(TAIL, 0.022, { steps: 14, sides: 5 }), 'navy', 80),
  ...bow(-0.36, -0.32, 0.3, 'honey'), ...bow(-0.42, -0.56, -0.25, 'coral'),
  ...letter().map((part) => part.scale(1.15, 1.15, 1.15).rotateZ(-0.25).translate(-0.47, -0.84, 0)),
  paint(cord([[0, 0.33, 0], [-0.25, 0.3, -0.04], [-0.62, 0.42, 0.17]], 0.02, { steps: 5, sides: 5 }), 'navy', 80),
  paint(lathe([[0, -0.38], [0.08, -0.38], [0.09, -0.33], [0.05, -0.29], [0.05, 0.26], [0.09, 0.27], [0.11, 0.33], [0.09, 0.39], [0.05, 0.4], [0.05, 0.45], [0, 0.46]], 9), (p) => (p.y > 0.268 && p.y < 0.392 ? 'navy' : 'cork')), // what the string is wound on
];
