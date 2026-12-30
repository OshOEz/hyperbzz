// A plaster in a cross, far too big for a cheek that has nothing. Drawn on her head, in the axes of the anchor `face`.
import { SphereGeometry } from 'three';
import { onFace, paint, spread, strip } from '../formes.mjs';

const AT = [-69, -13];
export default () => [
  paint(spread(AT, -42, strip(0.5, 0.17), 0.045, { sides: 24 }), 'cream', 50),
  paint(spread(AT, 48, strip(0.5, 0.17), 0.075, { sides: 24 }), 'cream', 50),
  paint(spread(AT, 48, strip(0.2, 0.2), 0.105), 'pink', 50),
  ...[[-5, 0], [5, 0], [0, -5], [0, 5]].map(([x, y]) => paint(new SphereGeometry(0.02, 6, 4).translate(...onFace(AT[0] + x, AT[1] + y, 0.1)), 'rose', 80)),
];
