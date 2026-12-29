import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import type { State } from '../../../commun/api.ts';
import type { Line } from '../../../commun/line.ts';
import { createArrival, outside, postmark, since } from './arrival.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';

test('the postmark writes the day before the month, as the rest of the page does', () => {
  const drawn = (lang: 'fr' | 'en') => postmark('arc', 'VALENSOLE', Date.parse('2026-06-21T12:00Z'), lang);
  assert.match(drawn('en'), /aria-label="21 Jun 2026".*>21 Jun<.*>2026</s);
  assert.match(drawn('fr'), /aria-label="21 juin 2026".*>21 juin<.*>2026</s);
});
test('the length of her journey is rounded down, as on her card and in the profile', () => {
  const { page } = fakePage(), create = page.createElement;
  page.createElement = tag => { const node = create(tag); if (tag === 'section') node.append(...['h2', 'p', 'p', 'button'].map((tag, i) => Object.assign(create(tag), { className: ['', 'stub', 'outside', 'plain'][i] }))); return node; }; // the fake page does not read `innerHTML`
  try {
    const { panel, show } = createArrival(fr, 'fr', { line: { length: 317_900 } as Line }, () => {});
    show({ now: 1, flight: { t: 0 }, tookOffAt: 0, weather: CALM, skyKnown: true } as State, false);
    assert.match((panel as unknown as FakeNode).textContent, /317 km/);
  } finally { page.createElement = create; }
});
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
test('since when she is there: the hour alone on the day itself, then the day too', () => {
  const at = Date.parse('2026-06-21T12:05Z'), night = Date.parse('2026-06-21T21:59Z'), say = (texts: typeof fr | typeof en, lang: 'fr' | 'en', now: number) => since(texts, lang, at, now).replaceAll('\u00a0', ' ');
  assert.deepEqual([say(fr, 'fr', night), say(fr, 'fr', night + 60_000)], ['Au Terminus depuis 14 h 05', 'Au Terminus depuis le 21 juin à 14 h 05']); // midnight in Paris
  assert.deepEqual([say(en, 'en', night), say(en, 'en', night + 60_000)], ['At the Terminus since 14:05', 'At the Terminus since 21 June, 14:05']);
});
