import * as THREE from 'three/webgpu';
import { createWorld } from './world.js';
import { createBee } from './bee.js';

const $ = (id) => document.getElementById(id);
const PIXEL_BUDGET = matchMedia('(pointer: coarse)').matches ? 1.5e6 : 2.6e6, SPEED = 12; // m/s; a real bee flies at about 7
const FOLLOW = { zoom: 5.2, pitch: 0.27 }, DIORAMA = { zoom: 22, pitch: 0.5 };
const START = 790; // metres along the loop: lavender first, then the river, then the village
const state = { paused: false, travelled: START, shown: START, yaw: 0.5, pitch: FOLLOW.pitch, zoom: FOLLOW.zoom, wantedZoom: FOLLOW.zoom, anchor: null };
let renderer, world, bee, camera;

const fail = (message) => { $('loading').classList.remove('done'); $('loading').firstElementChild.textContent = message; };
const json = async (name) => { const r = await fetch(`./data/${name}.json`); if (!r.ok) throw new Error(`${name} : ${r.status}`); return r.json(); };

/* ---------- bee and camera ---------- */
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
const p0 = V(), p1 = V(), p2 = V(), forward = V(), ahead = V(), offset = V(), target = V(), UP = new THREE.Vector3(0, 1, 0), ZERO = V(), heading = Q(), lean = Q(), Z = new THREE.Vector3(0, 0, 1), m4 = new THREE.Matrix4(), e3 = new THREE.Euler();
function follow(dt) {
  // The journey never stops. In a pause the bee on screen hovers inside the diorama, then catches up along its path.
  state.travelled += dt * SPEED;
  if (!state.paused) { const late = state.travelled - state.shown - dt * SPEED; state.shown = late > 400 ? state.travelled : state.shown + dt * SPEED + late * (1 - Math.exp(-dt * 1.5)); }
  const { flight } = world;
  flight.at(state.shown, p0); flight.at(state.shown + 6, p1); flight.at(state.shown + 18, p2);
  forward.subVectors(p1, p0).normalize(); ahead.subVectors(p2, p1).normalize();
  const turn = Math.atan2(forward.z * ahead.x - forward.x * ahead.z, forward.x * ahead.x + forward.z * ahead.z), roll = state.paused ? 0 : THREE.MathUtils.clamp(turn * 2.6, -0.8, 0.8); // positive to the left
  heading.setFromRotationMatrix(m4.lookAt(forward, ZERO, UP)); // the body follows the path; the lean belongs to the pose
  if (!state.anchor) { bee.group.quaternion.copy(heading); state.anchor = p0.clone(); state.view = heading.clone(); }
  bee.group.quaternion.slerp(heading, 1 - Math.exp(-dt * 5)); bee.group.position.copy(p0); bee.update(dt, roll, state.paused);

  state.zoom += (state.wantedZoom - state.zoom) * (1 - Math.exp(-dt * 6));
  state.anchor.copy(p0); // no smoothing here: at 12 m/s it would leave the bee 1.7 m off centre as soon as the view turns to its face
  state.view.slerp(lean.setFromAxisAngle(Z, -roll).premultiply(heading), 1 - Math.exp(-dt * 2.2));
  e3.setFromQuaternion(state.view, 'YXZ'); lean.setFromEuler(e3.set(e3.x * 0.35, e3.y, e3.z * 0.3)); // the view takes the heading fully, the pitch and the lean only partly
  offset.set(Math.sin(state.yaw) * Math.cos(state.pitch), Math.sin(state.pitch), -Math.cos(state.yaw) * Math.cos(state.pitch)).multiplyScalar(state.zoom).applyQuaternion(lean);
  target.copy(state.anchor).add(p1.set(0, 0.3 + state.zoom * 0.04, 0.8 * Math.max(0, Math.cos(state.yaw))).applyQuaternion(lean));
  camera.position.copy(state.anchor).add(offset); camera.position.y = Math.max(camera.position.y, world.ground.height(camera.position.x, camera.position.z) + 1.6);
  camera.up.copy(UP).applyQuaternion(lean); camera.lookAt(target);
}

/* ---------- frame ---------- */
const timer = new THREE.Timer(); timer.connect(document);
let images = 0, since = performance.now(), info = {};
function frame() {
  timer.update();
  const dt = Math.min(timer.getDelta(), 0.1);
  follow(dt); world.update(dt, camera, state.anchor); renderer.render(world.scene, camera);
  const { drawCalls, triangles } = renderer.info.render, now = performance.now(); images++; // read right after render(): the counters restart at the next frame
  info = { drawCalls, triangles };
  if (now - since > 1000) { $('chip-fps').textContent = `${Math.round((images * 1000) / (now - since))} i/s`; images = 0; since = now; }
}
function resize() {
  const w = innerWidth, h = innerHeight; if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Math.sqrt(PIXEL_BUDGET / (w * h)))); renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = w < h ? 60 : 46;
  // On a narrow screen the panel covers the bottom: the picture is re-centred in what remains above it.
  const covered = w < 800 && !$('panel').hidden ? $('panel').offsetHeight : 60;
  camera.setViewOffset(w, h, 0, covered / 2, w, h);
}

/* ---------- touch: one pointer orbits, two pinch, a tap picks a tree ---------- */
const pointers = new Map(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let tap = null, spread = 0;
function bindTouch(el) {
  el.addEventListener('pointerdown', (e) => { try { el.setPointerCapture(e.pointerId); } catch { /* the pointer may already be gone */ } pointers.set(e.pointerId, [e.clientX, e.clientY]); tap = pointers.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; spread = 0; $('hint').style.opacity = 0; });
  el.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
    if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 9) tap = null;
    if (pointers.size === 1 && !tap) { state.yaw -= dx * 0.0065; state.pitch = THREE.MathUtils.clamp(state.pitch + dy * 0.005, -0.25, 1.5); }
    if (pointers.size === 2) { const [a, b] = [...pointers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (spread) zoomBy(spread / d); spread = d; }
  });
  const end = (e) => { pointers.delete(e.pointerId); spread = 0; if (tap && e.type === 'pointerup' && e.timeStamp - tap.t < 400) pick(e.clientX, e.clientY); tap = null; };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  el.addEventListener('wheel', (e) => { e.preventDefault(); zoomBy(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
}
const zoomBy = (k) => { state.wantedZoom = THREE.MathUtils.clamp(state.wantedZoom * k, 2.6, state.paused ? 320 : 60); };
function pick(x, y) { // a fingertip covers more than one pixel: try the centre, then two rings around it
  for (const [r, n] of [[0, 1], [10, 6], [22, 8]]) for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283; ray.setFromCamera(ndc.set(((x + Math.cos(a) * r) / innerWidth) * 2 - 1, 1 - ((y + Math.sin(a) * r) / innerHeight) * 2), camera); if (world.touch(ray)) return;
  }
}

/* ---------- controls ---------- */
function setPaused(on) {
  state.paused = on; $('pause').setAttribute('aria-pressed', on); $('pause').textContent = on ? 'Reprendre' : 'Pause';
  const view = on ? DIORAMA : FOLLOW; state.wantedZoom = view.zoom; state.pitch = view.pitch; if (!on) state.yaw = 0.5;
}
async function dress() {
  const model = document.querySelector('input[name="model"]:checked').value;
  $('flat').disabled = model === 'facettes'; $('status').textContent = 'Chargement de l’abeille…';
  try { await bee.dress({ model, flat: $('flat').checked, hat: $('hat').checked, boots: $('boots').checked }); $('status').textContent = ''; }
  catch (e) { console.error(e); $('status').textContent = `Abeille illisible : ${e.message}`; }
}
$('pause').onclick = () => setPaused(!state.paused);
$('toggle-panel').onclick = () => { const open = $('panel').hidden; $('panel').hidden = !open; document.body.classList.toggle('panel-open', open); $('toggle-panel').setAttribute('aria-expanded', open); $('toggle-panel').textContent = open ? 'Fermer' : 'Abeille'; resize(); };
$('fullscreen').onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch { $('fullscreen').textContent = 'Plein écran refusé'; $('fullscreen').disabled = true; } };
for (const input of document.querySelectorAll('#panel input')) input.onchange = dress;

try {
  const [tile, plateau, horizon] = await Promise.all(['troncon-valensole', 'plateau', 'horizon'].map(json));
  renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: 'high-performance', forceWebGL: new URLSearchParams(location.search).get('moteur') === 'webgl' });
  await renderer.init();
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02; renderer.shadowMap.enabled = true;
  const logLoss = renderer.onDeviceLost;
  renderer.onDeviceLost = (i) => { logLoss.call(renderer, i); fail(`Le moteur a perdu la carte graphique (${i?.message ?? 'raison inconnue'}). Recharge la page.`); };
  $('chip-engine').textContent = renderer.backend.isWebGPUBackend === true ? 'WebGPU' : 'WebGL2';
  $('stage').append(renderer.domElement); bindTouch(renderer.domElement);
  world = createWorld({ tile, plateau, horizon }); bee = createBee(); world.scene.add(bee.group);
  camera = new THREE.PerspectiveCamera(56, 1, 1, 90000);
  resize(); addEventListener('resize', resize);
  await dress(); follow(0); world.update(0, camera, state.anchor);
  await renderer.compileAsync(world.scene, camera);
  renderer.setAnimationLoop(frame);
  $('loading').classList.add('done'); setTimeout(() => { $('hint').style.opacity = 0; }, 9000);
  globalThis.essai = { THREE, state, world, bee, renderer, camera, get info() { return info; } }; // for outils/capture.mjs and the console
} catch (e) { console.error(e); fail(`Le décor n’a pas pu démarrer : ${e.message}`); }
