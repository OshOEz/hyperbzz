import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { after, before } from 'node:test';
import { Sprite, type InstancedMesh, type Object3D, type Scene, type WebGPURenderer } from 'three/webgpu';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import { poseAt } from '../camera.ts';
import { U } from './materials.ts';
import type { GameScene, Moment } from './scene.ts';
import { seasonOf } from './season.ts';

// The real scene, under node: a page and a renderer that draw nothing, the model of the bee from the disk, and a line without tiles.
let scene: GameScene, drawn: Scene, renderer: WebGPURenderer, published = false; // `published`: with its tiles
before(async () => {
  const image = { addEventListener(name: string, done: () => void) { if (name === 'load') queueMicrotask(done); }, removeEventListener() {} };
  Object.assign(globalThis, {
    self: globalThis, innerWidth: 390, innerHeight: 844, matchMedia: () => ({ matches: true }),
    document: { baseURI: new URL('../../public/', import.meta.url).href, createElementNS: () => ({ ...image }) },
    fetch: async (asked: string | Request) => {
      const url = typeof asked === 'string' ? asked : asked.url;
      if (published && url.includes('/referentiel/')) {
        const file = await readFile(new URL(`../../../referentiel/${url.split('/referentiel/')[1]}`, import.meta.url), 'utf8');
        return new Response(url.endsWith('carreaux.json') ? file.replace(/": ?"[^"]*"/g, '":""') : file); // no version: the address asks Vite about it
      }
      return new Response(url.endsWith('carreaux.json') ? '{"tiles":{},"far":{}}' : await readFile(new URL(url)));
    },
    ProgressEvent: class extends Event {},
  });
  renderer = { shadowMap: {}, compileAsync: async () => {}, render(root: Object3D) { drawn = root as Scene; } } as unknown as WebGPURenderer;
  scene = await (await import('./scene.ts')).createScene(renderer, line);
});
after(() => scene.dispose());

const T = Date.UTC(2026, 6, 1, 12), S = 300_000, show = (moment: Partial<Moment>, dt = 0, view: 'vision' | 'tunnel' = 'vision') => scene.show({ s: S, t: T, weather: CALM, ...moment }, view, dt);
/** The sprites of the picture: rain, snow, pollen. */
const falling = () => { let count = 0; drawn.traverseVisible(o => { if (o instanceof Sprite && o.count > 1) count++; }); return count; };

test('what falls is that of the moment and of the view', () => {
  const wet = { ...CALM, precipitation: 4, code: 63 };
  show({ t: Date.UTC(2026, 0, 15, 12) }); assert.equal(falling(), 0); // a dry winter day, without pollen
  show({ weather: wet }); assert.equal(falling(), 1);
  show({ weather: { ...wet, snowfall: 1 } }); assert.equal(falling(), 2);
  show({ weather: wet }, 0, 'tunnel'); assert.equal(falling(), 0);
  scene.show({ t: T, weather: wet, pose: poseAt(line, line.length), hovers: false }, 'tunnel', 0); assert.equal(falling(), 1); // off the line there is no tube, whatever the view was
});
test('the leaves are those of the day and of the altitude she flies at', () => {
  for (const t of [Date.UTC(2026, 0, 15, 12), T, Date.UTC(2026, 10, 5, 12)]) {
    show({ t });
    const { leaves, green } = seasonOf(t, poseAt(line, S).z);
    assert.deepEqual(U.season.value.toArray(), [leaves, green], new Date(t).toISOString());
  }
});
test('the fog of a new hour comes with the time between two pictures, and at once after a cut', () => {
  const foggy = { ...CALM, code: 45 };
  show({}); show({ weather: foggy }, 1); const first = U.fog.value;
  for (let i = 0; i < 9; i++) show({ weather: foggy }, 1);
  const later = U.fog.value;
  show({ weather: foggy }); const whole = U.fog.value;
  assert.ok(0 < first && first < 0.2 * whole && first < later && later < 0.9 * whole, `${first} ${later} ${whole}`);
});

test('the realistic look draws the same meshes as the facets, triangle for triangle, with no more materials', async t => {
  published = true; t.after(() => { published = false; });
  const { createScene } = await import('./scene.ts');
  /** All that the picture and its shadow map may draw, over the lavender of the plateau and with its real tiles. */
  const look = async (realistic: boolean) => {
    const other = await createScene(renderer, line, realistic), moment = { s: line.length - 1100, t: T, weather: CALM }, materials = new Set<string>(), meshes: string[] = [];
    let triangles = 0;
    for (other.show(moment, 'vision', 0); other.pending; other.show(moment, 'vision', 0)) await new Promise(done => setTimeout(done, 5));
    drawn.traverseVisible(object => {
      const { geometry, material, count = 1, castShadow } = object as InstancedMesh;
      if (!geometry) return;
      const each = (geometry.index ?? geometry.attributes.position).count / 3 * count;
      triangles += each; materials.add([material].flat()[0].uuid);
      meshes.push(`${[material].flat()[0].type} ${object.parent!.children.indexOf(object)} ${each} ${castShadow}`);
    });
    other.dispose();
    return { triangles, materials: materials.size, meshes: meshes.sort() };
  };
  const facets = await look(false);
  assert.ok(facets.triangles > 200_000 && facets.meshes.length > 40, `${facets.triangles} triangles, ${facets.meshes.length} meshes`);
  assert.deepEqual(await look(true), facets);
});
test('the picture of the warm-up casts with every material that a tile casts with: no shader is left to compile in flight', async t => {
  published = true; t.after(() => { published = false; });
  const pictures: Set<string>[] = [], casting = (root: Object3D) => { const found = new Set<string>(); root.traverseVisible(object => { const { material, castShadow } = object as InstancedMesh; if (material && castShadow) found.add([material].flat()[0].uuid); }); return found; };
  const other = await (await import('./scene.ts')).createScene({ ...renderer, render(root: Object3D) { pictures.push(casting(root)); drawn = root as Scene; } } as unknown as WebGPURenderer, line), moment = { s: 185_300, t: T, weather: CALM };
  const [warm] = pictures;
  for (other.show(moment, 'vision', 0); other.pending; other.show(moment, 'vision', 0)) await new Promise(done => setTimeout(done, 5));
  const cold = [...casting(drawn)].filter(material => !warm.has(material));
  other.dispose();
  assert.ok(warm.size > 2);
  assert.deepEqual(cold, []);
});
