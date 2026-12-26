// The staged duel: who stands where, what the bodies do on a beat, and where the camera is. It reads the fight and never writes to it.
// Two clocks. `clock` is the fight's own and never stops. The bodies follow `T`, which a hit stop holds back and which then catches up.
// Lengths in metres: the bee is 1.5 m long, a hornet 1.9 m tall and about 1 m wide. Angles in radians, times in ms. Every value is a choice of the agent.
import * as THREE from 'three/webgpu';
import { color, mix, smoothstep as sstep, uniform, uv } from 'three/tsl';
import { createSparks } from './sparks.js';
import { mulberry32 } from './tile.js';

export const DUEL = {
  far: 7, near: 2.6, behind: 6.6, profile: 10, lockAngle: 0.13, sideAngle: 1.31, lockPitch: 0.18, sidePitch: 0.1, risePitch: 0.68, riseRoll: 0.26,
  lockShift: 0.27, sideShift: 0.2, dash: 400, pivot: 300, calmPivot: 600, leave: 450, turnBack: 300, ranged: 3, kick: 1 / 0.7, turnRate: 4.36, ready: 130,
  stop: 50, bigStop: 100, deathStop: 180, flash: 80, blow: 200, reach: 1.05, windUp: 0.4,
};
const D = DUEL;
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp, ease = (rate, dt) => 1 - Math.exp(-rate * dt), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const unit = (v) => clamp(v, 0, 1), smooth = (v) => { const t = unit(v); return t * t * (3 - 2 * t); }, out = (v) => 1 - (1 - unit(v)) ** 3;
const V = () => new THREE.Vector3(), flat = (angle, to = V()) => to.set(Math.sin(angle), 0, Math.cos(angle)), ball = (az, el, r, to) => to.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(r);
const COLOURS = { near: ['#f0921e', '#3b241b', '#ffc53d'], far: ['#4b2140', '#a8d63a', '#2f1a2c'], queen: ['#8a1f3d', '#f0921e', '#3c3440'] };

export function createDuel({ scene, bee, hornets, hud, camera, renderer, floorAt, onScreen, options, sound }) {
  const sparks = createSparks(scene), exposure = renderer.toneMappingExposure, lamp = lampSprite(), axis = V(), base = V(), beeAt = V(), aim = V(), eye = V(), tmp = V(), tmp2 = V(), look = V(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), qz = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1), UP = new THREE.Vector3(0, 1, 0), ZERO = V();
  scene.add(lamp);
  for (const h of hornets.all) Object.assign(h, { pos: V(), beat: 0, n: 0, flash: 0 });
  let s = null;

  /* ---------- casting: which body plays which hornet of the rules ---------- */
  const living = () => [...s.cast.values()];
  function newcomers(fight) {
    const back = flat(s.psi + Math.PI);
    for (const foe of fight.foes) if (!s.cast.has(foe.id)) {
      const used = new Set(living()), h = fight.queen ? hornets.boss : hornets.swarm.find((b, i) => !used.has(b) && !b.die && i % 2 === foe.place % 2) ?? hornets.swarm.find((b) => !used.has(b) && !b.die) ?? hornets.swarm.find((b) => !used.has(b));
      Object.assign(h, { die: null, kb: null, blow: null, flash: 0, n: s.cast.size }); h.pos.copy(s.target?.pos ?? base).addScaledVector(back, 20 + 4 * h.n).add(tmp.set(((h.n % 3) - 1) * 6, 3 + h.n, 0)); s.cast.set(foe.id, h);
    }
    if (!s.target) choose(0.9);
  }
  /** Next opponent: the one that asks the camera to turn least. The jump of framing is carried and melts away in `least` seconds or more, at 250°/s at most. */
  function choose(least = 0.45) {
    const bodies = living(); if (!bodies.length) { s.target = null; return; }
    beeBase(tmp); const angle = (h) => Math.abs(wrap(Math.atan2(tmp.x - h.pos.x, tmp.z - h.pos.z) - s.psi)); let next = bodies[0]; for (const h of bodies) if (angle(h) < angle(next)) next = h;
    if (s.m || s.turn) s.side *= -1; s.m = 0; s.turn = null; s.turnAt = 0; s.rel = s.side * D.lockAngle; // straight back to the chase framing, inside the same carried move
    s.target = next;
    s.theta = Math.atan2(tmp.x - next.pos.x, tmp.z - next.pos.z); s.d = Math.hypot(tmp.x - next.pos.x, tmp.z - next.pos.z); s.rise = tmp.y - next.pos.y; go('lock', 0); s.carry = { from: s.now, least, t: 0 };
  }
  const size = () => (s.fight.queen ? 1.6 : 1), beeBase = (to) => to.copy(s.target?.pos ?? base).addScaledVector(flat(s.theta, axis), s.d).setY((s.target?.pos.y ?? base.y) + s.rise);

  /* ---------- the pass: dash, melee, leave ---------- */
  function go(phase, dur, more = {}) { s.phase = { name: phase, t0: s.T, dur, from: s.d, ...more }; }
  function pivot(to, dur) { s.turn = { m0: s.m, m1: to, rel0: s.rel, rel1: s.side * (to ? D.sideAngle : D.lockAngle), t0: s.clock, dur: options.calm ? D.calmPivot : dur }; }
  function leave(name, dur) { if (s.phase.name === 'lock') return; s.side *= -1; go(name, dur * (options.calm ? 1.7 : 1)); pivot(0, D.turnBack); } // the camera turns faster than the bee leaves, or she goes out of the picture
  /** A miss or a death ends the pass: what was planned as a blade beat becomes a dart beat. */
  function broken() { let waiting = 0; for (const b of s.beats) if (!b.done) { waiting++; b.zone.stage = 'dard'; } s.mode = 'dard'; s.left = Math.max(0, D.ranged - waiting); }

  function shake(share, ms) { if (!options.calm) s.shake = { share, t: 0, dur: ms / 1000 }; }
  function react(h, dir, amp, stop) { h.kb = { t0: s.T, dir: dir.clone(), amp }; h.flash = s.clock + stop + D.flash; }

  const api = {
    sparks, lamp, get state() { return s; }, get on() { return !!s; },
    start(fight, from) { // `from`: the bee in the frame of the path, and the azimuth of the camera
      s = { fight, clock: 0, T: 0, lag: 0, stop: 0, cast: new Map(), target: null, theta: from.psi, psi: from.psi, r: from.zoom, d: D.far * (fight.queen ? 1.6 : 1), rise: 0, side: 1, phase: null, turn: null, m: 0, rel: 0, beats: [], mode: 'dard', left: 0, swing: 1, swingAt: 0, spin: 0.3, strike: null, blow: null, shake: null, up: 0, rises: -1, kick: 0, glow: 0, light: 0, carry: null, rnd: mulberry32(3), wave: 0, roll: 0, most: 0, late: 0 };
      flat(from.psi, axis); base.copy(from.bee).addScaledVector(axis, -s.d); s.phase = { name: 'lock', t0: 0, dur: 0, from: s.d }; s.shift = from.shift; s.now = { az: from.psi, el: from.pitch, rad: from.zoom, yaw: 0, pitch: 0, shift: from.shift };
    },
    stop() { s = null; sparks.clear(); lamp.visible = false; renderer.toneMappingExposure = exposure; for (const h of hornets.all) { Object.assign(h, { flash: 0, die: null, kb: null, blow: null }); paint(h, false, 0); h.group.scale.setScalar(h.scale); } bee.glow(0); bee.wish.speed = 0.45; },

    /* ---------- what the rules announce ---------- */
    circle(zone) {
      if (!s.left) { s.mode = s.mode === 'lame' ? 'dard' : 'lame'; s.left = s.mode === 'lame' ? options.pass : D.ranged; }
      s.left--; zone.stage = s.mode; s.beats.push({ at: zone.at, zone, done: false });
    },
    hit(e, combo) {
      const b = s.beats.find((x) => x.zone.at === e.at), h = s.target, melee = s.phase.name === 'melee' || s.phase.name === 'dash'; if (b) b.done = true; if (!h) return;
      const big = combo % 3 === 0 || combo % 5 === 0, stop = big ? D.bigStop : D.stop, k = size(); s.killing = true; s.lit = h; const dir = flat(s.theta).negate();
      s.stop = Math.max(s.stop, stop); s.strike = { t0: s.T, melee }; react(h, dir, (big ? 1.4 : 0.9) * k, stop);
      // The shards leave from the lens side of the body, or it would hide them all.
      tmp.copy(h.pos).addScaledVector(dir, -0.4 * k); if (!melee) sparks.streak(beeBase(tmp2), tmp, '#e8dcff');
      sparks.burst(tmp2.copy(h.pos).addScaledVector(dir, 0.35 * k).addScaledVector(flat(s.psi, look), 0.7 * k), dir, big ? 20 : 14); s.glow = 1; s.light = 1; lamp.position.copy(tmp); shake(big ? 0.011 : 0.007, big ? 200 : 130); sound(big);
      s.contact = { melee, at: tmp.clone() }; if (combo === 3 || combo % 5 === 0) s.rises = s.clock;
    },
    wave() { if (s) { s.mode = 'dard'; s.left = 0; } }, // every wave opens with a pass
    volley() { s.killing = false; for (const h of living()) if (h !== s.target) { flat(Math.atan2(h.pos.x - s.bee.x, h.pos.z - s.bee.z), tmp); sparks.streak(s.bee, h.pos, '#e8dcff'); react(h, tmp, 0.9, 0); } },
    grace() { s.killing = true; },
    /** The rules say one hornet is down. The one that falls on screen is the one being hit; the two then swap parts. */
    fell(fight) {
      const gone = [...s.cast.keys()].find((id) => !fight.foes.some((f) => f.id === id)); if (gone === undefined) return;
      let h = s.cast.get(gone); const want = s.killing && s.target && !s.target.die ? s.target : h === s.target ? living().find((x) => x !== s.target) ?? h : h;
      if (want !== h) { const other = [...s.cast.entries()].find(([, x]) => x === want)[0]; s.cast.set(other, h); h = want; }
      s.cast.delete(gone); s.killing = false; h.die = { t0: s.T, popped: false }; if (h === s.target) { s.stop = Math.max(s.stop, D.deathStop); h.flash = Infinity; broken(); } else h.flash = Infinity;
    },
    miss(e) { const b = s.beats.find((x) => x.zone.at === e.at); if (b) b.done = true; if (s.target) { s.blow = { at: s.clock + D.blow, loss: e.loss }; s.target.blow = { t0: s.T }; } broken(); },

    /** Drawn flat, after the canvas has been cleared: speed lines of the dash, and a thin line from each circle to the hornet it aims at. */
    overlay(slot) {
      if (!s.target?.group.visible) return; const p = onScreen(s.target.group.position), to = [p.x, p.y]; if (s.kick > 0.02) hud.rush(s.kick, to);
      for (const z of s.fight.zones) hud.link(slot(z.place), to, z.stage ?? z.kind);
    },

    update(dt, clock, origin) {
      const { fight } = s, step = Math.max(0, clock - s.clock), held = Math.min(s.stop, step); s.clock = clock;
      s.stop -= held; s.lag = (s.lag + held) * Math.exp(-(step - held) * 0.009); s.late = Math.max(s.late, s.lag);
      const T = Math.max(s.T, clock - s.lag), body = (T - s.T) / 1000, k = size(); s.T = T; newcomers(fight); s.beats = s.beats.filter((b) => (b.done ? clock - b.at < 900 : fight.zones.includes(b.zone))); // the rules may cancel a circle when its hornet falls
      const next = s.beats.find((b) => !b.done), phase = s.phase, h = s.target;

      // Start of a pass: the dash and the pivot are over `ready` ms before the beat.
      if (next?.zone.stage === 'lame' && h && !h.die && phase.name !== 'dash' && phase.name !== 'melee') {
        const need = (options.calm ? D.calmPivot : D.dash * 0.6 + D.pivot) + D.ready, lead = next.at - T; if (lead <= need) { const scale = clamp((lead - D.ready) / (need - D.ready), 0.4, 1); go('dash', D.dash * scale); s.turnAt = clock + (options.calm ? 0 : D.dash * 0.6 * scale); s.turnFor = Math.min(D.pivot, next.at - s.turnAt); s.kickAt = clock; }
      }
      if (s.turnAt && clock >= s.turnAt) { s.turnAt = 0; pivot(1, s.turnFor); }
      const u = phase.dur ? (T - phase.t0) / phase.dur : 1, far = D.far * k, near = D.near * k;
      if (phase.name === 'lock') { const d = s.d + (far - s.d) * ease(2.6, body); if (h && s.d > d) h.pos.addScaledVector(flat(s.theta, axis), s.d - d); s.d = d; s.rise += (0 - s.rise) * ease(2, body); } // a hornet too far away closes in, the bee does not move
      else if (phase.name === 'dash') { s.d = lerp(phase.from, near, out(u)); if (u >= 1) go('melee', 0); }
      else if (phase.name === 'melee') { const since = T - (s.strike?.t0 ?? phase.t0), more = next ? next.zone.stage === 'lame' : s.mode === 'lame' && s.left > 0 && since < 1500; if (!more && since > 200 && !h?.die && !s.blow) leave('leave', D.leave); }
      else { s.d = lerp(phase.from, far, smooth(u)); if (u >= 1) go('lock', 0); }

      // Strafe: 6 to 29 degrees per second, the other way every 1.5 to 2 s. In contact, a slow orbit of 25 degrees per second.
      if (T > s.swingAt) { s.swing *= -1; s.swingAt = T + 1500 + 500 * s.rnd(); s.spinTo = 0.2 + 0.3 * s.rnd(); }
      const spin = s.phase.name === 'melee' ? 0.44 * s.side : s.phase.name === 'dash' ? 0 : s.swing * s.spinTo; s.spin += (spin - s.spin) * ease(5, body); s.theta = wrap(s.theta + s.spin * body); s.wave += body;
      // The whole scene slides back over the path, whose height is known to be clear.
      const centre = h?.pos ?? base; tmp.copy(centre).addScaledVector(flat(s.theta, axis), s.d * 0.5).multiplyScalar(-ease(0.5, dt)); for (const b of hornets.all) b.pos.add(tmp); base.add(tmp);
      if (h) base.copy(h.pos);

      placeBee(body, next, k); placeHornets(body, next, k, origin); view(dt, k, origin); effects(dt, origin);
      return beeAt;
    },
  };

  /* ---------- the bee ---------- */
  function placeBee(body, next, k) {
    const { T, phase } = s, u = phase.dur ? unit((T - phase.t0) / phase.dur) : 1, melee = phase.name === 'melee', thrown = phase.name === 'thrown'; let along = 0, pose, roll = clamp(-s.spin * 1.5, -0.7, 0.7), speed = 0.45, twist = 0;
    if (melee && next && next.zone.stage === 'lame') { // wind-up: 0.4 m back in 250 ms; lunge: 120 ms to the contact, held until the touch
      const left = next.at - T; if (left < 370) along += left > 120 ? D.windUp * smooth((370 - left) / 250) : lerp(D.windUp, -D.reach * k, unit((120 - left) / 120) ** 2); if (left < 120) pose = 'frappe';
    }
    if (s.strike) { // the contact, then the recoil: 0.6 m in 90 ms (1.2 m when she is the one hit), and a slower glide back
      const x = T - s.strike.t0; if (x < 350) { const from = s.strike.melee ? -D.reach * k : 0, back = from + (s.strike.hurt ? 1.2 : 0.6); along = x < 90 ? lerp(from, back, out(x / 90)) : along + back * (1 - smooth((x - 90) / 260)); if (x < 200) pose = s.strike.hurt ? 'surplace' : 'frappe'; }
    }
    if (melee) { pose ??= 'surplace'; roll *= 0.4; } if (phase.name === 'dash') { pose = 'croisiere'; speed = 0.95; } if (phase.name === 'leave') { speed = 0.2; roll = 0.6 * s.side * Math.sin(Math.PI * u); }
    beeBase(beeAt); beeAt.addScaledVector(flat(s.theta, axis), along); beeAt.y += (melee ? 0.08 : 0.4) * Math.sin(s.wave * 2.3) * (1 - 0.8 * s.m);
    if (thrown) { beeAt.y += 0.9 * Math.sin(Math.PI * u); twist = s.side * 6.283 * out(u * 1.3); pose = 'surplace'; }
    s.bee = beeAt; look.copy(axis).negate(); q.setFromRotationMatrix(m4.lookAt(look, ZERO, UP)); if (twist) q.multiply(qz.setFromAxisAngle(Z, twist));
    if (twist) bee.group.quaternion.copy(q); else bee.group.quaternion.slerp(q, ease(16, body)); bee.wish.speed += (speed - bee.wish.speed) * ease(9, body); bee.update(body, roll, pose);
  }

  /* ---------- the hornets ---------- */
  function placeHornets(body, next, k, origin) {
    const { T, clock } = s, others = living().filter((h) => h !== s.target);
    others.forEach((h, i) => { // 12 to 15 m from the duel, always on the far side of it, swaying and facing the bee
      const a = s.psi + Math.PI + (i - (others.length - 1) / 2) * 0.42 + 0.3 * Math.sin(T * 0.0005 + i * 2.1), r = 12 + 1.5 * (i % 3); tmp.copy(s.target?.pos ?? base).addScaledVector(flat(a, tmp2), r); tmp.y += -1.8 + 1.1 * (i % 2) + 0.4 * Math.sin(T * 0.0016 + i); h.pos.lerp(tmp, ease(1.3, body));
    });
    for (const h of hornets.all) {
      const cast = living().includes(h); if (!cast && !h.die) { h.group.visible = false; continue; }
      let grow = 1, tall = 1, wide = 1, tilt = 0.12, push = 0, lift = 0; const facing = flat(Math.atan2(s.bee.x - h.pos.x, s.bee.z - h.pos.z), tmp2);
      if (h === s.target && next && !h.blow) tilt -= 0.23 * smooth((620 - (next.at - T)) / 260); // telegraph: leans back 13 degrees, sting forward, and holds
      if (h.blow) { const x = T - h.blow.t0; const go = x < D.blow ? smooth(x / D.blow) : 1 - smooth((x - D.blow) / 350); push = go * (s.phase.name === 'lock' ? 2.6 : 0.9) * k; tilt += 0.6 * go; if (x > D.blow + 350) h.blow = null; } // the answer to a miss: 200 ms, sting first
      h.group.position.copy(h.pos).addScaledVector(facing, push);
      if (h.kb) { // knockback: starts when the hit stop ends, 60 ms out, about 450 ms in all
        const x = T - h.kb.t0, { amp, dir } = h.kb, go = x < 60 ? out(x / 60) : 1 - smooth((x - 60) / 390); h.group.position.addScaledVector(dir, amp * go); lift = 0.35 * amp * Math.sin(Math.PI * unit(x / 230)); tilt -= 0.16 * go;
        if (x > 0 && x < 230) { tall = 1.09; wide = 0.88; } else if (x >= 230 && x < 265) { tall = 0.83; wide = 1.16; } if (x > 450) h.kb = null; // stretch in flight, one squashed picture when it lands
      }
      if (h.die) { const x = T - h.die.t0; grow = 1 + 0.3 * out(x / 60); if (x >= 75) { sparks.pop(tmp.copy(h.group.position), h.colours ??= COLOURS[h === hornets.boss ? 'queen' : hornets.swarm.indexOf(h) % 2 ? 'far' : 'near'], h === hornets.boss ? 2.2 : 1); sound(true, true); h.die = null; h.group.visible = false; paint(h, false, 0); s.light = Math.max(s.light, 0.6); if (h === s.target) { base.copy(h.pos); choose(); } continue; } }
      h.group.position.y += lift + 0.1 * Math.sin(T * 0.003 + h.n); h.group.position.add(origin); h.group.visible = true; h.group.scale.set(h.scale * wide * grow, h.scale * tall * grow, h.scale * wide * grow);
      h.group.lookAt(tmp.copy(s.bee).add(origin)); h.group.rotateX(tilt); paint(h, clock < h.flash, h === s.lit ? s.light : 0); h.beat += body; hornets.flap(h, h.beat);
    }
  }
  /** Hit flash: the white copy of the body replaces it. Impact light: the emissive colour of the body, not a lamp that the whole landscape would have to compute. */
  function paint(h, white, light) { h.white.visible = white; h.model.visible = !white; h.skin.emissive.setRGB(1, 0.42, 0.08); h.skin.emissiveIntensity = 0.4 * light; if (!white && h.flash === Infinity && !h.die) h.flash = 0; }

  /* ---------- the camera: two framings, one continuous move ---------- */
  function framing() {
    const k = size(), { m } = s; flat(s.theta, axis); const from = s.target?.pos ?? base; // lock-on chase: aims at the hornet, behind the bee; side-on melee: aims between the two
    aim.copy(from).addScaledVector(axis, m * s.d * 0.39).setY(from.y + lerp(0.1, s.rise * 0.5, m)); s.psi = wrap(s.theta + s.rel * Math.min(1, (D.far * k) / s.d)); // less offset from a hornet still far away, or the bee leaves the picture
    s.r = lerp(s.d + D.behind * (k > 1 ? 1.15 : 1), D.profile * k, m); s.eps = lerp(D.lockPitch, D.sidePitch, m); s.shift = lerp(D.lockShift, D.sideShift, m);
  }
  function view(dt, k, origin) {
    if (s.turn) { const g = smooth((s.clock - s.turn.t0) / s.turn.dur); s.m = lerp(s.turn.m0, s.turn.m1, g); s.rel = lerp(s.turn.rel0, s.turn.rel1, g); if (g >= 1) s.turn = null; } else if (!s.m) s.rel += (s.side * D.lockAngle - s.rel) * ease(3, dt);
    framing(); s.sway = (s.sway ?? 0) + dt; let { psi, r, eps, shift } = s; psi += lerp(0.015, 0.05, s.m) * Math.sin(s.sway * 1.3); // never quite still, even during a hit stop
    // Combo milestone: the camera climbs and rolls, then comes back. Behind the bee it rolls less, or it swings her out of the picture.
    const x = s.rises < 0 ? 9999 : s.clock - s.rises, up = smooth(x / 260) * (1 - smooth((x - 620) / 480)); s.up = up; eps = lerp(eps, lerp(0.3, D.risePitch, s.m), up); s.roll = options.calm ? 0 : D.riseRoll * lerp(0.4, 1, s.m) * up * s.side; shift += 0.02 * up;
    // FOV kick of the dash: 30 % smaller in 300 ms, back in 450.
    const y = s.kickAt === undefined || options.calm ? 9999 : s.clock - s.kickAt; s.kick = smooth(y / 300) * (1 - smooth((y - 300) / 450));
    // The same view told from the bee: where the lens is around her, and how far beside her it looks. Carried in these terms, a change of opponent keeps her in the picture.
    ball(psi, eps, r, eye).add(aim); tmp.subVectors(eye, beeAt); const rad = tmp.length(), az = Math.atan2(tmp.x, tmp.z), el = Math.asin(tmp.y / rad), now = { az, el, rad, yaw: wrap(psi - az), pitch: eps - el, shift };
    if (s.carry) {
      const c = s.carry; if (c.from) { for (const key in now) c[key] = c.from[key] - now[key]; c.az = wrap(c.az); c.yaw = wrap(c.yaw); c.from = null; c.dur = Math.max(c.least, (1.5 * Math.abs(c.az + c.yaw)) / D.turnRate); } // 1.5: peak speed of a smoothstep over its mean
      c.t += dt; const left = 1 - smooth(c.t / c.dur); for (const key in now) now[key] += c[key] * left; if (c.t >= c.dur) s.carry = null;
    }
    s.now = now; s.psi = wrap(now.az + now.yaw); ball(now.az, now.el, now.rad, eye).add(beeAt); ball(s.psi, now.el + now.pitch, -r, aim).add(eye); camera.position.copy(eye).add(origin);
    const low = floorAt(camera.position.x, camera.position.z) + 1.2; s.lift = (s.lift ?? 0) + (Math.max(0, low - camera.position.y) - (s.lift ?? 0)) * ease(6, dt); camera.position.y += s.lift;
    camera.up.set(0, 1, 0); camera.lookAt(tmp.copy(aim).add(origin)); if (s.roll) camera.rotateZ(s.roll);
    camera.fov = (Math.atan(Math.tan(((innerWidth < innerHeight ? 60 : 46) * Math.PI) / 360) * lerp(1, D.kick, s.kick)) * 360) / Math.PI; s.fov = camera.fov;
    let sx = 0, sy = 0; if (s.shake) { s.shake.t += dt; const left = 1 - s.shake.t / s.shake.dur; if (left <= 0) s.shake = null; else { const a = s.rnd() * 6.283, px = s.shake.share * innerWidth * Math.sqrt(left); sx = Math.cos(a) * px; sy = Math.sin(a) * px; } } // moves the picture, not the circles nor the words
    s.jolt = Math.hypot(sx, sy); camera.setViewOffset(innerWidth, innerHeight, sx, innerHeight * now.shift + sy, innerWidth, innerHeight); camera.updateMatrixWorld();
  }

  function effects(dt, origin) {
    if (s.blow && s.clock >= s.blow.at) { // the hornet's answer lands
      const { loss } = s.blow; s.blow = null; api.hurt(loss); shake(0.011, 200); if (s.phase.name !== 'lock' && s.phase.name !== 'thrown') { s.strike = null; leave('thrown', 650); } else { s.strike = { t0: s.T, melee: false, hurt: true }; if (s.target) sparks.streak(s.target.pos, s.bee, '#ff9a4a'); }
    }
    sparks.mesh.position.copy(origin); sparks.update(dt);
    s.glow = Math.max(0, s.glow - dt / 0.14); s.light *= Math.exp(-dt * 8); lamp.visible = s.glow > 0; if (s.glow) { lamp.material.userData.power.value = s.glow; lamp.scale.setScalar(size() * (1.7 - 0.6 * s.glow)); if (s.contact) lamp.position.copy(s.contact.at).add(origin); }
    renderer.toneMappingExposure = exposure * (1 + 0.07 * s.light); bee.glow(s.light * 0.12);
    if (s.contact) { if (s.contact.melee) { const p = onScreen(tmp.copy(s.contact.at).add(origin)); hud.tracer([p.x, p.y], [p.x, p.y], true); } s.contact = null; }
  }
  return api;
}

function lampSprite() { // additive billboard at the point of contact
  const material = new THREE.SpriteNodeMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false }), power = uniform(1), d = uv().sub(0.5).length();
  material.colorNode = mix(color('#ff8a2a'), color('#fff3c4'), sstep(0.3, 0.05, d)).mul(1.4); material.opacityNode = sstep(0.5, 0.02, d).mul(power); material.userData.power = power; const sprite = new THREE.Sprite(material); sprite.visible = false; sprite.frustumCulled = false; return sprite;
}
