import assert from 'node:assert/strict';
import test from 'node:test';
import { InstancedMesh, Matrix4, Mesh, MeshBasicNodeMaterial, Vector3, type Object3D } from 'three/webgpu';
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import plateau from '../../../referentiel/lignes/lyon-valensole/plateau.json' with { type: 'json' };
import { GUESTS } from '../../../commun/plateau.ts';
import { Grid } from '../../../commun/tile.ts';
import { openBee } from '../bee/bee.fake.ts';
import { openViews } from '../build/views.ts';
import { buildTop } from '../build/index.ts';
import { poseAt } from '../camera.ts';
import { RUCHER, RUCHER_COST, createRucher, furOf, guestAt, piecesOfRucher, seesRucher, shownOf } from './rucher.ts';

const paper = new MeshBasicNodeMaterial(), settle = () => new Promise(done => setTimeout(done, 300));
const meshesOf = (root: Object3D) => { const all: Mesh[] = []; root.traverseVisible(o => { if (o instanceof Mesh) all.push(o); }); return all; };
/** Draw calls and triangles, shadows included. */
const cost = (root: Object3D) => meshesOf(root).reduce((sum, mesh) => {
  const { index, attributes: { position } } = mesh.geometry, times = 1 + Number(mesh.castShadow), count = (index ?? position).count / 3 * (mesh instanceof InstancedMesh ? mesh.count : 1);
  return { calls: sum.calls + times, triangles: sum.triangles + times * count };
}, { calls: 0, triangles: 0 });

test('it stands near the end of the line, where the free flight starts, over its own ground and under nothing', () => {
  const { x, y, z } = plateau.start, end = poseAt(line, line.length);
  assert.ok(seesRucher(end) && seesRucher(plateau.start) && !seesRucher({ x: x + 200, y }));
  assert.ok(Math.hypot(x - RUCHER.x, y - RUCHER.y) < 20 && RUCHER.z < z - 5 && RUCHER.heading === plateau.start.heading);
  const top = buildTop(openViews('lyon-valensole').tileOf('936_6309')), low = Math.min(...[...piecesOfRucher()].map(([, up, , , tall]) => up - tall / 2)) + RUCHER.z;
  const at = new Grid(top.x, top.y, top.step, top.cols, top.z).height(RUCHER.x, RUCHER.y);
  assert.ok(at < RUCHER.z - 1 && low < at, `the top of what stands there is at ${at}, the feet of its posts at ${low}`);
});
test('five bees who wear the heaviest objects cost what the budget counts, and an empty hive keeps its boards', async () => {
  await openBee(); // reads the models from the disk
  const heavy = ['acc-echarpe', 'acc-sac-a-dos', 'acc-ordinateur', 'acc-doudoune', 'acc-casque-velo'], hive = createRucher(paper, async () => {}, false), five = heavy.map(id => ({ outfit: [id] }));
  hive.show(five, true); await settle();
  const { calls, triangles } = cost(hive.group);
  assert.equal(calls, RUCHER_COST.calls); assert.ok(triangles <= RUCHER_COST.triangles && triangles > RUCHER_COST.triangles - 500, `${triangles} triangles`);
  hive.show([], true); assert.equal(cost(hive.group).calls, 3);
  hive.show(five, false); assert.equal(cost(hive.group).calls, 0);
  hive.dispose();
});
test('one object for each bee: her hat before what she holds, and nothing that has no model or no place on her', () => {
  assert.deepEqual([shownOf(['acc-pot-miel', 'acc-bob']), shownOf(['fedora', 'acc-pot-miel']), shownOf(['acc-botte', 'acc-surf']), shownOf([])], ['acc-bob', 'acc-pot-miel', undefined, undefined]);
  for (const { id, model, anchor } of accessories) assert.equal(!!shownOf([id]), !!model && !['hands', 'feet', 'underfoot', 'stinger'].includes(anchor), id);
});
test('each one has the lighter colour of her town, and honey without a town', () => {
  assert.deepEqual([furOf({ fur: '#f9de5f', bands: '#561823' }), furOf({ fur: '#4b2c1c', bands: '#d5aa39' }), furOf()].map(colour => colour.getHexString()), ['f9de5f', 'd5aa39', 'f2a52b']);
});
test('they stand apart on the deck and move; one flies over their heads', () => {
  const places = (clock: number, flies: boolean) => Array.from({ length: GUESTS }, (_, i) => new Vector3().setFromMatrixPosition(guestAt(i, clock, flies && !i)));
  const still = places(0, false);
  still.forEach((a, i) => { assert.ok(Math.abs(a.x) < 4.1 && Math.abs(a.z) < 2.2 && a.y === 0); for (const b of still.slice(i + 1)) assert.ok(a.distanceTo(b) > 1, `${i}`); });
  for (let clock = 0; clock < 10; clock += 0.5) assert.ok(places(clock, true)[0].y > 2.4);
  assert.ok(places(0, true)[0].distanceTo(places(3, true)[0]) > 1);
  assert.ok(!guestAt(1, 0, false, new Matrix4()).equals(guestAt(1, 1, false, new Matrix4())));
});
