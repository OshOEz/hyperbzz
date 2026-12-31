// The terrace where she waits, drawn by code until the real chalet has a 3D model: that model replaces this file, and nothing else.
// An original drawing. Local axes: x to the right of the line, y up, z behind her; she sits at the origin. It hangs under the tube, on its left.
import {
  BoxGeometry, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, MeshBasicNodeMaterial, MeshLambertNodeMaterial,
  Quaternion, Sprite, SpriteNodeMaterial, TorusGeometry, Vector3, type BufferGeometry,
} from 'three/webgpu';
import { attribute, color, float, fract, mix, sin, smoothstep, uniform, uv, vec3 } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CHAIR as SITS, SEATED } from '../acts/act.ts';
import { mulberry32 } from '../build/ground.ts';
import { origin, yawOf, type Pose } from '../camera.ts';
import { U } from './materials.ts';

/** A plank: its middle and its size in metres, and how far it turns around z, in radians. */
export type Box = [x: number, y: number, z: number, width: number, height: number, depth: number, colour: string, tilt?: number];
const FLOOR = -SITS, SEAT = -0.78; // metres from her place: what she sits on is where her poses put the ground
export const WOOD = ['#c08a55', '#b57d4a', '#ab7343'], DARK = '#7a5236', ROOF = ['#6d5a8c', '#7d6a9c'];
const WALL = ['#e6d3b1', '#dcc7a2'];
const LEFT = -1.95, RIGHT = 1.65, AHEAD = -3.3, BACK = 1.5; // the edges of the floor
const HIND = -0.34, TABLE = { x: 1.08, y: FLOOR + 0.78, z: 0.02 };

/** Her seat and its four legs. She faces the view, so its back legs are the furthest ahead. */
const CHAIR: Box[] = [[0, SEAT - 0.04, -0.05, 0.8, 0.08, 0.72, WOOD[1]], ...[-0.32, 0.32].flatMap(x => [HIND, 0.24].map((z): Box => [x, (FLOOR + SEAT) / 2 - 0.04, z, 0.07, SEAT - FLOOR - 0.08, 0.07, DARK]))];

/** From the beam of the eaves to the wall of the tube. */
const STAYS = [AHEAD + 0.15, BACK - 0.15].map((z): Box => [2.775, 1.6, z, 3.7, 0.06, 0.06, DARK, 0.163]);

/** The chalet: what a modelled halt goes without. shortcut: in the air, the wires of kinds/air.ts hang from its eaves; a village of ours there wants a kind that stands. */
/** Its wall, on the side away from the view, with its door and its window: what the inn of a region takes the place of, see scene/kits.ts. */
const SIDE: Box[] = [
  ...Array.from({ length: 8 }, (_, i): Box => [LEFT, FLOOR + 0.19 + i * 0.38, (AHEAD + BACK) / 2, 0.1, 0.38, BACK - AHEAD, WALL[i % 2]]),
  [LEFT + 0.07, FLOOR + 0.98, -0.5, 0.05, 1.96, 0.86, DARK],
  [LEFT + 0.07, FLOOR + 1.45, -2.1, 0.05, 1.12, 1.22, DARK],
];
const CHALET: Box[] = [
  // The eaves over her, on a post ahead and a brace on the wall: a post on this side would hide her.
  ...Array.from({ length: 7 }, (_, i): Box => [LEFT + 0.2 + i * 0.44, 1.83 - i * 0.075, (AHEAD + BACK) / 2, 0.47, 0.05, BACK - AHEAD + 0.3, ROOF[i % 2], -0.17]),
  [0.95, (FLOOR + 1.3) / 2, AHEAD + 0.15, 0.1, 1.3 - FLOOR, 0.1, DARK],
  [LEFT + 0.55, 1.2, BACK - 0.1, 1.4, 0.09, 0.09, DARK, 0.75],
  [0.95, 1.3, (AHEAD + BACK) / 2, 0.1, 0.12, BACK - AHEAD, DARK],
];

function* boards(): Generator<Box> {
  const planks = 16, step = (BACK - AHEAD) / planks;
  for (let i = 0; i < planks; i++) yield [(LEFT + RIGHT) / 2, FLOOR - 0.03, AHEAD + (i + 0.5) * step, RIGHT - LEFT, 0.06, step - 0.025, WOOD[(i * 7) % 3]];
  for (const x of [LEFT + 0.1, RIGHT - 0.1]) yield [x, FLOOR - 0.13, (AHEAD + BACK) / 2, 0.12, 0.14, BACK - AHEAD, DARK];
  yield* STAYS;
  yield* SIDE;
  yield* CHALET;
  // A rail on the side of the view, ahead of her only.
  for (const z of [AHEAD + 0.1, -2.35, -1.45]) yield [RIGHT - 0.06, FLOOR + 0.42, z, 0.07, 0.84, 0.07, DARK];
  for (const y of [0.42, 0.84]) yield [RIGHT - 0.06, FLOOR + y, (AHEAD - 1.4) / 2, 0.06, 0.07, -1.4 - AHEAD, WOOD[0]];
  // Her seat, and the table.
  yield* CHAIR;
  for (const [i, x] of [-0.2, 0, 0.2].entries()) yield [TABLE.x + x, TABLE.y - 0.025, TABLE.z, 0.19, 0.05, 0.6, WOOD[i]];
  yield [TABLE.x, (FLOOR + TABLE.y) / 2 - 0.03, TABLE.z, 0.09, TABLE.y - FLOOR - 0.05, 0.09, DARK];
}

const at = new Matrix4(), turn = new Quaternion(), upright = new Vector3(0, 0, 1);
export const setBox = (boxes: InstancedMesh, i: number, [x, y, z, w, h, d, , tilt = 0]: Box): void => { boxes.setMatrixAt(i, at.compose(new Vector3(x, y, z), turn.setFromAxisAngle(upright, tilt), new Vector3(w, h, d))); };
/** Planks in one draw call, each with its own colour. */
export function joinery(list: Box[], wood: MeshLambertNodeMaterial): InstancedMesh {
  const boxes = new InstancedMesh(new BoxGeometry(1, 1, 1), wood, list.length);
  list.forEach((box, i) => { setBox(boxes, i, box); boxes.setColorAt(i, new Color(box[6])); });
  return boxes;
}

/** A full cup with its handle. Its bottom is at the origin. */
function cupShape(): BufferGeometry {
  const paint = (geometry: BufferGeometry, colour: string) => {
    const { r, g, b } = new Color(colour), { count } = geometry.attributes.position;
    return geometry.setAttribute('color', new InstancedBufferAttribute(Float32Array.from({ length: count * 3 }, (_, i) => [r, g, b][i % 3]), 3)).toNonIndexed();
  };
  const side = new CylinderGeometry(0.095, 0.07, 0.13, 12, 1, true).translate(0, 0.065, 0), disc = (height: number, radius: number) => new CircleGeometry(radius, 12).rotateX(-Math.PI / 2).translate(0, height, 0);
  return mergeGeometries([paint(side, '#fff6e2'), paint(new TorusGeometry(0.04, 0.012, 5, 8).translate(0.115, 0.07, 0), '#fff6e2'), paint(disc(0.004, 0.07), '#fff6e2'), paint(disc(0.11, 0.09), '#5a3620')]);
}

const WISPS = 14; // of steam
const PASS = 0.5; // seconds (choix de l'agent)
/** `calm`: the player asked for less motion, so the steam does not drift. */
export function createTerrace(calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const group = new Group(), wood = new MeshLambertNodeMaterial({ flatShading: true }), china = new MeshLambertNodeMaterial({ flatShading: true, vertexColors: true, side: DoubleSide });
  const planks = [...boards()], boxes = joinery(planks, wood), chair = planks.indexOf(CHAIR[0]), foot = new Vector3(0, FLOOR, HIND), tip = new Matrix4();
  const settled = CHAIR.map((_, i) => { const box = new Matrix4(); boxes.getMatrixAt(chair + i, box); return box; });
  const seen = new Map([[STAYS, true], [SIDE, true], [CHALET, true]]);
  let tipped = 0;

  // The panes: the sky by day, a lamp behind them at night.
  const pane = new MeshBasicNodeMaterial();
  pane.colorNode = mix(color('#ffd76a'), color('#9fb6d6').mul(U.light), smoothstep(0.35, 0.7, U.light));
  const window = new Mesh(mergeGeometries([-2.37, -1.83].flatMap(z => [1.19, 1.71].map(y => new BoxGeometry(0.02, 0.46, 0.48).translate(LEFT + 0.1, FLOOR + y, z)))), pane);

  for (const mesh of [boxes, window]) { mesh.castShadow = mesh !== window; mesh.receiveShadow = true; mesh.frustumCulled = false; group.add(mesh); }

  /** The cup she holds. The bee carries it, and shows it when she drinks. */
  const cup = new Mesh(cupShape().rotateY(Math.PI), china); // the handle on the side of her hand, clear of her face
  cup.name = 'cup'; cup.castShadow = true; cup.frustumCulled = false;

  /** The same cup, that waits on the table when her hands are empty. Without a shadow: a draw call less. */
  const stood = Object.assign(new Mesh(cup.geometry, china), { name: 'cup', frustumCulled: false });
  const spot = new Vector3(TABLE.x - 0.12, TABLE.y, TABLE.z + 0.1), hand = new Vector3();
  stood.position.copy(spot); group.add(stood);
  let held = 0; // 1 in her hand, 0 on the table

  // Steam: a particle system without any work for the processor. Each wisp rises from the cup, spreads and fades, then starts again.
  const vapour = new SpriteNodeMaterial({ transparent: true, depthWrite: false }), seed = attribute<'vec4'>('seed', 'vec4'), mouth = uniform(new Vector3());
  const age = fract((calm ? float(0) : U.clock.mul(0.3)).add(seed.x)), sway = (k: number) => sin(age.mul(5).add(seed.w.mul(k))).mul(age).mul(0.09);
  vapour.positionNode = mouth.add(vec3(seed.y.sub(0.5).mul(0.08).add(sway(6)), age.mul(0.5), seed.z.sub(0.5).mul(0.08).add(sway(9))));
  vapour.scaleNode = age.mul(0.16).add(0.05);
  vapour.colorNode = color('#ffffff').mul(U.light.mul(0.6).add(0.4));
  vapour.opacityNode = smoothstep(0.5, 0.1, uv().sub(0.5).length()).mul(smoothstep(0, 0.12, age)).mul(age.oneMinus()).mul(0.38);
  const steam = new Sprite(vapour);
  steam.count = WISPS; steam.frustumCulled = false;
  steam.geometry = steam.geometry.clone().setAttribute('seed', new InstancedBufferAttribute(Float32Array.from({ length: WISPS * 4 }, mulberry32(7)), 4)) as typeof steam.geometry;

  return {
    group, cup, steam,
    /** After the bee: the steam follows her cup. `at`: where she sits, null when there is no inn to see. `holds`: her cup is for her hand; it goes there, or back to the table, in PASS seconds. `tilt`: radians that her chair tips backwards. `dt`: 0 for a cut. `hung`: false on the ground, where no stay holds it. `chalet`: false at a modelled halt; the stays go with its eaves. `wall`: false where a building of the region stands behind her. `flies`: she is in free flight, so no shadow and no cup on the table, two draw calls less where the budget is short. */
    show(at: Pose | null, holds: boolean, tilt = 0, dt = 0, hung = true, chalet = true, flies = false, wall = chalet): void {
      held = !at || !dt || calm ? Number(holds) : Math.min(1, Math.max(0, held + (holds ? dt : -dt) / PASS));
      const steaming = held === 1;
      group.visible = !!at;
      steam.visible = !!at && steaming;
      stood.visible = !steaming && !flies;
      boxes.castShadow = !flies;
      if (!at) return;
      window.visible = wall;
      for (const [part, shown] of [[STAYS, hung && chalet], [SIDE, wall], [CHALET, chalet]] as const) if (shown !== seen.get(part)) {
        seen.set(part, shown);
        const first = planks.indexOf(part[0]);
        part.forEach((box, i) => { if (shown) setBox(boxes, first + i, box); else boxes.setMatrixAt(first + i, new Matrix4().makeScale(0, 0, 0)); });
        boxes.instanceMatrix.needsUpdate = true;
      }
      if (tilt !== tipped) {
        tipped = tilt;
        // Around the feet of its back legs.
        tip.makeTranslation(foot).multiply(new Matrix4().makeRotationX(-tilt)).multiply(new Matrix4().makeTranslation(0, -foot.y, -foot.z));
        settled.forEach((box, i) => boxes.setMatrixAt(chair + i, tilt ? new Matrix4().multiplyMatrices(tip, box) : box));
        boxes.instanceMatrix.needsUpdate = true;
      }
      group.position.set(at.x - origin.x, at.z, origin.y - at.y);
      group.rotation.set(0, yawOf(at), 0);
      if (steaming) { cup.localToWorld(mouth.value.set(0, 0.12, 0)); return; }
      cup.visible = false;
      const near = Math.min(1, held / 0.6), k = near * near * (3 - 2 * near); // it goes with her hand, then it is in the air for 0.3 s: her arm is shorter than the way to the table
      stood.position.lerpVectors(spot, group.worldToLocal(cup.localToWorld(hand.set(0, 0, 0))), k).y += 0.5 * k * (1 - k);
      stood.rotation.y = (SEATED - Math.PI) * k;
    },
    dispose(): void {
      for (const mesh of [boxes, window, cup]) mesh.geometry.dispose();
      boxes.dispose(); steam.geometry.dispose();
      for (const material of [wood, china, pane, vapour]) material.dispose();
    },
  };
}
