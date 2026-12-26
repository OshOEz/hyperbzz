import { BlowMeter, DETECTION, quantile } from './blow.js';
import { Mic } from './mic.js';
import { RULES, Rhythm, advance, newBee, opponentPush, topSpeed } from './race.js';
import { createScene } from './scene.js';

const $ = (id) => document.getElementById(id);
const fr = (n, digits = 1) => (Number.isFinite(n) ? n.toFixed(digits).replace('.', ',') : '–');

// --- settings, all editable on the page
const START = { ...RULES, strength: 0.85, margin: DETECTION.margin, span: DETECTION.span };
const set = { ...START };
const FIELDS = [
  ['length', 'Longueur', 50, 200, 10, 'm'], ['accel', 'Accélération à plein souffle', 3, 15, 0.5, 'm/s²'], ['response', 'Temps de réponse (frottement)', 0.5, 4, 0.1, 's'],
  ['strength', "Force de l'adversaire", 0.4, 1, 0.05, ''], ['longestBlow', 'Souffle continu maximal (0 : sans limite)', 0, 10, 0.5, 's'],
  ['touchMax', 'Poussée maximale au toucher', 0.4, 1, 0.05, ''], ['beat', 'Temps entre deux touchers', 0.5, 1.2, 0.05, 's'],
  ['margin', 'Seuil au-dessus du bruit de fond', 4, 25, 1, 'dB'], ['span', 'Écart entre rien et plein souffle', 10, 40, 1, 'dB'],
];
$('fields').innerHTML = FIELDS.map(([k, name, min, max, step]) => `<label for="f-${k}">${name}<output id="o-${k}"></output><input type="range" id="f-${k}" min="${min}" max="${max}" step="${step}"></label>`).join('');
function showSettings() {
  for (const [k, , , , step, unit] of FIELDS) { $(`f-${k}`).value = set[k]; $(`o-${k}`).textContent = `${fr(set[k], step < 0.1 ? 2 : step < 1 ? 1 : 0)} ${unit}`; }
  $('top-speed').textContent = `Vitesse maximale : ${fr(topSpeed(set) * 3.6, 0)} km/h (accélération × temps de réponse).`;
  Object.assign(meter.o, { margin: set.margin, span: set.span });
}
$('fields').addEventListener('input', (e) => { set[e.target.id.slice(2)] = +e.target.value; showSettings(); });
$('reset').onclick = () => { Object.assign(set, START); showSettings(); };

// --- state
const mic = new Mic(), meter = new BlowMeter();
let phase = 'home', control = null, frames = [], since = 0, goAt = 0, last = performance.now(), arrived = null, tuned = false, blowInfo = null;
let me = newBee(), them = newBee(), rhythm = new Rhythm(set), stats = null, race = null, frameTimes = [];
showSettings();

function show(name) {
  phase = name;
  for (const s of document.querySelectorAll('#panel section')) s.hidden = s.id !== name;
  const racing = name === 'race';
  $('panel').hidden = racing; $('quit').hidden = !racing; $('settings').hidden = name === 'tune'; $('problem').hidden = true;
  $('meter').hidden = control !== 'mic'; $('pulse').hidden = !(racing && control === 'touch'); $('mute').hidden = racing;
  document.body.classList.toggle('metered', control === 'mic');
  $('panel').scrollTop = 0; last = performance.now();
}
function problem(text) { $('problem').textContent = text; $('problem').hidden = false; }

// --- microphone and its tuning
const REFUSED = {
  NotAllowedError: "Le micro est refusé ou indisponible ici. Si la page vient de se recharger, touche encore le bouton. Dans l'application Claude il ne marche pas : ouvre l'adresse dans Safari ou Chrome. Tu peux aussi jouer au toucher.",
  NotFoundError: "Aucun micro trouvé sur cet appareil. Joue au toucher.",
  NotReadableError: "Le micro est pris par une autre application. Ferme-la, puis réessaie.",
  NotSupportedError: "Ce navigateur ne donne pas accès au micro. Ouvre la page dans Safari ou Chrome, ou joue au toucher.",
};
$('use-mic').onclick = async () => {
  $('use-mic').disabled = true; $('problem').hidden = true;
  try { await mic.open(); control = 'mic'; startTuning(); } catch (e) { control = null; problem(REFUSED[e.name] ?? `Le micro ne s'ouvre pas (${e.name}).`); }
  $('use-mic').disabled = false;
};
function startTuning() { frames = []; since = 0; tuned = false; show('tune'); $('tune-title').textContent = 'Silence…'; $('tune-text').textContent = "J'écoute le bruit de la pièce."; tuneStep = 'quiet'; }
let tuneStep = 'quiet';
function failTuning(text) { stopMic(); problem(text); }
function stopMic() { mic.close(); control = null; tuned = false; show('home'); }

function tuning(f, dt) {
  since += dt;
  if (!f) { if (since > 4) failTuning('Le micro ne donne aucun son. Recharge la page, ou joue au toucher.'); return; }
  if (tuneStep === 'quiet') {
    if (since > 0.4) frames.push(f); // the first frames carry the click and the opening noise
    if (since < 1.9) return;
    if (frames.every((x) => x.peak === 0)) return failTuning('Le micro est ouvert mais muet. Recharge la page, ou joue au toucher.');
    meter.setFloor(frames); frames = []; since = 0; tuneStep = 'blow';
    $('tune-title').textContent = 'Souffle fort !'; $('tune-text').textContent = 'Le bas du téléphone à une main de ta bouche. Deux secondes, à fond.';
  } else {
    if (f.low > meter.floor + set.margin) frames.push(f);
    if (frames.length > 0 && (blowTime += dt) >= 2) {
      const refused = meter.setTop(frames);
      if (refused) { frames = []; blowTime = 0; since = 0; $('tune-title').textContent = refused === 'voix' ? "C'était une voix" : 'Plus fort'; $('tune-text').textContent = refused === 'voix' ? 'Souffle sans faire de son, comme sur une bougie.' : 'Rapproche le bas du téléphone et souffle encore.'; return; }
      const q = (k, p) => quantile(frames.map((x) => x[k]), p);
      blowInfo = { low: q('low', 0.5), lowMax: q('low', 1), tilt: q('tilt', 0.5), pitch: q('pitch', 0.5), peak: q('peak', 1) };
      tuned = true; blowTime = 0; ready();
    } else if (since > 12) failTuning("Je n'entends pas de souffle. Vérifie que rien ne couvre le micro, ou joue au toucher.");
  }
}
let blowTime = 0;
function ready() {
  show('ready');
  $('ready-title').textContent = control === 'mic' ? 'Ton souffle est réglé' : 'Toucher en rythme';
  $('ready-text').textContent = control === 'mic' ? 'Essaie : la jauge doit monter quand tu souffles, et rester vide quand tu parles.' : "Touche l'écran, où tu veux, chaque fois que le cercle se remplit. La précision compte ; aller plus vite ne sert à rien.";
  $('retune').hidden = control !== 'mic';
}
$('retune').onclick = startTuning; $('tune-cancel').onclick = stopMic; $('mute').onclick = stopMic; $('back').onclick = stopMic;
$('use-touch').onclick = () => { control = 'touch'; ready(); };

// --- race
function start() {
  me = newBee(); them = newBee(); rhythm = new Rhythm(set); arrived = null; race = null; frameTimes = [];
  stats = { blow: 0, voice: 0, noise: 0, silence: 0, lowMax: -Infinity, pushSum: 0, lost: 0, touches: [] };
  goAt = performance.now() + 4 * set.beat * 1000; mic.wake(); show('race');
}
$('go').onclick = start; $('again').onclick = () => (control === 'mic' && !tuned ? startTuning() : start());
$('quit').onclick = () => { $('count').textContent = ''; ready(); me = newBee(); them = newBee(); };
function touch(at) { if (phase === 'race' && control === 'touch' && arrived === null) { const q = rhythm.touch((at - goAt) / 1000); if (q !== null) stats.touches.push(q); } }
$('stage').addEventListener('pointerdown', () => { touch(performance.now()); mic.wake(); });
addEventListener('keydown', (e) => { if (e.code === 'Space' && !e.repeat && phase === 'race') { e.preventDefault(); touch(performance.now()); } });
document.addEventListener('visibilitychange', () => { if (!document.hidden) mic.wake(); });
addEventListener('pagehide', () => mic.close());

function racing(now, dt, f) {
  const t = (now - goAt) / 1000;
  if (t < 0) { const n = Math.ceil(-t / set.beat); $('count').textContent = n > 3 ? '' : n; return; }
  $('count').textContent = t < set.beat ? 'Go' : control === 'mic' && !f && arrived === null ? "Micro en pause : touche l'écran" : '';
  $('count').className = $('count').textContent.length > 3 ? 'words' : '';
  const step = Math.min(dt, t), gap = step > 1; // after a hidden tab, the bee coasts through the time nobody was there
  const push = arrived !== null || gap ? 0 : control === 'mic' ? (f ? meter.push : 0) : rhythm.at(t);
  advance(me, push, step, set);
  for (let left = step; left > 1e-9; left -= 0.05) advance(them, them.finish === null ? opponentPush(them.time, set.strength) : 0, Math.min(0.05, left), set);
  if (arrived === null) {
    stats.pushSum += push * step; if (gap) stats.lost += step; else frameTimes.push(step);
    if (f) { stats[{ souffle: 'blow', voix: 'voice', bruit: 'noise', silence: 'silence' }[meter.kind]] += step; if (meter.kind === 'souffle') stats.lowMax = Math.max(stats.lowMax, f.low); }
    if (me.finish !== null || t > 60) { arrived = now; race = { mine: me.finish, theirs: them.finish, won: me.finish !== null && (them.finish === null || me.finish <= them.finish) }; $('quit').hidden = true; $('pulse').hidden = true; }
  } else if (now - arrived > 3200) finished();
}
function finished() {
  race.theirs = them.finish; // it may have arrived during the celebration
  show('result');
  $('result-title').textContent = race.mine === null ? 'Course arrêtée après une minute' : race.won ? 'Gagné !' : 'Perdu de peu';
  if (!race.won && race.mine - race.theirs > 1.5) $('result-title').textContent = 'Perdu';
  $('result-text').textContent = `Toi : ${fr(race.mine)} s. Adversaire : ${race.theirs === null ? 'encore en vol' : `${fr(race.theirs)} s`}. Dans le jeu, le gagnant recevrait un boost tiré au hasard.`;
  $('measures').hidden = true;
}

function measures() {
  const lines = [['Essai', 'E10, course au souffle'], ['Appareil', navigator.userAgent], ['Écran', `${innerWidth} × ${innerHeight}, densité ${devicePixelRatio}`], ['Commande', control === 'mic' ? 'micro' : 'toucher']];
  if (control === 'mic') {
    const m = mic.report();
    lines.push(['Micro', `${m.frequence} Hz ; écho ${m.echoCancellation} ; bruit ${m.noiseSuppression} ; gain automatique ${m.autoGainControl} ; latence annoncée ${m.latenceAnnoncee}`],
      ['Bruit de fond', `${fr(meter.floor)} dB`], ['Souffle au réglage', `médian ${fr(blowInfo.low)} dB, maximal ${fr(blowInfo.lowMax)} dB, graves − aigus ${fr(blowInfo.tilt)} dB, périodicité ${fr(blowInfo.pitch, 2)}, crête ${fr(blowInfo.peak, 2)}`],
      ['Souffle en course', `maximal ${fr(stats.lowMax)} dB ; plein souffle retenu ${fr(meter.top)} dB ; seuil ${fr(meter.onset)} dB`], ['Temps entendu', `souffle ${fr(stats.blow)} s, voix ${fr(stats.voice)} s, bruit ${fr(stats.noise)} s, silence ${fr(stats.silence)} s`]);
  } else lines.push(['Touchers', `${stats.touches.length}, précision moyenne ${fr(stats.touches.reduce((a, b) => a + b, 0) / stats.touches.length, 2)}`]);
  lines.push(['Course', `moi ${fr(race.mine, 2)} s, adversaire ${fr(race.theirs, 2)} s, poussée moyenne ${fr(stats.pushSum / (race.mine ?? 60), 2)}, page cachée ${fr(stats.lost)} s`],
    ['Images', `${fr(1 / quantile(frameTimes, 0.5), 0)} par seconde (médiane)`], ['Réglages', FIELDS.map(([k]) => `${k} ${set[k]}`).join(' ; ')]);
  return lines.map(([k, v]) => `${k} : ${v}`).join('\n');
}
$('copy').onclick = async () => {
  const text = measures();
  try { await navigator.clipboard.writeText(text); $('copy').textContent = 'Mesures copiées'; setTimeout(() => { $('copy').textContent = 'Copier les mesures'; }, 2000); }
  catch { $('measures').value = text; $('measures').hidden = false; $('measures').focus(); $('measures').select(); }
};

// --- loop
let scene = null;
try { scene = createScene($('stage')); } catch (e) { problem(`Le décor 3D ne s'affiche pas (${e.message}). La course marche quand même.`); }
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.max(0, (now - last) / 1000); last = now;
  const f = control === 'mic' ? mic.read() : null;
  if (f) meter.update(f, dt); else meter.push = 0;
  if (phase === 'tune') tuning(f, dt); else if (phase === 'race') racing(now, dt, f);
  if (control === 'mic') {
    // Before the tuning there is no scale yet: show the raw level so the player sees that the microphone hears something.
    const level = phase === 'tune' ? (f ? Math.max(0, Math.min(1, (f.low + 80) / 80)) : 0) : meter.push;
    $('gauge').firstElementChild.style.transform = `scaleX(${level})`;
    $('kind').textContent = !f ? 'micro en pause' : phase === 'tune' ? `niveau ${fr(f.low, 0)} dB` : meter.kind;
  }
  if (phase === 'race' && control === 'touch') { const t = (now - goAt) / 1000 / set.beat; $('pulse').style.setProperty('--k', t < -3.5 ? 0 : (t - Math.floor(t)) ** 2); }
  for (const [id, b] of [['dot-me', me], ['dot-them', them]]) $(id).style.left = `${Math.min(100, (100 * b.x) / set.length)}%`;
  $('speed').textContent = fr(me.v * 3.6, 0); $('clock').textContent = `${fr(me.finish ?? me.time)} s`;
  const cheer = arrived !== null && (phase === 'race' || phase === 'result') ? (now - arrived) / 1000 : null;
  scene?.draw(now / 1000, me, them, set.length, cheer, race?.won ? 0 : 1, phase !== 'race' && innerWidth < 700);
}
requestAnimationFrame(frame);
globalThis.essai = { set, meter, mic, get state() { return { phase, control, me, them, race, stats, tuned }; }, measures };
