// The village under a station: its homes, its emblem, and all that its kind adds, see scene/kinds/. The buildings of the region take the place of the homes, of the emblem and of the wall of the inn once they are there, see scene/kits.ts; the floors, and what holds them, stay. At a modelled halt, see station.ts, only what carries her down and holds her inn. An original drawing in planks, with the woods, the honey and the violet of the terrace and of the station.
import { BufferGeometry, Color, Group, Mesh, MeshLambertNodeMaterial, PlaneGeometry, type InstancedMesh, type Material, type Vector3 } from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Floor, Place, Site } from '../../../commun/kinds.ts';
import type { Line } from '../../../commun/line.ts';
import { AXIS } from '../acts/act.ts';
import { mulberry32 } from '../build/ground.ts';
import { FRONT, ROOM, standing, type Stood } from '../build/kits.ts';
import { origin, yawOf } from '../camera.ts';
import { DRAWINGS, emblemOf } from './emblems/index.ts';
import { LOOKS, type Board, type Look } from './kinds/index.ts';
import { raiseKit, type Kit, type Kits } from './kits.ts';
import { ASIDE, INK, home } from './planks.ts';
import { ON_BOARD, cutOut, placeAt, type Halt } from './station.ts';
import { DARK, WOOD, joinery, setBox, type Box } from './terrace.ts';

/** Metres of a board. */
export const BOARD = { width: 1.15, height: 0.8 };
/** Boxes at most: a great mast is a village by itself. */
export const CAP = { mast: 420, other: 320 };
/** Metres from the middle of a floor to what holds its corners: left, right, ahead, behind. */
export const CORNERS = { inn: [-1.8, 1.5, -3.15, 1.35], home: [-1.5, 1.5, -1.5, 1.5], emblem: [-1.2, 1.2, -1.2, 1.2] } satisfies Record<string, Parameters<Look['under']>[1]>;

/** The seed of a village: its name is its own on the whole network. */
const seedOf = (name: string): number => [...name].reduce((sum, letter) => Math.imul(sum, 31) + letter.codePointAt(0)! | 0, 7);

const DECK = 4; // the planks of the floor of a home, which come first
/** What holds the front of the inn of a region over the edge of the terrace. */
const ledgeOf = ({ at: [x, up, ahead] }: Floor, thin = 1): Box[] => { const deep = ROOM.inn.size[2] * thin, z = -ahead + FRONT.z; return [[x + FRONT.x - deep / 2, up - 0.06, z, deep, 0.1, ROOM.inn.size[0], WOOD[1]], ...(thin < 1 ? [] : [-1.4, 1.4].map((dz): Box => [x + FRONT.x - deep / 2 + 0.3, up - 0.55, z + dz, 1.3, 0.12, 0.12, DARK, -0.7]))]; };

/** Every box of a village, in the axes of the station: x right, y up, z behind. `still` never moves; `loose` moves with a gag; `carrier` and `pot` have their floor at the origin. The halt has a site. `housed`: the buildings of its region stand there, `stood`, on all the floors of the site. */
export function piecesOf({ site, name, kind, emblem, modelled }: Halt, housed = false, yaw = 0): { site: Site; stood: Stood[]; look: Look; still: Box[]; loose: Box[]; carrier: Box[]; pot: Box[]; ropes: Box[]; boards: Board[] } {
  const look = LOOKS[kind!], chance = mulberry32(seedOf(name ?? '')), shown: Site = { ...site!, homes: modelled ? [] : housed ? site!.homes : site!.homes.slice(0, look.homes) }, rides = !!shown.ride, boards = look.boards?.(shown) ?? [], stood = housed ? standing(shown, kind === 'air', yaw) : [];
  const still = [...look.under(shown.inn, CORNERS.inn), ...shown.homes.flatMap(floor => [...[...home(floor, chance)].slice(0, housed ? DECK : undefined), ...look.under(floor, CORNERS.home)]), ...look.own(shown, chance), ...stood.filter(({ part }) => part === 'inn').flatMap(({ thin }) => ledgeOf(shown.inn, thin))];
  if (!modelled && (housed || look.hive !== false || (emblem && DRAWINGS[emblem]))) {
    const { at: [x, up, ahead] } = shown.emblem;
    still.push(...[0, 1, 2, 3].map((i): Box => [x, up - 0.04, -ahead - 0.975 + i * 0.65, 2.6, 0.08, 0.625, WOOD[i % 3]]), ...look.under(shown.emblem, CORNERS.emblem), ...(housed ? [] : emblemOf(emblem)).map(([bx, by, bz, ...rest]): Box => [x + bx, up + by, bz - ahead, ...rest]));
  }
  for (const { at: [x, up, ahead], faces } of boards) still.push(faces === 'back' ? [x, up, -ahead - 0.035, BOARD.width + 0.1, BOARD.height + 0.1, 0.05, INK] : [x - 0.035, up, -ahead, 0.05, BOARD.height + 0.1, BOARD.width + 0.1, INK]);
  return { site: shown, stood, look, still, loose: look.loose?.(shown, 0) ?? [], carrier: rides ? look.carrier : [], pot: rides ? look.pot : [], ropes: rides ? look.ropes(shown, 0) : [], boards };
}

/** The same site, each floor where its own place of the line puts it: the line turns and climbs along the village. */
export function settled(line: Line, s: number, site: Site): Site {
  const axis = placeAt(line, s, AXIS), yaw = yawOf(axis), c = Math.cos(yaw), d = Math.sin(yaw);
  const at = (place: Place): Place => { const p = placeAt(line, s, place), x = p.x - axis.x, y = p.y - axis.y; return [x * c + y * d, p.z - axis.z, y * c - x * d]; }, floor = (f: Floor): Floor => ({ ...f, at: at(f.at) });
  return { inn: floor(site.inn), ride: site.ride && { top: at(site.ride.top), foot: at(site.ride.foot) }, homes: site.homes.map(floor), emblem: floor(site.emblem), turn: site.turn };
}

/** Metres from her: beyond, a village casts no shadow into the picture (see SHADOW in sky.ts), and its neighbour is under two pixels: neither is drawn (choix de l'agent). */
export const BESIDE = 600;
/** `paper`: what is written, that of the station. `kits`: without them, homes of straw. */
export function createVillage(paper: Material, kits?: Kits) {
  const group = new Group(), wood = new MeshLambertNodeMaterial({ flatShading: true }), boxes: InstancedMesh = joinery(Array.from({ length: CAP.mast }, (): Box => [0, 0, 0, 0, 0, 0, INK]), wood);
  boxes.castShadow = boxes.receiveShadow = true; boxes.frustumCulled = false;
  const plane = ({ at: [x, up, ahead], faces, words }: Board) => cutOut(new PlaneGeometry(BOARD.width, BOARD.height), ON_BOARD[words]).rotateY(faces === 'right' ? Math.PI / 2 : 0).translate(x, up, -ahead);
  const board = Object.assign(new Mesh(plane({ at: AXIS, faces: 'back', words: 'nofly' }), paper), { name: 'board', frustumCulled: false });
  group.add(boxes, board);
  const houses = Object.assign(new Mesh(new BufferGeometry(), paper), { receiveShadow: true, visible: false }); // in one draw call, and one more for their shadow
  group.add(houses);
  let built: Halt | null = null, kit: Kit | null = null, drawn: ReturnType<typeof piecesOf> | null = null, moved = NaN, played = 0;
  const build = (line: Line, halt: Halt) => {
    const pieces = piecesOf({ ...halt, site: settled(line, halt.s, halt.site!) }, !!kit, yawOf(placeAt(line, halt.s, halt.site!.inn.at)) - yawOf(placeAt(line, halt.s, AXIS))), all = [...pieces.still, ...pieces.loose, ...pieces.carrier, ...pieces.pot, ...pieces.ropes], most = CAP[halt.kind === 'mast' ? 'mast' : 'other'];
    if (all.length > most) throw new Error(`${halt.name}: ${all.length} boxes, ${most} at most`);
    all.forEach((box, i) => { setBox(boxes, i, box); boxes.setColorAt(i, new Color(box[6])); });
    boxes.count = all.length; boxes.instanceColor!.needsUpdate = boxes.instanceMatrix.needsUpdate = true;
    built = halt; drawn = pieces; moved = NaN; played = 0;
    houses.visible = !!kit; houses.geometry.dispose();
    if (kit) { houses.geometry = raiseKit(kit.parts, pieces.stood); houses.material = kit.material; }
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
    /** Whether she, at `her`, is beside it: only then do it and its houses cast. After `show`. */
    shade(her: Vector3): boolean { const beside = her.distanceTo(group.position) < BESIDE; boxes.castShadow = beside; houses.castShadow &&= beside; return beside; },
    /** `lift`: where the carrier is, 0 up and 1 down. `prop`: where a gag has what it moves. Hidden without a halt, or without a site under it. `flies`: she is in free flight, and the houses cast no shadow, a draw call less. */
    show(line: Line, halt: Halt | null, lift: number, prop = 0, flies = false): void {
      group.visible = !!halt?.site;
      const now = kits && halt?.site ? kits.of(halt.region) : null;
      kits?.light(now && now.region); houses.castShadow = !flies;
      if (!halt?.site) return;
      if (now !== kit || halt.s !== built?.s || halt.site !== built.site || halt.name !== built.name || halt.kind !== built.kind || halt.modelled !== built.modelled) { kit = now; build(line, halt); }
      const axis = placeAt(line, halt.s, AXIS);
      group.position.set(axis.x - origin.x, axis.z, origin.y - axis.y); group.rotation.set(0, yawOf(axis), 0);
      stir(drawn!, lift, prop);
    },
    /** Whether the buildings of a region stand there: the inn then goes without its wall of planks. */
    get housed() { return group.visible && !!kit; },
    dispose(): void { houses.geometry.dispose(); boxes.geometry.dispose(); board.geometry.dispose(); boxes.dispose(); wood.dispose(); },
  };
}
