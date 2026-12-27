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
test('the plateau has its button in the tunnel view, once the game says that it is open', () => {
  const { page } = fakePage(), called: string[] = [], { toggle, plateau } = createButtons(fr, () => {}, () => {}, () => {}, () => { called.push('plateau'); });
  const button = page.body.all('button').find(b => b.id === 'plateau')!;
  assert.equal(button.hidden, true);
  plateau(true); assert.equal(button.hidden, false);
  button.click();
  assert.deepEqual(called, ['plateau']);
  toggle(); assert.equal(button.hidden, true); // the landscape
  toggle(); assert.equal(button.hidden, false);
  plateau(false); assert.equal(button.hidden, true);
});
