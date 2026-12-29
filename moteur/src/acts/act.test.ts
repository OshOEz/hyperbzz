import assert from 'node:assert/strict';
import test from 'node:test';
import type { Site, Sites } from '../../../commun/kinds.ts';
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import { AXIS, INN, LOW, ROUND, SEATED, STANDS, VEIL, WAY, aboard, exitVersion, innOf, joinVersion, pulled, stagedAt, veilAt, type Cue, type Place, type Staged } from './act.ts';
import { EXIT, exitOf } from './exit.ts';
import { SIXTEEN } from '../scene/village.fake.ts';
import { JOIN, PULL, joinOf, withCup } from './join.ts';

const PLAYED = ['long', 'wink', 'short', 'quick'] as const;
const ACTS: [string, Cue[]][] = PLAYED.flatMap((version): [string, Cue[]][] => [[`exit ${version}`, EXIT[version]], [`join ${version}`, JOIN[version]]]);
/** The pictures of an act, 60 for a second, past its last cue. */
const pictures = (cues: Cue[]): Staged[] => Array.from({ length: Math.ceil(cues.at(-1)!.at * 60) + 2 }, (_, i) => stagedAt(cues, i / 60));
const near = (a: number, b: number, what = '') => assert.ok(Math.abs(a - b) < 1e-9, `${what} ${a}, not ${b}`);

test('between two cues everything glides, a posture keeps its clock, and past the last cue nothing moves', () => {
  const held = ({ place, yaw, view, door, chair }: Staged) => ({ place, yaw, view, door, chair }), cue = ({ place, yaw, view, door = 0, chair = 0 }: Cue) => ({ place, yaw, view, door, chair });
  assert.deepEqual(held(stagedAt(EXIT.long, 0)), cue(EXIT.long[0]));
  assert.deepEqual(held(stagedAt(EXIT.long, 60)), cue(EXIT.long.at(-1)!));
  const { posture } = stagedAt(EXIT.long, 3.7); // five cues in a row are one push
  assert.equal(posture.name, 'push'); near(posture.at, 0.7);
  const from: Cue = { at: 1, place: [0, 0, 0], yaw: 0, posture: 'hover', view: WAY }, half = (to: Partial<Cue>, first: Partial<Cue> = {}) => stagedAt([{ ...from, ...first }, { ...from, at: 3, place: [4, 0, 0], yaw: 1, door: 1, ...to }], 2);
  assert.deepEqual([half({ ease: 'out' }), half({ ease: 'in' }), half({})].map(({ place, yaw, door }) => [place[0], yaw, door]), [[3, 0.75, 0.75], [1, 0.25, 0.25], [2, 0.5, 0.5]]);
  assert.deepEqual([half({ wave: 10 }).wave, half({}, { wave: 10 }).wave, half({ wave: 10 }, { wave: 0 }).wave], [null, null, 5]);
  assert.deepEqual([half({ door: undefined }).door, half({}).chair, half({}).long], [0, 0, 1]);
});
test('as stills, a cue holds until the next one', () => {
  const [first, , outside] = EXIT.calm;
  assert.deepEqual([0, 1.19, 1.2, 9].map(at => stagedAt(EXIT.calm, at, true).place), [first.place, first.place, outside.place, outside.place]);
});
test('no act jumps: under 0.4 m and 0.2 rad between two pictures at 60 per second', () => {
  for (const [name, cues] of ACTS) {
    cues.forEach((cue, i) => assert.ok(!i || cue.at > cues[i - 1].at, `${name}: the cue at ${cue.at} is out of order`));
    pictures(cues).reduce((before, now, i) => {
      assert.ok(Math.hypot(...now.place.map((v, axis) => v - before.place[axis])) < 0.4, `${name}: too far at ${i / 60}`);
      assert.ok(Math.abs(now.yaw - before.yaw) < 0.2, `${name}: too quick a turn at ${i / 60}`);
      return now;
    });
  }
});
test('the acts last what the conception says', () => {
  const versions = [...PLAYED, 'calm'] as const;
  assert.deepEqual((['long', 'short', 'quick'] as const).map(version => EXIT[version].find(({ place }) => place === LOW)!.at), [9.7, 5.2, 3.6]);
  [10.9, 7.2, 6.4, 4.8, 2.4].forEach((end, i) => near(EXIT[versions[i]].at(-1)!.at, end, `exit ${versions[i]}`));
  [8.9, 5.6, 4.6, 3.4, 2.4].forEach((end, i) => near(JOIN[versions[i]].at(-1)!.at + PULL[versions[i]], end, `join ${versions[i]}`));
});
test('with her cup in her hand, she puts it down first: half a second from the usual view, then the act as it is', () => {
  for (const version of PLAYED) {
    const cues = withCup(JOIN[version]), [first] = cues;
    assert.deepEqual([first.at, first.place, first.posture, first.view], [0, INN, 'put', WAY]);
    for (const at of [0, 1.3, 3]) assert.deepEqual(stagedAt(cues, at + 0.5).place, stagedAt(JOIN[version], at).place);
    near(cues.at(-1)!.at, JOIN[version].at(-1)!.at + 0.5);
  }
});
test('her antennas have the time to go first, in every way back', () => {
  for (const version of PLAYED) { const cues = JOIN[version], from = cues.find(({ posture }) => posture === 'taken')!.at; assert.ok(cues.at(-1)!.at - from >= 0.38, `${version}: ${cues.at(-1)!.at - from} s`); }
});
test('each act begins where the other ends: on the line, 9 m before the axis, or on her chair', () => {
  const turned = (a: number, b: number) => near(Math.cos(a - b), 1, 'cosine of the turn');
  for (const version of PLAYED) {
    const [first, last, seat, inside] = [EXIT[version][0], EXIT[version].at(-1)!, JOIN[version][0], JOIN[version].at(-1)!];
    assert.deepEqual([first.place, first.yaw, first.view], [[0, 0, -9], 0, WAY]);
    assert.deepEqual([last.place, last.posture, last.view], [INN, 'rest', WAY]); turned(last.yaw, SEATED);
    assert.deepEqual([seat.place, inside.place], [INN, AXIS]); turned(inside.yaw, ROUND);
  }
});

type Box = [low: Place, high: Place];
const HINGE = [-3.28, 2.6], PANEL = 2.4, SOLID: Record<string, Box> = { // metres of the station
  platform: [[-5.85, -1, 0.1], [-3.45, -0.9, 2.7]], eaves: [[-9.4, -1.9, -1.65], [-6.35, -1.3, 3.45]], table: [[-6.72, -4.4, -0.32], [-6.1, -3.67, 0.32]], sign: [[-5.85, 0.3, 2.7], [-3.45, 1.5, 2.8]],
};
test('she goes through the door and not through the wall, the panel, the platform nor the eaves', () => {
  for (const [name, cues] of ACTS) for (const [i, { place: [right, up, ahead], door, posture }] of pictures(cues).entries()) {
    const at = `${name}, ${(i / 60).toFixed(2)} s, at ${[right, up, ahead].map(v => v.toFixed(2))}`;
    const open = door * 100 * Math.PI / 180, way = [Math.sin(open), -Math.cos(open)], along = Math.min(PANEL, Math.max(0, (right - HINGE[0]) * way[0] + (ahead - HINGE[1]) * way[1]));
    const panel = Math.hypot(right - HINGE[0] - along * way[0], ahead - HINGE[1] - along * way[1]);
    assert.ok(panel >= (posture.name === 'push' || posture.name === 'pull' ? 0.45 : 0.65), `${at}: ${panel} m from the panel`); // at arm's length: touch.test.ts looks at her real body
    const beside = 0.2 < ahead && ahead < 2.6 ? Math.min(ahead - 0.2, 2.6 - ahead) : 0, wall = up > -1.5 ? Math.hypot(right - HINGE[0], beside) : Infinity;
    assert.ok(wall >= 0.65, `${at}: ${wall} m from the wall`);
    const flying = posture.name === 'rest' ? 0 : 0.3, low = [right - 0.45, up - 0.78 + flying, ahead - 0.45], high = [right + 0.45, up + 0.7 + flying, ahead + 0.45];
    for (const [thing, [from, to]] of Object.entries(SOLID)) assert.ok(low.some((v, axis) => v >= to[axis] || high[axis] <= from[axis]), `${at}: in the ${thing}`);
  }
});
test('the tube takes her to where she truly is, and never back', () => {
  for (const speed of [5, 25, 60]) { // km/h
    const real = (t: number) => 1 + speed / 3.6 * t;
    assert.equal(pulled(0, 2.1, real(0)), 0);
    for (const t of [2.1, 2.2, 5]) assert.equal(pulled(t, 2.1, real(t)), real(t));
    for (let i = 1, before = 0; i <= 126; i++) { const now = pulled(i / 60, 2.1, real(i / 60)); assert.ok(now >= before, `${speed} km/h, picture ${i}`); before = now; }
  }
});
test('the veil covers the cut', () => {
  assert.deepEqual([0, VEIL / 2, -VEIL / 2, VEIL, -VEIL, -9].map(veilAt), [1, 0.5, 0.5, 0, 0, 0]);
  assert.equal(VEIL, 0.25);
});
test('which version of the exit', () => {
  const version = (seen: number, stage: number, calm = false) => exitVersion({ seen, stage, calm, met: true });
  assert.deepEqual([version(0, 1, true), version(5, 6, true)], ['calm', 'calm']);
  assert.deepEqual([version(0, 1), version(0, 6)], ['long', 'long']);
  assert.deepEqual([version(1, 6), version(9, 12)], ['wink', 'wink']);
  assert.deepEqual([1, 2, 3, 4, 40].map(seen => version(seen, 5)), ['short', 'short', 'short', 'quick', 'quick']); // 4: the fifth time
});
test('which version of the way back', () => {
  const version = (morning: boolean, seen: number, stage: number, calm = false) => joinVersion({ seen, stage, morning, calm });
  assert.deepEqual([version(true, 0, 1, true), version(false, 3, 6, true)], ['calm', 'calm']);
  assert.deepEqual([version(true, 0, 6), version(true, 1, 6), version(true, 1, 5)], ['long', 'wink', 'short']);
  assert.deepEqual([version(false, 0, 6), version(false, 0, 1), version(false, 3, 5)], ['wink', 'quick', 'quick']);
});

/* ---------- with a village under the station ---------- */
const { lyon, entraigues } = known as unknown as Sites;
/** The sixteen of the line; the ones in the air have the acts of today. */
const SITES = SIXTEEN.filter(({ site }) => site.ride);
const OUT = [...PLAYED, 'first'] as const;
const RODE = SITES.flatMap(({ id, site, kind }) => [...OUT.map(version => ({ name: `${id}, exit ${version}`, site, cues: exitOf(version, site, kind) })), ...PLAYED.map(version => ({ name: `${id}, join ${version}`, site, cues: joinOf(version, site, kind) }))]);
/** Is the picture at `at` on the ride: does the way it is on end in a cue of the ride? */
const rides = (cues: Cue[], at: number) => !!cues[cues.findLastIndex(cue => cue.at <= at) + 1]?.ride;
const gap = (a: Place, b: Place) => Math.hypot(...a.map((v, axis) => v - b[axis]));

test('without a site, the acts of today, the very same tables', () => {
  for (const version of [...PLAYED, 'calm'] as const) assert.deepEqual([exitOf(version) === EXIT[version], joinOf(version) === JOIN[version]], [true, true], version);
  assert.equal(exitOf('first'), EXIT.short);
});
test('with a site, each act begins and ends where the other does', () => {
  for (const { name, site, cues } of RODE) {
    const [first, last] = [cues[0], cues.at(-1)!], out = name.includes('exit');
    cues.forEach((cue, i) => assert.ok(!i || cue.at > cues[i - 1].at, `${name}: the cue at ${cue.at} is out of order`));
    assert.deepEqual([first.place, first.lift ?? 0, last.place, last.lift ?? 0], out ? [[0, 0, -9], 0, innOf(site), 1] : [innOf(site), 1, AXIS, 0], name);
    if (out) assert.deepEqual([last.posture, last.view], ['rest', WAY], name);
  }
  assert.deepEqual([innOf(), innOf(lyon)], [INN, [lyon.inn.at[0], lyon.inn.at[1] + 1.25, lyon.inn.at[2]]]);
  const cup = withCup(joinOf('quick', lyon))[0]; assert.deepEqual([cup.place, cup.lift, cup.posture], [innOf(lyon), 1, 'put']);
});
test('off the ride no act jumps: 0.4 m and 0.2 rad', () => {
  for (const { name, cues } of RODE) pictures(cues).reduce((before, now, i) => {
    if (!rides(cues, (i - 1) / 60) && !rides(cues, i / 60)) assert.ok(gap(now.place, before.place) < 0.4, `${name}: too far at ${i / 60}`);
    assert.ok(Math.abs(now.yaw - before.yaw) < 0.2, `${name}: too quick a turn at ${i / 60}`);
    return now;
  });
});
test('on the ride the speed never jumps', () => {
  for (const { name, cues } of RODE) {
    let speed = 0;
    pictures(cues).reduce((before, now, i) => {
      const v = gap(now.place, before.place);
      if (rides(cues, i / 60)) { assert.ok(v < 2, `${name}: ${v} m at ${i / 60}`); assert.ok(Math.abs(v - speed) < 0.15, `${name}: from ${speed} m to ${v} m at ${i / 60}`); }
      speed = v; return now;
    });
  }
});
test('a kind without a gag has the plain ride the first time; from a cable she hangs, in all the others she stands', () => {
  assert.deepEqual(exitOf('first', lyon, 'roofs'), exitOf('short', lyon, 'roofs')); assert.notDeepEqual(exitOf('first', lyon, 'clearing'), exitOf('short', lyon, 'clearing'));
  for (const [kind, posture] of [['canopy', 'hang'], ['ledge', 'ride'], ['mast', 'ride']] as const) for (const cues of [exitOf('short', lyon, kind), joinOf('quick', lyon, kind)]) assert.deepEqual([...new Set(cues.map(cue => cue.posture))].filter(name => name === 'hang' || name === 'ride'), [posture], kind);
});
test('what a gag moves glides from one cue to the next, and lies still when no cue says anything of it', () => {
  const from: Cue = { at: 0, place: AXIS, yaw: 0, posture: 'hover', view: WAY }, prop = (seconds: number) => stagedAt([from, { ...from, at: 2, prop: 1 }, { ...from, at: 4 }], seconds).prop;
  assert.deepEqual([0, 1, 2, 3, 4, 9].map(prop), [0, 0.5, 1, 0.5, 0, 0]);
});
test('the length of a way aslant is that of the way, not of the fall', () => {
  const aslant: Site = { ...lyon, ride: { top: [-7, -1, 1], foot: [-10, -5, 1] } }; assert.equal(aboard(aslant).high, 5);
});
test('she stands in the carrier, within 2 cm', () => {
  let ridden = 0;
  for (const { name, site, cues } of RODE) if (!/exit (quick|first)/.test(name)) pictures(cues).forEach(({ place, lift }, i) => {
    if (!rides(cues, i / 60)) return;
    const { top, foot } = aboard(site); ridden++;
    assert.ok(gap(place, top.map((v, axis) => v + (foot[axis] - v) * lift) as Place) < 0.02, `${name}, ${i / 60} s`);
  });
  assert.ok(ridden > 1000, `${ridden}`);
});
test('in the gag the carrier leaves without her, and she never goes through its floor', () => {
  for (const { id, site, kind } of SITES) {
    if (kind !== 'clearing') continue;
    const cues = exitOf('first', site, kind), begins = cues.find(({ say }) => say === 'act.exit.left')!.at, late = stagedAt(cues, begins + 0.5), { top, foot } = site.ride!, floor = (lift: number) => top[1] + (foot[1] - top[1]) * lift;
    assert.ok(top[1] - floor(late.lift) > 1.5 && late.place[1] > top[1] + STANDS, `${id}: ${late.lift}, ${late.place}`);
    pictures(cues).forEach(({ place, lift }, i) => { if (rides(cues, i / 60)) assert.ok(place[1] >= floor(lift) + STANDS - 0.02, `${id}, ${i / 60} s: ${place[1]} under ${floor(lift)}`); });
    const landed = cues.findLast(({ ride }) => ride)!; near(landed.place[1], foot[1] + STANDS, id); assert.equal(landed.lift, 1);
  }
});
test('the farther the carrier, the longer the way, and no more: nine seconds at Mérindol and eleven for the longest ride but the mast, in the short version', () => {
  const lasts = (id: string, version: 'short' | 'quick') => { const { site, kind } = SITES.find(village => village.id === id)!; return exitOf(version, site, kind).at(-1)!.at; };
  assert.ok(Math.abs(lasts('merindol', 'short') - 9.4) < 0.4 && Math.abs(lasts('mirabeau', 'short') - 11.4) < 0.4, `${lasts('merindol', 'short')} ${lasts('mirabeau', 'short')}`);
  for (const { id } of SITES) if (SITES.find(village => village.id === id)!.site.ride) assert.ok(lasts(id, 'quick') > 5.5 && lasts(id, 'quick') < 9.2, `${id}: ${lasts(id, 'quick')}`);
});
test('the acts last what the plan says', () => {
  const lasts = (site: Site) => [OUT.map(version => exitOf(version, site, 'clearing').at(-1)!.at), PLAYED.map(version => joinOf(version, site).at(-1)!.at + PULL[version])];
  for (const [site, ends] of [[lyon, [[12.45, 9.75, 8.95, 6.25, 9.65], [11.75, 8.35, 7.35, 5.95]]], [entraigues, [[12.8, 10.1, 9.3, 6.3, 10], [12.15, 8.75, 7.75, 6]]]] as const)
    lasts(site).forEach((all, act) => all.forEach((end, i) => assert.ok(Math.abs(end - ends[act][i]) <= 0.6, `${act ? 'join' : 'exit'} ${OUT[i]}: ${end} s, not ${ends[act][i]}`)));
});
test('as stills, she is at the inn of the site at once, and the carrier with her', () => {
  const cues = exitOf('calm', lyon), at = (seconds: number) => stagedAt(cues, seconds, true);
  assert.deepEqual([at(1.1).lift, at(1.2).lift, at(1.1).place], [0, 1, AXIS]); assert.ok(gap(at(1.2).place, innOf(lyon)) < 4);
  assert.deepEqual(cues.flatMap(({ say }) => say ?? []), ['act.exit.brake', 'act.exit.door', 'act.exit.at']);
});
test('which version of the exit, line by line, when the kind may be new', () => {
  const version = (seen: number, stage: number, met: boolean, calm = false) => exitVersion({ seen, stage, calm, met });
  assert.deepEqual([version(0, 1, false, true), version(0, 1, false), version(0, 1, true)], ['calm', 'long', 'long']);
  assert.deepEqual([version(1, 1, false), version(3, 6, false), version(15, 15, false)], ['first', 'first', 'first']);
  assert.deepEqual([version(3, 6, true), version(3, 5, true), version(4, 5, true)], ['wink', 'short', 'quick']);
});
