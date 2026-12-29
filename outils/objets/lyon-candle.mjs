// The window candle of the 8th of December: painted glass with thick flutes, wax that runs over, and a flame.
import { SphereGeometry } from 'three';
import { cord, lathe, paint } from '../formes.mjs';

const FLUTES = 8, SIDES = FLUTES * 4;
function glass() {
  const shape = lathe([[0, 0], [0.17, 0], [0.19, 0.025], [0.21, 0.08], [0.238, 0.34], [0.232, 0.4], [0.235, 0.425], [0.215, 0.44], [0.19, 0.41]], SIDES), { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)], flute = Math.abs(Math.sin(Math.atan2(x, z) * FLUTES / 2)), swell = y > 0.02 && y < 0.35 ? 0.88 + 0.2 * flute : 1;
    position.setXYZ(i, x * swell, y, z * swell);
  }
  return paint(shape, (p) => (p.y > 0.4 ? 'lilac' : p.y > 0.09 && p.y < 0.34 && [0, 3].includes(Math.floor((Math.atan2(p.x, p.z) / (2 * Math.PI) + 1) * SIDES) % 4) ? 'violet' : 'lavender'), 60);
}
const drip = (turn, low, r) => [cord([[0, 0.4, 0.15], [0, 0.45, 0.205], [0, 0.43, 0.25], [0, low, 0.255]], r, { steps: 5, sides: 5 }), new SphereGeometry(r * 1.2, 7, 5).scale(1, 1.4, 1).translate(0, low, 0.252)].map((part) => paint(part.rotateY(turn), 'cream', 80));
/** A flame that leans: the higher, the more. */
function flame() {
  const shape = lathe([[0, 0.46], [0.07, 0.49], [0.105, 0.55], [0.108, 0.61], [0.085, 0.68], [0.052, 0.75], [0.022, 0.81], [0, 0.85]], 10), { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) position.setX(i, position.getX(i) + 0.9 * Math.max(0, position.getY(i) - 0.55) ** 2 - 0.25 * Math.max(0, position.getY(i) - 0.55));
  return paint(shape, (p) => (p.y < 0.6 ? 'flame' : 'honey'), 60);
}

export default () => [
  glass(),
  paint(lathe([[0.2, 0.38], [0.12, 0.405], [0.07, 0.42], [0.065, 0.48], [0, 0.5]], 12), 'cream'),
  ...drip(2.45, 0.28, 0.038), ...drip(2.95, 0.35, 0.03),
  flame(),
];
