import assert from 'node:assert/strict';
import test from 'node:test';
import { PerspectiveCamera, Vector3 } from 'three';
import realLine from '../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import realSpots from '../../referentiel/lignes/lyon-valensole/emplacements.json' with { type: 'json' };
import type { Line, Spot } from '../../commun/line.ts';
import { ALONG, FARTHEST, FREELY, aimAt, createOrbit, follow, frame, origin, poseAt, rebase, yawOf, type Aim, type Pose } from './camera.ts';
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

/** The view behind her, settled, and what a player does with it. `gap`: radians between the view and its usual place, seen from her. */
function orbiting(calm = false) {
  const camera = new PerspectiveCamera(60, 390 / 844, 1, 90_000), at = pose(939_628, 6_309_076, 170), orbit = createOrbit(camera, calm);
  rebase(at.x, at.y);
  const bee = new Vector3(at.x - origin.x, at.z, origin.y - at.y), from = () => camera.position.clone().sub(bee);
  const go = (seconds: number, usual?: Aim) => { for (let i = 0; i < Math.max(1, seconds * 60); i++) follow(camera, at, seconds && 1 / 60, ALONG, undefined, orbit.aim ?? usual); camera.updateMatrixWorld(); };
  go(0);
  const usual = from();
  /** Where a far thing straight ahead of her is on the screen, from left to right. */
  const ahead = () => bee.clone().add(new Vector3(0, 0, -5000).applyAxisAngle(new Vector3(0, 1, 0), yawOf(at))).project(camera).x;
  /** Is a place of the map in the picture, once the view that shows it has had `seconds` to come? */
  const sees = (spot: { x: number; y: number; z: number }, seconds: number) => { go(seconds, aimAt(at, spot)); const { x, y, z } = new Vector3(spot.x - origin.x, spot.z, origin.y - spot.y).project(camera); return z < 1 && Math.abs(x) < 1 && Math.abs(y) < 1; };
  return { orbit, go, sees, from, ahead, gap: () => from().angleTo(usual) };
}
/** The same, for the distance. `bee`: where she is in the picture. */
function zooming(calm = false) {
  const camera = new PerspectiveCamera(60, 390 / 844, 1, 90_000), at = pose(939_628, 6_309_076, 170), orbit = createOrbit(camera, calm);
  rebase(at.x, at.y);
  const her = () => new Vector3(at.x - origin.x, at.z, origin.y - at.y);
  const go = (seconds: number) => { for (let i = 0; i < Math.max(1, seconds * 60); i++) follow(camera, at, seconds && 1 / 60, ALONG, undefined, orbit.aim, orbit.back); camera.updateMatrixWorld(); };
  go(0);
  return { orbit, camera, go, from: () => camera.position.clone().sub(her()), bee: () => her().project(camera).setZ(0) };
}
test('a drag turns the view around her at once, the landscape goes with the finger, and it stays there', () => {
  const { orbit, go, from, ahead, gap } = orbiting(), before = ahead();
  assert.equal(orbit.aim, undefined);
  orbit.drag(40, 0); go(1 / 60);
  assert.ok(Math.abs(gap() - 40 * 0.0065 * Math.cos(ALONG.tilt)) < 0.01, `${gap()}`);
  assert.ok(ahead() > before + 0.1, `${before}, then ${ahead()}`);
  orbit.drag(400, 0); go(20);
  assert.ok(gap() > 2 && Math.abs(from().length() - 5.2) < 1e-6);
  const high = from().y; orbit.drag(0, 50); go(1 / 60); assert.ok(from().y > high);
});
test('however far the finger goes, the view stays above what the tube clears, and never goes over her head', () => {
  const { orbit, go, from } = orbiting();
  orbit.drag(0, 9000); go(1 / 60); assert.ok(Math.abs(from().y - 5.2 * Math.sin(1.5)) < 1e-6);
  orbit.drag(0, -9000); go(1 / 60); assert.ok(Math.abs(from().y + 5.2 * Math.sin(0.25)) < 1e-6); // 1.3 m under her, and nothing is within 5.5 m
});
test('between two bounds the view stops at each one, and never goes round', () => {
  const camera = new PerspectiveCamera(), orbit = createOrbit(camera, false), turns: [number, number] = [-2, 1];
  for (let i = 0; i < 30; i++) orbit.drag(200, 0, undefined, turns); assert.equal(orbit.aim!.turn, 1);
  for (let i = 0; i < 30; i++) orbit.drag(-200, 0, undefined, turns); assert.equal(orbit.aim!.turn, -2);
  orbit.drag(-200, 0); assert.ok(orbit.aim!.turn > 2.9); // without them, all around again
});
test('the way back is smooth, the shortest, and leaves nothing of the drag', () => {
  const { orbit, go, gap } = orbiting();
  for (let i = 0; i < 30; i++) orbit.drag(200, 0); // six times around her
  go(1); const away = gap();
  orbit.centre();
  assert.equal(orbit.aim, undefined);
  go(1 / 60); assert.ok(away - gap() < 0.2, 'no jump');
  let most = 0; for (let i = 0; i < 60; i++) { const last = gap(); go(1 / 60); most = Math.max(most, gap() - last); }
  assert.ok(most < 1e-9, 'it never moves away');
  go(8); assert.ok(gap() < 1e-3);
});
test('the way back that nobody pressed starts slowly', () => {
  const left = (softly: boolean) => { const { orbit, go, gap } = orbiting(); orbit.drag(300, 0); go(1); const away = gap(); orbit.centre(undefined, softly); go(0.25); const soon = gap() / away; go(4); return [soon, gap() / away]; };
  const [pressed, alone] = [left(false), left(true)];
  assert.ok(pressed[0] < 0.7 && alone[0] > 0.9, `${pressed} ${alone}`); assert.ok(alone[1] < 0.01);
});
test('the way back is a cut for who asked for less motion, and nothing happens to a view that did not move', () => {
  const { orbit, go, gap } = orbiting(true);
  orbit.drag(300, 60); go(1); assert.ok(gap() > 1);
  orbit.centre(); go(1 / 60); assert.ok(gap() < 1e-6);
  const other = orbiting(), camera = new PerspectiveCamera(); camera.userData.aim = { turn: 1, tilt: 0 };
  createOrbit(camera, true).centre(true); assert.deepEqual(camera.userData.aim, { turn: 1, tilt: 0 }); // the trunk turns the view too
  other.orbit.centre(); other.go(1); assert.ok(other.gap() < 1e-6);
});
test('an object that can now be touched takes the view back, once: he may turn it again', () => {
  for (const calm of [false, true]) {
    const { orbit, ...view } = orbiting(calm), sees = () => view.sees({ x: 939_688, y: 6_308_956, z: 570 }, calm ? 1 / 60 : 4); // at once for who asked for less motion
    orbit.shows(); view.sees({ x: 939_688, y: 6_308_956, z: 570 }, 4); assert.ok(sees());
    orbit.drag(480, 0); assert.ok(!sees(), 'behind him');
    orbit.shows('roof-1'); assert.equal(orbit.aim, undefined); assert.ok(sees(), 'it comes in reach');
    orbit.drag(480, 0); orbit.shows('roof-1'); assert.ok(!sees(), 'the same one leaves him the view');
    orbit.shows(); orbit.shows('roof-1'); assert.ok(sees(), 'the landscape opens on it again');
    orbit.drag(480, 0); orbit.shows('tree-2'); assert.ok(sees(), 'another one');
    orbit.drag(480, 0); orbit.shows(); assert.ok(!sees(), 'nothing waits');
  }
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
  const air = () => [...U.waves, ...U.rolls, U.share, U.beat, U.drift, U.shade].flatMap(u => u.value.toArray());
  setAir(1_782_907_200_000, JULY, 2);
  const before = air();
  setAir(0, { ...JULY, windFrom: 10 }, 2); setAir(1_782_907_200_000, JULY, 2);
  assert.deepEqual(air(), before);
  for (let windFrom = 0; windFrom < 360; windFrom += 15) { setAir(0, { ...JULY, windFrom }, 0); for (const k of U.waves.flatMap(u => u.value.toArray())) assert.ok(Math.abs(k * 30_000 - Math.round(k * 30_000)) < 1e-6); }
});

/** Seconds during which what lies on a spot is on the screen of a phone held upright, from 30 before she passes to 20 after. `turns`: does the view turn towards it? */
function secondsSeen(spot: Spot, speed: number, turns = true): number {
  const line = realLine as Line, camera = new PerspectiveCamera(60, 1, 1, 90_000), step = 0.25, there = new Vector3();
  frame(camera, 390, 844);
  let seen = 0;
  for (let second = -30; second <= 20; second += step) {
    const pose = poseAt(line, Math.min(line.length, Math.max(0, spot.s + second * speed / 3.6)));
    rebase(pose.x, pose.y);
    follow(camera, pose, second === -30 ? 0 : step, ALONG, undefined, turns && second > -30 ? aimAt(pose, spot) : undefined); // the view comes from its usual side
    camera.updateMatrixWorld();
    there.set(spot.x - origin.x, spot.z + 1.5, origin.y - spot.y).project(camera);
    if (Math.abs(there.x) < 0.9 && Math.abs(there.y) < 0.9 && there.z < 1) seen += step;
  }
  return seen;
}
test('whatever its side, an object of the real line is on the screen long enough to be touched', () => {
  const spots = (realSpots as Spot[]).slice(1); // she takes off beside the first one
  for (const [speed, least] of [[5, 3], [25, 25], [60, 25]]) { // slow, the deepest gorge hides one of them for most of the time
    const seen = spots.map(spot => secondsSeen(spot, speed)).sort((a, b) => a - b);
    assert.ok(seen[0] >= least, `${speed} km/h: ${seen.slice(0, 5)} s at worst, ${seen[seen.length >> 1]} s half the time`);
  }
});

test('a zoom moves the view along its own line of sight, at once, and she stays at her place in the picture', () => {
  const { orbit, go, from, bee } = zooming(), usual = from(), seen = bee();
  assert.equal(orbit.moved, false);
  orbit.zoom(1.5); go(1 / 60);
  assert.ok(Math.abs(from().length() - 5.2 * 1.5) < 1e-6 && from().angleTo(usual) < 1e-6, `${from().toArray()}`);
  assert.ok(bee().distanceTo(seen) < 1e-6);
  assert.deepEqual([orbit.moved, orbit.aim], [true, undefined]); // the view still turns by itself towards what waits by the road
});
test('the zoom stops where she fills half the height of the screen, whatever the screen, and where the view is no longer surely clear', () => {
  for (const [w, h] of [[390, 844], [1280, 800], [844, 390]]) {
    const { orbit, go, from, camera } = zooming(); frame(camera, w, h);
    for (let i = 0; i < 50; i++) orbit.zoom(0.8);
    go(1 / 60);
    const half = from().length() * Math.tan(camera.fov * Math.PI / 360);
    assert.ok(Math.abs(1.5 / (2 * half) - 0.5) < 1e-6, `${w} × ${h}: ${from().length()} m`);
    for (let i = 0; i < 50; i++) orbit.zoom(1.25);
    go(1 / 60); assert.ok(Math.abs(from().length() - FARTHEST) < 1e-6);
  }
  assert.ok(FARTHEST < 10); // the line passes 5.5 m over all that lies within 10 m of it
});
test('on a screen so low that she fills half of it from the usual place, coming nearer does not move away', () => {
  for (const [w, h] of [[844, 340], [2560, 950]]) {
    const { orbit, go, from, camera } = zooming(); frame(camera, w, h);
    orbit.zoom(1 / 1.15); go(1); assert.ok(Math.abs(from().length() - 5.2) < 1e-6, `${w} × ${h}: ${from().length()} m`);
    assert.equal(orbit.moved, false); // no way back to press where nothing has moved
  }
});
test('a wheel that turns sideways zooms by nothing, and leaves no way back to press', () => {
  const { orbit } = zooming(); orbit.zoom(1); assert.equal(orbit.moved, false);
});
test('a phone that turns on its side keeps the zoom within what that screen allows', () => {
  const { orbit, go, from, camera } = zooming(); frame(camera, 390, 844);
  orbit.zoom(0.1); go(1); const near = from().length();
  frame(camera, 844, 390); go(5); assert.ok(from().length() > near + 1);
  frame(camera, 390, 844); go(5); assert.ok(Math.abs(from().length() - near) < 1e-2);
});
test('the way back undoes the zoom and the turn together, smoothly, or at once for who asked for less motion', () => {
  for (const calm of [false, true]) {
    const { orbit, go, from } = zooming(calm), usual = from();
    orbit.zoom(1.6); orbit.drag(200, 0); go(1);
    orbit.centre(); assert.equal(orbit.moved, false);
    go(1 / 60); assert.equal(from().distanceTo(usual) < 1e-6, calm);
    go(8); assert.ok(from().distanceTo(usual) < 1e-2);
  }
});
test('what comes in reach takes the zoom back like the turn', () => {
  const { orbit } = zooming();
  orbit.zoom(1.5); orbit.shows('roof-1'); assert.equal(orbit.moved, false);
  orbit.zoom(1.5); orbit.shows('roof-1'); assert.equal(orbit.moved, true);
});
