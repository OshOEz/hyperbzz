import * as THREE from 'three/webgpu';
import { createWorld } from './world.js';
import { createBee } from './bee.js';
import { createHornets } from './hornets.js';
import { createDuel, DUEL } from './duel.js';
import { createHud, FINGER } from './hud.js';
import { DEFAULTS, Fight, PLACES, WAVES, timing, touchStats } from './rhythm.js';
import { BLOWS, RUN, createRecogniser } from './gestures.js';
import { ChainFight, StanceFight, tally } from './modes.js';
import { MARGIN, createPilot, pilot } from './pilot.js';
import { FrameStats } from './stats.js';
import { inside } from './tile.js';

const $ = (id) => document.getElementById(id), clamp = THREE.MathUtils.clamp, ease = (rate, dt) => 1 - Math.exp(-rate * dt);
const PIXEL_BUDGET = matchMedia('(pointer: coarse)').matches ? 1.5e6 : 2.6e6, START = 790; // metres along the loop: over the lavender
const CRUISE = 12, FIGHT_SPEED = 5, LIFT = { fixe: 4, duel: 7 }; // m/s, m/s, and metres gained during a fight so that nobody touches the crowns
const VIEWS = { route: { zoom: 5.2, pitch: 0.27, yaw: 0.5, shift: 0.035 }, combat: { zoom: 7, pitch: 0.04, yaw: 0, shift: 0.15 }, vol: { zoom: 5.2, pitch: 0.25, yaw: 0, shift: 0.09 }, dodo: { zoom: 4.2, pitch: 0.3, yaw: 2.5, shift: 0.25 } };
// Zones as fractions of a column at most 480 px wide, then of the height. Even places are near (blade), odd ones far (dart).
const RIGHT = [[0.7, 0.77], [0.44, 0.585], [0.29, 0.83], [0.84, 0.51], [0.65, 0.645]], SLOTS = { droit: RIGHT, gauche: RIGHT.map(([x, y]) => [1 - x, y]), deux: [[0.8, 0.77], [0.2, 0.59], [0.2, 0.77], [0.8, 0.59], [0.5, 0.68]] };
const REACH = 56, DEAD = 0.12, DRAG = 0.0075; // stick radius in px, dead zone, radians per px

const rules = { ...DEFAULTS }, options = { hand: 'droit', anywhere: false, sound: true, speed: 9, scheme: 'manette', style: 'rythme', hints: true, staging: 'duel', pass: 4, calm: matchMedia('(prefers-reduced-motion: reduce)').matches };
const state = { mode: 'embuscade', travelled: START, energy: 100, fight: null, clock: 0, last: 0, bed: null, orbit: 0, tilt: 0, weave: 0, lift: 0, strike: 0, hurt: 0, view: { ...VIEWS.route }, look: null, anchor: new THREE.Vector3(), drift: new THREE.Vector3(), easing: 0, from: new THREE.Quaternion(), rnd: Math.random, style: 'rythme', read: {}, dim: 0, track: 0 };
const STYLES = { rythme: 'Rythme', enchaine: 'Enchaîne puis regarde', gestes: 'Gestes' }, GESTURES = { direct: 'direct', rafale: 'rafale', balayage: 'balayage', uppercut: 'uppercut', pique: 'piqué' };
const fights = [], flights = { manette: newFlight(), glisser: newFlight(), toucher: newFlight() }, rates = {};
let renderer, world, bee, hornets, camera, hud, self, order, course, duel, engine = '';
function newFlight() { return { seconds: 0, touches: 0, runs: [] }; }

const fail = (message) => { $('loading').classList.remove('done'); $('loading').firstElementChild.textContent = message; };
const json = async (name) => { const r = await fetch(`./data/${name}.json`); if (!r.ok) throw new Error(`${name} : ${r.status}`); return r.json(); };
const note = (text, seconds = 4) => { $('note').textContent = text; clearTimeout(note.timer); if (seconds) note.timer = setTimeout(() => { $('note').textContent = ''; }, seconds * 1000); };
const signed = (ms) => `${ms < 0 ? '−' : '+'}${Math.abs(Math.round(ms))} ms`;

/* ---------- sound: oscillators only ---------- */
let audio = null;
const wake = () => { try { audio ??= new AudioContext(); audio.resume(); } catch { audio = null; } };
function beep(freq, length, volume, delay = 0, type = 'sine', slide = 1) {
  if (!audio || !options.sound) return; const t = audio.currentTime + Math.max(0, delay), o = audio.createOscillator(), v = audio.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * slide, t + length); v.gain.setValueAtTime(volume, t); v.gain.exponentialRampToValueAtTime(0.001, t + length); o.connect(v).connect(audio.destination); o.start(t); o.stop(t + length);
}

let hiss = null; // 0.2 s of white noise, for the dry part of an impact
function smack(big, death = false, clank = false) {
  if (!audio || !options.sound) return; if (clank) { beep(1750, 0.12, 0.2, 0, 'square', 0.9); beep(2630, 0.09, 0.12, 0, 'triangle', 0.95); return; } const t = audio.currentTime;
  if (!hiss) { hiss = audio.createBuffer(1, audio.sampleRate * 0.2, audio.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const n = audio.createBufferSource(), band = audio.createBiquadFilter(), v = audio.createGain(), long = death ? 0.18 : big ? 0.09 : 0.06; n.buffer = hiss; band.type = 'bandpass'; band.frequency.value = death ? 700 : 1900; band.Q.value = 0.8;
  v.gain.setValueAtTime(big ? 0.7 : 0.5, t); v.gain.exponentialRampToValueAtTime(0.001, t + long); n.connect(band).connect(v).connect(audio.destination); n.start(t); n.stop(t + long); beep(death ? 110 : big ? 150 : 190, death ? 0.25 : 0.1, 0.4, 0, 'sine', 0.4);
}

/* ---------- places on the screen ---------- */
const slot = (place) => { const [fx, fy] = SLOTS[options.hand][place], w = Math.min(innerWidth, 480); return [innerWidth / 2 + (fx - 0.5) * w, fy * innerHeight]; };
const middle = () => [0, 1].map((k) => [...Array(PLACES).keys()].reduce((s, p) => s + slot(p)[k], 0) / PLACES);
function ray(place, out) { const [x, y] = place === null ? middle() : slot(place); out.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).applyMatrix4(camera.projectionMatrixInverse); return out.multiplyScalar(-1 / out.z); }
const p3 = new THREE.Vector3();
function onScreen(v) { p3.copy(v).applyMatrix4(camera.matrixWorldInverse); const behind = p3.z > 0; p3.applyMatrix4(camera.projectionMatrix); return { x: ((p3.x + 1) / 2) * innerWidth, y: ((1 - p3.y) / 2) * innerHeight, behind }; }
const beeOnScreen = () => { const { x, y } = onScreen(bee.group.position); return [x, y]; };

/* ---------- the ambush ---------- */
function onFight(type, e) {
  const f = state.fight ?? fights.at(-1)?.fight; if (state.style !== 'rythme') { onFreeFight(type, e, f); return; }
  if (type === 'vague') { const T = timing(rules, e.wave); note(rules.foe === 'reine' ? 'La Reine arrive.' : e.wave === 1 ? 'Embuscade ! Touche quand le grand cercle rejoint le petit.' : `Vague ${e.wave} sur ${WAVES} : ${(T.shrink / 1000).toFixed(2).replace('.', ',')} s`, 2.6); beep(70, 0.9, 0.25, 0, 'sawtooth', 1.4); }
  const staged = duel.on ? duel : null; // the duel shows what the rules announce
  if (type === 'vague') staged?.wave();
  if (type === 'cercle') staged?.circle(e);
  if (type === 'cercle') beep(e.kind === 'dard' ? 1320 : 990, 0.045, 0.16, (e.at - state.clock) / 1000);
  if (type === 'coup') { const s = slot(e.place); hud.say(e.result === 'parfait' ? 'Parfait' : e.err === null ? 'Réussi' : `Réussi ${signed(e.err)}`, s, true); if (staged) staged.hit(e, f.combo); else { hud.tracer(beeOnScreen(), s, e.kind === 'lame'); hornets.of(e.place, f?.queen).knock = 1; state.strike = 0.22; } beep(e.double ? 660 : 520, 0.12, 0.22, 0, 'triangle', 1.6); }
  if (type === 'salve' && staged) staged.volley(); else if (type === 'salve') for (const p of e.places) hud.tracer(beeOnScreen(), slot(p), false);
  if (type === 'salve') note('Salve de dards', 1.2);
  if (type === 'grace') note(f?.queen ? 'Point faible touché' : 'Coup de grâce', 1.2);
  if (type === 'grace') staged?.grace();
  if (type === 'abattu') staged?.fell(f);
  if (type === 'abattu') beep(300, 0.35, 0.2, 0, 'triangle', 0.3);
  if (type === 'manque') { hud.say(e.err === null ? 'Manqué' : `${e.result === 'trop tôt' ? 'Trop tôt' : 'Trop tard'} ${signed(e.err)}`, slot(e.place), false); if (staged) staged.miss(e); else { hornets.of(e.place, f?.queen).lunge = 1; hurt(e.loss); } }
  if (type === 'fin') setTimeout(() => { if (state.fight === f) endFight(); }, 900); // unless the player has already left
}
/** The two modes of pass 3: same events, shown by the moves of the bee. */
function onFreeFight(type, e, f) {
  const staged = duel.on ? duel : null, chain = state.style === 'enchaine', say = (text, good) => { if (staged?.state.mark) hud.say(text, staged.state.mark, good); };
  if (type === 'vague') { note(e.wave > 1 ? `Vague ${e.wave} sur ${WAVES}` : `${rules.foe === 'reine' ? 'La Reine !' : 'Embuscade !'} ${chain ? 'Fais les quatre gestes, chacun quand son cercle se ferme. Puis regarde.' : 'Regarde le frelon : frappe quand le cercle se ferme sur lui.'}`, e.wave > 1 ? 2 : 4); beep(70, 0.9, 0.25, 0, 'sawtooth', 1.4); staged?.wave(); }
  if (type === 'saisie') for (const b of e.beats) beep(990, 0.045, 0.16, (b.at - state.clock) / 1000);
  if (type === 'cercle') beep(990, 0.045, 0.16, (e.at - state.clock) / 1000);
  if (type === 'arme') staged?.begin(e.blow, e.at, e.dir ?? 1);
  if (type === 'final') staged?.free.final(e.at);
  if (type === 'coup') { staged?.free.coup(e); if (!chain) say(e.got === 'esquive' ? 'Esquivé' : e.reason ? 'Bloqué' : e.result === 'parfait' ? 'Parfait' : 'Bien', !e.reason); }
  if (type === 'rafale') { staged?.free.rafale(e); if (staged?.state.mark) { const [x, y] = staged.state.mark; hud.say('Rafale', [x, y + 24], true); } }
  if (type === 'manque') { staged?.free.manque(e); if (!chain) say(e.reason === 'geste' ? 'Il fallait esquiver' : e.err === null ? 'Raté' : e.err < 0 ? 'Trop tôt' : 'Trop tard', false); }
  if (type === 'salve') staged?.volley(); if (type === 'grace') staged?.grace(); if (type === 'abattu') staged?.fell(f);
  if (type === 'fin') setTimeout(() => { if (state.fight === f) endFight(); }, 1100);
}
const hurt = (loss) => { if (loss) state.hurt = 1; beep(150, 0.25, 0.3, 0, 'square', 0.5); };
function startFight() {
  wake(); hornets.hide(); $('card').hidden = true; state.clock = 0; state.last = performance.now(); state.orbit = 0;
  const style = state.style = options.style, Rules = { rythme: Fight, enchaine: ChainFight, gestes: StanceFight }[style]; state.read = Object.fromEntries(BLOWS.map((k) => [k, 0])); state.dim = state.track = 0;
  const f = state.fight = new Rules({ ...rules }, state.energy, onFight, state.rnd); if (style !== 'rythme') { f.busy = () => recogniser.busy(state.clock); f.calm = options.calm; f.foe = () => duel.on && duel.foe(); }
  if (options.staging === 'duel' || style !== 'rythme') enterDuel(); fights.push({ fight: f, style, read: state.read, hand: options.hand, anywhere: options.anywhere, staging: options.staging, calm: options.calm, from: state.energy }); layout();
}
function endFight() {
  const f = state.fight; if (!f) return; state.energy = f.energy; state.fight = null; if (duel.on) leaveDuel();
  const s = touchStats(f.log), at150 = s.within.find((q) => q.ms === 150);
  if (f.outcome === 'couchee') goToBed();
  const title = { gagnee: 'Embuscade gagnée', perdue: 'Embuscade perdue', couchee: 'Plus d’énergie. Elle se couche en plein jour.', quittee: 'Combat quitté : il est perdu' }[f.outcome ?? 'quittee'];
  card(title, [`${f.hits} réussis, dont ${f.perfects} parfaits. ${f.misses} manqués. Meilleur combo : ${f.best}. Score : ${f.score}.`, `Énergie : ${f.lost ? `−${f.lost}, il en reste ${f.energy}` : `intacte, ${f.energy}`}.`,
    ...(state.style === 'rythme' ? [] : [`${readLine(state.read)}. ${judged(tally(f, state.read))}.`]), s.n ? `Ton retard médian : ${signed(s.median)}. ${Math.round(at150.raw * 100)} % de tes touchers sont à moins de 150 ms ; ${Math.round(at150.centred * 100)} % si on compense ce retard.` : 'Aucun toucher mesuré.'],
  ...(f.energy > 0 ? ['Rejouer', startFight] : ['Réveil du lendemain', wakeUp]));
}
function card(title, lines, label, action) {
  $('card').querySelector('h2').textContent = title; $('card-text').replaceChildren(...lines.map((t) => Object.assign(document.createElement('p'), { textContent: t })));
  $('card-main').textContent = label; $('card-main').onclick = action; $('card').hidden = false; layout();
}
function goToBed() { // the nearest spot with nothing on it and no lavender in it
  const { x, z } = state.anchor, bare = (a, b) => [-3, 0, 3].every((i) => [-3, 0, 3].every((j) => floorAt(a + i, b + j) === world.ground.height(a + i, b + j))) && !world.tile.crops.some((c) => c.code === 'LAV' && inside(c.rings, a, b));
  let to = [x, z]; for (let r = 4, a = 0; r < 160; a += 0.7, r += 0.35) { const q = [clamp(x + Math.cos(a) * r, -960, 960), clamp(z + Math.sin(a) * r, -460, 460)]; if (bare(...q)) { to = q; break; } }
  state.bed = { from: state.anchor.clone(), to: new THREE.Vector3(to[0], world.ground.height(...to) + bee.footing, to[1]), k: 0 };
}
function wakeUp() { state.energy = 100; state.bed = null; state.travelled = START; state.look = null; $('card').hidden = true; layout(); note('Le lendemain matin : énergie 100.'); }

/* ---------- free flight ---------- */
const floorAt = (x, z) => { const { tops, ground } = world, i = Math.round((x + tops.w / 2) / 4), j = Math.round((z + tops.d / 2) / 4); return Math.max(ground.height(x, z), tops.y[clamp(j, 0, tops.rows - 1) * tops.cols + clamp(i, 0, tops.cols - 1)]); };
function setScheme(name) {
  options.scheme = name; for (const b of $('schemes').children) b.setAttribute('aria-pressed', b.dataset.scheme === name);
  const at = world.flight.at(START, new THREE.Vector3()), to = course.hoops[0].userData.home; // she starts facing the first hoop
  self = createPilot(at.x, at.y, at.z, Math.atan2(to.x - at.x, to.z - at.z)); state.orbit = 0; state.look = null;
  order = name === 'manette' ? { turn: 0, climb: 0 } : name === 'glisser' ? { yaw: self.yaw, pitch: 0 } : { goal: null };
  course.next = 0; course.time = 0; course.touches = 0; course.hoops.forEach((h, i) => { h.visible = true; h.material = i ? course.dim : course.bright; });
  note({ manette: 'Pose le pouce et penche : côtés pour tourner, haut pour monter.', glisser: 'Glisse le doigt : elle part où tu la tournes, et garde le cap.', toucher: 'Touche un lieu : elle y va. Touche le ciel pour monter. Glisse pour regarder autour.' }[name], 7);
}
function buildCourse() { // five hoops along the loop, swung left and right, up and down, so that the three ways can be timed on the same course
  const paint = (colour, glow, more) => new THREE.MeshLambertMaterial({ color: colour, emissive: colour, emissiveIntensity: glow, ...more }), bright = paint('#ffc53d', 0.7), dim = paint('#fff6e0', 0.35, { transparent: true, opacity: 0.55 }), shape = new THREE.TorusGeometry(3.4, 0.26, 8, 30), a = new THREE.Vector3(), b = new THREE.Vector3();
  const hoops = [[7, 1], [-10, 6], [9, -1], [-6, 9], [0, 1]].map(([side, up], i) => {
    const m = new THREE.Mesh(shape, dim), s = START + 48 + i * 46; world.flight.at(s, a); world.flight.at(s + 6, b); b.sub(a).setY(0).normalize();
    m.position.set(a.x + b.z * side, a.y + up, a.z - b.x * side); m.position.y = Math.max(m.position.y, floorAt(m.position.x, m.position.z) + 4.5); m.lookAt(m.position.x + b.x, m.position.y, m.position.z + b.z); m.visible = false; m.userData.home = m.position.clone(); world.scene.add(m); return m;
  });
  return { hoops, bright, dim, next: 0, time: 0, touches: 0 };
}
const q3 = new THREE.Vector3();
function fly(dt) {
  if (options.scheme === 'manette') { const s = touch.stick; Object.assign(order, s ? { turn: soft(s.dx), climb: soft(-s.dy) } : { turn: 0, climb: 0 }); }
  pilot(self, order, dt, { floor: floorAt, w: world.tile.w, d: world.tile.d, speed: options.speed });
  const f = flights[options.scheme]; f.seconds += dt;
  if (course.next < course.hoops.length) {
    if (course.touches) course.time += dt; // the clock starts with the first touch
    const hoop = course.hoops[course.next];
    if (hoop.position.distanceTo(q3.set(self.x, self.y, self.z)) < 3.9) {
      hoop.visible = false; course.next++; beep(880, 0.15, 0.2, 0, 'triangle', 1.5);
      if (course.next < course.hoops.length) course.hoops[course.next].material = course.bright;
      else { f.runs.push({ seconds: course.time, touches: course.touches, speed: options.speed }); note(`Parcours fini en ${course.time.toFixed(1).replace('.', ',')} s. Touche un pilotage pour recommencer.`, 0); }
    }
  }
}
const soft = (v) => { const k = clamp(Math.abs(v) / REACH, 0, 1); return Math.sign(v) * Math.max(0, (k - DEAD) / (1 - DEAD)) ** 1.4; };
function goalAt(x, y) { // marches along the ray of the finger until the ground; the sky gives a place high in that direction
  const from = camera.position, dir = new THREE.Vector3((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(camera).sub(from).normalize(), at = new THREE.Vector3();
  let t = 4; for (; t < 260; t += 1) { at.copy(from).addScaledVector(dir, t); if (at.y < floorAt(at.x, at.z)) break; }
  if (t >= 260) at.copy(from).addScaledVector(dir, 70);
  at.x = clamp(at.x, MARGIN - world.tile.w / 2, world.tile.w / 2 - MARGIN); at.z = clamp(at.z, MARGIN - world.tile.d / 2, world.tile.d / 2 - MARGIN);
  return { x: at.x, y: Math.max(at.y, floorAt(at.x, at.z) + 2.2), z: at.z };
}

/* ---------- bee and camera ---------- */
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion();
const p0 = V(), p1 = V(), p2 = V(), forward = V(), ahead = V(), offset = V(), target = V(), side = V(), UP = new THREE.Vector3(0, 1, 0), ZERO = V(), heading = Q(), lean = Q(), Z = new THREE.Vector3(0, 0, 1), m4 = new THREE.Matrix4(), e3 = new THREE.Euler();
const origin = V(), pathway = V();
function enterDuel() { // the duel takes the bee and the camera where they are, so nothing jumps
  const { flight } = world; flight.at(state.travelled, pathway); origin.copy(pathway).setY(pathway.y + state.lift); const at = bee.group.position.clone().sub(origin), eyeAt = camera.position.clone().sub(origin), away = eyeAt.clone().sub(at), zoom = away.length();
  duel.start(state.fight, { bee: at, psi: Math.atan2(away.x, away.z), zoom, pitch: Math.asin(away.y / zoom), shift: state.view.shift }, state.style === 'rythme' ? null : state.style); state.easing = 1; state.from.copy(camera.quaternion);
}
function leaveDuel() { // hands both back to the route camera
  const { flight } = world; flight.at(state.travelled, pathway); flight.at(state.travelled + 6, forward); forward.sub(pathway).normalize(); state.drift.copy(bee.group.position).sub(pathway).y -= state.lift;
  heading.setFromRotationMatrix(m4.lookAt(forward, ZERO, UP)); state.look = heading.clone(); const v = camera.position.clone().sub(bee.group.position), zoom = v.length(); v.applyQuaternion(heading.clone().invert());
  Object.assign(state.view, { zoom, yaw: Math.atan2(v.x, -v.z), pitch: Math.asin(clamp(v.y / zoom, -1, 1)), shift: duel.state.shift }); state.from.copy(camera.quaternion); state.easing = 1; duel.stop(); hornets.hide(); camera.fov = innerWidth < innerHeight ? 60 : 46;
}
function follow(dt) {
  if (duel.on) {
    state.travelled += dt * FIGHT_SPEED; world.flight.at(state.travelled, pathway); state.lift += (LIFT.duel - state.lift) * ease(1.6, dt); origin.copy(pathway).setY(pathway.y + state.lift);
    bee.group.position.copy(duel.update(dt, state.fight?.stage ?? state.clock, origin)).add(origin); state.anchor.copy(bee.group.position); if (state.easing > 0) soften(dt); return;
  }
  let roll = 0, pose, wanted = VIEWS.route;
  if (state.mode === 'vol') {
    fly(dt); p0.set(self.x, self.y, self.z); forward.set(Math.sin(self.yaw) * Math.cos(self.pitch), Math.sin(self.pitch), Math.cos(self.yaw) * Math.cos(self.pitch));
    roll = clamp(self.turn * 0.4, -0.8, 0.8); wanted = VIEWS.vol; if (self.pace < 1.2) pose = 'surplace';
  } else if (state.bed) {
    const b = state.bed; b.k = Math.min(1, b.k + dt / 3); p0.lerpVectors(b.from, b.to, b.k * b.k * (3 - 2 * b.k)); forward.subVectors(b.to, b.from).setY(0); if (forward.lengthSq() < 0.01) forward.set(0, 0, 1); forward.normalize(); wanted = VIEWS.dodo; pose = b.k < 0.92 ? 'surplace' : 'sommeil';
  } else {
    state.travelled += dt * (state.fight ? FIGHT_SPEED : CRUISE); const { flight } = world, s = state.travelled;
    flight.at(s, p0); flight.at(s + 6, p1); flight.at(s + 18, p2); forward.subVectors(p1, p0).normalize(); ahead.subVectors(p2, p1).normalize();
    roll = clamp(Math.atan2(forward.z * ahead.x - forward.x * ahead.z, forward.x * ahead.x + forward.z * ahead.z) * 2.6, -0.8, 0.8); // positive to the left
    state.lift += ((state.fight ? LIFT.fixe : 0) - state.lift) * ease(1.6, dt); p0.y += state.lift; state.drift.multiplyScalar(Math.exp(-dt * 2)); p0.add(state.drift);
    if (state.fight) { state.weave += dt; side.set(forward.z, 0, -forward.x); p0.addScaledVector(side, 0.35 * Math.sin(state.weave * 1.1)); p0.y += 0.15 * Math.sin(state.weave * 1.7); wanted = VIEWS.combat; roll *= 0.4; }
    state.strike = Math.max(0, state.strike - dt); if (state.strike) { pose = 'frappe'; p0.addScaledVector(forward, 0.5 * Math.sin((Math.PI * state.strike) / 0.22)); p0.y -= 0.4 * Math.sin((Math.PI * state.strike) / 0.22); }
  }
  heading.setFromRotationMatrix(m4.lookAt(forward, ZERO, UP)); // the body follows the path; the lean belongs to the pose
  if (!state.look) { bee.group.quaternion.copy(heading); state.look = heading.clone(); }
  bee.group.quaternion.slerp(heading, ease(state.mode === 'vol' ? 12 : 5, dt)); bee.group.position.copy(p0); state.anchor.copy(p0); bee.update(dt, roll, pose);

  const c = state.view; for (const k in c) c[k] += (wanted[k] + (k === 'yaw' ? state.orbit : k === 'pitch' ? state.tilt : 0) - c[k]) * ease(k === 'yaw' || k === 'pitch' ? 9 : 2.5, dt);
  if (!touch.drag && state.mode === 'embuscade') { state.orbit *= Math.exp(-dt * 0.3); state.tilt *= Math.exp(-dt * 0.3); }
  state.look.slerp(lean.setFromAxisAngle(Z, -roll).premultiply(heading), ease(state.mode === 'vol' ? 4 : 2.2, dt));
  e3.setFromQuaternion(state.look, 'YXZ'); lean.setFromEuler(e3.set(e3.x * 0.35, e3.y, e3.z * 0.3)); // the view takes the heading fully, the pitch and the lean only partly
  offset.set(Math.sin(c.yaw) * Math.cos(c.pitch), Math.sin(c.pitch), -Math.cos(c.yaw) * Math.cos(c.pitch)).multiplyScalar(c.zoom).applyQuaternion(lean);
  target.copy(p0).add(p1.set(0, 0.3 + c.zoom * 0.04, 0.8 * Math.max(0, Math.cos(c.yaw))).applyQuaternion(lean));
  camera.position.copy(p0).add(offset); camera.position.y = Math.max(camera.position.y, world.ground.height(camera.position.x, camera.position.z) + 1.6);
  camera.up.copy(UP).applyQuaternion(lean); camera.lookAt(target); if (state.easing > 0) soften(dt); camera.updateMatrixWorld();
  camera.setViewOffset(innerWidth, innerHeight, 0, innerHeight * (c.shift + ($('panel').hidden || innerWidth >= 800 ? 0 : 0.26)), innerWidth, innerHeight);
}

/** Turns the lens from where it looked when the framing changed hands. */
function soften(dt) { state.easing = Math.max(0, state.easing - dt / 0.8); const k = state.easing; camera.quaternion.slerp(state.from, k * k * (3 - 2 * k)); camera.updateMatrixWorld(); }

/* ---------- frame ---------- */
let images = 0, since = performance.now(), info = {};
function frame() { const now = performance.now(), gap = now - state.last; state.last = now; advance(gap); if (now - since > 1000) { $('chip-fps').textContent = `${Math.round((images * 1000) / (now - since))} i/s`; images = 0; since = now; } }
function advance(gap) { // one picture, `gap` ms after the last one; outils/essai.mjs calls it by hand to stop on a given picture
  const real = Math.min(gap / 1000, 0.1), f = state.fight; state.clock += Math.min(gap, 250); if (f && !f.outcome) f.advance(state.clock); else if (f?.stage) { f.speed = 1; f.stage += Math.min(gap, 250); } // a hidden page stops the fight's clock
  const dt = real * (f?.speed ?? 1); // slow motion of the bodies, the landscape and the camera; never of the beats
  follow(dt); if (!duel.on) hornets.update(dt, camera, ray, bee.group.position, f?.foes ?? [], f?.queen);
  world.update(dt, camera, state.anchor); renderer.render(world.scene, camera);
  const { drawCalls, triangles } = renderer.info.render; info = { drawCalls, triangles }; // read right after render(): the counters restart at the next frame
  draw(f, real);
  if (gap < 1000) { const k = f ? `combat, ${STYLES[state.style]}, mise en scène ${duel.on ? 'duel' : 'fixe'}` : state.mode === 'vol' ? `vol, ${options.scheme}` : 'croisière'; (rates[k] ??= new FrameStats()).push(gap); }
  images++;
}
let shown = '';
function draw(f, dt) {
  hud.clear(); const chain = !!f && state.style === 'enchaine', input = chain && f.phase === 'saisie' && !f.outcome, go = options.calm ? 1 : ease(9, dt); state.dim += ((input ? 0.34 : 0) - state.dim) * go; state.track += ((input ? 1 : 0) - state.track) * go;
  if (duel.on && f && !f.outcome) duel.overlay(slot); if (chain) { hud.dim(state.dim); hud.track(f.beats, f.marks, state.clock, rules.lag, f.T, state.track); } document.body.classList.toggle('lecture', chain && f.phase === 'lecture');
  if (f && state.style === 'rythme') for (const z of [...f.zones].reverse()) hud.zone(z, slot(z.place), z.at + rules.lag - state.clock, f.T); // the oldest on top
  if (touch.stick && state.mode === 'vol' && options.scheme === 'manette') { const { x, y, dx, dy } = touch.stick, k = Math.min(1, REACH / (Math.hypot(dx, dy) || 1)); hud.stick([x, y], [dx * k, dy * k], REACH); }
  if (state.mode === 'vol') {
    const hoop = course.hoops[course.next];
    if (hoop) { const s = onScreen(hoop.position), [bx, by] = beeOnScreen(), out = s.behind || s.x < 30 || s.x > innerWidth - 30 || s.y < 90 || s.y > innerHeight - 100; if (out) hud.arrow([bx, by], s.behind ? (s.x > innerWidth / 2 ? Math.PI : 0) : Math.atan2(s.y - by, s.x - bx)); }
    if (order.goal) { const s = onScreen(q3.set(order.goal.x, order.goal.y, order.goal.z)); if (!s.behind) hud.mark([s.x, s.y]); }
  }
  hud.fade(dt); state.hurt *= Math.exp(-dt * 5); $('hurt').style.opacity = state.hurt.toFixed(2);
  const energy = f?.energy ?? state.energy, text = state.mode === 'vol' ? `${energy}|${course.next}|${course.time.toFixed(1)}` : `${energy}|${f?.combo}|${f?.wave}|${f?.score}`; if (text === shown) return; shown = text;
  $('energy').firstElementChild.style.transform = `scaleX(${energy / 100})`; $('energy').lastElementChild.textContent = `Énergie ${Math.round(energy)}`; $('energy').classList.toggle('low', energy <= 25); $('energy').setAttribute('aria-valuenow', Math.round(energy));
  $('combo').hidden = !f && state.mode !== 'vol'; const small = document.createElement('small');
  if (f) { small.textContent = `Score ${f.score}, multiplié par ${f.multiplier.toFixed(1).replace('.', ',')}`; $('combo').replaceChildren(f.combo > 1 ? `Combo ${f.combo}` : f.queen ? 'La Reine' : `Vague ${f.wave} sur ${WAVES}`, small); }
  else if (state.mode === 'vol') { small.textContent = `Anneau ${Math.min(course.next + 1, 5)} sur 5, ${course.time.toFixed(1).replace('.', ',')} s`; $('combo').replaceChildren(small); }
}
function resize() {
  const w = innerWidth, h = innerHeight; if (!w || !h) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, Math.sqrt(PIXEL_BUDGET / (w * h)))); renderer.setSize(w, h, false); hud.resize(w, h, Math.min(devicePixelRatio || 1, 2));
  camera.aspect = w / h; camera.fov = w < h ? 60 : 46; camera.updateProjectionMatrix();
}

/* ---------- touch ---------- */
const touch = { id: null, stick: null, drag: false, moved: 0, x: 0, y: 0 };
function strikeAt(e) {
  const f = state.fight, handler = performance.now() - e.timeStamp, t = state.clock + clamp(e.timeStamp - state.last, -250, 250); if (f.outcome) return; // the moment of the touch, not of its handling
  const far = ({ place }) => { const [x, y] = slot(place); return Math.hypot(e.clientX - x, e.clientY - y); };
  const places = [...f.zones, ...f.log.slice(-2).filter((q) => q.result === 'sans toucher')].sort((a, b) => far(a) - far(b)), best = places[0], px = best ? Math.round(far(best)) : undefined;
  if (!options.anywhere && (!best || px > FINGER)) { if (f.zones.length) f.aside++; return; }
  const oldest = f.zones.reduce((a, b) => (!a || b.at < a.at ? b : a), null);
  f.tap(t, options.anywhere ? null : best.place, { handler, px: options.anywhere && oldest ? Math.round(far(oldest)) : px });
}
/* The two modes of pass 3: one thumb, anywhere on the stage. */
const recogniser = createRecogniser(() => [innerWidth, innerHeight]); let thumb = null;
function gesture(g) {
  const f = state.fight; if (!f || f.outcome || (state.style === 'enchaine' && f.phase !== 'saisie')) return;
  state.read[g.kind]++; if (g.kind === 'rafale') state.read.direct -= 2; if (!options.calm && g.from) hud.read(g); f.gesture(g);
}
function follows(e, type) {
  if (type === 'down') { if (thumb !== null && thumb !== e.pointerId) return; thumb = e.pointerId; try { e.target.setPointerCapture(e.pointerId); } catch { /* the pointer may already be gone */ } } if (e.pointerId !== thumb) return; if (type !== 'move' && type !== 'down') thumb = null;
  const t = state.clock + clamp(e.timeStamp - state.last, -250, 250), g = recogniser.feed({ t: type === 'cancel' ? Infinity : t, x: e.clientX, y: e.clientY, type: type === 'cancel' ? 'up' : type }); // the moment of the touch, not of its handling
  if (!options.calm && type !== 'cancel') hud.thumb([e.clientX, e.clientY], type === 'down'); if (g) gesture(g);
}
const byHand = () => state.fight && state.style !== 'rythme';
function bindTouch(el) {
  for (const type of ['down', 'move', 'up', 'cancel']) el.addEventListener(`pointer${type}`, (e) => { if (byHand() || (type !== 'down' && e.pointerId === thumb)) follows(e, type); });
  el.addEventListener('pointerdown', (e) => {
    if (byHand()) return; if (state.fight) { strikeAt(e); return; } if (touch.id !== null) return;
    try { el.setPointerCapture(e.pointerId); } catch { /* the pointer may already be gone */ }
    Object.assign(touch, { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, drag: true, stick: { x: e.clientX, y: e.clientY, dx: 0, dy: 0 } });
    if (state.mode === 'vol') { wake(); flights[options.scheme].touches++; course.touches++; }
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== touch.id || state.fight) return; const dx = e.clientX - touch.x, dy = e.clientY - touch.y; touch.x = e.clientX; touch.y = e.clientY; touch.moved += Math.hypot(dx, dy); touch.stick.dx += dx; touch.stick.dy += dy;
    if (state.mode === 'vol' && options.scheme === 'glisser') { order.yaw -= dx * DRAG; order.pitch = clamp(order.pitch - dy * DRAG, -1, 1); }
    else if (state.mode === 'embuscade' || options.scheme === 'toucher') { state.orbit -= dx * 0.0065; state.tilt = clamp(state.tilt + dy * 0.005, -0.4, 1.1); }
  });
  const end = (e) => { if (e.pointerId !== touch.id) return; if (e.type === 'pointerup' && touch.moved < 10 && state.mode === 'vol' && options.scheme === 'toucher') order.goal = goalAt(e.clientX, e.clientY); Object.assign(touch, { id: null, stick: null, drag: false }); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}
const KEYS = { Space: 'direct', ArrowUp: 'uppercut', ArrowDown: 'pique', ArrowLeft: 'balayage', ArrowRight: 'balayage' }, spaces = [];
addEventListener('keydown', (e) => { // Space is a tap and three of them a rafale; the arrows are the swipes
  if (!byHand() || !KEYS[e.code] || e.repeat || e.target.closest('input, textarea')) return; e.preventDefault(); const t = state.clock + clamp(e.timeStamp - state.last, -250, 250);
  if (e.code !== 'Space') { spaces.length = 0; gesture({ kind: KEYS[e.code], t, end: t, dir: e.code === 'ArrowLeft' ? -1 : 1 }); return; }
  while (spaces.length && t - spaces[0] > RUN) spaces.shift(); spaces.push(t); if (spaces.length < 3) gesture({ kind: 'direct', t, end: t }); else { const [a, b] = spaces; spaces.length = 0; gesture({ kind: 'rafale', t: a, taps: [a, b], third: t, end: t }); }
});
addEventListener('keydown', (e) => { if (e.code === 'Space' && state.fight && !byHand() && !e.repeat) { e.preventDefault(); const f = state.fight; if (!f.outcome) f.tap(state.clock + clamp(e.timeStamp - state.last, -250, 250), null, { handler: performance.now() - e.timeStamp }); } });

/* ---------- controls ---------- */
const ms = (v) => `${v} ms`, FIELDS = [ // [key, label, choices] or [key, label, min, max, step, unit]
  ['style', 'Mode de combat', Object.entries(STYLES), options],
  ['foe', 'Adversaire', [['frelons', 'Frelons'], ['reine', 'La Reine']]],
  ['command', 'Commande', [['rythme', 'Rythme'], ['tempo-large', 'Tempo large'], ['sans-chrono', 'Sans chrono']]],
  ['staging', 'Mise en scène (mode Rythme)', [['duel', 'Duel'], ['fixe', 'Fixe']], options],
  ['hand', 'Zones sous le pouce (mode Rythme)', [['gauche', 'Gauche'], ['deux', 'Les deux'], ['droit', 'Droit']], options],
  ['tolerance', 'Tolérance, avant et après', 50, 350, 10, ms], ['lag', 'Compensation du retard', -100, 250, 5, ms],
  ['first', 'Resserrement, première vague', 500, 2500, 50, ms], ['last', 'Resserrement, quatrième vague', 400, 2500, 50, ms], ['queen', 'Resserrement, Reine', 400, 2500, 50, ms],
  ['pass', 'Battements par passe (duel, mode Rythme)', 3, 6, 1, String, options],
  ['zones', 'Cercles à la fois, au plus', 1, 3, 1, String], ['pause', 'Pause entre deux cercles', 0, 2500, 50, ms], ['perWave', 'Cercles par vague', 5, 30, 1, String], ['health', 'Coups pour abattre un frelon', 1, 10, 1, String],
  ['damage', 'Énergie perdue par coup reçu', 1, 20, 1, String], ['cap', 'Perte maximale par combat', 10, 100, 5, String], ['energy', 'Énergie maintenant', 1, 100, 1, String, state], ['speed', 'Vitesse en vol libre', 4, 20, 1, (v) => `${v} m/s`, options],
];
const make = (tag, props, ...children) => { const el = Object.assign(document.createElement(tag), props); el.append(...children); return el; };
function buildFields() {
  $('fields').replaceChildren(...FIELDS.map(([key, label, a, b, c, d, e]) => {
    if (Array.isArray(a)) { const store = b ?? rules; return make('fieldset', {}, make('legend', { textContent: label }), ...a.map(([value, name]) => make('label', {}, make('input', { type: 'radio', name: key, id: `${key}-${value}`, checked: store[key] === value, onchange: () => { store[key] = value; layout(); } }), make('span', { textContent: name })))); }
    const store = e ?? rules, out = make('output', { textContent: d(Math.round(store[key])) }), input = make('input', { type: 'range', id: key, min: a, max: b, step: c, oninput: () => { store[key] = +input.value; out.textContent = d(store[key]); if (key === 'energy') { state.bed = null; layout(); } } }); input.value = store[key];
    return make('label', { className: 'field' }, make('span', { textContent: label }), out, input);
  }));
}
function layout() {
  const c = document.body.classList; c.toggle('fight', !!state.fight); c.toggle('duel', duel.on); c.toggle('libre', !!byHand()); c.toggle('gestes', state.style === 'gestes'); c.toggle('vol', state.mode === 'vol'); c.toggle('carded', !$('card').hidden);
  $('leave').hidden = !state.fight; $('schemes').hidden = state.mode !== 'vol'; $('styles').hidden = state.mode !== 'embuscade' || !!state.fight || state.energy <= 0; for (const b of $('styles').children) b.setAttribute('aria-pressed', b.dataset.style === options.style); for (const m of ['embuscade', 'vol']) $(`mode-${m}`).setAttribute('aria-pressed', state.mode === m);
  course.hoops.forEach((h, i) => { h.visible = state.mode === 'vol' && i >= course.next; });
  $('go').textContent = state.energy > 0 ? 'Lancer l’embuscade' : 'Réveil du lendemain';
  if (state.mode === 'embuscade' && !state.fight && $('card').hidden) note(state.energy > 0 ? `Énergie ${state.energy}. Ce combat peut en coûter jusqu’à ${Math.min(rules.cap, state.energy)}.` : 'Elle dort. Plus d’énergie jusqu’au Réveil.', 0);
}
function setMode(mode) { state.mode = mode; $('card').hidden = true; state.orbit = state.tilt = 0; state.look = null; if (mode === 'vol') setScheme(options.scheme); layout(); }
function togglePanel(open) { $('panel').hidden = !open; if (open) { buildFields(); $('totals').replaceChildren(...totals().map((t) => make('p', { textContent: t }))); } document.body.classList.toggle('panel-open', open); $('toggle-panel').setAttribute('aria-expanded', open); $('toggle-panel').textContent = open ? 'Fermer' : 'Réglages'; if (!open) layout(); }
$('go').onclick = () => (state.energy > 0 ? startFight() : wakeUp());
$('leave').onclick = endFight;
$('card-close').onclick = () => { $('card').hidden = true; layout(); };
$('mode-embuscade').onclick = () => { togglePanel(false); setMode('embuscade'); }; $('mode-vol').onclick = () => { togglePanel(false); setMode('vol'); };
$('toggle-panel').onclick = () => togglePanel($('panel').hidden);
for (const b of $('schemes').children) b.onclick = () => setScheme(b.dataset.scheme);
for (const b of $('styles').children) b.onclick = () => { options.style = b.dataset.style; layout(); };
$('calm').checked = options.calm; for (const id of ['anywhere', 'sound', 'calm', 'hints']) $(id).onchange = (e) => { options[id] = e.target.checked; };
$('defaults').onclick = () => { Object.assign(rules, DEFAULTS); buildFields(); $('status').textContent = 'Valeurs du document de règles.'; };
$('use-lag').onclick = () => { // each error was measured with the setting of its own fight
  const errs = fights.flatMap(({ fight: f }) => f.log.filter((q) => q.err !== null).map((q) => ({ ...q, err: q.err + f.rules.lag }))), s = touchStats(errs); if (s.n < 10) { $('status').textContent = 'Il faut au moins dix touchers mesurés : joue une embuscade.'; return; }
  rules.lag = clamp(Math.round(s.median / 5) * 5, -100, 250); buildFields(); $('status').textContent = `Retard médian de ${s.n} touchers : ${signed(s.median)}. Compensé à la prochaine embuscade.`;
};

/* ---------- report ---------- */
const readLine = (read) => `Gestes lus : ${BLOWS.map((k) => `${GESTURES[k]} ${read[k]}`).join(', ')}`;
const judged = (c) => `Parfait ${c.perfect}, Bien ${c.good}, Raté ${c.bad} : mauvais instant ${c.instant}, mauvais geste ${c.wrong} ; bloqué ${c.blocked} (compté Bien, sans dégât)`;
/** One line per mode played, all its ambushes together. */
function totals() {
  return Object.keys(STYLES).flatMap((style) => {
    const all = fights.filter((q) => q.style === style).map((q) => tally(q.fight, q.read)); if (!all.length) return []; const add = (pick) => all.reduce((n, q) => n + pick(q), 0), sum = Object.fromEntries(['beats', 'exchanges', 'perfect', 'good', 'bad', 'instant', 'wrong', 'blocked'].map((k) => [k, add((q) => q[k])])), read = Object.fromEntries(BLOWS.map((k) => [k, add((q) => q.read[k])]));
    return [`[${STYLES[style]}] Total : ${all.length} embuscade${all.length > 1 ? 's' : ''}, ${style === 'enchaine' ? `${sum.exchanges} échanges, ` : ''}${sum.beats} battements. ${style === 'rythme' ? '' : `${readLine(read)}. `}${judged(sum)}.`];
  });
}
function describe(entry, i) {
  const { fight: f, style, read, from, calm } = entry, tag = (lines) => lines.map((t) => `[${STYLES[style]}] ${t}`).join('\n'); if (style === 'rythme') return tag(plain(entry, i));
  const s = touchStats(f.log), r = f.rules, c = tally(f, read), chain = style === 'enchaine';
  return tag([`— Embuscade ${i + 1} : ${{ gagnee: 'gagnée', perdue: 'perdue', couchee: 'couchée', null: 'quittée ou en cours' }[f.outcome]}`,
    `Réglages : ${r.foe}, ${r.command}, tolérance ${r.tolerance} ms, retard compensé ${r.lag} ms, resserrement ${r.foe === 'reine' ? r.queen : `${r.first} à ${r.last}`} ms, ${r.perWave} par vague, ${r.health} coups par frelon, dégâts ${r.damage}, plafond ${r.cap}${chain ? '' : `, aides ${options.hints ? 'affichées' : 'cachées'}`}${calm ? ', moins de mouvement' : ''}`,
    `${chain ? `${c.exchanges} échanges, ` : ''}${c.beats} battements. ${readLine(c.read)}`, judged(c),
    `Meilleur combo ${f.best}, score ${f.score}, énergie ${from} → ${f.energy}, durée ${(f.t / 1000).toFixed(0)} s`,
    `Touchers mesurés ${s.n} : retard médian ${signed(s.median)}, dispersion médiane ${Math.round(s.spread)} ms, instant pris quand le doigt se pose`,
    `n° | vague | ${chain ? 'demandé' : 'posture'} | lu | écart | issue | raison | combo | énergie`, ...f.log.map((q) => `${q.n} | ${q.wave} | ${chain ? GESTURES[q.wanted] : q.stance} | ${GESTURES[q.gesture] ?? '–'} | ${q.err === null ? '–' : signed(q.err)} | ${q.got === 'esquive' ? `esquive, ${q.result}` : q.result} | ${{ instant: 'mauvais instant', geste: 'mauvais geste', 'bloqué': 'bloqué' }[q.reason] ?? '–'} | ${q.combo} | ${q.energy}`)]);
}
function plain({ fight: f, hand, anywhere, from, staging, calm }, i) {
  const s = touchStats(f.log), r = f.rules, pc = (v) => `${Math.round(v * 100)} %`;
  return [`— Embuscade ${i + 1} : ${{ gagnee: 'gagnée', perdue: 'perdue', couchee: 'couchée', null: 'quittée ou en cours' }[f.outcome]}`,
    `Réglages : ${r.foe}, ${r.command}, tolérance ${r.tolerance} ms, retard compensé ${r.lag} ms, resserrement ${r.foe === 'reine' ? r.queen : `${r.first} à ${r.last}`} ms, ${r.zones} cercles au plus, pause ${r.pause} ms, ${r.perWave} par vague, ${r.health} coups par frelon, dégâts ${r.damage}, plafond ${r.cap}, pouce ${hand}, ${anywhere ? 'toucher n’importe où' : 'toucher la zone'}, mise en scène ${staging}${calm ? ', moins de mouvement' : ''}`,
    `Réussis ${f.hits} (parfaits ${f.perfects}), manqués ${f.misses} (dont sans toucher ${s.untouched}), à côté d’une zone ${f.aside}, meilleur combo ${f.best}, score ${f.score}, énergie ${from} → ${f.energy}, durée ${(f.t / 1000).toFixed(0)} s`,
    `Touchers mesurés ${s.n} : retard médian ${signed(s.median)}, dispersion médiane ${Math.round(s.spread)} ms, doigt à ${Math.round(s.reach)} px du centre, événement traité en ${s.handler.toFixed(1)} ms`,
    `Part à moins de : ${s.within.map((q) => `${q.ms} ms ${pc(q.raw)} (${pc(q.centred)} sans le retard)`).join(', ')}`,
    'n° | vague | zone | écart | issue | combo | énergie | doigt', ...f.log.map((q) => `${q.n} | ${q.wave} | ${q.kind} ${q.place} | ${q.err === null ? '–' : signed(q.err)} | ${q.result} | ${q.combo} | ${q.energy} | ${q.px ?? '–'} px`)];
}
const report = () => ['Hyperbzz, essai E9 : combat et vol libre', `Appareil : ${navigator.userAgent}`, `Moteur : ${engine}. Écran : ${innerWidth} × ${innerHeight}, densité ${devicePixelRatio}, image de ${((renderer.domElement.width * renderer.domElement.height) / 1e6).toFixed(2)} Mpx`,
  `Son : retard annoncé ${audio ? `${Math.round(((audio.outputLatency || 0) + (audio.baseLatency || 0)) * 1000)} ms` : 'inconnu, son pas lancé'}`, 'Le retard mesuré réunit l’écran, le doigt et le joueur : une page ne peut pas les séparer.',
  ...Object.entries(rates).map(([k, s]) => `Cadence, ${k} : ${s.line()}`),
  ...Object.entries(flights).map(([k, f]) => `Vol, ${k} : ${f.seconds.toFixed(0)} s, ${f.touches} touchers ; parcours ${f.runs.map((r) => `${r.seconds.toFixed(1)} s en ${r.touches} touchers à ${r.speed} m/s`).join(', ') || 'pas fini'}`),
  ...fights.map(describe), ...totals()].join('\n');
$('copy').onclick = async () => { const text = report(); try { await navigator.clipboard.writeText(text); $('status').textContent = 'Mesures copiées.'; } catch { $('text').hidden = false; $('text').value = text; $('text').select(); $('status').textContent = 'Copie refusée : le texte est sélectionné ci-dessous.'; } };

try {
  const [tile, plateau, horizon] = await Promise.all(['troncon-valensole', 'plateau', 'horizon'].map(json));
  renderer = new THREE.WebGPURenderer({ antialias: true, powerPreference: 'high-performance', forceWebGL: new URLSearchParams(location.search).get('moteur') === 'webgl' });
  await renderer.init();
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02; renderer.shadowMap.enabled = true;
  const logLoss = renderer.onDeviceLost;
  renderer.onDeviceLost = (i) => { logLoss.call(renderer, i); fail(`Le moteur a perdu la carte graphique (${i?.message ?? 'raison inconnue'}). Recharge la page.`); };
  engine = renderer.backend.isWebGPUBackend === true ? 'WebGPU' : 'WebGL2'; $('chip-engine').textContent = engine;
  $('stage').append(renderer.domElement); bindTouch(renderer.domElement);
  world = createWorld({ tile, plateau, horizon }); hud = createHud($('hud')); camera = new THREE.PerspectiveCamera(56, 1, 1, 90000); course = buildCourse();
  [bee, hornets] = await Promise.all([createBee(), createHornets(world.scene)]); world.scene.add(bee.group); duel = createDuel({ scene: world.scene, bee, hornets, hud, camera, renderer, floorAt, onScreen, options, sound: smack }); duel.hurt = hurt;
  resize(); addEventListener('resize', resize); follow(0); world.update(0, camera, state.anchor);
  for (const m of [...hornets.all.map((h) => h.group), duel.lamp, duel.sparks.mesh, ...course.hoops]) { m.visible = true; m.position.copy(state.anchor); } // compiled now, not in the first second of the fight
  await renderer.compileAsync(world.scene, camera); course.hoops.forEach((h) => h.position.copy(h.userData.home)); hornets.hide(); for (const h of hornets.all) h.white.visible = false; duel.lamp.visible = false; duel.sparks.clear(); layout();
  state.last = performance.now(); renderer.setAnimationLoop(frame);
  $('loading').classList.add('done');
  globalThis.essai = { THREE, state, rules, options, world, bee, hornets, duel, DUEL, advance, startFight, course, renderer, camera, fights, flights, slot, report, recogniser, get self() { return self; }, get order() { return order; }, get info() { return info; } }; // for outils/essai.mjs and the console
} catch (e) { console.error(e); fail(`Le décor n’a pas pu démarrer : ${e.message}`); }
