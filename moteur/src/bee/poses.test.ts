import assert from 'node:assert/strict';
import test from 'node:test';
import { inFlight, POSES } from './poses.ts';
import type { RigInfo } from './rig.ts';
import info from '../../public/modeles/abeille-r3a-athlete-t3.json' with { type: 'json' };

test('a cut chooses the pose from the moment alone, a flight does not flicker between two', () => {
  for (const roll of [0, 0.15, -0.15, 0.25]) assert.equal(inFlight('turn', roll, 0), inFlight('cruise', roll, 0), `${roll}`);
  assert.deepEqual([inFlight('cruise', 0.15, 0.016), inFlight('turn', -0.15, 0.016)], ['cruise', 'turn']);
  assert.deepEqual([inFlight('cruise', -0.25, 0.016), inFlight('turn', 0.05, 0.016)], ['turn', 'cruise']);
});
test('she drinks from the chair she sleeps on, with her head up, and lifts the cup once in each round', () => {
  const wish = { speed: 0, wind: 0, roll: 0, info: info as unknown as RigInfo }, hand = (t: number) => POSES.coffee.at(t, wish).armR![1][1];
  const [asleep, awake] = [POSES.sleep.at(3, wish), POSES.coffee.at(3, wish)];
  assert.deepEqual([awake.height, awake.legL, awake.armL], [asleep.height, asleep.legL, asleep.armL]);
  assert.ok(awake.head![0] < 0.1 && asleep.head![0] > 0.3);
  assert.equal(hand(0), 0.15); // what someone who asked for less motion sees
  assert.deepEqual([hand(3), hand(9), hand(13), hand(23)].map(y => y > 0.5), [false, true, false, true]);
});
