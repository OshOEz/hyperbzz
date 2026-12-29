import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { State, Stop } from '../../../commun/api.ts';
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { createHalts, departed, stopWords } from './halts.ts';

const now = Date.parse('2026-06-21T13:00Z');
const stop = (id: string, name: string, place: string, cost: number, lasts: number, facts: Partial<Stop> = {}): Stop => ({ id, s: 185_900 + cost * 1000, name, place, km: cost, cost, lasts, inReach: true, readyAt: null, visited: false, ...facts });
const near = stop('entraigues', 'Entre-deux-Nectars', 'Entraigues-sur-la-Sorgue', 17.6, 42.3 * MINUTE), far = stop('cavaillon', 'Pollen-les-Melons', 'Cavaillon', 38, 91.2 * MINUTE, { inReach: false, readyAt: now + 48 * MINUTE }), end = stop('valensole', 'Valensole', 'Valensole', 131.8, 316.1 * MINUTE, { inReach: false });
const words = (one: Stop, energy = 30, at = now, texts: Record<string, string> = fr) => stopWords(texts, one, at, energy).replaceAll('\u00a0', ' ');

test('what is said of a halt: how far, how long, what it costs, and what is missing', () => {
  assert.equal(words(near), '18 km, 43 min de vol, 18 ¤');
  assert.equal(words({ ...near, visited: true }), '18 km, 43 min de vol, 18 ¤, déjà visité');
  assert.equal(words(far), '38 km, 1 h 32 de vol. Il manque 8 ¤ : à portée dans 48 min');
  assert.equal(words(end), '132 km, 5 h 17 de vol. Trop loin d’ici : plus d’un plein');
  assert.equal(words({ ...far, visited: true }, 30, now, en), '38 km, 1 h 32 of flight. 8 ¤ short: in reach in 48 min, already visited');
});
test('what she needs is rounded up, what it takes to have it too, and never less than one', () => {
  assert.equal(words({ ...near, km: 22.4, cost: 22.4 }), '23 km, 43 min de vol, 23 ¤');
  assert.match(words(far, 37.2, now + 43.2 * MINUTE), /Il manque 1 ¤ : à portée dans 5 min$/);
  assert.equal(words({ ...near, km: 0.4, cost: 0.4, lasts: MINUTE }), '1 km, 1 min de vol, 1 ¤');
});
test('the coffee to come shortens the wait, not what is missing', () => {
  assert.match(words({ ...far, readyAt: now + 10 * MINUTE }), /Il manque 8 ¤ : à portée dans 10 min$/); // the sun rises in ten minutes
});
test('a halt that the rest has brought in reach since the answer is in reach', () => {
  assert.equal(words(far, 38, far.readyAt!), '38 km, 1 h 32 de vol, 38 ¤');
});

function list(stops = [near, far, end], energy = 30) {
  const { page } = fakePage(), left: string[] = [], seen = { picks: 0 }, halts = createHalts(fr, () => { seen.picks++; }, village => { left.push(village); }), box = halts.box as unknown as FakeNode;
  page.body.append(box); halts.show(stops, now, energy);
  const buttons = () => box.all('button'), row = (name: string) => buttons().find(b => b.textContent.startsWith(name))!, go = () => buttons().at(-1)!;
  return { page, halts, left, seen, buttons, row, go, pressed: () => buttons().filter(b => b.ariaPressed === 'true').map(b => b.children[0]).map(b => (b as FakeNode).textContent) };
}
test('each halt is a button with its name, its place and its words, and says whether it is picked', () => {
  const { buttons, row, pressed, seen, halts } = list();
  assert.equal(buttons().length, 4);
  for (const one of [near, far, end]) for (const text of [one.name, one.place, stopWords(fr, one, now, 30).replaceAll('¤', 'de nectar')]) assert.ok(row(one.name).textContent.includes(text), text);
  assert.deepEqual([pressed(), halts.picked], [[], null]);
  row('Pollen').click();
  assert.deepEqual([pressed(), halts.picked, seen.picks], [['Pollen-les-Melons'], 'cavaillon', 1]);
  row('Entre').click();
  assert.deepEqual([pressed(), halts.picked, row('Pollen').ariaPressed], [['Entre-deux-Nectars'], 'entraigues', 'false']);
});
test('she leaves only for a halt that is picked and in reach', () => {
  const { row, go, left } = list();
  assert.deepEqual([go().textContent, go().disabled], ['Choisis une halte', true]);
  row('Entre').click();
  assert.deepEqual([go().textContent, go().disabled], ['Partir vers Entre-deux-Nectars', false]);
  go().click(); assert.deepEqual(left, ['entraigues']);
  row('Pollen').click();
  assert.deepEqual([go().textContent, go().disabled], ['Partir vers Pollen-les-Melons', true]);
  go().click(); assert.deepEqual(left, ['entraigues']);
});
test('under the departure, a picked halt says that there is no way back; nothing is said before', () => {
  const { halts, row, go } = list(), note = (halts.box as unknown as FakeNode).all('p')[0];
  assert.equal(note.hidden, true);
  row('Entre').click();
  assert.deepEqual([note.hidden, note.textContent, go().attributes['aria-describedby'] === note.id], [false, 'Sans retour\u00a0: un départ ne s’annule pas.', true]);
  halts.pick(null); assert.equal(note.hidden, true);
});
test('other numbers keep the buttons, the pick and the focus; a halt that is gone is picked no more', () => {
  const { page, halts, buttons, row, go } = list(), before = buttons();
  row('Pollen').click(); row('Pollen').focus();
  halts.show([{ ...near, lasts: HOUR }, { ...far, inReach: true, readyAt: null }, end], now + MINUTE, 38);
  assert.ok(buttons().every((b, i) => b === before[i]));
  assert.ok(row('Entre').textContent.includes('1\u00a0h\u00a000'));
  assert.deepEqual([halts.picked, page.activeElement === row('Pollen'), go().disabled], ['cavaillon', true, false]);
  halts.show([end], now, 30);
  assert.deepEqual([halts.picked, go().textContent, buttons().length], [null, 'Choisis une halte', 2]);
});
test('a refusal under the focus gives it to the halt that is picked, and takes it from nobody else', () => {
  const { page, halts, row, go } = list(), refused = [{ ...near, inReach: false, readyAt: now + HOUR }, far, end];
  row('Entre').click(); go().focus();
  halts.show(refused, now, 10);
  assert.deepEqual([go().disabled, page.activeElement === row('Entre')], [true, true]);
  halts.show([near, far, end], now, 30); go().focus();
  halts.show([far, end], now, 30); // the halt is gone too
  assert.ok(page.activeElement === row('Pollen'));
  row('Pollen').click(); halts.show([{ ...far, inReach: true, readyAt: null }, end], now, 38); row('Valensole').focus(); halts.show([far, end], now, 30);
  assert.ok(page.activeElement === row('Valensole'));
});
test('after a departure: she flies there, elsewhere, or not at all', () => {
  const state = (phase: string, halt: Stop | null) => ({ sister: 1, flight: { phase }, halt }) as State;
  assert.equal(departed(null, state('flying', near), 'entraigues', 1), null);
  assert.equal(departed(null, state('flying', far), 'entraigues', 1), 'elsewhere'); // another tab was faster
  assert.equal(departed(null, state('flying', null), 'entraigues', 1), null); // no name to give
  assert.deepEqual([departed(null, state('resting', near), 'cavaillon', 1), departed('offline', state('resting', near), 'cavaillon', 1), departed('offline', null, 'cavaillon', 1)], ['not-left', 'offline', 'offline']);
  assert.deepEqual([departed(null, state('resting', near), 'cavaillon', 2), departed(null, null, 'cavaillon', 2), departed('offline', null, 'cavaillon', 2)], [null, null, 'offline']); // another bee is on show: her state says nothing of the one who left
});
test('picked from elsewhere, a halt comes into view in the list', () => {
  const { page, halts, row, pressed } = list();
  halts.pick('valensole');
  assert.deepEqual([pressed(), page.shown === row('Valensole')], [['Valensole'], true]);
  halts.pick(null);
  assert.deepEqual([pressed(), halts.picked], [[], null]);
});
