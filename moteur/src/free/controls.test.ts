import assert from 'node:assert/strict';
import test from 'node:test';
import { createControls, goalAlong, type Controls } from './controls.ts';
import { createPilot, MARGIN, type Below, type Spot } from './pilot.ts';
import { FREE, type Scheme } from './settings.ts';

const SCHEMES: Scheme[] = ['stick', 'drag', 'tap'];
const s = createPilot(0, 600, 0, 1), { reach } = FREE;
const goalAt = (px: number, py: number): Spot => ({ x: px, y: 600, z: py });
const controls = (scheme: Scheme) => createControls(() => scheme, goalAt);
const FIRST = { id: 1, x: 200, y: 600 }, SECOND = { id: 2, x: 60, y: 500 };
/** One finger lands on FIRST and slides by (dx, dy), as in E9's touch gestures: to the right and up is 45, -40. */
const drag = (c: Controls, dx = 45, dy = -40) => { c.down(FIRST); c.move({ id: 1, x: FIRST.x + dx, y: FIRST.y + dy }); return c.order(s); };
const stick = (dx: number, dy: number) => drag(controls('stick'), dx, dy) as { turn: number; climb: number };

test('one setting changes the order', () => {
  assert.deepEqual(SCHEMES.map(k => Object.keys(drag(controls(k))).sort()), [['climb', 'turn'], ['pitch', 'yaw'], ['goal']]);
});

test('letting go flies straight on', () => {
  const c = controls('stick');
  assert.deepEqual(c.order(s), { turn: 0, climb: 0 });
  assert.notDeepEqual(drag(c), { turn: 0, climb: 0 });
  c.up(FIRST);
  assert.deepEqual(c.order(s), { turn: 0, climb: 0 });
});

test('the stick: sides turn, up climbs, softly near the middle and never past a full order', () => {
  assert.deepEqual([stick(reach, 0).turn, stick(-reach, 0).turn, stick(0, -reach).climb, stick(0, reach).climb], [1, -1, 1, -1]);
  assert.deepEqual([stick(reach * 5, 0).turn, stick(0, -reach * 5).climb], [1, 1]);
  const dead = stick(reach * 0.11, reach * 0.11);
  assert.ok(dead.turn === 0 && dead.climb === 0);
  const half = stick(reach * 0.56, 0).turn; // half of the way after the dead zone
  assert.ok(Math.abs(half - 0.5 ** 1.4) < 1e-9, String(half));
});

test('the stick is wherever the thumb lands', () => {
  const c = controls('stick');
  c.down({ id: 4, x: 20, y: 90 }); c.move({ id: 4, x: 65, y: 50 });
  assert.deepEqual(c.order(s), drag(controls('stick')));
  assert.ok((c.order(s) as { turn: number }).turn < 1 && (c.order(s) as { turn: number }).turn > 0);
});

test('a second finger does not steer', () => { // it is kept free for the full combat
  for (const scheme of SCHEMES) {
    const c = controls(scheme);
    if (scheme === 'tap') c.down(FIRST); else assert.notDeepEqual(drag(c), controls(scheme).order(s), 'the first one steers');
    const before = c.order(s);
    c.down(SECOND); c.move({ ...SECOND, x: 300 });
    assert.deepEqual(c.order(s), before);
    c.up(SECOND);
    assert.deepEqual(c.order(s), before);
    c.down(SECOND); c.up(FIRST); // the first one lets go: the one that stays does not take over
    const free = c.order(s);
    if (scheme === 'tap') assert.deepEqual(free, { goal: goalAt(FIRST.x, FIRST.y) });
    c.move({ ...SECOND, y: 100 }); c.up(SECOND);
    assert.deepEqual(c.order(s), free);
  }
});

test('drag: the finger turns her direction, and she keeps it once let go', () => {
  const c = controls('drag');
  assert.deepEqual(c.order(s), { yaw: s.yaw, pitch: 0 });
  c.down(FIRST); c.move({ ...FIRST, x: FIRST.x - 80, y: FIRST.y - 40 }); // left and up
  const wanted = { yaw: s.yaw + 80 * FREE.drag, pitch: 40 * FREE.drag };
  assert.deepEqual(c.order(s), wanted);
  assert.deepEqual(c.order({ ...s, yaw: 1.3 }), wanted, 'counted from the direction wanted, not from where she is in her turn');
  c.up(FIRST);
  assert.deepEqual(c.order({ ...s, yaw: 1.5 }), wanted);
  c.down(FIRST); c.move({ ...FIRST, y: -9000 });
  assert.deepEqual(c.order(s), { ...wanted, pitch: 1 });
});

test('drag: after a U-turn she keeps the way she came back by, not the one that led to the edge', () => {
  const c = controls('drag');
  drag(c);
  c.order({ ...s, back: true, yaw: -2 });
  assert.equal((c.order({ ...s, yaw: -2.01 }) as { yaw: number }).yaw, -2);
});

test('tap: a short touch gives the place, a slide does not', () => {
  const c = controls('tap');
  assert.deepEqual(c.order(s), { goal: null });
  c.down(FIRST);
  assert.deepEqual(c.order(s), { goal: null }, 'not before the finger lifts');
  c.move({ ...FIRST, x: 204 }); c.up({ ...FIRST, x: 204 });
  assert.deepEqual(c.order(s), { goal: goalAt(204, 600) });
  c.down(SECOND); c.move({ ...SECOND, x: 90 }); c.move(SECOND); c.up(SECOND); // 60 px in all, back where it started
  assert.deepEqual(c.order(s), { goal: goalAt(204, 600) });
});

test('another scheme starts from nothing, whatever the finger was doing', () => {
  let scheme: Scheme = 'drag';
  const c = createControls(() => scheme, goalAt);
  drag(c);
  scheme = 'stick';
  assert.deepEqual(c.order(s), { turn: 0, climb: 0 });
  scheme = 'drag';
  assert.deepEqual(c.order({ ...s, yaw: 2 }), { yaw: 2, pitch: 0 });
});

test('a touched place is on the ground under the finger, high up in the sky, and never near the edge', () => {
  const ground: Below = { floor: x => (x > 100 ? 610 : 590), w: 400, d: 400, speed: 9 }, k = Math.SQRT1_2;
  const below = goalAlong({ x: 0, y: 600, z: 0 }, { x: k, y: -k, z: 0 }, ground);
  assert.ok(Math.abs(below.x - 10) < 1 && below.z === 0 && Math.abs(below.y - 592.2) < 1e-9, JSON.stringify(below));
  const roof = goalAlong({ x: 0, y: 605, z: 0 }, { x: 1, y: 0, z: 0 }, ground);
  assert.ok(roof.x > 100 && roof.x <= 101 && Math.abs(roof.y - 612.2) < 1e-9, JSON.stringify(roof));
  const sky = goalAlong({ x: -50, y: 600, z: 0 }, { x: 0, y: k, z: k }, ground);
  assert.ok(Math.abs(sky.y - (600 + 70 * k)) < 1e-9 && Math.abs(sky.z - 70 * k) < 1e-9, JSON.stringify(sky));
  assert.equal(goalAlong({ x: 0, y: 600, z: 150 }, { x: 0, y: -0.05, z: Math.sqrt(1 - 0.05 ** 2) }, ground).z, 200 - MARGIN);
});
