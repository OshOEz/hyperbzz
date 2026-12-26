import { WebGPURenderer } from 'three/webgpu';

const PIXEL_BUDGET = matchMedia('(pointer: coarse)').matches ? 1.5e6 : 2.6e6;

export async function createRenderer(canvas: HTMLCanvasElement): Promise<{ renderer: WebGPURenderer; backend: 'webgpu' | 'webgl2' }> {
  // `?moteur=webgl` forces the fallback, to test it on a device that has WebGPU.
  const forceWebGL = new URLSearchParams(location.search).get('moteur') === 'webgl';
  const renderer = new WebGPURenderer({ canvas, antialias: true, powerPreference: 'high-performance', forceWebGL });
  await renderer.init();
  fitToWindow(renderer);
  return { renderer, backend: 'isWebGPUBackend' in renderer.backend ? 'webgpu' : 'webgl2' };
}

export function fitToWindow(renderer: WebGPURenderer): void {
  if (!innerWidth || !innerHeight) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, Math.sqrt(PIXEL_BUDGET / (innerWidth * innerHeight))));
  renderer.setSize(innerWidth, innerHeight, false);
}
