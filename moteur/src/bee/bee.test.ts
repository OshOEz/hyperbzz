import assert from 'node:assert/strict';
import test from 'node:test';
import { Object3D } from 'three';
import { openBee } from './bee.fake.ts';

test('in an act the tube stretches her along her length, and she leaves her board and what she holds', async () => {
  const { bee, dress, worn } = await openBee(), shown = (played?: Parameters<typeof bee.update>[5]) => { bee.update(2, 0, 0, 0.3, undefined, played); return [bee.group.scale.toArray(), worn().length]; };
  bee.carry(new Object3D()); // her cup, as in the game
  await dress(['acc-skateboard', 'acc-baguette']);
  assert.deepEqual(shown(), [[1.5, 1.5, 1.5], 2]);
  assert.deepEqual(shown({ name: 'cruise', at: 0, long: 4 }), [[0.75, 0.75, 6], 0]);
  assert.deepEqual(shown(), [[1.5, 1.5, 1.5], 2]);
});
