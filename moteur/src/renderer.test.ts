import assert from 'node:assert/strict';
import test from 'node:test';
import type { WebGPURenderer } from 'three/webgpu';
import { BUDGET } from './budget.ts';
import { fitToWindow } from './renderer.ts';

test('a turned phone empties the canvas once, and a resize that changes nothing leaves it alone', () => {
  const emptied: number[][] = [];
  let size = [0, 0, 1];
  const set = (next: number[]) => { size = next; emptied.push(next); };
  const renderer = {
    getSize: (target: { set(x: number, y: number): unknown }) => target.set(size[0], size[1]), getPixelRatio: () => size[2],
    setPixelRatio: (ratio: number) => set([size[0], size[1], ratio]), setSize: (w: number, h: number) => set([w, h, size[2]]),
    setDrawingBufferSize: (w: number, h: number, ratio: number) => set([w, h, ratio]),
  } as unknown as WebGPURenderer;
  const turn = (w: number, h: number) => { Object.assign(globalThis, { innerWidth: w, innerHeight: h, devicePixelRatio: 3 }); fitToWindow(renderer); };
  turn(390, 651); turn(844, 340); turn(844, 340);
  assert.deepEqual(emptied.map(([w, h]) => [w, h]), [[390, 651], [844, 340]]);
  for (const [w, h, ratio] of emptied) assert.ok(w * h * ratio ** 2 <= BUDGET.pixels * 1.001);
});
