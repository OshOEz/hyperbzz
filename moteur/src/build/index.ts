// A tile, from what stands where to triangles. Pure: the Web Worker, the main thread and the tests call the same function.
import { Box3, type Color, type Frustum, type Vector3 } from 'three';
import { tileKey, type Grid, type Tile } from '../../../commun/tile.ts';
import { buildings, markBuildings } from './buildings.ts';
import { cropOf, fields, floorOf, rows, type InstanceData, type Shape } from './crops.ts';
import { Cover, Ground, Sheet, along, cellAt, localise, moorOf, mulberry32, plainRoads, relief, roads, waters, SIDE, type Cell, type Local, type MeshData, type Part, type Sphere, type Triple } from './ground.ts';
import { landed } from './land.ts';
import { STYLES } from './styles.ts';
import { topOf } from './top.ts';
import { canopy, stands, treeInstances, woodFloor, type Stand } from './trees.ts';

export type { InstanceData, Shape } from './crops.ts';
export type { Layer, MeshData } from './ground.ts';
/** Positions are in the local axes of the tile: x east, z south, y altitude, from its south-west corner. */
export type BuiltTile = { key: string; level: 0 | 1; meshes: MeshData[]; instances: InstanceData[]; sown?: Sown };
/** What each square of 2 m of a whole tile grows: the number of its field, from 1, `UNTILLED` for bare ground, or 0 where nothing may stand; and the relief under it. See scene/sown.ts. */
export const UNTILLED = 65_535;
export type Sown = { what: Uint16Array; crops: { code: string; axis: number }[]; grid: Grid };

/** Levels of detail, in metres from the eye to the cell (choix de l'agent). `road` and `building`: where plainer ones take their place. `nearWood`: `nearTree` for a cell of DENSE trees or more. */
export const LOD = { nearTree: 40, nearWood: 24, canopy: 250, nearRow: 18, rowEnd: 310, road: 250, building: 400 };
const FINE = 125, CELL = 250, FAR_CELL = 500, FAR_STEP = 20; // metres: side of a part of a tile of level 1, of a culling cell near, and of one far away or with little in it; step of the relief at level 1 (choix de l'agent)
const PLAIN = { far: { off: 1.5, full: 0.85 }, beyond: { off: 3, full: 0.65 } }; // the buildings of a full tile from LOD.building on, and those of level 1: see `Plain` (choix de l'agent)
const PAVED = 8000; // triangles of roads: a full tile with more has plainer ones from LOD.road on (choix de l'agent)
const CROWDED = 3500; // triangles: a cell of near buildings with more casts its shadows by quarters (choix de l'agent)
const DENSE = 90; // trees of one shape in a cell (choix de l'agent)
const LIGHT = 1800; // triangles: a cell with fewer goes in a larger one, for fewer draw calls (choix de l'agent)

/** What stands on a tile: the same trees every time, in the picture and in its tops. */
function standing(raw: Tile) {
  const tile = landed(raw), key = tileKey(tile.ground.x / 1000, tile.ground.y / 1000), local = localise(tile), ground = new Ground(tile.ground), busy = new Cover(), solids = new Sheet('building', CELL, FAR_CELL), massing = new Sheet('building', CELL, FAR_CELL), sheet = new Sheet('sheet', CELL, FAR_CELL);
  const rnd = mulberry32([...key].reduce((seed, c) => Math.imul(seed, 31) + c.charCodeAt(0), 7));
  roads(ground, local, busy, sheet, solids, massing); // before the trees, which keep off the roads and the houses
  markBuildings(local.buildings, busy);
  const { trees, closed } = stands(local, busy, rnd), real = (list: Stand[]) => list.filter(({ unreal }) => !unreal);
  return { key, local, ground, busy, solids, massing, sheet, rnd, trees: real(trees), closed: real(closed), all: [...trees, ...closed] };
}

/** Altitudes of the ground, the roofs and the crowns, every 4 m: what she flies over. See top.ts. */
export function buildTop(tile: Tile): Grid {
  const { local, ground, trees, closed } = standing(tile);
  return topOf(ground, local, [...trees, ...closed]);
}

/** The fields and the bare ground, less the roads, the houses, the woods and the water. Around a village of ours its own dressing covers the bare ground. */
function sownOn({ crops, woods, basins, streams }: Local, ground: Ground, busy: Cover): Sown {
  const cover = new Cover(), full = [false, ...crops.map(({ code }) => !!cropOf(code).rows)]; // rows are drawn to the edge of their field, beside a road too: their plants go as far
  if (!ground.grid.finer) cover.what.fill(UNTILLED);
  for (const { kind, rings } of woods) if (kind !== 'Verger') cover.fill(rings, 0);
  crops.forEach(({ rings }, k) => cover.fill(rings, k + 1)); // over the woods: the IGN counts the vines among them
  for (const { rings } of basins) cover.fill(rings, 0);
  for (const { line } of streams) for (const [x, z] of along(line, 1.5)) for (const a of [-2, 0, 2]) for (const b of [-2, 0, 2]) cover.mark(x + a, z + b, 0);
  return { what: cover.what.map((field, k) => (busy.what[k] && !full[field] ? 0 : field)), crops: crops.map(({ code, axis }) => ({ code, axis })), grid: ground.grid };
}

export function buildTile(tile: Tile, level: 0 | 1): BuiltTile {
  const { key, local, ground, busy, solids, massing, sheet, rnd, trees, all: planted } = standing(tile), paved = sheet.triangles, cover = new Cover(), floors: (Color | undefined)[] = [undefined], water = new Sheet('water', CELL);
  const lay = (rings: number[][][], floor: Color) => { cover.fill(rings, floors.length); floors.push(floor); };
  for (const { kind, rings } of [...local.cleared.woods, ...local.woods.filter(({ bare }) => !bare)]) lay(rings, woodFloor(kind));
  const moor = local.moor && { line: local.moor.line, paint: moorOf(STYLES[local.moor.style].palette) };

  if (level === 1) {
    const all = new Sheet('ground', FINE, SIDE);
    for (const { code, rings } of [...local.cleared.crops, ...local.crops]) lay(rings, floorOf(code));
    const coarse = ground.coarser(FAR_STEP, cover);
    relief(coarse, local.streams, cover, floors, all, moor, local.cleared.woods.length);
    waters(coarse, { ...local, streams: [] }, all, water); // on the relief that is drawn, or it would sink in it. The streams are 4 m wide: nobody sees them from there
    canopy(ground, local, trees, all, true);
    buildings(ground, local.buildings, all, PLAIN.beyond);
    return { key, level, meshes: [...all.nested(SIDE, 0), ...water.nested(SIDE, 0)], instances: [] };
  }
  const near = new Sheet('ground', CELL), distant = new Sheet('ground', CELL);
  relief(ground, local.streams, cover, floors, near, moor, local.cleared.woods.length);
  const land = new Sheet('sheet', CELL, FAR_CELL); // what lies on the ground beside the roads: the same near and far
  fields(ground, [...local.cleared.crops, ...local.crops], land);
  waters(ground, local, land, water);
  sheet.add(land);
  buildings(ground, local.buildings, solids);
  buildings(ground, local.buildings, massing, PLAIN.far);
  const plain = paved > PAVED, farSheet = plain ? land : new Sheet('sheet', CELL);
  if (plain) plainRoads(ground, local.roads, farSheet);
  canopy(ground, local, trees, distant, false);
  return {
    key, level, meshes: [...near.nested(FAR_CELL, LOD.canopy, Infinity, { alone: true, distant }), ...sheet.recut(FAR_CELL, LIGHT).nested(FAR_CELL, LOD.canopy, plain ? LOD.road : Infinity, { alone: true }), ...farSheet.nested(FAR_CELL, LOD.road), ...water.nested(SIDE, 0), ...solids.recut(FAR_CELL, LIGHT).quartered(CROWDED, LOD.building), ...massing.nested(FAR_CELL, LOD.building)],
    instances: [...rows(ground, local.crops), ...treeInstances(ground, planted, rnd)], sown: sownOn(local, ground, busy),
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
export function detailOf({ shape, cell, matrices }: InstanceData, eye: Eye): 0 | 1 | -1 {
  const d = away(cell, eye);
  if (shape === 'row') return d < LOD.nearRow ? 0 : d < LOD.rowEnd ? 1 : -1;
  if (away({ ...cellAt(cell.x, cell.z, CELL), top: Infinity }, eye) >= LOD.canopy) return -1;
  return d < (matrices.length < DENSE * 16 ? LOD.nearTree : LOD.nearWood) ? 0 : 1;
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

/** The vertices from the first of the parts in view to the last one; null when there is none. In one draw call: what lies between two of them comes along. */
export function rangeInView(view: Frustum, parts: Part[], dx: number, dz: number): { first: number; count: number } | null {
  let from = -1, to = 0;
  for (const part of parts) if (inView(view, part, dx, dz)) { if (from < 0) from = part.first; to = part.first + part.count; }
  return from < 0 ? null : { first: from, count: to - from };
}
/** Whether a mesh is drawn in the picture, and in its shadow map. */
export type Look = { seen: boolean; casts: boolean };
/** The view and the shadow map of one picture, or none for what casts under some light, and where the tile is: its eye in local axes, its corner in those of the world. */
export type Sight = { eye: Eye; view: Frustum; shadows?: Shadows; dx: number; dz: number };
/** With the vertices to draw. What casts has no parts: its shadow may be in view when it is not. */
export function meshLook(data: MeshData, { eye, view, shadows, dx, dz }: Sight): Look & { first: number; count: number } {
  const shown = meshShown(data, eye), seen = shown && data.only !== 'shadow' && inView(view, data, dx, dz), range = seen && data.parts ? rangeInView(view, data.parts, dx, dz) : data;
  return { first: range?.first ?? 0, count: range?.count ?? 0, seen: seen && !!range, casts: shown && meshCasts(data) && (!shadows || shadowInView(view, shadows, data, dx, dz)) };
}
/** Of its near shape, then of its far one. A shade only casts, by its one shape. */
export function plantLook(data: InstanceData, { eye, view, shadows, dx, dz }: Sight): Look[] {
  const shade = data.shape === 'shade', detail = shade ? Math.min(0, detailOf(data, eye)) as 0 | -1 : detailOf(data, eye), seen = detail !== -1 && !shade && inView(view, data, dx, dz);
  const casts = detail !== -1 && plantCasts(data.shape, detail) && (!shadows || shadowInView(view, shadows, data, dx, dz));
  return (shade ? [0] : [0, 1]).map(shape => ({ seen: seen && detail === shape, casts: casts && detail === shape }));
}

/** Every buffer of a tile, to hand over to the main thread without a copy. */
export const buffersOf = ({ meshes, instances, sown }: BuiltTile): ArrayBuffer[] =>
  [...new Set([...meshes.flatMap(m => [m.position, m.color, m.uv, m.flow]), ...instances.flatMap(i => [i.matrices, i.data]), sown?.what].flatMap(a => (a ? [a.buffer as ArrayBuffer] : [])))];
