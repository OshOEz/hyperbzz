import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Flight } from '../../../commun/flight.ts';
import type { Place } from '../../../commun/line.ts';
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import type { Reading } from '../live.ts';
import { journeyWords, placeWords } from './deck.ts';

const serverNow = Date.parse('2026-06-21T12:00:30Z'), receivedAt = serverNow - 9 * HOUR; // a phone nine hours late
const flight: Flight = { phase: 'flying', s: 117_804.8, t: serverNow, stage: 1, wokenAt: serverNow - 4 * HOUR, landing: null, destination: null, free: false, energy: 100 };
const reading: Reading = { serverNow, receivedAt, flight, speed: 36, landsAt: serverNow + 3 * HOUR + 12 * MINUTE };
const words = (r: Reading, stagesLeft: number, later = 0) => journeyWords(fr, 'fr', line, r, stagesLeft, receivedAt + later);

test('the deck names the commune she is over, from the edge where she enters it', () => {
  assert.deepEqual(placeWords(fr, 'fr', places as Place[], 307_900), { over: 'Au-dessus de', commune: 'Valensole', department: '(Alpes-de-Haute-Provence)' });
  assert.equal(placeWords(en, 'en', places as Place[], 307_800).commune, 'Volx');
});
test('in flight, the deck counts from the hour of the server, not from the one of the phone', () => {
  assert.deepEqual(words(reading, 1), { sum: '25 + 11 =', total: '36 km/h', left: '200', stages: 'Valensole dans 1 étape, si tu la réveilles au lever', sun: 'Elle se pose dans 3\u00a0h\u00a012' });
  assert.deepEqual(words(reading, 0, HOUR), { sum: '25 + 11 =', total: '36 km/h', left: '164', stages: 'Valensole aujourd’hui', sun: 'Elle arrive dans 2\u00a0h\u00a012' });
});
test('at rest she has no speed, and the stage she would start now is counted', () => {
  const resting: Reading = { ...reading, speed: 0, flight: { ...flight, phase: 'resting', landing: 'sunset' } };
  assert.deepEqual(words(resting, 1, HOUR), { sum: '', total: '0 km/h', left: '200', stages: 'Valensole dans 2 étapes, si tu la réveilles au lever', sun: 'Elle se repose' });
  assert.equal(words(resting, 0).stages, 'Valensole dans 1 étape, si tu la réveilles au lever');
});
test('arrived, the deck says when, in French time', () => {
  const there: Reading = { ...reading, speed: 0, flight: { ...flight, phase: 'arrived', s: line.length, t: Date.parse('2026-06-21T11:08Z') } };
  assert.deepEqual(words(there, 0, HOUR), { sum: '', total: '0 km/h', left: '0', stages: 'Elle est à Valensole', sun: 'Arrivée à 13\u00a0h\u00a008' });
  assert.equal(journeyWords(en, 'en', line, there, 0, receivedAt).sun, 'Arrived at 13:08');
});
