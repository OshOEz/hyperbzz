// Fairy lights around her as around a present, tied in a bow: in February she had wrapped everything but herself. Drawn on her body, in the axes of the anchor `torso`.
import { Quaternion, SphereGeometry, Vector3 } from 'three';
import { cord, lathe, onTrunk, paint } from '../formes.mjs';

/** A place on the loop that goes over one shoulder and under the arm on the other `side`. `turn`: degrees from her front, towards that arm. */
const on = (side, turn, above) => new Vector3(...onTrunk(side * turn, -0.03 - 0.25 * Math.sin(turn * Math.PI / 180), above));
const loop = (side) => paint(cord(Array.from({ length: 16 }, (_, i) => on(side, i * 22.5, 0.035).toArray()), 0.046, { closed: true, steps: 14, sides: 5 }), 'leaf', 80);
function bulb(side, turn, colour) {
  const at = on(side, turn, 0.05), way = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), on(side, turn, 1).sub(on(side, turn, 0)).normalize());
  return [paint(lathe([[0.06, 0], [0.06, 0.09]], 5), 'brass', 80), paint(new SphereGeometry(0.102, 7, 5).translate(0, 0.155, 0), colour, 80)].map((part) => part.applyQuaternion(way).translate(...at));
}
const ear = (side) => paint(cord([[0, 0, 0], [side * 0.15, 0.12, 0.05], [side * 0.29, 0.09, 0.06], [side * 0.28, -0.06, 0.06], [side * 0.13, -0.06, 0.05]], 0.046, { closed: true, steps: 8, sides: 5 }), 'leaf', 80);

export default () => [
  loop(1), loop(-1),
  ...[ear(1), ear(-1), paint(new SphereGeometry(0.085, 5, 4), 'leaf', 80)].map((part) => part.rotateY(Math.PI).translate(0, 0.03, -0.46)),
  ...[[-1, 226, 'coral'], [-1, 148, 'flame'], [-1, 121, 'coral'], [1, 226, 'sky'], [1, 140, 'sky'], [1, 50, 'coral'], [-1, 50, 'flame'], [1, 340, 'sky']].flatMap((it) => bulb(...it)),
];
