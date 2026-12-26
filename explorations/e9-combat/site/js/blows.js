// The bee's blows, as key poses on the 16-bone rig: no drawing and no three.js here. Every value is a choice of the agent.
// A key is [time from the contact in ms, pose]. `go`, `side` and `up` move the whole bee, in metres: towards the hornet, sideways, upwards.
// Limbs take one direction per segment, seen from her own heading (+x her left, +y up, +z towards the hornet), whatever the lean of the body.
// A blow that has a side is written towards her left, and mirrored for her right.
const rx = ([x, y, z], a) => [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)], ry = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)];
const GUARD = {
  go: 0, side: 0, up: 0, yaw: 0, pitch: 0.2, roll: 0, spin: 0, torso: [0.1, 0.25, 0], head: [-0.2, -0.2, 0], ant: 0, tail: [0, -0.6, -0.8],
  armL: [[0.45, -0.6, 0.6], [-0.15, 0.7, 0.7]], armR: [[-0.6, -0.75, 0.2], [0.2, 0.75, 0.6]],
  legL: [[0.2, -0.6, 0.75], [0.1, -0.9, -0.35], [0.1, -0.4, 0.9]], legR: [[-0.2, -1, 0.1], [-0.1, -0.7, -0.7], [-0.1, -0.6, 0.6]],
};
/** Fills a pose from the guard, then brings the limbs into the axes the rig wants: torso for the arms, pelvis for the legs and the abdomen. */
function key(pose) {
  const p = { ...GUARD, ...pose }, pelvis = (d) => rx(d, -p.pitch), chest = (d) => ry(rx(pelvis(d), -p.torso[0]), -p.torso[1]);
  return { ...p, armL: p.armL.map(chest), armR: p.armR.map(chest), legL: p.legL.map(pelvis), legR: p.legR.map(pelvis), tail: pelvis(p.tail) };
}
const TRAIL = { legL: [[0.2, -0.7, -0.6], [0.1, -0.3, -1], [0.1, -0.5, -0.8]], legR: [[-0.2, -0.5, -0.8], [-0.1, -0.15, -1], [-0.1, -0.4, -0.9]] }, TUCK = { legL: [[0.3, -0.1, 0.9], [0.1, -0.9, -0.4], [0.1, -0.5, 0.8]], legR: [[-0.3, -0.1, 0.9], [-0.1, -0.9, -0.4], [-0.1, -0.5, 0.8]] };
const RIGHT = { pitch: 0.6, torso: [0.1, 0.6, 0], armR: [[0, 0.12, 1], [0.05, 0.12, 1]], armL: [[0.7, -0.4, -0.5], [0.1, 0.2, 1]], ...TRAIL, ant: -0.6 }, LEFT = { pitch: 0.6, torso: [0.1, -0.6, 0], armL: [[0, 0.12, 1], [-0.05, 0.12, 1]], armR: [[-0.7, -0.4, -0.5], [-0.1, 0.2, 1]], ...TRAIL, ant: -0.6 };
const COIL = { go: -0.35, pitch: 0.05, torso: [0, -0.7, 0], armR: [[-0.7, -0.2, -0.7], [-0.1, 0.4, 0.9]] }, FULL = 2 * Math.PI;
const KICK = { legR: [[-0.05, 0.02, 1], [0, 0.1, 1], [0, 0.7, 0.7]], legL: [[0.15, -1, -0.1], [0.1, -0.8, -0.6], [0.1, -0.7, 0.4]], armL: [[0.95, 0.15, -0.2], [0.7, 0.5, 0.2]], armR: [[-0.9, 0.1, -0.4], [-0.8, 0.3, -0.4]], pitch: -0.45, torso: [0, 0.3, 0], ant: -0.4 };
const KEYS = {
  direct: [[-300, {}], [-120, COIL], [0, { go: 1.05, ...RIGHT }], [90, { go: 1, ...RIGHT }], [300, {}]],
  rafale: [[-300, {}], [-90, COIL], [0, { go: 1, ...RIGHT }], [55, { go: 0.75, pitch: 0.5 }], [110, { go: 1, ...LEFT }], [165, { go: 0.75, pitch: 0.5 }], [220, { go: 1.15, ...RIGHT, pitch: 0.75 }], [290, { go: 1.05, ...RIGHT }], [470, {}]],
  balayage: [[-300, {}], [-120, { ...KICK, go: 0.1, yaw: -1.5, pitch: -0.1, torso: [0, -0.5, 0], legR: [[-0.5, -0.1, 0.8], [-0.2, -0.8, -0.6], [0, -0.5, 0.8]] }], [0, { go: 0.95, ...KICK }], [100, { go: 0.85, side: 0.25, yaw: 1.7, ...KICK }], [330, { yaw: FULL, pitch: 0.1 }], [430, { yaw: FULL }]],
  uppercut: [[-300, {}], [-120, { go: 0.4, up: -0.8, pitch: 0.75, torso: [0.2, -0.5, 0], armR: [[-0.3, -1, -0.2], [0, -0.8, 0.6]], ...TUCK }], [0, { go: 1, up: 0.05, pitch: -0.2, torso: [-0.1, 0.6, 0], armR: [[0, 0.6, 0.8], [0, 1, 0.3]], armL: [[0.6, -0.9, -0.3], [0.3, -0.7, 0.4]], ...TRAIL }],
    [140, { go: 0.85, up: 1.1, yaw: 0.8, pitch: -0.35, torso: [-0.2, 0.4, 0], armR: [[0, 1, 0.25], [0, 1, 0]], armL: [[0.5, -1, -0.2], [0.3, -1, 0]], legL: [[0.1, -1, -0.1], [0.05, -1, -0.3], [0.05, -1, 0.1]], legR: [[-0.15, -0.5, 0.8], [-0.1, -0.9, -0.4], [-0.1, -0.8, 0.4]] }], [400, {}]],
  pique: [[-300, {}], [-110, { go: 0.55, up: 1.8, pitch: 0.4, armL: [[0.35, 1, -0.1], [-0.2, 1, 0]], armR: [[-0.35, 1, -0.1], [0.2, 1, 0]], ...TUCK }], [0, { go: 0.95, up: 0.8, pitch: 2, torso: [0.1, 0, 0], head: [-0.7, 0, 0], armL: [[0.2, -0.8, 0.6], [-0.1, -0.85, 0.5]], armR: [[-0.2, -0.8, 0.6], [0.1, -0.85, 0.5]], legL: [[0.15, 0.8, -0.6], [0.1, 0.9, -0.4], [0.1, 0.9, -0.4]], legR: [[-0.15, 0.8, -0.6], [-0.1, 0.9, -0.4], [-0.1, 0.9, -0.4]], tail: [0, 0.8, -0.6] }],
    [120, { go: 0.8, up: -0.1, pitch: 1.5, torso: [0.1, 0, 0], armL: [[0.3, -0.9, 0.3], [0, -1, 0.1]], armR: [[-0.3, -0.9, 0.3], [0, -1, 0.1]], legL: [[0.2, 0.3, -0.9], [0.1, 0.6, -0.8], [0.1, 0.6, -0.8]], legR: [[-0.2, 0.3, -0.9], [-0.1, 0.6, -0.8], [-0.1, 0.6, -0.8]] }], [380, {}]],
  // The fifth move of a flawless exchange: she curls up, then drills through, sting first.
  vrille: [[-300, {}], [-160, { go: -0.45, up: 0.5, pitch: -0.4, ...TUCK, armL: [[0.3, -0.4, 0.8], [-0.7, 0.1, 0.6]], armR: [[-0.3, -0.4, 0.8], [0.7, 0.1, 0.6]] }], [0, { go: 1.1, up: 0.1, pitch: -1.4, spin: 1.6 * FULL, tail: [0, 0, 1], legL: [[0.2, 0.7, 0.6], [0.1, 0.2, -1], [0.1, 0.4, -0.9]], legR: [[-0.2, 0.7, 0.6], [-0.1, 0.2, -1], [-0.1, 0.4, -0.9]], armL: [[0.25, 0.1, -1], [0.1, 0, -1]], armR: [[-0.25, 0.1, -1], [-0.1, 0, -1]] }],
    [170, { go: 2.7, up: 0.3, pitch: -1.2, spin: 2.6 * FULL, tail: [0, 0.1, 1], legL: [[0.2, 0.7, 0.6], [0.1, 0.2, -1], [0.1, 0.4, -0.9]], legR: [[-0.2, 0.7, 0.6], [-0.1, 0.2, -1], [-0.1, 0.4, -0.9]], armL: [[0.25, 0.1, -1], [0.1, 0, -1]], armR: [[-0.25, 0.1, -1], [-0.1, 0, -1]] }], [520, { spin: 3 * FULL }]],
  esquive: [[0, {}], [100, { side: 1.6, roll: -1, pitch: 0.4, ...TUCK }], [280, { side: 1.6, roll: -0.7, ...TUCK }], [520, {}]], // the time runs from the moment the swipe is read
  rebond: [[0, { go: 0.95, ...RIGHT }], [80, { go: -0.3, pitch: -0.35, torso: [-0.2, 0, 0], armL: [[0.9, 0.5, 0.1], [0.6, 0.8, 0.2]], armR: [[-0.9, 0.5, 0.1], [-0.6, 0.8, 0.2]] }], [320, {}]],
  touchee: [[0, {}], [70, { go: -0.6, up: 0.5, pitch: -0.7, torso: [-0.3, 0, 0], head: [0.5, 0, 0], armL: [[0.6, 0.2, 0.8], [0.4, 0.1, 0.9]], armR: [[-0.6, 0.2, 0.8], [-0.4, 0.1, 0.9]], legL: [[0.3, -0.3, 0.9], [0.2, -0.2, 1], [0.2, 0.4, 0.9]], legR: [[-0.3, -0.5, 0.8], [-0.2, -0.4, 0.9], [-0.2, 0.3, 0.9]], tail: [0, -0.8, 0.5], ant: 0.6 }], [240, { go: -0.65, up: 0.15, pitch: -0.4, armL: [[0.8, -0.2, 0.5], [0.5, -0.2, 0.8]], armR: [[-0.8, -0.2, 0.5], [-0.5, -0.2, 0.8]] }], [520, {}]],
};
const MOVES = Object.fromEntries(Object.entries(KEYS).map(([kind, keys]) => [kind, keys.map(([t, pose]) => [t, key(pose)])]));
export const REST = key({});
/** How long a move lasts after its contact, and when each of its hits lands. */
export const lastOf = (kind) => MOVES[kind].at(-1)[0], HITS = { rafale: [0, 110, 220] };

const unit = (v) => Math.min(1, Math.max(0, v)), smooth = (u) => u * u * (3 - 2 * u);
/** Mixes two poses, number by number. */
export function blend(a, b, k) { return typeof a === 'number' ? a + (b - a) * k : Array.isArray(a) ? a.map((v, i) => blend(v, b[i], k)) : Object.fromEntries(Object.keys(a).map((name) => [name, blend(a[name], b[name], k)])); }
const flip = (limb) => limb.map(([x, y, z]) => [-x, y, z]);
export const mirror = (p) => ({ ...p, yaw: -p.yaw, roll: -p.roll, spin: -p.spin, torso: [p.torso[0], -p.torso[1], -p.torso[2]], head: [p.head[0], -p.head[1], -p.head[2]], tail: [-p.tail[0], p.tail[1], p.tail[2]], armL: flip(p.armR), armR: flip(p.armL), legL: flip(p.legR), legR: flip(p.legL) });
/** The pose of a move `x` ms after its contact: it speeds up into the contact, and slows down out of it. */
export function sample(kind, x, mirrored = false) {
  const keys = MOVES[kind], i = keys.findIndex(([t]) => t > x), [a, b] = i < 0 ? [keys.at(-1), keys.at(-1)] : [keys[Math.max(0, i - 1)], keys[i]], u = b[0] > a[0] ? unit((x - a[0]) / (b[0] - a[0])) : 0;
  const pose = blend(a[1], b[1], b[0] === 0 ? u * u : a[0] === 0 ? 1 - (1 - u) ** 2 : smooth(u)); return mirrored ? mirror(pose) : pose;
}
