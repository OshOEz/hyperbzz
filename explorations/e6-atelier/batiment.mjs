// Lightens one building for the game: node batiment.mjs <raw.glb> <out.glb> <max triangles>
// Keeps the normal map (texture baking), unlike alleger.mjs, and touches no other file.
import { NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { prune, quantize, weld } from '@gltf-transform/functions';
import sharp from 'sharp';
import { bake } from './cuisson.mjs';

const [input, output, limit] = process.argv.slice(2), triangles = Number(limit), SIZE = 1024;
if (!input || !output || !(triangles > 0)) throw new Error('usage : node batiment.mjs <brut.glb> <sortie.glb> <triangles au plus>');

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE);
const doc = await io.read(input), root = doc.getRoot();
const prims = root.listMeshes().flatMap((mesh) => mesh.listPrimitives());
if (prims.length !== 1) throw new Error(`${prims.length} primitives, une seule attendue`);
const [prim] = prims, material = prim.getMaterial(), color = material.getBaseColorTexture(), relief = material.getNormalTexture();
const xmp = (await sharp(color.getImage()).metadata()).xmp?.toString('utf8');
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
await doc.transform(prune({ keepExtras: true }), weld(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14 }));
for (const texture of root.listTextures()) texture.setImage(await sharp(texture.getImage()).resize(SIZE, SIZE, { fit: 'inside', withoutEnlargement: true })
  .webp({ quality: 82, smartSubsample: true }).toBuffer()).setMimeType('image/webp');
const after = prim.getIndices().getCount() / 3;
if (after > triangles) throw new Error(`${after} triangles, ${triangles} au plus`);
await io.write(output, doc);
console.log(`${output} : ${before} -> ${after} triangles, ${prim.getAttribute('POSITION').getCount()} sommets`);
