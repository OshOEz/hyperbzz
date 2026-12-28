import assert from 'node:assert/strict';
import test from 'node:test';
import { Quaternion, Vector3 } from 'three';
import { openBee, triangles } from './bee.fake.ts';
import { inFlight, POSES, type PoseName } from './poses.ts';
import type { RigInfo } from './rig.ts';
import info from '../../public/modeles/abeille-r3a-athlete-t3.json' with { type: 'json' };

test('a cut chooses the pose from the moment alone, a flight does not flicker between two', () => {
  for (const roll of [0, 0.15, -0.15, 0.25]) assert.equal(inFlight('turn', roll, 0), inFlight('cruise', roll, 0), `${roll}`);
  assert.deepEqual([inFlight('cruise', 0.15, 0.016), inFlight('turn', -0.15, 0.016)], ['cruise', 'turn']);
  assert.deepEqual([inFlight('cruise', -0.25, 0.016), inFlight('turn', 0.05, 0.016)], ['turn', 'cruise']);
});
test('she drinks from the chair she sleeps on, with her head up, and lifts the cup once in each round', () => {
  const wish = { speed: 0, wind: 0, roll: 0, info: info as unknown as RigInfo }, hand = (t: number) => POSES.coffee.at(t, wish).armR![1][1];
  const [asleep, awake] = [POSES.sleep.at(3, wish), POSES.coffee.at(3, wish)];
  assert.deepEqual([awake.height, awake.legL, awake.armL], [asleep.height, asleep.legL, asleep.armL]);
  assert.ok(awake.head![0] < 0.1 && asleep.head![0] > 0.3);
  assert.equal(hand(0), 0.15); // what someone who asked for less motion sees
  assert.deepEqual([hand(3), hand(9), hand(13), hand(23)].map(y => y > 0.5), [false, true, false, true]);
});

// The poses of the acts, on the real body. She faces +z, and the metres are those of her group: 0 is the path, her soles stand at -0.78.
const { body, pose } = await openBee(), bones = Object.fromEntries(body.skeleton.bones.map(bone => [bone.name, bone]));
const hands = (['L', 'R'] as const).map(side => { // before any pose: she is still in the one she was drawn in
  const [x, y, z] = info.anchors.handR.position, { pelvis } = info.joints;
  body.updateWorldMatrix(true, true);
  return { bone: bones[`foreArm${side}`], at: bones[`foreArm${side}`].worldToLocal(new Vector3(side === 'L' ? -x : x, y - pelvis[1] - 0.2, z - pelvis[2]).multiplyScalar(1.5)) };
});
const act = (name: PoseName, at: number, hour = 2) => pose(hour, 0, undefined, { name, at, long: 1 });
/** Metres ahead of her chest, of the hand that is least so. */
const reach = (name: PoseName, at: number): number => { act(name, at); return Math.min(...hands.map(hand => hand.bone.localToWorld(hand.at.clone()).z)) - bones.torso.getWorldPosition(new Vector3()).z; };
/** Radians that her chest leans forward. */
const lean = (name: PoseName, at: number): number => { act(name, at); const up = new Vector3(0, 1, 0).applyQuaternion(chest()); return Math.atan2(up.z, up.y); };
const upright = (() => { pose(2, 0, undefined, { name: 'glance', at: 0, long: 1 }); return bones.torso.getWorldQuaternion(new Quaternion()).invert(); })(), chest = () => bones.torso.getWorldQuaternion(new Quaternion()).multiply(upright);
const at = (name: PoseName, t: number) => POSES[name].at(t, { speed: 0, wind: 0, roll: 0, info: info as unknown as RigInfo });
const heights = (name: PoseName, t: number): [lowest: number, highest: number] => { act(name, t); const ys = triangles(body).filter((_, i) => i % 3 === 1); return [ys.reduce((a, b) => Math.min(a, b)), ys.reduce((a, b) => Math.max(a, b))]; };
const during = (from: number, to: number, step = 0.1) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

test('a pose played once begins the same at any hour, a flight does not', () => {
  const posed = (name: PoseName, hour: number) => { act(name, 0.5, hour); return Object.values(bones).flatMap(bone => bone.quaternion.toArray().map(v => v.toFixed(6))); };
  assert.deepEqual(posed('push', 2), posed('push', 9));
  assert.notDeepEqual(posed('cruise', 2), posed('cruise', 9));
});
test('she pushes with both hands, then with her whole body, and freezes in between', () => {
  assert.ok(reach('push', 0) < 0.3, 'she draws her hands back first');
  for (const t of during(0.4, 1.4)) assert.ok(reach('push', t) > 0.4, `${reach('push', t)} m at ${t}`);
  const frozen = lean('push', 0.4);
  for (const t of during(0.4, 0.8)) assert.ok(Math.abs(lean('push', t) - frozen) < 1e-6, `she moves at ${t}`);
  assert.ok(lean('push', 1.4) - frozen >= 0.25, `${lean('push', 1.4) - frozen}`);
});
test('she pulls: her hands come back to her, and she leans away', () => {
  assert.ok(reach('pull', 0) - reach('pull', 0.6) > 0.2, `${reach('pull', 0)} then ${reach('pull', 0.6)}`);
  assert.ok(lean('pull', 0.6) < lean('pull', 0) - 0.25);
});
test('puzzled: her head goes up, and one antenna falls', () => {
  const { head, antennaL, antennaR } = at('puzzled', 0.5);
  assert.ok(head![0] < -0.25 && antennaR![0] > 0.5 && antennaL![0] < 0.15, `${[head, antennaL, antennaR]}`);
  assert.ok(at('puzzled', 0.2).antennaR![0] < 0.15, 'her head first');
  const [before, after] = [at('puzzled', 0.55), at('puzzled', 0.8)];
  assert.deepEqual([before.armL, before.armR, before.torso, before.head, before.legL], [after.armL, after.armR, after.torso, after.head, after.legL]); // nothing else moves
});
test('proud: she reads it first, then her chest comes out and both antennas stand up', () => {
  const [reads, struts] = [at('proud', 0.13), at('proud', 0.4)];
  assert.ok(reads.head![0] < -0.35 && !reads.torso![0], 'her head first');
  assert.ok(struts.torso![0] < -0.1 && struts.antennaL![0] < -0.2 && struts.antennaR![0] < -0.2);
});
test('she stretches under the eaves, both feet on the chair, and loses her balance after 1.4 s', () => {
  for (const t of during(0, 2.2)) {
    const [lowest, highest] = heights('stretch', t);
    assert.ok(highest <= 1.4, `${highest} m high at ${t}`); // the eaves are at 1.45 over her chair
    if (t < 1.41) assert.ok(Math.abs(lowest + 0.78) <= 0.06, `her soles at ${lowest} at ${t}`); else assert.ok(lowest > -0.78 - 0.06, `through the chair at ${t}: ${lowest}`);
  }
  assert.deepEqual([at('stretch', 0).fold, at('stretch', 1.2).fold], [1, 0]);
  const torso = (t: number) => at('stretch', t).torso![0];
  assert.ok(torso(1.8) <= -0.3 && Math.abs(torso(2.2)) < 0.1, `${torso(1.8)}, ${torso(2.2)}`);
});
test('a look to her left, a look to her right, and nobody', () => {
  const head = (t: number) => at('glance', t).head![1], antennas = (t: number) => [at('glance', t).antennaL, at('glance', t).antennaR];
  assert.ok(at('glance', 0).standing && Math.abs(head(0.3) - 0.65) < 0.1 && Math.abs(head(0.6) + 0.65) < 0.1, `${head(0.3)}, ${head(0.6)}`);
  for (const t of during(0, 0.6)) assert.deepEqual(antennas(t), antennas(0));
  assert.notDeepEqual(antennas(1), antennas(0));
});
test('the tube takes her antennas first', () => {
  for (const t of [0.3, 0.5]) { const { antennaL, antennaR, torso } = at('taken', t); assert.ok(antennaL![0] >= 1.1 && antennaR![0] >= 1.1); assert.deepEqual(torso, at('hover', t).torso); }
  assert.deepEqual([at('taken', 0.2).armL, at('taken', 0.2).head], [at('hover', 0.2).armL, at('hover', 0.2).head]);
});
test('no hand goes into her body', () => {
  const inside = (name: PoseName, t: number) => { act(name, t); const middle = bones.torso.getWorldPosition(new Vector3()); return Math.min(...hands.map(hand => hand.bone.localToWorld(hand.at.clone()).distanceTo(middle))); };
  for (const [name, lasts] of [['push', 1.4], ['pull', 0.8], ['puzzled', 0.8], ['proud', 0.45], ['stretch', 2.2], ['glance', 1], ['taken', 0.5]] as const) for (const t of during(0, lasts)) assert.ok(inside(name, t) > 0.24, `${name} at ${t}: ${inside(name, t)}`);
});
