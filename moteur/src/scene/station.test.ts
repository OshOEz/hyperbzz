import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { poseAt, yawOf } from '../camera.ts';
import { BEFORE, placeAt } from './station.ts';

const near = (a: number, b: number, what: string) => assert.ok(Math.abs(a - b) < 1e-9, `${what}: ${a}, not ${b}`);
test('a place is counted from the line: ahead along it, right and up from there', () => {
  assert.equal(BEFORE, 9);
  for (const s of [0, 63_300, 301_600]) {
    const halt = placeAt(line, s, [0, 0, -9]), here = poseAt(line, s);
    for (const key of ['x', 'y', 'z', 'heading', 'pitch'] as const) near(halt[key], here[key], `${key} at ${s}`);
    const inn = placeAt(line, s, [-7.5, -3.2, 0]), axis = poseAt(line, s + 9), yaw = yawOf(axis), east = inn.x - axis.x, north = inn.y - axis.y;
    near(east * -Math.cos(yaw) - north * Math.sin(yaw), 7.5, `metres to the left at ${s}`);
    near(north * Math.cos(yaw) - east * Math.sin(yaw), 0, `metres ahead at ${s}`);
    near(axis.z - inn.z, 3.2, `metres lower at ${s}`);
    assert.deepEqual([inn.heading, inn.pitch], [axis.heading, axis.pitch]);
  }
});
