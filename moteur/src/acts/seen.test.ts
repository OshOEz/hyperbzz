import assert from 'node:assert/strict';
import test from 'node:test';
import type { Flight } from '../../../commun/flight.ts';
import { HOUR } from '../../../commun/sun.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createSeen } from './seen.ts';

const NOW = Date.UTC(2026, 5, 21, 12), KEY = 'hyperbzz.acts';
/** She landed two hours ago, unless told otherwise. */
const rested = (over: Partial<Flight> = {}): Flight => ({ phase: 'resting', s: 43_300, t: NOW - 2 * HOUR, stage: 1, wokenAt: NOW - 4 * HOUR, destination: null, free: false, energy: 50, ...over });
const landed = (hours: number) => rested({ t: NOW - hours * HOUR, wokenAt: NOW - (hours + 2) * HOUR });

test('an arrival is to play until its act starts, and never after, even in a page loaded again', () => {
  fakePage();
  const seen = createSeen();
  assert.deepEqual([seen.lands(rested(), NOW), seen.lands(rested(), NOW + 1), createSeen().lands(rested(), NOW)], [true, true, true]);
  seen.exit(rested(), false);
  assert.deepEqual([seen.lands(rested(), NOW), createSeen().lands(rested(), NOW)], [false, false]);
  assert.equal(seen.lands(rested({ wokenAt: NOW - 3 * HOUR }), NOW), true); // a sister, at stage 1 too
});
test('two sisters at rest: going from one to the other plays neither arrival again, even in a page loaded again', () => {
  fakePage();
  const seen = createSeen(), sister = rested({ wokenAt: NOW - 3 * HOUR });
  seen.exit(rested(), false); seen.exit(sister, false);
  for (const one of [seen, createSeen()]) assert.deepEqual([one.lands(rested(), NOW), one.lands(sister, NOW)], [false, false]);
});
test('a bee just born, in flight or at the end of the line has no arrival to play', () => {
  fakePage();
  for (const over of [{ stage: 0, wokenAt: null }, { phase: 'flying' }, { phase: 'arrived' }] as Partial<Flight>[]) assert.equal(createSeen().lands(rested(over), NOW), false, JSON.stringify(over));
});
test('the first time it meets a bee that landed over a day ago, her arrival is an old one, for good', () => {
  fakePage(); assert.deepEqual([createSeen().lands(landed(25), NOW), createSeen().lands(landed(25), NOW)], [false, false]);
  fakePage(); assert.equal(createSeen().lands(landed(23), NOW), true);
  fakePage(); createSeen().lands(rested({ phase: 'flying' }), NOW - 50 * HOUR); assert.equal(createSeen().lands(landed(48), NOW), true); // it knew her: she landed while nobody looked
});
test('the way out is long once, then short three times, then quick, and winks at one stage in six', () => {
  fakePage();
  const exits = (stages: number[]) => stages.map(stage => createSeen().exit(rested({ stage }), false));
  assert.deepEqual(exits([1, 2, 3, 4, 5, 6, 7]), ['long', 'short', 'short', 'short', 'quick', 'wink', 'quick']);
  assert.equal(createSeen().exit(rested(), true), 'calm');
});
test('the way back is long on the first morning, even after a departure by day, then short', () => {
  fakePage();
  assert.deepEqual([createSeen().join(1, false, false), createSeen().join(2, true, false), createSeen().join(3, true, false), createSeen().join(4, true, true)], ['quick', 'long', 'short', 'calm']);
});
test('a storage that refuses, or that holds something else, has seen nothing, and breaks nothing', () => {
  for (const kept of ['{', '3', 'null', '{"exits":"x"}', '{"exits":1,"joins":0,"landed":"x"}']) {
    fakePage().storage.setItem(KEY, kept);
    assert.deepEqual([createSeen().lands(rested(), NOW), createSeen().exit(rested(), false)], [true, 'long'], kept);
  }
  fakePage();
  Object.defineProperty(globalThis, 'localStorage', { get() { throw new Error('refused'); }, configurable: true });
  const seen = createSeen();
  assert.deepEqual([seen.lands(rested(), NOW), seen.exit(rested(), false), seen.lands(rested(), NOW), seen.exit(rested({ stage: 2 }), false)], [true, 'long', false, 'short']); // it holds as long as the page
});
test('a kind of village is met once, whatever the stage, and an older entry is kept', () => {
  const { storage } = fakePage(); storage.setItem(KEY, '{"exits":9,"joins":1,"landed":5}');
  assert.deepEqual([createSeen().exit(rested({ stage: 6 }), false, 'clearing'), createSeen().exit(rested({ stage: 7 }), false, 'clearing'), createSeen().exit(rested({ stage: 15 }), false, 'roofs')], ['first', 'quick', 'first']);
  assert.deepEqual(JSON.parse(storage.getItem(KEY)!), { exits: 12, joins: 1, landed: [5, rested().wokenAt, rested().wokenAt, rested().wokenAt], kinds: ['clearing', 'roofs'] });
});
test('the first arrival of all, and one asked for less motion, leave the kind to be met; without a village nothing is noted but the arrival', () => {
  const { storage } = fakePage(), kinds = () => JSON.parse(storage.getItem(KEY)!).kinds;
  assert.deepEqual([createSeen().exit(rested(), false, 'clearing'), kinds()], ['long', []]);
  assert.deepEqual([createSeen().exit(rested(), true, 'clearing'), createSeen().exit(rested({ stage: 2 }), false), kinds()], ['calm', 'short', []]);
  assert.deepEqual([createSeen().exit(rested({ stage: 3 }), false, 'clearing'), kinds()], ['first', ['clearing']]);
});
