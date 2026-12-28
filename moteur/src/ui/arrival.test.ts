import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import { outside } from './arrival.ts';

test('the arrival tells the weather outside, and that she can go out, whatever it is', () => {
  const night = { ...CALM, temperature: 9.4, precipitation: 0.4, windSpeed: 31.6, code: 61 };
  assert.equal(outside(fr, night), 'Dehors, 9 °C, pluie, 32 km/h de vent. Elle peut sortir.');
  assert.equal(outside(fr, { ...CALM, temperature: -0.3, windSpeed: 0, code: 73 }), 'Dehors, 0 °C, neige, 0 km/h de vent. Elle peut sortir.');
  assert.equal(outside(en, night), 'Outside, 9 °C, rain, 32 km/h of wind. She can go out.');
});
test('a sky that nobody knows is said unknown, without a made-up value', () => {
  assert.equal(outside(fr, null), 'Dehors, le temps est inconnu pour l’instant. Elle peut sortir.');
  assert.equal(outside(en, null), 'Outside, the weather is unknown for now. She can go out.');
});
