// A suitcase ready for two years, so full that its sides swell and a sock sticks out, covered with stickers of the places it has not seen. Its front looks to +z.
import { SphereGeometry } from 'three';
import { cord, paint, plate, sheet } from '../formes.mjs';

const W = 0.5, H = 0.37, D = 0.2, bend = (x, power) => Math.sign(x) * Math.abs(x) ** power;
/** Square seen from the front, round seen from the side. */
function shell() {
  const shape = new SphereGeometry(1, 20, 10).rotateX(Math.PI / 2), { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)], out = Math.hypot(x, y) || 1;
    position.setXYZ(i, W * bend(x / out, 0.45) * out ** 0.55, H * bend(y / out, 0.45) * out ** 0.55, D * bend(z, 0.8));
  }
  return paint(shape, 'teal', 60);
}
const domed = (x, y) => D * (1 - ((x / W) ** 4 + (y / H) ** 4) ** 0.9) ** 0.42;
const around = (sides, at) => Array.from({ length: sides }, (_, i) => at(i / sides * 2 * Math.PI, i));
const round = (r, sides = 12, tall = r) => around(sides, (a) => [r * Math.cos(a), tall * Math.sin(a)]);
const star = (r, points) => around(points * 2, (a, i) => [Math.cos(a), Math.sin(a)].map((k) => k * r * (i % 2 ? 0.66 : 1)));
const heart = (r) => around(16, (t) => [-r * Math.sin(t) ** 3, r / 16 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t) + 1)]);
/** What is stuck on the front, around (x, y): an outline, `base` above the shell. */
const sticker = (x, y, turn, outline, colour, base = 0) => paint(sheet(outline.length, 2, (u, v) => {
  const middle = [0, 1].map((k) => outline.reduce((sum, p) => sum + p[k], 0) / outline.length), corner = outline[Math.round(u * outline.length) % outline.length], [out, high] = [[1, -0.01], [0.93, 0.02], [0, 0.02]][Math.round(v * 2)];
  const [a, b] = middle.map((m, k) => m + (corner[k] - m) * out), [px, py] = [x + a * Math.cos(turn) - b * Math.sin(turn), y + a * Math.sin(turn) + b * Math.cos(turn)];
  return [px, py, domed(px, py) + base + high];
}), colour, 50);
const moved = (outline, x, y) => outline.map(([a, b]) => [a + x, b + y]);
const EDGE = [[-W, -H + 0.12], [-W + 0.12, -H], [W - 0.12, -H], [W, -H + 0.12], [W, H - 0.12], [W - 0.12, H], [-W + 0.12, H], [-W, H - 0.12]].map(([x, y]) => [x * 1.02, y * 1.03]);

export default () => [
  shell(),
  paint(plate(EDGE, 0.09, 0.02, { steps: 1 }), 'brown', 50),
  paint(cord([[-0.22, 0.36, 0], [-0.2, 0.47, 0], [0, 0.49, 0], [0.2, 0.47, 0], [0.22, 0.36, 0]], 0.035, { steps: 8 }), 'brown', 80),
  paint(cord([[-0.44, 0.27, 0.03], [-0.56, 0.27, 0.05], [-0.62, 0.17, 0.05], [-0.61, 0.05, 0.05], [-0.66, 0.0, 0.05], [-0.72, -0.01, 0.05]], 0.055, { steps: 7 }), (p) => (p.x < -0.645 ? 'coral' : 'cream'), 80),
  sticker(-0.25, 0.14, 0, round(0.15), 'white'), sticker(-0.25, 0.14, 0, star(0.135, 8), 'honey', 0.015), sticker(-0.25, 0.14, 0, round(0.066, 8), 'flame', 0.03),
  sticker(-0.2, -0.19, 0.25, heart(0.16), 'white'), sticker(-0.2, -0.19, 0.25, heart(0.12), 'coral', 0.015),
  sticker(0.16, 0.1, -0.12, round(0.2, 12, 0.17), 'white'),
  ...[0, 0.085].map((x) => sticker(0.16, 0.1, -0.12, moved(round(0.046, 6, 0.065), x, 0.085), 'sky', 0.015)),
  sticker(0.16, 0.1, -0.12, moved(round(0.15, 10, 0.095), 0, -0.035), 'honey', 0.03),
  ...[0, 0.075].map((x) => sticker(0.16, 0.1, -0.12, moved([[-0.018, -0.068], [0.018, -0.068], [0.018, 0.068], [-0.018, 0.068]], x, -0.035), 'brown', 0.045)),
  sticker(0.16, 0.1, -0.12, moved(round(0.024, 5), -0.085, -0.02), 'brown', 0.045),
  sticker(0.19, -0.21, 0.1, round(0.13), 'flame'), sticker(0.19, -0.21, 0.1, [[-0.11, -0.07], [0.11, -0.07], [0.01, 0.1]], 'navy', 0.015), sticker(0.2, -0.155, 0.1, [[-0.042, -0.025], [0.042, -0.025], [0, 0.05]], 'white', 0.03),
];
