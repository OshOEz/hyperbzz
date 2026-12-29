// Two huge pompoms on a band, for a bell ringer who hears nothing any more, and the bell she kept for later. Drawn on her head, in the axes of the anchor `ears`.
import { IcosahedronGeometry, SphereGeometry, Vector3 } from 'three';
import { allAround, cord, lathe, paint } from '../formes.mjs';

const TUFTS = allAround(16); // round tufts of wool
function pompom(side) {
  const shape = new IcosahedronGeometry(1, 3), { position } = shape.attributes;
  for (let i = 0; i < position.count; i++) {
    const p = new Vector3().fromBufferAttribute(position, i), near = Math.min(...TUFTS.map((tuft) => tuft.distanceTo(p)));
    position.setXYZ(i, ...p.multiplyScalar(0.28 * (1.06 - 1.1 * near ** 2)).toArray());
  }
  return paint(shape.scale(0.85, 1, 1).translate(side * 0.655 - 0.02, 0.05, 0.05), 'pink', 150);
}
const BAND = Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI; return [0.6 * Math.cos(a) - 0.02, 0.07 + 0.545 * Math.sin(a), 0]; });
const bell = () => [
  paint(lathe([[0.085, 0], [0.1, 0.01], [0.075, 0.06], [0.06, 0.12], [0.03, 0.155], [0, 0.16]], 10), 'brass'),
  paint(new SphereGeometry(0.032, 6, 4).translate(0, -0.005, 0), 'bronze', 80),
];

export default () => [
  paint(cord(BAND, 0.045, { steps: 16 }).scale(1, 1, 1.7).translate(0, 0, -0.09), 'cream', 70),
  pompom(-1), pompom(1),
  ...bell().map((part) => part.rotateZ(-0.15).translate(-0.72, -0.33, -0.08)),
];
