// A monocle for the one of her five eyes whose turn it is, on a cord that a drop of nectar holds down behind her head. Drawn on her head, in the axes of the anchor `face`.
import { Euler, TorusGeometry, Vector3 } from 'three';
import { cord, lathe, onFace, paint, plate } from '../formes.mjs';

const TURN = -24 * Math.PI / 180, AT = onFace(-36, 14, 0.045), R = 0.235; // it looks more ahead than the eye it is on: its edge then shows from behind her
const place = (part) => part.rotateX(-0.12).rotateY(TURN).translate(...AT);
/** What a drawing puts on a glass, to say that there is one. */
const glint = (x, long) => paint(place(plate([[-0.022, -long / 2], [0.022, -long / 2], [0.022, long / 2], [-0.022, long / 2]], 0.03, 0.006, { steps: 1 }).rotateZ(-0.7).translate(x, -x, 0.03)), 'white', 50);
const EYELET = new Vector3(-R - 0.075, 0, 0).applyEuler(new Euler(-0.12, 0, 0)).applyAxisAngle(new Vector3(0, 1, 0), TURN).add(new Vector3(...AT)).toArray();
const CORD = [[-76, 16, 0.05], [-92, 22, 0.03], [-105, 18, 0.03], [-113, 6, 0.035], [-115, -7, 0.06]];

export default () => [
  paint(place(new TorusGeometry(R, 0.05, 7, 26)), 'brass', 60),
  paint(place(new TorusGeometry(0.05, 0.022, 5, 8).rotateX(Math.PI / 2).translate(-R - 0.07, 0, 0)), 'brass', 80),
  glint(-0.035, 0.24), glint(-0.09, 0.13),
  paint(cord([EYELET, ...CORD.map(([left, up, above]) => onFace(left, up, above))], 0.032, { steps: 18, sides: 6 }), 'coral', 80),
  paint(lathe([[0, -0.25], [0.055, -0.235], [0.1, -0.18], [0.1, -0.13], [0.06, -0.05], [0.025, 0.01], [0, 0.02]], 10).translate(...onFace(-115, -7, 0.09)), 'honey'),
];
