import assert from 'node:assert/strict';
import test from 'node:test';
import { LEVELS, levelOf, seatsOf } from './levels.ts';

test('the levels: at each threshold, not a metre before', () => {
  assert.deepEqual([[0, 0], [99.999, 0], [100, 0], [1499, 0], [1500, 0], [4000, 0], [9999, 40], [10_000, 0], [1e6, 0]].map(([km, n]) => levelOf(km, n)), [1, 1, 2, 2, 3, 4, 4, 5, 5]);
  assert.equal(levelOf(63, 1), 2); // Aix is nearer than a hundred kilometres
  assert.equal(levelOf(63, 9), 2); // arrivals alone give no more
});

test('five levels, and as many bees at once as the level', () => assert.deepEqual([LEVELS.length, seatsOf(1), seatsOf(5)], [5, 1, 5]));
