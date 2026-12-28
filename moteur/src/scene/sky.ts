// Sun, sky, clouds and pollen: everything above the ground that is weather or light, not landscape.
import { Color, DirectionalLight, Euler, Frustum, Group, HemisphereLight, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, Mesh, Quaternion, Sphere, Sprite, Vector3, type PerspectiveCamera, type SpriteNodeMaterial } from 'three/webgpu';
import { HORIZON } from '../../../commun/sun.ts';
import type { Shadows } from '../build/index.ts';
import { clamp, hash, lerp, mulberry32, smoothstep } from '../build/ground.ts';
import { cloudShape } from '../build/trees.ts';
import { origin } from '../camera.ts';
import { CLOUD_SPEED, U, aloft, life, type Materials } from './materials.ts';

type Row = [elevation: number, zenith: string, horizon: string, haze: string, sun: string, sunStrength: number, ambient: number];
const SKY: Row[] = [ // by elevation of the sun, in degrees
  [-9, '#141338', '#3a2f63', '#2a2a58', '#6d6bb0', 0.35, 0.5],
  [-2, '#2b2f74', '#e07a72', '#66609c', '#ff8a5c', 0.5, 0.75],
  [4, '#3f68b8', '#ffb273', '#9c92c0', '#ff9a50', 3, 1.7],
  [14, '#3a86d8', '#ffdca6', '#9dbbe8', '#ffc07a', 4.2, 2.1],
  [32, '#1f7fe6', '#bfe3fa', '#8cc2f2', '#ffdfa6', 4.8, 2.5],
  [70, '#1f7be0', '#c4e8fa', '#9accf4', '#fff3dc', 3.5, 1.9], // less than at 32°: a flat ground takes the noon sun full face
];
/**
 * The shadow map covers a square of twice `reach` metres, centred `ahead` × `reach` in front of the bee, from `towards` metres nearer the light than that
 * middle to `past` metres beyond it. It also takes the meshes of `layer`, which the picture does not show.
 */
export const SHADOW = { reach: 85, ahead: 0.62, size: 1536, layer: 1, towards: 349, past: 350 };

/** Unit vector towards the light that casts the shadows, for a sun in degrees: elevation above the horizon, azimuth from the north of the map. */
export function keyLight(elevation: number, azimuth: number, out = new Vector3()): Vector3 {
  const e = (elevation * Math.PI) / 180, w = (azimuth * Math.PI) / 180, L = out.set(Math.sin(w) * Math.cos(e), Math.sin(e), -Math.cos(w) * Math.cos(e));
  // Below the horizon the key light stands for the moon: it never shines from under the ground.
  // It climbs there once the glow around it is out, so that no shadow jumps.
  return L.y < 0.06 ? L.setY(lerp(0.06, 0.5, smoothstep(-6, -9, elevation))).normalize() : L;
}
const right = new Vector3(), up = new Vector3(), normal = new Vector3();
export const noShadows = (): Shadows => ({ box: new Frustum(), light: new Vector3(), end: 0 });
/** Fills `out` with what the shadow map takes around `bee`, for a light towards `L`, and `focus` with its middle. The scene and the budget share it: what is out of the box casts no shadow. */
export function shadowBox(camera: PerspectiveCamera, bee: Vector3, L: Vector3, out: Shadows, focus = new Vector3()): void {
  const { reach, ahead, size, towards, past } = SHADOW, texel = (reach * 2) / size;
  camera.getWorldDirection(focus).setY(0).normalize().multiplyScalar(reach * ahead).add(bee);
  right.set(0, 1, 0).cross(L).normalize(); up.crossVectors(L, right);
  const a = focus.dot(right), b = focus.dot(up); // it follows the view in steps of one texel, so that the edges of shadows do not crawl
  focus.addScaledVector(right, Math.round(a / texel) * texel - a).addScaledVector(up, Math.round(b / texel) * texel - b);
  [[right, reach, reach], [up, reach, reach], [L, past, towards]].forEach(([axis, low, high], i) => {
    const at = focus.dot(axis as Vector3);
    out.box.planes[2 * i].set(axis as Vector3, (low as number) - at); out.box.planes[2 * i + 1].set(normal.copy(axis as Vector3).negate(), (high as number) + at);
  });
  out.light.copy(L); out.end = focus.dot(L) - past;
}
const CLOUDS = 26, SPREAD = 9000; // metres
/** Clouds in one picture, at most: those out of the view are left out, and it never holds more in a year of instants (choix de l'agent). */
export const CLOUDS_SEEN = 16;

const STORM = 14, WANDER = 6; // seconds: one lightning in each stretch of time, that much later at most. Two never start less than 8 s apart
/** The light of a storm, 0 to 1: a slow brightening, 0.8 s up and 2.4 s down, never a flash (choix de l'agent). It only depends on the instant, so a moment drawn again has the same. */
export function lightning(seconds: number): number {
  const n = Math.floor(seconds / STORM), age = seconds - n * STORM - hash(n, 77) * WANDER;
  return smoothstep(0, 0.8, age) * smoothstep(3.2, 0.8, age);
}
const pale = new Color(), grey = new Color();

/** `shadows`: what the shadow map takes, once updated. */
type Sky = { group: Group; readonly shadows: Shadows; setSun(elevation: number, azimuth: number, convergence?: number): void; /** After setSun. */ update(t: number, camera: PerspectiveCamera, bee: Vector3): void; dispose(): void };
/** `calm`: the player asked for less motion, so a storm has no lightning. `textured`: the look; textures are darker than flat colours, they want more sun and a paler shade. */
export function createSky(materials: Materials, textured = false, calm = matchMedia('(prefers-reduced-motion: reduce)').matches): Sky {
  const group = new Group(), sun = new DirectionalLight(0xffffff, 3), fill = new HemisphereLight(0xffffff, 0xffffff, 1), shadows = noShadows(), { reach, towards, past } = SHADOW;
  sun.castShadow = true;
  Object.assign(sun.shadow, { normalBias: 0.12, bias: -0.0004, intensity: 0.85 });
  sun.shadow.mapSize.setScalar(SHADOW.size);
  if (textured) sun.shadow.radius = 2.5; // texels, for 1: a softer edge
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 1 + towards + past });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.camera.layers.enable(SHADOW.layer);

  const dome = new Mesh(new IcosahedronGeometry(500, 0), materials.sky); // twenty facets do: each point of the picture works out its own direction
  dome.frustumCulled = false; dome.renderOrder = -10;

  const clouds = new InstancedMesh(cloudShape(), materials.cloud, CLOUDS);
  clouds.frustumCulled = false;

  const pollen = new Sprite(materials.pollen as SpriteNodeMaterial), rnd = mulberry32(42);
  pollen.count = 500; pollen.frustumCulled = false;
  pollen.geometry = pollen.geometry.clone().setAttribute('seed', new InstancedBufferAttribute(Float32Array.from({ length: pollen.count * 4 }, rnd), 4)) as typeof pollen.geometry;
  group.add(sun, sun.target, fill, dome, clouds, pollen);

  const focus = new Vector3(), view = new Frustum(), puff = new Sphere(), m = new Matrix4(), p = new Vector3(), q = new Quaternion(), size = new Vector3(), euler = new Euler();
  return {
    group, shadows,
    /** After setAir. Degrees: elevation above the horizon, azimuth from true north. */
    setSun(elevation, azimuth, convergence = 0) {
      let i = 0;
      while (i < SKY.length - 2 && elevation > SKY[i + 1][0]) i++;
      const a = SKY[i], b = SKY[i + 1], k = clamp((elevation - a[0]) / (b[0] - a[0]), 0, 1), mixed = (column: 1 | 2 | 3 | 4) => new Color(a[column]).lerp(new Color(b[column]), k);
      U.zenith.value.copy(mixed(1)); U.horizon.value.copy(mixed(2)); U.haze.value.copy(mixed(3)); U.sunColour.value.copy(mixed(4));
      // Colour grading by cloud cover: the sky goes from its colours to one grey, darker under a storm, the same all over in fog.
      const { overcast, storm, fog } = aloft, { r, g, b: blue } = U.haze.value, dark = 1 - 0.4 * storm;
      pale.setScalar(r * 0.2126 + g * 0.7152 + blue * 0.0722).lerp(U.haze.value, 0.22);
      for (const [colour, bright] of [[U.zenith, 0.62], [U.horizon, 1.15], [U.haze, 0.95]] as const) colour.value.lerp(grey.copy(pale).multiplyScalar(lerp(bright, 1, fog) * dark), overcast * 0.92);
      U.sunGlow.value.copy(U.sunColour.value).multiplyScalar(clamp((elevation + 6) / 8, 0, 1) * (1 - overcast));
      U.night.value = smoothstep(HORIZON, HORIZON - 4, elevation);
      keyLight(elevation, azimuth - convergence, U.sunDir.value);
      sun.color.copy(U.sunColour.value); sun.intensity = lerp(a[5], b[5], k) * lerp(1, 0.2, overcast);
      fill.color.copy(U.zenith.value).lerp(new Color('#ffffff'), 0.35); fill.groundColor.set('#b98a5e').lerp(U.horizon.value, lerp(0.3, 0.85, overcast)); fill.intensity = lerp(a[6], b[6], k) * 1.25 * lerp(1, 1.15, overcast) * dark;
      if (textured) { // the balance of the trial (explorations/beta-semi-realiste)
        sun.intensity *= 1.208; fill.intensity *= 0.8;
        fill.color.copy(U.zenith.value).lerp(new Color('#ffffff'), 0.55); fill.groundColor.lerp(new Color('#8a7657'), 0.6);
      }
      U.light.value = clamp(0.22 + lerp(a[5], b[5], k) / 4, 0.25, 1.05) * lerp(1, 0.75, overcast) * lerp(1, 0.8, storm);
    },
    update(t, camera, bee) {
      U.flash.value = calm ? 0 : aloft.storm * lightning(t / 1000);
      fill.intensity += U.flash.value * 1.4;
      pollen.visible = !aloft.rain && !aloft.snow && U.season.value.y > 0.9; // rain washes it down, and it flies in spring and summer only
      dome.position.copy(camera.position);
      const ex = camera.position.x + origin.x, ez = camera.position.z - origin.y; // absolute, so that a cloud stays over its place
      const there = Math.round(CLOUDS * clamp(U.cover.value * 1.6, 0, 1));
      camera.updateMatrixWorld(); view.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
      clouds.count = 0;
      for (let i = 0; i < there && clouds.count < CLOUDS_SEEN; i++) {
        const { index, age, span } = life(t / 1000, i / CLOUDS), luck = (k: number) => hash(index * 64 + i, k), wrap = (v: number) => v - Math.round(v / SPREAD) * SPREAD;
        const x = wrap(luck(1) * SPREAD + U.windDir.value.x * CLOUD_SPEED * age - ex), z = wrap(luck(2) * SPREAD + U.windDir.value.y * CLOUD_SPEED * age - ez);
        const s = lerp(70, 210, luck(3)) * lerp(1, 1.7, aloft.overcast) * smoothstep(SPREAD / 2, SPREAD * 0.4, Math.max(Math.abs(x), Math.abs(z))) * smoothstep(0, 120, age) * smoothstep(span, span - 120, age);
        puff.set(p.set(camera.position.x + x, lerp(1050, 1500, luck(4)), camera.position.z + z), s * 2.3); // its puffs reach 2.2 times its size
        if (view.intersectsSphere(puff)) clouds.setMatrixAt(clouds.count++, m.compose(p, q.setFromEuler(euler.set(0, luck(5) * 6, 0)), size.set(s, s * 0.8, s)));
      }
      clouds.instanceMatrix.needsUpdate = true;
      shadowBox(camera, bee, U.sunDir.value, shadows, focus);
      sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(U.sunDir.value, 1 + towards);
    },
    dispose() { dome.geometry.dispose(); clouds.geometry.dispose(); clouds.dispose(); pollen.geometry.dispose(); sun.dispose(); },
  };
}
