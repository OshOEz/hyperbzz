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

test('she is flown with the values measured in E9', () => {
  assert.deepEqual(FREE, { scheme: 'stick', speed: 9, reach: 56, dead: 0.12, drag: 0.0075 });
});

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

test('a cancelled touch lets go without any order', () => {
  const gone = { id: 1, x: FIRST.x + 2, y: FIRST.y };
  const stopped = (scheme: Scheme) => { const c = controls(scheme); c.down(FIRST); c.move(gone); return c; };
  const stick = stopped('stick'), turned = controls('drag'), tap = stopped('tap');
  stick.move({ ...FIRST, x: 300 });
  stick.cancel(gone);
  assert.deepEqual(stick.order(s), { turn: 0, climb: 0 });
  const wanted = drag(turned);
  turned.cancel(gone);
  turned.move({ ...FIRST, x: 0 });
  assert.deepEqual(turned.order(s), wanted, 'the direction already taken stays');
  tap.cancel(SECOND);
  tap.cancel(gone);
  assert.deepEqual(tap.order(s), { goal: null }, 'not a tap');
  tap.down(SECOND); tap.up(SECOND);
  assert.deepEqual(tap.order(s), { goal: goalAt(SECOND.x, SECOND.y) }, 'the next finger is free to steer');
});

test('a touch where the ground is not known yet keeps the place she was going to', () => {
  let floor = NaN;
  const down = { x: 0, y: -1, z: 0 }, c = createControls(() => 'tap', () => goalAlong({ x: 0, y: 600, z: 0 }, down, { floor: () => floor, w: 400, d: 400, speed: 9 }));
  const touch = () => { c.down(FIRST); c.up(FIRST); return c.order(s); };
  assert.deepEqual(touch(), { goal: null });
  floor = 590;
  const known = touch();
  assert.deepEqual(known, { goal: { x: 0, y: 592.2, z: 0 } });
  for (floor of [NaN, -Infinity, Infinity, undefined as unknown as number]) assert.deepEqual(touch(), known, String(floor));
});

test('a finger never points through ground that is not known: she would go on to what is behind it', () => {
  for (const bad of [NaN, -Infinity, undefined as unknown as number]) {
    const ground: Below = { floor: x => (x < 50 ? bad : 590), w: 400, d: 400, speed: 9 };
    assert.equal(goalAlong({ x: 0, y: 600, z: 0 }, { x: 0.99, y: -Math.sqrt(1 - 0.99 ** 2), z: 0 }, ground), null, String(bad));
  }
});

test('the thumb shows under the finger with the stick only, and goes with it', () => {
  for (const [scheme, shown] of [['stick', { x: 0, y: 0 }], ['drag', null], ['tap', null]] as const) {
    const c = controls(scheme);
    assert.equal(c.thumb(), null);
    c.down(FIRST); c.move({ ...FIRST, x: FIRST.x + 20 });
    assert.deepEqual(c.thumb(), shown && { fromX: FIRST.x, fromY: FIRST.y, x: FIRST.x + 20, y: FIRST.y });
    c.up(FIRST);
    assert.equal(c.thumb(), null);
  }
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
  const place = (from: Spot, way: Spot) => { const p = goalAlong(from, way, ground); assert.ok(p); return p; };
  const below = place({ x: 0, y: 600, z: 0 }, { x: k, y: -k, z: 0 });
  assert.ok(Math.abs(below.x - 10) < 1 && below.z === 0 && Math.abs(below.y - 592.2) < 1e-9, JSON.stringify(below));
  const roof = place({ x: 0, y: 605, z: 0 }, { x: 1, y: 0, z: 0 });
  assert.ok(roof.x > 100 && roof.x <= 101 && Math.abs(roof.y - 612.2) < 1e-9, JSON.stringify(roof));
  const sky = place({ x: -50, y: 600, z: 0 }, { x: 0, y: k, z: k });
  assert.ok(Math.abs(sky.y - (600 + 70 * k)) < 1e-9 && Math.abs(sky.z - 70 * k) < 1e-9, JSON.stringify(sky));
  assert.equal(place({ x: 0, y: 600, z: 150 }, { x: 0, y: -0.05, z: Math.sqrt(1 - 0.05 ** 2) }).z, 200 - MARGIN);
});
