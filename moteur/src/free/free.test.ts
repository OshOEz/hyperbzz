import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test, { beforeEach } from 'node:test';
import type { Vector3 } from 'three';
import carreaux from '../../../referentiel/lignes/lyon-valensole/carreaux.json' with { type: 'json' };
import plateau from '../../../referentiel/lignes/lyon-valensole/plateau.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { gridConvergence } from '../../../commun/line.ts';
import { decodeTile, type Grid } from '../../../commun/tile.ts';
import { CALM } from '../../../commun/weather.ts';
import { mulberry32 } from '../build/ground.ts';
import { buildTop } from '../build/index.ts';
import { joinTops } from '../build/top.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createFree, startOf, type Ground } from './free.ts';
import { CEILING, headingOf } from './pilot.ts';
import { SCHEMES, choose } from './settings.ts';

const west = plateau.x - plateau.w / 2, south = plateau.y - plateau.d / 2;
const keys = Object.keys(carreaux.tiles).filter(key => { const [x, y] = key.split('_').map(v => Number(v) * 1000); return x >= west && x < west + plateau.w && y >= south && y < south + plateau.d; });
let tops: Grid | null = null;
/** The real heights of the 25 tiles, built once. */
const real = () => tops ??= joinTops(west, south, plateau.w, plateau.d, keys.map(key => buildTop(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${key}.json`, import.meta.url), 'utf8'))))));

const SKY = { t: Date.parse('2026-06-21T12:00Z'), weather: CALM }, IMAGE = 1 / 60;
/** A scene whose heights come when the test says so. Its fingers all point 45 degrees down, to the north, from 100 m above the start. */
function ground(height = (x: number, y: number) => real().height(x, y)) {
  const calls: { ready(): Promise<void>; fail(): Promise<void> }[] = [];
  let known = false;
  const settled = () => new Promise<void>(done => { setImmediate(done); });
  const scene: Ground = {
    openPlateau: () => new Promise<void>((resolve, reject) => { calls.push({ ready() { known = true; resolve(); return settled(); }, fail() { reject(new Error('no network')); return settled(); } }); }),
    heightAt: (x, y) => (known ? height(x, y) : NaN),
    aim: () => ({ from: { x: plateau.start.x, y: 700, z: -plateau.start.y } as Vector3, way: { x: 0, y: -Math.SQRT1_2, z: -Math.SQRT1_2 } as Vector3 }),
  };
  return { scene, calls };
}
const setup = () => {
  const { page } = fakePage(), canvas = page.createElement('canvas');
  canvas.id = 'stage';
  const finger = (type: string, x: number, y: number, pointerId = 1, target: unknown = canvas) => { const event = Object.assign(new Event(type), { pointerId, clientX: x, clientY: y, button: 0 }); Object.defineProperty(event, 'target', { value: target }); page.dispatchEvent(event); };
  const key = (name: string, type = 'keydown') => page.dispatchEvent(Object.assign(new Event(type, { cancelable: true }), { key: name }));
  return { page, finger, key, free: createFree(fr, plateau) };
};
type Free = ReturnType<typeof createFree>;
const fly = (free: Free, seconds: number, scene: Ground) => { let moment = null; for (let i = 0; i < Math.round(seconds * 60); i++) { moment = free.next(IMAGE, SKY); free.drawn(scene, IMAGE); } return moment!; };
beforeEach(() => choose('stick'));

test('she comes out where the line ends, her nose to the lavender', () => {
  const s = startOf(plateau), { start } = plateau, further = startOf(plateau, 100);
  assert.deepEqual([s.x + plateau.x, plateau.y - s.z, s.y], [start.x, start.y, start.z]);
  assert.ok(Math.abs(headingOf(s.yaw) + gridConvergence(start.x, start.y) - start.heading) < 1e-9);
  const walked = (Math.atan2(further.x - s.x, s.z - further.z) * 180) / Math.PI + 360; // on the grid, from its north
  assert.ok(Math.abs(walked + gridConvergence(start.x, start.y) - start.heading) < 1e-6 && Math.abs(Math.hypot(further.x - s.x, further.z - s.z) - 100) < 1e-6);
});

test('she hovers at the start until the heights of the whole plateau are known, whatever the fingers do', async () => {
  const { free, finger } = setup(), { scene, calls } = ground();
  assert.equal(free.next(IMAGE, SKY), null); // not flying
  free.enter();
  const first = free.next(IMAGE, SKY)!;
  assert.ok(first.cut && first.hovers);
  finger('pointerdown', 200, 600); finger('pointermove', 260, 500);
  const waiting = fly(free, 5, scene);
  assert.deepEqual([waiting.pose, waiting.hovers, calls.length], [first.pose, true, 1]);
  await calls[0].ready();
  finger('pointerdown', 200, 600); finger('pointermove', 200, 500);
  const after = fly(free, 2, scene);
  assert.ok(!after.cut && !after.hovers && Math.hypot(after.pose.x - first.pose.x, after.pose.y - first.pose.y) > 8 && after.pose.z > first.pose.z + 3, JSON.stringify(after));
});

test('the graphics card is lost in flight: she waits where she is until the new scene knows the heights', async () => {
  const { free } = setup(), one = ground(), two = ground();
  free.enter(); fly(free, 0.1, one.scene); await one.calls[0].ready();
  const there = fly(free, 5, one.scene).pose;
  free.drawn(two.scene, IMAGE);
  const { x, y, z } = fly(free, 5, two.scene).pose;
  assert.ok(Math.hypot(x - there.x, y - there.y, z - there.z) < 0.2, 'less than one image of flight');
  await two.calls[0].ready();
  assert.ok(Math.hypot(fly(free, 2, two.scene).pose.x - x, y - there.y) > 1);
});

test('the time of a scheme runs from the first finger that uses it, not while she flies untouched', async () => {
  const { free, finger } = setup(), { scene, calls } = ground(), seconds = () => SCHEMES.map(one => Math.round(free.flown[one].seconds * 10) / 10);
  free.enter(); fly(free, 0.1, scene); await calls[0].ready();
  assert.equal(fly(free, 3, scene).hovers, false);
  assert.deepEqual([seconds(), free.flying], [[0, 0, 0], true]);
  finger('pointerdown', 200, 600); finger('pointerup', 200, 600); fly(free, 2, scene);
  assert.deepEqual(seconds(), [2, 0, 0]); // the finger let go: she still flies by that scheme
  choose('drag'); fly(free, 4, scene);
  assert.deepEqual(seconds(), [2, 0, 0]);
  finger('pointerdown', 200, 600); fly(free, 1, scene);
  assert.deepEqual(seconds(), [2, 1, 0]);
});

test('at the edge the page says why she no longer obeys, for as long as she turns back', async () => {
  const { page } = fakePage(), free = createFree(fr, plateau, { ahead: 2460 }), { scene, calls } = ground(), told = () => page.body.textContent.includes(fr['free.edge']);
  free.enter(); fly(free, 0.1, scene); await calls[0].ready();
  assert.equal(told(), false);
  let images = 0, turning = 0;
  for (; images < 60 * 60 && (told() || !turning); images++) { fly(free, IMAGE, scene); if (told()) turning++; }
  const { pose } = free.next(IMAGE, SKY)!;
  assert.ok(turning > 30 && turning < 300 && (pose.heading < 90 || pose.heading > 270), `${turning} images, then ${pose.heading} degrees`); // she came from the north-east
});

test('tiles that do not come are asked for again, five seconds later', async () => {
  const { free, page } = setup(), { scene, calls } = ground();
  free.enter(); fly(free, 0.1, scene); await calls[0].fail();
  fly(free, 4.5, scene);
  assert.equal(calls.length, 1);
  assert.ok(page.body.textContent.includes(fr['free.failed']));
  fly(free, 1, scene);
  assert.equal(calls.length, 2);
});

test('a finger taken away by the phone sends her nowhere, one that lifts does', async () => {
  choose('tap');
  const { free, finger } = setup(), { scene, calls } = ground();
  free.enter(); fly(free, 0.1, scene); await calls[0].ready();
  const start = fly(free, 1, scene).pose;
  finger('pointerdown', 200, 300); finger('pointercancel', 200, 300);
  finger('pointerdown', 200, 300, 1, { id: 'back' }); finger('pointerup', 200, 300, 1); // a button of the page is not the picture
  assert.deepEqual(fly(free, 5, scene).pose, start);
  finger('pointerdown', 200, 300); finger('pointerup', 200, 300);
  const { x, y } = fly(free, 30, scene).pose;
  assert.ok(Math.abs(x - start.x) < 2 && y - start.y > 60 && y - start.y < 140, `${x - start.x} ${y - start.y}`); // about 100 m to the north
});

test('two fingers are a zoom: they fly her nowhere, whatever the scheme, nor does the one that stays', async () => {
  for (const scheme of SCHEMES) {
    choose(scheme);
    const { free, finger } = setup(), { scene, calls } = ground();
    free.enter(); fly(free, 0.1, scene); await calls[0].ready();
    fly(free, 1, scene);
    finger('pointerdown', 200, 500); finger('pointerdown', 260, 500, 2);
    const from = fly(free, 1, scene).pose;
    finger('pointermove', 100, 300); finger('pointermove', 390, 700, 2); finger('pointerup', 390, 700, 2); finger('pointermove', 60, 200);
    const { heading, z, pitch } = fly(free, 1, scene).pose; finger('pointerup', 60, 200);
    assert.ok(Math.abs(heading - from.heading) < 1e-2 && Math.abs(pitch - from.pitch) < 0.2 && Math.abs(z - from.z) < 1, `${scheme}: ${JSON.stringify([from, heading, z])}`);
    finger('pointerdown', 200, 500); finger('pointermove', 60, 500); // a new gesture flies her again
    if (scheme !== 'tap') assert.ok(Math.abs(fly(free, 1, scene).pose.heading - heading) > 5, scheme);
  }
});

test('the arrows fly her with any scheme, and she no longer goes to the place touched before; Escape brings her home', async () => {
  choose('tap');
  const { free, finger, key, page } = setup(), { scene, calls } = ground();
  free.enter(); fly(free, 0.1, scene); await calls[0].ready();
  finger('pointerdown', 200, 300); finger('pointerup', 200, 300); fly(free, 1, scene);
  key('ArrowRight'); key('ArrowUp');
  const from = fly(free, 0.1, scene).pose, to = fly(free, 0.4, scene).pose;
  assert.ok((to.heading - from.heading + 360) % 360 < 90 && to.heading !== from.heading && to.pitch > 0.3, JSON.stringify([from, to]));
  key('ArrowRight', 'keyup'); page.dispatchEvent(new Event('blur')); // the other key goes up where the page does not hear it
  const still = fly(free, 5, scene), later = fly(free, 5, scene);
  assert.ok(still.hovers && Math.hypot(later.pose.x - still.pose.x, later.pose.y - still.pose.y) < 0.01);
  key('Escape');
  assert.deepEqual([free.on, free.next(IMAGE, SKY), free.back(), free.back()], [false, null, true, false]);
});

for (const scheme of SCHEMES) test(`${scheme}: four minutes of random fingers over the real plateau: known everywhere, never into anything, never out of it`, async () => {
  choose(scheme);
  const { free, finger } = setup(), rnd = mulberry32(7), asked: number[] = [], { scene, calls } = ground((x, y) => { const h = real().height(x, y); asked.push(h); return h; });
  assert.equal(keys.length, 25);
  let { pose } = (free.enter(), fly(free, 0.1, scene)), down = false;
  await calls[0].ready();
  scene.aim = (px, py) => { // roughly the camera behind her
    const way = pose.heading * Math.PI / 180 + (px / 390 - 0.5), tilt = 0.33 - py / 844, flat = Math.cos(tilt);
    return { from: { x: pose.x, y: pose.z + 3, z: -pose.y } as Vector3, way: { x: Math.sin(way) * flat, y: Math.sin(tilt), z: -Math.cos(way) * flat } as Vector3 };
  };
  for (let i = 0; i < 240 * 60; i++) {
    if (i % 90 === 0) { const x = rnd() * 390, y = rnd() * 844; if (!down) finger('pointerdown', x, y); else if (rnd() < 0.5) finger('pointerup', x, y); else { finger('pointermove', x, y); down = !down; } down = !down; }
    ({ pose } = free.next(IMAGE, SKY)!);
    free.drawn(scene, IMAGE);
    const over = pose.z - real().height(pose.x, pose.y);
    assert.ok(over >= 0.39 && over <= CEILING + 0.01 && Math.abs(pose.x - plateau.x) < plateau.w / 2 && Math.abs(pose.y - plateau.y) < plateau.d / 2, `seed 7, image ${i}: ${over} m over what is there`);
  }
  assert.ok(asked.length > 14_400 && asked.every(Number.isFinite));
  assert.ok(free.flown[scheme].touches > 20 && Math.hypot(pose.x - plateau.start.x, pose.y - plateau.start.y) > 50, `she is still at the start: ${JSON.stringify(pose)}`);
});
