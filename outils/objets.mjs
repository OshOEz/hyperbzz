// Makes the objects that are written by code, each from its file in outils/objets/, and puts them with the other models.
//   node outils/objets.mjs [petanque-balls]...
// The same bytes come out each time: outils/objets.test.mjs holds the files to it. How to add one: docs/explorations/c5-objets.md.
// Same layout as the objects of Meshy, or the game would compile another shader in flight: see moteur/src/bee/gear.test.ts.
import { readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crc32, deflateSync } from 'node:zlib';
import { Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PALETTE } from './formes.mjs';

export const IDS = readdirSync(new URL('objets/', import.meta.url)).map((file) => file.replace('.mjs', '')).sort();
export const fileOf = (id) => new URL(`../moteur/public/modeles/${id}.glb`, import.meta.url);

/** A picture one pixel high, one pixel for each colour. Not compressed: the same bytes whatever the version of zlib. */
function picture(colours) {
  const chunk = (name, data) => { const body = Buffer.concat([Buffer.from(name), data]), ends = Buffer.alloc(8); ends.writeUInt32BE(data.length, 0); ends.writeUInt32BE(crc32(body), 4); return Buffer.concat([ends.subarray(0, 4), body, ends.subarray(4)]); };
  const head = Buffer.alloc(13); head.writeUInt32BE(colours.length, 0); head.writeUInt32BE(1, 4); head.set([8, 2], 8); // 8 bits, RGB
  return Buffer.concat([Buffer.from('\x89PNG\r\n\x1a\n', 'latin1'), chunk('IHDR', head), chunk('IDAT', deflateSync(Buffer.from([0, ...colours.flatMap((colour) => [...Buffer.from(colour.slice(1), 'hex')])]), { level: 0 })), chunk('IEND', Buffer.alloc(0))]);
}

export async function build(id) {
  const { default: parts } = await import(`./objets/${id}.mjs`), whole = mergeGeometries(parts()), { position, normal, uv } = whole.attributes;
  whole.computeBoundingBox();
  const middle = whole.boundingBox.getCenter(new Vector3()), size = whole.boundingBox.getSize(new Vector3()), longest = Math.max(...size), used = [...new Set(Array.from({ length: uv.count }, (_, i) => uv.getX(i)))];
  const known = new Map(), positions = [], normals = [], uvs = [], int16 = (x) => Math.round(x * 32767);
  const index = Array.from({ length: position.count }, (_, i) => {
    const at = middle.toArray().map((centre, k) => int16((position.getComponent(i, k) - centre) / longest * 2)), way = [0, 1, 2].map((k) => int16(normal.getComponent(i, k))), cell = used.indexOf(uv.getX(i)), key = [at, way, cell].join();
    if (!known.has(key)) { known.set(key, known.size); positions.push(...at, 0); normals.push(...way, 0); uvs.push(Math.round((cell + 0.5) / used.length * 65535), 32768); }
    return known.get(key);
  });
  const count = known.size, bounds = [0, 1, 2].map((k) => positions.filter((_, i) => i % 4 === k)), blocks = [Uint16Array.from(index), Int16Array.from(positions), Int16Array.from(normals), Uint16Array.from(uvs), picture(used.map((cell) => Object.values(PALETTE)[cell]))];
  if (count > 65535) throw new Error(`${id}: ${count} corners`);
  let length = 0;
  const views = blocks.map(({ byteLength }) => { const view = { buffer: 0, byteOffset: length, byteLength }; length += Math.ceil(byteLength / 4) * 4; return view; }), binary = Buffer.alloc(length);
  blocks.forEach((block, i) => binary.set(new Uint8Array(block.buffer, block.byteOffset, block.byteLength), views[i].byteOffset));
  Object.assign(views[0], { target: 34963 }); [[1, 8], [2, 8], [3, 4]].forEach(([i, byteStride]) => Object.assign(views[i], { byteStride, target: 34962 }));
  const json = JSON.stringify({
    asset: { version: '2.0', generator: 'Hyperbzz, outils/objets.mjs' }, extensionsUsed: ['KHR_mesh_quantization'], extensionsRequired: ['KHR_mesh_quantization'], scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: id, mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 1, NORMAL: 2, TEXCOORD_0: 3 }, indices: 0, material: 0 }] }],
    materials: [{ doubleSided: true, pbrMetallicRoughness: { metallicFactor: 0, baseColorTexture: { index: 0 } } }], textures: [{ sampler: 0, source: 0 }], samplers: [{}], images: [{ mimeType: 'image/png', bufferView: 4 }],
    accessors: [
      { bufferView: 0, componentType: 5123, count: index.length, type: 'SCALAR' }, { bufferView: 1, componentType: 5122, normalized: true, count, type: 'VEC3', min: bounds.map((all) => Math.min(...all)), max: bounds.map((all) => Math.max(...all)) },
      { bufferView: 2, componentType: 5122, normalized: true, count, type: 'VEC3' }, { bufferView: 3, componentType: 5123, normalized: true, count, type: 'VEC2' },
    ],
    bufferViews: views, buffers: [{ byteLength: length }],
  }), text = Buffer.from(json.padEnd(Math.ceil(json.length / 4) * 4)), header = Buffer.alloc(20), second = Buffer.alloc(8);
  header.write('glTF'); [2, 28 + text.length + length, text.length].forEach((x, i) => header.writeUInt32LE(x, 4 + 4 * i)); header.write('JSON', 16);
  second.writeUInt32LE(length, 0); second.write('BIN\0', 4);
  return { file: Buffer.concat([header, text, second, binary]), triangles: index.length / 3, middle: middle.toArray(), size: size.toArray(), longest };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const short = (all) => all.map((x) => Number(x.toFixed(3)));
  for (const id of process.argv.length > 2 ? process.argv.slice(2) : IDS) {
    const { file, triangles, middle, size, longest } = await build(id);
    writeFileSync(fileOf(id), file);
    // The pose that leaves an object where its file drew it, when that is in the axes of its anchor.
    console.log(`${id}: ${triangles} triangles, ${(file.length / 1024).toFixed(1)} Ko, ${short(size).join(' × ')}, as drawn: {"centred": true, "position": ${JSON.stringify(short(middle))}, "scale": ${JSON.stringify(short([longest, longest, longest]))}}`);
  }
}
