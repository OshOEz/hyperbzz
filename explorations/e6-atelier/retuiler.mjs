// Lays the glazed tiles of a roof anew, small and by the metre, on a finished model: node retuiler.mjs <model.glb> <out.glb> [width,course]
// width, course: of a tile, in metres of the model, 0.42,0.34 when left out. For a roof whose tiles Meshy brought out too large. Each slope gets rows of round-ended tiles with broken joints, drawn into the base colour from the place
// of each texel on the model (procedural texture baking); the hips and the ridge keep their picture, duller. Walls, wood and stone chimneys stay as they are. The colours and their shares: those of the picture of La Boucle des Tuiles.
import { NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp';

const [input, output, size = '0.42,0.34'] = process.argv.slice(2), [wide, course] = size.split(',').map(Number);
if (!output || !(wide > 0) || !(course > 0)) throw new Error('arguments : voir le début du fichier');
const GOLD = [192, 152, 96], OTHERS = [[0.38, [112, 54, 58]], [0.56, [144, 80, 68]], [0.8, [56, 56, 64]], [0.94, [68, 84, 80]], [1, GOLD]]; // up to that share of the draw
const SLOPE = 3, LATTICE = 6, KEPT = 0.72; // square metres from which facets that face the same way are a slope; tiles between two gold lines of the lozenges, and the share of gold left on them
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE), doc = await io.read(input), prim = doc.getRoot().listMeshes()[0].listPrimitives()[0], texture = prim.getMaterial().getBaseColorTexture();
const p = prim.getAttribute('POSITION'), uv = prim.getAttribute('TEXCOORD_0'), ids = prim.getIndices().getArray(), { data, info: { width: w, height: h } } = await sharp(texture.getImage()).removeAlpha().raw().toBuffer({ resolveWithObject: true }), from = Uint8Array.from(data);
const draw = (a, b, c) => { let n = Math.imul(a, 374761393) ^ Math.imul(b, 668265263) ^ Math.imul(c, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 2 ** 32; };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], mod = (a, n) => ((a % n) + n) % n;
const facets = Array.from({ length: ids.length / 3 }, (_, t) => {
  const at = [0, 1, 2].map((k) => p.getElement(ids[3 * t + k], [])), on = [0, 1, 2].map((k) => uv.getElement(ids[3 * t + k], []).map((v, j) => v * (j ? h : w))), [U, V] = [1, 2].map((k) => at[k].map((v, j) => v - at[0][j]));
  const N = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], long = Math.hypot(...N) || 1, n = N.map((v) => v / long); return { at, on, n, area: long / 2 };
}).filter(({ n }) => n[1] > 0.3 && n[1] < 0.95);
const slopes = []; // the ways the roofs face, the largest first
for (const facet of [...facets].sort((a, b) => b.area - a.area)) { const known = slopes.find(({ n }) => dot(n, facet.n) > 0.97); if (known) known.area += facet.area; else slopes.push({ n: facet.n, area: facet.area }); }
const tiled = (r, g, b) => Math.max(r, g, b) - Math.min(r, g, b) > 38 || r + g + b < 200; // stone is pale and grey
let laid = 0;
for (const { at, on: [a, c, d], n } of facets) {
  const slope = slopes.findIndex((one) => one.area > SLOPE && dot(one.n, n) > 0.97), across = [n[2], 0, -n[0]].map((v) => v / Math.hypot(n[0], n[2])), down = [n[0] * n[1], n[1] ** 2 - 1, n[2] * n[1]].map((v) => v / Math.hypot(n[0], n[2]));
  const area = (c[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (c[1] - a[1]), e = -1.5 / Math.sqrt(Math.abs(area) + 1), low = (j) => Math.max(0, Math.floor(Math.min(a[j], c[j], d[j])) - 1), high = (j, m) => Math.min(m - 1, Math.ceil(Math.max(a[j], c[j], d[j])) + 1);
  for (let y = low(1); y <= high(1, h); y++) for (let x = low(0); x <= high(0, w); x++) {
    const s = ((x - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (y - a[1])) / area, q = ((c[0] - a[0]) * (y - a[1]) - (x - a[0]) * (c[1] - a[1])) / area, i = 3 * (y * w + x), was = [from[i], from[i + 1], from[i + 2]];
    if (!(s >= e && q >= e && s + q <= 1 - e) || !tiled(...was)) continue;
    laid++;
    if (slope < 0) { if (was[0] < 1.6 * was[1]) continue; const grey = (was[0] + was[1] + was[2]) / 3; data.set(was.map((v, j) => (grey + (v - grey) * 0.6) * [0.72, 0.8, 0.85][j]), i); continue; }
    const here = at[0].map((v, j) => v + (at[1][j] - v) * s + (at[2][j] - v) * q), v = dot(here, down) / course;
    const seat = (row) => { const u = dot(here, across) / wide + (mod(row, 2) ? 0.5 : 0), column = Math.floor(u); return { row, column, aside: 2 * (u - column) - 1, along: v - row }; };
    let tile = seat(Math.floor(v)); const end = 1 - 0.38 * tile.aside ** 2; if (tile.along > end) tile = seat(tile.row + 1); // its end is round: beyond, one sees the tile under it
    const { row, column, aside, along } = tile, lift = along < 0 ? along + 0.38 : along + 0.38, luck = draw(row, column, slope), diagonal = [column + Math.ceil(row / 2), column - Math.floor(row / 2)].some((k) => mod(k, LATTICE) === 0);
    const [r, g, b] = diagonal && draw(column, row, 9) < KEPT ? GOLD : OTHERS.find(([share]) => luck <= share)[1], light = (0.82 + 0.36 * draw(row, column, 5)) * (0.55 + 0.45 * Math.min(1, Math.max(0, lift) / 0.5)) * (Math.abs(aside) > 0.9 ? 0.75 : 1);
    data.set([r, g, b].map((v) => Math.min(255, v * light)), i);
  }
}
if (!laid) throw new Error('aucune tuile sur ce modèle');
const { xmp } = await sharp(texture.getImage()).metadata(); let image = sharp(data, { raw: { width: w, height: h, channels: 3 } }).webp({ quality: 88, smartSubsample: true }); if (xmp) image = image.withXmp(xmp.toString('utf8'));
texture.setImage(await image.toBuffer()).setMimeType('image/webp');
await io.write(output, doc);
console.log(`${input} : ${slopes.filter(({ area }) => area > SLOPE).length} pans, ${(laid / w / h * 100).toFixed(1)} % de la texture`);
