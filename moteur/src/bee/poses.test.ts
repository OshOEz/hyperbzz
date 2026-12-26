import assert from 'node:assert/strict';
import test from 'node:test';
import { inFlight } from './poses.ts';

test('a cut chooses the pose from the moment alone, a flight does not flicker between two', () => {
  for (const roll of [0, 0.15, -0.15, 0.25]) assert.equal(inFlight('turn', roll, 0), inFlight('cruise', roll, 0), `${roll}`);
  assert.deepEqual([inFlight('cruise', 0.15, 0.016), inFlight('turn', -0.15, 0.016)], ['cruise', 'turn']);
  assert.deepEqual([inFlight('cruise', -0.25, 0.016), inFlight('turn', 0.05, 0.016)], ['turn', 'cruise']);
});
