import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { before } from 'node:test';
import { InstancedMesh } from 'three/webgpu';
import type { RawTile } from '../../../commun/tile.ts';
import { DECORS } from '../build/decor.ts';
import { RETRY, TRIES } from '../stream.ts';
import type { Dressed, openTile } from '../worker.ts';
import { createDecor, spinOf } from './decor.ts';
import { U, createBuilt } from './materials.ts';

type Steps = Parameters<typeof createDecor>[1];
const [decor] = DECORS, tick = () => new Promise(done => setImmediate(done)), tileAt = (key: string) => new URL(`../../../referentiel/carreaux/${key}.json`, import.meta.url);
// A page that draws nothing, and the models from the disk.
before(() => {
  const image = { addEventListener(name: string, done: () => void) { if (name === 'load') queueMicrotask(done); }, removeEventListener() {} };
  Object.assign(globalThis, { self: globalThis, document: { baseURI: new URL('../../public/', import.meta.url).href, createElementNS: () => ({ ...image }) }, fetch: async (asked: string | Request) => new Response(await readFile(new URL(typeof asked === 'string' ? asked : asked.url))), ProgressEvent: class extends Event {} });
});

test('a village that does not come is asked for again as a tile is: three times, 5 s apart, then the land goes without it', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const warn = t.mock.method(console, 'warn', () => {}), read = t.mock.fn(async () => { throw new Error('no network'); });
  const village = createDecor(decor, { read, calm: false } as unknown as Steps), show = (away: number) => village.show({ x: decor.x + away, y: decor.y }, true, null, 0.016);
  show(2100);
  assert.deepEqual([read.mock.callCount(), village.pending], [0, false]); // too far
  for (let n = 1; n <= TRIES + 1; n++) {
    show(1900);
    for (let i = 0; i < 10; i++) await tick();
    show(100);
    assert.deepEqual([read.mock.callCount(), warn.mock.callCount(), village.pending, village.group.visible], [Math.min(n, TRIES), n < TRIES ? 0 : 1, n < TRIES, false]); // on its way between two tries too
    t.mock.timers.tick(RETRY);
  }
  village.dispose();
});
test('a village that comes shows from 900 m, what is flat and what is low from closer, its lights at night only, and its sails stand still for who wants calm', async () => {
  const dress = async (pieces: Extract<Parameters<typeof openTile>[0], { level: 'dress' }>['pieces']): Promise<Dressed> => {
    const answer = await (await import('../worker.ts')).openTile({ key: '939_6308', level: 'dress', url: tileAt('939_6308').href, decor, pieces });
    assert.ok('dressed' in answer, JSON.stringify(answer)); return answer.dressed;
  };
  const read = async (key: string): Promise<RawTile> => JSON.parse(await readFile(tileAt(key), 'utf8'));
  for (const calm of [true, false]) {
    const village = createDecor(decor, { read, dress, prepare: async () => {}, settle() {}, built: createBuilt(), calm }), show = (away: number) => village.show({ x: decor.x + away, y: decor.y }, true, null, 1);
    const seen = () => village.group.children.filter(({ name, visible }) => name && visible).map(({ name }) => name).sort().join(' '), turned = () => village.group.children.filter(mesh => mesh instanceof InstancedMesh).map(mesh => [...mesh.instanceMatrix.array]);
    show(950);
    while (village.pending) await tick();
    show(950); assert.equal(village.group.visible, false);
    U.night.value = 0;
    show(850); assert.deepEqual([village.group.visible, seen()], [true, 'solid']);
    const before = turned();
    show(400); assert.equal(seen(), 'earth solid');
    show(150); assert.equal(seen(), 'earth low solid');
    U.night.value = 1;
    show(50); assert.equal(seen(), 'earth glow low solid');
    U.night.value = 0;
    assert.equal(JSON.stringify(turned()) === JSON.stringify(before), calm);
    village.dispose();
    assert.equal(village.group.children.length, 0);
  }
});
test('the sails take 12 s in a mean wind, follow it, and never stop', () => {
  assert.equal(spinOf(0.5), 1);
  assert.ok(spinOf(0) > 0 && spinOf(1) > spinOf(0.5));
});
