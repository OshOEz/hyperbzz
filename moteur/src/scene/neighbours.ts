// Who lives in the village: a neighbour who sweeps before her door. Smaller than the traveller, and drawn by code alone.
import { BoxGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshLambertNodeMaterial, OctahedronGeometry, SphereGeometry, type BufferGeometry, type Node } from 'three/webgpu';
import { attribute, cos, positionGeometry, select, sin, uniform, vec3 } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Line } from '../../../commun/line.ts';
import { AXIS } from '../acts/act.ts';
import { origin, yawOf } from '../camera.ts';
import { U } from './materials.ts';
import { placeAt, type Halt } from './station.ts';

export const HONEY = '#f2a52b';
const INK = '#241a2e', APRON = '#e6e1f1', WING = '#c3d7f0', WOOD = '#ab7343', STRAW = '#ffd76a';
type Limb = [x: number, y: number, z: number, share: number];
const STILL: Limb = [0, 0, 0, 0], SHOULDERS: Limb = [0, 0.58, 0, 0.3], HANDS: Limb = [0, 0.5, 0.27, 1], BROW: Limb = [0, 0.92, 0.06, -1];

/** One part, in its place. `limb`: the pivot it turns around, and its share of the gesture; a share under 0 is that of the greeting. `colour`: by the height of each face, for the bands. */
function part(geometry: BufferGeometry, colour: string | ((y: number) => string), limb = STILL): BufferGeometry {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry, { position } = flat.attributes, colours: number[] = [], limbs: number[] = [];
  for (let i = 0; i < position.count; i += 3) {
    const y = (position.getY(i) + position.getY(i + 1) + position.getY(i + 2)) / 3, { r, g, b } = new Color(typeof colour === 'string' ? colour : colour(y));
    for (let k = 0; k < 3; k++) { colours.push(r, g, b); limbs.push(...limb); }
  }
  for (const name of ['uv', 'normal']) flat.deleteAttribute(name); // the faces are flat, and their normals come from the picture
  return flat.setAttribute('color', new Float32BufferAttribute(colours, 3)).setAttribute('limb', new Float32BufferAttribute(limbs, 4));
}
const box = (w: number, h: number, d: number, x: number, y: number, z: number, lean = 0) => new BoxGeometry(w, h, d).rotateX(lean).translate(x, y, z);
const ball = (radius: number, around: number, up: number, [sx, sy, sz]: number[], x: number, y: number, z: number) => new SphereGeometry(radius, around, up).scale(sx, sy, sz).translate(x, y, z);

/** She faces +z, with her feet at the origin. `sweeps`: with her apron and her broom; without them her arms hang, and her wings are the only limb with a whole share, see rucher.ts. */
export const bodyOf = (sweeps: boolean): BufferGeometry => mergeGeometries([
  part(ball(0.2, 8, 7, [1, 1.05, 0.95], 0, 0.42, -0.03), y => (Math.floor((y - 0.21) / 0.0605) % 2 ? INK : HONEY)),
  part(ball(0.21, 8, 6, [1.08, 0.95, 1], 0, 0.78, 0.02), HONEY),
  ...[-1, 1].flatMap(side => [
    part(new OctahedronGeometry(0.055).scale(0.8, 1.25, 0.5).translate(side * 0.085, 0.79, 0.215), INK),
    part(box(0.022, 0.16, 0.022, side * 0.08, 0.99, 0.06), INK, BROW), part(new OctahedronGeometry(0.035).translate(side * 0.08, 1.065, 0.06), HONEY, BROW),
    part(box(0.09, 0.24, 0.1, side * 0.1, 0.12, 0), INK),
    part(sweeps ? box(0.07, 0.07, 0.32, side * 0.15, 0.53, 0.14, 0.15) : box(0.07, 0.07, 0.26, side * 0.19, 0.47, 0.06, 1.1), INK, SHOULDERS),
    part(new OctahedronGeometry(0.2).scale(1, 0.62, 0.12).rotateY(side * 0.5).translate(side * 0.24, 0.62, -0.17), WING, sweeps ? STILL : HANDS),
  ]),
  ...(sweeps ? [part(box(0.27, 0.27, 0.03, 0, 0.4, 0.175), APRON), part(box(0.035, 0.85, 0.035, 0, 0.54, 0.29), WOOD, HANDS), part(box(0.26, 0.16, 0.09, 0, 0.08, 0.29), STRAW, HANDS)] : []),
])!;
const SPOT = { right: 0.75, behind: 0.95, turn: 0.95 }; // metres from the middle of the first floor, beside its door; radians: half towards the inn, half sideways, so that the broom is seen to go

/** `calm`: the player asked for less motion, so she holds her broom. */
export function createNeighbours(calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const group = new Group(), cloth = new MeshLambertNodeMaterial({ flatShading: true, vertexColors: true }), greets = uniform(0); // 1 once the carrier is nearly down
  // Vertex displacement by limb: each part turns around its own pivot, on the graphics card.
  const limb = attribute<'vec4'>('limb', 'vec4'), swing = calm ? limb.w.mul(0) : sin(U.clock.mul(3.2)).mul(0.42).mul(limb.w), droop = greets.oneMinus().mul(limb.w).mul(-0.9);
  const about = (p: Node<'vec3'>, angle: Node<'float'>) => vec3(p.x, p.y.mul(cos(angle)).sub(p.z.mul(sin(angle))), p.y.mul(sin(angle)).add(p.z.mul(cos(angle)))); // around x
  cloth.positionNode = about(positionGeometry.sub(limb.xyz), select(limb.w.lessThan(0), droop, swing)).add(limb.xyz);
  const her = Object.assign(new Mesh(bodyOf(true), cloth), { castShadow: true, receiveShadow: true, frustumCulled: false });
  her.position.set(SPOT.right, 0, SPOT.behind); her.rotation.y = SPOT.turn;
  group.add(her); // shortcut: one alone, in her own mesh; the second one wants an attribute for each instance, as the steam of the terrace
  return {
    group,
    show(line: Line, halt: Halt | null, lift: number): void {
      const home = halt?.site?.homes[0];
      group.visible = !!home;
      if (!halt || !home) return;
      const at = placeAt(line, halt.s, home.at); // modelled, on the ground under that floor. shortcut: `air` stops at the water, so a modelled halt over a river wants a place of its own for her
      group.position.set(at.x - origin.x, at.z - (halt.modelled ? home.air : 0), origin.y - at.y); group.rotation.set(0, yawOf(placeAt(line, halt.s, AXIS)), 0); // as the floor, see village.ts
      greets.value = Math.min(1, Math.max(0, (lift - 0.8) / 0.15));
    },
    dispose(): void { her.geometry.dispose(); cloth.dispose(); },
  };
}
