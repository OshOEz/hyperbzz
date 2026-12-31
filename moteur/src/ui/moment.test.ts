import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { State } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import { DAY, HOUR, MINUTE, sunTimes } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { DOUBLE, createDoer, createMoment, momentAction, phaseOf, restOf } from './moment.ts';

const { sunrise, sunset } = sunTimes(line.points[0].lon, line.points[0].lat, Date.parse('2026-06-21T12:00Z'));
const at = (now: number, flight: Partial<Flight> = {}): State => ({
  now, pseudo: 'Miellette', sister: 1, town: 'lyon', talk: null, lineVersion: 1, pace: 1, tookOffAt: null, speed: 0, weather: CALM, skyKnown: true, sunrise, sunset, outfit: [], halt: null, stops: [], coffee: false, plateau: null, wind48: [],
  flight: { phase: 'resting', s: 0, t: now, stage: 1, wokenAt: sunrise - DAY, destination: null, free: false, energy: 100, ...flight },
  forecast: { landsAt: sunset, landsS: 200_000 },
});

test('the moment button follows the table of the rules, 5.4', () => {
  const day = sunrise + HOUR, night = sunset + HOUR, flying = { phase: 'flying', wokenAt: day } as const;
  for (const now of [day, night, sunrise - 1, sunrise, sunrise + 1, sunset + 1]) {
    assert.equal(momentAction(at(now)), 'depart');
    assert.equal(momentAction(at(now), { sheet: true }), 'sheet'); // read first, then the choice
  }
  assert.equal(momentAction(at(day, { stage: 0, wokenAt: null })), 'depart'); // her first take-off
  assert.equal(momentAction(at(day, flying)), 'vision');
  assert.equal(momentAction(at(day, flying), { glimmer: true }), 'glimmer');
  const plateau = { sister: 1, outAt: null, weather: CALM }, there = (now: number, plateau: State['plateau'], sister = 1) => ({ ...at(now, { phase: 'arrived' }), sister, plateau });
  for (const now of [day, night]) {
    assert.equal(momentAction(there(now, plateau), { sheet: true }), 'out');
    assert.equal(momentAction(there(now, { ...plateau, outAt: now })), 'sister');
    assert.equal(momentAction(there(now, null)), 'out'); // the page knows she has arrived before the server says so
    assert.equal(momentAction(there(now, { ...plateau, outAt: now }, 2)), 'sister'); // the one before her came out: the plateau is open for the hive
  }
});
test('someone who wants to talk comes first, at an inn and at the end of the line; another bee, when this one flies with nothing to do', () => {
  const inn = { ...at(sunrise + HOUR), talk: 'waits' } as const, flying = at(sunrise + HOUR, { phase: 'flying' });
  assert.deepEqual([momentAction(inn, { sheet: true, other: true }), momentAction({ ...inn, talk: 'told' }, { sheet: true, other: true }), momentAction({ ...inn, talk: 'told' }, { other: true })], ['talk', 'sheet', 'depart']);
  assert.deepEqual([momentAction({ ...inn, flight: { ...inn.flight, phase: 'arrived' } }), momentAction({ ...flying, talk: 'waits' })], ['talk', 'vision']); // in the air, that was at the last inn
  assert.deepEqual([momentAction(flying, { other: true }), momentAction(flying, { other: true, glimmer: true })], ['other', 'glimmer']);
});
test('how she rests: with a coffee by day, the first one too, asleep by night', () => {
  const born = { stage: 0, wokenAt: null }, elevenish = sunrise + 5 * HOUR + 5 * MINUTE;
  for (const flight of [born, {}]) assert.deepEqual([elevenish, sunset + HOUR].map(now => restOf(at(now, flight))), ['coffee', 'sleep']);
  assert.deepEqual([restOf(at(elevenish, { phase: 'flying' })), restOf(at(elevenish, { phase: 'arrived' }))], [undefined, 'arrived']);
  for (const phase of ['resting', 'flying', 'arrived'] as const) assert.equal(phaseOf(restOf(at(elevenish, { phase }))), phase);
});
test('with nothing to do now, the line under the button still says how she takes off, and the bar goes once both are empty', () => {
  fakePage();
  const { bar, show } = createMoment(() => {}), [button, also] = (bar as unknown as FakeNode).children as FakeNode[], shown = () => [!bar.hidden, !button.hidden, also.textContent];
  show('Choisir', false, false, 'Pose le doigt'); assert.deepEqual(shown(), [true, true, 'Pose le doigt']);
  show('', false, false, 'Pose le doigt'); assert.deepEqual(shown(), [true, false, 'Pose le doigt']);
  show('', false); assert.deepEqual(shown(), [false, false, '']);
  show('Choisir', false); assert.deepEqual(shown(), [true, true, '']);
});
test('a button of the thing to do, on the ground or in the air: the end of a double touch does not do the next thing, and it says when it waits for an answer', t => {
  fakePage();
  let now = 5000, done = 0;
  t.mock.method(performance, 'now', () => now);
  const { button, show } = createDoer(() => { done++; }), touch = () => (button as unknown as FakeNode).click();
  show('La Feuille', false); touch(); assert.equal(done, 0);
  now += DOUBLE + 1; touch(); assert.equal(done, 1);
  show('Choisir', true); assert.equal(button.ariaBusy, 'true'); touch(); assert.equal(done, 1);
  now += DOUBLE + 1; show('Choisir', false); assert.equal(button.ariaBusy, 'false'); touch(); assert.equal(done, 2); // the same words again: nothing new to wait for
  show('', false); assert.equal(button.hidden, true);
  show('Choisir', false); touch(); assert.equal(done, 2); // it has just come back under the finger
});
