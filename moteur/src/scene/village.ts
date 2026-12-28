// The village under a station: its tower, the way to the inn, the homes. An original drawing in planks, with the woods, the honey and the violet of the terrace and of the station.
import { Color, Group, Mesh, MeshLambertNodeMaterial, PlaneGeometry, type InstancedMesh, type Material } from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Floor, Place, Site } from '../../../commun/kinds.ts';
import type { Line } from '../../../commun/line.ts';
import { AXIS } from '../acts/act.ts';
import { mulberry32 } from '../build/ground.ts';
import { origin, yawOf } from '../camera.ts';
import { ON_TOWER, cutOut, placeAt, type Halt } from './station.ts';
import { DARK, ROOF, WOOD, joinery, setBox, type Box } from './terrace.ts';

const HONEY = '#ffd76a', AMBER = '#e0a63c', PAPER = '#e6e1f1', INK = '#2b1d4a', STRAW = ['#f0bd72', '#e5ab5e', '#f5cd8c'];
/** Drawn of those of the site: the first ones, which the view at rest shows. */
export const HOMES = 3; // shortcut: three of the seven, all of them come with lot V3
/** Metres from the middle of the carrier: the posts of the tower, how far they go over the platform, and the pot of honey on its left. */
const POST = 1.35, OVER = 4.05, ASIDE = -0.95, ROPES = -0.5;
const BOARD = { up: 3.55, width: 1.15, height: 0.8 }; // metres over the platform: it hangs from the beam of the roof, above her head even while she floats, seen from behind and above
const WHEEL = (ASIDE + ROPES) / 2, HUB = 3.55; // the pulley: its middle, and metres over the platform

/** A hexagon that faces her, lying on a side: three planks across each other, each as wide as a side, and a hair less deep than the last, or their faces would fight. */
const cell = (x: number, y: number, z: number, side: number, depth: number, colour: string, lean = 0): Box[] => [0, 1, 2].map((i): Box => [x, y, z, side, side * Math.sqrt(3), depth - i * 0.012, colour, lean + i * Math.PI / 3]);
/** A bar between two points of a plane that faces her. */
const bar = (x0: number, y0: number, x1: number, y1: number, z: number, thick: number, colour: string): Box => [(x0 + x1) / 2, (y0 + y1) / 2, z, Math.hypot(x1 - x0, y1 - y0), thick, thick, colour, Math.atan2(y1 - y0, x1 - x0)];
/** Posts under the corners of a floor, down past the lowest ground under it. */
const posts = ({ at: [x, up, ahead], air }: Floor, [left, right, front, back]: number[]): Box[] => [left, right].flatMap(dx => [front, back].map((dz): Box => [x + dx, up - (air + 0.3) / 2 - 0.05, -ahead + dz, 0.16, air + 0.3, 0.16, DARK]));

function* tower([x, high, ahead]: Place, [, low]: Place): Generator<Box> {
  const z = -ahead, floors = Math.max(1, Math.round((high - low) / 3.5)), step = (high - low) / floors, up = (i: number) => low + i * step - 0.2; // a frame lies under her feet, never before her
  for (const dx of [-POST, POST]) for (const dz of [-POST, POST]) yield [x + dx, (high + OVER + low - 1.5) / 2, z + dz, 0.16, high + OVER - low + 1.5, 0.16, WOOD[1]];
  for (let i = 0; i <= floors; i++) {
    for (const dz of [-POST, POST]) yield [x, up(i), z + dz, 2 * POST + 0.3, 0.14, 0.1, HONEY];
    for (const dx of [-POST, POST]) yield [x + dx, up(i), z, 0.1, 0.14, 2 * POST, HONEY];
    if (i < floors) for (const way of [-1, 1]) yield bar(x - way * POST, up(i), x + way * POST, up(i + 1), z - POST, 0.06, DARK); // on the far face only: the others would pass between her and the view
  }
  // Its roof, and the pulley under it: a drum as long as the carrier, between two wheels.
  for (const way of [-1, 1]) for (let i = 0; i < 3; i++) yield [x + way * (0.27 + i * 0.5), high + OVER + 0.62 - i * 0.26, z, 0.6, 0.06, 2 * POST + 0.6, ROOF[i % 2], -way * 0.48];
  for (const dz of [-POST, POST]) yield [x, high + OVER - 0.05, z + dz, 2 * POST + 0.2, 0.12, 0.12, DARK];
  yield [x, high + BOARD.up, z + POST + 0.02, BOARD.width + 0.1, BOARD.height + 0.1, 0.05, INK]; yield [x + POST + 0.02, high + BOARD.up, z, 0.05, BOARD.height + 0.1, BOARD.width + 0.1, INK];
  yield [x + WHEEL, high + HUB, z, 0.1, 0.1, 2 * POST, DARK];
  yield* cell(x + WHEEL, high + HUB, z, (ROPES - ASIDE) / Math.sqrt(3), 1.36, WOOD[2]);
  yield* cell(x + WHEEL, high + HUB, z + 0.74, 0.42, 0.08, HONEY);
  for (let i = 0; i < 3; i++) yield [x + (i - 1) * 0.86, low - 0.13, z, 0.82, 0.04, 2 * POST - 0.2, WOOD[i]]; // where the carrier lands, just over the grass
}

/** One to three cells of straw that get smaller, under a violet hood: the silhouette of a straw hive. It faces the inn, behind it. */
function* home(floor: Floor, chance: () => number): Generator<Box> {
  const { at: [x, up, ahead] } = floor, z = -ahead, storeys = 1 + Math.floor(chance() * 3), lean = (chance() - 0.5) * 0.12, violet = Math.floor(chance() * 2), wood = Math.floor(chance() * 3), aside = (chance() - 0.5) * 0.5;
  for (let i = 0; i < 4; i++) yield [x, up - 0.04, z - 1.2 + i * 0.8, 3.2, 0.08, 0.775, WOOD[(i + wood) % 3]];
  yield* posts(floor, [-1.5, 1.5, -1.5, 1.5]);
  const sides = [[1.22], [1.08, 0.66], [0.98, 0.7, 0.42]][storeys - 1], middle = -0.4;
  let y = up, across = x;
  for (const [i, side] of sides.entries()) {
    const tall = side * Math.sqrt(3), deep = 1.6 - i * 0.3; y += tall / 2;
    yield* cell(across, y, z + middle, side, deep, STRAW[(i + wood) % 3], lean);
    if (i === sides.length - 1) for (const turn of [-1, 0, 1]) { // the hood, on its three upper sides
      const angle = lean - turn * Math.PI / 3, out = tall / 2 + 0.03;
      yield [across - Math.sin(angle) * out, y + Math.cos(angle) * out, z + middle, side + 0.12, 0.1, deep + 0.3, ROOF[(violet + Math.abs(turn)) % 2], angle];
    }
    y += tall / 2 - 0.12; across -= Math.sin(lean) * tall;
  }
  // A round door, too small for whoever lives there, and the board they leave from.
  const front = z + middle + 0.8;
  yield* cell(x + aside, up + 0.72, front + 0.02, 0.42, 0.06, AMBER);
  yield* cell(x + aside, up + 0.72, front + 0.05, 0.31, 0.06, INK);
  yield [x + aside, up + 0.3, front + 0.17, 0.9, 0.06, 0.34, WOOD[wood]];
}

/** Two planks from the edge of one floor to that of another, `half` metres from their middles. A box turns only around z: towards her they go down by steps. */
function* planks([x0, y0, a0]: Place, [x1, y1, a1]: Place, half0: number, half1: number): Generator<Box> {
  const dx = x1 - x0, da = a1 - a0;
  if (Math.abs(dx) > Math.abs(da)) {
    const way = Math.sign(dx), from = x0 + way * (half0 - 0.1), to = x1 - way * (half1 - 0.1), z = -(a0 + a1) / 2;
    for (const dz of [-0.24, 0.24]) yield [(from + to) / 2, (y0 + y1) / 2 - 0.05, z + dz, Math.hypot(to - from, y1 - y0), 0.06, 0.42, WOOD[dz < 0 ? 0 : 1], Math.atan2(y1 - y0, to - from)];
    return;
  }
  const way = Math.sign(da), from = a0 + way * (half0 - 0.1), to = a1 - way * (half1 - 0.1), steps = Math.max(1, Math.ceil(Math.abs(y1 - y0) / 0.18)), x = (x0 + x1) / 2;
  for (let i = 0; i < steps; i++) for (const side of [-0.24, 0.24]) yield [x + side, y0 + (y1 - y0) * (i + 0.5) / steps - 0.05, -(from + (to - from) * (i + 0.5) / steps), 0.42, 0.06, Math.abs(to - from) / steps + 0.06, WOOD[side < 0 ? 0 : 1]];
}

/** The seed of a village: its name is its own on the whole network. */
const seedOf = (name: string): number => [...name].reduce((sum, letter) => Math.imul(sum, 31) + letter.codePointAt(0)! | 0, 7);

/** Every box of a village, in the axes of the station: x right, y up, z behind. `carrier` and `pot`: with their floor at the origin. */
export function piecesOf(site: Site, name: string): { still: Box[]; carrier: Box[]; pot: Box[] } {
  const { inn, ride, homes } = site, chance = mulberry32(seedOf(name)), shown = homes.slice(0, HOMES), still: Box[] = [...posts(inn, [-1.8, 1.5, -3.15, 1.35]), ...shown.flatMap(floor => [...home(floor, chance)])];
  shown.forEach(({ at }, i) => { if (i && Math.abs(at[1] - shown[i - 1].at[1]) < 1.5) still.push(...planks(shown[i - 1].at, at, 1.6, 1.6)); });
  if (ride) still.push(...tower(ride.top, ride.foot), ...planks([ride.foot[0] - 0.4, ride.foot[1] - 0.06, ride.foot[2]], [inn.at[0] + 1.2, inn.at[1], inn.at[2] + 0.9], 1.3, 2.4));
  const carrier: Box[] = [...[0, 1, 2].map((i): Box => [-0.55 + (i + 0.5) * 1.4 / 3, -0.05, 0, 0.45, 0.1, 1.4, WOOD[i]]),
    ...[-0.62, 0.62].map((z): Box => [ROPES, 0.45, z, 0.07, 0.9, 0.07, DARK]), [0.8, 0.45, -0.62, 0.07, 0.9, 0.07, DARK],
    ...[0.48, 0.9].flatMap((y): Box[] => [[ROPES, y, 0, 0.06, 0.08, 1.3, HONEY], [0.15, y, -0.62, 1.36, 0.08, 0.06, HONEY]])];
  const pot: Box[] = [[0, 0.32, 0, 0.75, 0.6, 0.5, AMBER], [0, 0.32, 0, 0.5, 0.6, 0.75, AMBER], [0, 0.32, 0, 0.63, 0.64, 0.63, HONEY], [0, 0.33, 0, 0.36, 0.3, 0.77, PAPER], [0, 0.69, 0, 0.5, 0.1, 0.5, HONEY], [0, 0.82, 0, 0.62, 0.16, 0.62, ROOF[0]]];
  return { still, carrier, pot };
}

/** The same site, each floor where its own place of the line puts it: the line turns and climbs along the village. */
function settled(line: Line, s: number, site: Site): Site {
  const axis = placeAt(line, s, AXIS), yaw = yawOf(axis), c = Math.cos(yaw), d = Math.sin(yaw);
  const at = (place: Place): Place => { const p = placeAt(line, s, place), x = p.x - axis.x, y = p.y - axis.y; return [x * c + y * d, p.z - axis.z, y * c - x * d]; }, floor = (f: Floor): Floor => ({ ...f, at: at(f.at) });
  return { inn: floor(site.inn), ride: site.ride && { top: at(site.ride.top), foot: at(site.ride.foot) }, homes: site.homes.map(floor), emblem: floor(site.emblem) };
}

const MOST = 200; // boxes
/** `paper`: what is written, that of the station. */
export function createVillage(paper: Material) {
  const group = new Group(), wood = new MeshLambertNodeMaterial({ flatShading: true }), boxes: InstancedMesh = joinery(Array.from({ length: MOST }, (): Box => [0, 0, 0, 0, 0, 0, INK]), wood);
  boxes.castShadow = boxes.receiveShadow = true; boxes.frustumCulled = false;
  // "No flying", towards the platform, and towards the view that follows her down.
  const plane = () => cutOut(new PlaneGeometry(BOARD.width, BOARD.height), ON_TOWER), board = Object.assign(new Mesh(mergeGeometries([plane().translate(0, 0, POST + 0.055), plane().rotateY(Math.PI / 2).translate(POST + 0.055, 0, 0)]), paper), { name: 'board', frustumCulled: false });
  group.add(boxes, board);
  let built: Halt | null = null, moving: Box[] = [], from = 0, cabin = 0, way: NonNullable<Site['ride']> | undefined, moved = NaN; // `from`: the first box that moves. `cabin`: how many of them are the carrier's
  const build = (line: Line, halt: Halt) => {
    const site = settled(line, halt.s, halt.site!), { still, carrier, pot } = piecesOf(site, halt.name ?? ''), all = [...still, ...carrier, ...pot, ...[0, 1, 2].map((): Box => [0, 0, 0, 0.03, 0.03, 0.03, INK])];
    if (all.length > MOST) throw new Error(`${halt.name}: ${all.length} boxes`);
    all.forEach((box, i) => { setBox(boxes, i, box); boxes.setColorAt(i, new Color(box[6])); });
    boxes.count = all.length; boxes.instanceColor!.needsUpdate = boxes.instanceMatrix.needsUpdate = true;
    built = halt; moving = [...carrier, ...pot]; from = still.length; cabin = carrier.length; way = site.ride; moved = NaN;
    board.visible = !!way; if (way) board.position.set(way.top[0], way.top[1] + BOARD.up, -way.top[2]);
  };
  /** The carrier and the pot of honey on their ropes: instanced animation, a few matrices written again. */
  const hoist = (lift: number) => {
    if (!way || lift === moved) return;
    moved = lift;
    const { top, foot } = way, at = (k: number) => top.map((v, axis) => v + (foot[axis] - v) * k), [x, y, ahead] = at(lift), [px, py, pahead] = at(1 - lift), wheel = top[1] + HUB;
    moving.forEach(([bx, by, bz, ...rest], i) => setBox(boxes, from + i, i < cabin ? [x + bx, y + by, bz - ahead, ...rest] : [px + ASIDE + bx, py + by, bz - pahead, ...rest]));
    const rope = (i: number, rx: number, ry: number, z: number, wx: number) => setBox(boxes, from + moving.length + i, bar(rx, ry, wx, wheel, z, 0.035, INK));
    rope(0, x + ROPES, y + 0.9, -ahead - 0.62, top[0] + ROPES); rope(1, x + ROPES, y + 0.9, -ahead + 0.62, top[0] + ROPES); rope(2, px + ASIDE, py + 0.9, -pahead, top[0] + ASIDE);
    boxes.instanceMatrix.needsUpdate = true;
  };
  return {
    group,
    /** `lift`: where the carrier is, 0 up and 1 down. Hidden without a halt, or without a site under it. */
    show(line: Line, halt: Halt | null, lift: number): void {
      group.visible = !!halt?.site;
      if (!halt?.site) return;
      if (halt.s !== built?.s || halt.site !== built.site || halt.name !== built.name) build(line, halt);
      const axis = placeAt(line, halt.s, AXIS);
      group.position.set(axis.x - origin.x, axis.z, origin.y - axis.y); group.rotation.y = yawOf(axis);
      hoist(lift);
    },
    dispose(): void { boxes.geometry.dispose(); board.geometry.dispose(); boxes.dispose(); wood.dispose(); },
  };
}
