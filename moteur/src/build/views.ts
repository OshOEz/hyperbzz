// What the views of a line draw, counted without a browser: for the tests, and for outils/budget.mjs.
import { existsSync, readFileSync } from 'node:fs';
import { Frustum, type BufferGeometry, Matrix4, PerspectiveCamera, Vector3 } from 'three';
import { tileOf as tileUnder, type Decor } from '../../../commun/decor.ts';
import type { Sites } from '../../../commun/kinds.ts';
import { gridConvergence, pointAt, type Line, type Village } from '../../../commun/line.ts';
import { MINUTE, sunAt } from '../../../commun/sun.ts';
import { decodeFar, decodeTile, type Grid, type Tile, type TileIndex } from '../../../commun/tile.ts';
import { BUDGET } from '../budget.ts';
import { ALONG, FREELY, createOrbit, follow, frame, origin, poseAt, rebase, type Aim, type Pose, type Stand } from '../camera.ts';
import { farBlocks, farDressed, farParts, strideOf } from '../scene/far.ts';
import { DROPS } from '../scene/materials.ts';
import { RUCHER_COST, seesRucher } from '../scene/rucher.ts';
import { haltOf, type Halt } from '../scene/station.ts';
import { piecesOf } from '../scene/village.ts';
import { CLOUDS_SEEN, keyLight, noShadows, shadowBox } from '../scene/sky.ts';
import { leanLimits, lighten, wantedTiles, weightOf, type Wanted } from '../stream.ts';
import { rowShapes } from './crops.ts';
import { DECORS, NEAR, REACH, around, awayFrom, ball, inTown, placed as standing, raiseTops, type Bounds } from './decor.ts';
import { dress } from './dressing.ts';
import { PARTS, kitFile, type Part } from './kits.ts';
import type { Ground, Sphere, Triple } from './ground.ts';
import { buildTile, inView, meshLook, plantLook, rangeInView, shadowInView, type BuiltTile, type Shape } from './index.ts';
import { groundOf } from './land.ts';
import { STYLES, sharing } from './styles.ts';
import { cloudShape, treeShapes } from './trees.ts';

// Phones upright, then on their side, as tall as the bars of the browser leave them, and a desktop.
export const VIEWS = { phone: [[390, 844], [390, 651], [844, 390], [844, 340]], desktop: [[1280, 800]] };
const BEE = 8100, SKY = 20 + cloudShape().getAttribute('position').count / 3 * CLOUDS_SEEN + 2 * DROPS; // drawn in every view: her body and wings; dome, clouds, and sleet, which is heavier than the pollen it takes the place of
/** What the scene may add to a landscape, its shadows included: `outfit`, the heaviest item on each of her anchors; then the tube over the landscape, the terrace she leaves behind and the object by the road. A test holds the sums. */
export const OUTFIT = { calls: 18, triangles: 21_094 }, EXTRAS = { calls: OUTFIT.calls + 9, triangles: OUTFIT.triangles + 8_710 };
/** The terrace of the inn, that the free flight around a halt keeps in the picture, without shadow or cup. */
export const TERRACE = { calls: 2, triangles: 696 };
/** The station, that stands as long as the terrace: until she is `LEFT_BEHIND` metres past it. Only the villages are counted, not a halt from before them. */
export const STATION = { calls: 7, triangles: 1_134 }, LEFT_BEHIND = 69; // scene/station.ts and scene/scene.ts
const NEIGHBOUR = { calls: 2, triangles: 616 }; // scene/neighbours.ts, with her shadow
/** What the village of a halt adds, with its boards and its neighbour, shadows included; nothing without a site. The buildings of its region are counted, with the wall of planks that they take the place of. `boxes`: to count another number than its own. `flies`: in free flight they cast no shadow. scene/village.test.ts holds it to the real meshes. */
export function costOf(halt: Halt, boxes?: number, flies = false): { calls: number; triangles: number } {
  if (!halt.site) return { calls: 0, triangles: 0 };
  const { still, loose, carrier, pot, ropes, boards, stood } = piecesOf(halt, !!halt.region), count = boxes ?? [still, loose, carrier, pot, ropes].flat().length;
  const kit = stood.length ? kitOf(halt.region!) : null, times = flies ? 1 : 2, houses = kit ? stood.reduce((sum, { part }) => sum + kit[part].triangles, 0) : 0;
  return { calls: 2 + NEIGHBOUR.calls + (boards.length ? 1 : 0) + (kit ? times : 0), triangles: count * 12 * 2 + NEIGHBOUR.triangles + boards.length * 2 + houses * times };
}
/** The same with its station, for who is over `BESIDE` metres away: no shadow of either, and no neighbour. */
export function costAfar(halt: Halt): { calls: number; triangles: number } {
  const { calls, triangles } = costOf(halt, undefined, true), boxes = (triangles - costOf(halt, 0, true).triangles) / 2;
  return { calls: STATION.calls - 1 + (halt.site ? calls - NEIGHBOUR.calls - 1 : 0), triangles: STATION.triangles + (halt.site ? triangles - NEIGHBOUR.triangles - boxes : 0) };
}
/** The same, with the little hive where it is drawn. */
export const withRucher = (pose: { x: number; y: number }, { calls, triangles }: { calls: number; triangles: number }) => (seesRucher(pose) ? { calls: calls + RUCHER_COST.calls, triangles: triangles + RUCHER_COST.triangles } : { calls, triangles });
/** The heaviest outfit there is, with its shadows: in an act, where her hands and her feet are free, and at the inn, where her right hand is not. bee/fit.test.ts holds them to the real models. */
export const DRESSED = { act: { triangles: 14_488, calls: 13 }, rest: { triangles: 16_600, calls: 15 } };
/** The view turned around her, wherever a drag may take it: every ten degrees, as low as it goes, at the usual height, half way up and as high as it goes. */
export const TURNED: Aim[] = [-9e3, 0, 126, 9e3].flatMap(high => Array.from({ length: 36 }, (_, turn) => { const orbit = createOrbit(new PerspectiveCamera(), true); orbit.drag(turn * 2 * Math.PI / 36 / 0.0065, high); return orbit.aim!; }));
/** What a zoom multiplies the usual distance by: the usual view, then as near and as far as it goes. */
export const ZOOMS = [1, 0, 99];
/** Places the view as the scene does: turned, and zoomed within its bounds. */
export const placed = (pose: Pose, aim?: Aim, by = 1, stand: Stand = ALONG, over?: (place: Vector3) => number) => (camera: PerspectiveCamera): void => {
  const orbit = createOrbit(camera, true);
  orbit.zoom(by);
  const { back } = orbit;
  delete camera.userData.back; // at once
  follow(camera, pose, 0, stand, over, aim, back);
};
const FREE_LIFT = 0.09; // that of scene/scene.ts
/** Places the view of the free flight, above the `top` of what stands there. */
export const flown = (pose: Pose, [width, height]: number[], top: { height(x: number, y: number): number }, by = 1) => (camera: PerspectiveCamera): void => {
  placed(pose, undefined, by, FREELY, ({ x, y, z }) => top.height(x + origin.x, origin.y - z) + 1 - y || 0)(camera);
  camera.setViewOffset(width, height, 0, FREE_LIFT * height, width, height);
};
export const overBudget = ({ triangles, calls }: { triangles: number; calls: number }): boolean => triangles > BUDGET.triangles || calls > BUDGET.drawCalls;
type Sun = { elevation: number; azimuth: number };
type Count = { triangles: number; calls: number; sun: Sun };
type Options = { held?: Wanted[]; aim?: (camera: PerspectiveCamera) => void; suns?: Sun[]; extras?: { calls: number; triangles: number }; past?: { calls: number; triangles: number } };
/** Every half hour of the longest day, of the shortest and of an equinox. The night counts too: the moon casts shadows. */
const HALF_HOURS = ['2026-06-21', '2026-12-21', '2026-03-21'].flatMap(day => Array.from({ length: 48 }, (_, i) => Date.parse(`${day}T00:00:00Z`) + i * 30 * MINUTE));
const sunsOver = ({ x, y }: Pose): Sun[] => HALF_HOURS.map(t => sunAt(3 + gridConvergence(x, y) / Math.sin(46.5 * Math.PI / 180), 46.5 + (y - 6_600_000) / 111_000, t)); // Lambert-93 back to degrees, within a tenth: the sun does not see the difference
const KEPT = 60; // tiles: a place needs fewer, and the whole line does not fit in memory

const measured = (file: string): (Bounds & { triangles: number })[] => {
  const bytes = readFileSync(new URL(`../../public/modeles/${file}`, import.meta.url)), { meshes, accessors } = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12))), corner = ([x, y, z]: number[]) => ({ x, y, z });
  return meshes.map(({ primitives: [{ attributes, indices }] }: { primitives: { attributes: { POSITION: number }; indices: number }[] }) => ({ min: corner(accessors[attributes.POSITION].min), max: corner(accessors[attributes.POSITION].max), triangles: accessors[indices].count / 3 }));
};
/** The bounds and the triangles of a model of a village, as its file says. */
export const modelOf = (file: string): Bounds & { triangles: number } => measured(file)[0];
const kitsRead = new Map<string, Record<Part, ReturnType<typeof modelOf>>>();
/** The same for each part of the buildings of a region: see explorations/e6-atelier/halte.mjs. */
export function kitOf(region: string): Record<Part, ReturnType<typeof modelOf>> {
  const known = kitsRead.get(region) ?? Object.fromEntries(measured(kitFile(region)).map((part, i) => [PARTS[i], part])) as Record<Part, ReturnType<typeof modelOf>>;
  kitsRead.set(region, known); return known;
}
/** The meshes of a village as scene/decor.ts draws them: what surrounds each one, as three.js culls it, its triangles and whether it casts. */
export function hamletOf(decor: Decor, ground: Ground) {
  const { pieces: cards } = STYLES[decor.style], pieces = standing(decor, ground, name => modelOf(cards[name].file)), meshes: { data: { sphere: Sphere; box: Triple }; count: number; casts: boolean; name?: keyof typeof NEAR }[] = [];
  for (const names of sharing(pieces, STYLES[decor.style])) {
    const mine = pieces.filter(piece => names.includes(piece.name)), { file, spins } = cards[names[0]], data = around(mine);
    for (const model of spins ? [file, spins.file] : [file]) meshes.push({ data, count: modelOf(model).triangles * mine.length, casts: true });
  }
  const { meshes: dressed, crowns } = dress(decor, ground, pieces);
  for (const [name, data] of Object.entries(dressed)) meshes.push({ data: ball(data.sphere), count: data.count / 3, casts: name === 'solid', name: name as keyof typeof NEAR });
  return { decor, ground, all: [...pieces, ...crowns], meshes };
}

export function openViews(id: string) {
  const read = (path: string) => JSON.parse(readFileSync(new URL(`../../../referentiel/${path}`, import.meta.url), 'utf8'));
  const line: Line = read(`lignes/${id}/ligne.json`), index: TileIndex = read(`lignes/${id}/carreaux.json`);
  /** What `make` gives for a key, made once: the oldest ones are dropped. */
  const keep = <T>(make: (key: string) => T) => { const kept = new Map<string, T>(); return (key: string): T => { const value = kept.get(key) ?? make(key); kept.delete(key); kept.set(key, value); if (kept.size > KEPT) kept.delete(kept.keys().next().value!); return value; }; };
  const tileOf = keep<Tile>(key => decodeTile(read(`carreaux/${key}.json`))), built = keep<BuiltTile>(name => { const [key, level] = name.split('/'); return buildTile(tileOf(key), Number(level) as 0 | 1); });
  const builtOf = (key: string, level: 0 | 1) => built(`${key}/${level}`);
  const available = new Set(Object.keys(index.tiles)), far = farBlocks(Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`))));
  const parts = far.map(farParts); // once: it reads every point
  const shapes: Record<Shape, BufferGeometry[]> = { ...treeShapes(), row: rowShapes() };
  const hamlets = DECORS.filter(decor => available.has(tileUnder(decor))).map(decor => hamletOf(decor, groundOf(tileOf(tileUnder(decor)))));
  let sunny: { pose: Pose; suns: Sun[] } | undefined, relief: { worn: string; dressed: ReturnType<typeof farDressed>[] } | undefined; // of the last place: many views are counted from each
  const known = <T>(name: string, none: T): T => (existsSync(new URL(`../../../referentiel/lignes/${id}/${name}`, import.meta.url)) ? read(`lignes/${id}/${name}`) : none), sites = known<Sites>('sites.json', {});
  const total = (...all: { calls: number; triangles: number }[]) => ({ calls: all.reduce((n, { calls }) => n + calls, 0), triangles: all.reduce((n, { triangles }) => n + triangles, 0) });
  const halts = known<Village[]>('villages.json', []).map(village => ({ ...pointAt(line, village.s), adds: total(EXTRAS, STATION, costOf(haltOf(village, sites))) }));
  const beside = ({ x, y }: Pose) => { const halt = halts.find(halt => Math.hypot(halt.x - x, halt.y - y) <= LEFT_BEHIND); return withRucher({ x, y }, halt?.adds ?? EXTRAS); };
  const sunsAt = (pose: Pose) => (sunny?.pose === pose ? sunny : sunny = { pose, suns: sunsOver(pose) }).suns;

  /**
   * What one picture draws from `pose`: triangles and draw calls, with the same choices as the scene, under the heaviest of the `suns`, and with all that she may wear and
   * have around her. `held`: the tiles on show, when not those wanted. Triangles and calls may come from two suns: `sun` is that of the most calls.
   * `past`: when no light can take the picture past that, the shadows are left out: the count is then lower, and never past it.
   */
  function drawnFrom(pose: Pose, [width, height]: number[], { held, aim = camera => follow(camera, pose, 0), suns = sunsAt(pose), extras = beside(pose), past }: Options = {}): Count {
    const camera = new PerspectiveCamera(60, 1, 1, 90_000), view = new Frustum(), bee = new Vector3(), L = new Vector3();
    rebase(pose.x, pose.y); frame(camera, width, height); aim(camera); camera.updateMatrixWorld();
    view.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    bee.set(pose.x - origin.x, pose.z, origin.y - pose.y);
    const casters: { data: { sphere: Sphere; box: Triple }; dx: number; dz: number; count: number }[] = [];
    const sum = { triangles: 2 * BEE + SKY + extras.triangles, calls: 10 + extras.calls };
    const add = (to: { triangles: number; calls: number }, count: number) => { to.triangles += count; to.calls++; };
    const tilesThere = held ?? wantedTiles(pose.x, pose.y, available), covered = new Set(tilesThere.map(w => w.key)), worn = `${far.flat().map(grid => strideOf(grid, pose))}|${[...covered].sort()}`;
    if (relief?.worn !== worn) relief = { worn, dressed: parts.map(block => farDressed(block, pose, covered)) };
    for (const { key, level } of tilesThere) {
      const tile = builtOf(key, level), [kx, ky] = key.split('_').map(Number), dx = kx * 1000 - origin.x, dz = origin.y - ky * 1000, eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
      for (const m of tile.meshes) {
        const { seen, casts, count: vertices } = meshLook(m, { eye, view, dx, dz }), count = vertices / 3;
        if (seen) add(sum, count);
        if (casts) casters.push({ data: m, dx, dz, count });
      }
      for (const i of tile.instances) plantLook(i, { eye, view, dx, dz }).forEach(({ seen, casts }, shape) => {
        const count = shapes[i.shape][shape].getAttribute('position').count / 3 * (i.matrices.length / 16);
        if (seen) add(sum, count);
        if (casts) casters.push({ data: i, dx, dz, count });
      });
    }
    far.forEach((block, n) => {
      const x = Math.min(...block.map(g => g.x)) - origin.x, z = origin.y - Math.min(...block.map(g => g.y));
      for (const mesh of relief!.dressed[n]) { const range = rangeInView(view, mesh.parts, x, z); if (range) add(sum, range.count / 3); }
    });
    for (const { decor, ground: { grid }, meshes } of hamlets) for (const { data, count, casts, name } of meshes) {
      const away = awayFrom(decor, pose);
      if (away >= (name ? NEAR[name] : REACH.draw)) continue;
      const dx = grid.x - origin.x, dz = origin.y - grid.y;
      if (inView(view, data, dx, dz)) add(sum, count);
      if (casts && (!name || away < NEAR.shade)) casters.push({ data, dx, dz, count });
    }
    if (past && sum.calls + casters.length <= past.calls && casters.reduce((all, { count }) => all + count, sum.triangles) <= past.triangles) return { ...sum, sun: suns[0] };
    const convergence = gridConvergence(pose.x, pose.y), lights = suns.map(sun => {
      const shadows = noShadows(), light = { sun, triangles: 0, calls: 0 };
      shadowBox(camera, bee, keyLight(sun.elevation, sun.azimuth - convergence, L), shadows);
      for (const { data, dx, dz, count } of casters) if (shadowInView(view, shadows, data, dx, dz)) add(light, count);
      return light;
    });
    const longest = lights.reduce((top, light) => (light.calls > top.calls ? light : top));
    return { triangles: sum.triangles + Math.max(...lights.map(light => light.triangles)), calls: sum.calls + longest.calls, sun: longest.sun };
  }
  /** The most triangles and the most calls of several views from one place. */
  const heaviest = (pose: Pose, screen: number[], aims: ((camera: PerspectiveCamera) => void)[], options: Options = {}) => aims.reduce((past, aim) => {
    const { triangles, calls } = drawnFrom(pose, screen, { ...options, aim, past });
    return { triangles: Math.max(past.triangles, triangles), calls: Math.max(past.calls, calls) };
  }, { triangles: 0, calls: 0 });
  /** The tiles on show along the line, as the scene asks for them; `there`: those of another line too. */
  const wantedAt = ({ x, y }: { x: number; y: number }, upright: boolean, there = available): Wanted[] => (inTown(hamlets.map(({ decor }) => decor), { x, y }) ? lighten(wantedTiles(x, y, there, leanLimits(false, upright)), (key, level) => weightOf(builtOf(key, level))) : wantedTiles(x, y, there));
  /** The same wherever a zoom puts the view, turned each of these ways. */
  const drawnZoomed = (pose: Pose, screen: number[], { held = wantedAt(pose, screen[0] < screen[1]), aims = [undefined], zooms = ZOOMS }: { held?: Wanted[]; aims?: (Aim | undefined)[]; zooms?: number[] } = {}) =>
    heaviest(pose, screen, zooms.flatMap(by => aims.map(aim => placed(pose, aim, by))), { held });
  const drawn = (s: number, screen: number[], held?: Wanted[]) => drawnZoomed(poseAt(line, s), screen, { held });
  /** The tiles on show while those wanted at `s`, and not `step` metres before, take their place: a full tile stays until its level 1 is there, and the next one waits for that. Null when none changes. */
  function swapping(s: number, step: number): Wanted[] | null {
    const at = (s: number) => wantedAt(poseAt(line, s), true), before = new Set(at(s - step).filter(w => w.level === 0).map(w => w.key)), now = at(s), left = now.some(w => w.level === 1 && before.has(w.key));
    return left ? now.map(({ key }): Wanted => ({ key, level: before.has(key) ? 0 : 1 })) : null;
  }
  /** Raises the tops of a plateau over its villages, as the scene does. */
  const raiseVillages = (top: Grid): Grid => { for (const { ground, all } of hamlets) raiseTops(top, ground, all); return top; };
  return { line, available, far, hamlets, raiseVillages, tileOf, builtOf, drawn, drawnFrom, heaviest, drawnZoomed, swapping, wantedAt };
}
