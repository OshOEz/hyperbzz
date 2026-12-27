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
const WARM = 1300, HOLD = 3000, FELL = 1.35; // FELL: how much longer a frame must get to count as slower than the display
// shortcut: the load stops at 6 Mpx so that a phone keeps its graphics card, raise it once phones finish the bench without their rate falling.
const MAX_MPX = 6;
let hides = 0; document.addEventListener('visibilitychange', () => { hides++; });

export const outcome = (run) => {
  if (!run) return 'pas encore lancée';
  if (run.done) return 'terminée';
  return run.reason ? `interrompue : ${run.reason}, à l’étape ${run.step} sur ${run.total} : ${run.label}` : `en cours (${run.step} sur ${run.total}) : ${run.label}`;
};

// `run` is filled and saved as the bench goes, so that an interruption keeps what was already measured.
export async function runBench({ run, save, lost, techniques, stats, set, flags, status, getScale, setScale, mpx, rewind, table }) {
  const names = Object.keys(techniques), start = flags(), { rows } = run; run.total = names.length + 2;
  const enter = (step, label) => { Object.assign(run, { step, label }); save(); status(`${step} sur ${run.total} : ${label}`); };
  const sample = async () => { // the warm-up swallows the shader compilation that follows a switch
    for (;;) {
      while (document.hidden) await wait(250);
      const seen = hides;
      rewind(); await wait(WARM); stats.reset(); await wait(HOLD);
      if (lost()) throw new Error(lost());
      if (seen !== hides) { run.restarts++; continue; } // the page left the screen: this sample is worth nothing, take it again
      const s = stats.summary(); if (s.n < 3) throw new Error('moins d’une image par seconde, mesure impossible'); return s;
    }
  };
  enter(1, 'mesure de départ');
  const normalScale = getScale(), normal = run.normal = { ...(await sample()), mpx: mpx() };

  // The display caps the rate (60 or 120 images/s), which hides the cost of everything that fits in the budget.
  // So the pixel count is raised until the rate falls, and each technique is compared under that load.
  let scale = normalScale;
  for (let i = 0; i < 5 && !run.load?.fell && mpx() < MAX_MPX * 0.98; i++) {
    const up = Math.min(1.45, Math.sqrt(MAX_MPX / mpx()));
    enter(2, `mise en charge à ${(mpx() * up * up).toFixed(1)} Mpx`); // saved before the jump, which is what may kill the page
    scale *= up; setScale(scale); const s = await sample(); run.load = { ...s, mpx: mpx(), fell: s.mean >= normal.median * FELL };
  }
  const load = run.load ??= { ...normal, fell: false }, body = table.tBodies[0];
  body.replaceChildren(); table.hidden = false;
  for (const [i, name] of names.entries()) {
    enter(i + 3, techniques[name]);
    const parent = name === 'flowmap' && !start.riviere;
    if (parent) set('riviere', true);
    set(name, false); const off = await sample();
    set(name, true); const on = await sample();
    set(name, start[name]); if (parent) set('riviere', false);
    const row = { name, off, on, cost: on.mean - off.mean }; rows.push(row);
    const tr = body.insertRow(); for (const t of [techniques[name], `${(1000 / off.mean).toFixed(0)} i/s`, `${(1000 / on.mean).toFixed(0)} i/s`, `${row.cost >= 0 ? '+' : '−'}${Math.abs(row.cost).toFixed(1)} ms`]) tr.insertCell().textContent = t;
  }
  status(`Fini. Mesuré à ${load.mpx.toFixed(1)} Mpx, contre ${normal.mpx.toFixed(1)} Mpx en temps normal. Appuie sur « Copier les mesures ».`);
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
  out.push(`Mesure par technique : ${outcome(results)}.`);
  if (results) {
    const { normal, load, rows, restarts } = results;
    if (restarts) out.push(`Échantillons repris après une sortie de la page : ${restarts}`);
    if (normal) out.push(`Départ (${f(normal.mpx, 2)} Mpx) : ${line(normal)}`);
    if (load) out.push(`En charge (${f(load.mpx, 2)} Mpx) : ${line(load)}`, `La cadence ${load.fell ? 'est' : 'n’est pas'} descendue sous celle de l’écran (de ${f(1000 / normal.mean, 0)} à ${f(1000 / load.mean, 0)} i/s)${load.fell ? '' : ' ; l’écran plafonne la cadence : les coûts ci-dessous sont minorés'}.`);
    if (rows.length) out.push('technique | sans (i/s) | avec (i/s) | coût (ms) | CPU sans | CPU avec | GPU sans | GPU avec');
    for (const r of rows) out.push(`${r.name} | ${f(1000 / r.off.mean, 1)} | ${f(1000 / r.on.mean, 1)} | ${f(r.cost, 2)} | ${f(r.off.cpu)} | ${f(r.on.cpu)} | ${f(r.off.gpu)} | ${f(r.on.gpu)}`);
  }
  return out.join('\n');
}
