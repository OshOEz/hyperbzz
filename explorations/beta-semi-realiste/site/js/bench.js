// Frame statistics (FrameStats comes from ../../e1-rendu) and the comparison of the dressings on the device.
const sorted = (a) => Float64Array.from(a).sort();
export const quantile = (a, q) => { if (!a.length) return 0; const s = sorted(a), k = (s.length - 1) * q, i = Math.floor(k); return s[i] + ((s[i + 1] ?? s[i]) - s[i]) * (k - i); };

export class FrameStats {
  constructor(windowMs = 10000) { this.windowMs = windowMs; this.reset(); }
  reset() { this.dt = []; this.cpu = []; this.gpuMs = []; this.total = 0; }
  push(dt, cpu) { this.dt.push(dt); this.cpu.push(cpu); this.total += dt; while (this.total > this.windowMs && this.dt.length > 1) { this.total -= this.dt.shift(); this.cpu.shift(); } }
  gpu(ms) { this.gpuMs.push(ms); if (this.gpuMs.length > 600) this.gpuMs.shift(); }
  summary() {
    const mean = this.dt.length ? this.total / this.dt.length : 0; // the rate is images over elapsed time: a median would hide stalls
    return { n: this.dt.length, median: quantile(this.dt, 0.5), p95: quantile(this.dt, 0.95), fps: mean ? 1000 / mean : 0, cpu: quantile(this.cpu, 0.5), gpu: this.gpuMs.length ? quantile(this.gpuMs, 0.5) : null };
  }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const WARM = 1800, HOLD = 5000, LOAD = 2; // LOAD multiplies the width and the height: four times the pixels

/** Same flight, same seconds, for every look: first as it is, then with four times the pixels, because the screen caps the rate. */
export async function compare({ looks, show, rewind, scale, stats, counters, status }) {
  const rows = [], sample = async () => {
    rewind(); await wait(WARM); stats.reset(); await wait(HOLD);
    if (document.hidden) throw new Error('la page est passée en arrière-plan');
    const s = stats.summary(); if (s.n < 3) throw new Error('moins d’une image par seconde, mesure impossible'); return { ...s, ...counters() };
  };
  try {
    for (const [i, [id, name]] of looks.entries()) {
      status(`${i + 1} sur ${looks.length} : ${name}`); await show(id);
      scale(1); const normal = await sample(); scale(LOAD); rows.push({ name, normal, load: await sample() });
    }
  } finally { scale(1); }
  return rows;
}
