// A tile, from what stands where to triangles. Pure: the Web Worker, the main thread and the tests call the same function.
import type { Box3, Color, Vector3 } from 'three';
import { tileKey, type Grid, type Tile } from '../../../commun/tile.ts';
import { buildings, markBuildings } from './buildings.ts';
import { fields, floorOf, rows, type InstanceData } from './crops.ts';
import { Cover, Ground, Sheet, cellAt, localise, mulberry32, relief, roads, waters, SIDE, type Cell, type MeshData } from './ground.ts';
import { topOf } from './top.ts';
import { canopy, stands, treeInstances, woodFloor } from './trees.ts';

export type { InstanceData, Shape } from './crops.ts';
export type { Layer, MeshData } from './ground.ts';
/** Positions are in the local axes of the tile: x east, z south, y altitude, from its south-west corner. */
export type BuiltTile = { key: string; level: 0 | 1; meshes: MeshData[]; instances: InstanceData[] };

/** Levels of detail, in metres from the eye to the cell (choix de l'agent). */
export const LOD = { nearTree: 40, canopy: 250, nearRow: 18, rowEnd: 310 };
const CELL = 250, FAR_STEP = 20; // metres: side of a culling cell at level 0, step of the relief at level 1 (choix de l'agent)

/** What stands on a tile: the same trees every time, in the picture and in its tops. */
function standing(tile: Tile) {
  const key = tileKey(tile.ground.x / 1000, tile.ground.y / 1000), local = localise(tile), ground = new Ground(tile.ground), busy = new Cover(), solids = new Sheet('building', CELL), sheet = new Sheet('sheet', CELL);
  const rnd = mulberry32([...key].reduce((seed, c) => Math.imul(seed, 31) + c.charCodeAt(0), 7));
  roads(ground, local.roads, busy, sheet, solids); // before the trees, which keep off the roads and the houses
  markBuildings(local.buildings, busy);
  return { key, local, ground, solids, sheet, rnd, ...stands(local, busy, rnd) };
}

/** Altitudes of the ground, the roofs and the crowns, every 4 m: what she flies over. See top.ts. */
export function buildTop(tile: Tile): Grid {
  const { local, ground, trees, closed } = standing(tile);
  return topOf(ground, local.buildings, [...trees, ...closed]);
}

export function buildTile(tile: Tile, level: 0 | 1): BuiltTile {
  const { key, local, ground, solids, sheet, rnd, trees, closed } = standing(tile), cover = new Cover(), floors: (Color | undefined)[] = [undefined], water = new Sheet('water', level ? SIDE : CELL);
  const lay = (rings: number[][][], floor: Color) => { cover.fill(rings, floors.length); floors.push(floor); };
  for (const { kind, rings } of local.woods) lay(rings, woodFloor(kind));

  if (level === 1) {
    const all = new Sheet('ground', SIDE);
    for (const { code, rings } of local.crops) lay(rings, floorOf(code));
    const coarse = ground.coarser(FAR_STEP);
    relief(coarse, local.streams, cover, floors, all);
    waters(coarse, { ...local, streams: [] }, all, water); // on the relief that is drawn, or it would sink in it. The streams are 4 m wide: nobody sees them from there
    canopy(ground, local, trees, all);
    buildings(ground, local.buildings, all, false);
    return { key, level, meshes: [...all.meshes(), ...water.meshes()], instances: [] };
  }
  const near = new Sheet('ground', CELL), distant = new Sheet('ground', CELL);
  relief(ground, local.streams, cover, floors, near);
  fields(ground, local.crops, sheet);
  waters(ground, local, sheet, water);
  buildings(ground, local.buildings, solids, true);
  canopy(ground, local, trees, distant);
  return {
    key, level, meshes: [...near.meshes(), ...sheet.meshes(), ...water.meshes(), ...solids.meshes(), ...distant.meshes(LOD.canopy)],
    instances: [...rows(ground, local.crops), ...treeInstances(ground, [...trees, ...closed], rnd)],
  };
}

/* ---------- what to draw from a point of view: the scene and the budget test share these two ---------- */
type Eye = { x: number; y: number; z: number };
const away = ({ x, z, half, top }: Cell, eye: Eye) => Math.hypot(Math.max(0, Math.abs(eye.x - x) - half), Math.max(0, Math.abs(eye.z - z) - half), Math.max(0, eye.y - top));

// The trees of a culling cell leave together, when its canopy comes: both ignore the height of the eye.
export const meshShown = (mesh: MeshData, eye: Eye): boolean => mesh.from === 0 || away({ ...mesh.cell, top: Infinity }, eye) >= mesh.from;
/** 0: the near shape, 1: the far one, -1: nothing. */
export function detailOf({ shape, cell }: InstanceData, eye: Eye): 0 | 1 | -1 {
  const d = away(cell, eye);
  if (shape === 'row') return d < LOD.nearRow ? 0 : d < LOD.rowEnd ? 1 : -1;
  if (away({ ...cellAt(cell.x, cell.z, CELL), top: Infinity }, eye) >= LOD.canopy) return -1;
  return d < LOD.nearTree ? 0 : 1;
}

/** Where a mesh is, for a tile set down at `at`. */
export const boxOf = ({ box: [low, high] }: MeshData, at: Vector3, out: Box3): Box3 => { out.min.fromArray(low); out.max.fromArray(high); return out.translate(at); };

/** Every buffer of a tile, to hand over to the main thread without a copy. */
export const buffersOf = ({ meshes, instances }: BuiltTile): ArrayBuffer[] =>
  [...meshes.flatMap(m => [m.position, m.color, m.uv, m.flow]), ...instances.flatMap(i => [i.matrices, i.data])].flatMap(a => (a ? [a.buffer as ArrayBuffer] : []));
