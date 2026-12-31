// The small buildings of a region, for the halts without a village of ours: node halte.mjs [region]...   (all of them without a name)
// Takes four finished buildings of moteur/public/modeles/ (moteur/src/build/kits.ts says which), gives them the colours of their style, cuts them down to a few hundred triangles, bakes them anew (cuisson.mjs) and lays them side by side in one file with one picture: halte-<region>.glb, one draw call for a whole halt.
import { Document, NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { quantize } from '@gltf-transform/functions';
import sharp from 'sharp';
import { APART, FRONT, KITS, PARTS, ROOM, fit, kitFile, lampsOf } from '../../moteur/src/build/kits.ts';
import { PLAIN, STYLES } from '../../moteur/src/build/styles.ts';
import { bake } from './cuisson.mjs';
import { occlusion } from './ombre.mjs';

const SIZE = 512, TRIANGLES = { home: 420, other: 420, tower: 480, inn: 600 }; // pixels of the picture of a part, a quarter of that of the file (choix de l'agent)
const LIGHTER = { volcan: 2 }; // basalt goes black without the large village and its light around it (choix de l'agent)
const MODELS = new URL('../../moteur/public/modeles/', import.meta.url).pathname, io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE);
const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), coded = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055), smooth = (a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); };
const decode = async (texture) => { const { data, info } = await sharp(texture.getImage()).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true }); return { data, width: info.width, height: info.height }; };

/** The tint and the metal of a card, as `model` of moteur/src/scene/materials.ts has them. */
function dye({ data }, { tint = PLAIN, metal }, lighter = 1) {
  for (let i = 0; i < data.length; i += 3) {
    const own = [0, 1, 2].map((k) => linear(data[i + k] / 255)), light = 0.2126 * own[0] + 0.7152 * own[1] + 0.0722 * own[2], blue = metal ? smooth(0.82, 1.02, own[2] / Math.max(own[0], 0.001)) : 0;
    const by = tint.map((v, k) => v + ((metal ?? tint)[k] - v) * blue);
    for (let k = 0; k < 3; k++) data[i + k] = Math.round(255 * coded(Math.min(1, (own[k] + (light - own[k]) * by[3]) * by[k] * lighter)));
  }
}

async function partOf(region, part) {
  const card = STYLES[region].pieces[KITS[region][part]], doc = await io.read(MODELS + card.file), [prim] = doc.getRoot().listMeshes()[0].listPrimitives(), material = prim.getMaterial();
  const read = (name) => { const attribute = prim.getAttribute(name); return new Float32Array(Array.from({ length: attribute.getCount() }, (_, i) => attribute.getElement(i, [])).flat()); };
  const map = await decode(material.getBaseColorTexture()); dye(map, card, LIGHTER[region]);
  const baked = await bake({ indices: new Uint32Array(prim.getIndices().getArray()), position: read('POSITION'), normal: read('NORMAL'), uv: read('TEXCOORD_0') }, [map], { triangles: TRIANGLES[part], size: SIZE, normalMap: await decode(material.getNormalTexture()) });
  const ao = occlusion(baked), p = baked.position, n = baked.normal, min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < p.length; i++) { min[i % 3] = Math.min(min[i % 3], p[i]); max[i % 3] = Math.max(max[i % 3], p[i]); }
  const sides = fit(part, max.map((v, k) => v - min[k])), { back } = ROOM[part], middle = [(min[0] + max[0]) / 2, min[1], part === 'inn' ? max[2] : back === null ? (min[2] + max[2]) / 2 : min[2]], from = APART * PARTS.indexOf(part);
  /** From the axes of the model to those of the floor: the inn is turned to its right, towards her chair. */
  const place = (v, way) => { const [x, y, z] = v.map((a, k) => (way ? a / sides[k] : (a - middle[k]) * sides[k])); return part === 'inn' ? [z + (way ? 0 : FRONT.x), y, -x + (way ? 0 : FRONT.z)] : [x, y, z + (way ? 0 : back ?? 0)]; };
  for (let i = 0; i < p.length; i += 3) {
    const [x, y, z] = place([...p.subarray(i, i + 3)]); p.set([x + from, y, z], i);
    const turned = place([...n.subarray(i, i + 3)], true), long = Math.hypot(...turned) || 1; n.set(turned.map((v) => v / long), i);
  }
  const lamps = lampsOf(region, part).map(([x, y, z, r]) => { const [a, b, c] = place([x, y, z]); return [a + from, b, c, r * Math.cbrt(sides[0] * sides[1] * sides[2])].map((v) => Math.round(v * 100) / 100); });
  return { ...baked, ao, lamps, extras: doc.getRoot().getAsset().extras };
}

async function kitOf(region) {
  const parts = []; for (const part of PARTS) parts.push(await partOf(region, part));
  const doc = new Document(), buffer = doc.createBuffer(), accessor = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const sheet = async (k) => sharp({ create: { width: 2 * SIZE, height: 2 * SIZE, channels: 3, background: '#808080' } }).composite(await Promise.all(parts.map(async ({ images }, i) => ({ input: await sharp(images[k].data, { raw: { width: SIZE, height: SIZE, channels: 3 } }).png().toBuffer(), left: i % 2 * SIZE, top: Math.floor(i / 2) * SIZE })))).removeAlpha().png().toBuffer().then((image) => sharp(image).resize(k ? SIZE : 2 * SIZE).webp({ quality: 80, smartSubsample: true }).toBuffer()); // the relief half as fine: it is seen from afar
  doc.createExtension(EXTTextureWebP).setRequired(true);
  const material = doc.createMaterial().setMetallicFactor(0).setRoughnessFactor(0.85).setBaseColorTexture(doc.createTexture().setImage(await sheet(0)).setMimeType('image/webp')).setNormalTexture(doc.createTexture().setImage(await sheet(1)).setMimeType('image/webp'));
  const scene = doc.createScene();
  parts.forEach(({ indices, position, normal, uv, ao }, i) => { // a primitive for each part: the engine puts them together again, as many times as a halt wants
    const prim = doc.createPrimitive().setMaterial(material).setIndices(accessor('SCALAR', new Uint16Array(indices))).setAttribute('POSITION', accessor('VEC3', position)).setAttribute('NORMAL', accessor('VEC3', normal))
      .setAttribute('TEXCOORD_0', accessor('VEC2', uv.map((v, k) => (v + (k % 2 ? Math.floor(i / 2) : i % 2)) / 2))).setAttribute('_AO', accessor('SCALAR', ao.map((v) => Math.round(v * 255) / 255)));
    scene.addChild(doc.createNode(PARTS[i]).setMesh(doc.createMesh(PARTS[i]).addPrimitive(prim)));
  });
  scene.setExtras({ lamps: parts.flatMap(({ lamps }) => lamps) });
  doc.getRoot().getAsset().extras = { ...parts[0].extras, transformed: 'simplified, recoloured and re-encoded for Hyperbzz' };
  await doc.transform(quantize({ pattern: /^(NORMAL|TEXCOORD_0)$/, quantizeNormal: 10, quantizeTexcoord: 14 }));
  const bytes = await io.writeBinary(doc); await io.write(MODELS + kitFile(region), doc);
  console.log(`${kitFile(region)} : ${parts.map(({ indices }) => indices.length / 3).join(' + ')} triangles, ${(bytes.length / 1000).toFixed(0)} Ko`);
}
const asked = process.argv.slice(2); for (const region of asked.length ? asked : Object.keys(KITS)) await kitOf(region);
