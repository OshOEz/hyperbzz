// Lightens one building for the game: node batiment.mjs <raw.glb> <out.glb> --triangles 4000 --height 3.6 [--turn 90] [--size 1024] [--mirror]
// `--cut 2.1 --above 7 --keep front` keeps what is in front of that depth and above that height, in metres, and puts the origin on the axle cut there: the sails of a mill. `--keep back`: the rest.
// `--cut=-3 --keep left` keeps what is to the left of that width, `--keep right` the rest, and centres it: the tower at the end of a wall, then the wall.
// `--mirror` swaps left and right, once turned: for a picture that shows the other side.
// The result is in metres, stands on y = 0, is centred on x and z, and its front looks towards +Z.
// Keeps the normal map (texture baking), unlike alleger.mjs, and touches no other file. Each vertex says how much of the sky it sees, `_AO`: see ombre.mjs.
import { parseArgs } from 'node:util';
import { NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { prune, quantize, weld } from '@gltf-transform/functions';
import sharp from 'sharp';
import { bake } from './cuisson.mjs';
import { occlusion } from './ombre.mjs';

const { values, positionals: [input, output] } = parseArgs({ allowPositionals: true, options: { mirror: { type: 'boolean' }, ...Object.fromEntries(['triangles', 'height', 'turn', 'size', 'cut', 'above', 'keep'].map((name) => [name, { type: 'string' }])) } });
const triangles = Number(values.triangles), height = Number(values.height), degrees = Number(values.turn ?? 0), SIZE = Number(values.size ?? 1024), cut = Number(values.cut), above = Number(values.above ?? 0), { keep } = values;
if (!output || !(triangles > 0 && height > 0 && SIZE > 0) || !Number.isFinite(degrees) || (keep && !(['front', 'back', 'left', 'right'].includes(keep) && Number.isFinite(cut + above)))) throw new Error('arguments : voir le début du fichier');

/** Applies the node's own transform, then turns, scales and centres the vertices themselves: the engine reads positions as metres. */
function place(prim, root) {
  const [node, ...others] = root.listNodes().filter((n) => n.getMesh());
  if (others.length) throw new Error('plusieurs nœuds portent un modèle, un seul attendu');
  const m = node.getWorldMatrix(), a = (degrees * Math.PI) / 180, side = values.mirror ? -1 : 1, turned = ([x, y, z]) => [side * (x * Math.cos(a) + z * Math.sin(a)), y, z * Math.cos(a) - x * Math.sin(a)];
  const linear = ([x, y, z]) => [0, 1, 2].map((j) => m[j] * x + m[4 + j] * y + m[8 + j] * z);
  const position = prim.getAttribute('POSITION'), normal = prim.getAttribute('NORMAL'), min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  const points = Array.from({ length: position.getCount() }, (_, i) => turned(linear(position.getElement(i, [])).map((v, j) => v + m[12 + j])));
  for (const p of points) p.forEach((v, j) => { min[j] = Math.min(min[j], v); max[j] = Math.max(max[j], v); });
  const k = height / (max[1] - min[1]), from = [(min[0] + max[0]) / 2, min[1], (min[2] + max[2]) / 2];
  position.setArray(new Float32Array(points.flatMap((p) => p.map((v, j) => (v - from[j]) * k))));
  normal.setArray(new Float32Array(points.flatMap((_, i) => { const n = turned(linear(normal.getElement(i, []))), l = Math.hypot(...n) || 1; return n.map((v) => v / l); })));
  if (values.mirror) prim.getIndices().setArray(prim.getIndices().getArray().map((_, i, all) => all[i % 3 ? i + (i % 3 === 1 ? 1 : -1) : i])); // or its faces would look inwards
  for (const n of root.listNodes()) n.setMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
  console.log(`${[0, 1, 2].map((j) => ((max[j] - min[j]) * k).toFixed(2)).join(' x ')} m (largeur, hauteur, profondeur)`);
}

/** Keeps one side of the plane z = cut. The triangles across it stay on both sides: each part hides the open end of the other. */
function split(prim) {
  const position = prim.getAttribute('POSITION'), indices = prim.getIndices().getArray(), kept = [], z = (i) => position.getElement(i, [])[2], axle = [];
  for (let t = 0; t < indices.length; t += 3) {
    const ids = [...indices.subarray(t, t + 3)], high = ids.some((i) => position.getElement(i, [])[1] > above), front = high && ids.some((i) => z(i) > cut), back = !high || ids.some((i) => z(i) <= cut);
    if (keep === 'front' ? front : back) kept.push(...ids);
    if (front && back) axle.push(...ids.map((i) => position.getElement(i, [])));
  }
  if (!axle.length) throw new Error('rien à couper à cette profondeur');
  const hub = [0, 1].map((j) => (Math.min(...axle.map((p) => p[j])) + Math.max(...axle.map((p) => p[j]))) / 2), reach = Math.max(...axle.map((p) => Math.hypot(p[0] - hub[0], p[1] - hub[1])));
  console.log(`axe en (${hub.map((v) => v.toFixed(2)).join(' ; ')} ; ${cut}), rayon de la coupe ${reach.toFixed(2)} m`);
  prim.getIndices().setArray(new Uint32Array(kept));
  if (keep === 'front') position.setArray(new Float32Array(Array.from({ length: position.getCount() }, (_, i) => position.getElement(i, []).map((v, j) => v - (hub[j] ?? cut))).flat()));
}

/** Keeps one side of the plane x = cut, and puts its middle on the origin. The triangles across it stay on both sides. */
function part(prim) {
  const position = prim.getAttribute('POSITION'), indices = prim.getIndices().getArray(), at = (i) => position.getElement(i, []), kept = [];
  for (let t = 0; t < indices.length; t += 3) { const ids = [...indices.subarray(t, t + 3)]; if (ids.some((i) => (at(i)[0] < cut) === (keep === 'left'))) kept.push(...ids); }
  const all = kept.map(at), [x, z] = [0, 2].map((j) => { const [low, high] = all.reduce(([a, b], p) => [Math.min(a, p[j]), Math.max(b, p[j])], [Infinity, -Infinity]); return (low + high) / 2; });
  if (!kept.length || kept.length === indices.length) throw new Error('rien à couper à cette largeur');
  console.log(`milieu gardé en x ${x.toFixed(2)}, z ${z.toFixed(2)}`);
  prim.getIndices().setArray(new Uint32Array(kept));
  position.setArray(new Float32Array(Array.from({ length: position.getCount() }, (_, i) => { const [a, y, b] = at(i); return [a - x, y, b - z]; }).flat()));
}

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE);
const doc = await io.read(input), root = doc.getRoot();
const prims = root.listMeshes().flatMap((mesh) => mesh.listPrimitives());
if (prims.length !== 1) throw new Error(`${prims.length} primitives, une seule attendue`);
const [prim] = prims, material = prim.getMaterial(), color = material.getBaseColorTexture(), relief = material.getNormalTexture();
const xmp = (await sharp(color.getImage()).metadata()).xmp?.toString('utf8');

place(prim, root);
if (keep) (['left', 'right'].includes(keep) ? part : split)(prim);

const before = prim.getIndices().getCount() / 3;
if (before > triangles) {
  const decode = async (texture) => {
    const { data, info } = await sharp(texture.getImage()).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height };
  };
  const read = (name) => new Float32Array(prim.getAttribute(name).getArray());
  const baked = await bake({ indices: new Uint32Array(prim.getIndices().getArray()), position: read('POSITION'), normal: read('NORMAL'), uv: read('TEXCOORD_0') },
    [await decode(color)], { triangles, size: SIZE, normalMap: relief && await decode(relief) });
  const accessor = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(root.listBuffers()[0]);
  for (const semantic of prim.listSemantics()) prim.setAttribute(semantic, null);
  prim.setIndices(accessor('SCALAR', baked.indices)).setAttribute('POSITION', accessor('VEC3', baked.position))
    .setAttribute('NORMAL', accessor('VEC3', baked.normal)).setAttribute('TEXCOORD_0', accessor('VEC2', baked.uv));
  if (!relief) material.setNormalTexture(doc.createTexture());
  for (const [i, texture] of [color, material.getNormalTexture()].entries()) {
    const { data, width, height } = baked.images[i];
    texture.setImage(await sharp(data, { raw: { width, height, channels: 3 } }).png().toBuffer()).setMimeType('image/png');
  }
}

material.setMetallicRoughnessTexture(null).setOcclusionTexture(null).setEmissiveTexture(null).setMetallicFactor(0).setRoughnessFactor(0.85);
// The "AI generated" marker sits in the XMP of Meshy's images: asset.extras survives the re-encoding.
if (xmp) root.getAsset().extras = { ...root.getAsset().extras, provenance_xmp: xmp, transformed: 'simplified and re-encoded for Hyperbzz' };
for (const mesh of root.listMeshes()) mesh.setExtras({});
doc.createExtension(EXTTextureWebP).setRequired(true);
await doc.transform(prune({ keepExtras: true }), weld());
const seen = occlusion({ indices: prim.getIndices().getArray(), position: prim.getAttribute('POSITION').getArray(), normal: prim.getAttribute('NORMAL').getArray() });
prim.setAttribute('_AO', doc.createAccessor().setType('SCALAR').setArray(seen.map((v) => Math.round(v * 255) / 255)).setBuffer(root.listBuffers()[0]));
await doc.transform(quantize({ pattern: /^(NORMAL|TEXCOORD_0)$/, quantizeNormal: 10, quantizeTexcoord: 14 })); // positions stay in metres
for (const texture of root.listTextures()) texture.setImage(await sharp(texture.getImage()).resize(SIZE, SIZE, { fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 82, smartSubsample: true }).toBuffer()).setMimeType('image/webp');
const after = prim.getIndices().getCount() / 3;
if (after > triangles) throw new Error(`${after} triangles, ${triangles} au plus`);
await io.write(output, doc);
console.log(`${output} : ${before} -> ${after} triangles, ${prim.getAttribute('POSITION').getCount()} sommets`);
