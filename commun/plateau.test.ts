import assert from 'node:assert/strict';
import test from 'node:test';
import { canGoOut } from './plateau.ts';
import { HORIZON } from './sun.ts';
import { CALM } from './weather.ts';

test('the first way out waits for flyable weather', () => {
  const fine = { ...CALM, temperature: 10, windSpeed: 23.9, precipitation: 0 };
  assert.equal(canGoOut(fine, 20), true);
  assert.equal(canGoOut(fine, -1), false);
  assert.equal(canGoOut({ ...fine, temperature: 9.9 }, 20), false);
  assert.equal(canGoOut({ ...fine, windSpeed: 24 }, 20), false);
  assert.equal(canGoOut({ ...fine, precipitation: 0.1 }, 20), false);
});

test('the day is the one of the journey: it starts at sunrise, not when the centre of the sun is up', () => {
  assert.equal(canGoOut(CALM, HORIZON), true);
  assert.equal(canGoOut(CALM, HORIZON - 0.01), false);
});
