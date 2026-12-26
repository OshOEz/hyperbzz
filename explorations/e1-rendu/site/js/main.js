import * as THREE from 'three/webgpu';
import { pass, mrt, output, emissive, normalView, screenUV, builtinAOContext } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { createWorld, uniforms as U } from './world.js';
import { FrameStats, runBench, report, outcome } from './bench.js';

const $ = (id) => document.getElementById(id);
const coarse = matchMedia('(pointer: coarse)').matches;
const PIXEL_BUDGET = coarse ? 1.5e6 : 2.6e6;
export const TECHNIQUES = {
  champs: 'Rangs de lavande et de blé (InstancedMesh)', arbres: 'Arbres (InstancedMesh)', vent: 'Vent (déplacement des sommets)', riviere: 'Rivière', flowmap: 'Flow map',
  brouillard: 'Perspective aérienne (brouillard)', ombres: 'Ombres portées (shadow map)', nuages: 'Ombres de nuages', particules: 'Pollen (particle system)', bloom: 'Emissive + bloom', gtao: 'Occlusion ambiante (GTAO)',
};

const state = { paused: false, travelled: 0, speed: 12, hour: 18.2, yaw: 0.5, pitch: 0.2, zoom: 6.4, wantedZoom: 6.4, scale: null, forceWebGL: new URLSearchParams(location.search).has('webgl'), error: null };
const stats = new FrameStats();
let renderer, world, camera, pipeline, gpuTimer, data, gtaoNode, bloomNode, busy = false, lost = null;

async function load(name) { const r = await fetch(`./data/${name}.json`); if (!r.ok) throw new Error(`${name} : ${r.status}`); return r.json(); }

/* ---------- renderer life cycle ---------- */
async function boot() {
  busy = true; lost = null; $('loading').classList.remove('done');
  await new Promise((r) => setTimeout(r, 30)); // lets the loading screen paint
  pointers.clear();
  if (renderer) { renderer.setAnimationLoop(null); renderer.domElement.remove(); pipeline?.dispose(); pipeline = null; renderer.dispose(); }
  renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: 'high-performance', forceWebGL: state.forceWebGL });
  await renderer.init();
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  const mine = renderer, logLoss = renderer.onDeviceLost;
  renderer.onDeviceLost = (info) => {
    logLoss.call(mine, info); if (mine !== renderer || busy) return;
    lost = `le moteur a perdu la carte graphique (${info?.message || info?.reason || 'raison inconnue'})`;
    if (!$('bench').disabled) fail(`L${lost.slice(1)}. Recharge la page.`); // during the bench, a full-screen message would hide the copy button
  };
  $('stage').append(renderer.domElement);
  bindTouch(renderer.domElement);
  const kept = world?.flags;
  world = createWorld(data);
  camera = new THREE.PerspectiveCamera(56, 1, 1, 90000);
  gpuTimer = new THREE.GPUTimer(renderer);
  world.setHour(state.hour); applyWind(); resize();
  if (kept) for (const k in kept) world.set(k, kept[k]);
  rebuildPipeline();
  state.anchor = null; follow(0);
  await renderer.compileAsync(world.scene, camera);
  renderer.setAnimationLoop(frame);
  describeEngine();
  $('loading').classList.add('done'); busy = false;
}
const isGPU = () => renderer.backend.isWebGPUBackend === true;

function describeEngine() {
  const name = isGPU() ? 'WebGPU' : 'WebGL2';
  $('chip-engine').textContent = name;
  $('engine-detail').textContent = isGPU() ? 'WebGPU est actif.' : state.forceWebGL ? 'Repli WebGL2, forcé par toi.'
    : `Repli WebGL2 : ${navigator.gpu ? 'le navigateur connaît WebGPU mais n’a pas fourni de carte graphique' : 'WebGPU n’est pas accessible dans cette page'}.`;
  $('switch-engine').textContent = state.forceWebGL ? 'Réessayer WebGPU' : 'Forcer le repli WebGL2';
}

function fail(message) { state.error = message; $('loading').classList.remove('done'); $('loading').innerHTML = '<p></p>'; $('loading').firstChild.textContent = message; }

function resize() {
  const w = innerWidth, h = innerHeight; if (!renderer || !w || !h) return;
  const capped = Math.min(devicePixelRatio || 1, Math.sqrt(PIXEL_BUDGET / (w * h)));
  renderer.setPixelRatio(state.scale ?? capped); renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = w < h ? 64 : 50; camera.updateProjectionMatrix();
  $('scale').value = renderer.getPixelRatio();
  $('o-scale').textContent = `× ${renderer.getPixelRatio().toFixed(2)} (écran : × ${(devicePixelRatio || 1).toFixed(2)})`;
  stats.reset();
}
const pixels = () => { const s = renderer.getDrawingBufferSize(new THREE.Vector2()); return (s.x * s.y) / 1e6; };

/* ---------- post-processing: only built when a technique needs it ---------- */
function rebuildPipeline() {
  pipeline?.dispose(); gtaoNode?.dispose(); bloomNode?.dispose(); pipeline = gtaoNode = bloomNode = null;
  const { bloom: wantBloom, gtao } = world.flags;
  if (!wantBloom && !gtao) return;
  const pipe = new THREE.RenderPipeline(renderer), beauty = pass(world.scene, camera);
  if (gtao) { // depth and normal prepass, then GTAO at half resolution, fed into the ambient term of the lighting
    const pre = pass(world.scene, camera); pre.transparent = false; pre.setMRT(mrt({ output: normalView }));
    gtaoNode = ao(pre.getTextureNode('depth'), pre.getTextureNode(), camera);
    gtaoNode.resolutionScale = 0.5; gtaoNode.radius.value = 2.2; gtaoNode.scale.value = 1.3;
    beauty.contextNode = builtinAOContext(gtaoNode.getTextureNode().sample(screenUV).r);
  }
  if (wantBloom) {
    beauty.setMRT(mrt({ output, emissive }));
    bloomNode = bloom(beauty.getTextureNode('emissive'), 0.7, 0.35, 0);
    pipe.outputNode = beauty.getTextureNode('output').add(bloomNode);
  } else pipe.outputNode = beauty;
  pipeline = pipe;
}

export function setTechnique(name, on) {
  world.set(name, on);
  if (name === 'bloom' || name === 'gtao') rebuildPipeline();
  const box = $(`flag-${name}`); if (box) box.checked = on;
  stats.reset();
}

/* ---------- bee and camera ---------- */
const p0 = new THREE.Vector3(), p1 = new THREE.Vector3(), p2 = new THREE.Vector3(), forward = new THREE.Vector3(), before = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), target = new THREE.Vector3(), offset = new THREE.Vector3(), roll = new THREE.Quaternion(), pose = new THREE.Quaternion(), m4 = new THREE.Matrix4(), Z = new THREE.Vector3(0, 0, 1), ZERO = new THREE.Vector3();
let clock = 0;
function follow(dt) {
  clock += dt; state.travelled += dt * state.speed;
  const { flight, bee } = world;
  flight.at(state.travelled, p0); flight.at(state.travelled + 5, p1); flight.at(state.travelled + 16, p2);
  forward.subVectors(p1, p0).normalize(); before.subVectors(p2, p1).normalize();
  const turn = Math.atan2(forward.x * before.z - forward.z * before.x, forward.dot(before)); // signed heading change ahead
  // Orientation by quaternions: look along the path, then roll into the turn, then slerp towards that pose.
  pose.setFromRotationMatrix(m4.lookAt(forward, ZERO, up)).multiply(roll.setFromAxisAngle(Z, THREE.MathUtils.clamp(turn * 2.4, -0.75, 0.75) + Math.sin(clock * 1.3) * 0.05));
  p0.y += Math.sin(clock * 1.9) * 0.22;
  if (!state.anchor) { bee.group.quaternion.copy(pose); state.anchor = p0.clone(); state.view = pose.clone(); }
  bee.group.quaternion.slerp(pose, 1 - Math.exp(-dt * 5)); bee.group.position.copy(p0); bee.update(clock);

  state.zoom += (state.wantedZoom - state.zoom) * (1 - Math.exp(-dt * 6));
  if (!state.paused) { // the view catches up smoothly after a pause
    const k = 1 - Math.exp(-dt * 7);
    if (state.anchor.distanceTo(p0) > 400) state.anchor.copy(p0); else state.anchor.lerp(p0, k);
    state.view.slerp(pose, 1 - Math.exp(-dt * 2.2));
  }
  const lean = new THREE.Euler().setFromQuaternion(state.view, 'YXZ'); // follow the heading fully, the pitch and the roll only partly
  const frameQ = new THREE.Quaternion().setFromEuler(lean.set(lean.x * 0.35, lean.y, lean.z * 0.4));
  offset.set(Math.sin(state.yaw) * Math.cos(state.pitch), Math.sin(state.pitch), -Math.cos(state.yaw) * Math.cos(state.pitch)).multiplyScalar(state.zoom).applyQuaternion(frameQ);
  target.copy(state.anchor).add(p1.set(0, 0.62 + state.zoom * 0.045, 1.2 * Math.max(0, Math.cos(state.yaw))).applyQuaternion(frameQ));
  camera.position.copy(state.anchor).add(offset); camera.position.y = Math.max(camera.position.y, world.ground.height(camera.position.x, camera.position.z) + 1.6);
  camera.up.copy(up).applyQuaternion(frameQ); camera.lookAt(target);
}

/* ---------- frame ---------- */
let last = 0;
function frame(now) {
  const raw = now - last; last = now;
  if (busy) return;
  const dt = Math.min(raw / 1000, 0.1), start = performance.now();
  follow(dt); world.update(dt, camera, state.anchor); camera.updateMatrixWorld();
  gpuTimer.begin();
  if (pipeline) pipeline.render(); else renderer.render(world.scene, camera);
  gpuTimer.end().then((t) => { if (t && t.delta > 0) stats.gpu(t.delta); }, () => {});
  const { drawCalls, triangles } = renderer.info.render; // read right after render(): the counters restart at the next frame
  if (raw < 1000) stats.push(raw, performance.now() - start);
  if (now - shown > 500) { shown = now; show(drawCalls, triangles); }
}
let shown = 0, lastInfo = {};
function show(calls, triangles) {
  const s = stats.summary(); lastInfo = { ...s, calls, triangles, mpx: pixels() };
  $('chip-fps').textContent = s.n > 5 ? `${s.fps.toFixed(0)} i/s` : '…';
  if ($('panel').hidden) return;
  $('n-fps').textContent = s.fps.toFixed(0); $('n-ms').textContent = s.median.toFixed(1); $('n-p95').textContent = s.p95.toFixed(1);
  $('n-tri').textContent = triangles > 1e6 ? `${(triangles / 1e6).toFixed(2)} M` : `${Math.round(triangles / 1000)} k`; $('n-calls').textContent = calls; $('n-px').textContent = lastInfo.mpx.toFixed(2);
}

/* ---------- touch: one pointer orbits, two pinch, a tap picks a tree ---------- */
const pointers = new Map(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let tap = null, spread = 0;
function bindTouch(el) {
  el.addEventListener('pointerdown', (e) => { try { el.setPointerCapture(e.pointerId); } catch { /* the pointer may already be gone */ } pointers.set(e.pointerId, [e.clientX, e.clientY]); tap = pointers.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; spread = 0; hideHint(); });
  el.addEventListener('pointermove', (e) => {
    const p = pointers.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY;
    if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 9) tap = null;
    if (pointers.size === 1 && !tap) { state.yaw -= dx * 0.0065; state.pitch = THREE.MathUtils.clamp(state.pitch + dy * 0.005, -0.25, 1.35); }
    if (pointers.size === 2) { const [a, b] = [...pointers.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (spread) zoomBy(spread / d); spread = d; }
  });
  const end = (e) => {
    pointers.delete(e.pointerId); spread = 0;
    if (tap && e.type === 'pointerup' && e.timeStamp - tap.t < 400) pick(e.clientX, e.clientY);
    tap = null;
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  el.addEventListener('wheel', (e) => { e.preventDefault(); zoomBy(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
}
const zoomBy = (k) => { state.wantedZoom = THREE.MathUtils.clamp(state.wantedZoom * k, 3.6, state.paused ? 320 : 60); };
function pick(x, y) {
  // A fingertip covers more than one pixel: try the centre, then two rings around it.
  for (const [r, n] of [[0, 1], [10, 6], [22, 8]]) for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283; ndc.set(((x + Math.cos(a) * r) / innerWidth) * 2 - 1, 1 - ((y + Math.sin(a) * r) / innerHeight) * 2);
    ray.setFromCamera(ndc, camera); if (world.touch(ray)) return true;
  }
  return false;
}
const hideHint = () => { $('hint').style.opacity = 0; };

/* ---------- controls ---------- */
function applyWind() {
  const from = +$('dir').value, a = (from * Math.PI) / 180; // meteorological convention: where the wind comes from
  U.windDir.value.set(-Math.sin(a), Math.cos(a)); U.windForce.value = +$('force').value / 40;
  $('o-force').textContent = `${$('force').value} km/h`; $('o-dir').textContent = `de ${['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'][Math.round(from / 45) % 8]} (${from}°)`;
}
function applyHour() {
  state.hour = +$('hour').value; const elevation = world.setHour(state.hour), h = Math.floor(state.hour);
  $('o-hour').textContent = `${h} h ${String(Math.floor((state.hour - h) * 60)).padStart(2, '0')}, soleil à ${elevation.toFixed(0)}°`;
}
function applySpeed() { state.speed = +$('speed').value; $('o-speed').textContent = `${Math.round(state.speed * 3.6)} km/h${state.speed === 7 ? ' (la vraie)' : ''}`; }
function setPaused(on) {
  state.paused = on; $('pause').setAttribute('aria-pressed', on); $('pause').textContent = on ? 'Reprendre' : 'Pause';
  state.wantedZoom = on ? 42 : 6.4; state.pitch = on ? 0.55 : 0.2; if (!on) state.yaw = 0.5;
}
for (const [name, label] of Object.entries(TECHNIQUES)) {
  const l = document.createElement('label'), box = document.createElement('input');
  box.type = 'checkbox'; box.id = `flag-${name}`; box.checked = !['bloom', 'gtao'].includes(name); box.addEventListener('change', () => setTechnique(name, box.checked)); l.append(box, label); $('flags').append(l);
}
$('pause').onclick = () => setPaused(!state.paused);
$('toggle-panel').onclick = () => { const open = $('panel').hidden; $('panel').hidden = !open; document.body.classList.toggle('panel-open', open); $('toggle-panel').setAttribute('aria-expanded', open); $('toggle-panel').textContent = open ? 'Fermer' : 'Mesures'; };
$('fullscreen').onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); } catch { $('fullscreen').textContent = 'Plein écran refusé'; $('fullscreen').disabled = true; } };
$('switch-engine').onclick = () => { state.forceWebGL = !state.forceWebGL; start(); };
$('scale').oninput = () => { state.scale = +$('scale').value; resize(); };
$('hour').oninput = applyHour; $('force').oninput = applyWind; $('dir').oninput = applyWind; $('speed').oninput = applySpeed;
addEventListener('resize', resize);
document.addEventListener('visibilitychange', () => { last = performance.now(); stats.reset(); });

// The last bench. It is kept through a reload until it ends well; an isolated frame may refuse the storage, then a reload loses it.
const KEPT = 'hyperbzz-bench';
let results = null;
try { results = JSON.parse(sessionStorage.getItem(KEPT)); } catch { /* storage refused */ }
if (results) { results.reason ??= 'la page a été rechargée pendant la mesure'; $('bench-status').textContent = `Mesure ${outcome(results)}.`; }
const save = () => { try { if (results.done) sessionStorage.removeItem(KEPT); else sessionStorage.setItem(KEPT, JSON.stringify(results)); } catch { /* storage refused */ } };
$('bench').onclick = async () => {
  $('bench').disabled = true; setPaused(false); results = { rows: [], restarts: 0 };
  const awake = navigator.wakeLock?.request('screen').catch(() => null); // two minutes without a touch outlast a phone's auto-lock
  const before2 = { flags: { ...world.flags }, scale: state.scale };
  try {
    await runBench({
      run: results, save, lost: () => lost,
      techniques: TECHNIQUES, stats, set: setTechnique, flags: () => ({ ...world.flags }), status: (t) => { $('bench-status').textContent = t; },
      getScale: () => renderer.getPixelRatio(), setScale: (s) => { state.scale = s; resize(); }, mpx: pixels, rewind: () => { state.travelled = 60; state.anchor = null; }, table: $('bench-table'),
    });
    results.done = true;
  } catch (e) { results.reason = e.message || String(e); $('bench-status').textContent = `Mesure ${outcome(results)}. Appuie sur « Copier les mesures »${lost ? ', puis recharge la page' : ''}.`; }
  save(); awake?.then((w) => w?.release());
  if (lost) return; // nothing left to restore, and a new bench needs a reload
  for (const k in before2.flags) setTechnique(k, before2.flags[k]);
  state.scale = before2.scale; resize(); $('bench').disabled = false;
};
$('copy').onclick = async () => {
  const text = report({ engine: isGPU() ? 'WebGPU' : 'WebGL2 (repli)', forced: state.forceWebGL, info: lastInfo, results, techniques: TECHNIQUES, flags: world.flags, dpr: devicePixelRatio });
  try { await navigator.clipboard.writeText(text); $('bench-status').textContent = `Texte copié. Mesure par technique : ${outcome(results)}.`; }
  catch { const a = $('copy-area'); a.hidden = false; a.value = text; a.focus(); a.select(); $('bench-status').textContent = 'Copie automatique refusée : le texte est sélectionné ci-dessous, copie-le.'; }
};

async function start() {
  try { data ??= { near: await load('valensole'), plateau: await load('plateau'), horizon: await load('horizon') }; await boot(); }
  catch (e) { console.error(e); fail(`Le décor n'a pas pu démarrer : ${e.message}`); }
}
applySpeed();
await start();
if (world) applyHour();
setTimeout(hideHint, 9000);
// Handle for the screenshot tool and for the browser console.
globalThis.hyperbzz = { state, setTechnique, pick, get pipeline() { return pipeline; }, get world() { return world; }, get renderer() { return renderer; }, get camera() { return camera; }, get stats() { return lastInfo; }, get results() { return results; } };
