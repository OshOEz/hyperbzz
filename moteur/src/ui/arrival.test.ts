import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import { heldBack } from './arrival.ts';

test('the refusal says why, with the real values, and only what holds her back', () => {
  const say = (weather: Partial<typeof CALM>, elevation = 20) => heldBack(fr, 'fr', { ...CALM, temperature: 18, ...weather }, elevation);
  assert.equal(say({}), null);
  assert.equal(say({ temperature: 5.2 }), 'Dehors, 5 °C. Elle attend une éclaircie.'); // the sentence of the rules, 10.1
  assert.equal(say({ temperature: 9.8 }), 'Dehors, 9 °C. Elle attend une éclaircie.'); // never « 10 °C », which is warm enough
  assert.equal(say({ temperature: -0.3 }), 'Dehors, 0 °C. Elle attend une éclaircie.');
  assert.equal(say({ temperature: 4, precipitation: 1.25, windSpeed: 31.6 }), 'Dehors, 4 °C, 1,3 mm de pluie, 32 km/h de vent. Elle attend une éclaircie.');
  assert.equal(say({ precipitation: 0.02 }), 'Dehors, 0,1 mm de pluie. Elle attend une éclaircie.');
  assert.equal(say({ temperature: -2, precipitation: 0.6, snowfall: 0.4 }), 'Dehors, -2 °C, 0,4 cm de neige. Elle attend une éclaircie.');
  assert.equal(say({}, -10), 'Dehors, il fait nuit. Elle attend le jour.');
  assert.equal(heldBack(en, 'en', { ...CALM, temperature: 18, precipitation: 0.4 }, -10), 'Outside, it is night, 0.4 mm of rain. She is waiting for daylight.');
});
