// The tube she flies in: a translucent wall and its rings. It follows the turns of the line and needs nothing of the landscape.
import { BackSide, CylinderGeometry, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshBasicNodeMaterial, RingGeometry, type Node } from 'three/webgpu';
import { color, float, fract, fwidth, max, mix, positionGeometry, positionLocal, positionView, smoothstep, uniform, uv, vec3 } from 'three/tsl';
import { BANK, origin, REACH, yawOf, type Pose } from '../camera.ts';
import { U } from './materials.ts';
import type { View } from './scene.ts';

const RADIUS = 4.2, SIDES = 72; // metres: she flies 5.5 m above the highest thing under her, and the wall goes down 3.75 m: it touches nothing
const AXIS = [0.9, 0.45] as const; // metres right of her and above her: the camera is there, and must stay inside
/** Metres. `behind`: how far the tube goes behind her, past the camera. */
export const RINGS = { gap: 5, count: 16, behind: 7.5, width: 0.07 };
const LENGTH = RINGS.gap * (RINGS.count - 1);

/** Metres the rings have come towards her, less whole gaps. `speed` in km/h. */
export const scrolled = (phase: number, speed: number, seconds: number): number => (phase + speed / 3.6 * seconds) % RINGS.gap;

/** `calm`: the player asked for less motion, so the rings stand still. */
export function createTunnel(calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const group = new Group(), phase = uniform(0), bend = uniform(0), closed = uniform(1); // bend: radians per metre to the right. closed: 1 in the tunnel view, 0 over the landscape
  const ahead = positionLocal.z.negate(), near = max(positionView.z.negate(), 0.1); // metres ahead of her, and from the lens

  /** Vertex displacement: a parabola in place of the circle of the turn. */
  const bent = (d: Node<'float'>) => vec3(positionLocal.x.add(d.mul(d).mul(bend).mul(0.5)), positionLocal.y, positionLocal.x.mul(bend).mul(d).sub(d));
  const fade = smoothstep(LENGTH - RINGS.behind, (LENGTH - RINGS.behind) * 0.45, ahead);

  const glass = new MeshBasicNodeMaterial({ side: BackSide, transparent: true, depthWrite: false, fog: false });
  const height = positionGeometry.y.div(RADIUS), seam = fract(uv().x.mul(8)).sub(0.5).abs(), thin = fwidth(uv().x.mul(8));
  const lit = mix(color('#4a3a78'), color('#cbbff0'), height.mul(0.5).add(0.5)).mul(U.light.mul(0.75).add(0.25));
  const line = smoothstep(thin.mul(1.6), thin.mul(0.6), float(0.5).sub(seam));
  glass.positionNode = bent(ahead);
  glass.colorNode = mix(lit, color('#f1ebff'), line.mul(0.5));
  // Over the landscape the wall only shows at the edges of the picture, where it is close to the lens.
  glass.opacityNode = mix(float(1.5).div(near).min(0.34).add(line.mul(0.18)), float(0.72).add(line.mul(0.2)), closed).mul(fade);

  const hoop = new MeshBasicNodeMaterial({ side: DoubleSide, transparent: true, depthWrite: false, fog: false });
  hoop.positionNode = bent(ahead.sub(phase));
  hoop.colorNode = color('#f1ebff').mul(U.light.mul(0.5).add(0.5));
  hoop.opacityNode = fade.mul(0.8);

  const wall = new Mesh(new CylinderGeometry(RADIUS, RADIUS, LENGTH, SIDES, 12, true).rotateX(Math.PI / 2).translate(0, 0, RINGS.behind - LENGTH / 2), glass);
  const rings = new InstancedMesh(new RingGeometry(RADIUS - RINGS.width, RADIUS, SIDES), hoop, RINGS.count), place = new Matrix4(), turn = new Euler(0, 0, 0, 'YXZ');
  for (let i = 0; i < RINGS.count; i++) rings.setMatrixAt(i, place.makeTranslation(0, 0, RINGS.behind - i * RINGS.gap));
  // Drawn first among what is transparent: her wings are always in front of the wall behind them.
  for (const mesh of [wall, rings]) { mesh.frustumCulled = false; mesh.renderOrder = -1; mesh.position.set(AXIS[0], AXIS[1], 0); }
  group.add(wall, rings);

  return {
    group,
    get phase(): number { return phase.value; },
    get bend(): number { return bend.value; },
    /**
     * `speed`: km/h over the ground. `dt`: seconds since the last picture. The rings follow the time of the picture and not the clock of the
     * journey: a day played thirty times too fast would turn them into a flicker (choix de l'agent). In real time both are the same.
     */
    show(view: View, pose: Pose, speed: number, dt: number): void {
      group.visible = view !== 'vision';
      closed.value = view === 'tunnel' ? 1 : 0;
      if (!calm) phase.value = scrolled(phase.value, speed, dt);
      bend.value = -pose.bank / BANK / (2 * REACH); // back from her bank to the turn of the line
      group.position.set(pose.x - origin.x, pose.z, origin.y - pose.y);
      group.quaternion.setFromEuler(turn.set(pose.pitch, yawOf(pose), 0));
    },
    dispose(): void { for (const mesh of [wall, rings]) { mesh.geometry.dispose(); mesh.material.dispose(); } rings.dispose(); },
  };
}
