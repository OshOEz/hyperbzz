// What the views of a line draw, counted without a browser: for the tests, and for outils/budget.mjs.
import { readFileSync } from 'node:fs';
import { Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import type { Line } from '../../../commun/line.ts';
import { decodeFar, decodeTile, tileKey, type Tile, type TileIndex } from '../../../commun/tile.ts';
import { follow, frame, origin, poseAt, rebase } from '../camera.ts';
import { farIndex, strideAt } from '../scene/far.ts';
import { SHADOW } from '../scene/sky.ts';
import { wantedTiles, type Wanted } from '../stream.ts';
import { rowShapes } from './crops.ts';
import type { Sphere as Sphere4 } from './ground.ts';
import { buildTile, detailOf, meshCasts, meshShown, plantCasts, type BuiltTile, type Shape } from './index.ts';
import { treeShapes } from './trees.ts';

// Phones upright, then on their side, as tall as the bars of the browser leave them, and a desktop.
export const VIEWS = { phone: [[390, 844], [390, 651], [844, 390], [844, 340]], desktop: [[1280, 800]] };
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 1000; // drawn in every view: her body and wings; dome, clouds, pollen
const KEPT = 60; // tiles: a place needs fewer, and the whole line does not fit in memory

export function openViews(id: string) {
  const read = (path: string) => JSON.parse(readFileSync(new URL(`../../../referentiel/${path}`, import.meta.url), 'utf8'));
  const line: Line = read(`lignes/${id}/ligne.json`), index: TileIndex = read(`lignes/${id}/carreaux.json`);
  /** What `make` gives for a key, made once: the oldest ones are dropped. */
  const keep = <T>(make: (key: string) => T) => { const kept = new Map<string, T>(); return (key: string): T => { const value = kept.get(key) ?? make(key); kept.delete(key); kept.set(key, value); if (kept.size > KEPT) kept.delete(kept.keys().next().value!); return value; }; };
  const tileOf = keep<Tile>(key => decodeTile(read(`carreaux/${key}.json`))), built = keep<BuiltTile>(name => { const [key, level] = name.split('/'); return buildTile(tileOf(key), Number(level) as 0 | 1); });
  const builtOf = (key: string, level: 0 | 1) => built(`${key}/${level}`);
  const available = new Set(Object.keys(index.tiles)), far = Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`)));
  const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape: Shape, detail: 0 | 1) => shapes[shape][detail].getAttribute('position').count / 3;

  /** What one picture draws from `s`: triangles and draw calls, with the same choices as the scene and the culling of three.js, shadows included. `held`: the tiles on show, when not those wanted. */
  function drawn(s: number, [width, height]: number[], held?: Wanted[]): { triangles: number; calls: number } {
    const pose = poseAt(line, s), camera = new PerspectiveCamera(60, 1, 1, 90_000), frustum = new Frustum(), ball = new Sphere();
    rebase(pose.x, pose.y); frame(camera, width, height); follow(camera, pose, 0); camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const look = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead), focus = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y).add(look);
    const sum = { triangles: 2 * BEE + SKY, calls: 9 };
    const seen = ([x, y, z, r]: Sphere4, dx: number, dz: number) => frustum.intersectsSphere(ball.set(new Vector3(x + dx, y, z + dz), r));
    const draw = (sphere: Sphere4, dx: number, dz: number, count: number, casts: boolean) => {
      if (seen(sphere, dx, dz)) { sum.triangles += count; sum.calls++; }
      // the shadow map looks down from 69°: a square seen almost from above
      if (casts && Math.max(Math.abs(ball.center.x - focus.x), Math.abs(ball.center.z - focus.z)) < SHADOW.reach * 1.1 + sphere[3]) { sum.triangles += count; sum.calls++; }
    };
    const tilesThere = held ?? wantedTiles(pose.x, pose.y, available), covered = new Set(tilesThere.map(w => w.key));
    for (const { key, level } of tilesThere) {
      const tile = builtOf(key, level), [kx, ky] = key.split('_').map(Number), dx = kx * 1000 - origin.x, dz = origin.y - ky * 1000, eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
      for (const m of tile.meshes) if (meshShown(m, eye)) draw(m.sphere, dx, dz, m.position.length / 9, meshCasts(m));
      for (const i of tile.instances) { const detail = detailOf(i, eye); if (detail !== -1) draw(i.sphere, dx, dz, triangles(i.shape, detail) * (i.matrices.length / 16), plantCasts(i.shape, detail)); }
    }
    for (const { x, y, z } of far) {
      const top = z.reduce((a, b) => Math.max(a, b)), sphere: Sphere4 = [8000, top / 2, -8000, Math.hypot(8000, 8000, top / 2)], dx = x - origin.x, dz = origin.y - y;
      if (!seen(sphere, dx, dz)) continue; // most of them: counting their triangles is long
      const away = Math.hypot(Math.max(0, Math.abs(pose.x - x - 8000) - 8000), Math.max(0, Math.abs(pose.y - y - 8000) - 8000));
      draw(sphere, dx, dz, farIndex(64, strideAt(away), (i, j) => covered.has(tileKey(Math.floor((x + i * 250) / 1000), Math.floor((y + (63 - j) * 250) / 1000)))).length / 3, false);
    }
    return sum;
  }
  return { line, available, tileOf, builtOf, drawn };
}
