import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { after, before } from 'node:test';
import { Sprite, type Object3D, type Scene, type WebGPURenderer } from 'three/webgpu';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import { poseAt } from '../camera.ts';
import { U } from './materials.ts';
import type { GameScene, Moment } from './scene.ts';
import { seasonOf } from './season.ts';

// The real scene, under node: a page and a renderer that draw nothing, the model of the bee from the disk, and a line without tiles.
let scene: GameScene, drawn: Scene;
before(async () => {
  const image = { addEventListener(name: string, done: () => void) { if (name === 'load') queueMicrotask(done); }, removeEventListener() {} };
  Object.assign(globalThis, {
    self: globalThis, innerWidth: 390, innerHeight: 844, matchMedia: () => ({ matches: true }),
    document: { baseURI: new URL('../../public/', import.meta.url).href, createElementNS: () => ({ ...image }) },
    fetch: async (asked: string | Request) => {
      const url = typeof asked === 'string' ? asked : asked.url;
      return new Response(url.endsWith('carreaux.json') ? '{"tiles":{},"far":{}}' : await readFile(new URL(url)));
    },
    ProgressEvent: class extends Event {},
  });
  const renderer = { shadowMap: {}, compileAsync: async () => {}, render(root: Object3D) { drawn = root as Scene; } } as unknown as WebGPURenderer;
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
