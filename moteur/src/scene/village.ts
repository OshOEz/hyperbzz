// The village under a station: its homes, its emblem, and all that its kind adds, see scene/kinds/. At a modelled halt, see station.ts, only what carries her down and holds her inn. An original drawing in planks, with the woods, the honey and the violet of the terrace and of the station.
import { Color, Group, Mesh, MeshLambertNodeMaterial, PlaneGeometry, type InstancedMesh, type Material, type Vector3 } from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Floor, Place, Site } from '../../../commun/kinds.ts';
import type { Line } from '../../../commun/line.ts';
import { AXIS } from '../acts/act.ts';
import { mulberry32 } from '../build/ground.ts';
import { origin, yawOf } from '../camera.ts';
import { DRAWINGS, emblemOf } from './emblems/index.ts';
import { LOOKS, type Board, type Look } from './kinds/index.ts';
import { ASIDE, INK, home } from './planks.ts';
import { ON_BOARD, cutOut, placeAt, type Halt } from './station.ts';
import { WOOD, joinery, setBox, type Box } from './terrace.ts';

/** Metres of a board. */
export const BOARD = { width: 1.15, height: 0.8 };
/** Boxes at most: a great mast is a village by itself. */
export const CAP = { mast: 420, other: 320 };
/** Metres from the middle of a floor to what holds its corners: left, right, ahead, behind. */
export const CORNERS = { inn: [-1.8, 1.5, -3.15, 1.35], home: [-1.5, 1.5, -1.5, 1.5], emblem: [-1.2, 1.2, -1.2, 1.2] } satisfies Record<string, Parameters<Look['under']>[1]>;

/** The seed of a village: its name is its own on the whole network. */
const seedOf = (name: string): number => [...name].reduce((sum, letter) => Math.imul(sum, 31) + letter.codePointAt(0)! | 0, 7);

/** Every box of a village, in the axes of the station: x right, y up, z behind. `still` never moves; `loose` moves with a gag; `carrier` and `pot` have their floor at the origin. The halt has a site. */
export function piecesOf({ site, name, kind, emblem, modelled }: Halt): { site: Site; look: Look; still: Box[]; loose: Box[]; carrier: Box[]; pot: Box[]; ropes: Box[]; boards: Board[] } {
  const look = LOOKS[kind!], chance = mulberry32(seedOf(name ?? '')), shown: Site = { ...site!, homes: modelled ? [] : site!.homes.slice(0, look.homes) }, rides = !!shown.ride, boards = look.boards?.(shown) ?? [];
  const still = [...look.under(shown.inn, CORNERS.inn), ...shown.homes.flatMap(floor => [...home(floor, chance), ...look.under(floor, CORNERS.home)]), ...look.own(shown, chance)];
  if (!modelled && (look.hive !== false || (emblem && DRAWINGS[emblem]))) {
    const { at: [x, up, ahead] } = shown.emblem;
    still.push(...[0, 1, 2, 3].map((i): Box => [x, up - 0.04, -ahead - 0.975 + i * 0.65, 2.6, 0.08, 0.625, WOOD[i % 3]]), ...look.under(shown.emblem, CORNERS.emblem), ...emblemOf(emblem).map(([bx, by, bz, ...rest]): Box => [x + bx, up + by, bz - ahead, ...rest]));
  }
  for (const { at: [x, up, ahead], faces } of boards) still.push(faces === 'back' ? [x, up, -ahead - 0.035, BOARD.width + 0.1, BOARD.height + 0.1, 0.05, INK] : [x - 0.035, up, -ahead, 0.05, BOARD.height + 0.1, BOARD.width + 0.1, INK]);
  return { site: shown, look, still, loose: look.loose?.(shown, 0) ?? [], carrier: rides ? look.carrier : [], pot: rides ? look.pot : [], ropes: rides ? look.ropes(shown, 0) : [], boards };
}

/** The same site, each floor where its own place of the line puts it: the line turns and climbs along the village. */
function settled(line: Line, s: number, site: Site): Site {
  const axis = placeAt(line, s, AXIS), yaw = yawOf(axis), c = Math.cos(yaw), d = Math.sin(yaw);
  const at = (place: Place): Place => { const p = placeAt(line, s, place), x = p.x - axis.x, y = p.y - axis.y; return [x * c + y * d, p.z - axis.z, y * c - x * d]; }, floor = (f: Floor): Floor => ({ ...f, at: at(f.at) });
  return { inn: floor(site.inn), ride: site.ride && { top: at(site.ride.top), foot: at(site.ride.foot) }, homes: site.homes.map(floor), emblem: floor(site.emblem), turn: site.turn };
}

/** Metres from her: beyond, a village casts no shadow into the picture (see SHADOW in sky.ts), and its neighbour is under two pixels: neither is drawn (choix de l'agent). */
export const BESIDE = 600;
/** `paper`: what is written, that of the station. */
export function createVillage(paper: Material) {
  const group = new Group(), wood = new MeshLambertNodeMaterial({ flatShading: true }), boxes: InstancedMesh = joinery(Array.from({ length: CAP.mast }, (): Box => [0, 0, 0, 0, 0, 0, INK]), wood);
  boxes.castShadow = boxes.receiveShadow = true; boxes.frustumCulled = false;
  const plane = ({ at: [x, up, ahead], faces, words }: Board) => cutOut(new PlaneGeometry(BOARD.width, BOARD.height), ON_BOARD[words]).rotateY(faces === 'right' ? Math.PI / 2 : 0).translate(x, up, -ahead);
  const board = Object.assign(new Mesh(plane({ at: AXIS, faces: 'back', words: 'nofly' }), paper), { name: 'board', frustumCulled: false });
  group.add(boxes, board);
  let built: Halt | null = null, drawn: ReturnType<typeof piecesOf> | null = null, moved = NaN, played = 0;
  const build = (line: Line, halt: Halt) => {
    const pieces = piecesOf({ ...halt, site: settled(line, halt.s, halt.site!) }), all = [...pieces.still, ...pieces.loose, ...pieces.carrier, ...pieces.pot, ...pieces.ropes], most = CAP[halt.kind === 'mast' ? 'mast' : 'other'];
    if (all.length > most) throw new Error(`${halt.name}: ${all.length} boxes, ${most} at most`);
    all.forEach((box, i) => { setBox(boxes, i, box); boxes.setColorAt(i, new Color(box[6])); });
    boxes.count = all.length; boxes.instanceColor!.needsUpdate = boxes.instanceMatrix.needsUpdate = true;
    built = halt; drawn = pieces; moved = NaN; played = 0;
    board.visible = !!pieces.boards.length;
    if (board.visible) { board.geometry.dispose(); board.geometry = mergeGeometries(pieces.boards.map(plane)); }
  };
  /** The carrier and the pot of honey on their ropes, and what a gag moves: instanced animation, a few matrices written again. */
  const stir = ({ site, look, still, loose, carrier, pot }: NonNullable<typeof drawn>, lift: number, prop: number) => {
    let from = still.length;
    const write = (all: Box[]) => { all.forEach((box, i) => setBox(boxes, from + i, box)); from += all.length; boxes.instanceMatrix.needsUpdate = true; };
    if (prop !== played && look.loose) write(look.loose(site, prop)); else from += loose.length;
    if (lift !== moved && site.ride) {
      const { top, foot } = site.ride, at = (all: Box[], k: number, aside = 0) => { const [x, y, ahead] = top.map((v, axis) => v + (foot[axis] - v) * k); return all.map(([bx, by, bz, ...rest]): Box => [x + aside + bx, y + by, bz - ahead, ...rest]); };
      write([...at(carrier, lift), ...at(pot, 1 - lift, ASIDE), ...look.ropes(site, lift)]);
    }
    moved = lift; played = prop;
  };
  return {
    group,
    /** Whether she, at `her`, is beside it: only then does it cast. After `show`. */
    shade(her: Vector3): boolean { return boxes.castShadow = her.distanceTo(group.position) < BESIDE; },
    /** `lift`: where the carrier is, 0 up and 1 down. `prop`: where a gag has what it moves. Hidden without a halt, or without a site under it. */
    show(line: Line, halt: Halt | null, lift: number, prop = 0): void {
      group.visible = !!halt?.site;
      if (!halt?.site) return;
      if (halt.s !== built?.s || halt.site !== built.site || halt.name !== built.name || halt.kind !== built.kind || halt.modelled !== built.modelled) build(line, halt);
      const axis = placeAt(line, halt.s, AXIS);
      group.position.set(axis.x - origin.x, axis.z, origin.y - axis.y); group.rotation.set(0, yawOf(axis), 0);
      stir(drawn!, lift, prop);
    },
    dispose(): void { boxes.geometry.dispose(); board.geometry.dispose(); boxes.dispose(); wood.dispose(); },
  };
}
