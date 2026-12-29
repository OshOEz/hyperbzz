import assert from 'node:assert/strict';
import test from 'node:test';
import { encode } from 'uqr';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { linkOf } from '../key.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { writeScan } from './scan.ts';

const SECRET = '0123456789012345', DOT = 6;
/** The points of a QR code that says `text`, or of a white picture. */
function picture(text: string | null): { width: number; height: number; data: Uint8ClampedArray } {
  const { size, data } = text === null ? { size: 30, data: [] } : encode(text, { border: 4 }), side = size * DOT, points = new Uint8ClampedArray(side * side * 4).fill(255);
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) if (data[Math.floor(y / DOT)]?.[Math.floor(x / DOT)]) points.fill(0, (y * side + x) * 4, (y * side + x) * 4 + 3);
  return { width: side, height: side, data: points };
}
function setup(camera?: () => Promise<unknown>, reader?: Parameters<typeof writeScan>[3]) {
  const { page } = fakePage(), create = page.createElement, found: string[] = [], body = page.createElement('div');
  page.createElement = (tag: string) => { let held: { data: Uint8ClampedArray }; return Object.assign(create(tag), tag === 'canvas' && { getContext: () => ({ drawImage(from: typeof held) { held = from; }, getImageData: () => held }) }, tag === 'video' && { play: async () => {} }); };
  Object.assign(globalThis, { location: { origin: 'https://jeu.example' }, createImageBitmap: async (file: unknown) => { if (file === 'text') throw new Error('not an image'); return file; } });
  Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: camera && { getUserMedia: camera } });
  const stop = writeScan(fr, body as unknown as HTMLElement, key => found.push(key), reader), [button] = body.all('button'), [input] = body.all('input') as (FakeNode & { files?: unknown[] })[], [video] = body.all('video');
  return { found, stop, button, video, said: () => body.querySelector('p')!.textContent, async bring(file: unknown) { input.files = [file]; await input.onchange!(); } };
}
test('an image that holds a passport gives its key; anything else says what it is', async () => {
  const { found, said, bring, button } = setup();
  assert.equal(button.hidden, true); // no camera here
  await bring(picture('https://ailleurs.example/')); assert.deepEqual([said(), found], [fr['scan.other'], []]);
  await bring(picture(null)); assert.equal(said(), fr['scan.none']);
  await bring('text'); assert.equal(said(), fr['scan.none']);
  await bring(picture(linkOf(SECRET))); assert.deepEqual(found, [SECRET]);
});
test('the camera stops as soon as it has read a passport', async () => {
  let stopped = 0;
  const { width, height, data } = picture(linkOf(SECRET)), { found, button, video } = setup(async () => ({ getTracks: () => [{ stop: () => stopped++ }] }));
  Object.assign(video, { videoWidth: width, videoHeight: height, data });
  button.click();
  while (!found.length) await new Promise(done => setTimeout(done, 5));
  assert.deepEqual([found, stopped, video.hidden, button.textContent], [[SECRET], 1, true, fr['scan.camera']]);
});
test('a camera that is refused says so, and one that opens once nobody wants it is closed', async () => {
  const no = setup(async () => { throw new Error('NotAllowedError'); });
  no.button.click(); await new Promise(done => setTimeout(done, 20));
  assert.deepEqual([no.said(), no.button.textContent], [fr['scan.refused'], fr['scan.camera']]);
  let stopped = 0, open!: (stream: unknown) => void;
  const late = setup(() => new Promise(done => { open = done; }));
  late.button.click(); await new Promise(done => setTimeout(done, 20)); late.stop(); open({ getTracks: () => [{ stop: () => stopped++ }] });
  await new Promise(done => setTimeout(done, 20));
  assert.deepEqual([stopped, late.video.hidden], [1, true]);
});
test('the reader does not come: it is the network, neither the image nor the camera', async () => {
  let asked = 0;
  const { said, found, bring, button } = setup(async () => { asked++; throw new Error('NotAllowedError'); }, async () => { throw new TypeError('Failed to fetch dynamically imported module'); });
  await bring(picture(linkOf(SECRET))); assert.deepEqual([said(), found], [fr['error.offline'], []]);
  button.click(); await new Promise(done => setTimeout(done, 20));
  assert.deepEqual([said(), button.textContent, asked], [fr['error.offline'], fr['scan.camera'], 0]);
});
