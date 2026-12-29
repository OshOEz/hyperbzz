// A champagne cork in its wire cage, on the end of her sting: safety first. It stands out along y, the sting comes in from below.
import { SphereGeometry } from 'three';
import { cord, lathe, paint } from '../formes.mjs';

const WIRE = 0.02;
const wire = (turn) => paint(cord([[0.1, 0.35, 0], [0.165, 0.33, 0], [0.2, 0.25, 0], [0.175, 0.15, 0], [0.135, 0.1, 0]], WIRE, { steps: 6, sides: 5 }).rotateY(turn), 'steel', 80);
const ring = Array.from({ length: 8 }, (_, i) => [0.137 * Math.cos(i * Math.PI / 4), 0.095, -0.137 * Math.sin(i * Math.PI / 4)]);

export default () => [
  paint(lathe([[0, -0.16], [0.15, -0.16], [0.165, -0.135], [0.15, -0.03], [0.118, 0.06], [0.118, 0.11], [0.165, 0.16], [0.18, 0.22], [0.165, 0.3], [0.12, 0.33], [0, 0.33]], 14), (p) => (p.y > 0.05 && p.y < 0.12 ? 'bark' : 'cork')),
  paint(lathe([[0.13, 0.31], [0.15, 0.335], [0.135, 0.37], [0.075, 0.395], [0.066, 0.41], [0, 0.425]], 16), (p) => (Math.hypot(p.x, p.z) < 0.066 ? 'honey' : 'coral'), 30),
  ...[[0.3, -0.09], [2, -0.05], [3.4, -0.1], [5, -0.06]].map(([turn, y]) => paint(new SphereGeometry(0.022, 5, 3).scale(1.3, 0.8, 0.5).translate(0, y, 0.154).rotateY(turn), 'bark', 80)), // the holes of the bark
  ...[0, 1, 2, 3].map((i) => wire((i + 0.5) * Math.PI / 2)),
  paint(cord(ring, WIRE, { closed: true, steps: 14, sides: 5 }), 'steel', 80),
  paint(cord([[0.14, 0.09, -0.02], [0.2, 0.06, -0.03], [0.24, 0, 0], [0.2, -0.02, 0.03], [0.17, 0.04, 0.02]], WIRE * 0.9, { closed: true, steps: 9, sides: 5 }), 'steel', 80), // what one untwists
];
