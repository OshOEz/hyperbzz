// Pictures of finished buildings, to judge their four sides and read where the lamps go: node facades.mjs <out.png> <model.glb>...
// First column: the front, seen flat, with the depth z in metres every half metre or metre. Then front, right, back and left in perspective.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright-core';

const [out, ...models] = process.argv.slice(2), W = 640, H = 420;
if (!models.length) throw new Error('usage : node facades.mjs <sortie.png> <modele.glb>...');

const page = `<!doctype html><meta charset="utf-8"><style>body{margin:0}canvas{display:block}div{position:absolute;font:10px monospace;color:#fff;background:#0009}</style>
<script type="importmap">{"imports":{"three":"/three/build/three.module.js"}}</script><script type="module">
import * as T from 'three'; import { GLTFLoader } from '/three/examples/jsm/loaders/GLTFLoader.js';
const W = ${W}, H = ${H}, rows = ${models.length}, renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W * 5, H * rows); renderer.shadowMap.enabled = true; renderer.toneMapping = T.NeutralToneMapping; renderer.setScissorTest(true); document.body.append(renderer.domElement);
for (let row = 0; row < rows; row++) {
  const scene = new T.Scene(), model = (await new GLTFLoader().loadAsync('/modele/' + row)).scene; scene.background = new T.Color('#b9cde0');
  model.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(model); model.updateMatrixWorld(true);
  const box = new T.Box3().setFromObject(model), size = box.getSize(new T.Vector3()), reach = Math.max(size.x, size.y * 1.5, size.z), middle = box.min.y + size.y / 2;
  const ground = new T.Mesh(new T.CircleGeometry(reach * 4, 48), new T.MeshStandardMaterial({ color: '#a5916d' })); ground.rotation.x = -Math.PI / 2; ground.position.y = box.min.y; ground.receiveShadow = true;
  const sun = new T.DirectionalLight('#fff0d8', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.05;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, far: reach * 6 }); scene.add(ground, sun, new T.HemisphereLight('#cfe0ff', '#8a7a5a', 1.8));
  const draw = (column, camera, a) => { sun.position.set(Math.sin(a + 0.7) * reach * 2, reach * 2, Math.cos(a + 0.7) * reach * 2);
    renderer.setViewport(column * W, (rows - 1 - row) * H, W, H); renderer.setScissor(column * W, (rows - 1 - row) * H, W, H); renderer.render(scene, camera); };
  const wide = Math.max(size.x, size.y * W / H) * 1.15, high = wide * H / W, low = middle - high / 2, flat = new T.OrthographicCamera(-wide / 2, wide / 2, low + high, low, 0.1, reach * 6); flat.position.z = reach * 3; draw(0, flat, 0);
  const step = wide > 10 ? 1 : 0.5, ray = new T.Raycaster(), label = (x, y, text) => { const e = document.createElement('div'); e.textContent = text; e.style.left = (x / wide + 0.5) * W + 'px'; e.style.top = row * H + H - (y - low) / high * H + 'px'; document.body.append(e); };
  for (let x = Math.ceil(box.min.x / step) * step; x <= box.max.x; x += step) { label(x, low + high * 0.04, 'x' + x);
    for (let y = Math.ceil(box.min.y / step) * step; y <= box.max.y; y += step) { ray.set(new T.Vector3(x, y + 0.01, reach * 3), new T.Vector3(0, 0, -1)); const hit = ray.intersectObject(model, true)[0]; if (hit) label(x, y, hit.point.z.toFixed(1)); } }
  for (let y = Math.ceil(box.min.y / step) * step; y <= box.max.y; y += step) label(-wide / 2, y, 'y' + y);
  [0, Math.PI / 2, Math.PI, -Math.PI / 2].forEach((side, i) => { const a = side + 0.4, camera = new T.PerspectiveCamera(40, W / H, 0.1, reach * 10); camera.position.set(Math.sin(a) * reach * 1.7, middle + reach * 0.35, Math.cos(a) * reach * 1.7); camera.lookAt(0, middle, 0); draw(i + 1, camera, a); });
}
document.title = 'ok';
</script>`;

const root = join(import.meta.dirname, 'node_modules');
const server = createServer(async ({ url }, answer) => {
  try {
    if (url === '/') return answer.setHeader('content-type', 'text/html').end(page);
    if (url.startsWith('/modele/')) return answer.end(await readFile(models[Number(url.slice(8))]));
    if (!url.startsWith('/three/') || url.includes('..')) throw new Error(url);
    answer.setHeader('content-type', 'text/javascript').end(await readFile(join(root, url)));
  } catch { answer.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((ready) => server.once('listening', ready));
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, channel: process.env.CHROMIUM ? undefined : 'chrome' });
try {
  const tab = await browser.newPage({ viewport: { width: W * 5, height: H * models.length } });
  tab.on('pageerror', (error) => console.error(error.message));
  await tab.goto(`http://127.0.0.1:${server.address().port}/`);
  await tab.waitForFunction(() => document.title === 'ok', null, { timeout: 60_000 });
  await tab.screenshot({ path: out });
} finally { await browser.close(); server.close(); }
