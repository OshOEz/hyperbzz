// A diving mask, and a snorkel that does not work: the trout she fell out with has dived into it, and her tail sticks out.
// Drawn on her head, in the axes of the anchor `face`; the tube is on her right, where the game looks from.
import { SphereGeometry } from 'three';
import { cord, lathe, onFace, paint, plate, sheet } from '../formes.mjs';

const [X, Z] = [-0.62, -0.62]; // the straight part of the tube
/** The edge of the mask at an angle, `more` degrees further out, in degrees on her head: a rounded box, with a notch for a nose she does not have. */
const edge = (turn, more) => { const [c, s] = [Math.cos(turn), Math.sin(turn)], k = (x) => Math.sign(x) * Math.abs(x) ** 0.6; return [(46 + more) * k(c), (s < 0 ? 12 : 11) + ((s < 0 ? 17 : 19) + more) * k(s) + (s < 0 ? 9 * Math.exp(-((c / 0.28) ** 2)) : 0)]; };
const RIM = [[-3, -0.03], [-3, 0.07], [-0.5, 0.12], [4.5, 0.12], [7, 0.07], [7, -0.03]]; // how much further out, and how far above her skin
const mask = () => sheet(24, 5, (u, v) => { const [more, above] = RIM[5 - Math.round(v * 5)]; return onFace(...edge(u % 1 * 2 * Math.PI, more), above); });
const STRAP = [[-10, 0], [-9, 0.05], [9, 0.05], [10, 0]];
const strap = () => sheet(16, 3, (u, v) => { const [up, above] = STRAP[Math.round(v * 3)]; return onFace(50 + 260 * u, 9 + up, above); });
const TAIL = [[-0.05, 0], [0.05, 0], [0.11, 0.07], [0.22, 0.11], [0.255, 0.18], [0.23, 0.25], [0.12, 0.235], [0, 0.19], [-0.12, 0.235], [-0.23, 0.25], [-0.255, 0.18], [-0.22, 0.11], [-0.11, 0.07]];
const FIN = [[0.05, 0.94], [0.13, 0.9], [0.19, 0.93], [0.17, 0.98], [0.06, 1.03]];
const trout = () => [
  paint(lathe([[0.085, 0.86], [0.1, 0.92], [0.085, 1.02], [0.05, 1.13], [0, 1.16]], 9).scale(1.05, 1, 0.8), 'steel', 70),
  paint(plate(TAIL, 0.07, 0.022, { steps: 1 }).translate(0, 1.08, 0), 'rose'),
  ...[0, Math.PI].map((turn) => paint(plate(FIN, 0.05, 0.015, { steps: 1 }).rotateY(turn), 'rose')),
  ...[[-0.035, 0.97, 0.03], [0.035, 1.04, 0.025]].map(([x, y, r]) => paint(new SphereGeometry(r, 6, 3).scale(1, 1, 0.6).translate(x, y, y < 1 ? 0.07 : 0.058), 'pink', 80)),
];

export default () => [
  paint(mask(), 'sky', 70),
  paint(strap(), 'sky', 50),
  paint(cord([onFace(-13, -23, 0.05), onFace(-34, -26, 0.09), onFace(-62, -17, 0.12), [X, 0.14, Z + 0.05], [X, 0.5, Z], [X, 0.8, Z]], 0.06, { steps: 14, sides: 6 }), 'white', 80),
  paint(new SphereGeometry(0.078, 8, 5).translate(...onFace(-13, -23, 0.045)), 'navy', 80),
  paint(lathe([[0.062, 0.68], [0.09, 0.69], [0.105, 0.72], [0.105, 0.88], [0.09, 0.91], [0.06, 0.9]], 10).translate(X, 0, Z), 'sky'),
  paint(lathe([[0.06, 0.02], [0.095, 0.03], [0.095, 0.18], [0.06, 0.19]], 8).translate(X, 0, Z), 'navy'),
  ...trout().map((part) => part.rotateY(Math.PI + 0.45).translate(X, 0, Z)),
];
