// A crown cut out of gold paper, white inside, closed at the back with tape. She only stands in for the lady of the castle. Her front is +z.
import { SphereGeometry } from 'three';
import { paint, sheet } from '../formes.mjs';

const POINTS = 7, SIDES = POINTS * 4, THICK = 0.06, LAP = 0.35; // LAP: how far one end goes over the other at the back, in radians
/** A place on the paper: `t` from 0 to 1 along it, `h` its height, `out` from its middle. It widens upwards, and its ends pass one over the other. */
function on(t, h, out = 0) {
  const turn = Math.PI - LAP / 2 + t * (2 * Math.PI + LAP), radius = 0.475 + 0.27 * h + 0.055 * (0.5 - t) + out;
  return [radius * Math.sin(turn), h + 0.05 * (0.5 - t), radius * Math.cos(turn)];
}
const height = (i) => { const k = (i % 4 + 4) % 4; return k === 0 ? 0.2 : k === 2 ? 0.48 : 0.34; };
const FOLDED = 1; // the point that gave up
function band() {
  const SECTION = [[0, -1], [0, 1], [0.58, 1], [0.9, 1], [1, 0.3], [1, -0.3], [0.9, -1], [0.58, -1]]; // share of the height, side of the paper
  return sheet(SIDES, SECTION.length, (u, v) => {
    const i = Math.round(u * SIDES), [share, side] = SECTION[Math.round(v * SECTION.length) % SECTION.length], top = height(i), h = share * top;
    const over = Math.floor(i / 4) === FOLDED ? Math.max(0, h - 0.27) : 0; // bent outwards, and down
    return on(u, h - 1.3 * over, side * THICK / 2 * (over ? 0.8 : 1) + 0.95 * over);
  });
}
const tape = () => {
  const SECTION = [[-0.07, 0], [-0.07, 0.03], [0.07, 0.03], [0.07, 0]];
  return sheet(6, 4, (u, v) => { const [up, out] = SECTION[Math.round(v * 4) % 4], a = Math.PI + (u - 0.5) * 0.62, h = 0.14 + up + 0.22 * (u - 0.5) + (Math.round(u * 6) % 6 ? 0 : 0.02 * Math.sign(up)), r = 0.475 + 0.27 * h + 0.065 + out; return [r * Math.sin(a), h, r * Math.cos(a)]; });
};
const jewel = (point, colour) => { const [x, y, z] = on((point + 0.5) / POINTS, 0.17, THICK / 2); return paint(new SphereGeometry(0.06, 7, 5).scale(1, 1.15, 0.6).rotateY(Math.atan2(x, z)).translate(x, y, z), colour, 80); };

/** Which side of the paper a point is on. Where the two ends lie one over the other, that of the nearest. */
function outside({ x, y, z }) {
  const turn = (Math.atan2(x, z) + 2 * Math.PI) % (2 * Math.PI), gaps = [-1, 0, 1].map((lap) => (turn + lap * 2 * Math.PI - Math.PI + LAP / 2) / (2 * Math.PI + LAP)).filter((t) => t > -0.01 && t < 1.01).map((t) => { const [a, , b] = on(t, y); return Math.hypot(x, z) - Math.hypot(a, b); });
  return gaps.sort((a, b) => Math.abs(a) - Math.abs(b))[0] > 0;
}

export default () => [
  paint(band(), (p) => (outside(p) ? 'brass' : 'cream'), 35),
  paint(tape(), 'white', 50),
  ...['coral', 'sky', 'coral', 'sky', 'coral'].map((colour, i) => jewel(i + 1, colour)),
];
