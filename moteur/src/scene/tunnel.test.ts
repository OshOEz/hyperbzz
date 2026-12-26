import assert from 'node:assert/strict';
import test from 'node:test';
import { poseAt } from '../camera.ts';
import { createTunnel, RINGS, scrolled } from './tunnel.ts';

test('the rings scroll at her speed, and come back to the same place every gap', () => {
  assert.ok(Math.abs(scrolled(0, 25, 0.1) - 25 / 36) < 1e-9); // 25 km/h is 6.94 m/s
  assert.ok(Math.abs(scrolled(RINGS.gap - 1, 36, 0.2) - 1) < 1e-9);
  assert.equal(scrolled(2, 0, 1), 2); // at rest
});
test('a second of flight is the same in one picture or in sixty', () => {
  let phase = 0;
  for (let i = 0; i < 60; i++) phase = scrolled(phase, 39, 1 / 60);
  assert.ok(Math.abs(phase - scrolled(0, 39, 1)) < 1e-6);
});
test('the tube is hidden until it is asked for', () => {
  const pose = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, bank: 0 }, tunnel = createTunnel(false);
  for (const [view, shown] of [['tunnel', true], ['vision', false], ['vision-tube', true]] as const) { tunnel.show(view, pose, 25, 0.1); assert.equal(tunnel.group.visible, shown, view); }
  tunnel.dispose();
});
test('the tube bends as the line turns', () => {
  const at = (s: number) => ({ s, x: 0, y: 0, z: 0, lon: 0, lat: 0, heading: s * 0.3 }); // 0.3 degrees to the right every metre
  const pose = poseAt({ id: 'bend', version: 1, length: 200, points: [at(0), at(100), at(200)] }, 100), tunnel = createTunnel(false);
  tunnel.show('tunnel', pose, 25, 0.1);
  assert.ok(Math.abs(tunnel.bend - 0.3 * Math.PI / 180) < 1e-9, `${tunnel.bend}`);
  tunnel.dispose();
});
test('under reduced motion the rings do not scroll', () => {
  const pose = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, bank: 0 };
  for (const [calm, moves] of [[true, false], [false, true]] as const) {
    const tunnel = createTunnel(calm);
    tunnel.show('tunnel', pose, 25, 0.1);
    assert.equal(tunnel.phase > 0, moves);
    tunnel.dispose();
  }
});
