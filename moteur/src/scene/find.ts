// What waits by the road, or the place she comes back to in the free flight, which has no object but a column of light: an object of the catalogue on its spot, an emissive glow, and a ring of particles that no distance makes too small to touch.
import { Color, CylinderGeometry, Group, InstancedBufferAttribute, Mesh, MeshBasicNodeMaterial, MeshStandardMaterial, Sprite, SpriteNodeMaterial, Vector3, type Object3D, type PerspectiveCamera } from 'three/webgpu';
import { attribute, color, float, instanceIndex, positionLocal, select, sin, smoothstep, uniform, uv, vec3 } from 'three/tsl';
import type { Spot } from '../../../commun/line.ts';
import { disposeItem, loadItem } from '../bee/gear.ts';
import { mulberry32 } from '../build/ground.ts';
import { origin } from '../camera.ts';
import { U } from './materials.ts';

/** `item`: '' for the place to come back to. `taken`: the player touched it, and it flies to the bee. */
export type Waiting = { item: string; spot: Pick<Spot, 'x' | 'y' | 'z'> & { id?: string }; taken: boolean };
/** Pixels across: what a finger needs, and a little more (choix de l'agent). */
export const TOUCH = 56;

const SIZE = 2.6, HOVER = 0.5, RING = 2.1;      // metres: the object, the air under it, the radius of its ring
const HIGH = 60;                                // metres: the column, over the roofs
const PARTICLES = 29, GLOW = new Color('#ffb52e');
/** Metres from a spot up to the middle of its ring. */
export const AT = HOVER + SIZE / 2;
const CATCH = 0.9;                              // seconds, from its spot to her

/** `prepare`: compiles the object before it shows. `calm`: the player asked for less motion, so it neither turns nor twinkles. */
export function createFind(prepare: (root: Object3D) => Promise<void>, calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const group = new Group(), turning = new Group(), place = new Vector3(), seen = new Vector3(), radius = uniform(RING);

  // A particle system without any work for the processor, as the steam of her cup: each spark keeps its place on the ring, and breathes. The first one is the halo in the middle.
  const spark = new SpriteNodeMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: false }), seed = attribute<'vec4'>('seed', 'vec4');
  const breath = calm ? float(0.7) : sin(U.clock.mul(seed.w.mul(2).add(1.5)).add(seed.z.mul(6.283))).mul(0.5).add(0.5), away = radius.mul(seed.y.mul(0.12).add(0.94));
  const halo = instanceIndex.equal(0);
  spark.positionNode = select(halo, vec3(0), vec3(seed.x.cos().mul(away), seed.x.sin().mul(away), 0));
  spark.scaleNode = radius.mul(select(halo, float(2.2), breath.mul(0.14).add(0.14)));
  spark.colorNode = color('#ffe9a8');
  spark.opacityNode = smoothstep(0.5, 0.05, uv().sub(0.5).length()).mul(select(halo, breath.mul(0.12).add(0.33), breath.mul(0.6).add(0.4)));
  const ring = new Sprite(spark), random = mulberry32(11);
  ring.count = PARTICLES; ring.frustumCulled = false; ring.renderOrder = 2; // seen through the leaves: the object itself can be behind a branch
  ring.geometry = ring.geometry.clone().setAttribute('seed', new InstancedBufferAttribute(Float32Array.from({ length: PARTICLES * 4 }, (_, i) => (i % 4 ? random() : (i / 4 / PARTICLES) * 2 * Math.PI)), 4)) as typeof ring.geometry;
  // An open cylinder, alpha blended, that fades upwards. As wide as the ring looks, so that it is seen from the edge of the map.
  const light = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false }), column = new Mesh(new CylinderGeometry(0.6, 0.6, HIGH, 12, 1, true).translate(0, HIGH / 2, 0), light);
  light.colorNode = color('#ffd76a');
  light.opacityNode = positionLocal.y.div(HIGH).oneMinus().mul(0.4);
  group.add(turning, column, ring); // visible until the first `show`, so that the warm-up compiles the ring

  let item = '', object: Object3D | null = null, grown = 0, flown = 0;
  const glowing: MeshStandardMaterial[] = [];
  const drop = () => { if (object) disposeItem(object); object = null; glowing.length = 0; grown = flown = 0; };
  async function bring(wanted: string): Promise<void> {
    item = wanted; drop();
    if (!wanted) return;
    try {
      const found = await loadItem(wanted, true);
      await prepare(found);
      if (item !== wanted || object) { disposeItem(found); return; }
      found.traverse(o => { if (o instanceof Mesh) { const material = o.material as MeshStandardMaterial; material.emissive.copy(GLOW); glowing.push(material); } });
      turning.add(object = found);
    } catch (error) { console.warn(`${wanted} does not open`, error); } // its ring still shows, and can be touched
  }

  return {
    group,
    /** After the camera is placed. `bee`: where she is. `dt`: seconds since the last picture, 0 for a cut. */
    show(waiting: Waiting | undefined, visible: boolean, bee: Vector3, camera: PerspectiveCamera, dt: number): void {
      if ((waiting?.item ?? '') !== item) void bring(waiting?.item ?? '');
      group.visible = !!waiting && visible && flown < 1;
      if (!waiting) return;
      const { spot, taken } = waiting;
      grown = dt ? Math.min(1, grown + dt / 0.6) : 1;
      flown = taken ? Math.min(1, flown + dt / CATCH) : 0;
      const way = flown * flown * (3 - 2 * flown), size = (1 - (1 - grown) ** 3) * (1 - 0.9 * way);
      place.set(spot.x - origin.x, spot.z + AT, origin.y - spot.y).lerp(bee, way);
      group.position.copy(place);
      turning.scale.setScalar(SIZE * size);
      if (!calm) turning.rotation.y = U.clock.value * 0.9;
      for (const material of glowing) material.emissiveIntensity = calm ? 0.3 : 0.3 + 0.1 * Math.sin(U.clock.value * 3);
      const metresPerPixel = 2 * camera.position.distanceTo(place) * Math.tan((camera.fov * Math.PI) / 360) / Math.max(1, innerHeight);
      radius.value = Math.max(RING, (TOUCH / 2) * metresPerPixel) * size;
      ring.quaternion.copy(camera.quaternion);
      column.visible = !waiting.item;
      column.scale.set(radius.value / RING, 1, radius.value / RING);
    },
    /** Where it is on the page, in pixels, and how wide its ring looks. Null when it is not on the screen, or already flies to her. */
    at(camera: PerspectiveCamera): { x: number; y: number; size: number } | null {
      if (!group.visible || flown) return null;
      const far = camera.position.distanceTo(place), { x, y, z } = seen.copy(place).project(camera);
      if (z > 1 || Math.abs(x) > 1 || Math.abs(y) > 1) return null;
      return { x: (x + 1) / 2 * innerWidth, y: (1 - y) / 2 * innerHeight, size: Math.max(TOUCH, radius.value * innerHeight / far / Math.tan((camera.fov * Math.PI) / 360)) };
    },
    dispose(): void { item = ''; drop(); ring.geometry.dispose(); spark.dispose(); column.geometry.dispose(); light.dispose(); },
  };
}
