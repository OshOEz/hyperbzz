import assert from 'node:assert/strict';
import test from 'node:test';
import { chooseLook, fallBack, isTexture, onLook, visitLook } from './look.ts';
import { fakePage } from './ui/dom.fake.ts';

/** The page opens, with what its address asks for. */
const opened = (asked: string | null = null) => { visitLook(asked); return isTexture(); };

test('Texture is the look of a player who has chosen nothing, and a choice stays on the device', () => {
  fakePage();
  assert.equal(opened(), true);
  chooseLook(false);
  assert.equal(isTexture(), false);
  assert.equal(opened(), false);
  chooseLook(true);
  assert.equal(opened(), true);
});
test('a choice made during the beta is still understood: on stays Texture, on then off stays Poly', () => {
  const { storage } = fakePage();
  storage.setItem('hyperbzz.realistic', '1'); assert.equal(opened(), true);
  storage.setItem('hyperbzz.realistic', '0'); assert.equal(opened(), false);
});
test('the address wins for one visit, and leaves the choice kept on the device alone', () => {
  const { storage } = fakePage();
  assert.equal(opened('poly'), false);
  assert.equal(opened(), true);
  chooseLook(false);
  const { writes } = storage;
  assert.equal(opened('texture'), true);
  assert.equal(opened('autre'), false); // unknown: as if nothing was asked
  assert.equal(opened('realiste'), false); // the word of the beta, gone
  assert.equal(storage.writes, writes);
});
test('Texture that cannot open leaves Poly for this visit, and the device remembers nothing of it', () => {
  const { storage } = fakePage(), heard: boolean[] = [];
  assert.equal(opened(), true);
  const stop = onLook(() => heard.push(isTexture()));
  assert.equal(fallBack(), true);
  assert.deepEqual([isTexture(), heard, storage.writes], [false, [false], 0]);
  assert.equal(fallBack(), false); // nothing plainer is left
  stop();
  assert.equal(opened(), true);
});
test('a touch on the switch wins over the address, and is the new choice', () => {
  fakePage();
  opened('texture');
  chooseLook(false);
  assert.equal(isTexture(), false);
  assert.equal(opened(), false);
});
test('a refused storage keeps the choice as long as the page', () => {
  Object.defineProperty(globalThis, 'localStorage', { get() { throw new Error('refused'); }, configurable: true });
  assert.equal(opened(), true);
  chooseLook(false);
  assert.equal(isTexture(), false);
});
test('who draws hears of each change, and of nothing else', () => {
  fakePage(); opened();
  const heard: boolean[] = [], stop = onLook(() => heard.push(isTexture()));
  chooseLook(false); chooseLook(false); chooseLook(true);
  stop();
  chooseLook(false);
  assert.deepEqual(heard, [false, true]);
});
