// The gesture recogniser, one test per row of the table: node --test "outils/test/*.test.mjs"
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createRecogniser } from '../../site/js/gestures.js';

/** Plays strokes [t, duration, [x0, y0], [x1, y1]] as a finger would, one sample every 16 ms, and returns what was read. */
function play(...strokes) {
  const r = createRecogniser(() => [390, 844]), out = [], feed = (s) => { const g = r.feed(s); if (g) out.push(g); };
  for (const [t, time, [x0, y0], [x1, y1] = [x0, y0]] of strokes) {
    feed({ t, x: x0, y: y0, type: 'down' }); for (let k = 16; k < time; k += 16) feed({ t: t + k, x: x0 + ((x1 - x0) * k) / time, y: y0 + ((y1 - y0) * k) / time, type: 'move' });
    feed({ t: t + time, x: x1, y: y1, type: 'up' });
  }
  return out;
}
const kinds = (...strokes) => play(...strokes).map((g) => g.kind), C = [200, 500];

test('a tap is a direct, dated from the moment the finger lands', () => { const [g] = play([1000, 80, C]); assert.deepEqual([g.kind, g.t, g.end], ['direct', 1000, 1080]); });
test('a tap may slip by 11 px, not by 12, and must last less than 250 ms', () => { assert.deepEqual(kinds([0, 80, C, [211, 500]]), ['direct']); assert.deepEqual(kinds([0, 80, C, [212, 500]]), []); assert.deepEqual(kinds([0, 249, C]), ['direct']); assert.deepEqual(kinds([0, 250, C]), []); });
test('three taps within 600 ms are a rafale, dated from the first', () => { const all = play([0, 60, C], [200, 60, C], [600, 60, C]); assert.deepEqual(all.map((g) => g.kind), ['direct', 'direct', 'rafale']); assert.deepEqual([all[2].t, all[2].taps, all[2].third], [0, [0, 200], 600]); });
test('a third tap after 600 ms is one more direct', () => assert.deepEqual(kinds([0, 60, C], [200, 60, C], [601, 60, C]), ['direct', 'direct', 'direct']));
test('two taps then a pause: two directs, no rafale', () => assert.deepEqual(kinds([0, 60, C], [180, 60, C], [1500, 60, C]), ['direct', 'direct', 'direct']));
test('six quick taps are two rafales', () => assert.deepEqual(kinds(...[0, 1, 2, 3, 4, 5].map((i) => [i * 120, 60, C])).filter((k) => k === 'rafale').length, 2));
test('a horizontal swipe is a balayage, with its side', () => { assert.deepEqual(play([0, 120, C, [280, 500]]).map((g) => [g.kind, g.dir]), [['balayage', 1]]); assert.deepEqual(play([0, 120, C, [120, 500]]).map((g) => [g.kind, g.dir]), [['balayage', -1]]); });
test('up is an uppercut, down is a pique', () => { assert.deepEqual(kinds([0, 120, C, [200, 420]]), ['uppercut']); assert.deepEqual(kinds([0, 120, C, [200, 580]]), ['pique']); });
test('a swipe is read before the finger leaves, once', () => { const all = play([0, 160, C, [330, 500]]); assert.equal(all.length, 1); assert.ok(all[0].end < 160); assert.equal(all[0].t, 0); });
test('48 px are enough, 47 are not', () => { assert.deepEqual(kinds([0, 100, C, [248, 500]]), ['balayage']); assert.deepEqual(kinds([0, 100, C, [247, 500]]), []); });
test('diagonal: the dominant axis wins', () => { assert.deepEqual(kinds([0, 100, C, [270, 450]]), ['balayage']); assert.deepEqual(kinds([0, 100, C, [250, 430]]), ['uppercut']); });
test('a slow drag is nothing, even long', () => assert.deepEqual(kinds([0, 900, C, [330, 500]]), []));
test('touches that start on the edges are left to the phone', () => { assert.deepEqual(kinds([0, 100, [23, 500], [120, 500]]), []); assert.deepEqual(kinds([0, 100, [367, 500], [280, 500]]), []); assert.deepEqual(kinds([0, 100, [200, 805], [200, 700]]), []); assert.deepEqual(kinds([0, 100, [24, 804], [120, 804]]), ['balayage']); });
test('busy while the finger may still become a blow', () => { const r = createRecogniser(() => [390, 844]); r.feed({ t: 0, x: 200, y: 500, type: 'down' }); assert.equal(r.busy(100), true); assert.equal(r.busy(301), false); r.feed({ t: 120, x: 200, y: 500, type: 'up' }); assert.equal(r.busy(121), false); });
