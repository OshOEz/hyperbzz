// A windsock on the end of her sting, full of wind, with a plaster on it: she measures the wind by falling. It streams out along y, and z is up as she flies.
import { SphereGeometry } from 'three';
import { cord, lathe, paint, sheet, strip } from '../formes.mjs';

const MOUTH = 0.24, LONG = 0.95, STRIPES = 5, SIDES = 12;
/** Where the cloth is: `t` along it, `turn` around it from above, `out` over it. Each stripe is a puff. It swings to her left, so that the game sees its side. */
function cloth(t, turn, out = 0) {
  const r = 0.235 - 0.085 * t + 0.022 * Math.abs(Math.sin(t * STRIPES * Math.PI)) + out;
  return [0.22 * t * t + r * Math.sin(turn), MOUTH + LONG * t, 0.13 * t * t + 0.035 * Math.sin(t * 6.5) + r * Math.cos(turn)];
}
const hem = (t) => Array.from({ length: 8 }, (_, i) => cloth(t, -i * Math.PI / 4));
const AT = [0.42, -0.85];
const plaster = (tilt, high) => sheet(12, 3, (u, v) => {
  const [out, up] = [[1, -0.02], [1, 0.6 * high], [0.85, high], [0, high]][Math.round(v * 3)], [x, y] = strip(0.32, 0.12)(u % 1 * 2 * Math.PI).map((k) => k * out), [c, s] = [Math.cos(tilt), Math.sin(tilt)];
  return cloth(AT[0] + (x * s + y * c) / LONG, AT[1] + (x * c - y * s) / 0.22, up);
});

export default () => [
  paint(sheet(SIDES, STRIPES * 2, (u, v) => cloth(v, u * 2 * Math.PI)), (p) => (Math.floor((p.y - MOUTH) / LONG * STRIPES) % 2 ? 'white' : 'coral'), 60),
  paint(cord(hem(0), 0.032, { closed: true, steps: 14, sides: 5 }), 'steel', 80),
  paint(cord(hem(1), 0.022, { closed: true, steps: 10, sides: 5 }), 'coral', 80),
  paint(lathe([[0, -0.14], [0.085, -0.14], [0.1, -0.1], [0.09, 0.08], [0.05, 0.11], [0, 0.11]], 9), 'navy'), // her sting goes into it
  ...[0, 1, 2].map((i) => paint(cord([[0, 0.04, 0.06], [0, 0.14, 0.15], [0, MOUTH, 0.235]], 0.02, { steps: 2, sides: 5 }).rotateY(i * 2 * Math.PI / 3 + Math.PI), 'steel', 80)),
  paint(plaster(0.8, 0.035), 'cream', 60), paint(plaster(-0.8, 0.055), 'cream', 60),
  paint(new SphereGeometry(0.045, 7, 4).translate(...cloth(...AT, 0.035)), 'pink', 80),
];
