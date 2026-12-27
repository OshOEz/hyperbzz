import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createButtons } from './buttons.ts';
import { fakePage } from './dom.fake.ts';

test('the logbook and the trunk have their button in the tunnel view, and none where there is no server', () => {
  const { page } = fakePage(), called: string[] = [], { toggle } = createButtons(fr, () => {}, () => { called.push('logbook'); }, () => { called.push('trunk'); });
  const both = ['Carnet', 'Malle'].map(name => page.body.all('button').find(b => b.textContent === name)!), hidden = () => both.map(b => b.hidden);
  both.forEach(b => b.click());
  assert.deepEqual([called, hidden()], [['logbook', 'trunk'], [false, false]]);
  toggle(); assert.deepEqual(hidden(), [true, true]); // the landscape
  toggle(); assert.deepEqual(hidden(), [false, false]);
  const { page: demo } = fakePage();
  createButtons(fr, () => {});
  assert.doesNotMatch(demo.body.textContent, /Carnet|Malle/);
});
