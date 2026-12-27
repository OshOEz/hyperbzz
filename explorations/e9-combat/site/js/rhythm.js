// The ambush, without any drawing: zones, tolerance, combo, energy. Times are in milliseconds on the fight's own clock.
// Default values are those of section 8 of the rules document.
export const DEFAULTS = {
  first: 1200, last: 800, queen: 700, tolerance: 150, perfect: 60, zones: 2, pause: 0, perWave: 15, health: 5,
  damage: 3, cap: 50, lag: 0, command: 'rythme', foe: 'frelons',
};
export const WAVES = 4, NEWCOMERS = 3, PLACES = 5, BREATH = 2600, LATE = 500;
export const kindOf = (place) => (place % 2 ? 'dard' : 'lame'); // far places are for the dart, near ones for the blade

/** What the rules give for one wave, 1 to WAVES. The two assisted commands are slower and show one circle at a time. */
export function timing(r, wave) {
  const easy = r.command !== 'rythme', base = r.foe === 'reine' ? r.queen : r.first * (r.last / r.first) ** ((wave - 1) / (WAVES - 1));
  const shrink = base * (easy ? 1.5 : 1), tolerance = r.tolerance * (easy ? 2 : 1), zones = easy ? 1 : r.zones;
  return { shrink, tolerance, zones, beat: (shrink + tolerance) / zones + r.pause }; // a new circle every beat never puts more than `zones` on screen
}

export class Fight {
  constructor(rules, energy, emit = () => {}, rnd = Math.random) {
    Object.assign(this, { rules, energy, emit, rnd, t: 0, wave: 0, foes: [], zones: [], log: [], lost: 0, combo: 0, best: 0, score: 0, hits: 0, perfects: 0, misses: 0, aside: 0, outcome: null });
    this.queen = rules.foe === 'reine'; this.ids = 0; this.startWave();
  }
  startWave() {
    this.wave++; this.spawned = 0; this.next = this.t + BREATH; this.T = timing(this.rules, this.wave); this.count = this.rules.perWave * (this.queen ? 2 : 1);
    const free = [...Array(PLACES).keys()].filter((p) => !this.foes.some((f) => f.place === p)), health = this.rules.health * (this.queen ? WAVES : 1); // survivors of the last wave stay
    for (const place of this.queen ? [0] : free.slice(0, NEWCOMERS)) this.foes.push({ id: this.ids++, place, health, full: health });
    this.emit('vague', { wave: this.wave });
  }
  get multiplier() { return Math.min(3, 1 + this.combo * 0.1); }

  advance(t) {
    this.t = t;
    for (const z of [...this.zones]) {
      if (this.outcome || !this.zones.includes(z)) continue; // a volley may have cleared it
      if (z.armed) { if (t >= z.at) this.hit(z, null); } else if (t > z.at + this.T.tolerance + this.rules.lag) this.miss(z, null);
    }
    if (this.outcome) return;
    const over = !this.foes.length || (this.spawned >= this.count && !this.zones.length);
    if (over) { if (this.queen || this.wave === WAVES) this.finish(this.foes.length ? 'perdue' : 'gagnee'); else this.startWave(); return; }
    if (this.spawned < this.count && t >= this.next && this.zones.length < this.T.zones) this.spawn(t);
  }
  spawn(t) {
    const busy = new Set(this.zones.map((z) => z.place)), all = this.queen ? [...Array(PLACES).keys()].map((place) => ({ place, foe: this.foes[0] })) : this.foes.map((foe) => ({ place: foe.place, foe }));
    let free = all.filter((c) => !busy.has(c.place)); if (!free.length) return;
    if (free.length > 1) free = free.filter((c) => c.place !== this.lastPlace);
    const { place, foe } = free[Math.floor(this.rnd() * free.length)], born = t - this.next < 60 ? this.next : t; // a steady beat, whatever the frame rate
    const zone = { n: this.log.length + this.zones.length + 1, foe: foe.id, place, kind: kindOf(place), born, at: born + this.T.shrink };
    this.zones.push(zone); this.lastPlace = place; this.spawned++; this.next = born + this.T.beat; this.emit('cercle', zone);
  }

  /** `place` is the zone under the finger, or null when the whole screen counts. Returns what the touch did. */
  tap(t, place = null, extra = {}) {
    const at = t - this.rules.lag, z = this.zones.filter((q) => !q.armed && (place === null || q.place === place)).sort((a, b) => a.at - b.at)[0];
    if (this.rules.command === 'sans-chrono') { if (!z) return 'rien'; z.armed = true; z.extra = extra; return 'arme'; } // the blow lands by itself at the right moment
    const err = z ? at - z.at : -Infinity;
    if (err < -this.T.shrink / 2) { // a second tap, or a very late one: never counted against the player
      const late = this.log.findLast((q) => q.result === 'sans toucher' && at - q.at < LATE && (place === null || q.place === place));
      if (!late) return 'rien';
      Object.assign(late, extra, { err: at - late.at, result: 'trop tard' }); return 'tard';
    }
    z.extra = extra;
    if (Math.abs(err) <= this.T.tolerance) this.hit(z, err); else this.miss(z, err);
    return 'compte';
  }
  close(z, err, result) {
    this.zones = this.zones.filter((q) => q !== z);
    const entry = { n: this.log.length + 1, wave: this.wave, kind: z.kind, place: z.place, at: z.at, err, result, combo: this.combo, energy: this.energy, ...z.extra };
    this.log.push(entry); return entry;
  }
  hit(z, err) {
    const perfect = err !== null && Math.abs(err) <= this.rules.perfect;
    this.combo++; this.best = Math.max(this.best, this.combo); this.hits++; if (perfect) this.perfects++;
    this.score += Math.round(100 * (perfect ? 1.5 : 1) * this.multiplier);
    const entry = this.close(z, err, perfect ? 'parfait' : 'réussi'); this.emit('coup', { ...entry, double: this.combo % 3 === 0 });
    this.wound(this.foes.find((f) => f.id === z.foe), this.combo % 3 === 0 ? 2 : 1);
    if (this.combo % 5 === 0 && this.foes.length) { this.emit('salve', { places: this.foes.map((f) => f.place) }); for (const f of [...this.foes]) this.wound(f, 1); }
    if (this.combo % 10 === 0 && this.foes.length) { this.emit('grace', { place: this.foes[0].place }); this.wound(this.foes[0], this.queen ? 5 : Infinity); }
  }
  wound(foe, points) {
    foe.health -= points; if (foe.health > 0) return;
    this.foes = this.foes.filter((f) => f !== foe); this.zones = this.zones.filter((z) => z.foe !== foe.id); this.emit('abattu', { place: foe.place });
  }
  miss(z, err) {
    const loss = Math.min(this.rules.damage, this.rules.cap - this.lost, this.energy);
    this.combo = 0; this.misses++; this.lost += loss; this.energy -= loss;
    this.emit('manque', { ...this.close(z, err, err === null ? 'sans toucher' : err < 0 ? 'trop tôt' : 'trop tard'), loss });
    if (this.energy <= 0) this.finish('couchee');
  }
  finish(outcome) { this.outcome = outcome; this.zones = []; this.emit('fin', { outcome }); }
}

const quantile = (list, q) => { const s = [...list].sort((a, b) => a - b), k = (s.length - 1) * q, i = Math.floor(k); return s.length ? s[i] + ((s[i + 1] ?? s[i]) - s[i]) * (k - i) : 0; };
/** Answers "does 0.15 s hold?": how many touches fall inside each tolerance, as they came and once the median delay is removed. */
export function touchStats(log) {
  const errs = log.filter((q) => q.err !== null).map((q) => q.err), median = quantile(errs, 0.5);
  return {
    n: errs.length, median, spread: quantile(errs.map((e) => Math.abs(e - median)), 0.5), untouched: log.filter((q) => q.result === 'sans toucher').length,
    within: [60, 100, 150, 200, 300].map((ms) => ({ ms, raw: errs.filter((e) => Math.abs(e) <= ms).length / (errs.length || 1), centred: errs.filter((e) => Math.abs(e - median) <= ms).length / (errs.length || 1) })),
    handler: quantile(log.filter((q) => q.handler !== undefined).map((q) => q.handler), 0.5), reach: quantile(log.filter((q) => q.px !== undefined).map((q) => q.px), 0.5),
  };
}
export { quantile };
