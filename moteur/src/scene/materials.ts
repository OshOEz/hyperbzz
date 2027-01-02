// Every material of the scenery, as TSL node materials: WebGPU and WebGL2 draw the same picture.
import {
  AdditiveBlending, BackSide, Color, CustomBlending, DataTexture, DoubleSide, LinearFilter, LinearMipmapLinearFilter, MeshBasicNodeMaterial, MeshLambertNodeMaterial, OneFactor,
  RepeatWrapping, SpriteNodeMaterial, Vector2, Vector3, Vector4, ZeroFactor, type Material, type Node, type Texture,
} from 'three/webgpu';
import {
  Fn, attribute, cameraPosition, cameraWorldMatrix, color, cos, cross, dFdx, dFdy, distance, dot, exp, float, floor, fract, fwidth, hash as scatter, log2, max, min, mix, modelPosition, normalGeometry, normalWorldGeometry, normalize, output, positionGeometry,
  positionLocal, positionView, positionWorld, pow, referenceAttribute, sin, smoothstep, step, texture, transformNormalToView, uniform, uniformArray, uv, varying, vec2, vec3, vec4, vertexColor,
} from 'three/tsl';
import { skyClass } from '../../../commun/moments.ts';
import type { Weather } from '../../../commun/weather.ts';
import { LOD, type Layer } from '../build/index.ts';
import { clamp, hash, lerp, mulberry32, smoothstep as ease, type Triple } from '../build/ground.ts';
import { BRICK, ROWS, RUBBLE, SPRIGS } from '../build/shapes.ts';
import { LIGHT, PLAIN, type Lamp, type Light, type Rock, type Tint } from '../build/styles.ts';
import { createFacades } from './facades.ts';
import { SIZE, sprigTexture } from './foliage.ts';
import { createSurfaces } from './surfaces.ts';
import { REACH } from './sown.ts';
import { CARDS, LAVENDER, RING, cardTexture } from './tufts.ts';

type Vec2 = Node<'vec2'>; type Vec3 = Node<'vec3'>;

/** How much of the height of a ridge of cereals its sides have in Texture: one canopy from row to row, and no ridge. */
const CANOPY = 0.62;
/** What is cut out by the alpha of its picture. That alpha only says how many samples of a pixel it covers: the picture keeps its own, or the page would show through every edge, and darken it. */
const CUT = { alphaTest: 0.4, alphaToCoverage: true, blending: CustomBlending, blendSrc: OneFactor, blendDst: ZeroFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor } as const;
const TURN = 2 * Math.PI, LATTICE = 30_000; // metres: that of the floating origin (camera.ts), which every wave fits
export const U = {
  eye: uniform(new Vector3()), clock: uniform(0),
  sunDir: uniform(new Vector3(0, 1, 0)), sunColour: uniform(new Color()), sunGlow: uniform(new Color()),
  zenith: uniform(new Color()), horizon: uniform(new Color()), haze: uniform(new Color()), light: uniform(1),
  // Filled by setAir from the instant and the weather, never from the time since the page opened.
  windDir: uniform(new Vector2(0.7, 0.7)), windForce: uniform(0.5), beat: uniform(new Vector3()),
  // The gusts: two fields of noise, each rolling for ever along one of eight ways, and the share of each. See setAir and gustOf.
  waves: [uniform(new Vector4()), uniform(new Vector4())], rolls: [uniform(new Vector4()), uniform(new Vector4())], share: uniform(new Vector2(1, 0)),
  drift: uniform(new Vector2()), bob: uniform(0), flow: uniform(0),
  shade: uniform(new Vector3()), cover: uniform(0.4),
  gustForce: uniform(0.5), snow: uniform(0), fog: uniform(0), // gusts: like windForce. snow: 0 to 1 on the ground. fog: extinction for each metre
  season: uniform(new Vector2(1, 1)), // leaves and green, from season.ts
  night: uniform(0), flash: uniform(0), // 0 to 1: the lamps behind the windows, and lightning: both from sky.ts
};
/** What the sky is made of at the instant of the picture, 0 to 1, and how many drops and flakes fall. Set by setAir, read on the processor. */
export const aloft = { fog: 0, storm: 0, overcast: 0, rain: 0, snow: 0 };
/** Drops and flakes together, at most: the budget counts them all. */
export const DROPS = 1500;
const FOG = 0.0045, SETTLES = 8; // extinction for each metre: one sees 850 m, and fog is under 1 km. Seconds the fog and the storm of a new hour take to come (choix de l'agent)

const GUSTS = 900; // seconds a cloud lives, and its shadow
/** Seconds since a cloud was born, and which one it is. Short lives keep `wind × time` small: a wind that turns does not send the sky flying. */
export const life = (seconds: number, shift = 0) => { const n = seconds / GUSTS + shift; return { index: Math.floor(n), age: (n - Math.floor(n)) * GUSTS, span: GUSTS }; };
export const CLOUD_SPEED = 9; // m/s

/** Waves over the lattice, along the wind then across it: their picture repeats every 500 m and 830 m, its lumps are 20 to 80 m long. Times as many for the ripples on them. Metres per second of both, and how fast both slip sideways, so that no spot sees the same gusts again (choix de l'agent). */
const SWELL = { along: 60, across: 36, finer: 5, speed: 9, ripple: 6.1, slip: 0.83 };
/** One field of gusts, along the way number `k` of eight, the corners of a grid: any of them fits the lattice. Its place is a function of the instant alone, and a wind that turns never moves it. */
function roll(slot: number, k: number, s: number): void {
  const way = k * Math.PI / 4, dx = Math.round(Math.cos(way)), dz = Math.round(Math.sin(way)), long = Math.hypot(dx, dz), along = Math.round(SWELL.along / long) / LATTICE, across = Math.round(SWELL.across / long) / LATTICE, turns = (v: number) => v - Math.floor(v);
  U.waves[slot].value.set(dx * along, dz * along, -dz * across, dx * across);
  U.rolls[slot].value.set(turns(s * SWELL.speed * along * long), turns(s * SWELL.slip * across * long + k * 0.37), turns(s * SWELL.ripple * along * long * SWELL.finer), turns(s * -1.7 * SWELL.slip * across * long * SWELL.finer));
}

/**
 * Everything in the air at instant `t`, in milliseconds since 1970. `convergence`: see gridConvergence. `dt`: seconds since the last picture, for
 * the fog and the storm, which the weather only gives hour by hour. 0 for a cut: a moment drawn again has its own sky at once.
 */
export function setAir(t: number, weather: Weather, convergence: number, dt = 0): void {
  const s = t / 1000, to = ((weather.windFrom + 180 - convergence) * Math.PI) / 180, wx = Math.sin(to), wz = -Math.cos(to), eighth = (Math.atan2(wz, wx) / TURN + 1) * 8, k = Math.floor(eighth), turned = ease(0, 1, eighth - k) * Math.PI / 2;
  U.windDir.value.set(wx, wz);
  U.windForce.value = clamp(weather.windSpeed / 30, 0.05, 1.4);
  roll(0, k % 8, s); roll(1, (k + 1) % 8, s); U.share.value.set(Math.cos(turned), Math.sin(turned)); // the one that changes at an eighth of a turn has no share then. The squares make 1: two fields mixed are as rough as one
  U.beat.value.set((s * 3.7) % TURN, (s * 7.9) % TURN, (s * 5.3) % TURN);
  U.drift.value.set(wx, wz).multiplyScalar(2.2 * (s % 3600));
  U.bob.value = s % (10 * TURN);
  U.flow.value = (s / 2.6) % 1;
  U.cover.value = clamp(weather.cloudCover / 100, 0, 1);
  U.gustForce.value = clamp(weather.gusts / 50, 0.05, 1.4);
  U.snow.value = 1 - Math.exp(-weather.snowDepth / 2.5);
  const kind = skyClass(weather.code), eased = dt ? 1 - Math.exp(-dt / SETTLES) : 1;
  aloft.fog += (Number(kind === 'fog') - aloft.fog) * eased;
  aloft.storm += (Number(kind === 'storm') - aloft.storm) * eased;
  aloft.overcast = Math.max(ease(0.5, 1, U.cover.value), aloft.fog);
  // 10 mm of water make 7 cm of snow (Open-Meteo): what is left of the water is rain. Both are mixed between two hours, so rain turns into snow without a step.
  const share = (fallen: number, usual: number) => (fallen < 0.05 ? 0 : 1 - Math.exp(-fallen / usual));
  aloft.rain = Math.round(DROPS * share(weather.precipitation - weather.snowfall / 0.7, 1.5));
  aloft.snow = Math.min(DROPS - aloft.rain, Math.round(DROPS * share(weather.snowfall, 0.5)));
  U.fog.value = FOG * aloft.fog + (0.0003 * aloft.rain + 0.0012 * aloft.snow) / DROPS; // they veil what is far
  const { index, age, span } = life(s);
  U.shade.value.set(hash(index, 1) * 1500 + wx * CLOUD_SPEED * age, hash(index, 2) * 1500 + wz * CLOUD_SPEED * age, ease(0, 40, age) * ease(span, span - 40, age) * (1 - aloft.overcast)); // without a sun, no shadows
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

const grainOf = (noise: DataTexture) => (x: number, y: number) => noise.image.data![(((y & 127) << 7) + (x & 127)) * 4] / 255 - 0.5;
const stony = (data: Uint8Array, size: number): DataTexture => Object.assign(new DataTexture(data, size, size), { wrapS: RepeatWrapping, wrapT: RepeatWrapping, magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
/** Flat Voronoi cells, bent: for each point, the tone of its stone, and how far the joint is. Tileable. */
function cells(noise: DataTexture, size: number, wide: number, high: number, bend: number, use: (x: number, y: number, tone: number, joint: number) => void): void {
  const rnd = mulberry32(11), stones = Array.from({ length: wide * high }, () => ({ x: rnd(), y: rnd() * 0.7 + 0.15, tone: 0.68 + 0.64 * rnd() })), grain = grainOf(noise);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const a = x / size * wide + grain(x >> 2, y >> 2) * bend, b = y / size * high + grain((x >> 2) + 50, (y >> 2) + 90) * bend, i = Math.floor(a), j = Math.floor(b);
    let near = 9, next = 9, tone = 1;
    for (let v = j - 1; v <= j + 1; v++) for (let u = i - 1; u <= i + 1; u++) {
      const stone = stones[((v + high) % high) * wide + (u + wide) % wide], far = Math.hypot(u + stone.x - a, v + stone.y - b);
      if (far < near) { next = near; near = far; tone = stone.tone; } else if (far < next) next = far;
    }
    use(x, y, tone, next - near);
  }
}
/** A wall of rubble, 4 m a side, `RUBBLE_WIDE` stones across: each stone of its own tone, its joints here dark, there filled. Red is that tone, 0.5 on average, so that from afar the wall keeps its colour; for a wall without a picture of its own, green and blue are the slopes of its swollen stones, and alpha is 0 in its joints. */
const RUBBLE_WIDE = 13;
function rubbleTexture(noise: DataTexture, size = 512): DataTexture {
  const tones = new Float32Array(size * size), height = new Float32Array(size * size), open = new Float32Array(size * size), grain = grainOf(noise), at = (x: number, y: number) => height[((y + size) % size) * size + (x + size) % size];
  cells(noise, size, RUBBLE_WIDE, 21, 1.1, (x, y, tone, joint) => { height[y * size + x] = Math.sqrt(clamp(joint / 0.45, 0, 1)) + grain(x * 2, y * 2) * 0.12; open[y * size + x] = ease(0.02, 0.16, joint); tones[y * size + x] = (tone + grain(x, y) * 0.5) * lerp(clamp(0.75 + grain((x >> 1) + 20, y >> 1) * 1.6, 0.4, 1), 1, ease(0, 0.25, joint)); });
  const mean = tones.reduce((sum, v) => sum + v, 0) / tones.length, data = new Uint8Array(size * size * 4);
  tones.forEach((v, i) => { const x = i % size, y = Math.floor(i / size); data.set([Math.min(255, v / mean * 127.5), clamp(128 + (at(x + 1, y) - at(x - 1, y)) * 300, 0, 255), clamp(128 + (at(x, y + 1) - at(x, y - 1)) * 300, 0, 255), open[i] * 255], i * 4); });
  return stony(data, size);
}
/** The face of a cliff, 12 m a side: blocks of about 3 × 2 m, swollen between cracks that open and close, and pitted. Red is its height, green and blue its slopes, alpha 0 in the cracks. */
function rockTexture(noise: DataTexture, size = 512): DataTexture {
  const height = new Float32Array(size * size), open = new Float32Array(size * size), grain = grainOf(noise), at = (x: number, y: number) => height[((y + size) % size) * size + (x + size) % size];
  cells(noise, size, 4, 6, 0.4, (x, y, tone, joint) => {
    const k = y * size + x, crack = clamp(0.5 + grain(x >> 2, (y >> 2) + 40) * 3.5, 0, 1), pit = ease(0.12, 0.3, grain(x + 70, y)) * ease(-0.05, 0.15, grain((x >> 2) + 90, y >> 2)); // they close here and there, and the holes gather
    open[k] = lerp(1 - crack, 1, ease(0, 0.12, joint + grain(x, y) * 0.06)) * (1 - 0.6 * pit);
    height[k] = clamp(0.22 * tone + 0.5 * lerp(1, Math.sqrt(clamp(joint / 0.6, 0, 1)), 0.4 + 0.6 * crack) + grain(x >> 1, y >> 1) * 0.28 + grain(x * 2 + 30, y * 2) * 0.12 - 0.12 * pit, 0, 1);
  });
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) data.set([at(x, y) * 255, clamp(128 + (at(x + 1, y) - at(x - 1, y)) * 700, 0, 255), clamp(128 + (at(x, y + 1) - at(x, y - 1)) * 700, 0, 255), open[y * size + x] * 255], (y * size + x) * 4);
  return stony(data, size);
}

const skyColour = (dir: Vec3): Vec3 => {
  const toSun = max(dot(dir, U.sunDir), 0);
  return mix(U.horizon, U.zenith, pow(max(dir.y, 0), 0.42)).add(U.sunGlow.mul(pow(toSun, 6).mul(0.16).add(pow(toSun, 60).mul(0.4)))).add(vec3(0.2, 0.2, 0.27).mul(U.flash));
};
/** How much air there is from the eye to here, 1 for 7.5 km near the ground, and what is left through it of each colour. A little thicker in Texture. */
const through = (textured: boolean) => {
  const d = positionWorld.sub(cameraPosition).length(), mean = max(positionWorld.y.add(cameraPosition.y).mul(0.5).sub(560), 0); // thins out above the plateau
  const depth = d.div(textured ? 7500 / 1.3 : 7500).mul(exp(mean.div(-900)));
  return { depth, keep: exp(vec3(0.62, 0.92, 1.35).mul(depth).add(d.mul(U.fog)).negate()) }; // fog takes every colour alike
};
/**
 * Aerial perspective, in place of Rayleigh scattering: exponential height fog with one extinction coefficient per colour
 * channel (blue goes first), and an airlight that warms up towards the sun. Used as the fog of the scene.
 */
export const aerialPerspective = (textured = false) => Fn(() => {
  const dir = normalize(positionWorld.sub(cameraPosition)), { depth, keep } = through(textured);
  const airlight = mix(U.haze, U.horizon, smoothstep(0.6, 3, depth)).add(U.sunGlow.mul(pow(max(dot(dir, U.sunDir), 0), 6)).mul(0.3));
  return vec4(mix(airlight, output.rgb, keep), output.a);
})();

/** Gusts, 0 to 1, over the crops and the crowns (scrolling wind noise, its ripples displaced by its swell: domain warping). For a vertex: two readings of the noise for each way. */
const gustOf = (noise: DataTexture) => (p: Vec2) => {
  const field = (k: number) => {
    const q = vec2(dot(p, U.waves[k].xy), dot(p, U.waves[k].zw)), swell = texture(noise, q.sub(U.rolls[k].xy), float(0)), ripple = texture(noise, q.mul(SWELL.finer).sub(U.rolls[k].zw).add(swell.yz.mul(0.4)), float(0));
    return swell.r.mul(0.62).add(ripple.r.mul(0.38)).sub(0.5);
  };
  return smoothstep(float(-0.14), 0.2, field(0).mul(U.share.x).add(field(1).mul(U.share.y)));
};
/** Quivering, -1 to 1, each plant with its own `phase`: two beats that never fall together twice. */
const quiver = (phase: Node<'float'>) => sin(U.beat.x.add(phase)).mul(0.6).add(sin(U.beat.y.add(phase.mul(2.3))).mul(0.4));

/** Lavender is what is violet: how many times more blue than green, in linear colours. It stays so under the snow and all year long (rules, section 7.4). */
export const VIOLET = 1.3;
const isViolet = (c: Vec3) => step(c.g.mul(VIOLET), c.b);
/** Snow accumulation mask: what faces up whitens, the flattest first. The shape says what faces up, not the grain laid over it, but for a crown of Texture: `up`. */
const snowed = (c: Vec3, up: Node<'float'> = normalWorldGeometry.y): Vec3 => {
  const edge = mix(float(0.87), float(0.45), U.snow), violet = isViolet(c);
  return mix(c, color('#e9eef8'), smoothstep(edge, edge.add(0.12), up).mul(U.snow).mul(violet.oneMinus()));
};
/** 1 for a green thing: leaves, meadows. */
const leafy = (c: Vec3) => smoothstep(1, 1.25, c.g.div(max(c.r, c.b).add(1e-4)));
/**
 * Palette lookup: `habit` says what grows there (see habitOf in build/trees.ts), the painted colour what is green in it.
 * In July (leaves and green at 1) nothing changes, and an evergreen never does.
 */
const grown = (c: Vec3, habit: Node<'float'>): Vec3 => {
  const green = leafy(c), grass = green.mul(step(0.9, habit)), crown = green.mul(step(0.1, habit)).mul(step(habit, 0.9)), turned = U.season.y.oneMinus();
  const autumn = mix(vec3(2.4, 1.35, 0.15), vec3(2.2, 0.62, 0.1), habit.sub(0.2).div(0.6)).mul(c.g), twigs = vec3(0.62, 0.5, 0.42).mul(c.g), straw = vec3(1, 0.86, 0.4).mul(c.g);
  return mix(mix(mix(c, straw, grass.mul(turned).mul(0.6)), autumn, crown.mul(turned)), twigs, crown.mul(U.season.x.oneMinus()));
};

/** Scrolling noise, cut into patches, multiplied into the albedo. */
const cloudsOver = (noise: DataTexture) => (c: Vec3): Vec3 => {
  const edge = mix(float(0.8), float(0.42), U.cover);
  return c.mul(mix(float(1), float(0.62), smoothstep(edge, edge.add(0.08), texture(noise, positionWorld.xz.sub(U.shade.xy).div(1500)).r).mul(U.shade.z)));
};

const LUMINANCE = vec3(0.2126, 0.7152, 0.0722);
const ROCK: Triple = [0.5, 0.4, 0.3]; // what the rock keeps of the moon of the pieces: at night the picture keeps the light for what the lamps reach (choix de l'agent)
const WOODS = { reach: [150, 520], moon: 0.65 } as const; // metres from the middle of a village: as far as the real woods look like its own, and where nothing of it is left. Their plain crowns send back less of the moon than its cut out ones (choix de l'agent)
/** The light of the village of ours in sight, see Light in build/styles.ts. `around`: where its middle is, x and z, and how much the land around takes after it, 0 to 1. */
const EMBERS = 0.75; // see Light
const air = { earth: uniform(LIGHT.earth), glow: uniform(new Vector3(...LIGHT.glow)), moon: { pieces: uniform(new Vector3()), plants: uniform(new Vector3()), soil: uniform(new Vector3()) }, walls: uniform(LIGHT.walls), grey: uniform(LIGHT.grey), embers: uniform(EMBERS), lamp: uniform(new Color(LIGHT.lamp)), woods: uniform(new Vector3(1, 1, 1)), water: uniform(new Vector4(1, 1, 1, 1)), shoal: uniform(new Vector4()), tide: uniform(new Vector3(1, 1, 1)), rock: uniform(new Vector3(...ROCK)), wheat: uniform(new Vector4(1, 1, 1, 0)), meadows: uniform(0), around: uniform(new Vector3()), reach: uniform(new Vector2(...WOODS.reach)) };
/** Purkinje shift: at night, colours go before light does. */
const faded = (c: Vec3): Vec3 => mix(c, vec3(dot(c, LUMINANCE)), U.night.mul(air.grey));
const moonlit = (c: Vec3): Vec3 => faded(c).mul(mix(vec3(1), air.moon.plants.mul(WOODS.moon), U.night));
/** Radial colour grading: what is green around a village goes from the colours of its picture, by day and by moonlight, to those of the land. `c`: with its season; `painted`: without, as its own plants, that keep their leaves. */
const nearby = () => smoothstep(air.reach.y, air.reach.x, distance(positionWorld.xz, air.around.xy)).mul(air.around.z);
const joined = (c: Vec3, painted: Vec3, own: Vec3): Vec3 => {
  const near = nearby().mul(leafy(painted));
  const dyed = own.mul(mix(vec3(dot(air.woods, LUMINANCE)), air.woods, leafy(own))); // bare earth is dimmed as much, and keeps its hue
  return mix(c, moonlit(dyed), near);
};

/** The same for the ripe cereals, by the hue of their paint in build/crops.ts: neither the other crops, nor the dry grass, nor the earth. */
const ripened = (c: Vec3, painted: Vec3): Vec3 => {
  const red = max(painted.r, 1e-4), ripe = smoothstep(0.1, 0.06, painted.g.div(red).sub(0.7).abs()).mul(smoothstep(0.28, 0.22, painted.b.div(red)));
  return mix(c, moonlit(c.mul(air.wheat.xyz)), ripe.mul(nearby()).mul(air.wheat.w));
};

export type Materials = Record<Layer | 'far' | 'row' | 'tree' | 'cloud' | 'pollen' | 'sky', Material> & { tuft?: Material };
/** `textured`: the look, Texture or Poly: the same materials and meshes with other surfaces, see surfaces.ts. Poly holds nothing of them. */
export function createMaterials(textured = false): Materials {
  const noise = noiseTexture(), gust = gustOf(noise), paint = vertexColor().rgb, habit = vertexColor().a, lambert = () => new MeshLambertNodeMaterial({ flatShading: true });
  const planted = referenceAttribute('instanceData', 'vec4') as unknown as Node<'vec4'>, real = textured ? createSurfaces({ noise, sunDir: U.sunDir, planted, violet: isViolet }) : null, cards = textured ? cardTexture() : null, sprigs = textured ? sprigTexture() : null;
  const cloudShadow = cloudsOver(noise);

  const ground = lambert(), crop = grown(paint, habit);
  ground.colorNode = cloudShadow(snowed(ripened(joined(real ? real.ground(crop, habit) : crop, paint, real ? real.ground(paint, habit) : paint), paint)));

  const far = lambert(), worldXZ = positionLocal.xz.add(modelPosition.xz), afar = distance(U.eye.xz, worldXZ);
  far.colorNode = cloudShadow(snowed(real ? real.far(crop) : crop));
  far.positionNode = positionLocal.sub(vec3(0, afar.mul(afar).div(14.8e6), 0)); // curve of the Earth, refraction included; 60 cm at 3 km, so the tiles do without

  /** Pale where a gust turns the heads over, darker where it has passed (anisotropic sheen); nothing in still air. */
  const glinting = (breeze: Node<'float'>): Vec3 => vec3(0.9, 0.92, 0.66).mul(breeze.sub(0.35)).mul(pow(U.gustForce, 0.7)).add(1);
  // Field floor: uv = (rows, contrast). Procedural stripes, filtered with fwidth() so that far rows melt into their mean colour.
  const sheet = lambert(), v = uv().x, w = fwidth(v), from = fract(v).sub(0.5).abs(), stripe = smoothstep(0.12, 0.24, from);
  const wild = step(1.5, uv().y), sown = uv().y.mul(wild.oneMinus()), field = mix(real ? real.floor(crop) : crop, moonlit(real ? real.wild(crop) : crop), wild), floored = ripened(mix(field, joined(field, paint, real ? real.floor(paint) : paint), air.meadows), paint), violetFloor = isViolet(paint), swayed = mix(vec3(1), varying(glinting(gust(worldXZ))), violetFloor), soil = real ? real.floor(real.soil).mul(real.foot(from)) : color('#c98d5a');
  if (real) sheet.normalNode = real.wildNormal(wild);
  sheet.colorNode = cloudShadow(mix(snowed(mix(floored, soil, sown)), snowed(floored).mul(swayed), mix(real ? stripe.mul(smoothstep(RING.near - RING.fade - RING.grow, RING.near, distance(U.eye, positionWorld)).mul(0.8).add(0.2).max(violetFloor.oneMinus())) : stripe, float(0.8), smoothstep(0.25, 0.9, w)))); // between near tufts the flowers of the floor give way to earth

  // Walls and roofs: what each is made of, its openings and its tiles, in facades.ts. Emissive windows, without bloom: at night a lamp behind two panes out of five.
  const building = lambert(), facade = createFacades(real);
  building.colorNode = cloudShadow(snowed(facade.colour));
  if (real) building.normalNode = facade.normal;
  building.emissiveNode = color('#ffb347').mul(U.night).mul(facade.lamps).mul(1.5);

  // Rows: data = (colour, height). They sink into the floor before their culling distance and lean with the gusts. How high they stand and their hue change along the row with the noise, and not from one stretch to the next (macro variation).
  const flowers = isViolet(planted.xyz), patch = (p: Vec2) => texture(noise, p.div(120), float(0)).rg.sub(0.5);
  const tallness = (p: Vec2) => patch(p).x.mul(1.2).add(texture(noise, p.div(24), float(0)).r.sub(0.5).mul(0.55)).add(0.95);
  /** What the patch and the passing gust do to a colour: lavender goes from blue to mauve. */
  const swept = (c: Vec3, p: Vec2, breeze: Node<'float'>, flower: Node<'float'>): Vec3 => c.mul(mix(vec3(1), mix(vec3(0.82, 0.93, 1.06), vec3(1.13, 1.03, 0.95), smoothstep(float(-0.16), 0.16, patch(p).y)), flower)).mul(glinting(breeze));
  const row = lambert(),
    cereal = real ? step(planted.z.mul(2), planted.x) : float(0), h = mix(positionGeometry.y, 1, cereal.mul(CANOPY)).mul(planted.w), raised = h.sub(positionGeometry.y.mul(planted.w)), tall = planted.w, sink = smoothstep(LOD.rowEnd * 0.6, LOD.rowEnd, afar),
    breeze = gust(worldXZ), tufted = real ? smoothstep(float(RING.near - RING.grow / 2), RING.near - RING.fade - RING.grow / 2, distance(U.eye, positionLocal.add(modelPosition))).mul(cereal.oneMinus()) : float(0), lower = tallness(worldXZ).oneMinus().mul(sink.oneMinus()).add(sink.mul(1.15));
  row.positionNode = positionLocal.sub(vec3(0, h.mul(lower).sub(raised).add(tufted.mul(tall).mul(mix(float(0.28), 0.5, flowers))), 0)).add(vec3(U.windDir.x, -0.25, U.windDir.y).mul(h.mul(h).mul(breeze.mul(U.gustForce).mul(0.6).add(U.windForce.mul(0.1)).add(quiver(worldXZ.x.add(worldXZ.y)).mul(U.windForce).mul(0.03)))));
  const leaning = mix(paint, vec3(0.9), varying(cereal).mul(0.8)).mul(varying(swept(planted.xyz, worldXZ, breeze, flowers)));
  row.colorNode = cloudShadow(snowed(ripened(real ? mix(mix(real.row(leaning), real.under(leaning), varying(tufted)), real.canopy(leaning, varying(worldXZ), varying(smoothstep(85, 20, distance(U.eye, positionLocal.add(modelPosition))))), varying(cereal)) : leaning, varying(planted.xyz))));

  // Tufts (scene/tufts.ts). They lean as the rows do, each one a little sooner or later, and more or less. Near ones fold into the ground one by one as the plain ones rise, then these do as the row stands alone.
  const tuft = textured ? (() => {
    const material = new MeshLambertNodeMaterial({ side: DoubleSide, ...CUT }), root = attribute<'vec4'>('root', 'vec4'), dye = attribute<'vec4'>('dye', 'vec4'), own = fract(dye.w), sown = step(1, dye.w), plain = attribute<'float'>('plain', 'float'), p = positionGeometry;
    const away = distance(U.eye, root.xyz), leaves = (at: number, fade: number) => { const edge = float(at).sub(own.mul(fade)); return smoothstep(edge, edge.sub(RING.grow), away); }, reach = REACH.share.mul(REACH.full).div(own.add(REACH.far)),
      whole = mix(mix(leaves(RING.near, RING.fade).mul(smoothstep(1.3, 2, away)), smoothstep(RING.hidden, RING.hidden + 6, away).mul(leaves(RING.far, 40)), plain), smoothstep(reach, reach.mul(0.78), away).mul(smoothstep(1.3, 2, away)), sown);
    const turn = own.mul(TURN * 9), spun = (v: Vec3): Vec3 => vec3(v.x.mul(cos(turn)).add(v.z.mul(sin(turn))), v.y, v.z.mul(cos(turn)).sub(v.x.mul(sin(turn))));
    const size = root.w.mul(whole), wide = size.mul(mix(float(0.95), smoothstep(20, 80, away).mul(0.7).add(1), sown)), stood = spun(p).mul(vec3(wide, size.mul(tallness(root.xz)), wide)), breeze = gust(root.xz.add(vec2(own, fract(own.mul(7.3))).sub(0.5).mul(3)));
    const soft = fract(own.mul(13.7)).mul(0.7).add(0.65), push = breeze.mul(U.gustForce).mul(0.6).add(U.windForce.mul(0.1)).mul(soft).add(quiver(own.mul(50).add(p.x.add(p.z).mul(4))).mul(U.windForce.mul(breeze.add(0.3)).mul(0.08).add(0.008))), lean = stood.y.mul(stood.y).mul(push).mul(mix(float(1), 0.6, sown));
    material.positionNode = root.xyz.add(stood).add(vec3(U.windDir.x.mul(lean), lean.mul(push).mul(-0.5), U.windDir.y.mul(lean)));
    const at = varying(uv().add(vec2(sown.mul(floor(dye.w).add(LAVENDER - 1)).div(CARDS), 0))), field = varying(sown), picture = texture(cards!, at), tone = varying(swept(dye.xyz, root.xz, breeze, sown.oneMinus())), high = uv().y;
    const albedo = mix(color('#77805a'), real!.bloom(tone).mul(mix(vec3(0.5, 0.48, 0.66), vec3(1.42, 1.5, 1.3), picture.b)), picture.g).mul(picture.r.mul(2)).mul(smoothstep(-0.05, 0.75, high).mul(0.75).add(0.25));
    const painted = varying(dye.xyz), floorAt = varying(root.xz), own3 = picture.rgb.mul(2), sownAs = (c: Vec3): Vec3 => real!.sown(c.mul(own3), floorAt), seasoned = sownAs(grown(tone, float(1)));
    const crop = ripened(mix(seasoned, joined(seasoned, painted, sownAs(tone)), air.meadows), painted);
    material.colorNode = cloudShadow(mix(mix(snowed(albedo, float(0.8)), albedo, picture.g), snowed(crop, high.mul(0.4).add(0.6)), field));
    const facing = normalize(cross(dFdx(positionView), dFdy(positionView))).dot(normalize(positionView)).abs();
    material.opacityNode = picture.a.mul(smoothstep(0.1, 0.3, facing)).mul(max(log2(max(fwidth(at.x).mul(CARDS * 256), 1)), 0).mul(0.35).add(1)); // the mipmaps thin the stems out: from afar they would vanish
    material.normalNode = transformNormalToView(normalize(mix(spun(normalGeometry), vec3(0, 1, 0), field.mul(0.75))));
    return material;
  })() : undefined;

  // Trees: data = (size, phase, moment of the last touch, what the season does to it). The mean wind leans them, the gusts wave them. A touched tree bends and comes back (damped spring).
  const tree = lambert(), th = positionGeometry.y, age = U.clock.sub(planted.z), shake = exp(age.mul(-1.9)).mul(sin(age.mul(13))).mul(step(0, age)).mul(step(age, 5)).mul(0.34);
  const push = gust(worldXZ).mul(U.gustForce).mul(0.24).add(U.windForce.mul(0.05)).add(quiver(planted.y.add(positionGeometry.x.mul(7))).mul(0.018).mul(U.windForce.add(0.15))),
    lean = th.mul(th).mul(planted.x);
  const shift = U.windDir.mul(push).add(vec2(U.windDir.y.negate(), U.windDir.x).mul(shake)).mul(lean);
  // No two trees alike, for no draw call (per-instance vertex deformation): each one is wider on one side, swollen here and hollow there, and its trunk bows its own way. All of it from its own number, so that it is the same near and far, and its shade too.
  const phase = planted.y, draw = (k: number) => sin(phase.mul(k)), wave = (v: Node<'float'>, k: number) => sin(v.add(phase.mul(k))), q = positionGeometry, oval = draw(37).mul(0.15);
  const swell = wave(q.y.mul(6), 3).mul(0.13).add(wave(q.x.mul(6), 7).mul(0.12)).add(wave(q.z.mul(6), 11).mul(0.12)).add(draw(23).mul(0.14)).sub(0.06), a = q.x.mul(swell.add(oval)), b = q.z.mul(swell.sub(oval)); // a little narrower on average: none comes nearer to her way than it did
  const bow = th.mul(th).mul(0.07), bulge = vec2(a.mul(cos(phase)).add(b.mul(sin(phase))), b.mul(cos(phase)).sub(a.mul(sin(phase)))).mul(0.8).add(vec2(draw(13), draw(17)).mul(bow)).mul(planted.x);
  tree.positionNode = positionLocal.add(vec3(shift.x.add(bulge.x), push.mul(push).add(shake.mul(shake)).mul(lean).mul(-0.6), shift.y.add(bulge.y)));
  // Its hue, from cold and dark to warm and light, by the same number as the facets that stand for it far away (`crownColour` in build/trees.ts); an evergreen, which carries none, by its own.
  const luck = mix(fract(phase.mul(5.7)), planted.w.sub(0.2).div(0.6), step(0.1, planted.w)), hue = mix(vec3(1), mix(vec3(0.84, 0.86, 0.8), vec3(1.24, 1.14, 0.72), luck), leafy(paint)), dyed = paint.mul(varying(hue));
  const crown = grown(dyed, varying(planted.w)), treeUv = uv(), card = step(0.01, treeUv.x), sprig = sprigs && texture(sprigs, treeUv), leaved = (c: Vec3): Vec3 => (real ? real.tree(c, card, sprig!.g) : c);
  tree.colorNode = cloudShadow(snowed(joined(leaved(crown), paint, leaved(dyed)).mul(varying(shake).abs().mul(2).add(1)), real?.treeUp));
  if (real) {
    row.normalNode = real.rowNormal(varying(cereal)); tree.normalNode = real.treeNormal(card);
    Object.assign(tree, { side: DoubleSide, shadowSide: BackSide, ...CUT }); // the far side of its proxy casts, or it would darken the crown it stands in
    const facing = normalize(cross(dFdx(positionView), dFdy(positionView))).dot(normalize(positionView)).abs(), away = max(fwidth(treeUv.x), fwidth(treeUv.y).mul(ROWS / 2)).mul(SIZE);
    tree.opacityNode = mix(float(1), sprig!.a.mul(smoothstep(0.2, 0.5, facing)).mul(max(log2(max(away, 1)), 0).mul(0.3).add(1)), card); // edge-on fade; the mipmaps thin the leaves out: from afar they would vanish
  }

  // Water. The flow map is carried by the vertices: flow = (velocity in m/s, depth, fall). Two phases of the same noise, crossfaded.
  const water = new MeshBasicNodeMaterial(), flow = attribute<'vec4'>('flow', 'vec4');
  const layer = (phase: Node<'float'>, jump: number) => {
    const q = positionWorld.xz.sub(flow.xy.mul(fract(phase).sub(0.5)).mul(2.6)).add(jump);
    return texture(noise, q.div(12)).xyz.mul(0.55).add(texture(noise, q.div(5)).xyz.mul(0.45));
  };
  const n = mix(layer(U.flow, 0), layer(U.flow.add(0.5), 37.3), fract(U.flow).sub(0.5).abs().mul(2)), slope = n.yz.sub(0.5).mul(mix(float(1.5), air.water.w.mul(1.5), nearby())), normal = normalize(vec3(slope.x.negate(), 1, slope.y.negate()));
  const view = normalize(cameraPosition.sub(positionWorld)), fresnel = pow(float(1).sub(max(dot(view, normal), 0)), 4).mul(0.75).add(0.06), mirrored = view.negate().reflect(normal);
  const foam = smoothstep(0.6, 0.67, n.x.add(smoothstep(0.4, 0.02, flow.z).mul(0.3)).add(flow.w.mul(1.6)).sub(0.06)),
    deep = smoothstep(0.05, 0.8, flow.z), tint = (real ? real.bed(deep) : mix(color('#5fe0cc'), color('#1382b4'), deep)).mul(n.x.mul(0.7).add(0.65)).mul(real ? mix(vec3(1), vec3(0.25, 0.5, 1.2), U.night) : vec3(1)); // at night the bed is no longer green: deep water is as blue as what it mirrors (choix de l'agent)
  // Over a pale bed, clear water is the colour of its village: brighter along the lines where the ripples gather the light, a net drawn from the contours of their noise (caustics), and darker over the rocks of the bed.
  const net = smoothstep(0.035, 0, n.x.sub(0.5).abs()).add(smoothstep(0.05, 0, texture(noise, positionWorld.xz.add(n.yz.mul(3)).div(4.3)).r.sub(0.5).abs())).mul(0.24).add(0.84), rocky = smoothstep(0.42, 0.62, texture(noise, positionWorld.xz.div(21)).r).mul(0.5).oneMinus(), clear = smoothstep(0.97, 0.35, deep).mul(nearby()).mul(air.shoal.w);
  const own = tint.mul(mix(vec3(1), air.water.xyz.mul(deep.oneMinus().mul(1.6).add(1)), nearby())), shoal = air.shoal.xyz.mul(net).mul(rocky).mul(mix(vec3(1), vec3(0.25, 0.5, 1.2), U.night));
  water.colorNode = cloudShadow(mix(mix(own, shoal, clear).mul(mix(vec3(1), air.tide, U.night.mul(nearby()))), color('#f4fffb'), (real ? foam.mul(0.35) : foam).mul(mix(float(1), smoothstep(0, 0.35, air.water.w), nearby()))).mul(U.light))
    .add(skyColour(vec3(mirrored.x, mirrored.y.abs(), mirrored.z)).mul(fresnel))
    .add(U.sunGlow.mul(pow(max(dot(mirrored, U.sunDir), 0), 180).mul(2.2)));

  const cloud = lambert();
  cloud.colorNode = paint;
  cloud.emissiveNode = mix(U.haze, U.horizon, 0.4).mul(0.34).add(vec3(0.3, 0.3, 0.38).mul(U.flash));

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
  return { ground, far, sheet, building, row, tree, water, cloud, pollen, sky, ...(tuft && { tuft }) };
}

/** Lamps of one material, at most: every piece has the same shader, compiled once. */
export const LAMPS = 8;
const COURSE = 0.36, BLOCK = 0.8, JOINT = 0.02; // metres: a stone of a wall of cut stone (choix de l'agent)
const THIN = 0.13, LONG = 0.36; // metres: a course of thin bricks with its joint, and a brick, a little larger than real ones to be seen from her chair (choix de l'agent)
const HALO = 1.6, BOUNCE = 0.01; // of the radius of a lamp: how far the stone around it is golden; and what all the lamps of a village give back to its walls (choix de l'agent)
const LIMESTONE: Rock = ['#8a6f52', '#d9ccb4'];
/** What stands in a village of ours (scene/decor.ts), the same in both looks: its models, with their own colour and normal maps, and what dresses it. Under the snow, the clouds and the night of the land around. */
export function createBuilt() {
  const noise = noiseTexture(), gust = gustOf(noise), sprigs = sprigTexture(), rubble = rubbleTexture(noise), rock = rockTexture(noise), clouds = cloudsOver(noise);
  /** Moonlight: `moon` lets the darkest channel outlive the toe of the tone mapping. */
  const outdoors = (c: Vec3, moon: Vec3): Vec3 => clouds(snowed(c)).mul(mix(vec3(1), moon, U.night));
  const light = ({ earth, glow, moon, walls, grey, embers = EMBERS, lamp, woods, wheat, meadows, water = [1, 1, 1, 1], tide = [1, 1, 1], shoal, rock = ROCK, reach = WOODS.reach }: Light = LIGHT, x = 0, z = 0, share = 0): void => {
    air.lamp.value.set(lamp); air.earth.value = earth; air.glow.value.set(...glow); air.walls.value = walls; air.grey.value = grey; air.embers.value = embers; if (woods) air.woods.value.set(...woods); air.water.value.set(...water); air.tide.value.set(...tide); air.shoal.value.set(...(shoal ?? [0, 0, 0]), shoal ? 1 : 0); air.rock.value.set(...rock); air.wheat.value.set(...(wheat ?? [1, 1, 1]), wheat ? 1 : 0); air.meadows.value = meadows ? 1 : 0; air.around.value.set(x, z, woods ? share : 0); air.reach.value.set(...reach);
    for (const what of ['pieces', 'plants', 'soil'] as const) air.moon[what].value.set(...moon[what]);
  };
  light();
  /** Emissive falloff: at night a surface near a lamp gives back its own colour in a warm light, and what is dark and very near, a door or a pane, glows. No light is added to the scene. `normal`: that of the shape, which leaves out what turns its back to the lamp, as the top of a roof. */
  const lit = (albedo: Vec3, lamps: Lamp[], normal: Vec3, spot: Node<'vec3'> = positionGeometry): Vec3 => {
    const list = uniformArray(Array.from({ length: LAMPS }, (_, i) => { const [x, y, z, r] = lamps[i] ?? [0, -1e6, 0, 1]; return new Vector4(x, y, z, 1 / r); }), 'vec4');
    let light: Node<'float'> = float(BOUNCE), core: Node<'float'> = float(0);
    for (let i = 0; i < LAMPS; i++) {
      const lamp = list.element(i) as unknown as Node<'vec4'>, way = lamp.xyz.sub(spot), far = way.length(), faces = smoothstep(-0.35, 0.25, dot(normal, way.div(max(far, 0.05))));
      const near = max(float(1).sub(far.mul(lamp.w).div(HALO)), 0).mul(faces);
      light = light.add(near.mul(near)); core = core.add(smoothstep(0.35, 0.8, near));
    }
    const dark = smoothstep(0.13, 0.03, dot(albedo, LUMINANCE));
    return air.lamp.mul(U.night).mul(albedo.mul(light).mul(2.4).add(min(core, 1).mul(dark).mul(air.embers)));
  };
  /** Triplanar detail mapping: the stones of a wall, finer than its own picture. Only on what stands upright, light, and less red than tiles. */
  const walled = (c: Vec3, most: Node<'float'>, cut: Node<'float'>): Vec3 => {
    const side = normalGeometry.abs(), p = positionGeometry.div(4), upright = smoothstep(0.75, 0.5, side.y), stone = smoothstep(0.08, 0.2, dot(c, LUMINANCE)).mul(smoothstep(2.3, 1.9, c.r.div(max(c.g, 0.01))));
    // Ashlar, in running bond: courses of cut stone and their joints, 2 cm wide, filtered with fwidth() so that they fade from afar.
    const facing = smoothstep(-0.1, 0.1, side.z.sub(side.x)), high = positionGeometry.y.div(COURSE), along = mix(positionGeometry.z, positionGeometry.x, step(0.5, facing)).div(BLOCK).add(fract(floor(high).mul(0.5)));
    const joint = (at: Node<'float'>, size: number) => { const wide = max(fwidth(at), JOINT / size); return smoothstep(wide, 0, fract(at).sub(0.5).abs().oneMinus().sub(0.5)).mul(float(JOINT / size).div(wide)); };
    const courses = scatter(floor(high).mul(57).add(floor(along)).add(500)).mul(0.14).add(0.93).mul(max(joint(high, COURSE), joint(along, BLOCK)).mul(0.3).oneMinus());
    const tone = mix(texture(rubble, p.zy).r, texture(rubble, p.xy).r, facing).mul(2);
    return c.mul(mix(float(1), courses, upright.mul(stone).mul(cut))).mul(mix(vec3(1), pow(vec3(tone), vec3(1.35, 1.55, 1.95)), upright.mul(stone).mul(most).mul(U.night.mul(-0.5).add(1)))); // a dark stone is a more golden one; half as much at night, when the toe of the tone mapping doubles it
  };
  /** What the bare earth throws back on what stands on it. */
  const bounced = (albedo: Vec3, normal: Vec3): Vec3 => albedo.mul(U.sunGlow.mul(max(U.sunDir.y, 0)).mul(air.earth).add(air.glow.mul(U.night))).mul(normal.y.oneMinus().div(2));
  return {
    /** Lights all that is drawn as this village wants it, and the land around `x` and `z` by `share`: two villages are never in one picture (REACH, build/decor.ts). */
    light,
    /** `map` and `normalMap`: those of the model, whose `_ao` says how much of the sky each corner sees (baked ambient occlusion): it dims the day and the moon, never the lamps. `dye`: the tint of each piece, that pieces of one model may differ by it. `stone`: 1 for a building, 0 for what is all wood. `metal` and `ashlar`: see Model. Smooth normals, unlike the rest of the land. `spot`: where the lamps are counted from, for several buildings in one geometry (scene/kits.ts), whose picture holds their tints already. */
    model({ map, normalMap }: { map: Texture; normalMap: Texture }, lamps: Lamp[], stone = 1, metal?: Tint, ashlar = 0, spot?: Node<'vec3'>): MeshLambertNodeMaterial {
      const material = new MeshLambertNodeMaterial({ map, normalMap, side: DoubleSide }), own = texture(map).rgb, blue = smoothstep(0.82, 1.02, own.b.div(max(own.r, 0.001))), dyed = mix(spot ? uniform(new Vector4(...PLAIN)) : attribute<'vec4'>('dye', 'vec4'), uniform(new Vector4(...metal ?? PLAIN)), blue.mul(uniform(metal ? 1 : 0))), albedo = mix(own, vec3(dot(own, LUMINANCE)), dyed.w).mul(dyed.xyz); // uniforms: written in the shader, each tint would be one more to compile
      const seen = walled(albedo, uniform(stone), blue.oneMinus().mul(uniform(ashlar))).toVar(), open = attribute<'float'>('_ao', 'float');
      material.colorNode = outdoors(seen, air.moon.pieces).mul(open).mul(mix(float(1), mix(air.walls, float(1), max(normalWorldGeometry.y, 0)), U.night));
      material.emissiveNode = lit(seen, lamps, normalGeometry, spot).add(bounced(seen.mul(open), normalGeometry));
      return material;
    },
    /**
     * The finer ground of a village: that of the tiles, `land`, and rock. uv.x: how far the rock is, in metres, over which a noise blends them (macro variation), below 0 for a boulder; uv.y: how much of the sky it sees (baked ambient
     * occlusion). The rock is that of `rockTexture` from three sides (triplanar mapping), at two scales, in level beds that follow the altitude (stratification), lit by the slopes of that picture over smooth normals. `tide`: the colour of the rock that the water wets, and its altitude: a dark band just over it, ragged by the noise (tidal band).
     */
    soil(land: Material, [hollow, face, upright = 1]: Rock = LIMESTONE, tide?: { foot: string; level: number }): MeshLambertNodeMaterial {
      const material = new MeshLambertNodeMaterial({ flatShading: true }), p = positionLocal, taller = uniform(upright), q = p.mul(vec3(taller, taller.reciprocal(), taller)), smooth = normalize(attribute<'vec3'>('normal', 'vec3')), facet = normalWorldGeometry, dark = uniform(new Color(hollow)), light = uniform(new Color(face));
      const sharp = smooth.abs().pow(vec3(4)), by = sharp.div(dot(sharp, vec3(1))), [xy, zy, xz] = [q.xy, q.zy, q.xz].map(way => [texture(rock, way.div(12)), texture(rock, way.div(3.1).add(0.37))]);
      const mixed = (k: 0 | 1) => zy[k].mul(by.x).add(xz[k].mul(by.y)).add(xy[k].mul(by.z)), [large, small] = [mixed(0), mixed(1)];
      const soft = texture(noise, p.xz.div(26)).r, wander = texture(noise, p.xz.div(7)).r.mul(0.6).add(texture(noise, p.xz.div(1.9)).r.mul(0.4)), patina = texture(noise, vec2(p.x.add(p.z).div(31), p.y.div(17))).r;
      const bed = fract(q.y.div(1.9).add(soft.mul(2.4)).add(small.r.mul(0.18))), ledge = smoothstep(0, 0.16, bed).mul(smoothstep(1, 0.93, bed)).oneMinus().mul(by.y.oneMinus()).mul(smoothstep(0.4, 0.6, patina)); // the joint between two beds, open here and closed there
      const tone = smoothstep(0.2, 0.62, large.r.mul(0.6).add(small.r.mul(0.4)).add(patina.sub(0.5).mul(0.3))), cracks = large.a.mul(small.a.mul(0.3).add(0.7)).mul(ledge.mul(0.55).oneMinus());
      const wet = uniform(new Color(tide?.foot ?? hollow)), washed = smoothstep(1.3, 0.1, p.y.sub(uniform(tide?.level ?? -1e6)).sub(patina.mul(1.7)).add(0.65)); // water level: the foot is nearly bare of light
      const stone = mix(mix(dark, light, tone), wet.mul(tone.mul(0.9).add(0.45)), washed).mul(mix(vec3(1), vec3(0.66, 0.68, 0.7), smoothstep(0.42, 0.7, patina))).mul(cracks.mul(0.85).add(0.15)).mul(uv().y).toVar(), shown = smoothstep(-0.12, 0.12, wander.sub(0.2).sub(uv().x.mul(0.62)));
      const slopes = (k: 0 | 1) => vec3(0, zy[k].b.sub(0.5), zy[k].g.sub(0.5)).mul(by.x).add(vec3(xz[k].g.sub(0.5), 0, xz[k].b.sub(0.5)).mul(by.y)).add(vec3(xy[k].g.sub(0.5), xy[k].b.sub(0.5), 0).mul(by.z));
      material.colorNode = mix((land as MeshLambertNodeMaterial).colorNode as Vec3, outdoors(stone, air.moon.pieces).mul(mix(vec3(1), air.rock, U.night)), shown);
      material.normalNode = transformNormalToView(normalize(mix(facet, smooth.sub(slopes(0).mul(4.5)).sub(slopes(1).mul(2.2)).add(vec3(0, ledge.mul(-0.5), 0)), shown)));
      material.emissiveNode = bounced(stone, smooth).add(air.lamp.mul(U.night).mul(stone).mul(attribute<'float'>('light', 'float')).mul(2.4)).mul(shown);
      return material;
    },
    /** The bare earth, blended into the grass at its ragged edge. uv.x: 1 inside, 0 where it ends. uv.y: over 0, a shadow of that strength, whose edge is soft (baked ambient occlusion); -1, the foam along a rock; -2, a great lawn, that melts into the colour around it (alpha blending, whose gradient is bent by the noise). */
    earth: (() => {
      const material = new MeshLambertNodeMaterial({ flatShading: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), here = positionLocal.xz, grain = (metres: number) => texture(noise, here.div(metres)).r;
      const pebbles = smoothstep(0.6, 0.68, grain(1.7)).mul(0.2), worn = grain(23).mul(0.55).add(grain(4.3).mul(0.55)).add(grain(0.9).mul(0.6)).add(0.17); // macro variation, down to the gravel
      const soil = vertexColor().rgb.mul(worn.add(pebbles)), shadow = step(0.01, uv().y);
      material.colorNode = mix(outdoors(faded(soil), air.moon.soil), soil, shadow); // neither snow nor moon on a shadow
      const ragged = smoothstep(0.1, 0.45, uv().x.mul(1.6).sub(grain(3.1).mul(0.6).add(grain(0.8).mul(0.4)))), within = uv().x, drifting = smoothstep(0, 1, within.add(grain(37).mul(0.5).add(grain(11).mul(0.35)).add(grain(1.9).mul(0.15)).sub(0.5).mul(within.mul(within.oneMinus()).mul(5))));
      material.opacityNode = mix(mix(ragged, drifting, step(uv().y, -1.5)), within.mul(within).mul(uv().y), shadow);
      return material;
    })(),
    /** Stones, planks and plants: their own normals, their sprigs cut out of one picture, and the light of the lamps carried by their corners (baked vertex lighting). */
    dressed: (() => {
      const material = new MeshLambertNodeMaterial({ side: DoubleSide, alphaTest: 0.5 }), p = positionGeometry, cut = step(1, uv().x), picture = texture(sprigs, fract(uv())), sway = vertexColor().a, away = max(fwidth(uv().x), fwidth(uv().y).mul(ROWS / 2)).mul(SIZE);
      const sharp = normalGeometry.abs().pow(vec3(4)), by = sharp.div(dot(sharp, vec3(1))), [xy, zy, xz] = [p.xy, p.zy, p.xz].map(way => texture(noise, way.div(1.1))); // triplanar mapping: the grain runs straight on every side
      // A wall of rubble: one picture laid along it, whose stones are as wide as `v` says, swollen by its slopes (normal mapping), over dark joints.
      const stone = floor(uv().y), bricked = step(BRICK, stone), masoned = step(1, stone).sub(bricked), along = vec2(normalGeometry.z.negate(), normalGeometry.x), laid = texture(rubble, vec2(dot(p.xz, along), p.y).div(max(stone, 1).mul(RUBBLE_WIDE / RUBBLE))), relief = vec3(along.x.mul(laid.g.sub(0.5)), laid.b.sub(0.5), along.y.mul(laid.g.sub(0.5))).mul(masoned);
      // Thin bricks in broken courses, each of its own tone, between pale joints: all of it filtered with fwidth(), so that it melts into the colour of the wall from afar.
      const course = p.y.div(THIN), laying = dot(p.xz, along).div(LONG).add(scatter(floor(course).add(900)).mul(0.7)).add(fract(floor(course).mul(0.5))), seam = (at: Node<'float'>, most: number) => { const wide = max(fwidth(at), most); return smoothstep(wide, 0, fract(at).sub(0.5).abs().oneMinus().sub(0.5)).mul(float(most).div(wide)); };
      const each = floor(course).mul(57).add(floor(laying)).add(700), near = smoothstep(1.1, 0.4, fwidth(course)), burnt = mix(float(0.5), scatter(each), near), baked = vec3(burnt.mul(0.3).add(0.86), burnt.mul(0.42).add(0.76), burnt.mul(0.46).add(0.74)), joints = max(seam(course, 0.2), seam(laying, 0.09)), bricks = mix(vec3(1), mix(baked, vec3(1.2, 1.45, 1.55), joints.mul(0.85)), bricked);
      const pits = vec3(xy.g.sub(0.5), xy.b.sub(0.5), 0).mul(by.z).add(vec3(0, zy.b.sub(0.5), zy.g.sub(0.5)).mul(by.x)).add(vec3(xz.g.sub(0.5), 0, xz.b.sub(0.5)).mul(by.y)), grain = dot(vec3(zy.r, xz.r, xy.r), by), albedo = vertexColor().rgb.mul(picture.rgb).mul(bricks).mul(mix(float(1), laid.r.mul(2).mul(laid.a.mul(0.75).add(0.25)), masoned)).mul(mix(grain.mul(1.4).add(0.3), grain.mul(0.4).add(0.8), max(cut, bricked))); // a stone cut smooth hardly shows its grain
      material.colorNode = outdoors(faded(albedo), mix(air.moon.soil, air.moon.plants, step(0.001, sway))); // what no wind moves is of stone or wood
      const facing = normalize(cross(dFdx(positionView), dFdy(positionView))).dot(normalize(positionView)).abs(), edgeOn = step(SPRIGS.bough / 2 / ROWS, uv().y).mul(step(1, stone).oneMinus()).mul(smoothstep(0.4, 0.15, facing)); // a clump of leaves is as wide from all sides: a card seen edge-on would show as a streak
      material.opacityNode = picture.a.mul(max(log2(max(away, 1)), 0).mul(0.3).add(1)).mul(edgeOn.oneMinus()); // the mipmaps thin the leaves out: from afar they would vanish
      material.normalNode = transformNormalToView(normalize(normalGeometry.add(pits.mul(max(cut, bricked).mul(-0.7).add(0.9))).sub(relief.mul(1.8)))); // the same on both sides of a leaf; pitted by the slopes of the noise
      material.emissiveNode = air.lamp.mul(U.night).mul(albedo).mul(attribute<'float'>('light', 'float')).mul(2.4);
      material.positionNode = positionLocal.add(vec3(U.windDir.x, 0, U.windDir.y).mul(gust(positionLocal.xz.add(modelPosition.xz)).mul(U.gustForce).mul(0.3).add(quiver(p.x.add(p.z).mul(3)).mul(0.05).mul(U.windForce)).mul(sway)));
      return material;
    })(),
    /** Additive glow decals: at night, the light on the ground around a low lamp, a lit pane, and the bulbs, which always face the eye, three times as bright. uv: 0 in the middle, 1 at the edge. `corner`: how far a corner of a bulb is from its middle, in metres.
     * `light`: over 0, a glint: how high a lamp hangs over the water of its foot. It lies where the eye sees that lamp mirrored, stretched towards the eye and broken by the ripples (light streaks on water). From under that water, it has no width. */
    glow: (() => {
      const material = new MeshBasicNodeMaterial({ transparent: true, depthWrite: false, fog: false, blending: AdditiveBlending, side: DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }), off = attribute<'vec2'>('corner', 'vec2'), near = max(float(1).sub(dot(uv(), uv())), 0);
      const high = attribute<'float'>('light', 'float'), glint = step(1e-4, high), eye = cameraPosition.sub(modelPosition), over = max(eye.y.sub(positionLocal.y), 0.5), way = eye.xz.sub(positionLocal.xz), far = max(way.length(), 0.01), along = way.div(far), share = high.div(high.add(over)), left = far.mul(share.oneMinus());
      const stretch = min(left.mul(left.add(over)).div(over).mul(0.1), left.mul(0.06).add(6)).mul(off.y), wide = off.x.mul(left.mul(0.02).add(1)).mul(step(positionLocal.y, eye.y)), lying = positionLocal.add(vec3(way.x, 0, way.y).mul(share)).add(vec3(along.x, 0, along.y).mul(stretch)).add(vec3(along.y.negate(), 0, along.x).mul(wide));
      material.positionNode = mix(positionLocal.add(cameraWorldMatrix.mul(vec4(off.x, off.y, 0, 0)).xyz), lying, glint);
      const at = varying(lying.xz), ripples = smoothstep(0.38, 0.62, texture(noise, vec2(dot(at, varying(along)).div(4).add(sin(U.beat.z).mul(0.012)), dot(at, varying(vec2(along.y.negate(), along.x))).div(14))).r);
      material.colorNode = mix(float(1), ripples, varying(glint)).mul(vertexColor().rgb.mul(near.mul(near)).mul(step(1e-4, off.length()).mul(2).add(1)).mul(texture(noise, positionGeometry.xz.div(1.3)).r.mul(0.7).add(0.65)).mul(U.night).mul(through(true).keep)); // the fog dims it, and adds nothing
      return material;
    })(),
    dispose() { for (const thing of [noise, sprigs, rubble, rock, this.earth, this.dressed, this.glow]) thing.dispose(); },
  };
}
