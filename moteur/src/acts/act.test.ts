import assert from 'node:assert/strict';
import test from 'node:test';
import { AXIS, INN, LOW, ROUND, SEATED, VEIL, WAY, exitVersion, joinVersion, pulled, stagedAt, veilAt, type Cue, type Place, type Staged } from './act.ts';
import { EXIT } from './exit.ts';
import { JOIN, PULL, withCup } from './join.ts';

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
  const version = (seen: number, stage: number, calm = false) => exitVersion({ seen, stage, calm });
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
