// The surfaces of the look « Texture »: grain, flowers, leaves, tiles and render, all worked out by code and laid over the painted colours of the same meshes.
// Nearly all of it multiplies by a grey, whose mean is 1: from afar a surface melts into its own colour, and what is violet, green or russet stays so.
import { Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, type Node } from 'three/webgpu';
import {
  attribute, cameraPosition, cos, dot, float, floor, fract, fwidth, max, min, mix, normalWorldGeometry, normalize, positionGeometry, positionLocal, positionWorld, sin, smoothstep, step, texture, transformNormalToView,
  uv, varying, vec2, vec3,
} from 'three/tsl';
import { SEGMENT } from '../build/crops.ts';
import { lerp, mulberry32 } from '../build/ground.ts';

type Float = Node<'float'>; type Vec2 = Node<'vec2'>; type Vec3 = Node<'vec3'>; type Vec4 = Node<'vec4'>;
/** What the surfaces need to know of the light and of the plants: from materials.ts, which owns them. */
type Given = { noise: DataTexture; sunDir: Vec3; planted: Vec4; violet: (c: Vec3) => Float };

/* ---------- the grain: four greys in one texture, computed once ---------- */
type Strewn = { seed: number; count: number; long: [number, number]; thin: [number, number]; turn: number; contrast: number }; // half lengths, in texels
const STREWN: Strewn[] = [
  { seed: 11, count: 9000, long: [5, 15], thin: [0.8, 1.4], turn: Math.PI, contrast: 1 }, // red: blades of dry grass
  { seed: 5, count: 1500, long: [1.2, 9], thin: [1, 7], turn: Math.PI, contrast: 0.8 }, // green: earth and its stones
  { seed: 77, count: 2600, long: [8, 15], thin: [4, 8], turn: Math.PI, contrast: 1.2 }, // blue: leaves
  { seed: 19, count: 2100, long: [9, 17], thin: [3.4, 5.4], turn: 0.75, contrast: 1.1 }, // alpha: heads of flowers, upright
];
/** Things strewn over one another, on a square that repeats: how light each point is, half on average. */
function strew(size: number, { seed, count, long, thin, turn, contrast }: Strewn): Float32Array {
  const rnd = mulberry32(seed), height = Float32Array.from({ length: size * size }, () => 0.1 + 0.12 * rnd()), light = height.slice();
  for (let k = 0; k < count; k++) {
    const x = rnd() * size, y = rnd() * size, l = lerp(...long, rnd() ** 2), w = Math.min(l, lerp(...thin, rnd())), a = Math.PI / 2 + (rnd() - 0.5) * 2 * turn, tone = rnd(), lift = lerp(0.3, 0.8, rnd()), c = Math.cos(a), s = Math.sin(a), r = Math.ceil(l);
    for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) {
      const p = (u * c + v * s) / l, q = (v * c - u * s) / w, e = 1 - p * p - q * q;
      if (e <= 0) continue;
      const i = ((Math.floor(y + v) + size) % size) * size + ((Math.floor(x + u) + size) % size), up = 0.2 + lift * Math.sqrt(e);
      if (up > height[i]) { height[i] = up; light[i] = up * (0.55 + 0.75 * tone) * (0.85 + 0.15 * p); }
    }
  }
  const mean = light.reduce((sum, v) => sum + v, 0) / light.length;
  return light.map(v => 0.5 + (v / mean - 1) * 0.5 * contrast);
}
/** One byte for each grey, half for a multiplier of 1. */
export function grainTexture(size = 512): DataTexture {
  const greys = STREWN.map(strewn => strew(size, strewn)), data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) for (let k = 0; k < 4; k++) data[i * 4 + k] = Math.max(0, Math.min(255, Math.round(greys[k][i] * 255)));
  const map = new DataTexture(data, size, size);
  Object.assign(map, { wrapS: RepeatWrapping, wrapT: RepeatWrapping, magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return map;
}

/* ---------- the surfaces ---------- */
const flat = (hex: string): Vec3 => { const { r, g, b } = new Color(hex); return vec3(r, g, b); };
export function createSurfaces({ noise, sunDir, planted, violet }: Given) {
  const grains = grainTexture(), up = vec3(0, 1, 0), facet = normalWorldGeometry;
  /** Calmer than the paint of Poly. */
  const calm = (c: Vec3, keep: number | Float = mix(float(0.7), 0.52, violet(c))): Vec3 => mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, keep); // lavender the most: its paint is that of a toy
  const grain = (q: Vec2): Vec4 => texture(grains, q).mul(2);
  /** A grain is never black: the snow and the violet are read from the hue under it (materials.ts), and black has none. */
  const lit = <T extends Float | Vec4>(g: T): T => max(g as Float, 0.05) as unknown as T;
  // Patterns of the ground follow the metres of the tile, where the floating origin has no part. Each one repeats over a divisor of 1 km, so
  // it goes on in the next tile, and over the 30 km of the lattice too.
  const here = positionLocal.xz, turned = vec2(here.x.mul(0.8).sub(here.y.mul(0.6)), here.x.mul(0.6).add(here.y.mul(0.8)));
  const vast = texture(noise, here.div(500)).r, clump = texture(noise, here.div(50)).r;
  /** Macro variation: no field, no slope is of one tone. */
  const broad = vast.mul(0.5).add(clump.mul(0.3)).add(0.6);
  /** 1 for what grows, 0 for earth, stone and roads, from the painted colour: these have more blue in them. */
  const grows = (c: Vec3): Float => smoothstep(0.46, 0.34, c.b.div(max(c.g, 1e-4)));
  /** Two scales of one grain, the second one turned, or the eye would see it repeat; and its relief, lit from the side of the sun. */
  const strewn = (() => {
    const fine = grain(here.div(2.5)), coarse = grain(turned.div(10)), behind = grain(here.div(2.5).add(sunDir.xz.mul(0.008)));
    return lit(fine.mul(0.6).add(coarse.mul(0.4)).add(fine.sub(behind).mul(0.5)));
  })();
  const floorOf = (c: Vec3, bare: number): Vec3 => {
    const plant = grows(c), flower = violet(c), thin = smoothstep(0.45, 0.8, clump).mul(plant).mul(flower.oneMinus()).mul(bare);
    return mix(calm(c), flat('#a58d68'), thin).mul(mix(mix(strewn.g, strewn.r, plant), strewn.a, flower)).mul(broad);
  };

  const tufts = texture(noise, here.div(12.5)), crumbs = texture(noise, here.div(4)), patches = texture(noise, turned.div(40)).r; // of the garrigue: tufts of 2 metres, their edges, and where they gather

  /* ----- plants: the grain is carried by the shape, so that the wind takes it along ----- */
  const p = positionGeometry, own = varying(fract(planted.w.mul(97.3)));
  const rowGrain = lit(grain(vec2(p.x.mul(SEGMENT / 1.2).add(own), p.y.mul(0.95).add(step(0, p.z).mul(0.37)).add(own.mul(3)))).a);
  /** The bushes of a row, one lighter than the next, for where no tuft stands: their grain is that of leaves, 0.6 m long. */
  const bushes = lit(grain(vec2(p.x.mul(SEGMENT / 9).add(own.mul(5)), p.z.mul(0.16).add(own))).b).mul(0.6).add(0.4);
  // Trees: the shape at its size and turned as its instance is, in metres from the foot; each facet takes the plane it faces.
  const turn = planted.y, size = planted.x, spun = (v: Vec3): Vec3 => vec3(v.x.mul(cos(turn)).add(v.z.mul(sin(turn))), v.y, v.z.mul(cos(turn)).sub(v.x.mul(sin(turn)))), stood = varying(spun(p).mul(size)), faces = facet.abs();
  const sideways = step(faces.z, faces.x), upward = step(max(faces.x, faces.z), faces.y), plane = mix(mix(stood.xy, stood.zy, sideways), stood.xz, upward);
  const leaves = texture(grains, plane.div(5)).b.mul(2);
  // Procedural normal mapping: boughs of about 1 m, whose height and slopes are those of the noise.
  const tuft = texture(noise, plane.div(10)), slope = tuft.yz.sub(0.5), bulge = mix(mix(vec3(slope, 0), vec3(0, slope.y, slope.x), sideways), vec3(slope.x, 0, slope.y), upward);
  // Spherical normals: each blob of leaves is lit as the ball it stands for, and a little as the whole tree. `leaf`: 0 for wood, that has no ball.
  const crown = attribute<'vec4'>('crown', 'vec4'), ball = varying(spun(crown.xyz)), even = varying(crown.w), leaf = step(0.01, dot(ball, ball));
  const whole = normalize(stood.sub(vec3(0, varying(size).mul(0.55), 0)));
  const lobed = normalize(mix(facet, normalize(normalize(ball.add(1e-4)).add(whole.mul(0.7))).sub(bulge.mul(1.1)), leaf)); // 1e-4: nothing has no direction
  // How far from the middle of the ball the ray of the eye goes by, squared, over the edge of its leaves.
  const along = dot(ball, normalize(cameraPosition.sub(positionWorld))), rim = tuft.x.mul(0.45).add(leaves.mul(0.16)).add(0.5);

  /* ----- buildings: their patterns follow uv, in metres of the building itself (see build/buildings.ts). The picture gives the normal of a facet with a small error, which a distance to the corner of the tile would turn into noise. ----- */
  const wide = uv().x, high = uv().y, tiled = step(high, -75), uphill = normalize(facet.xz.add(vec2(1e-4, 0)));
  const tile = vec2(wide.div(0.24), high.div(0.42)), near = smoothstep(0.7, 0.2, max(fwidth(tile.x), fwidth(tile.y))), round = tile.x.mul(2 * Math.PI);
  const lap = fract(tile.y), tone = fract(sin(dot(floor(tile), vec2(12.99, 78.23))).mul(43758.5));
  const canal = mix(float(1), tone.mul(0.3).add(0.9).mul(cos(round).mul(0.2).add(0.92)).mul(smoothstep(1, 0.8, lap).mul(0.35).add(0.7)), near);
  const metres = wide.mul(mix(float(1), float(3.4), step(-40, high))); // an opening every 3.4 m, or so
  const plaster = grain(vec2(metres, positionLocal.y).div(2.5)).g.mul(0.3).add(0.7).mul(texture(noise, vec2(metres.div(10), positionLocal.y.div(25))).r.mul(0.35).add(0.82));

  return {
    /** The earth between two rows. */
    soil: flat('#a98a63'),
    /** The ground of the tiles, with what is drawn on it from afar. `habit`: under 0.9 for a crown. */
    ground: (c: Vec3, habit: Float): Vec3 => mix(calm(c).mul(strewn.b), floorOf(c, 0.6), step(0.9, habit)),
    far: (c: Vec3): Vec3 => calm(c).mul(broad),
    /** Fields and roads. */
    floor: (c: Vec3): Vec3 => floorOf(c, 0),
    /** Garrigue: over its golden dry grass, low tufts, olive, grey or yellow, each darker on the side away from the sun, and a little pale rock between them (procedural splatting by noise thresholds). */
    wild: (c: Vec3): Vec3 => {
      const high = tufts.x.mul(0.5).add(crumbs.x.mul(0.5)), away = here.add(sunDir.xz.mul(0.35)), dark = max(min(texture(noise, away.div(12.5)).r.mul(0.5).add(texture(noise, away.div(4)).r.mul(0.5)).sub(high).mul(5), 0.45), -0.35);
      const tuft = smoothstep(0.43, 0.5, high.add(patches.sub(0.5).mul(0.3))), rock = smoothstep(0.6, 0.65, texture(noise, turned.div(10)).r.mul(0.6).add(crumbs.x.mul(0.4)).add(patches.sub(0.5).mul(-0.4))).mul(tuft.oneMinus());
      const sort = texture(noise, here.div(19)).r, green = mix(mix(flat('#625936'), flat('#8b8262'), smoothstep(0.44, 0.49, sort)), flat('#a98446'), smoothstep(0.54, 0.58, sort));
      return mix(mix(c.mul(strewn.g), green.mul(strewn.b), tuft.mul(0.9)).mul(dark.oneMinus()), flat('#d2b083').mul(strewn.g), rock.mul(0.7)).mul(broad);
    },
    /** Its normals: halfway to the sky, so that a slope is not seen facet by facet, then bent by the slopes of the noise of its tufts (procedural normal mapping). `share`: 0 for any other field. */
    wildNormal: (share: Float): Vec3 => transformNormalToView(normalize(mix(facet, up, share.mul(0.5)).sub(vec3(tufts.y.add(crumbs.y).sub(1), 0, tufts.z.add(crumbs.z).sub(1)).mul(share).mul(0.7)))),
    /** Darker towards the foot of the row, 0 to 1 from the middle of the bare strip: the plants hide the sky there. */
    foot: (from: Float): Float => smoothstep(0.02, 0.24, from).mul(-0.55).add(1),
    /** Baked ambient occlusion at the foot, flower heads above. */
    row: (c: Vec3): Vec3 => calm(c, mix(float(0.78), 0.55, violet(c))).mul(rowGrain).mul(bushes).mul(smoothstep(0, 0.75, p.y).mul(0.55).add(0.42)),
    /** What is left of the row under its tufts: their foliage, in their shade. */
    under: (c: Vec3): Vec3 => mix(c.mul(vec3(0.95, 0.9, 0.78)), flat('#565c40'), violet(c)).mul(lit(grain(vec2(p.x.mul(SEGMENT / 0.45).add(own), p.y.mul(1.9).add(step(0, p.z).mul(0.37)))).a)).mul(smoothstep(0, 0.9, p.y).mul(0.7).add(0.25)),
    /** The heads of a tuft, in the hue of the row they belong to. */
    bloom: (c: Vec3): Vec3 => calm(c, mix(float(0.78), 0.55, violet(c))),
    tree: (c: Vec3): Vec3 => calm(c).mul(even).mul(mix(float(1), leaves, 0.85)).mul(mix(float(1), smoothstep(0.25, 0.72, tuft.x).mul(0.95).add(0.52), leaf)),
    /** How much it faces up, for the snow. */
    treeUp: lobed.y,
    /** Silhouette clipping: the ball is cut out of its facets, with leaves at its edge. */
    treeMask: dot(ball, ball).sub(along.mul(along)).lessThan(rim.mul(rim)),
    /** Normal transfer: a ridge and a crown are lit as round things, not facet by facet. */
    rowNormal: transformNormalToView(normalize(mix(up, facet, smoothstep(0, 0.42, p.z.abs())))),
    treeNormal: transformNormalToView(lobed),
    /** Canal tiles on the roofs that have some, render on the rest. */
    wall: (c: Vec3): Vec3 => calm(c, 0.8).mul(mix(plaster, canal.mul(clump.mul(0.5).add(0.75)), tiled)),
    wallNormal: transformNormalToView(normalize(facet.add(vec3(uphill.y.negate(), 0, uphill.x).mul(sin(round).mul(-0.5).mul(tiled).mul(near))))),
    shutter: flat('#7f8f96').mul(sin(uv().y.mul(190)).mul(0.1).add(0.95)),
    /** The bed of a river, seen through it. `deep`: 0 to 1. */
    bed: (deep: Float): Vec3 => mix(flat('#8d7d5a').mul(grain(here.div(4)).g), flat('#2f4a3c'), deep.mul(0.8)),
  };
}
