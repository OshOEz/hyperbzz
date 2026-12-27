import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { keepAwake } from './awake.ts';

class Lock extends EventTarget {
  released = false;
  async release() { this.released = true; this.dispatchEvent(new Event('release')); }
}
const page = Object.assign(new EventTarget(), { hidden: false }), settle = () => new Promise(done => setImmediate(done));
let locks: Lock[], answer: () => Promise<Lock>, told: boolean[], stop: () => void;
Object.defineProperty(globalThis, 'document', { value: page });
Object.defineProperty(navigator, 'wakeLock', { value: { request: () => answer() } });
beforeEach(() => {
  stop?.();
  locks = []; told = []; page.hidden = false;
  answer = async () => { const lock = new Lock(); locks.push(lock); return lock; };
});
const start = () => { stop = keepAwake(held => told.push(held)); };

test('touches while the first request is pending take one lock', async () => {
  start(); page.dispatchEvent(new Event('click')); page.dispatchEvent(new Event('click'));
  await settle();
  page.dispatchEvent(new Event('click'));
  await settle();
  assert.deepEqual([locks.length, told], [1, [true]]);
});
test('a lock lost with the page hidden is said, and asked for again when the page is back', async () => {
  start(); await settle();
  page.hidden = true; await locks[0].release(); page.dispatchEvent(new Event('visibilitychange')); await settle();
  assert.deepEqual([locks.length, told], [1, [true, false]]);
  page.hidden = false; page.dispatchEvent(new Event('visibilitychange')); await settle();
  assert.deepEqual([locks.length, told], [2, [true, false, true]]);
});
test('a refusal is said, and a touch asks again', async () => {
  const grant = answer;
  answer = async () => { throw new DOMException('refused', 'NotAllowedError'); };
  start(); await settle();
  answer = grant; page.dispatchEvent(new Event('click')); await settle();
  assert.deepEqual(told, [false, true]);
});
test('once stopped, no lock is held nor asked for, even one that was still pending', async () => {
  start(); stop(); await settle();
  page.dispatchEvent(new Event('click')); await settle();
  assert.deepEqual([locks.map(lock => lock.released), told], [[true], []]);
});
