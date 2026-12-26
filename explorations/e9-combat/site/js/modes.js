// The two modes of pass 3, without any drawing. Both extend the fight of rhythm.js, whose rules and numbers stay as they are:
// the same instants, tolerances, judgements, energy, combos and score; only what a touch means changes. Times in ms.
import { DEFAULTS, Fight, LATE, kindOf, timing } from './rhythm.js';
import { BLOWS, RUN, isSwipe } from './gestures.js';

export const CHAIN = { beats: 4, slow: 0.15, lead: 300, tail: 500, finish: 320 }; // slow: speed of the bodies during the input; lead: a move starts this long before its contact; finish: the fifth move lands this long after the fourth

/** What each kind of hornet makes more likely: a weight of 2 instead of 1. Choice of the agent. */
export const BIAS = { lame: ['balayage', 'pique'], dard: ['uppercut', 'direct'], reine: ['rafale', 'pique'] };
/** Next glyph, never the same three times in a row. `before` is the list of the glyphs already drawn. */
export function drawGlyph(rnd, before, type) {
  const [a, b] = before.slice(-2), bag = BLOWS.filter((k) => !(a === b && k === a)).flatMap((k) => (BIAS[type].includes(k) ? [k, k] : [k]));
  return bag[Math.floor(rnd() * bag.length)];
}

/**
 * Judges a whole input from scratch, each time something new is known: a rafale takes back the two directs its first taps were read as.
 * `beats` are { at, wanted }. One answer per beat: null while it is open, else { result, err, reason, gesture, dir }; `reason` is null, 'instant' or 'geste'.
 */
export function judge(beats, gestures, T, rules, now, busy = false) {
  const free = rules.command === 'sans-chrono', taps = new Set(gestures.flatMap((g) => g.taps ?? [])), owner = new Map();
  for (const g of gestures) {
    if (g.kind === 'direct' && taps.has(g.t)) continue;
    const x = g.t - rules.lag, b = free ? beats.find((q) => !owner.has(q) && x <= q.at + T.tolerance) : beats.reduce((p, q) => (Math.abs(x - q.at) < Math.abs(x - p.at) ? q : p));
    if (b && !owner.has(b) && (free || (x - b.at >= -T.shrink / 2 && x - b.at <= LATE))) owner.set(b, g); // the first gesture near a beat counts, the others are ignored
  }
  return beats.map((b) => {
    const g = owner.get(b); if (!g) return busy || now <= b.at + T.tolerance + rules.lag ? null : { result: 'sans toucher', err: null, reason: 'instant' };
    const err = g.t - rules.lag - b.at, off = Math.abs(err), told = { err, gesture: g.kind, dir: g.dir };
    if (g.kind !== b.wanted) return b.wanted === 'rafale' && g.kind === 'direct' && (busy || now - g.t <= RUN) ? null : { ...told, result: 'mauvais geste', reason: 'geste' }; // two more taps may still come
    if (free) return { ...told, err: null, result: 'réussi', reason: null };
    return off <= T.tolerance ? { ...told, result: off <= rules.perfect ? 'parfait' : 'réussi', reason: null } : { ...told, result: err < 0 ? 'trop tôt' : 'trop tard', reason: 'instant' };
  });
}

/** « Enchaîne puis regarde »: four beats of input, then the four moves, one per beat. The rules are applied when a move lands, not when it is asked for. */
export class ChainFight extends Fight {
  phase = 'repos'; stage = 0; speed = 1; beats = []; marks = []; moves = []; gestures = []; glyphs = []; exchanges = 0; calm = false;
  /** Set by the page: the hornet on screen, and whether a finger may still become a blow. */
  foe = () => this.foes[0]; busy = () => false;
  spawn() {} // the circles come four at a time, from open()
  advance(t) {
    const step = Math.max(0, t - this.t), aim = this.phase === 'saisie' ? CHAIN.slow : 1; this.speed = this.calm ? aim : this.speed + (aim - this.speed) * (1 - Math.exp(-step * 0.012));
    this.stage += step * this.speed; super.advance(t); if (this.outcome) return;
    if (this.phase === 'repos' && t >= this.next) this.open(t);
    else if (this.phase === 'saisie') {
      this.marks = judge(this.beats, this.gestures, this.T, this.rules, t, this.busy());
      if (this.marks.every(Boolean) && (this.rules.command !== 'sans-chrono' || t >= this.beats.at(-1).at)) this.close4();
    } else if (this.phase === 'lecture') this.play();
  }
  open(t) {
    const foe = this.foe() ?? this.foes[0], T = this.T, gap = T.beat; this.phase = 'saisie'; this.exchanges++; this.gestures = [];
    this.beats = Array.from({ length: CHAIN.beats }, (_, i) => { const wanted = drawGlyph(this.rnd, this.glyphs, this.queen ? 'reine' : kindOf(foe.place)); this.glyphs.push(wanted); return { wanted, at: t + T.shrink + i * gap }; });
    this.marks = this.beats.map(() => null); this.emit('saisie', { beats: this.beats });
  }
  gesture(g) { if (this.phase !== 'saisie') return 'rien'; this.gestures.push(g); return 'compte'; }
  close4() { // the playback keeps the beat of the plain command: the slower ones are for the hand, not for the eye
    const pace = timing({ ...this.rules, command: DEFAULTS.command }, this.wave).beat; this.phase = 'lecture';
    this.moves = this.beats.map((b, i) => ({ ...b, ...this.marks[i], i, beat: b.at, at: this.stage + (i + 1) * pace })); this.flawless = this.moves.every((m) => m.result === 'parfait'); this.emit('lecture', { moves: this.moves });
  }
  play() {
    for (const m of this.moves) {
      if (!m.begun && this.stage >= m.at - CHAIN.lead) { m.begun = true; this.emit('arme', { ...m, blow: m.wanted }); }
      if (m.done || this.stage < m.at) continue; m.done = true;
      if (!this.foes.length) super.advance(this.t); if (this.outcome) return; // the wave fell under the last move: the next one is already there
      if (m.i === CHAIN.beats - 1 && this.flawless) this.emit('final', { at: m.at + CHAIN.finish });
      const foe = this.foes.find((f) => f === this.foe()) ?? this.foes[0], z = { foe: foe.id, place: foe.place, kind: kindOf(foe.place), at: m.beat, extra: { gesture: m.gesture ?? null, wanted: m.wanted, dir: m.dir, reason: m.reason, result: m.result } };
      this.spawned++; if (m.reason) this.miss(z, m.err); else this.hit(z, m.err); if (this.outcome) return;
    }
    if (this.stage >= this.moves.at(-1).at + CHAIN.tail) this.phase = 'repos';
  }
}

/** Which blows get through each stance. « attaque » is not in the table: only a swipe answers it, and it is a dodge. */
export const THROUGH = { garde: ['balayage', 'pique'], dessus: ['uppercut'], ouvert: BLOWS };
/** 'passe', 'bloque', 'esquive', or 'geste' for a tap while the hornet attacks. */
export const answer = (stance, kind) => (stance === 'attaque' ? (isSwipe(kind) ? 'esquive' : 'geste') : THROUGH[stance].includes(kind) ? 'passe' : 'bloque');

/** « Gestes »: any gesture on the beat strikes; the stance of the hornet says whether it gets through. */
export class StanceFight extends Fight {
  since = 0; due = 4; harmless = false; bonus = 0; slip = 0; busy = () => false;
  constructor(...all) {
    super(...all); this.stance = this.fresh();
    const tell = this.emit; this.emit = (type, e) => { if (!this.harmless || (type !== 'salve' && type !== 'grace')) tell(type, e); }; // a blocked blow does no damage at all, not even through its combo
  }
  /** Every fourth to sixth beat it attacks (choice of the agent). */
  fresh() { return this.since >= this.due ? 'attaque' : this.rnd() < 0.5 ? 'garde' : 'dessus'; }
  turn(got, fallen) {
    const was = this.stance; this.since++;
    if (was === 'attaque') { this.since = 0; this.due = 4 + Math.floor(this.rnd() * 3); }
    if (fallen || was === 'ouvert') this.stance = this.fresh(); else if (was === 'attaque' || got === 'passe') this.stance = 'ouvert'; else if (this.since >= this.due) this.stance = 'attaque';
  }
  hit(z, err) {
    const kind = z.extra?.gesture ?? 'direct', { stance, rules } = this, got = answer(stance, kind); z.extra = { ...z.extra, gesture: kind, stance, foe: z.foe, got };
    if (got === 'geste') { Object.assign(z.extra, { reason: 'geste', result: 'mauvais geste' }); this.miss(z, err); return; }
    if (got === 'bloque') { z.extra.reason = 'bloqué'; this.rules = { ...rules, perfect: -1 }; } // on the beat, but worth a "Bien" at best
    this.harmless = got !== 'passe'; this.bonus = kind === 'rafale' ? 2 : 0; super.hit(z, err); this.harmless = false; this.bonus = 0; this.rules = rules;
    this.held(z); this.turn(got, !this.foes.some((f) => f.id === z.foe));
  }
  wound(foe, points) { if (this.harmless) return; const more = this.bonus; this.bonus = 0; super.wound(foe, points + more); }
  miss(z, err) {
    if (err === null && this.busy()) return; // a finger landed in time and is still drawing its gesture
    z.extra = { gesture: null, stance: this.stance, reason: 'instant', ...z.extra }; super.miss(z, err); this.held(z); this.turn('manque', false);
  }
  /** Waiting for the end of a gesture must not shift the circles that follow. */
  held(z) { this.slip = Math.max(0, this.t - (z.at + this.T.tolerance + this.rules.lag)); }
  spawn(t) { super.spawn(t - this.slip); this.slip = 0; }

  gesture(g) {
    if (this.outcome) return 'rien'; const open = this.zones.filter((q) => !q.armed).sort((a, b) => a.at - b.at)[0], used = (t) => this.log.findLast((q) => q.down === t) ?? this.zones.find((q) => q.extra?.down === t);
    if (g.kind === 'rafale') { // its first tap has already struck as a direct: the two others add their hits to it
      const first = used(g.taps[0]); if (!first || used(g.taps[1])) return this.gesture({ ...g, kind: 'direct', t: g.third, taps: undefined });
      if (first.armed) { first.extra.gesture = 'rafale'; return 'rafale'; }
      first.gesture = 'rafale'; const foe = this.foes.find((f) => f.id === first.foe); if (first.got === 'passe' && foe) { this.emit('rafale', first); this.wound(foe, 2); } return 'rafale';
    }
    const at = g.t - this.rules.lag, last = this.log.at(-1), extra = { gesture: g.kind, dir: g.dir, down: g.t };
    if (this.rules.command === 'sans-chrono' && last && g.t - last.down <= RUN) return 'rien'; // the tail of a rafale must not answer the next circle
    if (this.rules.command !== 'sans-chrono' && last && !(open && open.at - at < Math.abs(at - last.at))) { // nearer the beat already judged: the tail of a rafale, or a late touch
      if (last.result !== 'sans toucher' || at - last.at > LATE) return 'rien';
      Object.assign(last, extra, { err: at - last.at, result: 'trop tard' }); return 'tard';
    }
    return this.tap(g.t, null, extra);
  }
}

/** Counts for the record: a blocked blow stays a « Bien », and is counted apart. */
export function tally(fight, read = {}) {
  const why = (r) => fight.log.filter((q) => q.reason === r).length, wrong = why('geste');
  return { beats: fight.log.length, exchanges: fight.exchanges ?? 0, read: Object.fromEntries(BLOWS.map((k) => [k, read[k] ?? 0])), perfect: fight.perfects, good: fight.hits - fight.perfects, bad: fight.misses, instant: fight.misses - wrong, wrong, blocked: why('bloqué') };
}
