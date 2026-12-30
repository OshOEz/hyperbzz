// Dungarees: a thick shell around her, braces that cross in her back, and a big pocket on her right hip for her scissors and her tape. Drawn on her body, in the axes of the anchor `torso`.
import { BoxGeometry, CatmullRomCurve3, SphereGeometry, TorusGeometry, Vector3 } from 'three';
import { cord, onTrunk, paint, plate, sheet } from '../formes.mjs';

/** Cloth around her: `rows` from the bottom to the top, how high and how far from her skin. */
const cloth = (from, to, columns, rows) => sheet(columns, rows.length - 1, (u, v) => { const [y, above] = rows[Math.round(v * (rows.length - 1))]; return onTrunk(from + (to - from) * u, y, above); });
/** A flat band laid on her through these places. */
function band(places, wide, thick, columns) {
  const LONG = 0.0068, curve = new CatmullRomCurve3(places.map(([turn, y, above = 0]) => new Vector3(turn * LONG, y, above))); // a degree around her, in units
  return sheet(columns, 3, (u, v) => {
    const at = curve.getPoint(u), way = curve.getTangent(u), row = Math.round(v * 3), side = [-0.5, -0.36, 0.36, 0.5][row] * wide / Math.hypot(way.x, way.y);
    return onTrunk((at.x - way.y * side) / LONG, at.y + way.x * side, at.z + [-0.01, thick, thick, -0.01][row]);
  });
}
const brace = (side) => { const places = [[24, 0.06, 0.03], [45, 0.16, 0.02], [85, 0.225], [125, 0.2], [155, 0.12, 0.005], [180, 0, side > 0 ? 0.035 : 0], [203, -0.13, 0.01]].map(([turn, ...rest]) => [side * turn, ...rest]); return paint(band(side > 0 ? places : places.reverse(), 0.13, 0.055, 14), 'denim', 50); };
const POCKET = -122, Y = -0.36;
const pinned = (part, above) => part.rotateY(POCKET * Math.PI / 180).translate(...onTrunk(POCKET, Y, above));
const handle = (side) => paint(new TorusGeometry(0.075, 0.027, 5, 9).scale(1, 1.25, 1).rotateZ(-side * 0.35).translate(side * 0.085 - 0.08, 0.25, 0.02), 'coral', 80);
const tape = () => paint(cord([[0, 0.1, 0], [0, 0.19, 0.01], [0, 0.17, 0.07], [0, 0, 0.075], [0, -0.13, 0.075], [0, -0.2, 0.12]], 0.02, { steps: 8, sides: 4 }).scale(2.8, 1, 1).translate(0.075, 0, 0), 'flame', 60);
const ticks = () => [0.12, 0.05, -0.02, -0.09].map((y, i) => paint(new BoxGeometry(i % 2 ? 0.06 : 0.04, 0.03, 0.03).translate(i % 2 ? 0.07 : 0.06, y, 0.09), 'brown'));

export default () => [
  paint(cloth(-140, 140, 14, [[-0.62, 0], [-0.58, 0.05], [-0.4, 0.055], [-0.17, 0.05], [-0.13, 0.05], [-0.12, 0]]), 'denim', 60),
  paint(cloth(-38, 38, 4, [[-0.14, 0.05], [0, 0.05], [0.1, 0.05], [0.12, 0]]), 'denim', 60),
  paint(band(Array.from({ length: 13 }, (_, i) => [i * 30, -0.14, 0.03]), 0.1, 0.04, 20), 'indigo', 50),
  brace(1), brace(-1),
  ...[-1, 1].map((side) => paint(new SphereGeometry(0.055, 7, 4).scale(1, 1, 0.6).rotateY(side * 0.45).translate(...onTrunk(side * 26, 0.07, 0.09)), 'brass', 80)),
  pinned(paint(plate([[-0.18, 0.16], [-0.18, -0.12], [0, -0.2], [0.18, -0.12], [0.18, 0.16]], 0.1, 0.025, { steps: 1 }), 'lavender', 50), 0.08),
  ...[handle(-1), handle(1), tape(), ...ticks()].map((part) => pinned(part, 0.08)),
];
