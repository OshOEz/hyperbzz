// Rain and snow: a particle system without any work for the processor. Nothing is drawn while nothing falls.
import { Euler, Group, InstancedBufferAttribute, Sprite, SpriteNodeMaterial, Vector2, Vector3, type Node } from 'three/webgpu';
import { atan, attribute, cameraViewMatrix, color, dot, float, fract, length, mix, sin, smoothstep, uniform, uv, varying, vec2, vec3, vec4 } from 'three/tsl';
import { mulberry32 } from '../build/ground.ts';
import { yawOf, type Pose } from '../camera.ts';
import { DROPS, U, aloft } from './materials.ts';
import type { View } from './scene.ts';

/** `side` and `height`: metres of the box around the eye; the side divides the lattice of the floating origin (camera.ts). `fall`: m/s. */
type Kind = { side: number; height: number; fall: number };
const RAIN: Kind = { side: 30, height: 15, fall: 9 }, SNOW: Kind = { side: 24, height: 12, fall: 1.2 };
const TUBE = 4.4; // metres from its axis: nothing falls inside the tube she flies in

export function createPrecipitation() {
  const group = new Group(), axis = uniform(new Vector3()), dry = uniform(0), forward = new Vector3(), turn = new Euler(0, 0, 0, 'YXZ');
  const seeds = Float32Array.from({ length: DROPS * 4 }, mulberry32(11)), seed = attribute<'vec4'>('seed', 'vec4');

  /** `sway`: metres a flake swings around its way down. */
  function particles({ side, height: tall, fall }: Kind, sway: Node<'vec2'>) {
    const fallen = uniform(0), slant = uniform(new Vector2()), box = vec2(side), material = new SpriteNodeMaterial({ transparent: true, depthWrite: false });
    // Each one comes down along a line that leans with the wind, inside a box that wraps around the eye: no wind × time, which would send them flying when the wind changes.
    const height = fract(seed.y.sub(fallen).sub(U.eye.y.div(tall))).sub(0.5).mul(tall);
    const beside = fract(seed.xz.add(sway.sub(slant.mul(height.add(U.eye.y))).sub(U.eye.xz).div(box))).sub(0.5).mul(box), from = vec3(beside.x, height, beside.y); // metres from the eye
    const inside = length(from.sub(axis.mul(dot(from, axis)))); // from the lens, or from the axis of the tube when there is one
    material.positionNode = from.add(U.eye);
    // They fade in at the edge of the box and out next to the lens.
    const seen = varying(smoothstep(side / 2, side * 0.3, length(from.xz)).mul(smoothstep(dry, dry.add(1.5), inside)));
    const sprite = new Sprite(material);
    sprite.count = DROPS; sprite.frustumCulled = false;
    sprite.geometry = sprite.geometry.clone().setAttribute('seed', new InstancedBufferAttribute(seeds, 4)) as typeof sprite.geometry;
    group.add(sprite);
    return {
      material, from, slant, seen,
      /** `count`: how many fall. `wind`: m/s. */
      show(count: number, seconds: number, wind: number): void {
        sprite.visible = count > 0; sprite.count = count;
        fallen.value = (seconds * fall / tall) % 1;
        slant.value.copy(U.windDir.value).multiplyScalar(wind / fall);
      },
      dispose(): void { sprite.geometry.dispose(); material.dispose(); },
    };
  }

  // Velocity-aligned billboards: each streak lies along its fall as the view sees it.
  const rain = particles(RAIN, vec2(0));
  const at = cameraViewMatrix.mul(vec4(rain.from.add(U.eye), 1)).xyz, way = cameraViewMatrix.mul(vec4(rain.slant.x, -1, rain.slant.y, 0)).xyz, drawn = at.xy.mul(way.z).sub(way.xy.mul(at.z));
  rain.material.rotationNode = atan(drawn.x.negate(), drawn.y);
  rain.material.scaleNode = vec2(length(rain.from).mul(0.0016).add(0.003), 0.6); // as thin on screen near and far
  rain.material.colorNode = mix(U.haze, color('#ffffff'), 0.45).mul(U.light.mul(0.7).add(0.3));
  rain.material.opacityNode = smoothstep(0.5, 0.1, uv().y.sub(0.5).abs()).mul(rain.seen).mul(0.5);

  const swing = (rate: number, spread: number) => sin(U.bob.mul(rate).add(seed.w.mul(spread))).mul(0.45);
  const snow = particles(SNOW, vec2(swing(0.9, 40), swing(0.7, 90)));
  snow.material.scaleNode = seed.w.mul(0.06).add(0.05);
  snow.material.colorNode = color('#ffffff').mul(U.light.mul(0.8).add(0.2));
  snow.material.opacityNode = smoothstep(0.5, 0.25, uv().sub(0.5).length()).mul(snow.seen).mul(float(0.9));

  return {
    group,
    /** After setAir. `t`: the instant of the air, in milliseconds since 1970. `windSpeed`: km/h. In the tunnel view nothing falls: the tube shelters her (choix de l'agent). */
    show(view: View, pose: Pose, t: number, windSpeed: number): void {
      const open = view !== 'tunnel', tube = view === 'vision-tube';
      if (tube) axis.value.copy(forward.set(0, 0, -1).applyEuler(turn.set(pose.pitch, yawOf(pose), 0))); else axis.value.setScalar(0);
      dry.value = tube ? TUBE : 0.8;
      rain.show(open ? aloft.rain : 0, t / 1000, windSpeed / 3.6);
      snow.show(open ? aloft.snow : 0, t / 1000, windSpeed / 3.6);
    },
    dispose(): void { rain.dispose(); snow.dispose(); },
  };
}
