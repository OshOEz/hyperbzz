import assert from 'node:assert/strict';
import test from 'node:test';
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import { clock, coordinates, days, duration, over, skyOf, speedSum, windSide } from './format.ts';

test('hours are French hours anywhere', () => assert.equal(clock(Date.parse('2026-06-21T19:08Z'), 'fr'), '21 h 08'));
test('hours in winter, in the morning, at midnight and in English', () => {
  assert.equal(clock(Date.parse('2026-12-21T07:04Z'), 'fr'), '8 h 04');
  assert.equal(clock(Date.parse('2026-06-20T22:00Z'), 'fr'), '0 h 00');
  assert.equal(clock(Date.parse('2026-06-21T19:08Z'), 'en'), '21:08');
});
test('the sum on screen is the speed flown', () => assert.deepEqual(speedSum(5), { base: 25, wind: -20, total: 5 }));
test('the sum is right once rounded', () => {
  for (const speed of [5, 24.4, 24.5, 25, 38.7, 61.49]) { const { base, wind, total } = speedSum(speed); assert.equal(base + wind, total); assert.equal(total, Math.round(speed)); }
});
test('a duration in hours and minutes, never negative', () => {
  assert.equal(duration(3 * HOUR + 12 * MINUTE + 59_000), '3 h 12');
  assert.equal(duration(2 * HOUR + 5 * MINUTE), '2 h 05');
  assert.equal(duration(12 * MINUTE), '12 min');
  assert.equal(duration(-HOUR), '0 min');
});
test('days are those of the French calendar, the first and the last included', () => {
  assert.equal(days(Date.parse('2026-06-21T06:00Z'), Date.parse('2026-06-21T19:00Z')), 1);
  assert.equal(days(Date.parse('2026-06-21T21:59Z'), Date.parse('2026-06-21T22:01Z')), 2); // midnight in Paris
  assert.equal(days(Date.parse('2026-10-24T08:00Z'), Date.parse('2026-10-26T07:00Z')), 3); // the clocks change in between
});
test('the side the wind comes from, for a bee that flies south', () => {
  const wind = (windFrom: number, windSpeed = 20) => windSide({ ...CALM, windSpeed, windFrom }, 180);
  assert.deepEqual([wind(0), wind(180), wind(90), wind(270), wind(0, 0.4)], ['behind', 'against', 'across', 'across', 'none']);
});
test('every WMO code has its words', () => {
  assert.deepEqual([0, 1, 2, 3, 45, 53, 61, 73, 80, 86, 95].map(skyOf), ['clear', 'fair', 'cloudy', 'overcast', 'fog', 'drizzle', 'rain', 'snow', 'showers', 'snowShowers', 'storm']);
  for (let code = 0; code < 100; code++) for (const texts of [fr, en]) assert.ok(Object.hasOwn(texts, `sky.${skyOf(code)}`), String(code));
});
test('French joins the article of a place to its "de"', () => {
  assert.deepEqual(['Montélimar', 'Le Thor', "Les Côtes-d'Arey", 'La Coucourde', 'Orange', 'Érôme'].map(name => over(name, 'fr')), [
    { key: 'deck.over', name: 'Montélimar' }, { key: 'deck.overDu', name: 'Thor' }, { key: 'deck.overDes', name: "Côtes-d'Arey" },
    { key: 'deck.over', name: 'La Coucourde' }, { key: 'deck.overD', name: 'Orange' }, { key: 'deck.overD', name: 'Érôme' },
  ]);
  assert.deepEqual(over('Le Thor', 'en'), { key: 'deck.over', name: 'Le Thor' });
});
test('every commune of the line has the name of its department', () => {
  for (const { kind, department } of places) if (kind === 'commune') assert.ok(Object.hasOwn(fr, `department.${department}`), department);
});
test('coordinates in degrees and minutes', () => {
  assert.equal(coordinates(44.5583), '44° 33′');
  assert.equal(coordinates(4.9999), '5° 00′'); // and not 4° 60′
});
