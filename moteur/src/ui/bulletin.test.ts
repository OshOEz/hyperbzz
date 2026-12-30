import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { State, Stop } from '../../../commun/api.ts';
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import { createBulletin, drawWind, innWords, windRuns } from './bulletin.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';

const from = Date.parse('2026-06-21T07:00Z'), hours = (...along: number[]) => along.map((v, i) => ({ t: from + i * HOUR, along: v }));

test('the hours that push and those that brake, in runs', () => {
  assert.deepEqual(windRuns(hours(6, 12, 0.6, -3, -9, 0.2, -0.4, 5)), [
    { side: 'push', from, to: from + 3 * HOUR }, { side: 'brake', from: from + 3 * HOUR, to: from + 5 * HOUR },
    { side: 'none', from: from + 5 * HOUR, to: from + 7 * HOUR }, { side: 'push', from: from + 7 * HOUR, to: from + 8 * HOUR },
  ]);
  assert.deepEqual(windRuns([]), []);
});

test('no hour of the wind strip is cut by its edge: « 8:00 » would be read for « 18:00 »', () => {
  for (let shift = 0; shift < 6; shift++) {
    const wind48 = Array.from({ length: 48 }, (_, i) => ({ t: from + (shift + i) * HOUR, along: 5 })), drawn = drawWind(en, { wind48, sunrise: from, sunset: from + 12 * HOUR } as State);
    const at = [...drawn.matchAll(/<text x="([\d.]+)"/g)].map(([, x]) => Number(x));
    assert.equal(at.length, 8);
    assert.ok(Math.min(...at) >= 13 && Math.max(...at) <= 336 - 13, `${at}`); // « 18:00 » is 25 wide at most
  }
});

const now = Date.parse('2026-06-21T09:00Z');
const stop = (name: string, facts: Partial<Stop> = {}) => ({ name, inReach: true, readyAt: null, ...facts }) as Stop;
const state = {
  now, halt: { id: 'orange', s: 185_900, name: 'Arc-en-Cire', place: 'Orange' }, coffee: false, stops: [stop('Entre-deux-Nectars'), stop('Pollen-les-Melons'), stop('Rive-Bourdonnante'), stop('Château-Propolis', { inReach: false, readyAt: now + 2 * HOUR })],
  flight: { phase: 'resting', s: 185_900, t: now - 2 * HOUR, stage: 2, energy: 44 },
} as State;
test('what the inn says: where she is, her gauge as it climbs, how far it goes', () => {
  assert.deepEqual(innWords(fr, state), { where: 'À l’auberge\u00a0: ⌂Arc-en-Cire.', gauge: 'Nectar 64\u00a0¤. Plein dans 3\u00a0h\u00a036.', coffee: '', reach: 'À portée\u00a0: 3 haltes, jusqu’à ⌂Rive-Bourdonnante.' });
  assert.equal(innWords(fr, { ...state, halt: null }).where, 'Auberge de fortune, au bord de la ligne.');
});
test('the coffee promises what it really gives, and nothing to a full gauge', () => {
  const coffee = (energy: number, coffee = true) => innWords(fr, { ...state, coffee, flight: { ...state.flight, t: now, energy } }).coffee;
  assert.deepEqual([64, 90, 94.5, 95].map(energy => coffee(energy)), ['Café du matin offert\u00a0: +10\u00a0¤.', 'Café du matin offert\u00a0: +10\u00a0¤.', 'Café du matin offert\u00a0: +5\u00a0¤.', 'Café du matin offert\u00a0: +5\u00a0¤.']);
  assert.deepEqual([coffee(99.5), coffee(100), coffee(64, false)], ['', '', '']); // less than a point is no gift
});
test('the gauge never promises a point she has not, nor an hour too soon', () => {
  const gauge = (later: number) => innWords(fr, { ...state, now: now + later }).gauge;
  assert.equal(gauge(-MINUTE), 'Nectar 63\u00a0¤. Plein dans 3\u00a0h\u00a037.');
  assert.equal(gauge(1), 'Nectar 64\u00a0¤. Plein dans 3\u00a0h\u00a036.'); // a millisecond less than 3 h 36
  assert.equal(gauge(216 * MINUTE - 1), 'Nectar 99\u00a0¤. Plein dans 1\u00a0min.');
  for (const later of [216 * MINUTE, 40 * HOUR]) assert.equal(gauge(later), 'Nectar 100\u00a0¤. Le plein est fait.');
});
test('no line ends inside a duration, and the only break in « Aucune halte » is between its two sentences', () => {
  for (const texts of [fr, en]) {
    const { gauge, reach } = innWords(texts, { ...state, stops: [stop('Entre-deux-Nectars', { inReach: false, readyAt: now + 64 * MINUTE })] });
    assert.match(gauge, /\D3\u00a0h\u00a036\./);
    assert.match(reach, /^[^.]+\. [^ ]*1\u00a0h\u00a004[^ ]*\.$/);
    assert.doesNotMatch(reach, /-(?!\u2060)/); // a browser may cut a name after a hyphen
  }
});
test('one halt in reach, none, or none that is known', () => {
  const reach = (stops: Stop[], later = 0) => innWords(fr, { ...state, now: now + later, stops }).reach, far = [stop('Entre-deux-Nectars', { inReach: false, readyAt: now + 72 * MINUTE }), stop('Pollen-les-Melons', { inReach: false, readyAt: now + 5 * HOUR })];
  assert.equal(reach([stop('Entre-deux-Nectars'), far[1]]), 'À portée\u00a0: une halte, ⌂Entre-deux-Nectars.');
  assert.equal(reach(far), 'Aucune halte à portée. ⌂Entre-\u2060deux-\u2060Nectars\u00a0dans\u00a01\u00a0h\u00a012\u00a0de\u00a0repos.');
  assert.equal(reach(far, 72 * MINUTE - 1), 'Aucune halte à portée. ⌂Entre-\u2060deux-\u2060Nectars\u00a0dans\u00a01\u00a0min\u00a0de\u00a0repos.');
  assert.equal(reach(far, 72 * MINUTE), 'À portée\u00a0: une halte, ⌂Entre-deux-Nectars.'); // the answer of the server has grown older on this phone
  assert.equal(reach([]), ''); // landed without the server
});
test('her name as on her portrait, the comb that holds what its sentence says, then how far it goes, before the wind', () => {
  const { page } = fakePage(), create = page.createElement;
  page.createElement = tag => { const node = create(tag); if (tag === 'section') node.append(...['h2', 'button', 'p', 'p', 'p', 'p', 'h3', 'svg'].map(create)); return node; }; // the fake page does not read `innerHTML`
  try {
    const { panel, show } = createBulletin(fr, 'fr', () => {}), node = panel as unknown as FakeNode;
    show({ ...state, pseudo: 'Miellette', sister: 7, wind48: hours(6), sunrise: from, sunset: from + 14 * HOUR } as unknown as State, 'Mélissa');
    const meter = node.all('div').find(({ className }) => className === 'meter')!;
    assert.deepEqual([meter.attributes['aria-valuenow'], meter.all('svg')[0].innerHTML.split('class="honey"').length - 1], ['64', 7]);
    assert.deepEqual([node.all('button')[0].textContent, (node.children[(node.children as unknown[]).indexOf(meter) + 1] as FakeNode).textContent], ['Mélissa, ruchée de Miellette', innWords(fr, state).reach.replace('⌂', '')]);
  } finally { page.createElement = create; }
});
