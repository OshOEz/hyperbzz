import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { before } from 'node:test';
import { InstancedMesh, Matrix4, MeshBasicNodeMaterial, type Material } from 'three/webgpu';
import { tileOf, type Decor } from '../../../commun/decor.ts';
import { DECORS, REACH, awayFrom } from '../build/decor.ts';
import { RETRY, TRIES } from '../stream.ts';
import type { Dressed } from '../worker.ts';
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
  const warn = t.mock.method(console, 'warn', () => {}), dress = t.mock.fn(async () => { throw new Error('no network'); });
  const village = createDecor(decor, { dress, built: createBuilt(), calm: false } as unknown as Steps), show = (away: number) => village.show({ x: decor.x + away, y: decor.y }, true, null, 0.016);
  show(2100);
  assert.deepEqual([dress.mock.callCount(), village.pending], [0, false]); // too far
  for (let n = 1; n <= TRIES + 1; n++) {
    show(1900);
    while (dress.mock.callCount() < Math.min(n, TRIES)) await tick(); // its models come first
    for (let i = 0; i < 10; i++) await tick();
    show(100);
    assert.deepEqual([dress.mock.callCount(), warn.mock.callCount(), village.pending, village.group.visible], [Math.min(n, TRIES), n < TRIES ? 0 : 1, n < TRIES, false]); // on its way between two tries too
    t.mock.timers.tick(RETRY);
  }
  village.dispose();
});
const dressOf = (decor: Decor): Steps['dress'] => async (boxes): Promise<Dressed> => {
  const answer = await (await import('../worker.ts')).openTile({ key: tileOf(decor), level: 'dress', url: tileAt(tileOf(decor)).href, decor, boxes });
  assert.ok('dressed' in answer, JSON.stringify(answer)); return answer.dressed;
};
test('a village that comes shows from 900 m, what is flat and what is low from closer, its lights at night only, and its sails stand still for who wants calm', async () => {
  for (const calm of [true, false]) {
    const village = createDecor(decor, { dress: dressOf(decor), prepare: async () => {}, settle() {}, built: createBuilt(), land: new MeshBasicNodeMaterial(), calm }), show = (away: number) => village.show({ x: decor.x + away, y: decor.y }, true, null, 1);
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
    show(50); assert.equal(seen(), 'earth fine glow low solid');
    U.night.value = 0;
    assert.equal(JSON.stringify(turned()) === JSON.stringify(before), calm);
    village.dispose();
    assert.equal(village.group.children.length, 0);
  }
});
test('a village is freed once she is 3 km away, asked for once more when she comes back, and its pieces are as large as they are said to be', async t => {
  const larger = { ...decor, pieces: decor.pieces.map(piece => ({ ...piece, scale: 1.3 })) }, asked = t.mock.fn(dressOf(larger));
  const village = createDecor(larger, { dress: asked, prepare: async () => {}, settle() {}, built: createBuilt(), land: new MeshBasicNodeMaterial(), calm: false }), show = (away: number) => village.show({ x: decor.x + away, y: decor.y }, true, null, 1);
  const come = async () => { show(1900); while (village.pending) await tick(); show(500); }, meshes = () => [...village.group.children] as InstancedMesh[];
  await come();
  const first = meshes(), pieces = first.filter(mesh => mesh instanceof InstancedMesh), freed = new Set<object>(), held = [...first.map(({ geometry }) => geometry), ...pieces, ...pieces.flatMap(({ material }) => { const { map, normalMap } = material as Material & Record<'map' | 'normalMap', InstancedMesh>; return [material as Material, map, normalMap]; })];
  for (const mesh of pieces) for (let i = 0, at = new Matrix4(); i < mesh.count; i++) { mesh.getMatrixAt(i, at); assert.ok(Math.abs(at.getMaxScaleOnAxis() - 1.3) < 1e-6); }
  for (const thing of held) (thing as InstancedMesh).addEventListener('dispose', () => freed.add(thing));
  show(2900); assert.deepEqual([freed.size, village.group.visible], [0, false]);
  show(3100); assert.deepEqual([freed.size, village.group.children.length], [new Set(held).size, 0]);
  show(2100); assert.deepEqual([asked.mock.callCount(), village.pending], [1, false]);
  await come();
  assert.deepEqual([asked.mock.callCount(), village.group.visible, meshes().length], [2, true, first.length]);
  village.dispose();
});
test('of two villages near each other the nearest alone is held: the other one is not asked for, and is freed once it is out of sight', async t => {
  const asked = t.mock.fn(dressOf(decor)), village = createDecor(decor, { dress: asked, prepare: async () => {}, settle() {}, built: createBuilt(), land: new MeshBasicNodeMaterial(), calm: false }), show = (away: number, nearest: boolean) => village.show({ x: decor.x + away, y: decor.y }, true, null, 1, nearest);
  show(1900, false); assert.deepEqual([asked.mock.callCount(), village.pending], [0, false]);
  show(1900, true); while (village.pending) await tick();
  show(850, false); assert.equal(village.group.visible, true);
  show(1100, true); assert.notEqual(village.group.children.length, 0);
  show(1100, false); assert.equal(village.group.children.length, 0);
  village.dispose();
});
test('two villages are never in one picture: they would have to share their light', () => {
  DECORS.forEach((one, i) => { for (const other of DECORS.slice(i + 1)) assert.ok(awayFrom(one, other) + awayFrom(other, one) - Math.hypot(one.x - other.x, one.y - other.y) >= 2 * REACH.draw, `${one.halt ?? one.style} and ${other.halt ?? other.style}`); });
});
test('the sails take 12 s in a mean wind, follow it, and never stop', () => {
  assert.equal(spinOf(0.5), 1);
  assert.ok(spinOf(0) > 0 && spinOf(1) > spinOf(0.5));
});
