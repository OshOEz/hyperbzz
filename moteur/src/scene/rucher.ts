// « Le petit Rucher », where the arrived bees of the player live: a deck on stilts under the end of the line, in the woods and the straw of the villages. The bees are those of the villages, instanced.
import { Color, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshLambertNodeMaterial, PlaneGeometry, Quaternion, Vector3, type Material, type Object3D } from 'three/webgpu';
import { attribute, float, instanceIndex, mix, positionGeometry, positionLocal, select, sin, step, uniform, uniformArray, vec3 } from 'three/tsl';
import type { Floor } from '../../../commun/kinds.ts';
import { GUESTS } from '../../../commun/plateau.ts';
import type { Coat } from '../../../commun/towns.ts';
import { anchorOf, disposeItem, loadMounted, SIZE } from '../bee/gear.ts';
import { mulberry32 } from '../build/ground.ts';
import { origin, yawOf } from '../camera.ts';
import { emblemOf } from './emblems/index.ts';
import { STILTS } from './kinds/stilts.ts';
import { U } from './materials.ts';
import { HONEY, bodyOf } from './neighbours.ts';
import { INK, bar, home } from './planks.ts';
import { ON_BOARD, cutOut } from './station.ts';
import { DARK, WOOD, joinery, type Box } from './terrace.ts';

/** The middle of its deck, in Lambert-93: 17 m ahead of where the free flight starts and 5.2 m lower, over the edge of the plateau. `heading`: that of the start, so that its front faces who comes out, and the mill stands beside it, 7 degrees to the right. */
export const RUCHER = { x: 936_790.5, y: 6_309_731.9, z: 580.2, heading: 346.6 };
/** Metres from her, further than which it is not drawn: it would be a few pixels high (choix de l'agent). */
const SEEN = 160;
export const seesRucher = ({ x, y }: { x: number; y: number }): boolean => Math.hypot(x - RUCHER.x, y - RUCHER.y) < SEEN;
/** What it adds to a picture, shadows included, with five bees who all wear the heaviest object there is. A test holds it to the real meshes. */
export const RUCHER_COST = { calls: 5 + GUESTS, triangles: 11_000 };

const AIR = 2; // metres, from the deck to the feet of its posts, in the ground
const SIGN = { x: 0.55, y: 1.95, z: -1.5, width: 1.95, height: 1.3 };
/** Every box, around the middle of the deck: x right, y up, z towards who comes. */
export function* piecesOfRucher(): Generator<Box> {
  const floor: Floor = { at: [0, 0, 0], air: AIR };
  for (let i = 0; i < 6; i++) yield [0, -0.06, -2 + i * 0.8, 8.6, 0.1, 0.775, WOOD[i % 3]];
  yield* STILTS.under(floor, [-4, 4, -2.1, 2.1]);
  for (const z of [-2.1, 2.1]) for (const way of [-1, 1]) yield bar(way * 4, -4, way * 1.4, -0.15, z, 0.14, DARK);
  yield* home({ at: [-2.6, 0.06, 0.75], air: AIR }, mulberry32(4));
  for (const [x, y, z, ...rest] of emblemOf()) yield [x + 3, y, z - 1.1, ...rest];
  for (const way of [-1, 1]) yield [SIGN.x + way * 0.85, 1.25, SIGN.z - 0.08, 0.1, 2.5, 0.08, DARK];
  yield [SIGN.x, SIGN.y, SIGN.z - 0.035, SIGN.width + 0.12, SIGN.height + 0.12, 0.05, INK];
  // The bench, under the sign.
  yield [SIGN.x, 0.5, -1, 1.9, 0.08, 0.5, WOOD[1]];
  for (const way of [-1, 1]) yield [SIGN.x + way * 0.75, 0.23, -1, 0.1, 0.46, 0.4, DARK];
}

/** Where each of them stands, and which way she looks: radians from the front, to her left. The first one flies as soon as there are two. */
const SPOTS = [[0.4, 1.1, 0], [-1, 1.4, 0.35], [1.75, 0.9, -0.3], [3.2, 1.3, -0.5], [-2.9, 1.5, 0.3]];
const LOOP = { x: 1.4, y: 2.9, z: 0.3, radius: 1.5, seconds: 7 }; // metres, around a place over the deck
const TALL = 1.35; // of a bee of the villages: these ones are as tall as the traveller
/** Which object shows the most, and where it goes on a small bee: from her feet, in heights of hers. What goes on both hands, on two feet, under them or on her sting stays in her bag (choix de l'agent). */
const WORN: Record<string, [x: number, y: number, z: number]> = { head: [0, 0.98, 0.02], back: [0, 0.52, -0.2], torso: [0, 0.46, -0.02], waist: [0, 0.38, -0.02], neck: [0, 0.6, 0], face: [0, 0.76, 0.22], handR: [-0.17, 0.4, 0.16], handL: [0.17, 0.4, 0.16], ears: [0, 0.79, 0.03] };
/** One of the bees there: what she wears, and the coat of her town. */
export type Guest = { outfit: string[]; coat?: Coat };
/** Her fur there: the lighter of her two colours, or her dark eyes would be lost in it (choix de l'agent). */
export const furOf = ({ fur, bands }: Pick<Coat, 'fur' | 'bands'> = { fur: HONEY, bands: INK }): Color => { const [a, b] = [new Color(fur), new Color(bands)]; return a.g > b.g ? a : b; };
export const shownOf = (outfit: string[]): string | undefined => Object.keys(WORN).map(name => outfit.find(id => anchorOf(id) === name)).find(Boolean);

/** Her place at an instant. She breathes, and looks to one side, waits, and looks to the other. `flies`: she goes round instead. */
export function guestAt(i: number, clock: number, flies: boolean, into = new Matrix4()): Matrix4 {
  const [x, z, yaw] = SPOTS[i], at = clock + i * 2.7;
  if (flies) {
    const angle = at / LOOP.seconds * 2 * Math.PI, place = new Vector3(LOOP.x + Math.cos(angle) * LOOP.radius, LOOP.y + 0.25 * Math.sin(2 * angle), LOOP.z + Math.sin(angle) * LOOP.radius);
    return into.compose(place, new Quaternion().setFromEuler(new Euler(0.35, -angle, 0.25, 'YXZ')), new Vector3(TALL, TALL, TALL));
  }
  const look = 0.55 * Math.tanh(3 * Math.sin(at * 0.7)), breath = 0.018 * Math.sin(at * 2.4);
  return into.compose(new Vector3(x, 0, z), new Quaternion().setFromEuler(new Euler(0, yaw + look, 0)), new Vector3(TALL * (1 - breath / 2), TALL * (1 + breath), TALL * (1 - breath / 2)));
}

/** `paper`: what is written, that of the station. `prepare`: compiles an object before it shows. `calm`: the player asked for less motion, so they stand still. */
export function createRucher(paper: Material, prepare: (root: Object3D) => Promise<void>, calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const group = new Group(), wood = new MeshLambertNodeMaterial({ flatShading: true }), cloth = new MeshLambertNodeMaterial({ flatShading: true }), flaps = uniform(0);
  const boxes = joinery([...piecesOfRucher()], wood), sign = new Mesh(cutOut(new PlaneGeometry(SIGN.width, SIGN.height), ON_BOARD.rucher).translate(SIGN.x, SIGN.y, SIGN.z), paper), bees = new InstancedMesh(bodyOf(false), cloth, GUESTS);
  // Vertex displacement: the wings of the one who flies go up and down, by how far each corner is from her back.
  const wing = step(0.9, attribute<'vec4'>('limb', 'vec4').w).mul(positionGeometry.x.abs().sub(0.1)), beats = select(instanceIndex.equal(0), flaps, float(0));
  cloth.positionNode = positionLocal.add(vec3(0, sin(U.clock.mul(47)).mul(wing).mul(beats).mul(0.9), 0));
  // Each one has the colour of her town where the model has honey, the one warm colour it has. Her bands and her wings stay.
  const furs = Array.from({ length: GUESTS }, () => new Color(HONEY)), drawn = attribute<'vec3'>('color', 'vec3');
  cloth.colorNode = mix(drawn, uniformArray<'color'>(furs, 'color').element(instanceIndex), step(0.3, drawn.r.sub(drawn.b)));
  boxes.castShadow = boxes.receiveShadow = bees.castShadow = bees.receiveShadow = true; bees.frustumCulled = false; // her loop
  group.add(boxes, sign, bees); // visible until the first `show`, so that the warm-up compiles them
  group.rotation.y = yawOf({ ...RUCHER, pitch: 0, bank: 0 });
  const mounts: Group[] = Array.from({ length: GUESTS }, () => Object.assign(new Group(), { matrixAutoUpdate: false }));
  group.add(...mounts);
  for (let i = 0; i < GUESTS; i++) bees.setMatrixAt(i, guestAt(i, 0, false));

  let here: Guest[] | null = null;
  const drop = () => { for (const mount of mounts) for (const item of [...mount.children]) disposeItem(item); };
  /** Hangs what shows the most of an outfit, once it has come. Her shadow is enough for it: a draw call less for each. */
  async function dress(i: number, id: string, guests: Guest[]): Promise<void> {
    try {
      const item = await loadMounted(id), holder = new Group().add(item);
      holder.position.fromArray(WORN[anchorOf(id)!]); holder.scale.setScalar(SIZE);
      holder.traverse(o => { o.castShadow = false; });
      await prepare(holder);
      if (here === guests) mounts[i].add(holder); else disposeItem(holder);
    } catch (error) { console.warn(`${id} does not open`, error); } // she goes without it
  }
  return {
    group,
    /** `guests`: the bees there; the same list as long as they are the same. `visible`: the landscape shows, and it is near enough. */
    show(guests: Guest[], visible: boolean): void {
      group.visible = visible;
      if (!visible) return;
      group.position.set(RUCHER.x - origin.x, RUCHER.z, origin.y - RUCHER.y);
      if (here !== guests) {
        drop(); here = guests; bees.count = guests.length; bees.visible = guests.length > 0;
        guests.forEach(({ outfit, coat }, i) => { furs[i].copy(furOf(coat)); const id = shownOf(outfit); if (id) void dress(i, id, guests); });
      }
      const flies = !calm && guests.length > 1;
      flaps.value = Number(flies);
      guests.forEach((_, i) => { guestAt(i, calm ? 0 : U.clock.value, flies && !i, mounts[i].matrix); mounts[i].matrixWorldNeedsUpdate = true; bees.setMatrixAt(i, mounts[i].matrix); });
      bees.instanceMatrix.needsUpdate = true;
    },
    dispose(): void { here = null; drop(); boxes.geometry.dispose(); sign.geometry.dispose(); bees.geometry.dispose(); boxes.dispose(); bees.dispose(); wood.dispose(); cloth.dispose(); },
  };
}
