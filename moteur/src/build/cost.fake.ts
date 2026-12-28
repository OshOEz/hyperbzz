// What one picture draws, counted and never drawn: with the same choices as the scene and the culling of three.js, shadows included. For the tests.
import { readFileSync } from 'node:fs';
import { Box3, Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import type { Line } from '../../../commun/line.ts';
import { decodeFar, decodeTile, tileKey, type Tile, type TileIndex } from '../../../commun/tile.ts';
import { ALONG, follow, frame, origin, rebase, type Aim, type Pose } from '../camera.ts';
import { farIndex, strideAt } from '../scene/far.ts';
import { DROPS } from '../scene/materials.ts';
import { SHADOW } from '../scene/sky.ts';
import type { Wanted } from '../stream.ts';
import { rowShapes } from './crops.ts';
import { buildTile, boxOf, detailOf, meshShown, type BuiltTile, type Shape } from './index.ts';
import { treeShapes } from './trees.ts';

const home = new URL('../../../referentiel/', import.meta.url), read = (path: string) => JSON.parse(readFileSync(new URL(path, home), 'utf8'));
export const line: Line = read('lignes/lyon-valensole/ligne.json');
const index: TileIndex = read('lignes/lyon-valensole/carreaux.json');
export const available = new Set(Object.keys(index.tiles));
const tiles = new Map<string, Tile>(), built = new Map<string, BuiltTile>();
export const tileOf = (key: string): Tile => tiles.get(key) ?? tiles.set(key, decodeTile(read(`carreaux/${key}.json`))).get(key)!;
export const builtOf = (key: string, level: 0 | 1): BuiltTile => built.get(`${key}/${level}`) ?? built.set(`${key}/${level}`, buildTile(tileOf(key), level)).get(`${key}/${level}`)!;

const far = Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`))).map(grid => ({ ...grid, top: grid.z.reduce((a, b) => Math.max(a, b)) }));
const relief = new Map<string, number>(); // triangles of a square, by what covers it
const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape: Shape, detail: 0 | 1) => shapes[shape][detail].getAttribute('position').count / 3;
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 2 * DROPS; // drawn in every view: her body and wings; dome, clouds, and sleet, which is heavier than the pollen it takes the place of

/** The heaviest outfit there is, with its shadows: in an act, where her hands and her feet are free, and at the inn, where her right hand is not. bee/fit.test.ts holds them to the real models. */
export const DRESSED = { act: { triangles: 12_072, calls: 10 }, rest: { triangles: 14_152, calls: 12 } };
/** `lift`: of the height of the screen, how far up the picture goes. `sun`: from the ground to the light, in the world. Without it the shadow map looks down from 69°: a square seen almost from above. */
type Look = { aim?: Aim; back?: number; lift?: number; sun?: Vector3 };
/** Triangles and draw calls of a settled view of her at `pose`. `held`: the tiles on show. */
export function pictureCost(pose: Pose, [width, height]: [width: number, height: number], { aim, back, lift = 0, sun }: Look, held: Wanted[]): { triangles: number; calls: number } {
  const camera = new PerspectiveCamera(60, 1, 1, 90_000), frustum = new Frustum(), ball = new Sphere(), box = new Box3();
  rebase(pose.x, pose.y); frame(camera, width, height); follow(camera, pose, 0, ALONG, undefined, aim, back);
  camera.setViewOffset(width, height, 0, lift * height, width, height); camera.updateMatrixWorld();
  frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const focus = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead).add(new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y));
  const right = sun && new Vector3(0, 1, 0).cross(sun).normalize(), up = sun && new Vector3().crossVectors(sun, right!), gap = new Vector3();
  const shaded = (r: number) => {
    gap.copy(ball.center).sub(focus);
    if (!sun) return Math.max(Math.abs(gap.x), Math.abs(gap.z)) < SHADOW.reach * 1.1 + r;
    return Math.max(Math.abs(gap.dot(right!)), Math.abs(gap.dot(up!))) < SHADOW.reach + r && Math.abs(gap.dot(sun)) < 350 + r;
  };
  const sum = { triangles: 2 * BEE + SKY, calls: 10 };
  const draw = ([x, y, z, r]: [number, number, number, number], dx: number, dz: number, count: number, casts: boolean) => {
    ball.set(new Vector3(x + dx, y, z + dz), r);
    if (frustum.intersectsSphere(ball)) { sum.triangles += count; sum.calls++; }
    if (casts && shaded(r)) { sum.triangles += count; sum.calls++; }
  };
  const covered = new Set(held.map(w => w.key));
  for (const { key, level } of held) {
    const tile = builtOf(key, level), [kx, ky] = key.split('_').map(Number), dx = kx * 1000 - origin.x, dz = origin.y - ky * 1000, eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
    for (const m of tile.meshes) if (meshShown(m, eye) && (m.layer === 'building' || frustum.intersectsBox(boxOf(m, new Vector3(dx, 0, dz), box)))) draw(m.sphere, dx, dz, m.position.length / 9, m.layer === 'building');
    for (const i of tile.instances) { const detail = detailOf(i, eye); if (detail >= 0) draw(i.sphere, dx, dz, triangles(i.shape, detail as 0 | 1) * (i.matrices.length / 16), i.shape !== 'row'); }
  }
  const wear = [...covered].sort().join();
  for (const { x, y, top } of far) {
    const stride = strideAt(Math.hypot(Math.max(0, Math.abs(pose.x - x - 8000) - 8000), Math.max(0, Math.abs(pose.y - y - 8000) - 8000))), name = `${x} ${y} ${stride} ${wear}`;
    if (!relief.has(name)) relief.set(name, farIndex(64, stride, (i, j) => covered.has(tileKey(Math.floor((x + i * 250) / 1000), Math.floor((y + (63 - j) * 250) / 1000)))).length / 3);
    draw([8000, top / 2, -8000, Math.hypot(8000, 8000, top / 2)], x - origin.x, origin.y - y, relief.get(name)!, false);
  }
  return sum;
}
