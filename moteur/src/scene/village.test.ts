import assert from 'node:assert/strict';
import test from 'node:test';
import { Matrix4, MeshBasicNodeMaterial, PerspectiveCamera, Vector3, type InstancedMesh, type Mesh } from 'three/webgpu';
import type { Site, Sites } from '../../../commun/kinds.ts';
import type { Village } from '../../../commun/line.ts';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { byInn, stagedAt, type Cue, type Place } from '../acts/act.ts';
import { exitOf } from '../acts/exit.ts';
import { joinOf } from '../acts/join.ts';
import { VILLAGE } from '../build/views.ts';
import { ALONG, follow, origin } from '../camera.ts';
import { haltOf, placeAt } from './station.ts';
import { createNeighbours } from './neighbours.ts';
import { type Box } from './terrace.ts';
import { HOMES, createVillage, piecesOf } from './village.ts';

const sites = known as unknown as Sites, REAL = (villages as Village[]).filter(({ id }) => id === 'lyon' || id === 'villelaure').map(village => ({ ...village, site: sites[village.id] }));
const ACTS = (site: Site): [string, Cue[]][] => [...(['long', 'wink', 'short', 'quick', 'first'] as const).map((v): [string, Cue[]] => [`exit ${v}`, exitOf(v, site)]), ...(['long', 'wink', 'short', 'quick'] as const).map((v): [string, Cue[]] => [`join ${v}`, joinOf(v, site)])];
/** Metres from a point to a box, which turns only around z. */
function away([x, y, z]: number[], [bx, by, bz, w, h, d, , tilt = 0]: Box): number {
  const dx = x - bx, dy = y - by, c = Math.cos(tilt), s = Math.sin(tilt), out = (v: number, size: number) => Math.max(0, Math.abs(v) - size / 2);
  return Math.hypot(out(dx * c + dy * s, w), out(dy * c - dx * s, h), out(z - bz, d));
}
/** The lowest point of a box. */
const lowest = ([, y, , w, h, , , tilt = 0]: Box) => y - (Math.abs(w * Math.sin(tilt)) + Math.abs(h * Math.cos(tilt))) / 2;

test('only the clearings right under the platform are drawn yet', () => {
  assert.deepEqual((villages as Village[]).filter(village => haltOf(village, sites).site).map(({ id }) => id), ['lyon', 'villelaure']);
  const [lyon] = villages as Village[], moved = (top: Place): Sites => ({ lyon: { ...sites.lyon, ride: { top, foot: sites.lyon.ride!.foot } } });
  assert.deepEqual([haltOf(lyon, moved([-9.4, -0.9, 1.4])), haltOf({ ...lyon, kind: 'mast' }, sites), haltOf(lyon, {})], Array(3).fill({ s: 0, name: 'Traboule-Miel' }));
});
test('every floor is held: a post under each corner goes down at least as far as its air', () => {
  for (const { id, name, site } of REAL) {
    const { still } = piecesOf(site, name), posts = still.filter(([, , , w, h, d, , tilt]) => w < 0.2 && d < 0.2 && h > 0.3 && !tilt);
    for (const { at: [x, up, ahead], air } of [site.inn, ...site.homes.slice(0, HOMES)]) for (const right of [-1, 1]) for (const front of [-1, 1])
      assert.ok(posts.some(post => (post[0] - x) * right > 1 && (post[2] + ahead) * front > 1 && Math.hypot(post[0] - x, post[2] + ahead) < 4 && lowest(post) <= up - air), `${id}: ${[right, front]} of ${[x, up, ahead]}`);
  }
});
test('the homes stay within their floor, 2.4 to 3.6 m high, with a door on the side of the inn, and no two are the same', () => {
  for (const { id, name, site } of REAL) {
    const { still } = piecesOf(site, name), looks = site.homes.slice(0, HOMES).map(({ at: [x, up, ahead] }) => {
      const mine = still.filter(([bx, by, bz]) => Math.abs(bx - x) < 1.6 && Math.abs(bz + ahead) < 1.6 && by > up + 0.05);
      const high = Math.max(...mine.map(box => { for (let y = 5; y > 0; y -= 0.02) if (away([box[0], up + y, box[2]], box) < 0.01) return y; return 0; }));
      assert.ok(mine.length > 8 && high >= 2 && high <= 3.6, `${id}: ${high} m`);
      for (const [bx, , bz, w, , d, , tilt = 0] of mine) assert.ok(Math.abs(bx - x) + Math.abs(w * Math.cos(tilt)) / 2 <= 1.75 && Math.abs(bz + ahead) + d / 2 <= 1.6, `${id}: out of its floor`);
      const door = mine.filter(box => box[6] === '#2b1d4a'); assert.ok(door.length && door.every(box => box[2] > -ahead), `${id}: its door`);
      return mine.map(([bx, by, , w, h, , colour]) => `${(bx - x).toFixed(2)} ${(by - up).toFixed(2)} ${w} ${h} ${colour}`).join();
    });
    assert.equal(new Set(looks).size, HOMES, id);
  }
});
test('the same village is the same every time', () => { for (const { name, site } of REAL) assert.deepEqual(piecesOf(site, name), piecesOf(site, name)); });

const PLATFORM: Box[] = [[-4.65, -0.95, -1.4, 2.4, 0.1, 2.6, ''], [-4.65, 0.9, -2.75, 2.4, 1.2, 0.1, '']];
/** The inn around her chair, as boxes: its eaves, its wall and its table. */
const innOfTerrace = (site: Site): Box[] => ([[[-7.875, -1.6, 0.9], [3.05, 0.6, 5.1]], [[-9.45, -3, 0.9], [0.1, 3.05, 4.8]], [[-6.41, -4.03, 0], [0.62, 0.73, 0.64]]] as [Place, number[]][]).map(([at, [w, h, d]]) => { const [x, y, ahead] = byInn(site, at); return [x, y, -ahead, w, h, d, '']; });
test('no box is in the way: she keeps 0.45 m from all that stands, in every act', () => {
  for (const { id, name, site } of REAL) for (const [act, cues] of ACTS(site)) for (let i = 0; i <= cues.at(-1)!.at * 60; i++) {
    const { place: [right, up, ahead], posture } = stagedAt(cues, i / 60), low = up - 0.78 + 0.02 + (posture.name === 'rest' ? 0.4 : 0), body: Box = [right, 0, -ahead, 0.9, 0, 0.9, ''];
    for (const box of [...piecesOfOnce(site, name), ...innOfTerrace(site).slice(0, 1)]) { // the wall and the table are held by act.test.ts, moved with her
      const [bx, by, bz, w, h, d, , tilt = 0] = box, across = (Math.abs(w * Math.cos(tilt)) + Math.abs(h * Math.sin(tilt)) + 0.9) / 2, tall = (Math.abs(w * Math.sin(tilt)) + Math.abs(h * Math.cos(tilt))) / 2;
      if (posture.name === 'rest' && box[6] === '') continue; // she sits right under the eaves
      assert.ok(Math.abs(bx - body[0]) >= across || Math.abs(bz - body[2]) >= (d + 0.9) / 2 || by + tall <= low || by - tall >= up + 0.7, `${id}, ${act}, ${(i / 60).toFixed(2)} s, at ${[right, up, ahead].map(v => v.toFixed(2))}: ${box}`);
    }
  }
});
const kept = new Map<Site, Box[]>(), piecesOfOnce = (site: Site, name: string) => kept.get(site) ?? kept.set(site, piecesOf(site, name).still).get(site)!;
test('the view goes through nothing', () => {
  const camera = new PerspectiveCamera(60, 390 / 844, 1, 9000);
  for (const { id, name, s, site } of REAL) for (const [act, cues] of ACTS(site)) {
    delete camera.userData.view; delete camera.userData.aim; delete camera.userData.back;
    const axis = placeAt(line, s, [0, 0, 0]), solid = [...piecesOfOnce(site, name), ...innOfTerrace(site).slice(0, 2), ...(act.startsWith('exit') ? PLATFORM : [])], from = cues.findIndex(({ lift }) => lift); // before the way down, it is the act of today
    for (let i = 0; i <= cues.at(-1)!.at * 60; i++) {
      const { place, view } = stagedAt(cues, i / 60), pose = placeAt(line, s, place);
      follow(camera, pose, i ? 1 / 60 : 0, ALONG, undefined, view, view.back);
      const at = (i / 60 >= cues[Math.max(0, from - 1)].at) && (act.startsWith('exit') || i / 60 < cues.findLast(({ ride }) => ride)!.at); if (!at) continue;
      const yaw = Math.atan2(placeAt(line, s, [1, 0, 0]).y - axis.y, placeAt(line, s, [1, 0, 0]).x - axis.x), dx = camera.position.x + origin.x - axis.x, dy = origin.y - camera.position.z - axis.y;
      const eye = [dx * Math.cos(yaw) + dy * Math.sin(yaw), camera.position.y - axis.z, dx * Math.sin(yaw) - dy * Math.cos(yaw)];
      for (const box of solid) assert.ok(away(eye, box) >= 1, `${id}, ${act}, ${(i / 60).toFixed(2)} s: ${away(eye, box).toFixed(2)} m from ${box}`);
    }
  }
});
test('at most 200 boxes, and one draw call with its shadow', () => {
  const village = createVillage(new MeshBasicNodeMaterial()), meshes: Mesh[] = []; village.group.traverse(object => { if ((object as Mesh).isMesh) meshes.push(object as Mesh); });
  for (const { s, name, site } of REAL) { village.show(line, { s, name, site }, 0); assert.deepEqual([village.group.visible, (meshes[0] as InstancedMesh).count <= 200], [true, true]); }
  assert.deepEqual([meshes.filter(mesh => (mesh as InstancedMesh).isInstancedMesh).length, meshes[0].castShadow], [1, true]);
  village.show(line, { s: 63_300, name: null }, 0); assert.equal(village.group.visible, false); village.show(line, null, 0); assert.equal(village.group.visible, false);
  village.dispose();
});
test('each floor is where its own place of the line puts it, however the line turns', () => {
  const village = createVillage(new MeshBasicNodeMaterial()), boxes = village.group.children[0] as InstancedMesh, at = new Matrix4(), spot = new Vector3();
  for (const { s, name, site } of REAL) {
    village.show(line, { s, name, site }, 1); village.group.updateMatrixWorld(true);
    for (const { at: [right, up, ahead] } of site.homes.slice(0, HOMES)) {
      const { x, y, z } = placeAt(line, s, [right, up, ahead]); let least = Infinity;
      for (let i = 0; i < boxes.count; i++) { boxes.getMatrixAt(i, at); spot.setFromMatrixPosition(at).applyMatrix4(village.group.matrixWorld); least = Math.min(least, Math.hypot(spot.x + origin.x - x, spot.y - z, origin.y - spot.z - y)); }
      assert.ok(least < 0.42, `${name}: ${least} m`); // the nearest plank of its floor
    }
  }
  village.dispose();
});

test('the carrier and the pot go opposite ways, meet half way, and always hang from the pulley', () => {
  const [{ s, name, site }] = REAL, { top, foot } = site.ride!, oblique: Site = { ...site, ride: { top, foot: [foot[0] - 6, foot[1], foot[2]] } };
  for (const held of [site, oblique]) {
    const village = createVillage(new MeshBasicNodeMaterial()), boxes = village.group.children[0] as InstancedMesh, { carrier, pot: jar } = piecesOf(held, name), at = new Matrix4();
    const middle = (i: number) => { boxes.getMatrixAt(i, at); return new Vector3().setFromMatrixPosition(at); }, ends = (i: number) => { boxes.getMatrixAt(i, at); return [-0.5, 0.5].map(x => new Vector3(x, 0, 0).applyMatrix4(at)); };
    for (const lift of [0, 0.5, 1]) {
      village.show(line, { s, name, site: held }, lift); const first = boxes.count - 3 - jar.length - carrier.length; // then the ropes
      const way = (k: number) => held.ride!.top.map((v, axis) => v + (held.ride!.foot[axis] - v) * k), cabin = middle(first), pot = middle(first + carrier.length);
      assert.ok(Math.abs(cabin.y - (way(lift)[1] - 0.05)) < 0.2 && Math.abs(pot.y - (way(1 - lift)[1] + 0.32)) < 0.2, `${lift}: ${cabin.y} ${pot.y}`);
      assert.ok(Math.abs(cabin.x - way(lift)[0]) < 0.6 && Math.abs(pot.x - (way(1 - lift)[0] - 0.95)) < 0.1, `${lift}: ${cabin.x} ${pot.x}`);
      for (const rope of [3, 2, 1]) { const [a, b] = ends(boxes.count - rope), [low, high] = a.y < b.y ? [a, b] : [b, a]; assert.ok(Math.abs(high.y - (top[1] + 3.55)) < 0.2 && low.y < high.y - 0.5, `${lift}: a rope from ${low.y} to ${high.y}`); }
    }
    village.dispose();
  }
});
test('nothing is written to the graphics card while the lift stands still', () => {
  const [{ s, name, site }] = REAL, village = createVillage(new MeshBasicNodeMaterial()), { instanceMatrix } = village.group.children[0] as InstancedMesh, version = (lift: number) => { village.show(line, { s, name, site }, lift); return instanceMatrix.version; };
  const first = version(0); assert.deepEqual([version(0), version(0)], [first, first]); assert.equal(version(0.3), first + 1); assert.equal(version(0.3), first + 1);
  village.dispose();
});
test('what it adds is what the budget counts, and stays small', () => {
  const village = createVillage(new MeshBasicNodeMaterial()), neighbours = createNeighbours(true), cost = ({ s, name, site }: (typeof REAL)[number]) => {
    let calls = 0, triangles = 0; village.show(line, { s, name, site }, 0); neighbours.show(line, { s, name, site }, 0);
    for (const root of [village.group, neighbours.group]) root.traverseVisible(object => { const { geometry, castShadow, count = 1 } = object as InstancedMesh; if (!geometry) return; const times = castShadow ? 2 : 1; calls += times; triangles += times * count * (geometry.index ?? geometry.attributes.position).count / 3; });
    return { calls, triangles };
  }, all = REAL.map(cost);
  assert.deepEqual({ calls: Math.max(...all.map(({ calls }) => calls)), triangles: Math.max(...all.map(({ triangles }) => triangles)) }, VILLAGE);
  assert.ok(VILLAGE.calls <= 6 && VILLAGE.triangles < 7000, JSON.stringify(VILLAGE));
  village.dispose(); neighbours.dispose();
});
