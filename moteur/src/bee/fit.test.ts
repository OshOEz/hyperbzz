// Every item of the catalogue that has a model, on the bee as she flies: does it sit as it did when someone looked at it and found it right?
// The bounds are what those items measure, with a little room, on the sheets of `outils/capture.mjs --page tenues`. A new item meets them, and is looked at.
import assert from 'node:assert/strict';
import test from 'node:test';
import { Box3, DoubleSide, Mesh, Quaternion, Raycaster, Vector3 } from 'three';
import type { Accessory } from '../../../commun/api.ts';
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import { DRESSED } from '../build/views.ts';
import { depth, openBee, samples, triangles } from './bee.fake.ts';

/** The share of an item that may be under her skin, for each anchor: a hat holds her head, a pot only touches her hand. */
const UNDER_SKIN: Record<string, number> = { head: 0.32, face: 0.32, neck: 0.42, torso: 0.32, waist: 0.3, back: 0.27, handL: 0.15, handR: 0.17, hands: 0.1, feet: 0.15, underfoot: 0.08, ears: 0.32, stinger: 0.05 };
const { body, wings, dress, pose, worn } = await openBee(), ITEMS = (accessories as Accessory[]).filter(item => item.model);
const on = (anchor: string) => ITEMS.filter(item => item.anchor === anchor).map(item => item.id);
type Skin = { at: Vector3; way: Vector3 }[];

/** The skin that follows these bones more than any other, and which way it faces, as she is posed now. */
function skin(...bones: string[]): Skin {
  const { position, normal, skinIndex, skinWeight } = body.geometry.attributes, all: Skin = [], place = (v: Vector3, i: number) => body.applyBoneTransform(i, v).applyMatrix4(body.matrixWorld);
  for (let i = 0; i < position.count; i++) {
    const most = [0, 1, 2, 3].reduce((a, b) => (skinWeight.getComponent(i, b) > skinWeight.getComponent(i, a) ? b : a));
    if (!bones.includes(body.skeleton.bones[skinIndex.getComponent(i, most)].name)) continue;
    const at = new Vector3().fromBufferAttribute(position, i), ahead = at.clone().addScaledVector(new Vector3().fromBufferAttribute(normal, i), 0.01);
    place(at, i); all.push({ at, way: place(ahead, i).sub(at).normalize() });
  }
  return all;
}
/** The share of that skin with nothing over it. */
function bare(points: Skin): number {
  const ray = new Raycaster(), items = worn();
  ray.far = 0.3; // metres
  for (const { material } of items) Object.assign(material, { side: DoubleSide });
  return points.filter(({ at, way }) => { ray.set(at, way); return !ray.intersectObjects(items).length; }).length / points.length;
}
const under = (limit: number, value: number, words: string) => assert.ok(value <= limit, `${words}: ${value.toFixed(3)}, at most ${limit}`);

test('each item touches her, and does not sink into her', async () => {
  for (const { id, anchor } of ITEMS) {
    await dress([id]); pose();
    const flesh = triangles(body), depths = samples(triangles(worn()[0]), 150).map(p => depth(flesh, p));
    under(UNDER_SKIN[anchor], depths.filter(d => d < 0).length / depths.length, `${id}, share under her skin`);
    under(0.015, Math.min(...depths), `${id}, metres between them`);
  }
});

test('the heaviest outfit draws what the budgets count, at the inn and in an act', async () => {
  const cost = (hidden: string[]) => Object.keys(heaviest).filter(anchor => !hidden.includes(anchor)).map(anchor => heaviest[anchor]).reduce((sum, item) => ({ triangles: sum.triangles + item.triangles, calls: sum.calls + item.calls }), { triangles: 0, calls: 0 });
  const heaviest: Record<string, { triangles: number; calls: number }> = {};
  for (const { id, anchor } of ITEMS) {
    await dress([id]);
    const drawn = worn().map(mesh => ({ each: mesh.geometry.index!.count / 3, times: mesh.castShadow ? 2 : 1 })), triangles = drawn.reduce((sum, { each, times }) => sum + each * times, 0);
    if (triangles > (heaviest[anchor]?.triangles ?? 0)) heaviest[anchor] = { triangles, calls: drawn.reduce((sum, { times }) => sum + times, 0) };
  }
  assert.deepEqual({ act: cost(['handL', 'handR', 'underfoot']), rest: cost(['handL', 'underfoot']) }, DRESSED); // bee.ts hides them
});
test('shoes hide her feet, a jacket hides her chest', async () => {
  for (const id of on('feet')) { await dress([id]); pose(); under(0.05, bare(skin('footL', 'footR')), `${id}, share of the feet that shows`); }
  // Her neck shows over the collar, and her sides through the holes of the arms.
  for (const { id } of ITEMS.filter(({ anchor, family }) => anchor === 'torso' && family === 'clothes')) { await dress([id]); pose(); under(0.45, bare(skin('torso').filter(({ way }) => way.z > 0.3)), `${id}, share of the chest that shows`); }
});

test('what is stuck on her sting stays on it in every pose', async () => {
  for (const id of on('stinger')) for (const [roll, rest] of [[0], [0.8], [-0.8], [0, 'arrived'], [0, 'coffee'], [0, 'sleep']] as const) {
    await dress([id]); pose(2.025, roll, rest);
    const item = triangles(worn()[0]), tip = skin('abdomen').map(p => p.at).filter(p => depth(item, p) < 0).length;
    assert.ok(tip > 0, `${id}, roll ${roll}, ${rest}: her sting is out of it`);
  }
});

test('her antennae come out of what she has on her head, and go back when she takes it off', async () => {
  const roots = () => ['antennaL', 'antennaR'].map(name => body.skeleton.bones.find(bone => bone.name === name)!), usual = roots().map(bone => bone.position.toArray());
  for (const id of on('head')) {
    await dress([id]); pose();
    const item = triangles(worn()[0]);
    for (const bone of roots()) {
      const root = bone.getWorldPosition(new Vector3()), ball = skin(bone.name).map(p => p.at).sort((a, b) => b.distanceTo(root) - a.distanceTo(root)).slice(0, 60);
      under(-0.06, -Math.min(...ball.map(p => depth(item, p))), `${id}, metres from ${bone.name} into it`);
    }
    await dress([]);
    assert.deepEqual(roots().map(bone => bone.position.toArray()), usual);
  }
});

test('she stands on her board, barefoot or with shoes', async () => {
  for (const id of on('underfoot')) for (const shoes of ['', ...on('feet')]) {
    await dress([id, shoes].filter(Boolean)); pose();
    // The rocket boots stand on the tips of their flames, that are too thin for these points.
    const items = worn(), deck = triangles(items.pop()!); // the board hangs on her pelvis, after her legs and what they wear
    const soles = shoes ? items.flatMap(mesh => samples(triangles(mesh), 200)) : skin('footL', 'footR').map(p => p.at);
    const depths = soles.map(p => depth(deck, p));
    under(0.04, -Math.min(...depths), `${id} and ${shoes || 'bare feet'}, metres into the board`);
    under(shoes === 'rocket-boots' ? 0.055 : 0.005, Math.min(...depths), `${id} and ${shoes || 'bare feet'}, metres above the board`);
  }
});

test('on her board, her arm stays out of what she holds', async () => {
  for (const id of on('handR')) {
    await dress([id, on('underfoot')[0]]); // she stands the same way on each
    for (const roll of [-0.8, -0.5, 0, 0.5, 0.8]) for (const seconds of [2.025, 2.4, 2.8]) { // the steepest turns of the path, and her arm as it swings
      pose(seconds, roll);
      const flesh = triangles(body), depths = samples(triangles(worn()[0]), 200).map(p => depth(flesh, p));
      under(id === 'acc-baguette' ? 0.14 : UNDER_SKIN.handR, depths.filter(d => d < 0).length / depths.length, `${id}, roll ${roll} at ${seconds} s, share under her skin`);
    }
  }
});

/** What her wings still cut as they beat: at how many of ten instants, and how deep in metres. Nothing for the others. They enter her own body by 6.4 cm. */
const CUT: Record<string, [number, number]> = { 'acc-bob': [1, 0.005], 'acc-casque-scooter': [9, 0.021], 'acc-echarpe': [8, 0.05] };
test('her wings beat clear of what she wears', async () => {
  for (const outfit of [...ITEMS.map(item => [item.id]), ...on('back').flatMap(bag => on('head').map(hat => [hat, bag]))]) {
    await dress(outfit);
    const depths = Array.from({ length: 10 }, (_, i) => { // one beat
      pose(2 + i / 100);
      const points = wings.flatMap(wing => samples(triangles(wing), 600));
      return Math.max(0, ...worn().map(triangles).flatMap(item => { const box = new Box3().setFromArray(item); return points.filter(p => box.containsPoint(p)).map(p => -depth(item, p)); }));
    });
    const [instants, metres] = (outfit.length === 1 && CUT[outfit[0]]) || [0, 0];
    under(instants, depths.filter(d => d > 0).length, `${outfit}, instants out of ten when they cut it`);
    under(metres, Math.max(...depths), `${outfit}, metres they enter it by`);
  }
});

test('what she holds stays level in every pose', async () => {
  const up = () => new Vector3(0, 1, 0).applyQuaternion(worn()[0].getWorldQuaternion(new Quaternion()).invert()); // seen from the item
  for (const id of [...on('handL'), ...on('handR').filter(id => id !== 'foam-hand')]) {
    await dress([id]); pose();
    const flying = up();
    for (const [roll, rest] of [[0.5], [-0.5], [0, 'arrived']] as const) { pose(2.025, roll, rest); under(0.001, flying.angleTo(up()), `${id}, radians it tips by`); }
  }
});

test('the foam hand is worn: it turns with her forearm, and what she holds next is level again', async () => {
  const turn = () => { const arm = body.skeleton.bones.find(bone => bone.name === 'foreArmR')!; return arm.getWorldQuaternion(new Quaternion()).invert().multiply(worn()[0].getWorldQuaternion(new Quaternion())); };
  await dress(['foam-hand']); pose();
  const flying = turn();
  for (const [roll, rest] of [[0.5], [-0.5], [0, 'sleep']] as const) { pose(2.025, roll, rest); under(0.001, flying.angleTo(turn()), 'radians it turns on her arm'); }
  await dress(['boombox']); pose(2.025, 0.5);
  const held = turn(); pose(2.025, 0, 'sleep');
  assert.ok(held.angleTo(turn()) > 0.1);
});
