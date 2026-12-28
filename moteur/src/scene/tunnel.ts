// The tube she flies in: a translucent wall and its rings. It follows the turns of the line and needs nothing of the landscape.
import { BackSide, CylinderGeometry, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshBasicNodeMaterial, RingGeometry, type Node } from 'three/webgpu';
import { color, float, fract, fwidth, max, mix, positionGeometry, positionLocal, positionView, smoothstep, step, uniform, uv, vec3 } from 'three/tsl';
import { BANK, origin, REACH, yawOf, type Pose } from '../camera.ts';
import { smoothstep as fade } from '../build/ground.ts';
import { U } from './materials.ts';
import type { View } from './scene.ts';

const SIDES = 72;
export const RADIUS = 4.2; // metres: she flies 5.5 m above the highest thing under her, and the wall goes down 3.75 m: it touches nothing
export const MIDDLE = [0.9, 0.45] as const; // metres right of her and above her: the camera is there, and must stay inside
/** Metres. `behind`: how far the tube goes behind her, past the camera. */
export const RINGS = { gap: 5, count: 16, behind: 7.5, width: 0.07 };
const LENGTH = RINGS.gap * (RINGS.count - 1);

/** Where the wall has its door, in metres from her: how high it begins and ends, and how wide it is. */
export const HOLE = { low: -0.9, high: 1.5, width: 2.4 };
const NOWHERE = 1e6; // metres: no wall goes there
const WAVE = 11; // metres that its light reaches, on either side
const SET_BACK = 4 * RINGS.gap; // metres: whole gaps, so no ring is seen to jump
/**
 * While it stands at a station. `door`: metres ahead of the group where its hole is. `s`: metres of the line from the halt to the group, which hold the rings to the ground, at the same places around the door at every halt.
 * `set`: 1 when it reaches 20 m further back and both its ends fade. `wave`: metres ahead that the light of the rings has reached.
 * `out`: 1 when she is outside, and the wall is before her and the country: its glass clears.
 */
export type Held = { door: number; s: number; set: 0 | 1; wave: number | null; out: number };

/** The rings close to the lens come back while the light leaves the tube, before the act is over. */
const barred = (lit: number) => 1 - fade(35, 60, lit);

/** Metres the rings have come towards her, less whole gaps. `speed` in km/h. */
export const scrolled = (phase: number, speed: number, seconds: number): number => (phase + speed / 3.6 * seconds) % RINGS.gap;

/** `calm`: the player asked for less motion, so the rings stand still. */
export function createTunnel(calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const group = new Group(), phase = uniform(0), bend = uniform(0), closed = uniform(1), set = uniform(0), hole = uniform(NOWHERE), clear = uniform(0), wave = uniform(NOWHERE), aside = uniform(0); // bend: radians per metre to the right. aside: 1 while no ring may bar the picture. closed: 1 in the tunnel view, 0 over the landscape
  const ahead = positionLocal.z.negate(), near = max(positionView.z.negate(), 0.1); // metres ahead of her, and from the lens

  /** Vertex displacement: a parabola in place of the circle of the turn. */
  const bent = (d: Node<'float'>) => vec3(positionLocal.x.add(d.mul(d).mul(bend).mul(0.5)), positionLocal.y, positionLocal.x.mul(bend).mul(d).sub(d));
  const setBack = set.mul(SET_BACK), END = LENGTH - RINGS.behind;
  const ends = smoothstep(set.mul(-SET_BACK).add(END), mix(END * 0.45, 50 - SET_BACK, set), ahead)
    .mul(mix(1, smoothstep(-RINGS.behind - SET_BACK, 10 - RINGS.behind - SET_BACK, ahead), set));
  // A rectangular mask on the left of the wall, where its door is.
  const beside = step(HOLE.width / 2, ahead.sub(hole).abs()), over = step((HOLE.high - HOLE.low) / 2, positionLocal.y.sub((HOLE.high + HOLE.low) / 2 - MIDDLE[1]).abs()), whole = max(max(beside, over), step(0, positionLocal.x));

  const glass = new MeshBasicNodeMaterial({ side: BackSide, transparent: true, depthWrite: false, fog: false });
  const height = positionGeometry.y.div(RADIUS), seam = fract(uv().x.mul(8)).sub(0.5).abs(), thin = fwidth(uv().x.mul(8));
  const lit = mix(color('#4a3a78'), color('#cbbff0'), height.mul(0.5).add(0.5)).mul(U.light.mul(0.75).add(0.25));
  const line = smoothstep(thin.mul(1.6), thin.mul(0.6), float(0.5).sub(seam));
  // Emissive pulse: a honey light from ring to ring, that the glass around takes too. White would be lost against the sky.
  const HONEY = color('#ffd76a'), pulse = smoothstep(WAVE, 0, ahead.sub(wave).abs());
  glass.positionNode = bent(ahead.sub(setBack));
  glass.colorNode = mix(mix(lit, color('#f1ebff'), line.mul(0.5)), HONEY.mul(U.light.mul(0.7).add(0.3)), pulse.mul(smoothstep(4, 14, near))); // softer at night, or it would be a flash
  // Over the landscape the wall only shows at the edges of the picture, where it is close to the lens.
  glass.opacityNode = mix(float(1.5).div(near).min(0.34).add(line.mul(0.18)), float(0.72).add(line.mul(0.2)), closed).mul(ends).mul(whole).mul(clear.mul(0.8).oneMinus()).mul(pulse.mul(0.4).add(1));

  const hoop = new MeshBasicNodeMaterial({ side: DoubleSide, transparent: true, depthWrite: false, fog: false });
  hoop.positionNode = bent(ahead.sub(phase).sub(setBack));
  hoop.colorNode = mix(color('#f1ebff').mul(U.light.mul(0.5).add(0.5)), HONEY.mul(1.5), pulse);
  hoop.opacityNode = ends.mul(pulse.mul(0.2).add(0.8)).mul(mix(1, smoothstep(3, 9, near), aside));

  const wall = new Mesh(new CylinderGeometry(RADIUS, RADIUS, LENGTH, SIDES, 12, true).rotateX(Math.PI / 2).translate(0, 0, RINGS.behind - LENGTH / 2), glass);
  const rings = new InstancedMesh(new RingGeometry(RADIUS - RINGS.width, RADIUS, SIDES), hoop, RINGS.count), place = new Matrix4(), turn = new Euler(0, 0, 0, 'YXZ');
  for (let i = 0; i < RINGS.count; i++) rings.setMatrixAt(i, place.makeTranslation(0, 0, RINGS.behind - i * RINGS.gap));
  // Drawn first among what is transparent: her wings are always in front of the wall behind them.
  for (const mesh of [wall, rings]) { mesh.frustumCulled = false; mesh.renderOrder = -1; mesh.position.set(MIDDLE[0], MIDDLE[1], 0); }
  group.add(wall, rings);

  return {
    group,
    get phase(): number { return phase.value; },
    get bend(): number { return bend.value; },
    /** Metres ahead of the group. */
    get wave(): number { return wave.value; },
    /** 1 while the rings close to the lens fade. */
    get aside(): number { return aside.value; },
    get clear(): number { return clear.value; },
    /** Metres ahead of the group. */
    get hole(): number { return hole.value; },
    /**
     * `speed`: km/h over the ground. `dt`: seconds since the last picture. The rings follow the time of the picture and not the clock of the
     * journey: a day played thirty times too fast would turn them into a flicker (choix de l'agent). In real time both are the same. `held`: at a station they stand on the ground, whatever the speed.
     */
    show(view: View, pose: Pose, speed: number, dt: number, held?: Held): void {
      group.visible = view !== 'vision';
      closed.value = view === 'tunnel' ? 1 : 0;
      if (held && (held.set || !calm)) phase.value = (held.s % RINGS.gap + RINGS.gap) % RINGS.gap; else if (!calm) phase.value = scrolled(phase.value, speed, dt);
      group.userData.phase = phase.value; // read by scene.test.ts
      set.value = held?.set ?? 0; hole.value = held?.door ?? NOWHERE; clear.value = held?.out ?? 0; aside.value = held?.set || barred(held?.wave ?? NOWHERE); wave.value = held?.wave ?? NOWHERE;
      bend.value = -pose.bank / BANK / (2 * REACH); // back from her bank to the turn of the line
      group.position.set(pose.x - origin.x, pose.z, origin.y - pose.y);
      group.quaternion.setFromEuler(turn.set(pose.pitch, yawOf(pose), 0));
    },
    dispose(): void { for (const mesh of [wall, rings]) { mesh.geometry.dispose(); mesh.material.dispose(); } rings.dispose(); },
  };
}
