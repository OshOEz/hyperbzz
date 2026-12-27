// Sun, sky, clouds and pollen: everything above the ground that is weather or light, not landscape.
import { Color, DirectionalLight, Euler, Group, HemisphereLight, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, Quaternion, Sprite, Vector3, type PerspectiveCamera, type SpriteNodeMaterial } from 'three/webgpu';
import { clamp, hash, lerp, mulberry32, smoothstep } from '../build/ground.ts';
import { cloudShape } from '../build/trees.ts';
import { origin } from '../camera.ts';
import { CLOUD_SPEED, U, life, type Materials } from './materials.ts';

type Row = [elevation: number, zenith: string, horizon: string, haze: string, sun: string, sunStrength: number, ambient: number];
const SKY: Row[] = [ // by elevation of the sun, in degrees
  [-9, '#141338', '#3a2f63', '#2a2a58', '#6d6bb0', 0.35, 0.5],
  [-2, '#2b2f74', '#e07a72', '#66609c', '#ff8a5c', 0.5, 0.75],
  [4, '#3f68b8', '#ffb273', '#9c92c0', '#ff9a50', 3, 1.7],
  [14, '#3a86d8', '#ffdca6', '#9dbbe8', '#ffc07a', 4.2, 2.1],
  [32, '#1f7fe6', '#bfe3fa', '#8cc2f2', '#ffdfa6', 4.8, 2.5],
  [70, '#1f7be0', '#c4e8fa', '#9accf4', '#fff3dc', 3.5, 1.9], // less than at 32°: a flat ground takes the noon sun full face
];
/** The shadow map covers a square of twice `reach` metres, centred `ahead` × `reach` in front of the bee. It also takes the meshes of `layer`, which the picture does not show. */
export const SHADOW = { reach: 85, ahead: 0.62, size: 1536, layer: 1 };
const CLOUDS = 26, SPREAD = 9000; // metres

type Sky = { group: Group; setSun(elevation: number, azimuth: number, convergence?: number): void; update(t: number, camera: PerspectiveCamera, bee: Vector3): void; dispose(): void };
export function createSky(materials: Materials): Sky {
  const group = new Group(), sun = new DirectionalLight(0xffffff, 3), fill = new HemisphereLight(0xffffff, 0xffffff, 1), { reach } = SHADOW;
  sun.castShadow = true;
  Object.assign(sun.shadow, { normalBias: 0.12, bias: -0.0004, intensity: 0.85 });
  sun.shadow.mapSize.setScalar(SHADOW.size);
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 700 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.camera.layers.enable(SHADOW.layer);

  const dome = new Mesh(new IcosahedronGeometry(500, 3), materials.sky);
  dome.frustumCulled = false; dome.renderOrder = -10;

  const clouds = new InstancedMesh(cloudShape(), materials.cloud, CLOUDS);
  clouds.frustumCulled = false;

  const pollen = new Sprite(materials.pollen as SpriteNodeMaterial), rnd = mulberry32(42);
  pollen.count = 500; pollen.frustumCulled = false;
  pollen.geometry = pollen.geometry.clone().setAttribute('seed', new InstancedBufferAttribute(Float32Array.from({ length: pollen.count * 4 }, rnd), 4)) as typeof pollen.geometry;
  group.add(sun, sun.target, fill, dome, clouds, pollen);

  const right = new Vector3(), up = new Vector3(), focus = new Vector3(), m = new Matrix4(), p = new Vector3(), q = new Quaternion(), size = new Vector3(), euler = new Euler();
  return {
    group,
    /** Degrees: elevation above the horizon, azimuth from true north. */
    setSun(elevation, azimuth, convergence = 0) {
      let i = 0;
      while (i < SKY.length - 2 && elevation > SKY[i + 1][0]) i++;
      const a = SKY[i], b = SKY[i + 1], k = clamp((elevation - a[0]) / (b[0] - a[0]), 0, 1), mixed = (column: 1 | 2 | 3 | 4) => new Color(a[column]).lerp(new Color(b[column]), k);
      U.zenith.value.copy(mixed(1)); U.horizon.value.copy(mixed(2)); U.haze.value.copy(mixed(3)); U.sunColour.value.copy(mixed(4));
      U.sunGlow.value.copy(U.sunColour.value).multiplyScalar(clamp((elevation + 6) / 8, 0, 1));
      const e = (elevation * Math.PI) / 180, w = ((azimuth - convergence) * Math.PI) / 180, L = U.sunDir.value.set(Math.sin(w) * Math.cos(e), Math.sin(e), -Math.cos(w) * Math.cos(e));
      // Below the horizon the key light stands for the moon: it never shines from under the ground.
      // It climbs there once the glow around it is out, so that no shadow jumps.
      if (L.y < 0.06) L.setY(lerp(0.06, 0.5, smoothstep(-6, -9, elevation))).normalize();
      sun.color.copy(U.sunColour.value); sun.intensity = lerp(a[5], b[5], k);
      fill.color.copy(U.zenith.value).lerp(new Color('#ffffff'), 0.35); fill.groundColor.set('#b98a5e').lerp(U.horizon.value, 0.3); fill.intensity = lerp(a[6], b[6], k) * 1.25;
      U.light.value = clamp(0.22 + sun.intensity / 4, 0.25, 1.05);
    },
    update(t, camera, bee) {
      dome.position.copy(camera.position);
      const ex = camera.position.x + origin.x, ez = camera.position.z - origin.y; // absolute, so that a cloud stays over its place
      clouds.count = Math.round(CLOUDS * clamp(U.cover.value * 1.6, 0, 1));
      for (let i = 0; i < clouds.count; i++) {
        const { index, age, span } = life(t / 1000, i / CLOUDS), luck = (k: number) => hash(index * 64 + i, k), wrap = (v: number) => v - Math.round(v / SPREAD) * SPREAD;
        const x = wrap(luck(1) * SPREAD + U.windDir.value.x * CLOUD_SPEED * age - ex), z = wrap(luck(2) * SPREAD + U.windDir.value.y * CLOUD_SPEED * age - ez);
        const s = lerp(70, 210, luck(3)) * smoothstep(SPREAD / 2, SPREAD * 0.4, Math.max(Math.abs(x), Math.abs(z))) * smoothstep(0, 120, age) * smoothstep(span, span - 120, age);
        clouds.setMatrixAt(i, m.compose(p.set(camera.position.x + x, lerp(1050, 1500, luck(4)), camera.position.z + z), q.setFromEuler(euler.set(0, luck(5) * 6, 0)), size.set(s, s * 0.8, s)));
      }
      clouds.instanceMatrix.needsUpdate = true;
      // The shadow frustum follows the view in steps of one texel, so that the edges of shadows do not crawl.
      camera.getWorldDirection(focus).setY(0).normalize().multiplyScalar(reach * SHADOW.ahead).add(bee);
      const texel = (reach * 2) / SHADOW.size, L = U.sunDir.value;
      right.set(0, 1, 0).cross(L).normalize(); up.crossVectors(L, right);
      const a = focus.dot(right), b = focus.dot(up);
      focus.addScaledVector(right, Math.round(a / texel) * texel - a).addScaledVector(up, Math.round(b / texel) * texel - b);
      sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(L, 350);
    },
    dispose() { dome.geometry.dispose(); clouds.geometry.dispose(); clouds.dispose(); pollen.geometry.dispose(); sun.dispose(); },
  };
}
