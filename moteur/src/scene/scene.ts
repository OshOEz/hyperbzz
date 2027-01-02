/// <reference types="vite/client" />
// Draws one moment of a flight: the tiles around the bee, streamed as she goes, the far relief, the sky and her.
import {
  Frustum, Group, Matrix4, Mesh, NeutralToneMapping, PerspectiveCamera, Quaternion, Raycaster, Scene, Vector2, Vector3, type Material, type Object3D, type WebGPURenderer,
} from 'three/webgpu';
import { tileOf } from '../../../commun/decor.ts';
import type { Site } from '../../../commun/kinds.ts';
import { gridConvergence, partsOf, pointAt, type Line } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { sunAt } from '../../../commun/sun.ts';
import { Grid, decodeFar, type TileIndex } from '../../../commun/tile.ts';
import type { Coat } from '../../../commun/towns.ts';
import { CALM, type Weather } from '../../../commun/weather.ts';
import { AXIS, CHAIR, INN, innOf, type Framing, type Place, type Staged } from '../acts/act.ts';
import { loadBee, type Played, type Rest } from '../bee/bee.ts';
import { disposeItem, itemSwatch } from '../bee/gear.ts';
import { rowShapes } from '../build/crops.ts';
import { DECORS, awayFrom, inTown } from '../build/decor.ts';
import { meshLook, plantLook, type BuiltTile, type MeshData } from '../build/index.ts';
import { joinTops } from '../build/top.ts';
import { leafyShapes } from '../build/leafy.ts';
import { treeShapes } from '../build/trees.ts';
import { LEAN } from '../budget.ts';
import { LIFT, ALONG, FREELY, FARTHEST, RESTING_LOW, aimAt, carry, createOrbit, follow, frame, origin, poseAt, rebase, yawOf, type Pose } from '../camera.ts';
import { TileStream, castersAt, leanLimits, lighten, wantedTiles, weightOf, type Wanted } from '../stream.ts';
import { openTile, type Answer, type Dressed, type Order } from '../worker.ts';
import { createDecor, decorSwatch } from './decor.ts';
import { farBlock, farBlocks } from './far.ts';
import { AT, createFind, type Waiting } from './find.ts';
import { LOOKS } from './kinds/index.ts';
import { U, aerialPerspective, createBuilt, createMaterials, setAir, type Materials } from './materials.ts';
import { createNeighbours } from './neighbours.ts';
import { standsOn } from './perch.ts';
import { createPrecipitation } from './precipitation.ts';
import { RUCHER, createRucher, seesRucher, type Guest } from './rucher.ts';
import { seasonOf } from './season.ts';
import { SHADOW, createSky } from './sky.ts';
import { BEFORE, DOOR, clearAt, createStation, placeAt, type Halt, type Signs } from './station.ts';
import { createTerrace } from './terrace.ts';
import { free, raise, shake, show, type Planted, type Shapes, type Shown } from './tile.ts';
import { createTufts, type Bed, type Plot } from './tufts.ts';
import { createTunnel, type Held } from './tunnel.ts';
import { createKits, kitSwatch } from './kits.ts';
import { createVillage } from './village.ts';
import type { Arrived, Step } from '../ui/loading.ts';

/**
 * `s`: metres along the line. `t`: milliseconds since 1970. One moment draws one picture. `air`: the instant that the wind, the
 * clouds and her wings follow, `t` when absent. A day played too fast gives another one, or everything would shake (choix de l'agent).
 * `speed`: km/h over the ground, for the rings of the tube, which stand still when it is absent.
 * `rest`: how she waits when she does not fly. For her coffee and her nights she is at the inn, outside the tube.
 * `station`: the one to show. Without it she still rests at one, unnamed, at `s` or a little before, see `clearAt`.
 * `staged`: an act places her from its station, and frames her; `rest` is then what follows it.
 * `outfit`: what she wears, ids of the catalogue. `coat`: that of her town, the painted one without it. `dressing`: the trunk is open, so she shows her front, above it. `waiting`: what can be touched by the road.
 * `guests`: the arrived bees who are at the little hive, the same list as long as they are the same.
 * `cut`: she was elsewhere a picture ago, so nothing is eased.
 */
export type Moment = { s: number; t: number; weather: Weather; air?: number; speed?: number; rest?: Rest; station?: Halt; staged?: Staged; outfit?: string[]; coat?: Coat; dressing?: boolean; waiting?: Waiting; cut?: boolean; strip?: boolean; guests?: Guest[] };
/** The same, off the line: her pose is given, and there is no tube, nor anything by a road; the station and its village only where it has one. `home`: the place to come back to, under its ring and its column. `zone`: the ledge of the tower there, with its yellow zone. `hovers`: she is nearly still. `perched`: she stands on the ledge of a tower, seen from there, or sleeps on it when that is her `rest`. `bump`: seconds since she met the edge of the map. `under`: she comes in under the roof of an inn, so the view is not lifted over what the heights hold nearby, or it would look down through the eaves. `alone`: the land without her, for a capture, from the very place of her pose and the way it looks. `fov`: then, of a longer lens, in degrees of height. */
export type FreeMoment = Pick<Moment, 't' | 'weather' | 'air' | 'outfit' | 'coat' | 'cut' | 'rest' | 'station' | 'guests'> & { pose: Pose; hovers: boolean; perched?: Framing; bump?: number; home?: { x: number; y: number; z: number }; zone?: Pose; under?: boolean; alone?: boolean; fov?: number };
/** `tunnel`: the tube, without the landscape, which shows through it while she is at the inn. `vision`: the landscape. `vision-tube`: the landscape through the tube. */
export type View = 'tunnel' | 'vision' | 'vision-tube';
/**
 * What changes with a picture. `tiles`: shown from now on, in the place of level `from` if there is one. `gone`: shown no more. `preparing`: on their way
 * to a later picture. `kinds`: drawn for the first time since the scene opened. `size`: the new size of the picture, when it changes.
 * `update` and `render`: milliseconds spent placing things, then in the render call.
 */
export type News = { tiles: (Wanted & { from?: Wanted['level'] })[]; gone: Wanted[]; preparing: Wanted[]; kinds: Kind[]; size?: string; update: number; render: number };
const noNews = (): News => ({ tiles: [], gone: [], preparing: [], kinds: [], update: 0, render: 0 });
type Kind = 'ground' | 'crops' | 'trees' | 'buildings' | 'water' | 'far' | 'bee' | 'sky';
const KINDS: Record<keyof Materials, Kind> = {
  ground: 'ground', sheet: 'crops', row: 'crops', tuft: 'crops', tree: 'trees', building: 'buildings', water: 'water', far: 'far', sky: 'sky', cloud: 'sky', pollen: 'sky',
};
export interface GameScene {
  /** `dt`: seconds since the last picture, for what is eased. 0 for a cut. */
  show(m: Moment | FreeMoment, view: View, dt: number): void;
  /** What it draws. Another bee can fly another one: `prepare`. */
  readonly line: Line;
  /** The squares of that line, by key: where she may fly freely, see free/around.ts. */
  readonly tiles: ReadonlySet<string>;
  /** Reads what another line needs, while the picture goes on with this one. Then the function it gives changes the line at once, and frees all that the other had. Before a cut, or the view would cross the country. */
  prepare(next: Line): Promise<() => void>;
  /** The network is back: asks again for the tiles that were given up. Another line does it by itself. */
  retry(): void;
  /** Loads the heights of all that a plateau holds: `heightAt` knows them once this resolves. To ask for again when it fails. */
  openPlateau(plateau: Plateau): Promise<void>;
  /** Altitude of the highest thing there, the ground, a roof or a crown, bridges apart. NaN before `openPlateau`. (x, y) in Lambert-93 metres. */
  heightAt(x: number, y: number): number;
  /** The view of the last picture, and the unit vector from it through a point of the page, in pixels. World axes: x east, y altitude, z south; `from.x` and `from.z` are Lambert-93 metres, z being minus the northing. */
  aim(px: number, py: number): { from: Vector3; way: Vector3 };
  /** Shakes the tree under a point of the page, in pixels. */
  touch(x: number, y: number): boolean;
  /** Turns the view around her, by a drag in pixels. Does nothing in the free flight, where the finger flies her, nor on the ledge of a tower, nor in an act. */
  turn(dx: number, dy: number): void;
  /** Multiplies the distance to her, within its bounds: over 1, the view goes away. Does nothing in the tunnel view, nor in an act. */
  zoom(by: number): void;
  /** True once the player has turned or zoomed the view, until `recentre` or the free flight. */
  readonly turned: boolean;
  /** Eases the view back to its usual place. `softly`: with a slow start. */
  recentre(softly?: boolean): void;
  /** Where what waits by the road is on the page, in pixels, and how wide. Null when it is not on the screen. */
  readonly waitingAt: { x: number; y: number; size: number } | null;
  /** Of the last picture. */
  readonly news: News;
  /** Tiles and villages still to come, tiles of which nothing is on show, and whether every tile is there: see `TileStream`. */
  readonly pending: number; readonly absent: number; readonly complete: boolean;
  /** True when no Web Worker could start: tiles are then built between two pictures. */
  readonly onMainThread: boolean;
  dispose(): void;
}

/** Address of a published file, next to the page. A private page is a new address at each publication: it does without the version (choix de l'agent). */
const dataUrl = (path: string, version?: string): string => new URL(`referentiel/${path}${version && import.meta.env.MODE !== 'page' ? `?v=${version}` : ''}`, document.baseURI).href;
/** The file did not come, or not whole: the network's fault. Missing or broken, it is the server's, and another error. */
export class Offline extends Error {}
export async function readData<T>(path: string, version?: string): Promise<T> {
  const cut = (cause: unknown): never => { throw new Offline(path, { cause }); };
  const answer = await fetch(dataUrl(path, version)).catch(cut);
  if (!answer.ok) throw new Error(`${path}: ${answer.status}`);
  return JSON.parse(await answer.text().catch(cut));
}

/** The tiles and the far squares of a line, or of all those a journey is made of: a square is the same file for each of them. */
async function indexOf(line: Line): Promise<TileIndex> {
  const all = await Promise.all(partsOf(line).map(({ id }) => readData<TileIndex>(`lignes/${id}/carreaux.json`)));
  return { tiles: Object.assign({}, ...all.map(({ tiles }) => tiles)), far: Object.assign({}, ...all.map(({ far }) => far)) };
}

/* ---------- the Web Worker, or the same work on this thread when there is none ---------- */
function openWorkshop(deliver: (answer: Answer) => void) {
  const waiting = new Map<string, Order>(), named = ({ key, level }: Order) => `${key}/${level}`, done = (answer: Answer) => { waiting.delete(named(answer.order)); deliver(answer); };
  const here = (order: Order) => openTile(order).then(done);
  let worker: Worker | null = null;
  // An answer never comes as an 'error' event (see worker.ts): this one means that the worker itself could not load.
  const giveUp = () => { worker?.terminate(); worker = null; for (const order of waiting.values()) here(order); };
  try {
    worker = new Worker(new URL('../worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }: MessageEvent<Answer>) => done(data);
    worker.onerror = event => { event.preventDefault(); giveUp(); };
  } catch { giveUp(); }
  return {
    order(order: Order) { waiting.set(named(order), order); if (worker) worker.postMessage(order); else here(order); },
    get here() { return !worker; },
    close() { worker?.terminate(); },
  };
}

/* ---------- the warm-up ---------- */
/** One speck of every kind, so that every shader is compiled before the first picture and not when the first river comes. */
function specks(): BuiltTile {
  const cell = () => ({ x: 0, z: 0, half: 1, top: 0 }),
    position = () => Float32Array.of(0, 0, 0, 0, 0, 0.001, 0.001, 0, 0),
    color = () => new Uint8Array(12).fill(255), sphere = (): MeshData['sphere'] => [0, 0, 0, 1], box = (): MeshData['box'] => [1, 1, 1];
  return {
    key: '', level: 0,
    meshes: [
      { layer: 'ground', cell: cell(), sphere: sphere(), box: box(), from: 0, until: Infinity, first: 0, count: 3, position: position(), color: color() },
      { layer: 'sheet', cell: cell(), sphere: sphere(), box: box(), from: 0, until: Infinity, first: 0, count: 3, position: position(), color: color(), uv: new Float32Array(6) },
      { layer: 'building', cell: cell(), sphere: sphere(), box: box(), from: 0, until: Infinity, first: 0, count: 3, position: position(), color: color(), uv: new Float32Array(6) },
      { layer: 'water', cell: cell(), sphere: sphere(), box: box(), from: 0, until: Infinity, first: 0, count: 3, position: position(), color: color(), flow: new Float32Array(12) },
    ],
    instances: (['row', 'broadleaf', 'shade'] as const).map(shape => ({
      shape, cell: cell(), sphere: sphere(), box: box(),
      matrices: Float32Array.of(0.001, 0, 0, 0, 0, 0.001, 0, 0, 0, 0, 0.001, 0, 0, 0, 0, 1),
      data: new Float32Array(4),
    })),
  };
}

/* ---------- the scene ---------- */
const UNDER_PAPER = { share: 0.166, more: 109 }; // of the height of the screen, and pixels: half of what the bulletin of the inn takes more than the band, and a little more where the line climbs over a village. Her face and her cup stand in what is left between the two, even where a phone shows 664 px (choix de l'agent)
const DRESSING = 0.27; // the same, over the open trunk
const UNDER_STRIP = { share: 0.46, less: 195, end: 72 }; // the same lift where the portraits take the top of the screen (`strip`): style.css keeps a third of its height for the picture, whatever the bulletin takes. `end`: pixels down, where there is none (choix de l'agent)
const FREE_LIFT = 0.09; // the same, in the free flight: the thumb is at the bottom of the screen (E9)
const HIVE_LIFT = 0.16; // the same on a wide screen, once she has arrived: the bees of the little hive stand clear of the button of the moment (choix de l'agent)
const MIRROR = { turn: 1.7, tilt: -0.15 }; // radians from the usual stand: the view shows her face and her side (choix de l'agent)
const LEFT_BEHIND = 60; // metres past the axis of a station: the view has gone past it, and it may go
const AROUND = 4.4; // metres: nothing of the terrace is as far from her, so no nearer view may go through its wall or its eaves while she waits there (choix de l'agent)
const WITHIN = 6; // metres: in a village the view goes no further from her, the tower is at 8 (choix de l'agent)
const SWAYS = { grows: 2, stops: 0.4 }; // seconds: a boat begins to roll once she sits, and lies still before she leaves her chair (choix de l'agent)
const NAKED: string[] = [], NOBODY: Guest[] = [];
const SEATED = 0.3; // radians: how far a waiting bee turns from straight back, towards the view, which stays behind her
const around = (angle: number): number => Math.atan2(Math.sin(angle), Math.cos(angle)); // the short way round
const atInn = (moment: Moment | FreeMoment): boolean => !('pose' in moment) && (moment.rest === 'coffee' || moment.rest === 'sleep');
/** `textured`: the look of the landscape, Texture or Poly, for as long as the scene lives. `signs`: the words of the station. `arrived`: told of each thing once it is there. */
export async function createScene(renderer: WebGPURenderer, first: Line, textured: boolean, signs: Signs, arrived: Arrived = () => {}): Promise<GameScene> {
  const told = (step: Step) => <T>(found: T) => { arrived(step); return found; };
  const [opening, bee] = await Promise.all([indexOf(first).then(told('index')), loadBee(root => compile(root)).then(told('bee'))]);
  let line = first, index = opening;
  const materials = createMaterials(textured), shapes: Shapes = { ...(textured ? leafyShapes() : treeShapes()), row: rowShapes() }, scene = new Scene(), camera = new PerspectiveCamera(60, 1, 1, 90_000), sky = createSky(materials, textured);
  let come = 0;
  const squares = new Map<string, Grid>(); // of every line seen so far: two journeys share most of theirs, and the way back asks for nothing
  const farOf = (index: TileIndex, came = (_all: number) => {}) => Promise.all(Object.entries(index.far).map(async ([key, version], _, all) => {
    if (!squares.has(key)) squares.set(key, decodeFar(await readData<Parameters<typeof decodeFar>[0]>(`lointain/${key}.json`, version)));
    came(all.length);
    return squares.get(key)!;
  }));
  const blocksOf = (grids: Grid[]) => farBlocks(grids).map(grids => farBlock(grids, materials.far));
  let far = blocksOf(await farOf(index, all => arrived('far', ++come / all)));
  scene.fogNode = aerialPerspective(textured);
  const tunnel = createTunnel(); // visible from here on, so that the warm-up compiles it
  const terrace = createTerrace(); // the same
  const station = createStation(signs); // the same
  const built = createBuilt(), prepare = async (root: Object3D) => { for (const mesh of [...root.children]) await compile(mesh); await cast(root); }, kits = createKits(built, prepare); // one mesh at a time: each sends its pictures to the graphics card
  const village = createVillage(station.paper, kits); // the same
  const neighbours = createNeighbours(); // the same
  const rucher = createRucher(station.paper, root => compile(root)); // the same
  const find = createFind(root => compile(root)); // the same
  const precipitation = createPrecipitation(); // the same
  const tufts = materials.tuft && createTufts(materials.tuft); // the same
  bee.carry(terrace.cup);
  if (tufts) scene.add(tufts.group);
  scene.add(sky.group, precipitation.group, bee.group, tunnel.group, terrace.group, terrace.steam, find.group, station.group, ...far.map(f => f.group), village.group, neighbours.group, rucher.group);
  Object.assign(renderer, { toneMapping: NeutralToneMapping, toneMappingExposure: 1.02 });
  renderer.shadowMap.enabled = true;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, orbit = createOrbit(camera, calm);
  const here = new Vector3(), eye = new Vector3(), ray = new Raycaster(), finger = new Vector2(), frustum = new Frustum(), projected = new Matrix4(), dressedAt = new Vector3(NaN);
  let wanted: Wanted[] = [], size = '', outside = true, freely = false, hers = false, stood = false, nose = 0, acting = false, heavy = false, facing = Math.PI, lift = 0, floor = 0, low = RESTING_LOW, top: Grid | null = null, standing: Halt | null = null, rolling = 0, turns: [left: number, right: number] | undefined; // `floor`: metres, no nearer to her than that. `low`: radians above her, no lower while she rests. `standing`: the station in the picture. `turns`: radians, how far the view may go around her. `rolling`: how much of its roll a boat has, 0 to 1.

  const kindOf = new Map<Material, Kind>(Object.entries(materials).map(([name, material]) => [material, KINDS[name as keyof Materials]])), drawn = new Set<Kind>();
  let news = noNews();
  /** Notes the first time each kind of thing is really drawn: in the picture or in its shadow map, not only in the scene. */
  const watch = (root: Object3D) => root.traverse(object => {
    const { material } = object as Mesh;
    if (!material) return;
    const kind = kindOf.get(material as Material) ?? 'bee';
    object.onBeforeRender = () => { if (!drawn.has(kind)) { drawn.add(kind); news.kinds.push(kind); } };
  });

  /** Compiles all that `root` holds, for this scene. `compileAsync` leaves out what the view does not see, so nothing is culled while it looks. */
  const compile = (root: Object3D): Promise<void> => {
    const culled: Object3D[] = [];
    root.traverse(object => { if (object.frustumCulled) { object.frustumCulled = false; culled.push(object); } });
    const compiled = renderer.compileAsync(root, camera, scene); // it has gone through `root` before it first waits
    for (const object of culled) object.frustumCulled = true;
    return compiled;
  };
  // `compileAsync` leaves out the shadow map, where each mesh needs objects of its own on the graphics card. So before a tile is shown its
  // casters go through the shadow map a few at a time: on a layer that the picture does not see, and with nothing to draw.
  const backstage = new Group();
  const casting: { meshes: Mesh[]; done: () => void }[] = []; // one after the other: a tile, a village
  let drawnAt = 0, interval = 0; // milliseconds
  scene.add(backstage);
  const cast = (root: Object3D) => new Promise<void>(done => {
    const meshes = (root.children as Mesh[]).filter(mesh => mesh.castShadow);
    if (meshes.length) casting.push({ meshes, done }); else done(); // level 1 casts no shadow
  });
  const draw = (now: number) => {
    const batch = (casting[0]?.meshes.splice(0, castersAt(now - drawnAt, interval)) ?? []).map(mesh => ({ mesh, group: mesh.parent!, count: mesh.count }));
    for (const { mesh } of batch) { Object.assign(mesh, { count: 0, frustumCulled: false }).layers.set(SHADOW.layer); backstage.add(mesh); }
    interval = now - drawnAt; drawnAt = now;
    renderer.render(scene, camera);
    for (const { mesh, group, count } of batch) { Object.assign(mesh, { count, frustumCulled: true }).layers.set(0); group.add(mesh); }
    if (casting[0] && !casting[0].meshes.length) casting.shift()!.done();
  };
  let available = new Set(Object.keys(index.tiles));
  const urlOf = (key: string) => dataUrl(`carreaux/${key}.json`, index.tiles[key]);
  const weights = new Map<string, number>(); // of the tiles that have come, by key and level, see `weightOf`
  const stream: TileStream<BuiltTile, Shown> = new TileStream({
    order: w => workshop.order({ ...w, url: urlOf(w.key) }),
    raise(built) { weights.set(`${built.key} ${built.level}`, weightOf(built)); return raise(built, materials, shapes); }, // before it shows: a tile too many never does
    compile: tile => compile(tile.group).then(() => cast(tile.group)),
    show(tile, old) { place(tile); scene.add(tile.group); watch(tile.group); news.tiles.push({ ...tile.wanted, ...(old && { from: old.wanted.level }) }); },
    free,
  }), { held } = stream;

  const settle = (group: Group, x: number, y: number) => group.position.set(x - origin.x, 0, origin.y - y);
  const place = ({ wanted: { key }, group }: Shown) => { const [x, y] = key.split('_').map(Number); settle(group, x * 1000, y * 1000); };
  const settleAll = () => { held.forEach(place); for (const f of far) settle(f.group, f.x, f.y); };

  const near = DECORS.filter(decor => available.has(tileOf(decor))), hamlets = near.map(decor => createDecor(decor, {
    settle, built, calm, land: materials.ground,
    dress: async boxes => (await ask({ key: tileOf(decor), level: 'dress', url: urlOf(tileOf(decor)), decor, boxes }) as { dressed: Dressed }).dressed,
    prepare,
  }));
  for (const { group } of hamlets) scene.add(group);

  const heightAt = (x: number, y: number) => top?.height(x, y) ?? NaN;
  /** How far the view is under what stands there, and 1 m above it. */
  const buried = ({ x, y, z }: Vector3) => heightAt(x + origin.x, origin.y - z) + 1 - y || 0;

  /** The station of a moment. It stays when she leaves, until the view has gone past it; a cut (`dt` 0) takes it away. */
  const stationOf = (moment: Moment | FreeMoment, dt: number): Halt | null => {
    if (moment.station) return moment.station;
    if ('pose' in moment) return null;
    if (atInn(moment)) return { s: clearAt(line, moment.s), name: null };
    return standing && dt && Math.abs(moment.s - standing.s - BEFORE) <= LEFT_BEHIND ? standing : null;
  };
  /** Rigid sway: gives what turns an object with a boat, around the axis of the line through the floor of its inn. Null when nothing rolls. */
  const swayOf = (seated: boolean, dt: number): ((object: Object3D) => void) | null => {
    const roll = standing?.site && LOOKS[standing.kind!].roll;
    rolling = !roll || calm ? 0 : dt ? Math.min(1, Math.max(0, rolling + (seated ? dt / SWAYS.grows : -dt / SWAYS.stops))) : Number(seated);
    if (!roll || !rolling) return null;
    const { x, y, z } = placeAt(line, standing!.s, standing!.site!.inn.at), about = new Vector3(x - origin.x, z, origin.y - y), heading = yawOf(placeAt(line, standing!.s, AXIS));
    const by = new Quaternion().setFromAxisAngle(new Vector3(Math.sin(heading), 0, Math.cos(heading)), rolling * roll.angle * Math.sin(2 * Math.PI * U.clock.value / roll.seconds));
    return object => { object.position.sub(about).applyQuaternion(by).add(about); object.quaternion.premultiply(by); };
  };
  /** Puts her, the view, the sun and the air where they are at one moment. `paper`: the bulletin of the inn is over the picture. Gives her pose, that of the tube, and what holds it while a station stands. */
  function set(moment: Moment | FreeMoment, dt: number, looks = false, paper = false): { pose: Pose; tube: Pose; held?: Held } {
    const { t, weather, air = t } = moment, free = 'pose' in moment, { rest, dressing, waiting, staged, strip } = moment as Partial<Moment>;
    const acts = staged && staged.posture.name !== 'rest' ? staged.posture as Omit<Played, 'long'> : undefined; // a posture of rest is that of the moment
    standing = stationOf(moment, dt);
    const seated = !staged && atInn(moment) ? standing : null, perched = free ? moment.perched : seated?.perch?.view, chair = perched ? null : seated; // on the ledge of a tower she stands, and sits at no table
    const s = free ? standing?.s ?? line.length : moment.s, pose = free ? moment.pose : staged ? placeAt(line, standing!.s, staged.place) : seated ? seated.perch?.pose ?? placeAt(line, seated.s, innOf(seated.site)) : poseAt(line, s); // the sun of the end of the line serves the whole plateau: 0.03 degrees at most
    const stands = perched && standsOn(perched, dressing), own = free || !!perched, by = own !== hers && (perched || stood) ? yawOf(pose) - nose : 0, waits = rest === 'coffee' && (perched || (staged && standing?.perch)) ? 'perched' : rest; // on a ledge her nose is her own, in an act it is counted from the line: `by` from one to the other, and the picture is the same
    if (by) { facing -= by; carry(camera, by, (perched ?? staged?.view)?.turn ?? 0); }
    hers = own; stood = !!perched; nose = yawOf(pose);
    const convergence = gridConvergence(pose.x, pose.y), { lon, lat } = pointAt(line, s), sun = sunAt(lon, lat, t);
    if (rebase(pose.x, pose.y) || !size) settleAll();
    const resized = size !== `${innerWidth} × ${innerHeight}` && innerWidth > 0 && innerHeight > 0;
    if (resized) { size = `${innerWidth} × ${innerHeight}`; news.size = size; frame(camera, innerWidth, innerHeight); }
    setAir(air, weather, convergence, dt);
    const { leaves, green } = seasonOf(t, pose.z);
    U.season.value.set(leaves, green);
    sky.setSun(sun.elevation, sun.azimuth, convergence);
    U.clock.value += dt;

    here.set(pose.x - origin.x, pose.z, origin.y - pose.y);
    bee.group.position.copy(here); bee.group.visible = !(free && moment.alone);
    const hive = looks && rest === 'arrived' && !staged && !dressing ? aimAt(pose, RUCHER) : undefined; // where she lives now: the view goes there, and she keeps her face to it
    if (staged) facing = (Math.PI + staged.yaw) % (2 * Math.PI); else facing += around((stands ? stands.facing : rest ? SEATED + (hive?.turn ?? 0) : Math.PI) - facing) * (dt ? 1 - Math.exp(-dt * 4) : 1);
    bee.group.rotation.set(0, yawOf(pose) + facing, 0); // her head points to +z
    const sway = swayOf(!!chair, dt); sway?.(bee.group); // she, her inn and the village as one; neither the view nor the station
    bee.update(air / 1000, dt, pose.bank, Math.min(1, U.windForce.value), free && moment.hovers ? 'arrived' : waits, acts && { name: acts.name, at: acts.at, long: staged!.long, look: Math.max(-1, Math.min(1, 6 * (2 * staged!.lift - 1))) }, free ? moment.bump : undefined); // the pot of honey goes the other way
    station.show(line, looks ? standing : null, t, staged?.door ?? 0);
    const lowered = staged ? staged.lift : seated || free ? 1 : 0;
    village.show(line, looks ? standing : null, lowered, staged?.prop, free);
    const beside = village.shade(here); neighbours.show(line, looks && beside ? standing : null, lowered);
    terrace.show(standing && placeAt(line, standing.s, innOf(standing.site)), waits === 'coffee' && !staged, staged?.chair, dt, !standing?.site?.ride, !standing?.modelled, free, !standing?.modelled && !village.housed); // her cup waits on the table until she sits
    if (sway) for (const { group } of [terrace, village, neighbours]) sway(group);
    if (freely !== free) { freely = free; orbit.centre(true); } // over the plateau she is flown from the usual view, and so is the way back
    if (acting !== !!staged) { acting = !!staged; if (acting) orbit.centre(calm || !dt); } // an act frames her itself
    const glow = looks && !staged && waiting && !waiting.taken ? waiting.spot : undefined;
    orbit.shows(glow?.id); // she can touch it for less than a minute
    low = chair?.site?.ride ? 0 : RESTING_LOW; // on the ground, no lower than she is
    turns = chair?.site?.turn?.map(degrees => degrees * Math.PI / 180) as typeof turns;
    const faces = dressing ? undefined : chair?.site?.faces; // at her mirror she faces the view; under the bulletin the tilt stays, or her face would go up behind the band
    const mine = orbit.aim, lowest = low - ALONG.tilt, most = chair?.site ? WITHIN : FARTHEST;
    const aim = staged ? staged.view : mine && !dressing ? { turn: turns ? Math.min(turns[1], Math.max(turns[0], mine.turn)) : mine.turn, tilt: chair ? Math.max(lowest, mine.tilt) : mine.tilt } : glow ? aimAt(pose, glow) : dressing && !rest ? MIRROR : hive ?? (faces && { turn: faces[0] * Math.PI / 180, tilt: paper ? 0 : faces[1] * Math.PI / 180 }), upright = innerWidth < innerHeight;
    floor = chair ? AROUND : 0;
    const back = staged ? staged.view.back : looks && !dressing && orbit.back ? Math.min(most, Math.max(orbit.back, floor)) : undefined;
    if (calm) delete camera.userData.back; // the distance never eases
    else if (camera.userData.back < floor) camera.userData.back = floor; // the terrace comes at once, so does the room it takes
    if (chair && camera.userData.aim?.tilt < lowest) camera.userData.aim.tilt = lowest; // the same for what stands under her
    const alone = free && moment.alone;
    if (free && moment.fov) { camera.zoom = Math.tan(camera.fov * Math.PI / 360) / Math.tan(moment.fov * Math.PI / 360); camera.updateProjectionMatrix(); }
    if (alone) { camera.position.copy(here); camera.rotation.set(pose.pitch, yawOf(pose), 0, 'YXZ'); }
    else if (stands) follow(camera, pose, dt, ALONG, undefined, stands.view, back ?? stands.view.back); else if (free) follow(camera, pose, dt, FREELY, moment.under ? undefined : buried, undefined, back); else follow(camera, pose, dt, ALONG, undefined, aim, back);
    const raised = lift + ((alone ? 0 : free && !perched ? FREE_LIFT : hive && !upright ? HIVE_LIFT : !upright || (staged && staged.posture.name !== 'rest') ? 0 : dressing ? DRESSING : rest ? !paper ? LIFT : atInn(moment) ? (strip ? UNDER_STRIP.share - UNDER_STRIP.less / innerHeight : UNDER_PAPER.share + UNDER_PAPER.more / innerHeight) : LIFT - (strip ? UNDER_STRIP.end / innerHeight : 0) : 0) - lift) * (dt ? 1 - Math.exp(-dt * 2.4) : 1);
    if ((raised !== lift || resized) && innerHeight) { lift = raised; camera.setViewOffset(innerWidth, innerHeight, 0, lift * innerHeight, innerWidth, innerHeight); }
    camera.updateMatrixWorld();
    U.eye.value.copy(camera.position);
    sky.update(air, camera, here);
    // At rest and in an act the tube and its rings stand still, until it takes her: then it goes with her, and the rings still stand on the ground.
    const still = !!seated || (!!staged && !(staged.place[2] > 0 && !staged.place[0])), axis = standing ? standing.s + BEFORE : 0, under = still ? axis : staged ? axis + staged.place[2] : s;
    return { pose, tube: still ? placeAt(line, standing!.s, AXIS) : pose, held: standing && looks ? { door: axis + DOOR.ahead - under, s: under - standing.s, set: still ? 1 : 0, wave: staged?.wave ?? null, out: Math.min(1, Math.max(0, (-(staged ? staged.place : seated ? innOf(seated.site) : AXIS)[0] - 2.5) / 2)) } : undefined };
  }

  // The warm-up: any moment of summer will do, for the pollen. `compileAsync` leaves out the shadow map and the last pass, to the screen: one picture that
  // nobody sees compiles them.
  const under = (place: Place) => ({ at: place, air: 1 }), NEARBY: Site = { inn: under([INN[0], INN[1] - CHAIR, INN[2]]), ride: { top: [-7.4, -0.9, 1.4], foot: [-7.4, -4, 1.4] }, homes: [under([-6, -5, 8])], emblem: under([-6, -5, 12]) }; // a village under her eyes
  const warm = raise(specks(), materials, shapes), swatch = itemSwatch(), own = kitSwatch(built), speck = near.length ? decorSwatch(built, materials.ground) : null; // no model waits on another line
  warm.group.add(swatch, own.mesh); if (speck) warm.group.add(speck.group);
  set({ s: 0, t: Date.UTC(1970, 6), weather: CALM, rest: 'coffee', station: { s: 0, name: null, kind: 'clearing', site: NEARBY } }, 0, true);
  warm.group.position.copy(here);
  scene.add(warm.group);
  await compile(scene);
  renderer.render(scene, camera);
  arrived('warm');
  warm.group.visible = false; // kept: freeing it would free the shaders
  // One speck stays, with nothing to draw: three.js leaves the shadow map alone when nothing in the picture receives shadows, as before the first tile.
  backstage.add(Object.assign(warm.meshes[0][1], { count: 0, frustumCulled: false }));
  for (const root of [sky.group, bee.group, ...far.map(f => f.group)]) watch(root);
  // Opened last: nobody would close the worker of a scene whose warm-up failed.
  const asked = new Map<string, { resolve(answer: Answer): void; reject(error: Error): void }>(); // what is not a tile of the stream
  const workshop = openWorkshop(answer => {
    const { order: { key, level } } = answer;
    if (level === 0 || level === 1) stream.answer('built' in answer ? answer.built : { key, level, error: 'error' in answer ? answer.error : '' });
    else if ('error' in answer) asked.get(`${key}/${level}`)?.reject(new Error(answer.error));
    else asked.get(`${key}/${level}`)?.resolve(answer);
  });
  const ask = (order: Order) => new Promise<Answer>((resolve, reject) => { asked.set(`${order.key}/${order.level}`, { resolve, reject }); workshop.order(order); });
  const topOf = async (key: string) => { const { x, y, step, cols, z } = (await ask({ key, level: 'top', url: urlOf(key) }) as { top: Grid }).top; return new Grid(x, y, step, cols, z); };

  return {
    get line() { return line; }, get tiles() { return available; },
    async prepare(next) {
      const found = await indexOf(next), grids = await farOf(found);
      return () => {
        const old = far;
        line = next; index = found; available = new Set(Object.keys(found.tiles)); far = blocksOf(grids);
        for (const { group } of far) { scene.add(group); watch(group); }
        compile(far[0].group); // before the old ones go: with the last mesh that uses it, the shader would go too. One block is enough, they share it
        for (const { group } of old) { group.removeFromParent(); for (const mesh of group.children as Mesh[]) { mesh.geometry.dispose(); mesh.dispose(); } } // as `free`; the tiles go with the next picture
        settleAll(); dressedAt.set(NaN, NaN, NaN); stream.retry();
      };
    },
    show(moment, asked, dt) {
      const began = performance.now();
      news = noNews();
      const free = 'pose' in moment, view = free ? 'vision' : moment.staged || (asked === 'tunnel' && atInn(moment)) ? 'vision-tube' : asked;
      outside = view !== 'tunnel';
      const { pose, tube, held: hold } = set(moment, dt, outside, asked === 'tunnel');
      bee.wear(moment.outfit ?? NAKED, moment.coat);
      const zone = free ? moment.zone : standing?.perch?.pose, home = free && moment.home, spot = home || zone; // the yellow zone of a tower stays while she lands, rests and rises
      find.show((!free && moment.waiting) || (spot && { item: '', spot: { x: spot.x, y: spot.y, z: spot.z - AT }, taken: false, ...(zone && { zone: home ? 'under' : 'alone' }) }), outside, here, camera, dt);
      // In the tunnel view the tiles still come, so that the landscape is there at once when it is asked for (choix de l'agent).
      tunnel.show(view, tube, free ? 0 : moment.speed ?? 0, dt, hold);
      rucher.show(moment.guests ?? NOBODY, outside && seesRucher(pose));
      precipitation.show(view, tube, moment.air ?? moment.t, moment.weather.windSpeed);
      for (const f of far) f.group.visible = outside;
      const ways = near.map(decor => awayFrom(decor, pose)), nearest = ways.indexOf(Math.min(...ways));
      hamlets.forEach((hamlet, i) => hamlet.show(pose, outside, top, dt, i === nearest));
      const lean = acting || atInn(moment);
      heavy = lean && (heavy || !standing?.name || [...held.values()].reduce((sum, { wanted: { level }, meshes }) => sum + level * meshes[0][0].count / 3, 0) > LEAN.heavy); // until she flies
      const middle = lean ? placeAt(line, standing!.s, AXIS) : pose; // and not her: she may cross the edge of a tile while she brakes
      const plain = free ? !!standing && (!standing.modelled || !!standing.set) : inTown(near, middle); // along a line, near a village set in a real town; free around a station without a village of ours, or with one set in a real town, she keeps the limits of its inn: a town or a wood goes over the budget seen from everywhere
      wanted = wantedTiles(middle.x, middle.y, available, lean || plain ? leanLimits(heavy, innerWidth < innerHeight) : undefined);
      if (plain) wanted = lighten(wanted, (key, level) => weights.get(`${key} ${level}`) ?? 0);
      const changed = stream.update(wanted, performance.now());
      Object.assign(news, { preparing: stream.preparing, gone: stream.gone });
      if (changed || !(dressedAt.distanceTo(here) < 500)) {
        dressedAt.copy(here);
        for (const f of far) f.dress(pose, held);
      }
      frustum.setFromProjectionMatrix(projected.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse), camera.coordinateSystem, camera.reversedDepth);
      for (const f of far) f.look(frustum);
      for (const hamlet of hamlets) hamlet.look(frustum, sky.shadows);
      for (const { group, meshes, plants } of held.values()) {
        group.visible = outside;
        eye.copy(camera.position).sub(group.position);
        const sight = { eye, view: frustum, shadows: sky.shadows, dx: group.position.x, dz: group.position.z };
        for (const [data, mesh] of meshes) { const look = meshLook(data, sight); show(mesh, look); mesh.geometry.setDrawRange(look.first, look.count); }
        for (const [data, all] of plants) plantLook(data, sight).forEach((look, i) => show(all[i], look));
      }
      tufts?.show(function* (): Generator<Bed> { for (const { group: { position: { x: dx, z: dz } }, plants } of held.values()) for (const [data] of plants) if (data.shape === 'row') yield { data, dx, dz }; }, function* (): Generator<Plot> { for (const { group: { position: { x: dx, z: dz } }, sown } of held.values()) if (sown) yield { sown, dx, dz }; }, camera, frustum, outside, !!news.tiles.length || !!news.gone.length || !dt);
      const placed = performance.now();
      draw(began);
      Object.assign(news, { update: placed - began, render: performance.now() - placed });
    },
    touch(x, y) {
      if (!outside) return false;
      ray.setFromCamera(finger.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), camera);
      const trees = [...held.values()].flatMap(({ plants }) => plants.flatMap(([data, all]) => (data.shape === 'row' ? [] : all.filter(mesh => mesh.visible && mesh.layers.isEnabled(0))))),
        hit = ray.intersectObjects<Planted>(trees, false)[0];
      if (!hit) return false;
      shake(hit.object, hit.instanceId!, U.clock.value);
      return true;
    },
    turn(dx, dy) { if (!hers && !acting) orbit.drag(dx, dy, floor ? low : undefined, turns); },
    zoom(by) { if (outside && !acting) orbit.zoom(by, floor, standing?.site && floor ? WITHIN : undefined); },
    get turned() { return outside ? orbit.moved : !!orbit.aim; },
    recentre: softly => orbit.centre(undefined, softly),
    get waitingAt() { return freely ? null : find.at(camera); },
    async openPlateau({ x, y, w, d }) {
      const west = x - w / 2, south = y - d / 2, keys = [...available].filter(key => { const [i, j] = key.split('_').map(v => Number(v) * 1000); return i >= west && i < west + w && j >= south && j < south + d; });
      top = joinTops(west, south, w, d, await Promise.all(keys.map(topOf)));
    },
    heightAt,
    aim(px, py) {
      const from = camera.position.clone(), way = new Vector3((px / innerWidth) * 2 - 1, 1 - (py / innerHeight) * 2, 0.5).unproject(camera).sub(from).normalize();
      return { from: from.set(from.x + origin.x, from.y, from.z - origin.y), way };
    },
    retry: () => stream.retry(),
    get news() { return news; },
    get pending() { return (wanted.length ? stream.pending : available.size) + hamlets.filter(({ pending }) => pending).length + Number(kits.pending); },
    get absent() { return stream.absent; },
    get complete() { return stream.complete; },
    get onMainThread() { return workshop.here; },
    dispose() {
      workshop.close();
      stream.dispose();
      free(warm); disposeItem(swatch); own.dispose(); speck?.dispose();
      for (const hamlet of hamlets) hamlet.dispose();
      kits.dispose(); built.dispose();
      for (const f of far) for (const mesh of f.group.children as Mesh[]) mesh.geometry.dispose();
      for (const pair of Object.values(shapes)) for (const shape of pair) shape.dispose();
      for (const material of Object.values(materials)) material.dispose();
      sky.dispose(); precipitation.dispose(); bee.dispose(); tunnel.dispose(); tufts?.dispose(); terrace.dispose(); station.dispose(); village.dispose(); neighbours.dispose(); rucher.dispose(); find.dispose();
    },
  };
}
