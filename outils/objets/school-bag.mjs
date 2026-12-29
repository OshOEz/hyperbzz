// A satchel that has not closed since her first year. Its front looks to +z.
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BoxGeometry, SphereGeometry } from 'three';
import { cord, lathe, paint, plate } from '../formes.mjs';

const block = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
// The flap seen from her side: up from the back, over what sticks out, down the front, and it does not touch the bag any more.
const FLAP = [[-0.17, 0.2], [-0.12, 0.2], [-0.1, 0.33], [0.1, 0.35], [0.2, 0.27], [0.235, -0.05], [0.29, -0.045], [0.25, 0.31], [0.13, 0.41], [-0.13, 0.39]];
const strap = (x) => [
  paint(plate(block(0.085, 0.4), 0.05, 0.015, { steps: 1 }).rotateX(-0.115).translate(x, 0.075, 0.275), 'honey'),
  paint(plate(block(0.135, 0.1), 0.06, 0.02, { steps: 1 }).rotateX(-0.115).translate(x, -0.03, 0.3), 'cream'),
  paint(plate(block(0.05, 0.045), 0.03, 0.01, { steps: 1 }).rotateX(-0.115).translate(x, -0.03, 0.33), 'brown'),
];
const pencil = () => paint(lathe([[0, 0], [0.045, 0], [0.045, 0.06], [0.05, 0.065], [0.05, 0.36], [0.018, 0.44], [0, 0.48]], 6), (p) => (p.y < 0.062 ? 'pink' : p.y < 0.36 ? 'honey' : p.y < 0.44 ? 'cream' : 'brown'), 35);
const ruler = () => [paint(plate(block(0.13, 0.56), 0.05, 0.015, { steps: 1 }), 'leaf'), ...[0.22, 0.15, 0.08].map((y, i) => paint(new BoxGeometry(i % 2 ? 0.08 : 0.05, 0.02, 0.06).translate(i % 2 ? -0.02 : -0.035, y, 0), 'cream'))];
const apple = () => [
  paint(lathe([[0, 0.02], [0.05, 0], [0.1, 0.045], [0.115, 0.11], [0.085, 0.175], [0.035, 0.185], [0, 0.16]], 10), 'coral'),
  paint(new SphereGeometry(0.05, 6, 4).scale(1, 0.35, 0.6).rotateZ(0.5).translate(0.045, 0.225, 0), 'leaf', 80),
  paint(lathe([[0.012, 0.15], [0.018, 0.235], [0, 0.235]], 5), 'brown', 60),
];

export default () => [
  paint(new RoundedBoxGeometry(0.84, 0.56, 0.34, 1, 0.07).translate(0, -0.05, 0), 'sky', 60),
  paint(plate(FLAP, 0.78, 0.03, { steps: 1 }).rotateY(-Math.PI / 2), 'navy', 50),
  ...strap(-0.21), ...strap(0.21),
  pencil().rotateZ(0.32).translate(-0.27, 0.2, -0.05),
  ...ruler().map((part) => part.rotateZ(-0.28).translate(0.33, 0.3, -0.06)),
  paint(plate(block(0.3, 0.4), 0.07, 0.02, { steps: 1 }).rotateZ(0.1).translate(0.06, 0.36, -0.08), 'cream'),
  ...apple().map((part) => part.translate(-0.02, 0.39, 0.03)),
  paint(cord([[-0.12, 0.36, 0.17], [-0.1, 0.44, 0.22], [0.1, 0.44, 0.22], [0.12, 0.36, 0.17]], 0.024, { steps: 8, sides: 5 }), 'brown', 80),
];
