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
import { CALM } from '../../../commun/weather.ts';
import { createDeck, journeyWords, placeWords } from './deck.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';

const serverNow = Date.parse('2026-06-21T12:00:30Z'), receivedAt = serverNow - 9 * HOUR; // a phone nine hours late
const flight: Flight = { phase: 'flying', s: 117_804.8, t: serverNow, stage: 1, wokenAt: serverNow - 4 * HOUR, destination: null, free: false, energy: 100 };
const reading: Reading = { serverNow, receivedAt, flight, speed: 36, landsAt: serverNow + 3 * HOUR + 12 * MINUTE };
const words = (r: Reading, halt: string | null, later = 0) => journeyWords(fr, 'fr', line, r, halt, receivedAt + later);

test('the deck names the commune she is over, from the edge where she enters it', () => {
  assert.deepEqual(placeWords(fr, 'fr', places as Place[], 309_200), { over: 'Au-dessus de', commune: 'Valensole', department: '(Alpes-de-Haute-Provence)' });
  assert.equal(placeWords(en, 'en', places as Place[], 309_100).commune, 'Volx');
});
test('in flight, the deck counts from the hour of the server, not from the one of the phone', () => {
  const sent: Reading = { ...reading, flight: { ...flight, destination: 201_423 } };
  assert.deepEqual(words(sent, 'Arc-en-Cire'), { sum: '25 + 11 =', total: '36 km/h', left: '198', halt: 'Vers ⌂Arc-en-Cire', sun: 'Elle se pose dans 3\u00a0h\u00a012', energy: '100\u00a0¤' });
  const last: Reading = { ...reading, flight: { ...flight, destination: line.length, free: true } };
  assert.deepEqual(words(last, 'Valensole', HOUR), { sum: '25 + 11 =', total: '36 km/h', left: '162', halt: 'Vers ⌂Valensole', sun: 'Elle arrive dans 2\u00a0h\u00a012', energy: '100\u00a0¤' });
  assert.equal(words(sent, null).halt, ''); // her village has moved since: the hour still says when she lands
});
test('over her halt, until the server says that she has landed, she has no speed, and no wind explains it', () => {
  const { sum, total } = words({ ...reading, speed: 0 }, 'Arc-en-Cire'); assert.deepEqual([sum, total], ['', '0 km/h']);
});
test('at rest she has no speed, and the deck says at which inn', () => {
  const resting: Reading = { ...reading, speed: 0, flight: { ...flight, phase: 'resting' } };
  assert.deepEqual(words(resting, 'Arc-en-Cire', HOUR), { sum: '', total: '0 km/h', left: '198', halt: 'À l’auberge\u00a0: ⌂Arc-en-Cire', sun: 'Elle se repose', energy: '100\u00a0¤' });
  assert.equal(words(resting, null).halt, 'Auberge de fortune');
});
test('arrived, the deck says when, in French time', () => {
  const there: Reading = { ...reading, speed: 0, flight: { ...flight, phase: 'arrived', s: line.length, t: Date.parse('2026-06-21T11:08Z') } };
  assert.deepEqual(words(there, 'Valensole', HOUR), { sum: '', total: '0 km/h', left: '0', halt: 'Elle est à Valensole', sun: 'Arrivée à 13\u00a0h\u00a008', energy: '100\u00a0¤' });
  assert.equal(journeyWords(en, 'en', line, there, 'Valensole', receivedAt).sun, 'Arrived at 13:08');
});
test('the gauge lives: it climbs at rest, goes down by the kilometre, and never promises a point she has not', () => {
  const energy = (facts: Partial<Flight>, later = 0) => words({ ...reading, flight: { ...flight, ...facts } }, null, later).energy;
  assert.equal(energy({ phase: 'resting', t: serverNow - 2 * HOUR, energy: 44 }), '64\u00a0¤');
  assert.equal(energy({ phase: 'resting', t: serverNow - HOUR, energy: 44 }, HOUR), '64\u00a0¤');
  assert.equal(energy({ phase: 'resting', energy: 63.9 }), '63\u00a0¤');
  assert.equal(energy({ destination: 201_423, energy: 80 }, 20 * MINUTE), '68\u00a0¤'); // 12 km at 36 km/h
});
test('the comb of the deck holds what its figure says', () => {
  const { page } = fakePage(), create = page.createElement, parts = new Map<string, FakeNode>();
  const part = (selector: string) => { if (!parts.has(selector)) parts.set(selector, Object.assign(create('i'), { getAttribute: () => null })); return parts.get(selector)!; }; // the fake page does not read `innerHTML`
  page.createElement = tag => { const node = create(tag); if (tag === 'header') node.querySelector = () => null; if (tag === 'section') node.querySelector = part; if (/header|section/.test(tag)) node.querySelectorAll = selector => (selector === '.value' ? [] : ['N', 'E', 'S', 'W'].map(part)); return node; };
  try {
    createDeck(fr, 'fr', { line, places: places as Place[] }).show({ ...reading, flight: { ...flight, energy: 64 } }, { weather: CALM, halt: null }, receivedAt);
    assert.deepEqual([part('.energy-now').textContent, part('.energy').all('svg')[0].innerHTML.split('class="honey"').length - 1], ['64\u00a0', 7]);
  } finally { page.createElement = create; }
});
