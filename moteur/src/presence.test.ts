import assert from 'node:assert/strict';
import test, { afterEach, beforeEach, mock } from 'node:test';
import { MINUTE } from '../../commun/sun.ts';
import { createPresence } from './presence.ts';

beforeEach(() => mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-06-21T12:00Z') }));
afterEach(() => mock.timers.reset());

/** A page that draws ten pictures a second for `ms`, or that sleeps. */
function setup() {
  const sent: number[] = [], page = { hidden: false }, presence = createPresence(ago => { sent.push(ago); }, () => page.hidden);
  const draw = (ms: number, flying = true) => { for (let i = 0; i < ms / 100; i++) { mock.timers.tick(100); presence.update(flying); } };
  return { sent, page, presence, draw, sleep: (ms: number) => mock.timers.tick(ms) };
}

test('a signal as soon as she flies, then one each minute', () => {
  const { sent, draw } = setup();
  draw(5000, false); assert.equal(sent.length, 0);
  draw(100); assert.equal(sent.length, 1);
  draw(MINUTE - 200); assert.equal(sent.length, 1);
  draw(5 * MINUTE); assert.equal(sent.length, 6);
});
test('each one says how long ago the last gesture was, and opening the page is one', () => {
  const { sent, draw, presence } = setup();
  draw(100); draw(2 * MINUTE);
  assert.deepEqual(sent, [0, MINUTE, 2 * MINUTE]);
  draw(30_000); presence.gesture(); draw(30_000);
  assert.equal(sent.at(-1), 30_000);
});
test('nothing leaves while the page is hidden or while she rests, and the return is told at once', () => {
  const { sent, page, draw, sleep } = setup();
  draw(100);
  page.hidden = true; draw(10 * MINUTE); assert.equal(sent.length, 1);
  page.hidden = false; draw(100); assert.deepEqual(sent, [0, 0]); // the return is an opening, so a gesture
  draw(MINUTE, false); assert.equal(sent.length, 2);
  draw(100); assert.equal(sent.length, 3); // she took off again
  sleep(3 * MINUTE); draw(100); assert.deepEqual(sent.slice(3), [0]); // a phone in a pocket draws nothing at all
});
