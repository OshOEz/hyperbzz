// Reads every GLB of bruts/, writes phone-sized variants and modeles.json to site/modeles/.
import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { Logger, NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { cloneDocument, meshopt, prune, quantize, unweld, weld } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import { bake, readTexel } from './cuisson.mjs';

const RAW = join(import.meta.dirname, 'bruts'), OUT = join(import.meta.dirname, 'site/modeles');
const DENSE = 10_000, TARGET = 8_000;

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder })
  .setVertexLayout(VertexLayout.SEPARATE).setLogger(new Logger(Logger.Verbosity.ERROR));

const primitives = (doc) => doc.getRoot().listMeshes().flatMap((mesh) => mesh.listPrimitives());
const decode = async (texture) => {
  const { data, info } = await sharp(texture.getImage()).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
};
const measure = (doc, weight) => {
  const sum = (count) => primitives(doc).reduce((total, prim) => total + count(prim), 0);
  return {
    poids: weight,
    triangles: sum((p) => (p.getIndices() ?? p.getAttribute('POSITION')).getCount() / 3),
    sommets: sum((p) => p.getAttribute('POSITION').getCount()),
    textures: doc.getRoot().listTextures().map((t) => `${t.getSize()?.[0]} px ${t.getMimeType().split('/')[1]}`),
  };
};

/** The AI-generated marker sits in the XMP of Meshy's images. Copy it to asset.extras, which survives losing the images. */
async function keepProvenance(doc) {
  const image = doc.getRoot().listTextures()[0]?.getImage();
  const xmp = image && (await sharp(image).metadata()).xmp?.toString('utf8');
  if (!xmp) return;
  const asset = doc.getRoot().getAsset();
  asset.extras = { ...asset.extras, provenance_xmp: xmp, transformed: 'simplified and re-encoded for Hyperbzz (exploration E6)' };
}

async function toWebp(doc, sizeOf) {
  doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const texture of doc.getRoot().listTextures()) {
    const size = sizeOf(texture);
    texture.setImage(await sharp(texture.getImage()).resize(size, size, { fit: 'inside', withoutEnlargement: true })
      .keepXmp().webp({ quality: 82, smartSubsample: true }).toBuffer()).setMimeType('image/webp');
  }
}

/** Replaces the texture by one flat colour per triangle: the texel at the centre of its UVs. */
export async function colorFaces(doc) {
  await doc.transform(unweld());
  for (const prim of primitives(doc)) {
    const material = prim.getMaterial(), texture = material?.getBaseColorTexture(), uv = prim.getAttribute('TEXCOORD_0');
    const factor = material?.getBaseColorFactor() ?? [1, 1, 1, 1], count = prim.getAttribute('POSITION').getCount();
    const map = texture && uv && await decode(texture), colors = new Uint16Array(4 * count);
    for (let i = 0; i < count; i += 3) {
      let linear = [1, 1, 1];
      if (map) {
        const corners = [0, 1, 2].map((k) => uv.getElement(i + k, []));
        const texel = readTexel(map, ...[0, 1].map((j) => (corners[0][j] + corners[1][j] + corners[2][j]) / 3));
        // glTF vertex colours are linear; 16 bits because 8 linear bits crush the dark browns.
        linear = [...texel].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      }
      const rgba = [...linear.map((v, j) => Math.round(v * factor[j] * 65535)), 65535];
      for (let k = 0; k < 3; k++) colors.set(rgba, 4 * (i + k));
    }
    for (const semantic of prim.listSemantics()) if (semantic !== 'POSITION') prim.setAttribute(semantic, null);
    prim.setAttribute('COLOR_0', doc.createAccessor().setType('VEC4').setArray(colors).setNormalized(true));
    material?.setBaseColorTexture(null).setNormalTexture(null).setMetallicRoughnessTexture(null).setOcclusionTexture(null)
      .setBaseColorFactor([1, 1, 1, 1]).setMetallicFactor(0).setRoughnessFactor(0.8);
  }
}

async function bakeDense(doc) {
  const [prim, ...others] = primitives(doc);
  if (others.length) throw new Error('modèle dense à plusieurs primitives : non géré');
  const material = prim.getMaterial(), color = material.getBaseColorTexture(), rough = material.getMetallicRoughnessTexture();
  if (!color) throw new Error('modèle dense sans texture de couleur : non géré');
  const xmp = (await sharp(color.getImage()).metadata()).xmp?.toString('utf8');
  const read = (name) => new Float32Array(prim.getAttribute(name).getArray());
  const baked = await bake(
    { indices: new Uint32Array(prim.getIndices().getArray()), position: read('POSITION'), normal: read('NORMAL'), uv: read('TEXCOORD_0') },
    await Promise.all([color, rough].filter(Boolean).map(decode)), { triangles: TARGET, size: 1024 });

  const accessor = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(doc.getRoot().listBuffers()[0]);
  for (const semantic of prim.listSemantics()) prim.setAttribute(semantic, null);
  prim.setIndices(accessor('SCALAR', baked.indices)).setAttribute('POSITION', accessor('VEC3', baked.position))
    .setAttribute('NORMAL', accessor('VEC3', baked.normal)).setAttribute('TEXCOORD_0', accessor('VEC2', baked.uv));
  const normalMap = material.getNormalTexture() ?? doc.createTexture();
  material.setNormalTexture(normalMap).setNormalScale(1).setOcclusionTexture(null).setEmissiveTexture(null);
  const targets = [color, rough, normalMap].filter(Boolean);
  for (const [i, texture] of targets.entries()) {
    const { data, width, height } = baked.images[i];
    let image = sharp(data, { raw: { width, height, channels: 3 } });
    if (xmp) image = image.withXmp(xmp);
    texture.setImage(await image.png().toBuffer()).setMimeType('image/png');
  }
  return `${baked.charts} îlots UV`;
}

const displayName = (id) => {
  const words = id.replace(/^(acc|adv|abeille)-/, '').replaceAll('-', ' ');
  return words[0].toUpperCase() + words.slice(1);
};

// Newest candidates first; the round low-poly bees of the first trial were rejected and go last.
const GROUPS = [
  ['Finalistes', /^abeille-/], ['Modèle détaillé', /^peluche-/], ['Autres essais', /^(?!acc-|adv-|[acd]-)/],
  ['Adversaires', /^adv-/], ['Accessoires', /^acc-/], ['Premier essai, rejeté', /^[acd]-/],
];
const groupOf = (id) => GROUPS.findIndex(([, pattern]) => pattern.test(id));

/** Concept pictures are named like r3-a-athlete.png for the models abeille-r3a-*. */
async function conceptFor(id) {
  const key = id.startsWith('peluche') ? 'r0-concept' : id.replace(/^abeille-(r\d+)([a-z]).*$/, '$1-$2-');
  const file = (await readdir(join(RAW, 'images')).catch(() => [])).find((name) => name.startsWith(key));
  if (!file) return undefined;
  const output = `${id}.concept.webp`;
  await sharp(join(RAW, 'images', file)).resize(480, 480, { fit: 'inside' }).keepXmp().webp({ quality: 80 }).toFile(join(OUT, output));
  return output;
}

async function lighten(file) {
  const id = basename(file, '.glb'), path = join(RAW, file);
  const doc = await io.read(path), raw = measure(doc, (await stat(path)).size), dense = raw.triangles > DENSE;
  const entry = { id, nom: displayName(id), groupe: GROUPS[groupOf(id)][0], concept: await conceptFor(id), type: id.startsWith('acc-') ? 'accessoire' : 'abeille', detaille: dense, brut: raw, variantes: {} };
  await keepProvenance(doc);
  // `face_material` lists one value per original triangle: megabytes of JSON that are wrong after simplification.
  for (const mesh of doc.getRoot().listMeshes()) { const { face_material, source_glb, ...extras } = mesh.getExtras(); mesh.setExtras(extras); }
  if (dense) await bakeDense(doc);
  else for (const material of doc.getRoot().listMaterials()) material.setNormalTexture(null);

  const faces = cloneDocument(doc);
  await colorFaces(faces);
  const rough = doc.getRoot().listMaterials().map((m) => m.getMetallicRoughnessTexture());
  await toWebp(doc, (texture) => (raw.triangles < 5000 || rough.includes(texture) ? 512 : 1024));

  for (const [name, variant] of [['texture', doc], ['faces', faces]]) {
    // Drop NORMAL first in `faces`: without it GLTFLoader turns flat shading on by itself.
    await variant.transform(prune({ keepExtras: true }), ...(name === 'texture' ? [weld()] : []), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 }));
    const fichier = `${id}.${name}.glb`, bytes = await io.writeBinary(variant);
    await writeFile(join(OUT, fichier), bytes);
    entry.variantes[name] = { fichier, ...measure(variant, bytes.length) };
    const packed = cloneDocument(variant);
    await packed.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
    entry.variantes[name].poidsMeshopt = (await io.writeBinary(packed)).length;
  }
  return entry;
}

async function selfTest() {
  // A 2 x 1 texture, red then blue, and two triangles whose UV centres fall on each half.
  const { Document } = await import('@gltf-transform/core');
  const doc = new Document(), buffer = doc.createBuffer();
  const accessor = (type, array) => doc.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const png = await sharp(Buffer.from([255, 0, 0, 0, 0, 255]), { raw: { width: 2, height: 1, channels: 3 } }).png().toBuffer();
  const material = doc.createMaterial().setBaseColorTexture(doc.createTexture().setImage(png).setMimeType('image/png'));
  const prim = doc.createPrimitive().setMaterial(material)
    .setAttribute('POSITION', accessor('VEC3', new Float32Array(18)))
    .setAttribute('TEXCOORD_0', accessor('VEC2', new Float32Array([0, 0, 0.4, 0, 0, 1, 0.6, 0, 1, 0, 1, 1])));
  doc.createMesh().addPrimitive(prim);
  await colorFaces(doc);
  const colors = prim.getAttribute('COLOR_0');
  assert.deepEqual([0, 2, 3, 5].map((i) => colors.getElement(i, []).map(Math.round)), [[1, 0, 0, 1], [1, 0, 0, 1], [0, 0, 1, 1], [0, 0, 1, 1]]);
  assert.deepEqual(prim.listSemantics().sort(), ['COLOR_0', 'POSITION']);
  console.log('auto-test : ok');
}

if (process.argv.includes('--test')) await selfTest();
else {
  // Unchanged files are kept from the last run (`--tout` redoes everything): a dense model costs 30 s and 1.6 GB.
  await mkdir(OUT, { recursive: true });
  const list = join(OUT, 'modeles.json'), known = await readFile(list, 'utf8').then((text) => JSON.parse(text).modeles, () => []);
  const files = await Promise.all((await readdir(RAW)).filter((name) => name.endsWith('.glb'))
    .map(async (file) => { const { size, mtimeMs } = await stat(join(RAW, file)); return { file, size, date: Math.round(mtimeMs) }; }));
  const modeles = [], order = (a, b) => groupOf(a.id) - groupOf(b.id) || a.id.localeCompare(b.id);
  // Smallest first, list saved after each one: if a dense model exhausts the memory, the others are already usable.
  for (const { file, size, date } of files.sort((a, b) => a.size - b.size)) {
    const start = Date.now(), before = known.find(({ id }) => `${id}.glb` === file);
    try {
      if (before?.brut.poids === size && before.brut.date === date && !process.argv.includes('--tout')) {
        modeles.push({ ...before, nom: displayName(before.id), groupe: GROUPS[groupOf(before.id)][0] });
        console.log(`${file} : inchangé`);
        continue;
      }
      const entry = await lighten(file);
      entry.brut.date = date;
      entry.preparation = { secondes: Math.round((Date.now() - start) / 1000), memoireMaxMo: Math.round(process.resourceUsage().maxRSS / 1000) };
      modeles.push(entry);
      const line = (name, m) => `${name} ${(m.poids / 1000).toFixed(0)} Ko, ${m.triangles} tri, ${m.sommets} som, ${m.textures.join(' + ') || 'sans texture'}${m.poidsMeshopt ? ` (meshopt : ${(m.poidsMeshopt / 1000).toFixed(0)} Ko)` : ''}`;
      console.log(`${file} (${entry.preparation.secondes} s, pic mémoire du processus ${entry.preparation.memoireMaxMo} Mo)\n  ${line('brut', entry.brut)}\n  ${line('texture', entry.variantes.texture)}\n  ${line('faces', entry.variantes.faces)}`);
    } catch (error) { // one broken or half-copied file must not stop the others
      console.error(`${file} : ignoré, ${error.message}`);
      process.exitCode = 1;
    }
    await writeFile(list, JSON.stringify({ modeles: modeles.toSorted(order) }, null, 1));
  }
  await writeFile(list, JSON.stringify({ modeles: modeles.toSorted(order) }, null, 1));
  const used = new Set(modeles.flatMap((m) => [m.concept, m.variantes.texture.fichier, m.variantes.faces?.fichier]));
  for (const file of await readdir(OUT)) if (/\.(glb|webp)$/.test(file) && !used.has(file)) await rm(join(OUT, file));
}
