// A ladybird on a leaf of water lily, pinned high on her back, where the player sees it. She is given a crumb every morning, and here is the one of today. Her head is up y, and her back is +z.
import { IcosahedronGeometry, SphereGeometry } from 'three';
import { cord, paint, sheet } from '../formes.mjs';

const R = 0.42; // of the back it bends around
const bent = ([x, y, z]) => [(R + z) * Math.sin(x / R), y, (R + z) * Math.cos(x / R) - R];
const leaf = () => sheet(24, 5, (u, v) => {
  const [out, high] = [[0, -0.02], [1, -0.02], [1.04, 0.02], [0.96, 0.05], [0.7, 0.035], [0, 0.03]][Math.round(v * 5)], a = -Math.PI / 2 - 0.5 + u * 2 * Math.PI, notch = 1 - 0.75 * Math.exp(-(((u % 1 - 0.5) / 0.045) ** 2));
  return bent([0.35 * out * notch * Math.cos(a), 0.35 * out * notch * Math.sin(a), high]);
});
const dome = (x, y, over = 0) => { const k = Math.sqrt(Math.max(0, 1 - (x / 0.23) ** 2 - ((y + 0.03) / 0.26) ** 2)); return [x, y, 0.03 + 0.21 * k + over]; };
const SPOTS = [[0.1, 0.09, 0.05], [0.13, -0.08, 0.055], [0.07, -0.2, 0.04]];
const bug = () => [
  paint(new SphereGeometry(1, 14, 5, 0, 2 * Math.PI, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(0.23, 0.26, 0.21).translate(0, -0.03, 0.03), 'coral', 80),
  paint(new SphereGeometry(0.13, 10, 6).scale(1.15, 0.8, 0.95).translate(0, 0.21, 0.08), 'brown', 80),
  ...[-1, 1].flatMap((side) => [
    ...SPOTS.map(([x, y, r]) => { const [a, b, c] = dome(side * x, y, -0.012); return paint(new SphereGeometry(r, 7, 4).scale(1, 1, 0.55).rotateY(Math.atan2(a, 0.2)).rotateX(-b * 2.5).translate(a, b, c), 'brown', 80); }),
    paint(new SphereGeometry(0.045, 7, 5).translate(side * 0.075, 0.245, 0.17), 'white', 80),
    paint(new SphereGeometry(0.024, 5, 4).translate(side * 0.07, 0.262, 0.205), 'brown', 80),
    paint(cord([[side * 0.05, 0.28, 0.1], [side * 0.08, 0.36, 0.13], [side * 0.13, 0.4, 0.16]], 0.02, { steps: 3, sides: 5 }), 'brass', 80),
  ]),
  paint(cord([0.13, 0.05, -0.05, -0.15, -0.25].map((y) => dome(0, y, -0.004)), 0.018, { steps: 6, sides: 5 }), 'brown', 80),
];
export default () => [
  paint(leaf(), 'leaf', 50),
  ...bug().map((part) => part.rotateZ(-0.2)),
  paint(new IcosahedronGeometry(0.055, 0).scale(1.2, 1, 0.8).translate(...bent([0.24, 0.17, 0.06])), 'cork'),
];
