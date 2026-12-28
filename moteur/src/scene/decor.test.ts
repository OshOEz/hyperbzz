import assert from 'node:assert/strict';
import test from 'node:test';
import { DECORS } from '../build/decor.ts';
import { createDecor, spinOf } from './decor.ts';

test('a village that does not come: the land goes without it, one line in the console, and it is not asked for again', async t => {
  const warn = t.mock.method(console, 'warn', () => {}), read = t.mock.fn(async () => { throw new Error('no network'); }), [decor] = DECORS;
  Object.assign(globalThis, { document: { baseURI: 'file:///nowhere/' } });
  const village = createDecor(decor, { read, calm: false } as unknown as Parameters<typeof createDecor>[1]), show = (away: number) => village.show({ x: decor.x + away, y: decor.y }, true, null, 0.016);
  show(2100);
  assert.deepEqual([read.mock.callCount(), village.pending], [0, false]); // too far
  show(1900);
  assert.equal(village.pending, true);
  while (village.pending) await new Promise(done => setTimeout(done, 5));
  show(100);
  assert.deepEqual([read.mock.callCount(), warn.mock.callCount(), village.pending, village.group.visible], [1, 1, false, false]);
  village.dispose();
});
test('the sails take 12 s in a mean wind, follow it, and never stop', () => {
  assert.equal(spinOf(0.5), 1);
  assert.ok(spinOf(0) > 0 && spinOf(1) > spinOf(0.5));
});
