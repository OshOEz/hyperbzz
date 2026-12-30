// The key of a clockwork toy. It goes into her back along y; its wings are in the plane of x and y.
import { Path, Shape } from 'three';
import { lathe, paint, plate } from '../formes.mjs';

const X = 0.2, Y = 0.47, R = 0.18, OPEN = 0.9; // the middle of a wing, its size, and the angle where it joins the other
function wings() {
  const outline = new Shape().absarc(-X, Y, R, OPEN, 2 * Math.PI - OPEN).absarc(X, Y, R, Math.PI + OPEN, 3 * Math.PI - OPEN);
  return paint(plate(outline, 0.13, 0.035, { holes: [-1, 1].map((side) => new Path().absarc(side * (X + 0.005), Y, 0.055, 0, 2 * Math.PI, true)), curve: 7 }), (p) => ([-1, 1].some((side) => Math.hypot(p.x - side * (X + 0.005), p.y - Y) < 0.088) && Math.abs(p.z) < 0.062 ? 'bronze' : 'brass'), 40);
}
export default () => [
  wings(),
  paint(lathe([[0.05, 0.08], [0.05, 0.28], [0.085, 0.3], [0.085, 0.345], [0.05, 0.37]], 10), 'brass'),
  paint(lathe([[0, -0.06], [0.15, -0.06], [0.16, 0.03], [0.14, 0.06], [0.08, 0.065], [0.075, 0.1], [0, 0.1]], 14), 'bronze'),
];
