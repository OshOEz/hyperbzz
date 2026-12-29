import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from './dom.fake.ts';
import { writePassport } from './passport.ts';

const SECRET = '0123456789012345';
/** `can`: this phone shares files. `drawn`: false, its canvas gives nothing. */
async function setup(can: boolean, drawn = true) {
  const { page } = fakePage(), written: string[] = [], shared: File[][] = [], body = page.createElement('div'), create = page.createElement;
  const pen = new Proxy({}, { get: (_, name) => (name === 'measureText' ? () => ({ width: 100 }) : name === 'fillText' ? (text: string) => { written.push(text); } : () => {}), set: () => true });
  Object.assign(page, { fonts: { load: async () => { throw new Error('no network'); } }, documentElement: null, createElement: (tag: string) => Object.assign(create(tag), tag === 'canvas' && { getContext: () => pen, toBlob: (done: (blob: Blob | null) => void) => done(drawn ? new Blob(['x']) : null) }) });
  Object.assign(globalThis, { getComputedStyle: () => ({ getPropertyValue: () => '#000' }), location: { origin: 'https://jeu.example' } });
  Object.assign(navigator, { canShare: can ? () => true : undefined, share: async ({ files }: { files: File[] }) => { shared.push(files); throw new Error('closed'); } });
  writePassport(fr, body as unknown as HTMLElement, { pseudo: 'Miellette', level: 2, secret: SECRET });
  const first = body.textContent;
  while (body.querySelector('p')!.textContent === fr['passport.wait']) await new Promise(setImmediate);
  page.createElement = create;
  return { body, written, shared, first, button: (text: string) => body.all('button').find(node => node.textContent === text) };
}
test('the image carries the pseudo, the level in words, the number and what it risks; the number does not wait for it', async () => {
  const { body, written, first, button } = await setup(false), [image] = body.all('img') as (FakeNode & { alt?: string })[];
  assert.ok(first.includes('0123 4567 8901 2345'));
  for (const words of ['Miellette', 'Niveau 2 · Voyageuse', '0123  4567  8901  2345', fr['passport.keep'], fr['passport.risk']]) assert.ok(written.includes(words), words);
  assert.ok(image.alt!.includes('Niveau 2 · Voyageuse') && image.alt!.includes(fr['passport.risk']));
  assert.ok(!image.hidden && button(fr['passport.save']));
  assert.equal(button(fr['passport.share']), undefined); // this phone cannot
});
test('« Partager » asks for a yes, and only that yes shares', async () => {
  const { body, shared, button } = await setup(true);
  button(fr['passport.share'])!.click();
  assert.ok(body.textContent.includes(fr['passport.sure']));
  button(fr['passport.no'])!.click(); assert.ok(button(fr['passport.save']) && !body.textContent.includes(fr['passport.sure']));
  assert.equal(shared.length, 0);
  button(fr['passport.share'])!.click(); button(fr['passport.yes'])!.click();
  assert.deepEqual(shared.map(files => files.map(({ name, type }) => [name, type])), [[[fr['passport.file'], 'image/png']]]);
});
test('without an image, the number is still there, and the page says so', async () => {
  const { body, button } = await setup(true, false);
  assert.ok(body.textContent.includes(fr['passport.failed']) && body.textContent.includes('0123 4567 8901 2345'));
  assert.equal(button(fr['passport.save']), undefined);
});
