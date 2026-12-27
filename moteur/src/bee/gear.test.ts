import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Mesh, NearestFilter, Texture, type BufferGeometry, type InterleavedBufferAttribute, type MeshStandardMaterial, type Object3D } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import { itemSwatch } from './gear.ts';

const meshes = (root: Object3D) => { const all: Mesh<BufferGeometry, MeshStandardMaterial>[] = []; root.traverse(o => { if (o instanceof Mesh) all.push(o); }); return all; };
/** What WebGPU makes another pipeline for: how each attribute lies in its buffer, the buffers they share, and how the material is read. */
const recipe = ({ geometry, material }: Mesh<BufferGeometry, MeshStandardMaterial>) => {
  const attributes = ['position', 'normal', 'uv'].map(name => geometry.attributes[name] as InterleavedBufferAttribute), { map } = material;
  return {
    layout: attributes.map(({ array, data, offset = 0, itemSize, normalized }) => [array.constructor.name, Math.ceil((data?.stride ?? itemSize) * array.BYTES_PER_ELEMENT / 4) * 4, offset, itemSize, normalized]),
    buffers: new Set(attributes.map(attribute => attribute.data ?? attribute)).size, names: Object.keys(geometry.attributes).sort(), index: geometry.index?.array.constructor.name,
    filtered: map?.magFilter !== NearestFilter && map?.minFilter !== NearestFilter, side: material.side, transparent: material.transparent, metalness: material.metalness,
  };
};

test('the speck of the warm-up is made like every item, and once more mirrored', async () => {
  const loader = new GLTFLoader().register(parser => { parser.loadTextureImage = async () => new Texture(); return { name: 'no picture here' }; });
  const [speck, mirrored, ...others] = meshes(itemSwatch());
  assert.deepEqual([speck.scale.x, mirrored.scale.x, others.length, recipe(mirrored)], [1, -1, 0, recipe(speck)]);
  for (const { model } of accessories) if (model) {
    const file = readFileSync(new URL(`../../public/modeles/${model}`, import.meta.url)), { scene } = await loader.parseAsync(file.buffer.slice(file.byteOffset, file.byteOffset + file.length) as ArrayBuffer, '');
    // The filters of a file without any are those of the loader: a linear one.
    for (const mesh of meshes(scene)) assert.deepEqual({ ...recipe(mesh), filtered: true }, recipe(speck), model);
  }
});
