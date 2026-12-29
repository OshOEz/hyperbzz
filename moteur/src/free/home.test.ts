import assert from 'node:assert/strict';
import test from 'node:test';
import { wayHome, isHome, leftHome } from './home.ts';
import { createPilot } from './pilot.ts';

/** She is `metres` south of home and as high, her nose turned by `yaw`: 0 looks south, a half turn looks at it. */
const from = (metres: number, yaw = Math.PI) => createPilot(0, 0, metres, yaw), HOME = { x: 0, y: 0, z: 0 };
test('the arrow shows from 25 m on, and stays until 20', () => {
  assert.deepEqual([24, 26].map(metres => !!wayHome(from(metres), HOME, false)), [false, true]);
  assert.deepEqual([19, 21].map(metres => !!wayHome(from(metres), HOME, true)), [false, true]);
});
test('it tells the distance by 5 metres, by 10 past a hundred, and how much higher home is', () => {
  assert.deepEqual([47, 243].map(metres => wayHome(from(metres), HOME, true)!.metres), [45, 240]);
  assert.equal(wayHome(from(100), { x: 0, y: 30, z: 0 }, true)!.higher, 30);
});
test('ahead it points up, and to the right when home is on her right', () => {
  assert.ok(Math.abs(wayHome(from(100), HOME, true)!.angle) < 1e-9);
  assert.ok(Math.abs(wayHome(from(100, -Math.PI / 2), HOME, true)!.angle - Math.PI / 2) < 1e-9); // she looks west: north is on her right
});
test('she is home from above or from the side, and has left past 12 m', () => {
  assert.deepEqual([from(5), from(7)].map(s => isHome(s, HOME, 4)), [true, false]);
  assert.equal(isHome({ x: 0, y: 9, z: 3 }, HOME, 4), true); assert.equal(isHome({ x: 0, y: 30, z: 3 }, HOME, 4), false);
  assert.deepEqual([from(11), from(13)].map(s => leftHome(s, HOME)), [false, true]);
});
