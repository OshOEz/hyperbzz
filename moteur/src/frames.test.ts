import assert from 'node:assert/strict';
import test from 'node:test';
import { createFrameWatch, type Seen } from './frames.ts';
import { chooseLook, keepTexture, visitLook } from './look.ts';
import { fakePage } from './ui/dom.fake.ts';

const FLYING: Seen = { landscape: true, loading: false, hidden: false };
/** A visit, and what its frames bring: how many proposals in `seconds` of the intervals given, in milliseconds, again and again. */
function visit(asked: string | null = null) {
  fakePage(); visitLook(asked);
  const watch = createFrameWatch();
  return (seconds: number, frames: number[], seen: Partial<Seen> = {}) => {
    let count = 0;
    for (let i = 0, t = 0; t < seconds * 1000; t += frames[i++ % frames.length]) if (watch(frames[i % frames.length] / 1000, { ...FLYING, ...seen })) count++;
    return count;
  };
}
test('a smooth flight is left alone, and so is one that stumbles now and then', () => {
  const fly = visit();
  assert.equal(fly(60, [16.7]), 0);
  assert.equal(fly(60, [33.3]), 0); // 30 a second, steady
  assert.equal(fly(60, [16.7, 16.7, 16.7, 16.7, 16.7, 16.7, 16.7, 16.7, 16.7, 60]), 0); // one frame in ten
});
test('too low: under 24 frames a second for two windows, one proposal and no more', () => {
  const fly = visit();
  assert.equal(fly(9, [45]), 0); // one window is an accident
  assert.equal(fly(3, [45]), 1);
  assert.equal(fly(60, [45]), 0);
});
test('unstable: more than one frame in five over 50 ms, however quick the others are', () => {
  assert.equal(visit()(12, [16.7, 16.7, 16.7, 70]), 1);
});
test('a bad window between two good ones is forgotten', () => {
  const fly = visit();
  for (let i = 0; i < 4; i++) { assert.equal(fly(5, [100]), 0); assert.equal(fly(10, [16.7]), 0); }
});
test('a tab that slept, a hidden page, tiles on their way and the card are not a slow flight', () => {
  const fly = visit();
  assert.equal(fly(60, [1500]), 0);
  assert.equal(fly(60, [100], { hidden: true }), 0);
  assert.equal(fly(60, [100], { loading: true }), 0);
  assert.equal(fly(60, [100], { landscape: false }), 0);
  assert.equal(fly(12, [100]), 1); // the same, in flight
});
test('a flight that goes away starts the count again', () => {
  const fly = visit();
  assert.equal(fly(8, [100]) + fly(1, [100], { landscape: false }) + fly(8, [100]), 0);
});
test('nothing is proposed in Poly, to who has kept Texture, nor when the address decides', () => {
  const poly = visit(); chooseLook(false); assert.equal(poly(60, [100]), 0);
  const kept = visit(); keepTexture(); assert.equal(kept(60, [100]), 0);
  visitLook(null); assert.equal(createFrameWatch()(0, FLYING), false);
  assert.equal(visit('texture')(60, [100]), 0);
});
test('who has kept Texture is asked nothing at the next visit either', () => {
  const { storage } = fakePage(); visitLook(null); keepTexture();
  assert.equal(storage.getItem('hyperbzz.keepTexture'), '1');
  const watch = createFrameWatch(); visitLook(null);
  for (let i = 0; i < 1000; i++) assert.equal(watch(0.1, FLYING), false);
});
