// What the objects of outils/objets/ are made of: the colours, and the few shapes that three.js does not have.
import { BufferGeometry, CatmullRomCurve3, ExtrudeGeometry, Float32BufferAttribute, LatheGeometry, Shape, TubeGeometry, Vector2, Vector3 } from 'three';

/** sRGB. A file holds only the colours it uses: a new one here changes no other object. */
export const PALETTE = {
  honey: '#f7b02c', cream: '#fff0cf', brown: '#4a2f22', lavender: '#9a6cc4', sky: '#74c0e8', coral: '#ee4f3e', leaf: '#6fae3f', // the accessories'
  white: '#ffffff', milk: '#dfe6f2', pink: '#f79a9c', rose: '#e0676f', lilac: '#c39be3', violet: '#7d50a8', flame: '#ffe27a', navy: '#3f86b8',
  steel: '#93a1af', shade: '#4d5966', brass: '#ecc64f', bronze: '#b07a24', cork: '#e2bd8c', bark: '#bb8a58',
  teal: '#2f9f9a', denim: '#5a78c8', indigo: '#3f559c',
};
const NAMES = Object.keys(PALETTE);

/**
 * A shape in one flat colour, or in the colour that `colour(centre)` gives each triangle. Two faces that meet at more than `crease` degrees
 * keep a sharp edge; the others share a normal, weighed by the areas of the flat sides they belong to: a side stays flat next to its chamfer.
 */
export function paint(shape, colour, crease = 40) {
  const { array } = (shape.index ? shape.toNonIndexed() : shape).attributes.position, corners = [], ways = [], units = [], around = new Map();
  for (let i = 0; i < array.length; i += 9) {
    const [a, b, c] = [0, 3, 6].map((k) => new Vector3().fromArray(array, i + k)), way = b.clone().sub(a).cross(c.clone().sub(a));
    if (way.length() > 1e-7) { corners.push(a, b, c); ways.push(way); units.push(way.clone().normalize()); }
  }
  const sides = units.map((unit, i) => [...unit.toArray(), unit.dot(corners[i * 3])].map((x) => Math.round(x * 500)).join()), areas = {};
  sides.forEach((side, i) => { areas[side] = (areas[side] ?? 0) + ways[i].length(); });
  const key = (p) => p.toArray().map((x) => Math.round(x * 1e4)).join();
  corners.forEach((p, i) => { const name = key(p); around.set(name, [...(around.get(name) ?? []), Math.floor(i / 3)]); });
  const sharp = Math.cos(crease * Math.PI / 180), middle = corners.reduce((sum, p) => sum.add(p), new Vector3()).divideScalar(corners.length), volume = ways.reduce((sum, way, i) => sum + way.dot(corners[i * 3].clone().sub(middle)), 0);
  if (volume < 0) throw new Error(`a shape in ${colour} is inside out: turn its outline the other way`);
  const normals = corners.flatMap((p, i) => { const face = units[Math.floor(i / 3)]; return around.get(key(p)).reduce((sum, f) => (units[f].dot(face) > sharp ? sum.addScaledVector(units[f], areas[sides[f]]) : sum), new Vector3()).normalize().toArray(); });
  const cells = ways.flatMap((_, i) => {
    const name = typeof colour === 'string' ? colour : colour(corners[i * 3].clone().add(corners[i * 3 + 1]).add(corners[i * 3 + 2]).divideScalar(3)), cell = NAMES.indexOf(name);
    if (cell < 0) throw new Error(`no colour ${name}`);
    return [cell, 0, cell, 0, cell, 0];
  });
  const made = new BufferGeometry();
  for (const [name, values, size] of [['position', corners.flatMap((p) => p.toArray()), 3], ['normal', normals, 3], ['uv', cells, 2]]) made.setAttribute(name, new Float32BufferAttribute(values, size));
  return made;
}

/** Turned on a lathe around y. `outline`: [radius, height] from the bottom to the top, on the outside. */
export const lathe = (outline, segments = 16) => new LatheGeometry(outline.map(([r, y]) => new Vector2(r, y)), segments);

/** A plate in the plane of x and y, as thick as `depth` with its chamfers, halfway through on z = 0. `holes`: outlines too. */
export function plate(outline, depth, chamfer, { holes = [], steps = 2, curve = 6 } = {}) {
  const shape = outline instanceof Shape ? outline : new Shape(outline.map(([x, y]) => new Vector2(x, y)));
  shape.holes.push(...holes);
  return new ExtrudeGeometry(shape, { depth: depth - 2 * chamfer, bevelThickness: chamfer, bevelSize: chamfer, bevelOffset: -chamfer, bevelSegments: steps, curveSegments: curve }).translate(0, 0, chamfer - depth / 2);
}

/** A thick cord through these points. Its ends are open: hide them in something, or close it. */
export const cord = (points, radius, { closed = false, steps = 12, sides = 6 } = {}) => new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p)), closed), steps, radius, sides, closed);

/** A sheet of quads through `at(u, v)`, both from 0 to 1. Its outside is where u to the right and v up are seen the right way round. */
export function sheet(columns, rows, at) {
  const corner = (i, j) => at(i / columns, j / rows), all = [];
  for (let i = 0; i < columns; i++) for (let j = 0; j < rows; j++) { const [a, b, c, d] = [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)]; all.push(...a, ...b, ...c, ...a, ...c, ...d); }
  return new BufferGeometry().setAttribute('position', new Float32BufferAttribute(all, 3));
}

/** A point of her head in the axes of the anchor `face`: degrees to her left from the front, degrees up, and how far above her skin. Measured on the model, to 0.02 but on her eyes. */
export function onFace(left, up, above = 0) {
  const [a, e] = [left, up].map((x) => x * Math.PI / 180), radius = 0.523 + 0.0009 * up + 0.022 * Math.max(0, Math.cos(a)) + above;
  return [radius * Math.sin(a) * Math.cos(e), radius * Math.sin(e), radius * Math.cos(a) * Math.cos(e) - 0.546];
}

/** A slab laid on her head, which follows it and goes under her skin at its edge. `at`: its middle, and `turn`, in degrees. `outline(angle)`: its edge around that middle, in units of the anchor. */
export function spread([left, up], turn, outline, thick, { sides = 20 } = {}) {
  const [c, s] = [Math.cos(turn * Math.PI / 180), Math.sin(turn * Math.PI / 180)], DEGREES = 180 / Math.PI / 0.53;
  const RINGS = [[1, -0.03], [1, 0.45 * thick], [0.93, 0.85 * thick], [0.78, thick], [0.4, thick], [0, thick]]; // how far out, how high: a round chamfer
  return sheet(sides, RINGS.length - 1, (u, v) => {
    const [out, high] = RINGS[Math.round(v * (RINGS.length - 1))], [x, y] = outline(u % 1 * 2 * Math.PI).map((k) => k * out);
    return onFace(left + (x * c - y * s) * DEGREES / Math.cos(up * Math.PI / 180), up + (x * s + y * c) * DEGREES, high);
  });
}
/** The edge of a rounded strip, for `spread`. */
export const strip = (long, wide) => (angle) => [Math.cos(angle), Math.sin(angle)].map((k, i) => (i ? wide : long) / 2 * Math.sign(k) * Math.sqrt(Math.abs(k)));

/** How far the skin of her body is from its middle at a height, in the axes of the anchor `torso`. Measured on the model, without her abdomen. */
const TRUNK = [[-0.7, 0.12], [-0.6, 0.215], [-0.5, 0.3], [-0.4, 0.345], [-0.3, 0.38], [-0.2, 0.4], [-0.1, 0.408], [0, 0.39], [0.1, 0.34], [0.2, 0.27], [0.3, 0.2]];
/** A point of her body in the axes of the anchor `torso`: degrees to her left from the front, height, and how far above her skin. */
export function onTrunk(left, y, above = 0) {
  const a = left * Math.PI / 180, i = Math.max(1, TRUNK.findIndex(([high]) => high >= y)), [[low, r], [high, s]] = [TRUNK[i - 1], TRUNK[i]], radius = r + (s - r) * (y - low) / (high - low) + above;
  return [radius * Math.sin(a), y, radius * Math.cos(a)];
}

/** Ways that point all around, evenly spread over a ball, from the top to the bottom. */
export const allAround = (count) => Array.from({ length: count }, (_, i) => { const y = 1 - (2 * i + 1) / count, turn = i * 2.39996; return new Vector3(Math.sqrt(1 - y * y) * Math.cos(turn), y, Math.sqrt(1 - y * y) * Math.sin(turn)); });
