import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createButtons } from './buttons.ts';
import { fakePage } from './dom.fake.ts';

test('the logbook has its button in the tunnel view, the trunk in both, and neither where there is no server', () => {
  const { page } = fakePage(), called: string[] = [], { toggle } = createButtons(fr, () => {}, () => { called.push('logbook'); }, () => { called.push('trunk'); });
  const both = ['Carnet', 'Malle'].map(name => page.body.all('button').find(b => b.textContent === name)!), hidden = () => both.map(b => b.hidden);
  both.forEach(b => b.click());
  assert.deepEqual([called, hidden()], [['logbook', 'trunk'], [false, false]]);
  toggle(); assert.deepEqual(hidden(), [true, false]); // the landscape
  toggle(); assert.deepEqual(hidden(), [false, false]);
  const { page: demo } = fakePage();
  createButtons(fr, () => {});
  assert.doesNotMatch(demo.body.textContent, /Carnet|Malle/);
});
test('the credits open from the card, in the game and in the demonstration, and are not over the landscape', () => {
  const { page } = fakePage(); let opened = 0;
  const { toggle } = createButtons(fr, () => { opened++; }), button = page.body.all('button').find(b => b.id === 'credits')!;
  button.click(); assert.deepEqual([opened, button.hidden], [1, false]);
  toggle(); assert.equal(button.hidden, true);
  toggle(); assert.equal(button.hidden, false);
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
