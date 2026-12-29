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

/** An order drawn every 2.5 s, often towards the ground, so that every value of the pilot shows. */
const NEXT: Record<Scheme, (random: () => number) => Order> = {
  stick: random => ({ turn: random() * 2 - 1, climb: random() * 2 - 1.4 }),
  drag: random => ({ yaw: random() * 6 - 3, pitch: random() * 2 - 1.4 }),
  tap: random => { const x = random() * 40 - 20, z = random() * 40 - 20; return { goal: { x, y: world.floor(x, z) + random() * 6, z } }; },
};
// Written down from E9's own pilot.js, flown over the same relief with the same orders: [image, x, y, z, yaw, pitch, turn, pace].
const E9: Record<Scheme, number[][]> = {
  stick: [
    [100, 901.054784, 589.976606, -4.022974, -2.11171, -1.148221, 1.660201, 8.942316],
    [400, 905.091316, 589.570909, -12.447153, 1.553373, -0.529944, -0.072916, 9],
    [1000, 963.789464, 599.284026, -30.59294, 1.971076, -0.32702, -0.897903, 9],
    [1700, 971.81372, 605.607373, 16.794455, -1.830005, -0.982568, 1.408936, 9],
    [2399, 968.250374, 592.117653, 42.940722, 1.39531, -0.141073, -0.182617, 9],
  ],
  drag: [
    [100, -2.071427, 592.405773, -1.134855, -2.932058, -1.275801, 0.16356, 8.942316],
    [400, 9.0303, 592.643927, -19.929361, 0.134186, -0.588827, 0.093465, 9],
    [1000, 9.817197, 589.122492, 30.690696, 1.593083, -0.363355, -0.204719, 9],
    [1700, -55.845673, 602.623523, 36.756635, -1.86132, -1.091742, 0.096061, 9],
    [2399, -89.183282, 596.24019, 52.131141, 0.323174, -0.156748, -0.003085, 9],
  ],
  tap: [
    [100, -5.255188, 596.874279, -3.292638, -2.366129, -0.033811, -0.007826, 8.502665],
    [400, 0.230617, 595.379433, -8.777139, -2.429451, -0.021075, 0.330418, 4.494958],
    [1000, -6.033562, 593.704058, 0.887053, -0.104524, -0.120424, -0.017547, 8.709647],
    [1700, 5.125385, 596.692096, 4.519231, 1.383255, 0.116428, 0.928008, 7.219658],
    [2399, -7.881226, 596.074533, 4.323505, 2.420825, 0.207913, -0.020277, 8.890505],
  ],
};
for (const scheme of ['stick', 'drag', 'tap'] as const) {
  test(`${scheme}: forty seconds go where E9 went`, () => {
    const random = mulberry32(SEED), next = NEXT[scheme], [x, yaw] = scheme === 'stick' ? [900, Math.PI / 2] : [0, 0]; // the stick meets the edge
    let s = createPilot(x, world.floor(x, 0) + 5, 0, yaw), order = next(random);
    for (let i = 0; i < 2400; i++) {
      if (i && i % 150 === 0) order = next(random);
      s = pilot(s, order, STEP, world);
      const wanted = E9[scheme].find(([image]) => image === i), got = [i, s.x, s.y, s.z, s.yaw, s.pitch, s.turn, s.pace];
      if (wanted) assert.ok(wanted.every((v, k) => Math.abs(v - got[k]) < 2e-6), `E9 ${wanted}\nnow ${got}`);
    }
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
  assert.ok(Math.abs(poseOf({ ...createPilot(0, 600, 0, 0), turn: 1 }, plateau).bank - 0.4) < 1e-9);
  assert.ok(right.bank < -0.5 && right.bank >= -0.8 && right.pitch < -0.5, JSON.stringify(right));
});

test('a step changes neither the state nor the order it was given', () => {
  const s = Object.freeze({ ...createPilot(w / 2 - 20, 600, 0, Math.PI / 2), pace: 9 }), order = Object.freeze({ yaw: Math.PI / 2, pitch: 0 });
  const next = pilot(s, order, STEP, flat);
  assert.ok(next.back && next.x > s.x);
});

const SCHEMES: Scheme[] = ['stick', 'drag', 'tap'], EAST = createPilot(w / 2 - 60, 600, 0, Math.PI / 2), FINGER: Finger = { id: 1, x: 200, y: 600 };
for (const from of SCHEMES) for (const to of SCHEMES) if (from !== to) {
  test(`from ${from} to ${to} at the edge: the new scheme is obeyed`, () => {
    let scheme = from, place = { x: w / 2 - MARGIN, y: 600, z: 0 }, s = EAST;
    const controls = createControls(() => scheme, () => place), run = (images: number) => { for (let i = 0; i < images; i++) s = pilot(s, controls.order(s), STEP, flat); };
    const tap = () => { controls.down(FINGER); controls.up(FINGER); };
    if (from === 'tap') { tap(); run(600); } else { for (let i = 0; i < 600 && !s.back; i++) run(1); run(20); } // stopped 30 m from the edge, or in the middle of the U-turn
    assert.equal(s.back, from !== 'tap');
    scheme = to;
    place = { x: w / 2 - 80, y: 605, z: 60 };
    if (to === 'tap') tap();
    run(1200);
    assert.equal(s.back, false);
    if (to === 'tap') assert.ok(Math.hypot(s.x - place.x, s.y - place.y, s.z - place.z) < 1, JSON.stringify(s));
    else assert.ok(w / 2 - s.x > MARGIN && s.pace > 8.9, JSON.stringify(s));
  });
}

const BAD = [NaN, -Infinity, Infinity, undefined as unknown as number];
const finite = (s: PilotState) => [s.x, s.y, s.z, s.yaw, s.pitch, s.turn, s.pace].every(Number.isFinite) && Math.abs(s.x) < w / 2 && Math.abs(s.z) < d / 2;

test('ground not known yet: she keeps her altitude, and minds it again once it is there', () => {
  for (const bad of BAD) for (const images of [1, 600]) for (const order of [{ turn: 0.3, climb: -1 }, { yaw: 1, pitch: 0.5 }, { goal: { x: 90, y: 595, z: 90 } }] as Order[]) {
    let s = fly(createPilot(0, 600, 0, 0), order, 1, flat);
    const { y } = s, hole: Below = { ...flat, floor: () => bad };
    for (let i = 0; i < images; i++) {
      s = pilot(s, order, STEP, hole);
      assert.ok(finite(s) && s.y === y, `floor ${bad}, image ${i}: ${JSON.stringify(s)}`);
    }
    s = fly(s, order, 20, flat);
    assert.ok(finite(s) && s.y >= 590.39 && s.y <= 660.01 && s.y !== y, `after ${images} times ${bad}: ${JSON.stringify(s)}`);
  }
});

test('ground not known ahead: what is known still counts', () => {
  for (const bad of BAD) {
    // A wall at 50 m whose first metres are not there yet: only the furthest looks ahead see it.
    const wall: Below = { ...flat, floor: (_x, z) => (z > 54 ? 600 : z > 50 ? bad : 590) };
    let s = createPilot(0, 592, 0, 0);
    for (let i = 0; i < 600 && s.z < 49; i++) s = pilot(s, { turn: 0, climb: 0 }, STEP, wall);
    assert.ok(finite(s) && s.y > 597, `floor ${bad}: ${JSON.stringify(s)}`);
  }
});

test('near the edge of a village she meets it, once, goes back a breath and turns round; 30 m from it, as over the plateau, she never does', () => {
  const met = (margin?: number) => {
    let s = createPilot(1400, 110, 0, Math.PI / 2), most = 0, bumps = 0, least = 0;
    for (let i = 0; i < 60 * 60; i++) { const { bump } = s; s = pilot(s, { turn: 0, climb: 0 }, 1 / 60, { floor: () => 100, w: 3000, d: 3000, speed: 9, margin }); most = Math.max(most, s.x); least = Math.min(least, s.pace); if (s.bump < bump) bumps++; if (s.x < 1300) break; }
    return { most, bumps, least, x: s.x };
  };
  const village = met(6), plateau = met();
  assert.deepEqual([village.most, village.bumps], [1495, 1]); assert.ok(village.least < -1.5 && village.x < 1300, JSON.stringify(village));
  assert.equal(plateau.bumps, 0); assert.ok(plateau.most < 1476 && plateau.least >= 0, JSON.stringify(plateau));
});
test('the ceiling is that of the place, 70 m where it says nothing', () => {
  const top = (ceiling?: number) => { let s = createPilot(0, 110, 0, 0); for (let i = 0; i < 60 * 30; i++) s = pilot(s, { turn: 0.5, climb: 1 }, 1 / 60, { floor: () => 100, w: 5000, d: 5000, speed: 9, ceiling }); return s.y; };
  assert.deepEqual([top(), top(110)], [170, 210]);
});

test('a slanting heading held along a side: in a village she meets it once and leaves it, over the plateau she slides along it, never bumping', () => {
  const held = (size: number, margin?: number) => {
    const x = size * 0.46, z = 12 - size / 2; // 12 m from the north edge, her heading 55° off the way to the middle, and a little outward
    let s = createPilot(x, 110, z, Math.atan2(-x, -z) - 55 * Math.PI / 180), bumps = 0;
    const controls = createControls(() => 'drag', () => null); // the heading wanted stays, and follows a U-turn
    for (let i = 0; i < 60 * 40; i++) { const { bump } = s; s = pilot(s, controls.order(s), 1 / 60, { floor: () => 100, w: size, d: size, speed: 9, margin }); if (s.bump < bump) bumps++; }
    return { bumps, gone: s.z + size / 2, x: s.x };
  };
  const village = held(3000, 6);
  assert.ok(village.bumps === 1 && village.gone > 100, JSON.stringify(village));
  const plateau = held(5000);
  assert.deepEqual([plateau.bumps, Math.round(plateau.x), Math.round(plateau.gone)], [0, 1973, 102]); // where she was before there was any bumping
});
