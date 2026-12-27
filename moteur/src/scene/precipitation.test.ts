import assert from 'node:assert/strict';
import test from 'node:test';
import type { Sprite } from 'three/webgpu';
import { CALM, type Weather } from '../../../commun/weather.ts';
import { DROPS, setAir } from './materials.ts';
import { createPrecipitation } from './precipitation.ts';
import type { View } from './scene.ts';

const T = Date.UTC(2026, 0, 10, 12), pose = { x: 0, y: 0, z: 300, heading: 170, pitch: 0, bank: 0 };

test('what falls is drawn only while it falls, and not in the tunnel view: the tube shelters her', () => {
  const falling = createPrecipitation(), [rain, snow] = falling.group.children as Sprite[];
  assert.deepEqual([rain, snow].map(({ visible, count }) => [visible, count]), [[true, DROPS], [true, DROPS]]); // so that the warm-up of the scene compiles both
  const seen = (weather: Partial<Weather>, view: View = 'vision') => { setAir(T, { ...CALM, ...weather }, 0); falling.show(view, pose, T, 20); return [rain.visible && rain.count > 0, snow.visible && snow.count > 0]; };
  assert.deepEqual(seen({}), [false, false]); // no draw call under a clear sky
  assert.deepEqual(seen({ precipitation: 3 }), [true, false]);
  assert.deepEqual(seen({ precipitation: 1, snowfall: 0.7 }), [false, true]);
  assert.deepEqual(seen({ precipitation: 3 }, 'vision-tube'), [true, false]);
  assert.deepEqual(seen({ precipitation: 3 }, 'tunnel'), [false, false]);
  falling.dispose();
});
