import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createButtons } from './buttons.ts';
import { fakePage } from './dom.fake.ts';

test('the logbook has its button in the tunnel view, and none where there is no server', () => {
  const { page } = fakePage(), called: string[] = [], { toggle } = createButtons(fr, () => {}, () => { called.push('logbook'); });
  const book = page.body.all('button').find(b => b.textContent === 'Carnet')!;
  book.click();
  assert.deepEqual([called, book.hidden], [['logbook'], false]);
  toggle(); assert.equal(book.hidden, true); // the landscape
  toggle(); assert.equal(book.hidden, false);
  const { page: demo } = fakePage();
  createButtons(fr, () => {});
  assert.ok(!demo.body.textContent.includes('Carnet'));
});
