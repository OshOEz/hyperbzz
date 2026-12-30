import assert from 'node:assert/strict';
import test from 'node:test';
import { MeshStandardMaterial, Texture } from 'three';
import { createSkin } from './coat.ts';

test('a coat changes numbers only, never the shader; without one the painted colours come out as they are', () => {
  const map = new Texture(), { material, dye } = createSkin(new MeshStandardMaterial({ map, roughness: 0.7, metalness: 0 }));
  assert.deepEqual([material.map, material.roughness, material.metalness], [map, 0.7, 0]);
  const { colorNode, version } = material, { method, cNode } = colorNode as unknown as { method: string; cNode: { value: number } }; // mix(painted, coat, dyed)
  assert.equal(method, 'mix');
  const dyed = () => cNode.value;
  assert.equal(dyed(), 0);
  dye({ fur: '#ff0000', bands: '#00ff00', motif: 'tip', mark: '#0000ff' }); assert.equal(dyed(), 1);
  dye({ fur: '#102030', bands: '#405060' }); assert.equal(dyed(), 1);
  dye(); assert.equal(dyed(), 0);
  assert.deepEqual([material.colorNode === colorNode, material.version], [true, version]);
});
