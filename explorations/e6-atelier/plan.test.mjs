import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fit, gapOf, groundAt, marksOf, placeOf, project, tallAt } from './plan.mjs';

const RAD = Math.PI / 180, camera = { right: 0, front: 0, up: 12, yaw: 0, pitch: 9 * RAD, focal: 1100, width: 1536, height: 864 };
const box = ([w, h, d]) => [[-w, 0, d], [w, 0, d], [w, 0, -d], [w, h, d], [-w, h, d], [w, h, -d]].map(([x, y, z]) => [x / 2, y, z / 2]);
const HOUSES = [{ size: [12, 6, 6], at: [-6, -42], turn: -15 }, { size: [5, 14, 5], at: [7, -46], turn: 10 }, { size: [5, 4, 4], at: [-12, -30], turn: 25 }, { size: [6, 4, 4], at: [11, -31], turn: -20 }];
const put = ({ at, turn }, [x, y, z]) => { const c = Math.cos(turn * RAD), s = Math.sin(turn * RAD); return [at[0] + x * c + z * s, y, at[1] + z * c - x * s]; };
const survey = (noise = () => 0) => ({ width: 1536, height: 864, fov: 2 * Math.atan(432 / 1100) / RAD, horizon: 432 - 1100 * Math.tan(9 * RAD), buildings: HOUSES.map((house, i) => ({ name: `h${i}`, up: 0, points: box(house.size).map((at) => ({ at, px: project(camera, put(house, at)).slice(0, 2).map((v) => v + noise()) })) })) });

test('finds the camera and the buildings back', () => {
  const found = fit(survey());
  assert.ok(Math.abs(found.camera.up - 12) < 0.05 && Math.abs(found.camera.pitch - camera.pitch) < 0.002, JSON.stringify(found.camera));
  HOUSES.forEach(({ at, turn }, i) => { const { right, front, turn: a } = found.bodies[i]; assert.ok(Math.hypot(right - at[0], front - at[1]) < 0.2 && Math.abs(a / RAD - turn) < 0.5, `${i}: ${right} ${front} ${a / RAD}`); });
});

test('stays within a metre between the buildings when each mark is two pixels off', () => {
  let seed = 1; const noise = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 * 4 - 2; }, { bodies } = fit(survey(noise));
  for (let i = 1; i < HOUSES.length; i++) assert.ok(Math.abs(Math.hypot(bodies[i].right - bodies[0].right, bodies[i].front - bodies[0].front) - Math.hypot(HOUSES[i].at[0] - HOUSES[0].at[0], HOUSES[i].at[1] - HOUSES[0].at[1])) < 1, String(i));
});

test('a pixel of the ground, and what stands on it, come back in metres', () => {
  const turned = { ...camera, right: 3, front: 40, yaw: 0.2 }, [x, y] = project(turned, [5, 0, -8]), [, top] = project(turned, [5, 3, -8]), at = groundAt(turned, [x, y]);
  assert.ok(Math.hypot(at[0] - 5, at[1] + 8) < 1e-6);
  assert.ok(Math.abs(tallAt(turned, [x, y, top]) - 3) < 0.05);
  const step = project(turned, [5, 1.5, -8]), high = project(turned, [5, 4.5, -8]);
  assert.ok(Math.abs(tallAt(turned, [step[0], step[1], high[1]], 1.5) - 3) < 0.05);
  assert.equal(groundAt(turned, [700, 10]), null);
  const [a, b] = project(turned, [6, 20, -30]), ridge = groundAt(turned, [a, b], 20); // over the eye
  assert.ok(Math.hypot(ridge[0] - 6, ridge[1] + 30) < 1e-6);
  assert.equal(groundAt(turned, [700, 800], 20), null);
});

test('gives the framing of the game', () => {
  assert.equal(placeOf({ right: 0, front: 40, up: 12, yaw: 0, pitch: 7.5 * RAD }), '0,40,12,0,7.5');
  assert.equal(placeOf({ right: 40, front: 40, up: 12, yaw: -45 * RAD, pitch: 0 }), '40,40,12,0,0');
});

test('says how far two buildings are, or how deep they cross', () => {
  const square = (x, z) => [[x, z], [x + 2, z], [x + 2, z + 2], [x, z + 2]];
  assert.ok(Math.abs(gapOf(square(0, 0), square(3, 0)) - 1) < 1e-9 && Math.abs(gapOf(square(0, 0), square(1.5, 1)) + 0.5) < 1e-9);
});

test('names the corners of a roof only where there is one', () => {
  const walls = box([4, 2, 4]), roof = [[-2.2, 2, 2.2], [2.2, 2, 2.2], [2.2, 2, -2.2], [-2.2, 2, -2.2], [0, 3, 0]];
  assert.deepEqual(marksOf([...walls, ...roof]).marks['roof-front-left'], [-2.2, 2, 2.2]);
  assert.equal(marksOf([...box([4, 9, 4]), [4, 6, 1]]).marks['roof-front-left'], undefined);
});
