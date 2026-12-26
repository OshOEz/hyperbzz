// Frame statistics and the on-device bench.
const sorted = (a) => Float64Array.from(a).sort();
export const quantile = (a, q) => { if (!a.length) return 0; const s = sorted(a), k = (s.length - 1) * q, i = Math.floor(k); return s[i] + ((s[i + 1] ?? s[i]) - s[i]) * (k - i); };

export class FrameStats {
  constructor(windowMs = 10000) { this.windowMs = windowMs; this.reset(); }
  reset() { this.dt = []; this.cpu = []; this.gpuMs = []; this.total = 0; }
  push(dt, cpu) {
    this.dt.push(dt); this.cpu.push(cpu); this.total += dt;
    while (this.total > this.windowMs && this.dt.length > 1) { this.total -= this.dt.shift(); this.cpu.shift(); }
  }
  gpu(ms) { this.gpuMs.push(ms); if (this.gpuMs.length > 600) this.gpuMs.shift(); }
  summary() {
    const mean = this.dt.length ? this.total / this.dt.length : 0; // the rate is images over elapsed time: a median would hide stalls
    return { n: this.dt.length, median: quantile(this.dt, 0.5), p95: quantile(this.dt, 0.95), fps: mean ? 1000 / mean : 0, mean, cpu: quantile(this.cpu, 0.5), gpu: this.gpuMs.length ? quantile(this.gpuMs, 0.5) : null };
  }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const WARM = 1300, HOLD = 3000;

export async function runBench({ techniques, stats, set, flags, status, getScale, setScale, mpx, rewind, table }) {
  const names = Object.keys(techniques), start = flags(), alive = () => { if (document.hidden) throw new Error('la page est passée en arrière-plan'); };
  const sample = async () => { // the warm-up swallows the shader compilation that follows a switch
    rewind(); await wait(WARM); alive(); stats.reset(); await wait(HOLD); alive();
    const s = stats.summary(); if (s.n < 3) throw new Error('moins d’une image par seconde, mesure impossible'); return s;
  };
  status('Mesure de départ…');
  const normalScale = getScale(), normal = { ...(await sample()), mpx: mpx() };

  // The display caps the rate (60 or 120 images/s), which hides the cost of everything that fits in the budget.
  // So the pixel count is raised until the rate falls, and each technique is compared under that load.
  let loaded = normal, scale = normalScale;
  for (let i = 0; i < 5 && loaded.mean < normal.median * 1.35 && mpx() < 12; i++) {
    scale *= 1.45; setScale(scale); status(`Mise en charge : ${mpx().toFixed(1)} Mpx…`); loaded = await sample();
  }
  const load = { scale, mpx: mpx(), ...loaded }, rows = [], body = table.tBodies[0];
  body.replaceChildren(); table.hidden = false;
  for (const [i, name] of names.entries()) {
    status(`${i + 1} sur ${names.length} : ${techniques[name]}`);
    const parent = name === 'flowmap' && !start.riviere;
    if (parent) set('riviere', true);
    set(name, false); const off = await sample();
    set(name, true); const on = await sample();
    set(name, start[name]); if (parent) set('riviere', false);
    const row = { name, off, on, cost: on.mean - off.mean }; rows.push(row);
    const tr = body.insertRow(); for (const t of [techniques[name], `${(1000 / off.mean).toFixed(0)} i/s`, `${(1000 / on.mean).toFixed(0)} i/s`, `${row.cost >= 0 ? '+' : '−'}${Math.abs(row.cost).toFixed(1)} ms`]) tr.insertCell().textContent = t;
  }
  status(`Fini. Mesuré à ${load.mpx.toFixed(1)} Mpx, contre ${normal.mpx.toFixed(1)} Mpx en temps normal. Appuie sur « Copier les mesures ».`);
  return { normal, load, rows };
}

export function report({ engine, forced, info, results, techniques, flags, dpr }) {
  const f = (v, d = 1) => (v == null ? 'n/d' : v.toFixed(d));
  const line = (s) => `${f(1000 / s.mean, 0)} i/s ; ${f(s.median)} ms médiane ; ${f(s.p95)} ms p95 ; CPU ${f(s.cpu)} ms ; GPU ${f(s.gpu)} ms`;
  const out = [
    'Hyperbzz, essai E1', `Moteur : ${engine}${forced ? ', forcé' : ''}`, `Appareil : ${navigator.userAgent}`,
    `Écran : ${innerWidth} × ${innerHeight}, densité ${dpr}`,
    `En ce moment : ${f(info.fps, 0)} i/s ; ${f(info.median)} ms médiane ; ${f(info.p95)} ms p95 ; ${info.triangles} triangles ; ${info.calls} appels ; ${f(info.mpx, 2)} Mpx`,
    `Techniques actives : ${Object.keys(techniques).filter((k) => flags[k]).join(', ')}`,
  ];
  if (results) {
    const { normal, load, rows } = results;
    out.push(`Départ (${f(normal.mpx, 2)} Mpx) : ${line(normal)}`, `En charge (${f(load.mpx, 2)} Mpx) : ${line(load)}`, 'technique | sans (i/s) | avec (i/s) | coût (ms) | GPU sans | GPU avec');
    for (const r of rows) out.push(`${r.name} | ${f(1000 / r.off.mean, 1)} | ${f(1000 / r.on.mean, 1)} | ${f(r.cost, 2)} | ${f(r.off.gpu)} | ${f(r.on.gpu)}`);
  } else out.push('Mesure par technique : pas encore lancée.');
  return out.join('\n');
}
