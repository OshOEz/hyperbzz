// The key poses of the bee: every blow reaches the hornet at its contact, comes back to the guard, and is mirrored cleanly.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { HITS, REST, lastOf, mirror, sample } from '../../site/js/blows.js';
const KINDS = ['direct', 'rafale', 'balayage', 'uppercut', 'pique', 'vrille', 'esquive', 'rebond', 'touchee'], flat = (p) => Object.values(p).flat(3);

test('every sample is a number, and no limb direction is null', () => { for (const kind of KINDS) for (let x = -400; x < 700; x += 7) for (const side of [false, true]) { const p = sample(kind, x, side); assert.ok(flat(p).every(Number.isFinite)); for (const d of [...p.armL, ...p.armR, ...p.legL, ...p.legR, p.tail]) assert.ok(Math.hypot(...d) > 0.05, `${kind} at ${x}`); } });
test('a blow goes to the hornet at its contact, then ends on the guard', () => { for (const kind of KINDS) { const end = sample(kind, lastOf(kind)); assert.deepEqual([end.go, end.side, end.up], [0, 0, 0], kind); assert.ok(Math.abs(Math.sin(end.yaw)) + Math.abs(Math.sin(end.spin)) < 1e-9); } for (const kind of KINDS.slice(0, 6)) for (const x of HITS[kind] ?? [0]) assert.ok(sample(kind, x).go >= 0.95, kind); });
test('uppercut rises, pique dives, balayage turns', () => { const up = (kind, x) => sample(kind, x).up; assert.ok(up('uppercut', -120) < -0.5 && up('uppercut', 140) > 1); assert.ok(up('pique', -110) > 1.5 && up('pique', 120) < 0); assert.ok(sample('balayage', 100).yaw - sample('balayage', -120).yaw > 3); });
test('mirrored twice is unchanged', () => { const p = sample('balayage', 40); assert.deepEqual(mirror(mirror(p)), p); assert.deepEqual(REST, sample('direct', 9999)); });
