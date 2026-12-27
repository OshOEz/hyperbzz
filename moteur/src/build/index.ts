// A tile, from what stands where to triangles. Pure: the Web Worker, the main thread and the tests call the same function.
import type { Color } from 'three';
import { tileKey, type Tile } from '../../../commun/tile.ts';
import { buildings, markBuildings } from './buildings.ts';
import { fields, floorOf, rows, type InstanceData, type Shape } from './crops.ts';
import { Cover, Ground, Sheet, cellAt, localise, mulberry32, relief, roads, waters, SIDE, type Cell, type MeshData } from './ground.ts';
import { canopy, stands, treeInstances, woodFloor } from './trees.ts';

export type { InstanceData, Shape } from './crops.ts';
export type { Layer, MeshData } from './ground.ts';
/** Positions are in the local axes of the tile: x east, z south, y altitude, from its south-west corner. */
export type BuiltTile = { key: string; level: 0 | 1; meshes: MeshData[]; instances: InstanceData[] };

/** Levels of detail, in metres from the eye to the cell (choix de l'agent). `building`: a window is two pixels high there, and it fades out on the way. */
export const LOD = { nearTree: 40, canopy: 250, nearRow: 18, rowEnd: 310, building: 500 };
const CELL = 250, FAR_CELL = 500, FAR_STEP = 20; // metres: side of a culling cell at level 0 and at level 1, step of the relief at level 1 (choix de l'agent)

export function buildTile(tile: Tile, level: 0 | 1): BuiltTile {
  const key = tileKey(tile.ground.x / 1000, tile.ground.y / 1000), local = localise(tile), ground = new Ground(tile.ground), busy = new Cover(), cover = new Cover(), floors: (Color | undefined)[] = [undefined];
  const rnd = mulberry32([...key].reduce((seed, c) => Math.imul(seed, 31) + c.charCodeAt(0), 7)); // the same trees every time
  const lay = (rings: number[][][], floor: Color) => { cover.fill(rings, floors.length); floors.push(floor); };
  for (const { kind, rings } of local.woods) lay(rings, woodFloor(kind));
  const solids = new Sheet('building', CELL), massing = new Sheet('building', CELL), sheet = new Sheet('sheet', CELL), water = new Sheet('water', CELL);
  roads(ground, local.roads, busy, sheet, solids, massing); // before the trees, which keep off the roads and the houses
  markBuildings(local.buildings, busy);
  const standing = stands(local, busy, rnd);

  if (level === 1) {
    const all = new Sheet('ground', FAR_CELL);
    for (const { code, rings } of local.crops) lay(rings, floorOf(code));
    relief(ground.coarser(FAR_STEP), local.streams, cover, floors, all);
    canopy(ground, local, standing.trees, all, true);
    buildings(ground, local.buildings, all, false);
    return { key, level, meshes: all.meshes(), instances: [] };
  }
  const near = new Sheet('ground', CELL), distant = new Sheet('ground', CELL);
  relief(ground, local.streams, cover, floors, near);
  fields(ground, local.crops, sheet);
  waters(ground, local, sheet, water);
  buildings(ground, local.buildings, solids, true);
  buildings(ground, local.buildings, massing, false);
  canopy(ground, local, standing.trees, distant, false);
  return {
    key, level, meshes: [...near.meshes(), ...sheet.meshes(), ...water.meshes(), ...solids.meshes(0, LOD.building), ...massing.meshes(LOD.building), ...distant.meshes(LOD.canopy)],
    instances: [...rows(ground, local.crops), ...treeInstances(ground, [...standing.trees, ...standing.closed], rnd)],
  };
}

/* ---------- what to draw from a point of view: the scene and the budget test share these two ---------- */
type Eye = { x: number; y: number; z: number };
const away = ({ x, z, half, top }: Cell, eye: Eye) => Math.hypot(Math.max(0, Math.abs(eye.x - x) - half), Math.max(0, Math.abs(eye.z - z) - half), Math.max(0, eye.y - top));

// The trees of a culling cell leave together, when its canopy comes: both ignore the height of the eye.
export function meshShown({ cell, from, until }: MeshData, eye: Eye): boolean {
  const d = away({ ...cell, top: Infinity }, eye);
  return d >= from && d < until;
}
/** 0: the near shape, 1: the far one, -1: nothing. */
export function detailOf({ shape, cell }: InstanceData, eye: Eye): 0 | 1 | -1 {
  const d = away(cell, eye);
  if (shape === 'row') return d < LOD.nearRow ? 0 : d < LOD.rowEnd ? 1 : -1;
  if (away({ ...cellAt(cell.x, cell.z, CELL), top: Infinity }, eye) >= LOD.canopy) return -1;
  return d < LOD.nearTree ? 0 : 1;
}

/** What goes through the shadow map: nothing from afar, where it does not reach, nor the shrubs that are not near. */
export const meshCasts = ({ layer, from }: MeshData): boolean => layer === 'building' && from === 0;
export const plantCasts = (shape: Shape, detail: 0 | 1): boolean => shape !== 'row' && (shape !== 'shrub' || detail === 0);

/** Every buffer of a tile, to hand over to the main thread without a copy. */
export const buffersOf = ({ meshes, instances }: BuiltTile): ArrayBuffer[] =>
  [...meshes.flatMap(m => [m.position, m.color, m.uv, m.flow]), ...instances.flatMap(i => [i.matrices, i.data])].flatMap(a => (a ? [a.buffer as ArrayBuffer] : []));
