// Brings the matters of a raw building to the colours of its picture, before batiment.mjs: node teinte.mjs <raw.glb> <out.glb> <matter>=<r,g,b[,contrast]>...
// matter: `red` (painted wood, chestnuts: far redder than green), `cold` (slate, blue doors: bluer than red), `stone` (the rest), or `all` for stone and cold together, a black stone being both.
// r,g,b: the mean colour wanted. contrast: how far each spot goes from that mean, 1 when left out; under 1, the joints of a wall fade into it. On every face: for the tiles of a roof only, see tuiles.mjs.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp';

const [input, output, ...wishes] = process.argv.slice(2), MATTERS = { red: ['red'], cold: ['cold'], stone: ['stone'], all: ['stone', 'cold'] };
const orders = wishes.map((wish) => { const [matter, values] = wish.split('='), list = (values ?? '').split(',').map(Number); return { matter, list, wrong: !MATTERS[matter] || ![3, 4].includes(list.length) || list.some(Number.isNaN) }; });
if (!orders.length || orders.some(({ wrong }) => wrong)) throw new Error('arguments : voir le début du fichier');
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS), doc = await io.read(input), texture = doc.getRoot().listMeshes()[0].listPrimitives()[0].getMaterial().getBaseColorTexture();
const { data, info: { width, height } } = await sharp(texture.getImage()).removeAlpha().raw().toBuffer({ resolveWithObject: true }), from = Buffer.from(data);
/** What a spot is made of, or null where nothing is painted. */
const matterOf = (i) => { const [r, g, b] = from.subarray(i, i + 3); return r + g + b < 30 ? null : r > 1.6 * g ? 'red' : r < 0.97 * b ? 'cold' : 'stone'; };
for (const { matter, list: [r, g, b, contrast = 1] } of orders) {
  const want = [r, g, b], sum = [0, 0, 0], spots = [];
  for (let i = 0; i < from.length; i += 3) if (MATTERS[matter].includes(matterOf(i))) { spots.push(i); sum.forEach((_, j) => sum[j] += from[i + j]); }
  if (!spots.length) throw new Error(`rien de « ${matter} » dans ce modèle`);
  const mean = sum.map((v) => v / spots.length);
  for (const i of spots) want.forEach((v, j) => { data[i + j] = Math.max(0, Math.min(255, v + (from[i + j] * v / mean[j] - v) * contrast)); });
  console.log(`${input} : ${matter} ${mean.map(Math.round)} -> ${want}, ${(spots.length * 3 / from.length * 100).toFixed(1)} % de la texture`);
}
const { xmp } = await sharp(texture.getImage()).metadata(); let image = sharp(data, { raw: { width, height, channels: 3 } }).png(); if (xmp) image = image.withXmp(xmp.toString('utf8'));
texture.setImage(await image.toBuffer()).setMimeType('image/png');
await io.write(output, doc);
