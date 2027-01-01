// Home at an inn: she comes in under its eaves from before her chair, neither she nor the view through a plank; the arrow stays while she is high over it.
import assert from 'node:assert/strict';
import test from 'node:test';
import { Box3, InstancedMesh, Matrix4, PerspectiveCamera, Ray, Vector3 } from 'three/webgpu';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import carreaux from '../../../referentiel/lignes/lyon-valensole/carreaux.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import sites from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import type { Line } from '../../../commun/line.ts';
import { innOf } from '../acts/act.ts';
import { FREELY, follow, yawOf, type Pose } from '../camera.ts';
import { haltOf, placeAt } from '../scene/station.ts';
import { createTerrace } from '../scene/terrace.ts';
import { aroundHalt } from './around.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createFree, type Ground } from './free.ts';
import { landed, lasting } from './glide.ts';
import { comesIn, wayHome } from './home.ts';
import { createPilot, poseOf } from './pilot.ts';

const halt = { ...haltOf(villages.find(({ id }) => id === 'cavaillon') as never, sites as never), perch: undefined }, inn = aroundHalt(line as unknown as Line, new Set(Object.keys(carreaux.tiles)), halt)!;
const chair = placeAt(line as unknown as Line, halt.s, innOf(halt.site));
const onAxes = ({ x, y, z }: { x: number; y: number; z: number }) => ({ x: x - inn.x, y: z, z: inn.y - y });
const home = onAxes(inn.start), off = onAxes(inn.off!);
/** Every plank of the terrace, on its own axes, grown by half a bee. */
const planks = (() => {
  const boxes = createTerrace(false).group.children[0] as InstancedMesh, at = new Matrix4();
  return Array.from({ length: boxes.count }, (_, i) => { boxes.getMatrixAt(i, at); return new Box3(new Vector3(-0.5, -0.5, -0.5), new Vector3(0.5, 0.5, 0.5)).applyMatrix4(at).expandByScalar(0.3); });
})();
const UP = new Vector3(0, 1, 0);
/** A place of the map (three's axes: x east, z south) on the axes of the terrace. */
const local = (at: Vector3) => at.clone().sub(new Vector3(chair.x, chair.z, -chair.y)).applyAxisAngle(UP, -yawOf(chair));
const hits = (at: Vector3) => planks.some(box => box.containsPoint(local(at)));
/** A plank between the view and her, the planks as they are. */
const hides = (view: Vector3, bee: Vector3) => { const from = local(view), to = local(bee), ray = new Ray(from, to.clone().sub(from).normalize()), at = new Vector3(); return planks.some(box => ray.intersectBox(box.clone().expandByScalar(-0.3), at) && at.distanceTo(from) < to.distanceTo(from)); };
/** She comes `metres` out, `degrees` to the right of where her chair looks, `up` metres over it, her nose on the chair or turned by `askew`. */
function coming(degrees: number, metres = 5.9, up = 4, askew = 0) {
  const look = Math.atan2(off.x - home.x, off.z - home.z), way = look - degrees * Math.PI / 180;
  return createPilot(home.x + Math.sin(way) * metres, home.y + up, home.z + Math.cos(way) * metres, way + Math.PI + askew);
}

test('from before her chair she lands without meeting a plank, she nor the view, under 0.6 m a picture', () => {
  for (const [degrees, up, metres, askew] of [[0, 4, 5.9, 0], [0, 6, 5.9, 0], [0, -5, 5.9, 0], [55, 4, 5.9, 0], [-55, 4, 5.9, 0], [55, 0, 5.9, 1.4], [-55, 6, 5.9, -1.4], [0, 6, 3, 0]]) {
    const from = coming(degrees!, metres, up, askew), name = `${degrees}° ${up} m ${metres} m ${askew}`;
    assert.ok(comesIn(from, home, off), name);
    const camera = new PerspectiveCamera(60, 390 / 844), seconds = lasting(from, home, true);
    follow(camera, poseOf(from, inn) as Pose, 0, FREELY);
    let before = from as { x: number; y: number; z: number };
    for (let t = 0; t <= seconds + 1 / 60; t += 1 / 60) {
      const s = landed(from, home, off, 0, t, true);
      assert.ok(Math.hypot(s.x - before.x, s.y - before.y, s.z - before.z) < 0.6, `${name}: too fast`);
      before = s;
      assert.ok(!hits(new Vector3(inn.x + s.x, s.y, -(inn.y - s.z))), `${name}: she meets the inn at ${t.toFixed(2)} s`);
      follow(camera, poseOf(s, inn) as Pose, 1 / 60, FREELY);
      assert.ok(!hits(camera.position), `${name}: the view meets the inn at ${t.toFixed(2)} s`);
      if (t > seconds - 0.4) assert.ok(!hides(camera.position, new Vector3(inn.x + s.x, s.y, -(inn.y - s.z))), `${name}: the inn hides her at ${t.toFixed(2)} s`);
    }
    assert.ok(Math.hypot(before.x - home.x, before.y - home.y, before.z - home.z) < 0.01, name);
  }
});
test('from the sides, from behind, from over the roof or with her back to it, there is no clean way in', () => {
  for (const [degrees, metres, askew] of [[90, 5.9, 0], [-90, 5.9, 0], [180, 5.9, 0], [135, 5.9, 0], [0, 1.5, 0], [0, 5.9, Math.PI]]) assert.equal(comesIn(coming(degrees!, metres, 4, askew), home, off), false, `${degrees}° ${metres} m ${askew}`);
});
test('at an inn the arrow stays while it is more than 10 m under her, however near', () => {
  const over = createPilot(home.x, home.y + 15, home.z, 0), nearly = createPilot(home.x, home.y + 9, home.z, 0);
  assert.equal(wayHome(over, home, false, true)?.higher, -15);
  assert.equal(wayHome(nearly, home, true, true), null);
  assert.equal(wayHome(over, home, true), null); // a tower: as before
});
test('off from an inn the view cuts to before it, and never looks through the chalet, near or far', async () => {
  for (const [calm, ground] of [[false, inn.start.z - 5], [false, inn.start.z + 6], [true, inn.start.z - 5]] as const) {
    fakePage();
    let come = () => {};
    const scene: Ground = { openPlateau: () => new Promise(done => { come = done; }), heightAt: () => ground, aim: () => ({ from: {} as Vector3, way: {} as Vector3 }) };
    const free = createFree(fr, inn, { calm }), picture = () => { const moment = free.next(1 / 60, { t: 0, weather: CALM }); free.drawn(scene, 1 / 60); return moment; };
    picture(); come(); await new Promise(done => setImmediate(done)); picture();
    free.enter();
    const moments = Array.from({ length: 120 }, () => picture()!);
    assert.equal(moments[0]!.cut, true);
    for (const back of [2.6, 5.2, 9]) { // as near and as far as a zoom goes
      const camera = new PerspectiveCamera(60, 390 / 844);
      moments.forEach(({ pose }, i) => {
        follow(camera, pose, i ? 1 / 60 : 0, FREELY, undefined, undefined, back);
        const bee = new Vector3(pose.x, pose.z, -pose.y), name = `calm ${calm}, ground ${(ground - inn.start.z).toFixed(0)} m, ${back} m, picture ${i}`;
        assert.ok(!hits(bee) && !hits(camera.position), `${name}: through the chalet`);
        assert.ok(!hides(camera.position, bee), `${name}: the inn hides her`);
      });
    }
  }
});
