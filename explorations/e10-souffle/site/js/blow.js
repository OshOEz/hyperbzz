// Turns raw microphone samples into a few numbers. Nothing here stores, plays or sends the sound.
const SIZE = 2048;
const re = new Float32Array(SIZE), im = new Float32Array(SIZE);
const hann = Float32Array.from({ length: SIZE }, (_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / SIZE));

function fft() {
  for (let i = 1, j = 0; i < SIZE; i++) {
    let bit = SIZE >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) [re[i], re[j]] = [re[j], re[i]];
  }
  im.fill(0);
  for (let half = 1; half < SIZE; half *= 2) {
    for (let k = 0; k < half; k++) {
      const c = Math.cos((Math.PI * k) / half), s = -Math.sin((Math.PI * k) / half);
      for (let a = k; a < SIZE; a += half * 2) {
        const b = a + half, x = re[b] * c - im[b] * s, y = re[b] * s + im[b] * c;
        re[b] = re[a] - x; im[b] = im[a] - y; re[a] += x; im[a] += y;
      }
    }
  }
}

const dB = (power) => 10 * Math.log10(power + 1e-12);

// How strongly the signal repeats itself, 0 to 1. A voice has a pitch, a breath has none.
// Differencing first flattens the rumble of a breath, which would otherwise look periodic.
function periodicity(samples, rate) {
  const step = Math.max(1, Math.round(rate / 12000)), n = Math.floor(SIZE / step) - 1, x = new Float32Array(n);
  for (let i = 0; i < n; i++) for (let k = 0; k < step; k++) x[i] += samples[(i + 1) * step + k] - samples[i * step + k];
  const r = rate / step, longest = Math.min(Math.floor(r / 75), n >> 1);
  let best = 0, crossed = false;
  for (let lag = 1; lag <= longest; lag++) {
    let xy = 0, xx = 1e-12, yy = 1e-12;
    for (let i = 0; i + lag < n; i++) { xy += x[i] * x[i + lag]; xx += x[i] ** 2; yy += x[i + lag] ** 2; }
    const c = xy / Math.sqrt(xx * yy);
    if (c < 0) crossed = true; // skip the first lobe, which any smooth signal has
    if (crossed && c > best) best = c;
  }
  return best;
}

export function features(samples, rate) {
  let peak = 0;
  for (let i = 0; i < SIZE; i++) { re[i] = samples[i] * hann[i]; peak = Math.max(peak, Math.abs(samples[i])); }
  fft();
  const band = (from, to) => {
    let sum = 0;
    for (let k = Math.ceil((from * SIZE) / rate), end = (to * SIZE) / rate; k < end; k++) sum += re[k] ** 2 + im[k] ** 2;
    return (sum * 16) / (3 * SIZE * SIZE); // a full-scale sine reads about 0 dB (Hann window)
  };
  const low = band(40, 500), high = band(500, 8000);
  return { level: dB(low + high), low: dB(low), tilt: dB(low) - dB(high), pitch: periodicity(samples, rate), peak };
}

export const quantile = (list, p) => [...list].sort((a, b) => a - b)[Math.floor((list.length - 1) * p)] ?? NaN;

export const DETECTION = {
  margin: 12, // dB above the background before anything counts
  pitchMax: 0.45, // above: something with a pitch (voice, shout, music)
  tiltMin: 0, // dB, bass minus the rest; below: hiss, applause, a breath that misses the microphone
  span: 25, // dB, from no push to full push: the same on every phone, however quiet its microphone
  range: 10, // dB, smallest usable distance between the threshold and the player's full blow
};

// Keeps the player's own scale and turns each frame into a push from 0 to 1.
export class BlowMeter {
  constructor(options = {}) { this.o = { ...DETECTION, ...options }; this.floor = -60; this.top = -15; this.tiltMin = this.o.tiltMin; this.pitch = 0; this.push = 0; this.kind = 'silence'; }

  // Level where the push starts: above the room, and never further than `span` below the player's full blow.
  get onset() { return Math.max(this.floor + this.o.margin, this.top - this.o.span); }

  setFloor(frames) { this.floor = quantile(frames.map((f) => f.low), 0.9); }

  // Returns the reason when the blow cannot be used, or null.
  setTop(frames) {
    if (quantile(frames.map((f) => f.pitch), 0.5) > this.o.pitchMax) return 'voix';
    const top = quantile(frames.map((f) => f.low), 0.7);
    if (top < this.floor + this.o.margin + this.o.range) return 'faible';
    this.top = top;
    this.tiltMin = Math.min(this.o.tiltMin, quantile(frames.map((f) => f.tilt), 0.5) - 8);
    return null;
  }

  update(f, dt) {
    const onset = this.onset;
    this.pitch += (f.pitch - this.pitch) * Math.min(1, dt / 0.05);
    this.kind = f.low < onset ? (f.level < onset ? 'silence' : 'bruit') : this.pitch > this.o.pitchMax ? 'voix' : f.tilt < this.tiltMin && f.peak < 0.99 ? 'bruit' : 'souffle';
    // A saturated microphone adds treble of its own, hence the peak test above.
    const blowing = this.kind === 'souffle';
    // A timid calibration corrects itself: the player's maximum only ever goes up.
    if (blowing && f.low > this.top) this.top += (f.low - this.top) * Math.min(1, dt / 0.5);
    const target = blowing ? Math.min(1, (f.low - onset) / (this.top - onset)) : 0;
    this.push += (target - this.push) * (1 - Math.exp(-dt / (target > this.push ? 0.04 : 0.12)));
    return this.push;
  }
}
