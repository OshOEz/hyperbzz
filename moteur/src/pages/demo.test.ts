import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { advance } from '../../../commun/flight.ts';
import { DAY } from '../../../commun/sun.ts';
import { LAST_KILOMETRES } from '../bench.ts';
import { demoDay } from './demo.ts';

test('against the wind she lands at sunset, where there is a landscape; without wind she arrives', () => {
  const end = (windy: boolean) => { const { flight, weather } = demoDay(line, windy); return advance(line, flight, flight.t + DAY, weather).flight; };
  const windy = end(true), calm = end(false);
  assert.deepEqual([windy.phase, windy.landing], ['resting', 'sunset']);
  assert.ok(windy.s > line.length - LAST_KILOMETRES, String(windy.s));
  assert.equal(calm.phase, 'arrived');
});
