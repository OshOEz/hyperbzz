import assert from 'node:assert/strict';
import test from 'node:test';
import { PerspectiveCamera, Vector3 } from 'three';
import { FREELY, follow, frame, origin, rebase, yawOf, type Pose } from './camera.ts';
import { U, setAir } from './scene/materials.ts';
import { JULY } from './bench.ts';

const pose = (x: number, y: number, heading: number): Pose => ({ x, y, z: 600, heading, pitch: 0, bank: 0 });

test('the origin depends on the place only, and stays within 22 km', () => {
  for (const [x, y] of [[842_000, 6_519_000], [939_628, 6_309_076], [855_001, 6_404_999]]) {
    rebase(0, 0); rebase(x, y);
    const direct = { ...origin };
    rebase(x + 40_000, y - 25_000); rebase(x, y);
    assert.deepEqual({ ...origin }, direct);
    assert.ok(Math.hypot(x - origin.x, y - origin.y) < 22_000);
    assert.equal(rebase(x, y), false);
  }
});

test('the camera stands behind her and looks where she goes', () => {
  const camera = new PerspectiveCamera(), at = pose(939_000, 6_309_000, 90);
  rebase(at.x, at.y);
  follow(camera, at, 0);
  const bee = new Vector3(at.x - origin.x, at.z, origin.y - at.y), look = camera.getWorldDirection(new Vector3());
  assert.ok(camera.position.x < bee.x - 3 && camera.position.y > bee.y && look.x > 0.7, `${camera.position.toArray()} ${look.toArray()}`);
  follow(camera, pose(939_000, 6_309_000, 0), 0); // a cut: no easing
  assert.ok(camera.getWorldDirection(look).z < -0.7);
  follow(camera, at, 0.016);
  assert.ok(camera.getWorldDirection(look).z < -0.7, 'eased, so still turned to the north');
});

test('in the free flight the view stands straight behind her, and rises smoothly over what comes under it', () => {
  const camera = new PerspectiveCamera(), at = pose(939_000, 6_309_000, 0), level = () => camera.position.y;
  rebase(at.x, at.y);
  let top = 590;
  const go = (dt: number) => follow(camera, at, dt, FREELY, ({ y }) => top + 1 - y);
  go(0);
  const free = level(), look = camera.getWorldDirection(new Vector3());
  assert.ok(Math.abs(camera.position.x - (at.x - origin.x) - (camera.position.z - (origin.y - at.y)) * Math.tan(yawOf(at))) < 1e-6 && look.z < -0.9 && free > 601 && free < 602, `${camera.position.toArray()}`);
  top = 604; go(1 / 60);
  assert.ok(level() > free && level() < free + 1, 'no jump');
  for (let i = 0; i < 120; i++) go(1 / 60);
  assert.ok(Math.abs(level() - 605) < 0.01);
  follow(camera, at, 0);
  assert.ok(level() < 602, 'back on the line, nothing is left of it');
});

test('no screen sees wider than a desktop, and the desktop and the upright phone keep their angle', () => {
  const camera = new PerspectiveCamera(), angle = (w: number, h: number) => { frame(camera, w, h); return camera.fov; };
  assert.deepEqual([angle(1280, 800), angle(390, 651)], [46, 60]);
  for (const [w, h] of [[844, 390], [844, 340], [1920, 1080]]) {
    const across = 2 * Math.atan(Math.tan(angle(w, h) * Math.PI / 360) * w / h) * 180 / Math.PI;
    assert.ok(across > 68 && across < 69, `${w} × ${h}: ${across}`);
  }
});

test('the air of an instant is always the same, and its waves fit the lattice of the origin', () => {
  const air = () => [U.waves, U.beat, U.drift, U.shade].flatMap(u => u.value.toArray());
  setAir(1_782_907_200_000, JULY, 2);
  const before = air();
  setAir(0, { ...JULY, windFrom: 10 }, 2); setAir(1_782_907_200_000, JULY, 2);
  assert.deepEqual(air(), before);
  for (const k of U.waves.value.toArray()) { const turns = (k * 30_000) / (2 * Math.PI); assert.ok(Math.abs(turns - Math.round(turns)) < 1e-6); }
});
