// A round little guitar that knows one tune. One of its strings has let go. Its front looks to +z.
import { SphereGeometry } from 'three';
import { cord, lathe, paint, plate } from '../formes.mjs';

/** Two circles that melt into each other. */
const SIDE = [[0, -0.4], [0.17, -0.37], [0.31, -0.26], [0.36, -0.1], [0.32, 0.05], [0.25, 0.14], [0.24, 0.22], [0.25, 0.32], [0.19, 0.42], [0.1, 0.465], [0, 0.47]];
const BODY = [...SIDE, ...SIDE.slice(1, -1).reverse().map(([x, y]) => [-x, y])];
const bar = (w, h, d, chamfer) => plate([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], d, chamfer, { steps: 1 });
const FRONT = 0.13;

export default () => [
  paint(plate(BODY, FRONT * 2, 0.045, { steps: 1 }), (p) => (p.z > FRONT - 0.001 ? 'cork' : 'coral'), 50),
  paint(lathe([[0.16, 0], [0.15, 0.02], [0.12, 0.02]], 14).rotateX(Math.PI / 2).translate(0, 0.08, FRONT), 'coral', 50),
  paint(lathe([[0.12, 0], [0.12, 0.012], [0, 0.012]], 14).rotateX(Math.PI / 2).translate(0, 0.08, FRONT), 'brown', 50),
  paint(bar(0.3, 0.075, 0.07, 0.015).translate(0, -0.2, FRONT + 0.02), 'brown', 50),
  paint(bar(0.18, 0.5, 0.11, 0.02).translate(0, 0.48, FRONT), 'brown', 50),
  paint(plate([[-0.11, 0], [0.11, 0], [0.16, 0.2], [0.09, 0.28], [-0.09, 0.28], [-0.16, 0.2]], 0.11, 0.025, { steps: 1 }).rotateX(-0.2).translate(0, 0.71, FRONT), 'coral', 50),
  ...[-1, 1].flatMap((side) => [0.08, 0.2].map((y) => paint(new SphereGeometry(0.05, 6, 4).translate(side * 0.185, 0.71 + y, FRONT - 0.02), 'cream', 80))),
  ...[-0.02, 0.045].map((x) => paint(cord([[x, -0.21, FRONT + 0.075], [x, 0.76, FRONT + 0.075]], 0.019, { steps: 1, sides: 4 }), 'white', 80)),
  paint(cord([[-0.075, -0.21, FRONT + 0.05], [-0.09, 0.02, FRONT + 0.1], [-0.2, 0.2, FRONT + 0.2], [-0.4, 0.26, FRONT + 0.22], [-0.52, 0.14, FRONT + 0.2], [-0.44, 0.03, FRONT + 0.18], [-0.34, 0.1, FRONT + 0.18], [-0.38, 0.16, FRONT + 0.2]], 0.022, { steps: 20, sides: 5 }), 'white', 80),
];
