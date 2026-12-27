// Every material of the scenery, as TSL node materials: WebGPU and WebGL2 draw the same picture.
import {
  BackSide, Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshBasicNodeMaterial, MeshLambertNodeMaterial,
  RepeatWrapping, SpriteNodeMaterial, Vector2, Vector3, Vector4, type Material, type Node,
} from 'three/webgpu';
import {
  Fn, attribute, cameraPosition, color, distance, dot, exp, float, fract, fwidth, max, mix, modelPosition, normalize, output, positionGeometry, positionLocal, positionWorld, pow,
  referenceAttribute, sin, smoothstep, step, texture, uniform, uv, varying, vec2, vec3, vec4, vertexColor,
} from 'three/tsl';
import type { Weather } from '../../../commun/weather.ts';
import { LOD, type Layer } from '../build/index.ts';
import { clamp, hash, lerp, mulberry32, smoothstep as ease } from '../build/ground.ts';

type Vec2 = Node<'vec2'>; type Vec3 = Node<'vec3'>;

const TURN = 2 * Math.PI, WAVE = TURN / 30_000; // waves fit the lattice of the floating origin (camera.ts)
export const U = {
  eye: uniform(new Vector3()), clock: uniform(0),
  sunDir: uniform(new Vector3(0, 1, 0)), sunColour: uniform(new Color()), sunGlow: uniform(new Color()),
  zenith: uniform(new Color()), horizon: uniform(new Color()), haze: uniform(new Color()), light: uniform(1),
  // Filled by setAir from the instant and the weather, never from the time since the page opened.
  windDir: uniform(new Vector2(0.7, 0.7)), windForce: uniform(0.5), waves: uniform(new Vector4()), beat: uniform(new Vector3()),
  drift: uniform(new Vector2()), bob: uniform(0), flow: uniform(0),
  shade: uniform(new Vector3()), cover: uniform(0.4),
};

const GUSTS = 900; // seconds a cloud lives, and its shadow
/** Seconds since a cloud was born, and which one it is. Short lives keep `wind × time` small: a wind that turns does not send the sky flying. */
export const life = (seconds: number, shift = 0) => { const n = seconds / GUSTS + shift; return { index: Math.floor(n), age: (n - Math.floor(n)) * GUSTS, span: GUSTS }; };
export const CLOUD_SPEED = 9; // m/s

/** Everything in the air at instant `t`, in milliseconds since 1970. `convergence`: see gridConvergence. */
export function setAir(t: number, weather: Weather, convergence: number): void {
  const s = t / 1000, to = ((weather.windFrom + 180 - convergence) * Math.PI) / 180, wx = Math.sin(to), wz = -Math.cos(to), whole = (v: number) => Math.round(v / WAVE) * WAVE;
  U.windDir.value.set(wx, wz);
  U.windForce.value = clamp(weather.windSpeed / 30, 0.05, 1.4);
  U.waves.value.set(whole(wx * 0.085), whole(wz * 0.085), whole(-wz * 0.05), whole(wx * 0.05));
  U.beat.value.set((s * 1.8) % TURN, (s * 0.32) % TURN, (s * 5.3) % TURN);
  U.drift.value.set(wx, wz).multiplyScalar(2.2 * (s % 3600));
  U.bob.value = s % (10 * TURN);
  U.flow.value = (s / 2.6) % 1;
  U.cover.value = clamp(weather.cloudCover / 100, 0, 1);
  const { index, age, span } = life(s);
  U.shade.value.set(hash(index, 1) * 1500 + wx * CLOUD_SPEED * age, hash(index, 2) * 1500 + wz * CLOUD_SPEED * age, ease(0, 40, age) * ease(span, span - 40, age));
}

/** Tileable value noise: red is a height, green and blue its slopes. For the water and the shadows of the clouds. */
function noiseTexture(size = 128): DataTexture {
  const rnd = mulberry32(5), h = new Float32Array(size * size), at = (x: number, y: number) => h[((y + size) % size) * size + ((x + size) % size)];
  for (const [cells, strength] of [[6, 0.5], [13, 0.3], [27, 0.2]]) {
    const v = Float32Array.from({ length: cells * cells }, rnd), q = (m: number, n: number) => v[(n % cells) * cells + (m % cells)];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const a = (x / size) * cells, b = (y / size) * cells, i = Math.floor(a), j = Math.floor(b), s = ease(0, 1, a - i);
      h[y * size + x] += strength * lerp(lerp(q(i, j), q(i + 1, j), s), lerp(q(i, j + 1), q(i + 1, j + 1), s), ease(0, 1, b - j));
    }
  }
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++)
    data.set([at(x, y) * 255, 128 + (at(x + 1, y) - at(x - 1, y)) * 900, 128 + (at(x, y + 1) - at(x, y - 1)) * 900, 255], (y * size + x) * 4);
  const map = new DataTexture(data, size, size);
  Object.assign(map, { wrapS: RepeatWrapping, wrapT: RepeatWrapping, magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true });
  return map;
}

const skyColour = (dir: Vec3): Vec3 => {
  const toSun = max(dot(dir, U.sunDir), 0);
  return mix(U.horizon, U.zenith, pow(max(dir.y, 0), 0.42)).add(U.sunGlow.mul(pow(toSun, 6).mul(0.16).add(pow(toSun, 60).mul(0.4))));
};
/**
 * Aerial perspective, in place of Rayleigh scattering: exponential height fog with one extinction coefficient per colour
 * channel (blue goes first), and an airlight that warms up towards the sun. Used as the fog of the scene.
 */
export const aerialPerspective = Fn(() => {
  const ray = positionWorld.sub(cameraPosition), d = ray.length(), dir = ray.div(d), mean = max(positionWorld.y.add(cameraPosition.y).mul(0.5).sub(560), 0); // thins out above the plateau
  const depth = d.div(7500).mul(exp(mean.div(-900))), keep = exp(vec3(0.62, 0.92, 1.35).mul(depth).negate());
  const airlight = mix(U.haze, U.horizon, smoothstep(0.6, 3, depth)).add(U.sunGlow.mul(pow(max(dot(dir, U.sunDir), 0), 6)).mul(0.3));
  return vec4(mix(airlight, output.rgb, keep), output.a);
});

/** Travelling waves of wind, 0 to 1, over the crops and the crowns. */
const gust = (p: Vec2) => sin(dot(p, U.waves.xy).sub(U.beat.x).add(sin(dot(p, U.waves.zw).add(U.beat.y)).mul(1.4))).mul(0.5).add(0.5);

export type Materials = Record<Layer | 'far' | 'row' | 'tree' | 'cloud' | 'pollen' | 'sky', Material>;
export function createMaterials(): Materials {
  const noise = noiseTexture(), paint = vertexColor().rgb, lambert = () => new MeshLambertNodeMaterial({ flatShading: true });
  // Scrolling noise, cut into patches, multiplied into the albedo.
  const cloudShadow = (c: Vec3): Vec3 => {
    const edge = mix(float(0.8), float(0.42), U.cover);
    return c.mul(mix(float(1), float(0.62), smoothstep(edge, edge.add(0.08), texture(noise, positionWorld.xz.sub(U.shade.xy).div(1500)).r).mul(U.shade.z)));
  };

  const ground = lambert();
  ground.colorNode = cloudShadow(paint);

  const far = lambert(), worldXZ = positionLocal.xz.add(modelPosition.xz), afar = distance(U.eye.xz, worldXZ);
  far.colorNode = cloudShadow(paint);
  far.positionNode = positionLocal.sub(vec3(0, afar.mul(afar).div(14.8e6), 0)); // curve of the Earth, refraction included; 60 cm at 3 km, so the tiles do without

  // Field floor: uv = (rows, contrast). Procedural stripes, filtered with fwidth() so that far rows melt into their mean colour.
  const sheet = lambert(), v = uv().x, w = fwidth(v), stripe = smoothstep(0.12, 0.24, fract(v).sub(0.5).abs());
  sheet.colorNode = cloudShadow(mix(mix(paint, color('#c98d5a'), uv().y), paint, mix(stripe, float(0.8), smoothstep(0.25, 0.9, w))));

  // Walls: uv = (openings along the wall, storeys), v below 0 where there is none. Procedural window mask, faded with fwidth() too, and gone where the plain massing comes.
  const building = lambert(), hole = fract(uv()), wide = hole.x.sub(0.5).abs(),
    high = step(0.3, hole.y).mul(step(hole.y, 0.76)).mul(step(0, uv().y)),
    blur = smoothstep(0.5, 0.15, max(fwidth(uv().x), fwidth(uv().y))).mul(smoothstep(LOD.building, LOD.building * 0.7, afar));
  building.colorNode = cloudShadow(mix(mix(paint, color('#7f9fbf'), step(wide, 0.26).mul(high).mul(blur)), color('#3d4258'), step(wide, 0.13).mul(high).mul(blur)));

  // Rows: data = (colour, height). They sink into the floor before their culling distance and lean with the gusts.
  const row = lambert(), planted = referenceAttribute('instanceData', 'vec4') as unknown as Node<'vec4'>,
    h = positionGeometry.y.mul(planted.w), sink = smoothstep(LOD.rowEnd * 0.6, LOD.rowEnd, afar),
    breeze = gust(worldXZ);
  row.positionNode = positionLocal.sub(vec3(0, h.mul(sink).mul(1.15), 0)).add(vec3(U.windDir.x, -0.25, U.windDir.y).mul(h.mul(h).mul(breeze.mul(0.75).add(0.1)).mul(U.windForce)));
  row.colorNode = cloudShadow(paint.mul(varying(planted.xyz)).mul(varying(breeze).mul(U.windForce).mul(0.55).add(0.88)));

  // Trees: data = (size, phase, moment of the last touch). A touched tree bends and comes back (damped spring).
  const tree = lambert(), th = positionGeometry.y, age = U.clock.sub(planted.z), shake = exp(age.mul(-1.9)).mul(sin(age.mul(13))).mul(step(0, age)).mul(step(age, 5)).mul(0.34);
  const push = gust(worldXZ).mul(0.24).add(0.05).mul(U.windForce).add(sin(U.beat.z.add(planted.y).add(positionGeometry.x.mul(7))).mul(0.018).mul(U.windForce.add(0.15))),
    lean = th.mul(th).mul(planted.x);
  const shift = U.windDir.mul(push).add(vec2(U.windDir.y.negate(), U.windDir.x).mul(shake)).mul(lean);
  tree.positionNode = positionLocal.add(vec3(shift.x, push.mul(push).add(shake.mul(shake)).mul(lean).mul(-0.6), shift.y));
  tree.colorNode = cloudShadow(paint.mul(varying(shake).abs().mul(2).add(1)));

  // Water. The flow map is carried by the vertices: flow = (velocity in m/s, depth, fall). Two phases of the same noise, crossfaded.
  const water = new MeshBasicNodeMaterial(), flow = attribute<'vec4'>('flow', 'vec4');
  const layer = (phase: Node<'float'>, jump: number) => {
    const q = positionWorld.xz.sub(flow.xy.mul(fract(phase).sub(0.5)).mul(2.6)).add(jump);
    return texture(noise, q.div(12)).xyz.mul(0.55).add(texture(noise, q.div(5)).xyz.mul(0.45));
  };
  const n = mix(layer(U.flow, 0), layer(U.flow.add(0.5), 37.3), fract(U.flow).sub(0.5).abs().mul(2)), slope = n.yz.sub(0.5).mul(1.5), normal = normalize(vec3(slope.x.negate(), 1, slope.y.negate()));
  const view = normalize(cameraPosition.sub(positionWorld)), fresnel = pow(float(1).sub(max(dot(view, normal), 0)), 4).mul(0.75).add(0.06), mirrored = view.negate().reflect(normal);
  const foam = smoothstep(0.6, 0.67, n.x.add(smoothstep(0.4, 0.02, flow.z).mul(0.3)).add(flow.w.mul(1.6)).sub(0.06)),
    tint = mix(color('#5fe0cc'), color('#1382b4'), smoothstep(0.05, 0.8, flow.z)).mul(n.x.mul(0.7).add(0.65));
  water.colorNode = cloudShadow(mix(tint, color('#f4fffb'), foam).mul(U.light))
    .add(skyColour(vec3(mirrored.x, mirrored.y.abs(), mirrored.z)).mul(fresnel))
    .add(U.sunGlow.mul(pow(max(dot(mirrored, U.sunDir), 0), 180).mul(2.2)));

  const cloud = lambert();
  cloud.colorNode = paint;
  cloud.emissiveNode = mix(U.haze, U.horizon, 0.4).mul(0.34);

  // Pollen: a particle system without any work for the processor. Positions wrap inside a box that follows the eye.
  const pollen = new SpriteNodeMaterial({ transparent: true, depthWrite: false }), seed = attribute<'vec4'>('seed', 'vec4'), box = vec3(50, 16, 50);
  const swing = (rate: number, spread: number) => sin(U.bob.mul(rate).add(seed.w.mul(spread))).mul(0.6);
  pollen.positionNode = fract(seed.xyz.add(vec3(U.drift.x, 0, U.drift.y).add(vec3(swing(0.7, 40), swing(0.9, 70), swing(0.6, 90))).sub(U.eye).div(box))).sub(0.5).mul(box).add(U.eye);
  pollen.scaleNode = seed.w.mul(0.07).add(0.045);
  pollen.colorNode = color('#ffe08a').mul(U.light.mul(0.9).add(0.25));
  pollen.opacityNode = smoothstep(0.5, 0.2, uv().sub(0.5).length()).mul(0.85).mul(smoothstep(1.5, 6, distance(positionWorld, cameraPosition))); // grains touching the lens fade out

  const sky = new MeshBasicNodeMaterial({ side: BackSide, fog: false, depthWrite: false, depthTest: false }), dir = normalize(positionWorld.sub(cameraPosition));
  sky.colorNode = skyColour(dir).add(U.sunGlow.mul(smoothstep(0.99945, 0.99965, dot(dir, U.sunDir))).mul(3));

  for (const [material, k] of [[sheet, -2], [water, -4]] as const) Object.assign(material, { polygonOffset: true, polygonOffsetFactor: k, polygonOffsetUnits: k });
  return { ground, far, sheet, building, row, tree, water, cloud, pollen, sky };
}
