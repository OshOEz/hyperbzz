// The two modes of pass 3, without a browser: the exchange (four judgements in, four outcomes out) and the stance table.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BLOWS } from '../../site/js/gestures.js';
import { BIAS, CHAIN, ChainFight, StanceFight, answer, drawGlyph, judge, tally } from '../../site/js/modes.js';
import { DEFAULTS, Fight, timing } from '../../site/js/rhythm.js';
import { mulberry32 } from '../../site/js/tile.js';

const FRAME = 1000 / 60, OTHER = { direct: 'pique', rafale: 'pique', balayage: 'pique', uppercut: 'pique', pique: 'uppercut' };
/** The samples a finger would give: a rafale is read as two directs, then as itself. */
const gestures = (kind, t) => (kind === 'rafale' ? [{ kind: 'direct', t, end: t + 60 }, { kind: 'direct', t: t + 120, end: t + 180 }, { kind: 'rafale', t, taps: [t, t + 120], third: t + 240, end: t + 300 }] : [{ kind, t, end: t + 80, ...(kind === 'balayage' && { dir: 1 }) }]);

/** One fight at 60 pictures per second. `hand(beat, i)` gives [kind, error] or null, `i` counting the beats of the whole fight. */
function chain(hand, { rules = {}, seed = 1, energy = 100, stop = Infinity } = {}) {
  const events = []; let f = null; f = new ChainFight({ ...DEFAULTS, ...rules }, energy, (type, e) => events.push({ type, t: f?.t ?? 0, stage: f?.stage ?? 0, ...e }), mulberry32(seed)); let t = 0, todo = [], n = 0; f.busy = () => todo.some((g) => g.t <= t && t < g.end);
  while (!f.outcome && f.exchanges <= stop && t < 900000) {
    t += FRAME; for (const g of todo.filter((q) => q.end <= t)) { f.gesture(g); todo.splice(todo.indexOf(g), 1); }
    f.advance(t); while (events.length > n) { const e = events[n++]; if (e.type === 'saisie') todo = e.beats.flatMap((b, i) => { const g = hand(b, (f.exchanges - 1) * 4 + i); return g ? gestures(g[0], b.at + g[1]) : []; }); }
  }
  return { f, events };
}

test('four judgements in, the right four outcomes out', () => {
  const hand = (b, i) => [[b.wanted, 10], [b.wanted, 100], [OTHER[b.wanted], 0], null][i] ?? null, { events } = chain(hand, { stop: 1 });
  const out = events.filter((e) => ['coup', 'manque'].includes(e.type)).slice(0, 4);
  assert.deepEqual(out.map((e) => [e.type, e.result, e.reason]), [['coup', 'parfait', null], ['coup', 'réussi', null], ['manque', 'mauvais geste', 'geste'], ['manque', 'sans toucher', 'instant']]);
  assert.deepEqual(out.map((e) => e.loss ?? 0), [0, 0, 3, 3]); assert.deepEqual(out.map((e) => e.combo), [1, 2, 0, 0]);
});
test('too early and too late are wrong instants, and the energy follows the rules', () => {
  const { events } = chain((b, i) => [[b.wanted, -200], [b.wanted, 160], [b.wanted, 150], [b.wanted, 61]][i] ?? null, { stop: 1 }), out = events.filter((e) => ['coup', 'manque'].includes(e.type)).slice(0, 4);
  assert.deepEqual(out.map((e) => [e.result, e.reason]), [['trop tôt', 'instant'], ['trop tard', 'instant'], ['réussi', null], ['réussi', null]]);
});
test('the four moves come in order, one per beat, after the input is closed, and the exchange lasts about 6.5 s', () => {
  const { events, f } = chain((b) => [b.wanted, 100], { stop: 2 }), pace = timing(DEFAULTS, 1).beat, [first, second] = events.filter((e) => e.type === 'saisie'), start = events.find((e) => e.type === 'lecture'), hits = events.filter((e) => e.type === 'coup').slice(0, 4);
  assert.ok(start.t >= first.beats[3].at); assert.deepEqual(hits.map((h, i) => Math.floor((h.stage - start.stage - (i + 1) * pace) / FRAME)), [0, 0, 0, 0]); assert.deepEqual(hits.map((h) => h.gesture), first.beats.map((b) => b.wanted));
  assert.ok(second.t - first.t > 5800 && second.t - first.t < 7300, `${second.t - first.t} ms`); assert.equal(first.beats[1].at - first.beats[0].at, pace); assert.equal(f.beats.length, 4);
});
test('the fifth move only after four "parfait", before the fourth lands', () => {
  const all = chain((b) => [b.wanted, 0], { stop: 1 }).events.map((e) => e.type); assert.ok(all.indexOf('final') > 0); assert.equal(all.slice(0, all.indexOf('final')).filter((k) => k === 'coup').length, 3);
  assert.ok(!chain((b, i) => [b.wanted, i === 2 ? 80 : 0], { stop: 1 }).events.some((e) => e.type === 'final'));
});
test('gestures made during the playback are ignored', () => {
  const { f } = chain((b) => [b.wanted, 0], { stop: 0 }); f.phase = 'lecture'; f.gestures = []; assert.equal(f.gesture({ kind: 'direct', t: 0 }), 'rien'); assert.equal(f.gestures.length, 0);
});
test('the bodies slow down to 15 % during the input, by a cut with less movement', () => {
  for (const calm of [false, true]) { const f = new ChainFight(DEFAULTS, 100, () => {}, mulberry32(1)); f.calm = calm; let t = 0; while (f.phase !== 'saisie') f.advance(t += FRAME); f.advance(t += FRAME); if (calm) assert.equal(f.speed, CHAIN.slow); else assert.ok(f.speed > 0.7); for (let i = 0; i < 60; i++) f.advance(t += FRAME); assert.ok(f.speed < 0.151); }
});
test('whole ambushes: won without a fault, 50 points at most without a touch, in bed from 40', () => {
  const won = chain((b) => [b.wanted, 0]); assert.equal(won.f.outcome, 'gagnee'); assert.equal(won.f.energy, 100); assert.equal(won.f.misses, 0); assert.equal(won.f.best, won.f.hits);
  const lost = chain(() => null); assert.deepEqual([lost.f.outcome, lost.f.lost, lost.f.log.length], ['perdue', 50, 60]); const bed = chain(() => null, { energy: 40 }); assert.deepEqual([bed.f.outcome, bed.f.energy, bed.f.misses], ['couchee', 0, 14]);
  for (let seed = 1; seed < 40; seed++) { const rnd = mulberry32(seed); for (const foe of ['frelons', 'reine']) assert.ok(chain((b) => (rnd() < 0.2 ? null : [rnd() < 0.1 ? OTHER[b.wanted] : b.wanted, rnd() * 240 - 120]), { seed, rules: { foe } }).f.outcome); }
});
test('same score as « Rythme » for the same judgements', () => {
  const { f } = chain((b, i) => (i % 7 === 6 ? null : [b.wanted, i % 2 ? 100 : 0])), g = new Fight(DEFAULTS, 100); g.foes = [{ id: 0, place: 0, health: 1e9 }];
  for (const q of f.log) { const z = { foe: 0, place: 0, kind: 'lame', at: 0 }; if (q.reason) g.miss(z, q.err); else g.hit(z, q.err); } assert.deepEqual([f.score, f.hits, f.perfects, f.misses, f.best, f.energy], [g.score, g.hits, g.perfects, g.misses, g.best, g.energy]);
});
test('rafale: one tap on its beat waits, then is a wrong gesture; three taps on a dot are a wrong gesture', () => {
  const T = timing(DEFAULTS, 1), one = [{ at: 1000, wanted: 'rafale' }]; assert.deepEqual(judge(one, gestures('direct', 1000), T, DEFAULTS, 1400), [null]); assert.equal(judge(one, gestures('direct', 1000), T, DEFAULTS, 1601)[0].reason, 'geste');
  assert.equal(judge(one, gestures('rafale', 1050), T, DEFAULTS, 1400)[0].result, 'parfait'); const dot = [{ at: 1000, wanted: 'direct' }], all = gestures('rafale', 1000); assert.equal(judge(dot, all.slice(0, 1), T, DEFAULTS, 1100)[0].result, 'parfait'); assert.equal(judge(dot, all, T, DEFAULTS, 1400)[0].reason, 'geste');
});
test('« Sans chrono »: the order counts, not the instant; « Tempo large »: 0.3 s', () => {
  const soon = chain((b) => [b.wanted, -500], { rules: { command: 'sans-chrono' }, stop: 1 }).f.log.slice(0, 4); assert.deepEqual(soon.map((q) => q.result), Array(4).fill('réussi')); const wide = chain((b) => [b.wanted, 290], { rules: { command: 'tempo-large' }, stop: 1 }).f.log.slice(0, 4); assert.deepEqual(wide.map((q) => q.result), Array(4).fill('réussi'));
});
test('glyphs: never three alike in a row, each hornet leans towards its two blows, same seed same draw', () => {
  for (const type of Object.keys(BIAS)) {
    const run = (seed) => { const rnd = mulberry32(seed), all = []; for (let i = 0; i < 6000; i++) all.push(drawGlyph(rnd, all, type)); return all; }, all = run(4); assert.deepEqual(all, run(4)); assert.ok(all.every((k, i) => i < 2 || !(k === all[i - 1] && k === all[i - 2])));
    const share = (k) => all.filter((q) => q === k).length; assert.ok(BLOWS.every((k) => share(k) > 600)); assert.ok(BIAS[type].every((k) => BLOWS.every((o) => BIAS[type].includes(o) || share(k) > 1.4 * share(o))));
  }
});

test('stance table', () => {
  const row = (stance) => BLOWS.map((k) => answer(stance, k)); // direct, rafale, balayage, uppercut, pique
  assert.deepEqual(row('garde'), ['bloque', 'bloque', 'passe', 'bloque', 'passe']); assert.deepEqual(row('dessus'), ['bloque', 'bloque', 'bloque', 'passe', 'bloque']);
  assert.deepEqual(row('ouvert'), Array(5).fill('passe')); assert.deepEqual(row('attaque'), ['geste', 'geste', 'esquive', 'esquive', 'esquive']);
});
/** A fight stopped on its first circle, with the stance asked for. */
function facing(stance, rules = {}) { const events = [], f = new StanceFight({ ...DEFAULTS, ...rules }, 100, (type, e) => events.push({ type, ...e }), mulberry32(2)); f.advance(2600); f.stance = stance; const z = f.zones[0]; return { f, z, events, health: () => f.foes.reduce((s, q) => s + q.health, 0) }; }
const strike = (s, kind, err = 0) => { for (const g of gestures(kind, s.z.at + err)) s.f.gesture(g); return s.f.log[0]; };
test('a blocked blow is a "Bien" that hurts nobody', () => { const s = facing('garde'), q = strike(s, 'direct'); assert.deepEqual([q.result, q.reason, s.f.hits, s.f.perfects, s.f.energy, s.health(), s.f.stance], ['réussi', 'bloqué', 1, 0, 100, 15, 'garde']); assert.equal(tally(s.f).blocked, 1); assert.equal(s.f.rules.perfect, 60); });
test('a blow that gets through staggers it: it is open for the next beat', () => { const s = facing('garde'), q = strike(s, 'balayage'); assert.deepEqual([q.result, q.reason, s.health(), s.f.stance], ['parfait', undefined, 14, 'ouvert']); });
test('a rafale in the open is worth three hits, a direct one', () => { const a = facing('ouvert'); strike(a, 'rafale'); assert.equal(a.health(), 12); assert.equal(a.f.log[0].gesture, 'rafale'); assert.equal(a.f.log.length, 1); const b = facing('ouvert'); strike(b, 'direct'); assert.equal(b.health(), 14); const c = facing('garde'); strike(c, 'rafale'); assert.equal(c.health(), 15); });
test('dodge: no energy lost, no damage, then open; a tap or nothing lets the attack through', () => {
  const a = facing('attaque'), q = strike(a, 'balayage', 40); assert.deepEqual([q.got, q.result, a.f.energy, a.health(), a.f.stance], ['esquive', 'parfait', 100, 15, 'ouvert']);
  const b = facing('attaque'); assert.deepEqual([strike(b, 'direct').result, b.f.log[0].reason, b.f.energy], ['mauvais geste', 'geste', 97]); const c = facing('attaque'); c.f.advance(c.z.at + 151); assert.deepEqual([c.f.log[0].reason, c.f.energy], ['instant', 97]);
});
test('« Sans chrono »: a rafale answers one circle only, and still has its three hits', () => {
  const s = facing('ouvert', { command: 'sans-chrono' }), [a, b, c] = gestures('rafale', s.z.at - 40); s.f.gesture(a); s.f.advance(s.z.at + 1); assert.equal(s.f.log.length, 1); s.f.advance(s.z.at + 400); assert.ok(s.f.zones.length); s.f.gesture(b); s.f.gesture(c); assert.ok(!s.f.zones[0].armed); assert.equal(s.f.log[0].gesture, 'rafale'); assert.equal(s.health(), 12);
});
test('a gesture still being drawn holds the beat, and the next circles do not shift', () => {
  const s = facing('garde'); let busy = true; s.f.busy = () => busy; for (let t = 2600; t < s.z.at + 260; t += FRAME) s.f.advance(t); assert.equal(s.f.log.length, 0); s.f.gesture({ kind: 'pique', t: s.z.at + 140 }); assert.equal(s.f.log[0].result, 'réussi'); busy = false;
  const next = s.f.zones[0].born; s.f.advance(s.z.at + 270); assert.ok(Math.abs(s.f.zones.at(-1).born - next - s.f.T.beat) < 1e-6);
});
test('a late touch is measured, not counted against the next circle', () => { const s = facing('garde'); s.f.advance(s.z.at + 151); assert.equal(s.f.gesture({ kind: 'pique', t: s.z.at + 200 }), 'tard'); assert.deepEqual([s.f.log.length, s.f.log[0].result, s.f.misses], [1, 'trop tard', 1]); });
test('it attacks now and then, and whole ambushes end', () => {
  for (let seed = 1; seed < 40; seed++) for (const rules of [{}, { foe: 'reine' }, { command: 'sans-chrono' }, { command: 'tempo-large' }]) {
    const f = new StanceFight({ ...DEFAULTS, ...rules }, 100, () => {}, mulberry32(seed)), good = { garde: 'balayage', dessus: 'uppercut', ouvert: 'rafale', attaque: 'pique' }, seen = new Set(); let t = 0, todo = [];
    while (!f.outcome && t < 900000) { f.advance(t += FRAME); const z = f.zones.find((q) => !q.armed); if (z && t >= z.at - FRAME) { seen.add(f.stance); todo.push(...gestures(good[f.stance], z.at)); } for (const g of todo.filter((q) => q.end - 60 <= t)) { f.gesture(g); todo.splice(todo.indexOf(g), 1); } if (z && f.zones.includes(z) && !z.armed && !todo.length) todo = []; }
    assert.equal(f.outcome, 'gagnee', `${seed} ${JSON.stringify(rules)} ${f.misses}`);
  }
});
