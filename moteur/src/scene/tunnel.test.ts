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
const FLAT = { x: 0, y: 0, z: 0, heading: 0, pitch: 0, bank: 0 }, HELD = { door: 1.4, s: 100, set: 1, wave: null, out: 0 } as const;
test('held, its rings stand on the ground', () => {
  const tunnel = createTunnel(false), phase = (s: number, speed = 0) => { tunnel.show('vision-tube', FLAT, speed, 0.1, { ...HELD, s }); return tunnel.phase; };
  assert.deepEqual([phase(100), phase(103, 80), phase(107.5)], [0, 3, 2.5]);
  tunnel.show('vision-tube', FLAT, 36, 0.1); // let go, it goes on from there
  assert.ok(Math.abs(tunnel.phase - 3.5) < 1e-9, `${tunnel.phase}`);
  tunnel.dispose();
});
test('under reduced motion the ground does not move them either, once she flies away from a station', () => {
  const tunnel = createTunnel(true), phase = (s: number, set: 0 | 1) => { tunnel.show('vision-tube', FLAT, 25, 0.1, { ...HELD, s, set }); return tunnel.phase; };
  assert.deepEqual([phase(102, 1), phase(103, 0), phase(104, 0)], [2, 2, 2]);
  tunnel.dispose();
});
test('a light runs along the rings, only while the tube takes her', () => {
  const tunnel = createTunnel(false), lit = (wave: number | null) => { tunnel.show('vision-tube', FLAT, 25, 0.1, { ...HELD, wave }); return tunnel.wave; };
  const off = lit(null), near = lit(10), far = lit(30);
  assert.ok(off >= 1e6); assert.equal(far - near, 20); assert.equal(lit(null), off);
  tunnel.show('vision-tube', FLAT, 25, 0.1, { ...HELD, wave: 10 }); tunnel.show('vision-tube', FLAT, 25, 0.1); assert.equal(tunnel.wave, off);
  tunnel.dispose();
});
test('its glass clears once she is outside', () => {
  const tunnel = createTunnel(false), clear = (held?: number) => { tunnel.show('vision-tube', FLAT, 25, 0.1, held === undefined ? undefined : { ...HELD, out: held }); return tunnel.clear; };
  assert.deepEqual([clear(1), clear(0.5), clear()], [1, 0.5, 0]);
  tunnel.dispose();
});
test('in an act the rings close to the lens fade, and are back before it ends', () => {
  const tunnel = createTunnel(false), aside = (held?: { set: 0 | 1; wave: number | null }) => { tunnel.show('vision-tube', FLAT, 25, 0.1, held && { ...HELD, ...held }); return tunnel.aside; };
  assert.deepEqual([aside(), aside({ set: 1, wave: null }), aside({ set: 0, wave: 20 }), aside({ set: 0, wave: 72 }), aside({ set: 0, wave: null })], [0, 1, 1, 0, 0]);
  tunnel.dispose();
});
test('it has a hole only where a station stands', () => {
  const tunnel = createTunnel(false);
  tunnel.show('vision-tube', FLAT, 25, 0.1); assert.ok(tunnel.hole >= 1e6, `${tunnel.hole}`);
  tunnel.show('vision-tube', FLAT, 25, 0.1, HELD); assert.equal(tunnel.hole, 1.4);
  tunnel.show('vision-tube', FLAT, 25, 0.1); assert.ok(tunnel.hole >= 1e6);
  tunnel.dispose();
});
