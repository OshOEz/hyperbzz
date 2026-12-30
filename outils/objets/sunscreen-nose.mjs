// A good knob of sun cream on her nose, and what was left on the finger, on her cheeks. Drawn on her head, in the axes of the anchor `face`.
import { lathe, onFace, paint, spread, strip } from '../formes.mjs';

const splash = (angle) => [0.104, 0.112].map((size, i) => (i ? Math.sin(angle) : Math.cos(angle)) * size * (1 + 0.07 * Math.sin(5 * angle + 0.6)));
/** Squeezed out in two turns, and pulled up as the tube left: its tip falls to one side. */
function knob() {
  const shape = lathe([[0.082, 0], [0.086, 0.03], [0.066, 0.055], [0.06, 0.065], [0.062, 0.085], [0.044, 0.108], [0.022, 0.13], [0, 0.137]], 14), { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) { const over = Math.max(0, position.getY(i) - 0.06); position.setXYZ(i, position.getX(i) + 3.5 * over ** 2, position.getY(i), position.getZ(i) - 4.5 * over ** 2); }
  return paint(shape.rotateX(Math.PI / 2).translate(...onFace(0, 5, 0.03)), 'white', 50);
}
export default () => [
  paint(spread([0, 4], 0, splash, 0.05, { sides: 30 }), 'milk', 50),
  knob(),
  ...[-1, 1].map((side) => paint(spread([side * 55, -15], side * 22, strip(0.25, 0.115), 0.05), 'white', 50)),
];
