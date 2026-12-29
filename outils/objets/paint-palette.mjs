// The palette of someone who paints one mountain: it is there again, in paint, in the middle. The paint is on the side of +z.
import { Path, SphereGeometry } from 'three';
import { lathe, paint, plate } from '../formes.mjs';

const TOP = 0.045, HOLE = [0.2, -0.2];
const board = () => {
  const outline = Array.from({ length: 26 }, (_, i) => { const a = i / 26 * 2 * Math.PI, r = 0.5 - 0.16 * Math.exp(-(((a - 5.62) / 0.3) ** 2)); return [r * 1.08 * Math.cos(a), r * 0.95 * Math.sin(a)]; });
  return plate(outline, 0.09, 0.025, { steps: 1, curve: 5, holes: [new Path().absarc(...HOLE, 0.085, 0, 2 * Math.PI, true)] });
};
/** A knob of paint, as the tube left it. */
const knob = (x, y, r, colour, turn = 0) => paint(lathe([[r, 0], [r * 1.05, r * 0.3], [r * 0.75, r * 0.7], [r * 0.32, r * 0.95], [0, r * 1.3]], 9).rotateX(Math.PI / 2).rotateZ(turn).translate(x, y, TOP - 0.005), colour, 70);
const mountain = () => [
  paint(plate([[-0.27, -0.09], [0.23, -0.09], [0.21, -0.02], [0.1, 0.1], [0.04, 0.17], [-0.03, 0.12], [-0.1, 0.09], [-0.2, 0]], 0.13, 0.03, { steps: 1 }), 'lavender', 50),
  paint(plate([[0.1, 0.075], [0.115, 0.1], [0.045, 0.185], [-0.045, 0.13], [-0.03, 0.09], [0.02, 0.105], [0.05, 0.07]], 0.16, 0.025, { steps: 1 }), 'white', 50),
];
const brush = () => [
  paint(lathe([[0, 0], [0.03, 0.02], [0.042, 0.2], [0.032, 0.5], [0.036, 0.52]], 7), 'coral', 60),
  paint(lathe([[0.036, 0.52], [0.05, 0.53], [0.055, 0.63], [0.048, 0.64]], 7), 'steel', 60),
  paint(lathe([[0.048, 0.64], [0.075, 0.7], [0.066, 0.78], [0.03, 0.86], [0, 0.89]], 7), (p) => (p.y > 0.7 ? 'lavender' : 'cream'), 60),
];
const paw = (x, y) => [[0, 0, 0.055], [-0.06, 0.06, 0.028], [0, 0.085, 0.028], [0.06, 0.06, 0.028]].map(([dx, dy, r]) => paint(new SphereGeometry(r, 6, 4).scale(1, 1, 0.4).translate(x + dx, y + dy, TOP), 'violet', 80));

export default () => [
  paint(board(), 'cork', 35),
  ...mountain().map((part) => part.translate(-0.03, 0.03, TOP + 0.03)),
  knob(-0.34, 0.16, 0.095, 'coral'), knob(-0.12, 0.33, 0.085, 'honey', 1), knob(0.14, 0.32, 0.085, 'leaf', 2), knob(0.36, 0.15, 0.085, 'sky', 3),
  ...paw(-0.22, -0.24),
  ...brush().map((part) => part.rotateX(0.3).rotateZ(-0.5).translate(0.13, -0.33, 0.1)),
];
