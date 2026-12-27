import * as THREE from 'three/webgpu';
import { createWorld } from './world.js';
import { createRealistic } from './realistic.js';
import { createBee } from './bee.js';
import { FrameStats, compare } from './bench.js';
import { HOURS, T, TECHNIQUES, aimBeams, buildChain, createSkyLight, createTrails } from './techniques.js';

const $ = (id) => document.getElementById(id), query = new URLSearchParams(location.search);
const PIXEL_BUDGET = matchMedia('(pointer: coarse)').matches ? 1.5e6 : 2.6e6, SPEED = 12; // m/s; a real bee flies at about 7
const FOLLOW = { zoom: 5.2, pitch: 0.27 }, DIORAMA = { zoom: 22, pitch: 0.5 };
const START = 790; // metres along the loop: lavender first, then the river, then the village
const LOOKS = [['facettes', 'Facettes'], ['realiste', 'Semi-réaliste']];
const VIEWS = { // fixed cameras: [x, height above the ground, z] of the eye and of the point it looks at
  croisiere: {}, rasante: { eye: [262, 1.7, 262], aim: [200, 0.4, 257] }, dessus: { eye: [215, 140, -160], aim: [215, 0, -170] }, touffes: { eye: [262, 6, 262], aim: [217, 0, 240] },
};
const flags = Object.fromEntries(Object.entries(TECHNIQUES).map(([k, t]) => [k, t.on]));
const state = { hour: 'jour', roll: 0, paused: false, view: null, look: 'facettes', travelled: START, shown: START, yaw: 0.5, pitch: FOLLOW.pitch, zoom: FOLLOW.zoom, wantedZoom: FOLLOW.zoom, anchor: null };
let renderer, gpuTimer, world, realistic, skyLight, trails, chain = null, bee, camera, pixelScale = 1, building = false;

const fail = (message) => { $('loading').classList.remove('done'); $('loading').firstElementChild.textContent = message; };
const json = async (name) => { const r = await fetch(`./data/${name}.json`); if (!r.ok) throw new Error(`${name} : ${r.status}`); return r.json(); };

/* ---------- bee and camera ---------- */
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
const p0 = V(), p1 = V(), p2 = V(), forward = V(), ahead = V(), offset = V(), target = V(), UP = new THREE.Vector3(0, 1, 0), ZERO = V(), heading = Q(), lean = Q(), Z = new THREE.Vector3(0, 0, 1), m4 = new THREE.Matrix4(), e3 = new THREE.Euler();
const placed = ([x, y, z], out) => out.set(x, world.ground.height(x, z) + y, z);
function follow(dt) {
  // The journey never stops. In a pause the bee on screen hovers inside the diorama, then catches up along its path.
  const metres = state.view ? 0 : dt * SPEED; state.travelled += metres; // a fixed view stops the journey: every look must show the same picture
  if (!state.paused) { const late = state.travelled - state.shown - metres; state.shown = late > 400 ? state.travelled : state.shown + metres + late * (1 - Math.exp(-dt * 1.5)); }
  const { flight } = world;
  flight.at(state.shown, p0); flight.at(state.shown + 6, p1); flight.at(state.shown + 18, p2);
  forward.subVectors(p1, p0).normalize(); ahead.subVectors(p2, p1).normalize();
  const turn = Math.atan2(forward.z * ahead.x - forward.x * ahead.z, forward.x * ahead.x + forward.z * ahead.z), roll = state.roll = state.paused ? 0 : THREE.MathUtils.clamp(turn * 2.6, -0.8, 0.8); // positive to the left
  heading.setFromRotationMatrix(m4.lookAt(forward, ZERO, UP)); // the body follows the path; the lean belongs to the pose
  if (!state.anchor) { bee.group.quaternion.copy(heading); state.anchor = p0.clone(); state.view3 = heading.clone(); }
  bee.group.quaternion.slerp(heading, 1 - Math.exp(-dt * 5)); bee.group.position.copy(p0); bee.update(dt, roll, state.paused);

  state.zoom += (state.wantedZoom - state.zoom) * (1 - Math.exp(-dt * 6));
  state.anchor.copy(p0); // no smoothing here: at 12 m/s it would leave the bee 1.7 m off centre as soon as the view turns to its face
  state.view3.slerp(lean.setFromAxisAngle(Z, -roll).premultiply(heading), 1 - Math.exp(-dt * 2.2));
  e3.setFromQuaternion(state.view3, 'YXZ'); lean.setFromEuler(e3.set(e3.x * 0.35, e3.y, e3.z * 0.3)); // the view takes the heading fully, the pitch and the lean only partly
  const fixed = VIEWS[state.view];
  if (fixed?.eye) { placed(fixed.eye, camera.position); placed(fixed.aim, state.anchor); camera.up.copy(UP); camera.lookAt(state.anchor); return; }
  offset.set(Math.sin(state.yaw) * Math.cos(state.pitch), Math.sin(state.pitch), -Math.cos(state.yaw) * Math.cos(state.pitch)).multiplyScalar(state.zoom).applyQuaternion(lean);
  target.copy(state.anchor).add(p1.set(0, 0.3 + state.zoom * 0.04, 0.8 * Math.max(0, Math.cos(state.yaw))).applyQuaternion(lean));
  camera.position.copy(state.anchor).add(offset); camera.position.y = Math.max(camera.position.y, world.ground.height(camera.position.x, camera.position.z) + 1.6);
  camera.up.copy(UP).applyQuaternion(lean); camera.lookAt(target);
}

/* ---------- frame ---------- */
const timer = new THREE.Timer(); timer.connect(document);
const stats = new FrameStats(), seen = new Map(); let info = {}, last = 0, shownAt = 0, lookSince = 0;
const line = (s) => `${s.fps.toFixed(0)} i/s ; ${s.median.toFixed(1)} ms médiane ; ${s.p95.toFixed(1)} ms p95 ; CPU ${s.cpu.toFixed(1)} ms ; GPU ${s.gpu === null ? 'non mesuré' : `${s.gpu.toFixed(1)} ms`} ; ${s.triangles} triangles ; ${s.drawCalls} appels ; ${s.mpx.toFixed(2)} Mpx`;
function frame(now) {
  timer.update();
  if (building) { last = 0; return; } // the picture waits: its half-built scene must be neither drawn nor counted
  const dt = Math.min(timer.getDelta(), 0.1), start = performance.now(), look = lookSince;
  follow(dt); world.update(dt, camera, state.anchor); aimBeams(camera, world.U); trails.update(camera, state.roll); T.grain.value = state.look === 'realiste' && flags.tramage ? (T.grain.value + 0.61803) % 1 : 0;
  gpuTimer.begin(); if (chain) chain.render(); else renderer.render(world.scene, camera);
  gpuTimer.end().then((t) => { if (t?.delta > 0 && look === lookSince && now - look > 1500) stats.gpu(t.delta); }, () => {}); // elapsed time between passes, waits included: not the work done
  const { drawCalls, triangles } = renderer.info.render; info = { drawCalls, triangles, mpx: renderer.domElement.width * renderer.domElement.height / 1e6 }; // read right after render(): the counters restart at the next frame
  if (last && now - lookSince > 1500) stats.push(now - last, performance.now() - start); last = now; // the first images after a change pay for it, not for the look
  if (now - shownAt > 1000 && stats.dt.length > 1) {
    shownAt = now; const s = { ...stats.summary(), ...info }; if (!measuring) seen.set(state.look, s); $('chip-fps').textContent = `${s.fps.toFixed(0)} i/s`;
    if (!$('panel').hidden) for (const [id] of LOOKS) if (seen.has(id)) { const q = seen.get(id); [q.fps.toFixed(0), q.median.toFixed(q.median < 100 ? 1 : 0), q.p95.toFixed(q.p95 < 100 ? 1 : 0), q.triangles.toLocaleString('fr'), q.drawCalls].forEach((t, i) => { $(`row-${id}`).cells[i + 1].textContent = t; }); }
  }
}
function resize() {
  const w = innerWidth, h = innerHeight; if (!w || !h) return;
  renderer.setPixelRatio(pixelScale * Math.min(devicePixelRatio || 1, Math.sqrt(PIXEL_BUDGET / (w * h)))); renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = w < h ? 60 : 46;
  // On a narrow screen the panel covers the bottom: the picture is re-centred in what remains above it.
  const covered = w < 800 && !$('panel').hidden ? $('panel').offsetHeight : 60;
  camera.setViewOffset(w, h, 0, covered / 2, w, h);
}

/* ---------- touch: one pointer orbits, two pinch, a tap picks a tree ---------- */
const pointers = new Map(), ray = new THREE.Raycaster(), ndc = new THREE.Vector2(); let tap = null, spread = 0;
function bindTouch(el) {
  el.addEventListener('pointerdown', (e) => { try { el.setPointerCapture(e.pointerId); } catch { /* the pointer may already be gone */ } pointers.set(e.pointerId, [e.clientX, e.clientY]); tap = pointers.size === 1 ? { x: e.clientX, y: e.clientY, t: e.timeStamp } : null; spread = 0; });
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
const status = (text) => { $('status').textContent = text; };
let switching = Promise.resolve(); // one change at a time: a second tap waits for the first
const queue = (job) => (switching = switching.catch(() => {}).then(job)), setLook = (id) => queue(() => changeLook(id));
/** A technique that lives in the materials rebuilds the dressing; the others only touch the chain, a uniform or one mesh. */
const setTechnique = (name, on) => queue(async () => {
  flags[name] = on; $(`flag-${name}`).checked = on;
  if (TECHNIQUES[name].build && realistic) { const old = realistic; realistic = null; world.look = null; old.dispose(); if (state.look === 'realiste') await changeLook('realiste'); }
  settle();
});
const setHour = (id) => queue(async () => { state.hour = id; $('hour').value = id; world.setHour(HOURS[id][1]); settle(); });
const active = (name) => state.look === 'realiste' && flags[name] && (TECHNIQUES[name].when?.includes(state.hour) ?? true);
function settle() { // the chain holds only what the look, the hour and the switches ask for
  const wants = ['post', 'bloom', 'rayons', 'gtao'].map(active).join(); if (wants !== settle.last) { chain?.dispose(); chain = buildChain(renderer, world.scene, camera, active); settle.last = wants; }
  trails.mesh.visible = active('sillage'); world.sun.shadow.radius = active('pcss') && !TECHNIQUES.pcss.build ? 3.5 : 1;
  stats.reset(); lookSince = performance.now(); last = 0;
}
async function changeLook(id) {
  if (id !== 'facettes' && !realistic) { // built on first use, so that the facets alone cost what they cost before
    building = true; $('busy').hidden = false; await new Promise((r) => setTimeout(r, 60)); const t0 = performance.now();
    try {
      const built = createRealistic(world, (name) => flags[name], skyLight); realistic = built; world.look = built; await renderer.compileAsync(world.scene, camera); state.buildMs = performance.now() - t0;
    } catch (e) { realistic = null; world.look = null; throw e; } finally { $('busy').hidden = true; building = false; }
  }
  world.look = id === 'facettes' ? null : realistic; state.look = id; $(`look-${id}`).checked = true; settle();
}
const rewind = (at = START) => { state.travelled = state.shown = at; state.anchor = null; };
function setView(id) { state.view = id || null; if (state.view) { if (state.paused) setPaused(false); rewind(); Object.assign(state, FOLLOW, { wantedZoom: FOLLOW.zoom, yaw: 0.5 }); } $('view').value = id; stats.reset(); lookSince = performance.now(); }
function setPaused(on) {
  if (on && state.view) setView('');
  state.paused = on; $('pause').setAttribute('aria-pressed', on); $('pause').textContent = on ? 'Reprendre' : 'Pause';
  const view = on ? DIORAMA : FOLLOW; state.wantedZoom = view.zoom; state.pitch = view.pitch; if (!on) state.yaw = 0.5;
}
let measured = null, measuring = false; const notes = []; // what the WebGL2 fallback cannot do
const report = () => ['Hyperbzz, essai bêta semi-réaliste', `Moteur : ${$('chip-engine').textContent}`, `Appareil : ${navigator.userAgent}`, `Écran : ${innerWidth} × ${innerHeight}, densité ${devicePixelRatio}, image de ${(renderer.domElement.width * renderer.domElement.height / 1e6).toFixed(2)} Mpx`, 'GPU : temps écoulé entre passes, pas un travail.',
  `Heure : ${HOURS[state.hour][0]}. Techniques actives : ${Object.keys(flags).filter(active).join(', ') || 'aucune'}`, ...(notes.length ? [`Repli : ${notes.join(' ; ')}`] : []),
  ...LOOKS.filter(([id]) => seen.has(id)).map(([id, name]) => `Vu, ${name} : ${line(seen.get(id))}`),
  ...(measured ? [...measured.base.map(({ name, s }) => `Mesuré, ${name} : ${line(s)}`), `Au crépuscule, à ${measured.rows[0]?.on.mpx.toFixed(2) ?? '?'} Mpx. technique | i/s sans | i/s avec | ms sans | ms avec | CPU sans | CPU avec | GPU sans | GPU avec | appels sans | appels avec`,
    ...measured.rows.map(({ id, off, on }) => [id, ...['fps', 'median', 'cpu', 'gpu'].flatMap((k) => [off, on].map((q) => (q[k] === null ? 'n/d' : q[k].toFixed(1)))), off.drawCalls, on.drawCalls].join(' | '))] : ['Comparaison : pas encore lancée.'])].join('\n');
$('pause').onclick = () => setPaused(!state.paused);
$('hour').onchange = (e) => setHour(e.target.value);
for (const [name, { label, when }] of Object.entries(TECHNIQUES)) {
  const l = document.createElement('label'), box = Object.assign(document.createElement('input'), { type: 'checkbox', id: `flag-${name}`, checked: flags[name], onchange: () => setTechnique(name, box.checked).catch((e) => { console.error(e); status(`Technique impossible : ${e.message}`); }) }); l.append(box, when ? `${label} (${when.map((h) => HOURS[h][0].toLowerCase()).join(' et ')})` : label); $('flags').append(l);
}
$('view').onchange = (e) => setView(e.target.value);
for (const [id] of LOOKS) $(`look-${id}`).onchange = () => setLook(id).catch((e) => { console.error(e); $('look-facettes').checked = true; status(`Habillage impossible : ${e.message}`); });
$('toggle-panel').onclick = () => { const open = $('panel').hidden; $('panel').hidden = !open; document.body.classList.toggle('panel-open', open); $('toggle-panel').setAttribute('aria-expanded', open); $('toggle-panel').textContent = open ? 'Fermer' : 'Mesures'; resize(); };
$('compare').onclick = async () => {
  const before = { look: state.look, hour: state.hour, flags: { ...flags } }, awake = navigator.wakeLock?.request('screen').catch(() => null); measured = { base: [], rows: [] }; $('compare').disabled = true; setView(''); if (state.paused) setPaused(false);
  measuring = true; // what the bench draws is not what the player has seen
  try { await compare({ out: measured, techniques: TECHNIQUES, flags: before.flags, hours: HOURS, setHour, setTechnique, show: setLook, rewind, scale: (k) => { pixelScale = k; resize(); }, stats, counters: () => info, status }); status('Fini. Appuie sur « Copier les mesures ».'); }
  catch (e) { console.error(e); status(`Mesure arrêtée : ${e.message}.`); }
  for (const k in before.flags) if (flags[k] !== before.flags[k]) await setTechnique(k, before.flags[k]); await setHour(before.hour); await setLook(before.look); awake?.then((w) => w?.release()); measuring = false; $('compare').disabled = false;
};
$('copy').onclick = async () => { const text = report(); try { await navigator.clipboard.writeText(text); status('Mesures copiées.'); } catch { $('text').hidden = false; $('text').value = text; $('text').select(); status('Copie refusée : le texte est sélectionné ci-dessous.'); } };

try {
  const [tile, plateau, horizon] = await Promise.all(['troncon-valensole', 'plateau', 'horizon'].map(json));
  renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: 'high-performance', forceWebGL: query.get('moteur') === 'webgl' });
  await renderer.init();
  gpuTimer = new THREE.GPUTimer(renderer);
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02; renderer.shadowMap.enabled = true;
  const logLoss = renderer.onDeviceLost;
  renderer.onDeviceLost = (i) => { logLoss.call(renderer, i); fail(`Le moteur a perdu la carte graphique (${i?.message ?? 'raison inconnue'}). Recharge la page.`); };
  $('chip-engine').textContent = renderer.backend.isWebGPUBackend === true ? 'WebGPU' : 'WebGL2';
  $('stage').append(renderer.domElement); bindTouch(renderer.domElement);
  world = createWorld({ tile, plateau, horizon }); bee = createBee(); world.scene.add(bee.group);
  camera = new THREE.PerspectiveCamera(56, 1, 1, 90000); camera.layers.enable(1); // layer 1 is what the river does not reflect
  resize(); addEventListener('resize', resize);
  await bee.dress({ model: 'athlete', flat: false, hat: false, boots: false }); follow(0); world.update(0, camera, state.anchor);
  await renderer.compileAsync(world.scene, camera);
  skyLight = createSkyLight(renderer, world); trails = createTrails(bee.group); world.scene.add(trails.mesh);
  if (!renderer.backend.isWebGPUBackend) { flags.pcss = false; TECHNIQUES.pcss.build = false; TECHNIQUES.pcss.label = 'Soft shadows : PCF élargi (PCSS impossible en WebGL2)'; $('flag-pcss').nextSibling.data = TECHNIQUES.pcss.label; notes.push('soft shadows par PCF élargi, le PCSS lit la carte d’ombre d’une façon que WebGL2 interdit'); }
  renderer.setAnimationLoop(frame);
  $('loading').classList.add('done');
  globalThis.essai = { THREE, state, world, bee, renderer, camera, views: VIEWS, setLook, setView, setHour, setTechnique, flags, settle, get chain() { return chain; }, get switching() { return switching; }, report, get realistic() { return realistic; }, get info() { return info; } }; // for outils/capture.mjs and the console
} catch (e) { console.error(e); fail(`Le décor n’a pas pu démarrer : ${e.message}`); }
