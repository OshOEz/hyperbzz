import assert from 'node:assert/strict';
import test from 'node:test';
import { snowDepths } from './snow.ts';
import { CALM as calm, type Weather } from './weather.ts';

const day = (w: Partial<Weather>) => Array<Weather>(24).fill({ ...calm, ...w });
const end = (hours: Weather[]) => snowDepths(hours).at(-1)!;

test('snow piles up, then melts', () => {
  assert.equal(end(day({ snowfall: 1, temperature: -2 })), 24);
  assert.ok(Math.abs(end([...day({ snowfall: 1, temperature: -2 }), ...day({ temperature: 6 })]) - 9.6) < 1e-9);
  assert.equal(end(day({ temperature: 20 })), 0);
});
test('rain takes snow away, but the water of falling snow is not rain', () => {
  const lying = day({ snowfall: 1, temperature: 0 });
  assert.ok(Math.abs(end([...lying, ...day({ precipitation: 2, temperature: 0 })]) - 19.2) < 1e-9);
  assert.equal(end([...lying, ...day({ precipitation: 1.4, snowfall: 1, temperature: 0 })]), 48);
});
test('one depth for each hour', () => assert.deepEqual(snowDepths(day({ snowfall: 1, temperature: -2 })).slice(0, 3), [1, 2, 3]));
