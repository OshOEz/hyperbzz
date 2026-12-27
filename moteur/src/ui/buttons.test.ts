import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createButtons } from './buttons.ts';
import { fakePage } from './dom.fake.ts';
import { createFreePanel } from './free.ts';
import { visitLook } from '../look.ts';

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
test('the look has its switch over the landscape and in the free flight, and both say the same', () => {
  const { page } = fakePage(); visitLook(null);
  const { toggle } = createButtons(fr, () => {}); createFreePanel(fr, () => {});
  const [flight, free] = page.body.all('button').filter(b => b.textContent === 'Réaliste (bêta)'), said = () => [flight, free].map(b => b.attributes['aria-checked']);
  assert.equal(flight.hidden, true); // the tunnel view shows no landscape
  toggle(); assert.equal(flight.hidden, false);
  assert.deepEqual([flight.attributes.role, free.attributes.role, ...said()], ['switch', 'switch', 'false', 'false']);
  free.click(); assert.deepEqual(said(), ['true', 'true']);
  flight.click(); assert.deepEqual(said(), ['false', 'false']);
});
