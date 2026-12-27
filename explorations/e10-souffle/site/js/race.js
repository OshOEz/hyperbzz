// The race itself: pure functions of time, no screen and no microphone.
export const RULES = {
  length: 100, // m
  accel: 7.5, // m/s² at full push
  response: 2, // s, drag: the speed halves in response × ln 2
  beat: 0.8, // s, touch control and countdown
  touchMax: 0.8, // push of a perfectly timed touch, tuned against a real breath that has to stop to inhale
  longestBlow: 0, // s, a breath held longer than this stops pushing until a pause; 0 = no limit
};

export const topSpeed = (r) => r.accel * r.response;
export const newBee = () => ({ x: 0, v: 0, time: 0, finish: null, held: 0 });

// Exact solution of dv/dt = accel × push − v / response, so a 60 Hz and a 120 Hz phone give the same race.
export function advance(bee, push, dt, r) {
  bee.held = push > 0.05 ? bee.held + dt : 0;
  if (r.longestBlow && bee.held > r.longestBlow) push = 0;
  const limit = r.accel * push * r.response, fade = Math.exp(-dt / r.response);
  const at = (t) => bee.x + limit * t + (bee.v - limit) * r.response * (1 - Math.exp(-t / r.response));
  const x = at(dt);
  if (bee.finish === null && x >= r.length) {
    let a = 0, b = dt;
    for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (at(m) < r.length) a = m; else b = m; }
    bee.finish = bee.time + b;
  }
  bee.x = x; bee.v = limit + (bee.v - limit) * fade; bee.time += dt;
  return bee;
}

// Simulated opponent: blows for 3.4 s while tiring, inhales for 0.8 s.
export function opponentPush(t, strength) {
  const phase = (t - 0.3) % 4.2;
  return t < 0.3 || phase > 3.4 ? 0 : strength * (1 - 0.06 * phase);
}

// Touch control: one touch per beat. Accuracy counts, speed does not, so hammering the screen gains nothing.
export class Rhythm {
  constructor(r) { this.r = r; this.last = -1; this.until = 0; this.push = 0; this.quality = 0; }
  touch(t) {
    const beat = Math.round(t / this.r.beat);
    if (t < -0.2 || beat <= this.last) return null;
    const error = Math.abs(t - beat * this.r.beat);
    this.last = beat;
    this.quality = 1 - 0.7 * Math.min(1, Math.max(0, error - 0.06) / (this.r.beat / 2 - 0.06));
    this.push = this.quality * this.r.touchMax;
    this.until = (beat + 1.4) * this.r.beat; // a late next touch does not break the push
    return this.quality;
  }
  at(t) { return t >= 0 && t < this.until ? this.push : 0; }
}
