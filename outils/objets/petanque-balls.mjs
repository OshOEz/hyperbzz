// Two steel balls that never part, in a strap, and their jack: a "cochonnet", so a piglet.
import { ConeGeometry, SphereGeometry } from 'three';
import { cord, lathe, paint } from '../formes.mjs';

const R = 0.2, DEEP = 0.018, GROOVES = [-16, 16], WIDE = 8; // degrees of latitude, and half the width of a groove
const RINGS = [-90, -64, -40, ...GROOVES.flatMap((at) => [at - WIDE, at, at + WIDE]), 40, 64, 90];
const ball = () => paint(
  lathe(RINGS.map((up) => { const a = up * Math.PI / 180, r = R - (GROOVES.includes(up) ? DEEP : 0); return [Math.max(0, r * Math.cos(a)), r * Math.sin(a)]; }), 13),
  (p) => (GROOVES.some((at) => Math.abs(Math.asin(p.y / p.length()) * 180 / Math.PI - at) < WIDE) ? 'shade' : 'steel'), 30,
);
const beside = (side, degrees) => [side * (R + 0.232 * Math.cos(degrees * Math.PI / 180)), 0.232 * Math.sin(degrees * Math.PI / 180), 0];
const pig = () => [
  paint(new SphereGeometry(0.11, 9, 7), 'pink'),
  paint(lathe([[0, 0], [0.05, 0], [0.056, 0.03], [0.044, 0.045], [0, 0.045]], 8).rotateX(Math.PI / 2).translate(0, -0.012, 0.09), 'rose', 60),
  ...[-1, 1].flatMap((side) => [
    paint(new ConeGeometry(0.036, 0.075, 5).rotateZ(-side * 0.5).translate(side * 0.062, 0.108, 0.01), 'rose', 80),
    paint(new SphereGeometry(0.014, 5, 3).translate(side * 0.045, 0.045, 0.09), 'brown', 80),
  ]),
];

export default () => [
  ball().rotateX(0.5).rotateZ(0.45).translate(-R, 0, 0),
  ball().rotateX(-0.35).rotateZ(-0.75).translate(R, 0, 0),
  ...pig().map((part) => part.rotateY(Math.PI + 0.75).translate(0, 0.235, 0)),
  paint(cord([[0.2, 0.64, 0], ...[25, -20, -75].map((at) => beside(1, at)), ...[-75, -20, 25].map((at) => beside(-1, at))], 0.032, { closed: true, steps: 22 }).scale(1, 1, 2.3), 'coral', 70),
];
