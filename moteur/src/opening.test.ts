import assert from 'node:assert/strict';
import test from 'node:test';
import { chooseLook, isTexture, visitLook } from './look.ts';
import { PATIENCE, PICTURES, keepOpen, watchOpening } from './opening.ts';
import { fakePage } from './ui/dom.fake.ts';

/** A page whose sceneries open as `scenery` does, and what it told of them. */
async function played(scenery: (opened: () => void) => Promise<boolean>) {
  const looks: string[] = [], told: string[] = [], errors: unknown[] = [], { error } = console;
  console.error = (...what) => { errors.push(what[0]); };
  try { await keepOpen(opened => { looks.push(isTexture() ? 'Texture' : 'Poly'); return scenery(opened); }, async () => {}, { fell: () => told.push('fell'), failed: () => told.push('failed') }); } finally { console.error = error; }
  return { looks, told, errors: errors.length };
}
test('a scenery that breaks in Texture opens once more in Poly, says so once, and the next visit tries Texture again', async () => {
  const { storage } = fakePage(); visitLook(null);
  assert.deepEqual(await played(async opened => { if (isTexture()) throw new Error('no such shader'); opened(); return false; }), { looks: ['Texture', 'Poly'], told: ['fell'], errors: 1 });
  assert.equal(storage.writes, 0);
  visitLook(null); assert.equal(isTexture(), true);
});
test('a scenery that breaks in both looks says so, and does not try for ever', async () => {
  fakePage(); visitLook(null);
  assert.deepEqual(await played(async () => { throw new Error('no network'); }), { looks: ['Texture', 'Poly'], told: ['failed'], errors: 2 });
  visitLook('poly');
  assert.deepEqual(await played(async () => { throw new Error('no network'); }), { looks: ['Poly'], told: ['failed'], errors: 1 });
});
test('a scenery that closes opens again in the same look, and a browser without an engine stops there', async () => {
  fakePage(); visitLook(null);
  let left = 2;
  assert.deepEqual(await played(async () => left-- > 0), { looks: ['Texture', 'Texture', 'Texture'], told: [], errors: 0 });
});

test('Poly is announced once it is there, once, and not when the player has gone back to Texture meanwhile', async () => {
  fakePage(); visitLook(null);
  let left = 3;
  assert.deepEqual(await played(async opened => { if (isTexture()) throw new Error('no such shader'); opened(); return left-- > 0; }), { looks: ['Texture', 'Poly', 'Poly', 'Poly', 'Poly'], told: ['fell'], errors: 1 });
  visitLook(null); let broken = false;
  assert.deepEqual(await played(async opened => { if (!broken) { broken = true; throw new Error('no such shader'); } if (!isTexture()) { chooseLook(true); return true; } opened(); return false; }), { looks: ['Texture', 'Poly', 'Texture'], told: [], errors: 1 });
});

/** What became of an opening: a scenery that never comes, unless it breaks. */
const ended = async (failed: Promise<never>) => Promise.race([failed.catch((error: Error) => error.message), new Promise(done => setImmediate(() => done('open')))]);
test('what breaks before the first pictures breaks the opening, what breaks after them does not', async () => {
  let opened = 0;
  const early = watchOpening(true), late = watchOpening(true, () => { opened++; });
  early.fail(new Error('pipeline')); assert.equal(await ended(early.failed), 'pipeline');
  for (let i = 0; i < PICTURES; i++) { assert.equal(late.on, true); assert.equal(opened, 0); late.drawn(); }
  late.drawn(); assert.deepEqual([late.on, opened], [false, 1]);
  late.fail(new Error('pipeline')); assert.equal(await ended(late.failed), 'open');
});
test('pictures that never come break the opening, but not while the page is hidden, nor for a look that has nothing to fall back to', async t => {
  t.mock.timers.enable({ apis: ['setInterval'] });
  const { page } = fakePage(), textured = watchOpening(true), poly = watchOpening(false), closed = watchOpening(true);
  closed.stop();
  page.hidden = true; t.mock.timers.tick(PATIENCE * 2); assert.equal(await ended(textured.failed), 'open');
  page.hidden = false; t.mock.timers.tick(PATIENCE - 1000); assert.equal(await ended(textured.failed), 'open');
  t.mock.timers.tick(1000); assert.match(String(await ended(textured.failed)), /first pictures/);
  assert.deepEqual([await ended(poly.failed), await ended(closed.failed)], ['open', 'open']);
});
