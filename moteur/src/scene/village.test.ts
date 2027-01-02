import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { Matrix4, MeshBasicNodeMaterial, Vector3, type InstancedMesh, type Mesh } from 'three/webgpu';
import { EMBLEMS, KINDS, type Site, type Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import { tileOf } from '../../../commun/decor.ts';
import { decodeTile } from '../../../commun/tile.ts';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { innOf } from '../acts/act.ts';
import { DECORS, placed } from '../build/decor.ts';
import { TRIED } from '../build/tried.fake.ts';
import { dress } from '../build/dressing.ts';
import { Ground } from '../build/ground.ts';
import { landed } from '../build/land.ts';
import { STYLES } from '../build/styles.ts';
import { STATION, costAfar, costOf, modelOf } from '../build/views.ts';
import { origin } from '../camera.ts';
import { ROUTES, createJourneys } from '../journeys.ts';
import { emblemOf } from './emblems/index.ts';
import { LOOKS } from './kinds/index.ts';
import { perchOf } from './perch.ts';
import { haltOf, placeAt, villageAt, type Halt } from './station.ts';
import { createNeighbours } from './neighbours.ts';
import { SIXTEEN, away, holdsTo, modelledOf } from './village.fake.ts';
import { BESIDE, createVillage, piecesOf } from './village.ts';

/** Without the buildings of its region: scene/kits.test.ts looks at those. */
const unhoused = <T extends Halt>({ region, ...halt }: T) => halt;
const unset = ({ region, set, ...halt }: Halt) => halt;
const sites = known as unknown as Sites, REAL = SIXTEEN.filter(({ id }) => id === 'lyon' || id === 'entraigues');

holdsTo('clearing');
test('every kind is drawn, and there is a village under each of the sixteen stations; none without a kind or a site', () => {
  assert.deepEqual(KINDS.filter(kind => !LOOKS[kind].ready), []);
  assert.deepEqual((villages as Village[]).filter(village => !haltOf(village, sites).site).map(({ id }) => id), [villages.at(-1)!.id]);
  const [lyon] = villages as Village[];
  assert.deepEqual([haltOf({ ...lyon, kind: undefined }, sites), haltOf(lyon, {})], Array(2).fill({ s: 0, name: 'Traboule-Miel' }));
  assert.deepEqual(haltOf(lyon, sites), { s: 0, name: 'Traboule-Miel', kind: 'clearing', emblem: 'passage', site: sites.lyon, modelled: true, perch: perchOf(DECORS.find(({ halt }) => halt === 'lyon')!)! });
});
test('a halt with a village of its own in decor.json is modelled, and no other; the end of the line has no halt to model', () => {
  const [, vienne] = villages as Village[], before = (villages as Village[]).map(village => haltOf(village, sites)), own = { ...DECORS[0], halt: vienne.id };
  assert.ok(DECORS.some(({ halt }) => !halt));
  DECORS.unshift(own); // before the one that haltes.json sets there
  try { assert.deepEqual((villages as Village[]).map(village => haltOf(village, sites)), before.map((halt, i) => (i === 1 ? { ...unset(halt), modelled: true, perch: perchOf(own)! } : halt))); } finally { DECORS.shift(); }
});
const LINES = new URL('../../../referentiel/lignes/', import.meta.url);
test('nothing of a village of ours stands higher than her chair within 6.5 m of it: the view turns around her there', () => {
  const homes = readdirSync(LINES).filter(id => existsSync(new URL(`${id}/sites.json`, LINES))).map(id => { const read = (file: string) => JSON.parse(readFileSync(new URL(`${id}/${file}.json`, LINES), 'utf8')); return { line: read('ligne') as Line, sites: read('sites') as Sites, villages: read('villages') as Village[] }; });
  for (const decor of TRIED.filter(({ halt }) => halt)) {
    const home = homes.find(({ villages }) => villages.some(({ id }) => id === decor.halt))!, halt = haltOf(home.villages.find(({ id }) => id === decor.halt)!, home.sites), chair = placeAt(home.line, halt.s, innOf(halt.site)), ground = new Ground(landed(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))).ground);
    const pieces = placed(decor, ground, name => modelOf(STYLES[decor.style].pieces[name].file)), away = (x: number, z: number) => Math.hypot(x + ground.grid.x - chair.x, ground.grid.y - z - chair.y), near = new Set<string>();
    for (const [name, { position: p }] of Object.entries(dress(decor, ground, pieces).meshes)) for (let i = 0; i < p.length; i += 3) if (p[i + 1] > chair.z && away(p[i], p[i + 2]) < 6.5) near.add(`${name}, ${away(p[i], p[i + 2]).toFixed(1)} m, ${(p[i + 1] - chair.z).toFixed(1)} m over it`);
    assert.deepEqual([...near], [], decor.style);
    for (const { name, foot } of pieces) for (const [x, z] of foot) assert.ok(away(x, z) >= 6.5, `${decor.style}: ${name}`);
  }
});
test('a modelled halt keeps its carrier, its pot, its ropes and its boards; nothing stands any more where its homes and its emblem were', () => {
  for (const village of SIXTEEN) {
    const { id, site, kind } = village, whole = piecesOf(village), bare = piecesOf(modelledOf(village));
    for (const part of ['carrier', 'pot', 'ropes', 'boards'] as const) assert.deepEqual(bare[part], whole[part], `${id}: ${part}`);
    assert.deepEqual(bare.site.homes, []);
    for (const { at: [x, up, ahead] } of [...site.homes, site.emblem]) { const left = bare.still.find(([bx, by, bz]) => Math.hypot(bx - x, bz + ahead) < 1.3 && by > up + (kind === 'barge' ? 1 : -0.1) && by < up + 3.6); assert.ok(!left, `${id}: ${left}`); } // a boat keeps its deck and its rail
  }
});
test('a kind that slides starts at the edge of the platform, wherever its site puts the top of the way; nothing else moves', () => {
  for (const village of villages as Village[]) if (village.kind) {
    const { site } = villageAt(village, sites), own = sites[village.id]; if (!LOOKS[village.kind].slides) { assert.equal(site, own); continue; }
    assert.deepEqual(site, { ...own, ride: { top: [-7.4, -0.9, 1.4], foot: own.ride!.foot } });
  }
  assert.deepEqual(KINDS.filter(kind => LOOKS[kind].slides), ['canopy', 'ledge']);
});
test('an emblem without a drawing, and none at all, is a straw hive 2 m high; each one holds on its floor, in 12 boxes', () => {
  assert.equal(emblemOf('passage'), emblemOf());
  for (const emblem of [undefined, ...EMBLEMS]) {
    const all = emblemOf(emblem), high = Math.max(...all.map(box => { for (let y = 4; y > 0; y -= 0.02) if (away([box[0], y, box[2]], box) < 0.01) return y; return 0; }));
    assert.ok(all.length >= 6 && all.length <= 12 && high <= 3 && high >= 1.5, `${emblem}: ${all.length} boxes, ${high} m`);
    for (const [x, , z, w, h, d, , tilt = 0] of all) assert.ok(Math.abs(x) + (Math.abs(w * Math.cos(tilt)) + Math.abs(h * Math.sin(tilt))) / 2 <= 1.3 && Math.abs(z) + d / 2 <= 1.3, `${emblem}: off its floor`);
  }
});
test('nothing stands on the floor of the emblem of a clearing until it has a drawing', () => {
  for (const village of REAL) { const { at: [x, , ahead] } = village.site.emblem; assert.ok(!piecesOf(village).still.some(box => Math.hypot(box[0] - x, box[2] + ahead) < 1.3), village.id); }
  const [lyon] = REAL, [x, up, ahead] = lyon.site.emblem.at, other = piecesOf({ ...lyon, kind: 'mast' }).still; assert.ok(other.some(box => Math.hypot(box[0] - x, box[2] + ahead) < 1.3 && box[1] > up + 1.5));
});
test('the homes stay within their floor, 2.4 to 3.6 m high, with a door on the side of the inn, and no two are the same', () => {
  for (const village of SIXTEEN) {
    const { id } = village, { still, site } = piecesOf(village), looks = site.homes.map(({ at: [x, up, ahead] }) => {
      const mine = still.filter(([bx, by, bz]) => Math.abs(bx - x) < 1.6 && Math.abs(bz + ahead) < 1.6 && by > up + 0.05 && by < up + 3.6);
      const high = Math.max(...mine.map(box => { for (let y = 5; y > 0; y -= 0.02) if (away([box[0], up + y, box[2]], box) < 0.01) return y; return 0; }));
      assert.ok(mine.length > 8 && high >= 2 && high <= 3.6, `${id}: ${high} m`);
      for (const [bx, , bz, w, , d, , tilt = 0] of mine) assert.ok(Math.abs(bx - x) + Math.abs(w * Math.cos(tilt)) / 2 <= 1.75 && Math.abs(bz + ahead) + d / 2 <= 1.6, `${id}: out of its floor`);
      const door = mine.filter(box => box[6] === '#2b1d4a'); assert.ok(door.length && door.every(box => box[2] > -ahead), `${id}: its door`);
      return mine.map(([bx, by, , w, h, , colour]) => `${(bx - x).toFixed(2)} ${(by - up).toFixed(2)} ${w} ${h} ${colour}`).join();
    });
    assert.equal(new Set(looks).size, site.homes.length, id);
  }
});
test('the same village is the same every time', () => { for (const village of SIXTEEN) assert.deepEqual(piecesOf(village), piecesOf(village)); });

test('one draw call with its shadow, whatever the number of boxes', () => {
  const village = createVillage(new MeshBasicNodeMaterial()), meshes: Mesh[] = []; village.group.traverse(object => { if ((object as Mesh).isMesh) meshes.push(object as Mesh); });
  for (const halt of REAL) { village.show(line, halt, 0); assert.equal(village.group.visible, true); }
  assert.deepEqual([meshes.filter(mesh => (mesh as InstancedMesh).isInstancedMesh).length, meshes[0].castShadow], [1, true]);
  village.show(line, { s: 63_300, name: null }, 0); assert.equal(village.group.visible, false); village.show(line, null, 0); assert.equal(village.group.visible, false);
  village.dispose();
});
test('every village of every journey can be shown: one with too many boxes stops the page', async () => {
  const { load, sites: all } = createJourneys(async <T>(path: string): Promise<T> => JSON.parse(readFileSync(new URL(`../../../referentiel/${path}`, import.meta.url), 'utf8'))), village = createVillage(new MeshBasicNodeMaterial());
  for (const town of ROUTES.keys()) { const { line, villages } = await load(town); for (const stop of villages) if (!stop.end) { village.show(line, haltOf(stop, all), 0); assert.ok(village.group.visible, `${town}, ${stop.id}`); } }
  village.dispose();
});
test('each floor is where its own place of the line puts it, however the line turns', () => {
  const village = createVillage(new MeshBasicNodeMaterial()), boxes = village.group.children[0] as InstancedMesh, at = new Matrix4(), spot = new Vector3();
  for (const halt of SIXTEEN.filter(({ kind }) => LOOKS[kind].ready)) {
    const { s, name } = halt, { site } = piecesOf(halt);
    village.show(line, halt, 1); village.group.updateMatrixWorld(true);
    for (const { at: [right, up, ahead] } of site.homes) {
      const { x, y, z } = placeAt(line, s, [right, up, ahead]); let least = Infinity;
      for (let i = 0; i < boxes.count; i++) { boxes.getMatrixAt(i, at); spot.setFromMatrixPosition(at).applyMatrix4(village.group.matrixWorld); least = Math.min(least, Math.hypot(spot.x + origin.x - x, spot.y - z, origin.y - spot.z - y)); }
      assert.ok(least < 0.42, `${name}: ${least} m`); // the nearest plank of its floor
    }
  }
  village.dispose();
});

test('the carrier and the pot go opposite ways, meet half way, and always hang from the pulley', () => {
  const [lyon] = REAL, { s, site } = lyon, { top, foot } = site.ride!, oblique: Site = { ...site, ride: { top, foot: [foot[0] - 6, foot[1], foot[2]] } };
  for (const held of [site, oblique]) {
    const village = createVillage(new MeshBasicNodeMaterial()), boxes = village.group.children[0] as InstancedMesh, { carrier, pot: jar } = piecesOf({ ...lyon, site: held }), at = new Matrix4();
    const middle = (i: number) => { boxes.getMatrixAt(i, at); return new Vector3().setFromMatrixPosition(at); }, ends = (i: number) => { boxes.getMatrixAt(i, at); return [-0.5, 0.5].map(x => new Vector3(x, 0, 0).applyMatrix4(at)); };
    for (const lift of [0, 0.5, 1]) {
      village.show(line, { ...lyon, site: held }, lift); const first = boxes.count - 3 - jar.length - carrier.length; // then the ropes
      const way = (k: number) => held.ride!.top.map((v, axis) => v + (held.ride!.foot[axis] - v) * k), cabin = middle(first), pot = middle(first + carrier.length);
      assert.ok(Math.abs(cabin.y - (way(lift)[1] - 0.05)) < 0.2 && Math.abs(pot.y - (way(1 - lift)[1] + 0.32)) < 0.2, `${lift}: ${cabin.y} ${pot.y}`);
      assert.ok(Math.abs(cabin.x - way(lift)[0]) < 0.6 && Math.abs(pot.x - (way(1 - lift)[0] - 0.95)) < 0.1, `${lift}: ${cabin.x} ${pot.x}`);
      for (const rope of [3, 2, 1]) { const [a, b] = ends(boxes.count - rope), [low, high] = a.y < b.y ? [a, b] : [b, a]; assert.ok(Math.abs(high.y - (top[1] + 3.55)) < 0.2 && low.y < high.y - 0.5, `${lift}: a rope from ${low.y} to ${high.y}`); }
    }
    village.dispose();
  }
});
test('nothing is written to the graphics card while the lift stands still', () => {
  const [lyon] = REAL, village = createVillage(new MeshBasicNodeMaterial()), { instanceMatrix } = village.group.children[0] as InstancedMesh, version = (lift: number) => { village.show(line, lyon, lift); return instanceMatrix.version; };
  const first = version(0); assert.deepEqual([version(0), version(0)], [first, first]); assert.equal(version(0.3), first + 1); assert.equal(version(0.3), first + 1);
  village.dispose();
});
test('what a gag moves is written again when it moves, and by itself', () => {
  const [lyon] = REAL, village = createVillage(new MeshBasicNodeMaterial()), boxes = village.group.children[0] as InstancedMesh, kept = LOOKS.clearing.loose, at = new Matrix4();
  LOOKS.clearing.loose = (_, prop) => [[50, prop, 0, 1, 1, 1, '#ffffff']];
  try {
    const up = () => { for (let i = 0; i < boxes.count; i++) { boxes.getMatrixAt(i, at); if (at.elements[12] === 50) return at.elements[13]; } return NaN; }, versions: number[] = [];
    for (const [lift, prop, height] of [[0, 0, 0], [0, 0.5, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5], [1, 0, 0]]) { village.show(line, lyon, lift, prop); assert.equal(up(), height); versions.push(boxes.instanceMatrix.version); }
    assert.deepEqual(versions.map(version => version - versions[0]), [0, 1, 1, 2, 3]);
  } finally { LOOKS.clearing.loose = kept; village.dispose(); }
});
test('what it adds is what the budget counts, and stays small', () => {
  const village = createVillage(new MeshBasicNodeMaterial()), neighbours = createNeighbours(true), cost = (halt: (typeof REAL)[number]) => {
    let calls = 0, triangles = 0; village.show(line, halt, 0); neighbours.show(line, halt, 0);
    for (const root of [village.group, neighbours.group]) root.traverseVisible(object => { const { geometry, castShadow, count = 1 } = object as InstancedMesh; if (!geometry) return; const times = castShadow ? 2 : 1; calls += times; triangles += times * count * (geometry.index ?? geometry.attributes.position).count / 3; });
    return { calls, triangles };
  };
  for (const one of SIXTEEN.filter(({ kind }) => LOOKS[kind].ready).flatMap(halt => [halt, modelledOf(halt)])) { const counted = costOf(unhoused(one)), real = cost(one); assert.ok(real.calls === counted.calls && Math.abs(real.triangles - counted.triangles) <= 6 * 24, `${one.id}: ${JSON.stringify([real, counted])}`); assert.ok(counted.calls <= 6, `${one.id}: ${counted.calls} calls`); } // the line climbs along the village: a step more or less
  for (const halt of REAL.map(unhoused)) { // from afar: no shadow, no neighbour; the shadow of the station is out of the picture by itself
    village.show(line, halt, 0); const { position } = village.group, boxes = village.group.children[0] as InstancedMesh, { calls, triangles } = costAfar(halt), shown = village.group.children.filter(({ visible }) => visible).length;
    assert.deepEqual([village.shade(position.clone().setX(position.x + BESIDE - 1)), boxes.castShadow], [true, true]); assert.deepEqual([village.shade(position.clone().setX(position.x + BESIDE + 1)), boxes.castShadow], [false, false]);
    assert.equal(calls, STATION.calls - 1 + shown); assert.ok(triangles > STATION.triangles && triangles < STATION.triangles + costOf(halt).triangles); village.shade(position);
  }
  assert.deepEqual(costOf({ s: 0, name: null }), { calls: 0, triangles: 0 }); assert.equal(costOf(REAL[0], 280).triangles - costOf(REAL[0], 0).triangles, 280 * 24);
  village.dispose(); neighbours.dispose();
});
