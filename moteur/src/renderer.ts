import { Vector2, WebGPURenderer } from 'three/webgpu';
import { BUDGET } from './budget.ts';

export async function createRenderer(canvas: HTMLCanvasElement): Promise<{ renderer: WebGPURenderer; backend: 'webgpu' | 'webgl2' }> {
  // `?moteur=webgl` forces the fallback, to test it on a device that has WebGPU.
  const forceWebGL = new URLSearchParams(location.search).get('moteur') === 'webgl';
  const renderer = new WebGPURenderer({ canvas, antialias: true, powerPreference: 'high-performance', forceWebGL });
  await renderer.init();
  return { renderer, backend: 'isWebGPUBackend' in renderer.backend ? 'webgpu' : 'webgl2' };
}

export function fitToWindow(renderer: WebGPURenderer): void {
  if (!innerWidth || !innerHeight) return;
  const ratio = Math.min(devicePixelRatio, Math.sqrt(BUDGET.pixels / (innerWidth * innerHeight))), { x, y } = renderer.getSize(new Vector2());
  if (x === innerWidth && y === innerHeight && renderer.getPixelRatio() === ratio) return; // a phone that turns says so several times, and each setting empties the canvas
  renderer.setDrawingBufferSize(innerWidth, innerHeight, ratio);
}
