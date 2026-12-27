// A tile, from what stands where to triangles. Pure: the Web Worker, the main thread and the tests call the same function.
import { Box3, type Color, type Frustum, type Vector3 } from 'three';
import { tileKey, type Grid, type Tile } from '../../../commun/tile.ts';
import { buildings, markBuildings } from './buildings.ts';
import { fields, floorOf, rows, type InstanceData, type Shape } from './crops.ts';
import { Cover, Ground, Sheet, cellAt, localise, mulberry32, plainRoads, relief, roads, waters, SIDE, type Cell, type MeshData, type Sphere, type Triple } from './ground.ts';
import { topOf } from './top.ts';
import { canopy, stands, treeInstances, woodFloor } from './trees.ts';

export type { InstanceData, Shape } from './crops.ts';
export type { Layer, MeshData } from './ground.ts';
/** Positions are in the local axes of the tile: x east, z south, y altitude, from its south-west corner. */
export type BuiltTile = { key: string; level: 0 | 1; meshes: MeshData[]; instances: InstanceData[] };

/** Levels of detail, in metres from the eye to the cell (choix de l'agent). `road` and `building`: where plainer ones take their place. */
export const LOD = { nearTree: 40, canopy: 250, nearRow: 18, rowEnd: 310, road: 250, building: 400 };
const CELL = 250, FAR_CELL = 500, FAR_STEP = 20; // metres: side of a culling cell near, and of one far away or with little in it; step of the relief at level 1 (choix de l'agent)
const PLAIN = { far: { off: 1.5, full: 0.85 }, beyond: { off: 3, full: 0.65 } }; // the buildings of a full tile from LOD.building on, and those of level 1: see `Plain` (choix de l'agent)
const WHOLE = 14_000; // triangles: a tile of level 1 with fewer is one mesh, one draw call; a town is cut in four, to leave out what the view does not see, until it is AS_ONE away (choix de l'agent)
const AS_ONE = 1000; // metres
const PAVED = 8000; // triangles of roads: a full tile with more has plainer ones from LOD.road on (choix de l'agent)
const CROWDED = 3500; // triangles: a cell of near buildings with more casts its shadows by quarters (choix de l'agent)
const HEAVY = 90_000; // triangles: a full tile with fewer has room for whole trees near her (choix de l'agent)
const WET = 6000; // triangles: a tile with less water draws it in one mesh (choix de l'agent)
const LIGHT = 1800; // triangles: a cell with fewer goes in a larger one, for fewer draw calls (choix de l'agent)

/** What stands on a tile: the same trees every time, in the picture and in its tops. */
function standing(tile: Tile) {
  const key = tileKey(tile.ground.x / 1000, tile.ground.y / 1000), local = localise(tile), ground = new Ground(tile.ground), busy = new Cover(), solids = new Sheet('building', CELL, FAR_CELL), massing = new Sheet('building', FAR_CELL), sheet = new Sheet('sheet', CELL, FAR_CELL);
  const rnd = mulberry32([...key].reduce((seed, c) => Math.imul(seed, 31) + c.charCodeAt(0), 7));
  roads(ground, local.roads, busy, sheet, solids, massing); // before the trees, which keep off the roads and the houses
  markBuildings(local.buildings, busy);
  return { key, local, ground, solids, massing, sheet, rnd, ...stands(local, busy, rnd) };
}

/** Altitudes of the ground, the roofs and the crowns, every 4 m: what she flies over. See top.ts. */
export function buildTop(tile: Tile): Grid {
  const { local, ground, trees, closed } = standing(tile);
  return topOf(ground, local.buildings, [...trees, ...closed]);
}

export function buildTile(tile: Tile, level: 0 | 1): BuiltTile {
  const { key, local, ground, solids, massing, sheet, rnd, trees, closed } = standing(tile), paved = sheet.triangles, cover = new Cover(), floors: (Color | undefined)[] = [undefined], water = new Sheet('water', FAR_CELL);
  const lay = (rings: number[][][], floor: Color) => { cover.fill(rings, floors.length); floors.push(floor); };
  for (const { kind, rings } of local.woods) lay(rings, woodFloor(kind));

  if (level === 1) {
    const all = new Sheet('ground', SIDE);
    for (const { code, rings } of local.crops) lay(rings, floorOf(code));
    relief(ground.coarser(FAR_STEP, cover), local.streams, cover, floors, all);
    canopy(ground, local, trees, all, true);
    buildings(ground, local.buildings, all, PLAIN.beyond);
    return { key, level, meshes: all.triangles > WHOLE ? all.recut(FAR_CELL).nested(SIDE, AS_ONE) : all.meshes(), instances: [] };
  }
  const near = new Sheet('ground', CELL), distant = new Sheet('ground', CELL);
  relief(ground, local.streams, cover, floors, near);
  const land = new Sheet('sheet', CELL, FAR_CELL); // what lies on the ground beside the roads: the same near and far
  fields(ground, local.crops, land);
  waters(ground, local, land, water);
  sheet.add(land);
  buildings(ground, local.buildings, solids);
  buildings(ground, local.buildings, massing, PLAIN.far);
  const plain = paved > PAVED, farSheet = plain ? land.recut(FAR_CELL) : new Sheet('sheet', FAR_CELL);
  if (plain) plainRoads(ground, local.roads, farSheet);
  canopy(ground, local, trees, distant, false);
  const weight = [near, sheet, water, solids, distant].reduce((sum, { triangles }) => sum + triangles, 0);
  return {
    key, level, meshes: [...near.nested(FAR_CELL, LOD.canopy, Infinity, distant), ...sheet.recut(FAR_CELL, LIGHT).nested(FAR_CELL, LOD.canopy, plain ? LOD.road : Infinity), ...farSheet.meshes(LOD.road), ...(water.triangles < WET ? water.recut(SIDE) : water).meshes(), ...solids.recut(FAR_CELL, LIGHT).quartered(CROWDED, LOD.building), ...massing.meshes(LOD.building)],
    instances: [...rows(ground, local.crops), ...treeInstances(ground, [...trees, ...closed], rnd, weight < HEAVY)],
  };
}

/* ---------- what to draw from a point of view: the scene and the budget test share these ---------- */
type Eye = { x: number; y: number; z: number };
const away = ({ x, z, half, top }: Cell, eye: Eye) => Math.hypot(Math.max(0, Math.abs(eye.x - x) - half), Math.max(0, Math.abs(eye.z - z) - half), Math.max(0, eye.y - top));

// The trees of a culling cell leave together, when its canopy comes: both ignore the height of the eye.
export function meshShown({ cell, joined, from, until }: MeshData, eye: Eye): boolean {
  const d = away({ ...cell, top: Infinity }, eye);
  return d >= from && d < until && !(joined && away({ ...joined.cell, top: Infinity }, eye) >= joined.from);
}
/** 0: the near shape, 1: the far one, -1: nothing. */
export function detailOf({ shape, cell }: InstanceData, eye: Eye): 0 | 1 | -1 {
  const d = away(cell, eye);
  if (shape === 'row') return d < LOD.nearRow ? 0 : d < LOD.rowEnd ? 1 : -1;
  if (away({ ...cellAt(cell.x, cell.z, CELL), top: Infinity }, eye) >= LOD.canopy) return -1;
  return d < LOD.nearTree ? 0 : 1;
}

const around = new Box3();
/** Whether the view may hold a mesh that stands `dx` and `dz` away from the origin. three.js culls by the sphere, wider than a flat cell and far taller: this leaves out more, and nothing that shows. */
export function inView(frustum: Frustum, { sphere: [x, y, z], box: [a, b, c] }: { sphere: Sphere; box: Triple }, dx: number, dz: number): boolean {
  around.min.set(x + dx - a, y - b, z + dz - c); around.max.set(x + dx + a, y + b, z + dz + c);
  return frustum.intersectsBox(around);
}

/** What goes through the shadow map: nothing from afar, where it does not reach, nor the shrubs that are not near. The shades cast for the trees, near and far (choix de l'agent). */
export const meshCasts = ({ layer, from, only }: MeshData): boolean => layer === 'building' && from === 0 && only !== 'picture';
export const plantCasts = (shape: Shape, detail: 0 | 1): boolean => shape === 'shade' || (shape === 'shrub' && detail === 0);

/** What the shadow map takes: a box, the unit vector towards the light, and how far along it the box ends, away from the light. */
export type Shadows = { box: Frustum; light: Vector3; end: number };
/** Whether the shadow map holds a mesh and the view may see its shadow, which runs from it, away from the light, to the end of the box (shadow caster culling). */
export function shadowInView(view: Frustum, { box: shadows, light, end }: Shadows, data: { sphere: Sphere; box: Triple }, dx: number, dz: number): boolean {
  if (!inView(shadows, data, dx, dz)) return false;
  const { sphere: [x, y, z], box: [a, b, c] } = data, reach = (n: Vector3) => Math.abs(n.x) * a + Math.abs(n.y) * b + Math.abs(n.z) * c;
  const long = (x + dx) * light.x + y * light.y + (z + dz) * light.z + reach(light) - end;
  return view.planes.every(({ normal: n, constant }) => n.x * (x + dx) + n.y * y + n.z * (z + dz) + constant + reach(n) + Math.max(0, -n.dot(light)) * long >= 0);
}

/** Whether a mesh is drawn in the picture, and in its shadow map. */
export type Look = { seen: boolean; casts: boolean };
/** The view and the shadow map of one picture, or none for what casts under some light, and where the tile is: its eye in local axes, its corner in those of the world. */
export type Sight = { eye: Eye; view: Frustum; shadows?: Shadows; dx: number; dz: number };
export function meshLook(data: MeshData, { eye, view, shadows, dx, dz }: Sight): Look {
  const shown = meshShown(data, eye);
  return { seen: shown && data.only !== 'shadow' && inView(view, data, dx, dz), casts: shown && meshCasts(data) && (!shadows || shadowInView(view, shadows, data, dx, dz)) };
}
/** Of its near shape, then of its far one. A shade only casts, by its one shape. */
export function plantLook(data: InstanceData, { eye, view, shadows, dx, dz }: Sight): Look[] {
  const shade = data.shape === 'shade', detail = shade ? Math.min(0, detailOf(data, eye)) as 0 | -1 : detailOf(data, eye), seen = detail !== -1 && !shade && inView(view, data, dx, dz);
  const casts = detail !== -1 && plantCasts(data.shape, detail) && (!shadows || shadowInView(view, shadows, data, dx, dz));
  return (shade ? [0] : [0, 1]).map(shape => ({ seen: seen && detail === shape, casts: casts && detail === shape }));
}

/** The shapes that a cell draws, near then far, among those of its kind. */
export const shapesOf = <T>({ shape, whole }: InstanceData, shapes: Record<Shape, T[]>): T[] => { const [near, far, all] = shapes[shape]; return far === undefined ? [near] : [whole && all !== undefined ? all : near, far]; };

/** Every buffer of a tile, to hand over to the main thread without a copy. */
export const buffersOf = ({ meshes, instances }: BuiltTile): ArrayBuffer[] =>
  [...new Set([...meshes.flatMap(m => [m.position, m.color, m.uv, m.flow]), ...instances.flatMap(i => [i.matrices, i.data])].flatMap(a => (a ? [a.buffer as ArrayBuffer] : [])))];
