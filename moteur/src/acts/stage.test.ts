import assert from 'node:assert/strict';
import test from 'node:test';
import type { Player, State } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import { HOUR } from '../../../commun/sun.ts';
import type { Sites } from '../../../commun/kinds.ts';
import route from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import type { Line } from '../../../commun/line.ts';
import { CALM } from '../../../commun/weather.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { BLOCKED } from '../scene/blocked.ts';
import { BEFORE, perchOn } from '../scene/station.ts';
import { createNet } from '../net.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { SIXTEEN, towerless } from '../scene/village.fake.ts';
import { INN, innOf } from './act.ts';
import { GAGS } from './gags/index.ts';
import { EXIT, exitOf } from './exit.ts';
import { JOIN, PULL, joinOf, withCup } from './join.ts';
import { createStage, stationOf } from './stage.ts';

const sites = known as unknown as Sites, line = route as unknown as Line, NOW = Date.UTC(2026, 5, 21, 12), S = 63_300, HALT = { id: 'sarras', s: S, name: 'Boucle-d’Ambre', place: 'Sarras' }; // without a kind: a station with no village under it
/** At noon, two hours after she landed there. */
const state = (flight: Partial<Flight> = {}, over: Partial<State> = {}): State => ({
  now: NOW, pseudo: 'Miellette', sister: 1, town: 'lyon', talk: null, lineVersion: 1, pace: 1, tookOffAt: NOW - 9 * HOUR, halt: HALT, stops: [], coffee: false, speed: 0, weather: CALM, skyKnown: true, sunrise: NOW - 8 * HOUR, sunset: NOW + 8 * HOUR, outfit: [],
  forecast: { landsAt: NOW - 2 * HOUR, landsS: S }, plateau: null, wind48: [], ...over,
  flight: { phase: 'resting', s: S, t: NOW - 2 * HOUR, stage: 2, wokenAt: NOW - 4 * HOUR, destination: null, free: false, energy: 60, ...flight },
});
const flies = (flight: Partial<Flight> = {}) => state({ phase: 'flying', t: NOW, stage: 3, wokenAt: NOW, destination: 80_000, ...flight }, { speed: 25 });
/** A stage over a landscape that is all there. `play`: pictures at 10 per second until the act is over, and their number. */
function open(calm = false) {
  const { page } = fakePage(), stage = createStage(fr, { line }, sites, calm);
  const next = (now: State, s = now.flight.s, idle = true, seconds = 0.1) => { const picture = stage.next(now, s, idle, seconds); stage.drawn(0); return picture; };
  const play = (now: State, s?: number) => { for (let i = 0; i < 300; i++) if (!next(now, s)) return i; throw new Error('it never ends'); };
  return { page, stage, next, play };
}

test('an arrival plays when she lands under the eyes of the player, from the very picture before', () => {
  const { next, play, stage } = open(), before = flies({ stage: 2, wokenAt: NOW - 4 * HOUR });
  assert.equal(next(before, S - 5), null);
  const first = next(state())!;
  assert.deepEqual([first.staged.place, first.station, first.cut], [EXIT.long[0].place, { s: S, name: HALT.name }, false]);
  assert.ok(play(state()) > 100 && !stage.on); assert.equal(next(state()), null);
});
test('and at the first look after one that nobody saw: then it cuts. Never twice, even in a page loaded again in its middle', () => {
  const { next } = open(); assert.equal(next(state())!.cut, true);
  const again = createStage(fr, { line }, sites, false); assert.equal(again.next(state(), S, true, 0.1), null);
});
test('the last words of an act are emptied when another bee is on show', () => {
  const { stage, next, play } = open(), words = () => stage.box.querySelector('p')!.textContent;
  next(flies({ stage: 2, wokenAt: NOW - 4 * HOUR }), S - 5); play(state());
  assert.match(words(), /Boucle-d’Ambre/); next(state()); assert.match(words(), /Boucle-d’Ambre/);
  next({ ...flies({ s: 9000 }), sister: 2 }); assert.equal(words(), '');
});
test('never for a birth, never at the end of the line, and never over something else: it waits, and plays once the picture is free', () => {
  assert.equal(open().next(state({ stage: 0, wokenAt: null })), null);
  assert.equal(open().next(state({ phase: 'arrived' })), null);
  const { next } = open(), before = flies({ stage: 2, wokenAt: NOW - 4 * HOUR });
  next(before, S - 5);
  for (let i = 0; i < 5; i++) assert.equal(next(state(), S, false), null);
  assert.equal(next(state())!.cut, true); // she has been seen on her chair since
});
test('a dialog that opens over an act ends it', () => {
  const { next, stage } = open(); next(state());
  for (let i = 0; i < 4; i++) next(state(), S, false);
  assert.equal(stage.on, false);
});
test('a departure plays only when it was granted, and goes on from her chair', () => {
  const { stage, next, play } = open(), rests = state(); play(rests);
  stage.leaving(rests); assert.equal(next(flies(), S + 1), null); // refused, or without an answer: another screen, or a page loaded again
  const other = open(); other.play(rests);
  other.stage.leaving(rests)();
  assert.ok('act' in other.page.body.dataset, 'before the next picture');
  const first = other.next(flies(), S + 1)!;
  assert.deepEqual([first.staged.place, first.staged.posture.name, first.cut, first.station], [INN, 'put', false, { s: S, name: HALT.name }]);
});
test('the long stretch is for the first departure of the day', () => {
  const { stage, next, play } = open(); play(state());
  /** Pictures at 10 per second that a departure from `from` lasts: she is truly 50 m past the station. */
  const leaves = (from: State) => { stage.leaving(from)(); return play(flies({ stage: from.flight.stage + 1 }), S + BEFORE + 50); };
  const lasts = (seconds: number) => (count: number) => assert.ok(Math.abs(count - seconds * 10) <= 2, `${count} pictures for ${seconds} s`);
  const end = (cues: { at: number }[], pull: number) => cues.at(-1)!.at + pull, night = { sunset: NOW - HOUR };
  lasts(end(withCup(JOIN.quick), PULL.quick))(leaves(state())); // at noon, without the coffee
  lasts(end(withCup(JOIN.long), PULL.long))(leaves(state({}, { coffee: true })));
  lasts(end(JOIN.short, PULL.short))(leaves(state({}, night))); // asleep: her hands are empty
  lasts(end(withCup(JOIN.short), PULL.short))(leaves(state({}, { coffee: true })));
  lasts(end(withCup(JOIN.wink), PULL.wink))(leaves(state({ stage: 5 })));
  assert.equal(next(flies(), S + 200), null);
});
test('asked for less motion, both are the calm ones, and they cut', () => {
  const { stage, next, play } = open(true);
  assert.deepEqual([next(state())!.staged.place, play(state()) < 26], [EXIT.calm[0].place, true]);
  stage.leaving(state())(); const first = next(flies())!; assert.deepEqual([first.staged.place, first.cut], [JOIN.calm[0].place, true]);
});
test('at night the veil is dark', () => {
  const { stage, next } = open(); next(state({}, { sunset: NOW - HOUR })); assert.equal(stage.veil.className, 'dark');
  const day = open(); day.next(state()); assert.equal(day.stage.veil.className, '');
});
test('an inn of fortune has no name, stands clear of the roofs, and the tube counts from there', () => {
  const [from, to] = BLOCKED['lyon-valensole'].reduce((most, one) => (one[1] - one[0] > most[1] - most[0] ? one : most)), s = to - 1, lost = state({ s }, { halt: null }), { stage, next, play } = open();
  assert.ok(s - from > 200); assert.deepEqual(stationOf(lost, sites, line), { s: from, name: null });
  next(flies({ stage: 2, wokenAt: lost.flight.wokenAt }), s); assert.equal(next(lost)!.cut, true); // not where she flew a picture ago
  play(lost);
  stage.leaving(lost)();
  const real = s + 60; let last = next(flies({ s }), real)!;
  assert.equal(last.station.s, from);
  for (let picture = last; picture; ) { last = picture; picture = next(flies({ s }), real)!; }
  assert.ok(Math.abs(from + BEFORE + last.staged.place[2] - real) < 10, `${last.staged.place}`); assert.equal(stage.back(), false); // a tenth of a second before the end; and no veil: the tube takes her all the way
});
test('another screen that sends her away, or another bee, ends the way out; without a hive nothing plays', () => {
  const { stage, next, page } = open();
  next(state()); assert.equal(next(flies()), null); assert.deepEqual([stage.on, stage.back(), stage.back()], [false, true, false]);
  next(state({ wokenAt: NOW + HOUR, stage: 4 })); assert.ok(stage.on);
  stage.stop(); assert.deepEqual([stage.on, 'act' in page.body.dataset], [false, false]);
});
test('the act never touches the state: what is asked of the server is the same with it, without it, and skipped', async t => {
  t.mock.timers.enable({ apis: ['setTimeout'] }); // the net plans its next question
  const asked = async (way: 'played' | 'skipped' | 'none') => {
    const { page, stage, next, play } = open(), heard: string[] = [];
    let now = state();
    const net = createNet(async (method, path, body) => { heard.push(`${method} ${path} ${JSON.stringify(body ?? null)}`); if (path === 'bees/1/depart') now = flies(); return { status: 200, body: path === 'player' ? { bees: [{ sister: 1, town: 'lyon', phase: now.flight.phase, talk: false, landsAt: null }], scenes: [] } as unknown as Player : now }; });
    await net.refresh();
    const show = () => { if (way === 'none') return; next(net.state!); if (way === 'skipped') page.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' })); play(net.state!, S + 60); };
    show();
    const granted = stage.leaving(net.state!); await net.depart({ village: 'tain' }); granted();
    assert.deepEqual(net.state, flies()); show(); assert.deepEqual(net.state, flies());
    await net.refresh(); return heard;
  };
  const without = await asked('none');
  assert.equal(without.length, 5); assert.deepEqual([await asked('played'), await asked('skipped')], [without, without]);
});
test('after the act the focus goes to what can be done next', () => {
  const { page, play } = open(), nav = page.body.appendChild(page.createElement('button')); nav.id = 'vision';
  play(state()); assert.equal(page.activeElement, nav);
});

const at = (id: 'lyon' | 'entraigues', flight: Partial<Flight> = {}, over: Partial<State> = {}) => { const [s, name, place] = id === 'lyon' ? [0, 'Traboule-Miel', 'Lyon'] as const : [201_423, 'Entre-deux-Nectars', 'Bédarrides'] as const; return state({ s, ...flight }, { halt: { id, s, name, place, kind: 'clearing' }, ...over }); };
test('she lands at Bédarrides, were there no tower, and rides down; she leaves the tower of Lyon', () => {
  towerless('entraigues', () => {
    const { next, play } = open(), landed = at('entraigues', { stage: 15 }), first = next(landed)!; let last = first;
    assert.deepEqual([first.station.site, first.station.kind, first.staged.lift], [sites.entraigues, 'clearing', 0]);
    for (let picture: typeof last | null = first; picture; picture = next(landed)) last = picture;
    assert.ok(Math.hypot(...last.staged.place.map((v, axis) => v - innOf(sites.entraigues)[axis])) < 0.2 && last.staged.lift === 1, `${last.staged.place}`);
    play(landed); // nothing more
  });
  const other = open(), born = at('lyon', { stage: 0, wokenAt: null }, { coffee: true }), away = state({ phase: 'flying', s: 0, t: NOW, stage: 1, wokenAt: NOW, destination: 80_000 }, { speed: 25, halt: null });
  assert.equal(other.next(born), null); // nobody arrives at Lyon
  other.stage.leaving(born)(); const up = other.next(away, 1)!;
  assert.deepEqual([up.staged.place, up.staged.lift, up.station.site], [perchOn(line, 0, stationOf(born, sites, line).perch!).place, 1, sites.lyon]);
});
test('under each of the sixteen stations she lands down in the village and sits at its inn or stands on its tower, and leaves from there', () => {
  for (const { id, s, name, kind } of SIXTEEN) {
    const site = sites[id]!;
    const landed = state({ s }, { halt: { id, s, name, place: '', kind } }), { stage, next, play } = open(); let last = next(landed)!;
    assert.deepEqual([last.station.site!.inn, last.station.kind], [site.inn, kind], id);
    for (let picture: typeof last | null = last; picture; picture = next(landed)) last = picture;
    const { perch } = stationOf(landed, sites, line), seat = perch ? perchOn(line, s, perch).place : site.ride ? innOf(site) : INN; assert.ok(Math.hypot(...last.staged.place.map((v, axis) => v - seat[axis])) < 0.2 && last.staged.lift === (perch || site.ride ? 1 : 0), `${id}: ${last.staged.place}`);
    stage.leaving(landed)(); const up = next(flies({ s }), s + 1)!; assert.deepEqual([up.staged.place, up.station.name], [seat, name], id); play(flies({ s }), s + 60);
  }
});
test('only a clearing has a gag: the board that forbids to fly plays nothing on another tower', () => { assert.deepEqual(Object.entries(GAGS).flatMap(([kind, gag]) => (gag === undefined ? [] : [kind])), ['clearing']); });
test('the first arrival of all is long, the next one at a new kind is its own, and only then is it met: not on a tower, where its act does not play', () => {
  const { next, play } = open(), long = (flight: Partial<Flight>) => { const now = at('entraigues', flight); next(now); return play(now) / 10; }, end = (version: 'long' | 'first' | 'short') => exitOf(version, sites.entraigues, 'clearing').at(-1)!.at;
  const lands = (i: number, version: 'long' | 'first' | 'short') => towerless('entraigues', () => { const lasts = long({ stage: i + 1, wokenAt: NOW - (9 - i) * HOUR }); assert.ok(Math.abs(lasts - end(version)) < 0.3, `${version}: ${lasts} s, not ${end(version)}`); });
  lands(0, 'long'); long({ stage: 2, wokenAt: NOW - 8 * HOUR }); lands(2, 'first'); lands(3, 'short');
});
test('the tube still takes her to where she truly is, though the way back is longer', () => {
  for (const version of ['long', 'wink', 'short', 'quick'] as const) for (const site of [sites.lyon, sites.entraigues]) { const real = 60 / 3.6 * (withCup(joinOf(version, site)).at(-1)!.at) - BEFORE; assert.ok(real > 0 && real < 300, `${version}: ${real} m`); }
});
