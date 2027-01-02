// A village of ours, from its decor.json to what stands where. Pure: the scene, the tests and the budget share it. Local axes: those of the tile that holds it.
import { Box3, Sphere as Ball, Vector3 } from 'three';
import chartresParis from '../../../referentiel/lignes/chartres-paris/decor.json' with { type: 'json' };
import grenobleSisteron from '../../../referentiel/lignes/grenoble-sisteron/decor.json' with { type: 'json' };
import lilleAmiens from '../../../referentiel/lignes/lille-amiens/decor.json' with { type: 'json' };
import limogesClermont from '../../../referentiel/lignes/limoges-clermont/decor.json' with { type: 'json' };
import lyonValensole from '../../../referentiel/lignes/lyon-valensole/decor.json' with { type: 'json' };
import mulhouseBesancon from '../../../referentiel/lignes/mulhouse-besancon/decor.json' with { type: 'json' };
import strasbourgMulhouse from '../../../referentiel/lignes/strasbourg-mulhouse/decor.json' with { type: 'json' };
import niceValensole from '../../../referentiel/lignes/nice-valensole/decor.json' with { type: 'json' };
import perpignanNarbonne from '../../../referentiel/lignes/perpignan-narbonne/decor.json' with { type: 'json' };
import haltes from '../../../referentiel/haltes.json' with { type: 'json' };
import alpes from '../../../referentiel/villages/alpes.json' with { type: 'json' };
import beffroi from '../../../referentiel/villages/beffroi.json' with { type: 'json' };
import bocage from '../../../referentiel/villages/bocage.json' with { type: 'json' };
import calanque from '../../../referentiel/villages/calanque.json' with { type: 'json' };
import comtat from '../../../referentiel/villages/comtat.json' with { type: 'json' };
import confluence from '../../../referentiel/villages/confluence.json' with { type: 'json' };
import coteaux from '../../../referentiel/villages/coteaux.json' with { type: 'json' };
import craie from '../../../referentiel/villages/craie.json' with { type: 'json' };
import doubs from '../../../referentiel/villages/doubs.json' with { type: 'json' };
import durance from '../../../referentiel/villages/durance.json' with { type: 'json' };
import estuaire from '../../../referentiel/villages/estuaire.json' with { type: 'json' };
import granit from '../../../referentiel/villages/granit.json' with { type: 'json' };
import montelimar from '../../../referentiel/villages/montelimar.json' with { type: 'json' };
import occitanie from '../../../referentiel/villages/occitanie.json' with { type: 'json' };
import tuffeau from '../../../referentiel/villages/tuffeau.json' with { type: 'json' };
import valensole from '../../../referentiel/villages/valensole.json' with { type: 'json' };
import volcan from '../../../referentiel/villages/volcan.json' with { type: 'json' };
import vosges from '../../../referentiel/villages/vosges.json' with { type: 'json' };
import zinc from '../../../referentiel/villages/zinc.json' with { type: 'json' };
import { spotAt, type Decor, type High, type Item, type Plan, type Spot, type Stay } from '../../../commun/decor.ts';
import type { Grid } from '../../../commun/tile.ts';
import { area, clip, hash, lerp, signedArea, type Ground, type MeshData, type P, type Triple } from './ground.ts';

/** The whole village of each style that has one, see `Plan`. */
export const PLANS = { alpes, beffroi, bocage, calanque, comtat, confluence, coteaux, craie, doubs, durance, estuaire, granit, montelimar, occitanie, tuffeau, valensole, volcan, vosges, zinc } as unknown as Record<string, Plan>;
const LAID = /^(yard|court|setts|slabs|flagstones|shade|tilled|heath|dug|terrace|parterre|vines|vineslope|brush)$/; // what fills its outline; any other line is a way
/** What of a plan stands within its smaller core. */
function lessen({ small, core, pieces, dressing, ...plan }: Plan): Plan {
  if (!small) return { core, pieces, dressing, ...plan };
  const [left, right, back, front] = small, within = ([a, b]: Spot | High | readonly number[]) => a >= left && a <= right && b >= back && b <= front, kept = pieces.flatMap(({ at }, i) => (within(at) ? [i] : []));
  return {
    ...plan, core: small, pieces: kept.map(i => pieces[i]), dressing: dressing.flatMap((item): Item[] => {
      const { kind, on, at, line, spots } = item;
      if (on !== undefined) return kept.includes(on) ? [{ ...item, on: kept.indexOf(on) }] : [];
      if (CUT.test(kind)) return [item]; // cut with the land
      if (at) return within(at) ? [item] : [];
      if (spots) { const left = spots.filter(within); return left.length ? [{ ...item, spots: left }] : []; }
      if (!line) return [item];
      if (LAID.test(kind)) { const part = [(p: P) => p[0] - left, (p: P) => right - p[0], (p: P) => p[1] - back, (p: P) => front - p[1]].reduce<P[]>(clip, line) as Spot[]; return part.length > 2 && area(part) > 1 ? [{ ...item, line: part }] : []; }
      const from = line.findIndex(within), end = line.findIndex((spot, i) => i > from && !within(spot)), run = from < 0 ? [] : line.slice(from, end < 0 ? undefined : end); return run.length > 1 ? [{ ...item, line: run }] : [];
    }),
  };
}
/** Metres from her to a village, see `awayFrom`: its models are asked for, then drawn, and freed once she is further than `free`. */
export const REACH = { load: 2000, draw: 900, free: 3000 };
const CUT = /^(grove|undergrowth)$/, FADES = 9; // what goes on beyond the core, and may be cut anywhere; metres that a lawn fades over (build/dressing.ts); a tree leans past its outline by about its height
const LAWN = { soft: [8, 20], step: 4, round: 4, in: 5 }; // plan units: over how many the great lawn of a village fades, at least where its land is narrow and at most, between two points of its edge, how many of these are averaged to round its corners, and how far in it then goes (choix de l'agent)
/** The great lawn of a plan, drawn with a few corners: round, or what fades around it would fold over itself. Its material makes its edge wander. */
function rounded(line: Spot[]): Spot[] {
  const points = line.flatMap((a, i) => { const b = line[(i + 1) % line.length], n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / LAWN.step)); return Array.from({ length: n }, (_, k): P => [lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); });
  const at = (list: P[], i: number) => list[(i + list.length) % list.length], near = Array.from({ length: 2 * LAWN.round + 1 }, (_, k) => k - LAWN.round), round = points.map((_, i): P => [0, 1].map(c => near.reduce((sum, k) => sum + at(points, i + k)[c], 0) / near.length)), within = LAWN.in * Math.sign(signedArea(line));
  return round.map((p, i) => { const a = at(round, i - 1), b = at(round, i + 1), long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [p[0] - (b[1] - a[1]) / long * within, p[1] + (b[0] - a[0]) / long * within]; });
}
const BAY = 30, WIDE = [7, 17]; // metres from one bay to the next along the edge of a lane, and of their half widths (choix de l'agent)
/** Small clearings astride the edge of a lane cut through a wood, so that it does not run straight: always the same ones, and only trees more that go. */
const baysOf = (ring: Spot[]): Spot[][] => ring.flatMap(([a, b], i) => {
  const [c, d] = ring[(i + 1) % ring.length], far = Math.hypot(c - a, d - b);
  return Array.from({ length: Math.round(far / BAY) }, (_, k): Spot[] => {
    const luck = (n: number) => hash(Math.round(a * 7 + b * 31) + k, n), t = (k + 0.15 + 0.7 * luck(1)) / Math.round(far / BAY), r = lerp(WIDE[0], WIDE[1], luck(2));
    return Array.from({ length: 6 }, (_, j): Spot => { const turn = (j + 0.6 * luck(3)) * Math.PI / 3; return [a + (c - a) * t + r * Math.cos(turn), b + (d - b) * t + r * Math.sin(turn)]; });
  });
});
/** The village of a plan as it stands there: its pieces and its land grown, and what lies beyond its margin cut. */
export function settle({ z, margin, small, slope, felled: cleared, frayed, crowd, ...stay }: Stay, plan = PLANS[stay.style]): Decor {
  const { size, core, land, pieces, dressing } = small ? lessen(plan) : plan;
  if (!margin) return { ...stay, pieces, dressing, land: { ...land, z } };
  const [left, right, back, front] = core.map((v, i) => v + (i % 2 ? 1 : -1) * margin[i] / size), corners = [[left, back], [right, back], [right, front], [left, front]].map(([a, b]): Spot => [a * size, b * size]);
  const cut = (line: (Spot | High)[], off = 0) => [(p: P) => p[0] - left - off, (p: P) => right - off - p[0], (p: P) => p[1] - back - off, (p: P) => front - off - p[1]].reduce<P[]>(clip, line) as Spot[];
  const soft = Math.min(LAWN.soft[1], Math.max(LAWN.soft[0], Math.min(...margin) / size - 2)); // within its land: it goes 6 metres past the core, and its edge comes back in by 5
  const felled = frayed ? cleared?.flatMap(ring => [ring, ...baysOf(ring)]) : cleared, grow = (line: Spot[]) => line.map(([a, b]): Spot => [a * size, b * size]);
  return {
    ...stay, size, ...(stay.halt && { set: true as const }), pieces: pieces.map(({ at, scale = 1, up, ...piece }) => ({ ...piece, at: [at[0] * size, at[1] * size], scale: typeof scale === 'number' ? scale * size : scale.map(v => v * size) as Triple, ...(up !== undefined && { up: up * size }) })),
    dressing: dressing.flatMap(item => { if (!CUT.test(item.kind)) return [item]; const great = item.kind === 'undergrowth' && (item.size ?? FADES) >= 6, line = cut(item.line!, great ? soft - LAWN.in + 1 : 1.1 * (item.size ?? FADES)); return line.length < 3 ? [] : [great ? { ...item, size: soft, line: rounded(line) } : { ...item, line }]; }),
    land: { z, line: corners, crops: [], ...(land.water && { water: land.water.flatMap(({ up, line, shore }) => { const kept = cut(line); return kept.length > 2 ? [{ up: up * size, line: grow(kept), ...(shore && { shore: grow(shore) }) }] : []; }) }), ...(slope && { slope }), ...(felled && { felled, cleared: felled }), ...(land.conifers && { conifers: true as const }), ...(crowd ? { crowd, crowdWithin: REACH.draw } : land.crowd && !stay.halt && { crowd: land.crowd, crowdWithin: land.crowdWithin }), woods: (land.woods ?? []).flatMap(({ line, height, trees }) => { const kept = cut(line); return kept.length > 2 && area(kept) > 1 ? [{ height: height * size, trees: Math.round(trees * area(kept) / area(line)), line: grow(kept) }] : []; }) },
  };
}
const whole = (one: Decor | Stay): Decor => ('pieces' in one ? one : settle(one));

/** Every village there is. Each is seen from any line that comes near: three of them end at Valensole. */
export const DECORS = ([...lyonValensole, ...chartresParis, ...grenobleSisteron, ...lilleAmiens, ...mulhouseBesancon, ...niceValensole, ...perpignanNarbonne, ...strasbourgMulhouse, ...limogesClermont, ...haltes] as (Decor | Stay)[]).map(whole);
/** From how far each sort of its dressing is drawn: what is flat, before the simplified relief comes over it; what is low, once a few pixels high; what only thickens a field that is seen from close by. Further than `shade`, no dressing casts. */
export const NEAR = { earth: 470, solid: REACH.draw, wood: REACH.draw, low: 200, fine: 90, glow: 470, soil: REACH.draw, shade: 100 };
/** Metres around its middle that hold its buildings, then all that dresses it: neither meets a row, a tree or a building of the real land. A village with a land of its own goes as far as that land. */
export const RADIUS = { pieces: 23, dressing: 45 };
/** Metres from a point to a village, for REACH and NEAR: to its middle, or to the circle as wide as its furthest building is past RADIUS.pieces, for one that is long. */
export const awayFrom = ({ x, y, pieces }: Decor, at: { x: number; y: number }): number => Math.max(0, Math.hypot(at.x - x, at.y - y) - Math.max(0, ...pieces.map(({ at: [right, front] }) => Math.hypot(right, front) - RADIUS.pieces)));

/** Whether one that is set down in a real town is drawn from there: the tiles around her are then those of an inn, and lightened, since the town costs as much as the village (choix de l'agent). */
export const inTown = (decors: Decor[], at: { x: number; y: number }): boolean => decors.some(decor => decor.set && awayFrom(decor, at) < REACH.draw);

const beside = (decor: Decor, tile: { x: number; y: number }, { x, z }: { x: number; z: number }, within = 600): boolean => Math.hypot(tile.x + x - decor.x, tile.y - z - decor.y) < within;
/** Whether a cell of a tile lies around the village of an arrival, `x` and `z` in the axes of the tile: what grows there is cut finer, since the village costs triangles, and no tube nor station takes draw calls. Along a line they would go over (choix de l'agent). */
export const nearArrival = (tile: { x: number; y: number }, { x, z }: { x: number; z: number }): boolean => DECORS.some(decor => decor.halt === undefined && beside(decor, tile, { x, z }));
/** How many trees of one shape a cell may hold there, as the villages around ask for: see `crowd` in commun/decor.ts. */
export const crowdAt = (tile: { x: number; y: number }, cell: { x: number; z: number }): number => Math.min(...DECORS.map(decor => (decor.land?.crowd && beside(decor, tile, cell, decor.land.crowdWithin) ? decor.land.crowd : Infinity)));

type Corner = { x: number; y: number; z: number };
/** The bounding box of a model, a Box3 or what its file says. */
export type Bounds = { min: Corner; max: Corner };
/** `yaw`: radians around y. `scale`: that of its model, the mean one of its `sides`, that each have their own. `y`: the lowest ground under it, so that no wall floats, or what its `up` says. `foot`: points all over what it covers, at most a metre apart. */
export type Placed = { name: string; x: number; y: number; z: number; yaw: number; scale: number; sides: Triple; top: number; foot: P[] };

/** A spot, in local axes. */
export const localAt = (decor: Decor, { grid }: Ground, at: Spot): Spot => { const [x, y] = spotAt(decor, at); return [x - grid.x, grid.y - y]; };
/** The altitude that every `up` is counted from: the `z` of its land, as the ground of its tile holds it, or the ground itself where it has none. */
export const zeroOf = (decor: Decor, ground: () => number): number => (decor.land ? Math.fround(decor.land.z) : ground());
/** Radians around y of what is turned by `turn` degrees. */
export const yawAt = ({ heading }: Decor, turn: number) => (180 - heading + turn) * Math.PI / 180;

export function placed(decor: Decor, ground: Ground, boundsOf: (name: string) => Bounds): Placed[] {
  return decor.pieces.map(({ name, at, turn, scale = 1, up }) => {
    const bounds = boundsOf(name), sides: Triple = typeof scale === 'number' ? [scale, scale, scale] : scale, [min, max] = [bounds.min, bounds.max].map(({ x, y, z }) => ({ x: x * sides[0], y: y * sides[1], z: z * sides[2] })), [x, z] = localAt(decor, ground, at), yaw = yawAt(decor, turn), c = Math.cos(yaw), s = Math.sin(yaw), foot: P[] = [], n = Math.ceil(max.x - min.x), m = Math.ceil(max.z - min.z);
    for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const a = min.x + (max.x - min.x) * i / n, b = min.z + (max.z - min.z) * j / m; foot.push([x + a * c + b * s, z + b * c - a * s]); }
    const lowest = () => Math.min(...foot.map(([a, b]) => ground.height(a, b))), y = up === undefined ? lowest() : zeroOf(decor, lowest) + up;
    return { name, x, y, z, yaw, scale: Math.cbrt(sides[0] * sides[1] * sides[2]), sides, top: y + max.y, foot };
  });
}

/** What surrounds the pieces of one model, and what surrounds what dresses them: for what may cast into the view (shadowInView). */
export function around(pieces: Placed[]): Pick<MeshData, 'sphere' | 'box'> {
  const { center: { x, y, z }, radius } = new Box3().setFromPoints(pieces.flatMap(({ foot, y, top }) => foot.flatMap(([x, z]) => [new Vector3(x, y, z), new Vector3(x, top, z)]))).getBoundingSphere(new Ball());
  return ball([x, y, z, radius + 4 * Math.max(...pieces.map(({ scale }) => scale))]); // the sails go 4 m past the tower
}
export const ball = (sphere: MeshData['sphere']): Pick<MeshData, 'sphere' | 'box'> => ({ sphere, box: [sphere[3], sphere[3], sphere[3]] });

/** Raises the tops of a plateau (build/top.ts) over the pieces, and the tall trees that dress them: read between two points, they are nowhere lower than a piece. What spins does not count. */
export function raiseTops(top: Grid, { grid }: { grid: { x: number; y: number } }, pieces: Pick<Placed, 'foot' | 'top'>[]): void {
  for (const { foot, top: y } of pieces) for (const [x, z] of foot) {
    const u = (grid.x + x - top.x) / top.step, v = top.rows - 1 - (grid.y - z - top.y) / top.step;
    for (const i of [Math.floor(u), Math.ceil(u)]) for (const j of [Math.floor(v), Math.ceil(v)]) if (i >= 0 && j >= 0 && i < top.cols && j < top.rows) top.z[j * top.cols + i] = Math.max(top.z[j * top.cols + i], y);
  }
}
