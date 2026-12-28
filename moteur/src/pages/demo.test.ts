import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { advance } from '../../../commun/flight.ts';
import { DAY, HOUR } from '../../../commun/sun.ts';
import { LAST_KILOMETRES } from '../bench.ts';
import { clockAt, demoDay } from './demo.ts';

test('with or without the wind she arrives; the headwind takes her three quarters of an hour more', () => {
  const end = (windy: boolean) => { const { flight, weather } = demoDay(line, windy); return advance(line, flight, flight.t + DAY, weather).flight; };
  const windy = end(true), calm = end(false);
  assert.deepEqual([windy.phase, calm.phase], ['arrived', 'arrived']);
  assert.ok(windy.t - calm.t > 0.5 * HOUR && windy.t - calm.t < HOUR, String((windy.t - calm.t) / HOUR));
});

test('a day lasts under a minute, and shows her flying over the landscape for a third of it', () => {
  for (const windy of [true, false]) {
    const { flight, weather, parts } = demoDay(line, windy), [map, landscape, rest] = parts.map(({ from, to, speed }) => (to - from) / speed / 1000);
    const said = `${windy ? 'wind' : 'calm'}: ${map} s, ${landscape} s, ${rest} s`;
    assert.ok(map <= 12 && landscape >= 20 && landscape <= 36 && rest <= 13, said);
    assert.ok(map + landscape + rest < 60 && landscape / (map + landscape + rest) >= 1 / 3, said);
    // The parts are those of the flight: she enters the landscape at the start of the second, and flies no more after it.
    const at = (t: number) => advance(line, flight, t, weather).flight;
    assert.ok(Math.abs(at(parts[1].from).s - (line.length - LAST_KILOMETRES)) < 500, String(at(parts[1].from).s));
    assert.deepEqual([at(parts[1].to - 60_000).phase === 'flying', at(parts[1].to + 60_000).phase === 'flying'], [true, false]);
    assert.ok(Math.abs(parts[2].to - parts[2].from - (windy ? 12.4 : 13.2) * HOUR) < 0.2 * HOUR);
  }
});
test('the clock goes through the parts without a jump, however slow the pictures are', () => {
  const { parts } = demoDay(line, true), [map, landscape] = parts;
  const first = (map.to - map.from) / map.speed;
  assert.deepEqual(clockAt(parts, 0), { now: map.from, speed: map.speed });
  assert.deepEqual(clockAt(parts, first + 1000), { now: landscape.from + 1000 * landscape.speed, speed: landscape.speed });
  assert.equal(clockAt(parts, 60_000), null);
  for (let elapsed = 0, before = map.from; elapsed < 30_000; elapsed += 16) {
    const { now } = clockAt(parts, elapsed)!;
    assert.ok(now >= before && now - before <= 16 * map.speed + 1, String(elapsed));
    before = now;
  }
});

test('a line that a full gauge does not reach the end of is refused, not flown for ever', () => {
  assert.throws(() => demoDay({ ...line, length: line.length + 200_000 }, false), /landscape/);
});
