// Gives the tiles of a raw building the colour of its picture, before batiment.mjs: node tuiles.mjs <raw.glb> <out.glb> <r,g,b,from,to[,contrast[,above]]>...
// r,g,b: the mean colour wanted. from,to: the part of the width where that roof is, 0 at the left and 1 at the right. contrast: how far each tile goes from that mean, 1 when left out (contrast stretch). above: only from that share of the height up, 0 when left out. Meshy brings red tiles out too red and too dark.
// Only what looks up and is redder than stone changes: walls, doors and bricks stay as they are.
// --slate, first: the slates instead, what looks up and is no warmer than grey; Meshy brings them out almost black.
// --brick, first: the brick walls instead, what stands upright and is redder than stone.
// --slate-walls: the slates of the walls as well, but not their pale stones. --thatch: grey-brown thatch. --paint: red woodwork, shutters and doors, whichever way it looks; after the tiles, or it takes them too.
// --glazed: the yellow tiles of a glazed roof alone, that the sun of the game turns to salmon. It also takes a building already lightened: its texture then stays in WebP.
import { NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp';

const mode = process.argv[2].startsWith('--') ? process.argv[2] : '', [input, output, ...roofs] = process.argv.slice(mode ? 3 : 2);
const wanted = { '': (r, g) => r > 1.3 * g, '--slate': (r, g, b) => r <= 1.05 * b, '--slate-walls': (r, g, b) => r <= 1.05 * b && g < 100, '--thatch': (r, g) => r > 1.08 * g, '--paint': (r, g) => r > 2.2 * g, '--brick': (r, g) => r > 1.3 * g, '--glazed': (r, g, b) => g > 0.55 * r && r > 2 * b && r > 90 }[mode], anyWay = mode === '--slate-walls' || mode === '--paint';
if (!wanted || !roofs.length || roofs.some((roof) => ![5, 6, 7].includes(roof.split(',').length) || roof.split(',').some((v) => v === '' || Number.isNaN(Number(v))))) throw new Error('arguments : voir le début du fichier');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE), doc = await io.read(input), prim = doc.getRoot().listMeshes()[0].listPrimitives()[0], texture = prim.getMaterial().getBaseColorTexture();
const p = prim.getAttribute('POSITION'), uv = prim.getAttribute('TEXCOORD_0'), ids = prim.getIndices().getArray(), { data, info: { width: w, height: h } } = await sharp(texture.getImage()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const left = p.getMin([])[0], wide = p.getMax([])[0] - left, foot = p.getMin([])[1], tall = p.getMax([])[1] - foot;
for (const roof of roofs) {
  const [r, g, b, from, to, contrast = 1, above = 0] = roof.split(',').map(Number), want = [r, g, b], tiles = new Uint8Array(w * h), sum = [0, 0, 0]; let n = 0;
  for (let t = 0; t < ids.length; t += 3) {
    const [A, B, C] = [0, 1, 2].map((k) => p.getElement(ids[t + k], [])), [a, c, d] = [0, 1, 2].map((k) => uv.getElement(ids[t + k], []).map((v, j) => v * (j ? h : w)));
    const U = B.map((v, j) => v - A[j]), V = C.map((v, j) => v - A[j]), N = [U[1] * V[2] - U[2] * V[1], U[2] * V[0] - U[0] * V[2], U[0] * V[1] - U[1] * V[0]], x = ((A[0] + B[0] + C[0]) / 3 - left) / wide;
    if ((mode === '--brick' ? Math.abs(N[1]) > 0.2 * Math.hypot(...N) : !anyWay && N[1] < 0.2 * Math.hypot(...N)) || x < from || x > to || (A[1] + B[1] + C[1]) / 3 < foot + above * tall) continue; // tiles look up, walls look sideways
    const area = (c[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (c[1] - a[1]), low = (j) => Math.max(0, Math.floor(Math.min(a[j], c[j], d[j])) - 1), high = (j, m) => Math.min(m - 1, Math.ceil(Math.max(a[j], c[j], d[j])) + 1), e = -2 / Math.sqrt(Math.abs(area) + 1);
    for (let y = low(1); y <= high(1, h); y++) for (let X = low(0); X <= high(0, w); X++) {
      const s = ((X - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (y - a[1])) / area, q = ((c[0] - a[0]) * (y - a[1]) - (X - a[0]) * (c[1] - a[1])) / area, i = y * w + X;
      if (s >= e && q >= e && s + q <= 1 - e && wanted(data[i * 3], data[i * 3 + 1], data[i * 3 + 2])) tiles[i] = 1;
    }
  }
  tiles.forEach((on, i) => { if (on) { n++; sum.forEach((_, j) => sum[j] += data[i * 3 + j]); } });
  if (!n) throw new Error('aucune tuile à cet endroit');
  const gain = want.map((v, j) => v * n / sum[j]);
  tiles.forEach((on, i) => { if (on) gain.forEach((k, j) => { data[i * 3 + j] = Math.max(0, Math.min(255, want[j] + (data[i * 3 + j] * k - want[j]) * contrast)); }); });
  console.log(`${input} : tuiles ${sum.map((v) => Math.round(v / n))} -> ${want}, ${(n / w / h * 100).toFixed(1)} % de la texture`);
}
const { xmp } = await sharp(texture.getImage()).metadata(), webp = texture.getMimeType() === 'image/webp'; let image = sharp(data, { raw: { width: w, height: h, channels: 3 } }); image = webp ? image.webp({ quality: 88, smartSubsample: true }) : image.png(); if (xmp) image = image.withXmp(xmp.toString('utf8'));
texture.setImage(await image.toBuffer()).setMimeType(webp ? 'image/webp' : 'image/png');
await io.write(output, doc);
