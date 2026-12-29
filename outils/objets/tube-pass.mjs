// The pass of a ticket inspector, on a cord: she has punched her own full of holes. Her whistle hangs down her back. In the axes of the anchor `neck`.
import { Path, SphereGeometry } from 'three';
import { cord, lathe, paint, plate } from '../formes.mjs';

const block = (w, h, r = 0.05) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([x, y], i) => [0, 1, 2].map((k) => { const a = (i + 2 + k / 2) * Math.PI / 2; return [x * (w / 2 - r) + r * Math.cos(a), y * (h / 2 - r) + r * Math.sin(a)]; }));
const HALF = [[0.24, -0.03, -0.375], [0.345, 0.075, -0.05], [0.28, 0, 0.26], [0.12, -0.15, 0.42]]; // between her head and her shoulders
const LOOP = [[0, -0.09, -0.45], ...HALF, [0, -0.22, 0.47], ...HALF.map(([x, y, z]) => [-x, y, z]).reverse()];
const hole = (x, y) => new Path().absarc(x, y, 0.04, 0, 2 * Math.PI, true);
/** The front of the card is +z. */
const card = () => [
  paint(plate(block(0.42, 0.56), 0.07, 0.018, { steps: 1, curve: 3, holes: [[-0.13, -0.19], [0.13, -0.17], [0.01, -0.205]].map(([x, y]) => hole(x, y)) }), 'white', 35),
  paint(plate(block(0.42, 0.13, 0.05), 0.09, 0.018, { steps: 1 }).translate(0, 0.225, 0), 'sky', 35),
  // What the pass is for: a length of tube between two hoops, and a bee in it.
  paint(lathe([[0, -0.17], [0.105, -0.17], [0.105, -0.115], [0.075, -0.11], [0.075, 0.11], [0.105, 0.115], [0.105, 0.17], [0, 0.17]], 9).rotateZ(Math.PI / 2).scale(1, 1, 0.5).translate(0, 0.01, 0.035), (p) => (Math.abs(p.x) > 0.111 ? 'navy' : 'sky'), 50),
  paint(new SphereGeometry(0.045, 6, 4).translate(0.01, 0.01, 0.065), 'honey', 80),
];
const whistle = () => {
  const outline = [...Array.from({ length: 11 }, (_, i) => { const a = 1.57 + i / 10 * 4.4; return [0.13 * Math.cos(a), 0.13 * Math.sin(a)]; }), [0.3, 0.02], [0.3, 0.13]];
  return [
    paint(plate(outline, 0.2, 0.035, { steps: 1 }), 'white', 40),
    paint(new SphereGeometry(0.075, 8, 4).scale(1, 1, 0.5).translate(0, 0, 0.09), 'coral', 80),
    paint(plate([[0.09, 0.075], [0.17, 0.045], [0.17, 0.138], [0.09, 0.138]], 0.206, 0.01, { steps: 1 }), 'brown'),
    paint(plate([[0.21, 0.01], [0.31, 0.01], [0.31, 0.14], [0.21, 0.14]], 0.22, 0.02, { steps: 1 }), 'coral'),
    paint(cord([[-0.02, 0.1, 0.04], [-0.02, 0.18, 0], [-0.02, 0.17, -0.14], [-0.02, 0.08, -0.13]], 0.024, { steps: 5, sides: 5 }), 'steel', 80),
  ];
};

export default () => [
  paint(cord(LOOP, 0.042, { closed: true, steps: 21, sides: 6 }), 'sky', 80),
  ...card().map((part) => part.translate(0, -0.49, 0).rotateX(0.12).translate(0, 0, 0.44)),
  ...whistle().map((part) => part.scale(1.3, 1.3, 1.2).rotateZ(0.05).rotateX(0.3).rotateY(Math.PI + 0.25).translate(0.12, -0.24, -0.6)),
];
