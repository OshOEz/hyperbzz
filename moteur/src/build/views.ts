// What the views of a line draw, counted without a browser: for the tests, and for outils/budget.mjs.
import { readFileSync } from 'node:fs';
import { Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import type { Line } from '../../../commun/line.ts';
import { decodeFar, decodeTile, type Grid, type Tile, type TileIndex } from '../../../commun/tile.ts';
import { follow, frame, origin, poseAt, rebase, type Pose } from '../camera.ts';
import { farAround, farBlocks, squareIndex, strideOf } from '../scene/far.ts';
import { DROPS } from '../scene/materials.ts';
import { SHADOW } from '../scene/sky.ts';
import { wantedTiles, type Wanted } from '../stream.ts';
import { rowShapes } from './crops.ts';
import type { Sphere as Sphere4 } from './ground.ts';
import { buildTile, detailOf, inView, meshCasts, meshShown, plantCasts, type BuiltTile, type Shape } from './index.ts';
import { treeShapes } from './trees.ts';

// Phones upright, then on their side, as tall as the bars of the browser leave them, and a desktop.
export const VIEWS = { phone: [[390, 844], [390, 651], [844, 390], [844, 340]], desktop: [[1280, 800]] };
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 2 * DROPS; // drawn in every view: her body and wings; dome, clouds, and sleet, which is heavier than the pollen it takes the place of
const KEPT = 60; // tiles: a place needs fewer, and the whole line does not fit in memory

export function openViews(id: string) {
  const read = (path: string) => JSON.parse(readFileSync(new URL(`../../../referentiel/${path}`, import.meta.url), 'utf8'));
  const line: Line = read(`lignes/${id}/ligne.json`), index: TileIndex = read(`lignes/${id}/carreaux.json`);
  /** What `make` gives for a key, made once: the oldest ones are dropped. */
  const keep = <T>(make: (key: string) => T) => { const kept = new Map<string, T>(); return (key: string): T => { const value = kept.get(key) ?? make(key); kept.delete(key); kept.set(key, value); if (kept.size > KEPT) kept.delete(kept.keys().next().value!); return value; }; };
  const tileOf = keep<Tile>(key => decodeTile(read(`carreaux/${key}.json`))), built = keep<BuiltTile>(name => { const [key, level] = name.split('/'); return buildTile(tileOf(key), Number(level) as 0 | 1); });
  const builtOf = (key: string, level: 0 | 1) => built(`${key}/${level}`);
  const available = new Set(Object.keys(index.tiles)), far = farBlocks(Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`))));
  const around = new Map<Grid | Grid[], ReturnType<typeof farAround>>(); // once: it reads every point
  for (const block of far) { around.set(block, farAround(block, block)); for (const grid of block) around.set(grid, farAround([grid], block)); }
  const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape: Shape, detail: 0 | 1) => shapes[shape][detail].getAttribute('position').count / 3;

  /** What one picture draws from `pose`: triangles and draw calls, with the same choices as the scene and the culling of three.js, shadows included. `held`: the tiles on show, when not those wanted. */
  function drawnFrom(pose: Pose, [width, height]: number[], held?: Wanted[], aim = (camera: PerspectiveCamera) => follow(camera, pose, 0)): { triangles: number; calls: number } {
    const camera = new PerspectiveCamera(60, 1, 1, 90_000), frustum = new Frustum(), ball = new Sphere();
    rebase(pose.x, pose.y); frame(camera, width, height); aim(camera); camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const look = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead), focus = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y).add(look);
    const sum = { triangles: 2 * BEE + SKY, calls: 10 };
    const draw = (sphere: Sphere4, dx: number, dz: number, count: number, shows: boolean, casts: boolean) => {
      ball.set(new Vector3(sphere[0] + dx, sphere[1], sphere[2] + dz), sphere[3]);
      if (shows && frustum.intersectsSphere(ball)) { sum.triangles += count; sum.calls++; }
      // the shadow map looks down from 69°: a square seen almost from above
      if (casts && Math.max(Math.abs(ball.center.x - focus.x), Math.abs(ball.center.z - focus.z)) < SHADOW.reach * 1.1 + sphere[3]) { sum.triangles += count; sum.calls++; }
    };
    const tilesThere = held ?? wantedTiles(pose.x, pose.y, available), covered = new Set(tilesThere.map(w => w.key));
    for (const { key, level } of tilesThere) {
      const tile = builtOf(key, level), [kx, ky] = key.split('_').map(Number), dx = kx * 1000 - origin.x, dz = origin.y - ky * 1000, eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
      for (const m of tile.meshes) if (meshShown(m, eye) && (meshCasts(m) || inView(frustum, m, dx, dz))) draw(m.sphere, dx, dz, m.position.length / 9, true, meshCasts(m));
      for (const i of tile.instances) { const detail = detailOf(i, eye); for (const shape of [0, 1] as const) draw(i.sphere, dx, dz, triangles(i.shape, shape) * (i.matrices.length / 16), detail === shape, detail !== -1 && detail <= shape && plantCasts(i.shape, shape)); }
    }
    for (const block of far) {
      const strides = new Map(block.map(grid => [grid, strideOf(grid, pose)])), x = Math.min(...block.map(g => g.x)) - origin.x, z = origin.y - Math.min(...block.map(g => g.y));
      const part = (grids: Grid[], of: Grid | Grid[]) => {
        const bounds = around.get(of)!;
        if (grids.length && inView(frustum, bounds, x, z)) draw(bounds.sphere, x, z, grids.reduce((sum, grid) => sum + squareIndex(grid, strides.get(grid)!, covered).length / 3, 0), true, false);
      };
      for (const grid of block) if (strides.get(grid) !== 4) part([grid], grid);
      part(block.filter(grid => strides.get(grid) === 4), block);
    }
    return sum;
  }
  const drawn = (s: number, screen: number[], held?: Wanted[]) => drawnFrom(poseAt(line, s), screen, held);
  /** The same while the tiles wanted at `s`, and not `step` metres before, take their place: a full tile stays until its level 1 is there. Null when none changes. */
  function drawnSwapping(s: number, step: number, screen: number[]) {
    const at = (s: number) => { const { x, y } = poseAt(line, s); return wantedTiles(x, y, available); }, before = new Set(at(s - step).filter(w => w.level === 0).map(w => w.key)), now = at(s), left = now.some(w => w.level === 1 && before.has(w.key));
    return left ? drawn(s, screen, now.map((w): Wanted => (before.has(w.key) ? { key: w.key, level: 0 } : w))) : null;
  }
  return { line, available, far, tileOf, builtOf, drawn, drawnFrom, drawnSwapping };
}
