import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { gridConvergence } from '../../../commun/line.ts';
import { decodeFar } from '../../../commun/tile.ts';
import { yawOf } from '../camera.ts';
import { createControls, goalAlong, type Finger } from './controls.ts';
import { CEILING, createPilot, headingOf, MARGIN, pilot, poseOf, type Below, type Order, type PilotState } from './pilot.ts';
import { FREE, type Scheme } from './settings.ts';

// The relief E9's own check flew over: the tile of Valensole in the first format, whose relief is coded like today's.
// Only the data file is read, never E9's code. Its corner is moved so that the tile is centred on zero.
const e9 = JSON.parse(readFileSync(new URL('../../../explorations/e9-combat/site/data/troncon-valensole.json', import.meta.url), 'utf8'));
const [w, d]: [number, number] = e9.size, relief = decodeFar({ ...e9, format: 'hyperbzz-far/1', origin: [-w / 2, -d / 2] });
const world: Below = { floor: (x, z) => relief.height(x, -z), w, d, speed: FREE.speed };
const flat: Below = { ...world, floor: () => 590 };
const STEP = 1 / 60;

function fly(s: PilotState, order: Order, seconds: number, ground = world): PilotState {
  for (let i = 0; i < Math.round(seconds / STEP); i++) s = pilot(s, order, STEP, ground);
  return s;
}

function mulberry32(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const SEED = 7; // E9's own
/** She starts 100 m from the eastern edge and flies at it; after 15 s the fingers land, slide and lift anywhere on a phone, every 1.5 s. */
function flyRandomly(scheme: Scheme, seconds: number, seed = SEED) {
  const random = mulberry32(seed), heights: number[] = [], distances: number[] = [];
  let s = createPilot(900, world.floor(900, 0) + 5, 0, Math.PI / 2), turnedBack = false, finger: Finger | null = null;
  const place = (): Finger => ({ id: 1, x: random() * 390, y: random() * 844 });
  // From above her, a third of the screen is sky.
  const controls = createControls(() => scheme, (px, py) => {
    const way = s.yaw + (0.5 - px / 390), down = 0.33 - py / 844, flatPart = Math.cos(down);
    return goalAlong({ x: s.x, y: s.y + 3, z: s.z }, { x: Math.sin(way) * flatPart, y: Math.sin(down), z: Math.cos(way) * flatPart }, world);
  });
  for (let i = 0; i < seconds * 60; i++) {
    if (i > 900 && i % 90 === 0) {
      if (finger && random() < 0.5) { controls.up(finger); finger = null; }
      else if (finger) controls.move(finger = place());
      else {
        controls.down(finger = place());
        if (random() < 0.5) { controls.up(finger); finger = null; } // a tap
      }
    }
    s = pilot(s, controls.order(s), STEP, world);
    turnedBack ||= s.back;
    heights.push(s.y - world.floor(s.x, s.z));
    distances.push(Math.min(w / 2 - Math.abs(s.x), d / 2 - Math.abs(s.z)));
  }
  return { heights, distances, turnedBack, end: s };
}

for (const scheme of ['stick', 'drag', 'tap'] as const) {
  test(`${scheme}: four minutes of random fingers never leave the plateau`, () => {
    const { heights, distances, turnedBack, end } = flyRandomly(scheme, 240);
    const wrong = heights.findIndex((h, i) => !(h >= 0.39 && h <= CEILING + 0.01 && distances[i] >= 0));
    assert.equal(wrong, -1, `seed ${SEED}, image ${wrong}: ${heights[wrong]} m above the ground, ${distances[wrong]} m from the edge`);
    assert.ok(Math.hypot(end.x - 900, end.z) > 1, `seed ${SEED}: she never moved`);
    if (scheme !== 'tap') assert.ok(turnedBack, `seed ${SEED}: she never had to turn back`);
  });
}

const START_YAW = 0.5, START_HEADING = headingOf(START_YAW);
const after = (order: Order, seconds: number) => fly(createPilot(0, 600, 0, START_YAW), order, seconds, flat);

test('stick to the right turns right', () => {
  assert.ok(headingOf(after({ turn: 1, climb: 0 }, 0.5).yaw) > START_HEADING);
  assert.ok(headingOf(after({ turn: -1, climb: 0 }, 0.5).yaw) < START_HEADING);
});

test('stick up climbs, and no order at all flies straight on at her speed', () => {
  assert.ok(after({ turn: 0, climb: 1 }, 1).y > 602);
  const s = after({ turn: 0, climb: 0 }, 10);
  assert.ok(Math.abs(s.yaw - START_YAW) < 1e-9 && Math.abs(s.y - 600) < 1e-9 && Math.abs(s.pace - FREE.speed) < 0.01, JSON.stringify(s));
});

test('a wanted direction is taken and kept', () => {
  const s = after({ yaw: 2, pitch: 0.3 }, 3);
  assert.ok(Math.abs(s.yaw - 2) < 0.01 && Math.abs(s.pitch - 0.3) < 0.01, JSON.stringify(s));
});

test('a tapped place is reached and kept', () => {
  const goal = { x: 640, y: world.floor(640, 50) + 3, z: 50 };
  let s = fly(createPilot(900, world.floor(900, 0) + 5, 0, Math.PI / 2), { goal }, 60);
  for (let i = 0; i < 20; i++) {
    assert.ok(Math.hypot(s.x - goal.x, s.y - goal.y, s.z - goal.z) < 1, JSON.stringify(s));
    s = fly(s, { goal }, 1);
  }
});

test('without a place to go to, she slows down and hovers', () => {
  const s = fly({ ...createPilot(0, 600, 0, 0), pace: 9 }, { goal: null }, 5, flat);
  assert.ok(s.pace < 0.01 && Math.abs(s.z - 3) < 0.3 && s.x === 0 && s.y === 600, JSON.stringify(s)); // 9 m/s fading at 3 per second: 3 m
});

test('she turns round by herself 30 m before each edge, then flies back over the plateau', () => {
  for (const [x, z, yaw] of [[w / 2 - 60, 0, Math.PI / 2], [60 - w / 2, 0, -Math.PI / 2], [0, d / 2 - 60, 0], [0, 60 - d / 2, Math.PI]]) {
    let s = createPilot(x, 600, z, yaw), closest = Infinity;
    const edge = () => Math.min(w / 2 - Math.abs(s.x), d / 2 - Math.abs(s.z));
    for (let i = 0; i < 600 && !s.back; i++) s = pilot(s, { turn: 0, climb: 0 }, STEP, flat);
    // Seen on the image after the 30 m: two images at 9 m/s are 0.3 m.
    assert.ok(s.back && edge() <= MARGIN && edge() > MARGIN - 0.31, `turned at ${edge()} m`);
    for (let i = 0; i < 600; i++) { s = pilot(s, { turn: 0, climb: 0 }, STEP, flat); closest = Math.min(closest, edge()); }
    assert.ok(!s.back && edge() > MARGIN && closest > 5, `${edge()} m from the edge, ${closest} m at the closest`);
  }
});

test('the ceiling is 70 m above the ground', () => {
  assert.ok(Math.abs(after({ turn: 0.5, climb: 1 }, 30).y - (590 + 70)) < 1e-9);
});

test('she rises over a wall before she meets it', () => {
  const wall: Below = { ...flat, floor: (_x, z) => (z > 50 ? 600 : 590) };
  let s = createPilot(0, 592, 0, 0), step = 0, before = s;
  for (let i = 0; i < 600 && s.z <= 50; i++) { before = s; s = pilot(s, { turn: 0, climb: 0 }, STEP, wall); step = Math.max(step, s.y - before.y); }
  assert.ok(s.z > 50, 'she must pass it');
  assert.ok(before.y > 600.4, `${before.y - 600} m over the top of the wall`);
  assert.ok(step < 0.6, `a jump of ${step} m in one image`);
});

test('yaw becomes a heading', () => {
  assert.equal(headingOf(0), 180);
  assert.equal(headingOf(Math.PI / 2), 90);
  assert.equal(headingOf(Math.PI), 0);
  assert.equal(headingOf(-Math.PI / 2), 270);
});

test('the pose is where she is on the map, and its nose points where she flies', () => {
  const plateau = { x: 940_000, y: 6_308_500, w, d, start: { x: 940_000, y: 6_308_500, z: 600, heading: 0 } };
  const from = createPilot(100, 600, -50, 2), to = pilot({ ...from, pace: 9 }, { turn: 0, climb: 0 }, STEP, flat), pose = poseOf(to, plateau);
  assert.deepEqual([pose.x, pose.y, pose.z], [940_000 + to.x, 6_308_500 - to.z, to.y]);
  // The engine reads headings from true north, more than two degrees away from the north of the grid here.
  assert.ok(gridConvergence(pose.x, pose.y) > 2);
  const angle = yawOf(pose), length = Math.hypot(to.x - from.x, to.z - from.z); // around the vertical axis, 0 towards -z
  assert.ok(Math.abs(-Math.sin(angle) - (to.x - from.x) / length) < 1e-6 && Math.abs(-Math.cos(angle) - (to.z - from.z) / length) < 1e-6);
});

test('she leans into her turn, nose up when she climbs', () => {
  const plateau = { x: 940_000, y: 6_308_500, w, d, start: { x: 940_000, y: 6_308_500, z: 600, heading: 0 } };
  const left = poseOf(after({ turn: -1, climb: 1 }, 1), plateau), right = poseOf(after({ turn: 1, climb: -1 }, 1), plateau);
  assert.ok(left.bank > 0.5 && left.bank <= 0.8 && left.pitch > 0.5, JSON.stringify(left)); // positive to her left
  assert.ok(right.bank < -0.5 && right.bank >= -0.8 && right.pitch < -0.5, JSON.stringify(right));
});

test('a step changes neither the state nor the order it was given', () => {
  const s = Object.freeze({ ...createPilot(w / 2 - 20, 600, 0, Math.PI / 2), pace: 9 }), order = Object.freeze({ yaw: Math.PI / 2, pitch: 0 });
  const next = pilot(s, order, STEP, flat);
  assert.ok(next.back && next.x > s.x);
});
