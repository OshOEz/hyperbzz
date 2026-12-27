import assert from 'node:assert/strict';
import test from 'node:test';
import { chooseLook, isRealistic, onLook, visitLook } from './look.ts';
import { fakePage } from './ui/dom.fake.ts';

/** The page opens, with what its address asks for. */
const opened = (asked: string | null = null) => { visitLook(asked); return isRealistic(); };

test('the facets are the look of a player who has chosen nothing, and a choice stays on the device', () => {
  fakePage();
  assert.equal(opened(), false);
  chooseLook(true);
  assert.equal(isRealistic(), true);
  assert.equal(opened(), true);
  chooseLook(false);
  assert.equal(opened(), false);
});
test('the address wins for one visit, and leaves the choice kept on the device alone', () => {
  const { storage } = fakePage();
  assert.equal(opened('realiste'), true);
  assert.equal(opened(), false);
  chooseLook(true);
  const { writes } = storage;
  assert.equal(opened('facettes'), false);
  assert.equal(opened('autre'), true); // unknown: as if nothing was asked
  assert.equal(storage.writes, writes);
});
test('a touch on the switch wins over the address, and is the new choice', () => {
  fakePage();
  opened('realiste');
  chooseLook(false);
  assert.equal(isRealistic(), false);
  assert.equal(opened(), false);
});
test('a refused storage keeps the choice as long as the page', () => {
  Object.defineProperty(globalThis, 'localStorage', { get() { throw new Error('refused'); }, configurable: true });
  assert.equal(opened(), false);
  chooseLook(true);
  assert.equal(isRealistic(), true);
});
test('who draws hears of each change, and of nothing else', () => {
  fakePage(); opened();
  const heard: boolean[] = [], stop = onLook(() => heard.push(isRealistic()));
  chooseLook(true); chooseLook(true); chooseLook(false);
  stop();
  chooseLook(true);
  assert.deepEqual(heard, [true, false]);
});
