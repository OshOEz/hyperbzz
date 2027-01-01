// The walls and the roofs of the buildings, drawn from uv and from the fourth byte of their colour, without a triangle: see build/buildings.ts, that writes both, and build/houses.ts, that chooses.
// Patterns are those of the building itself, never of its place: the picture gives the normal of a facet with a small error, which a distance to the corner of the tile would turn into noise.
import { Color, type Node } from 'three/webgpu';
import { dot, float, floor, fract, fwidth, max, min, mix, normalWorldGeometry, normalize, sin, smoothstep, step, transformNormalToView, uv, vec2, vec3, vertexColor } from 'three/tsl';
import { COVER, SHUTTERS, WALL } from '../build/houses.ts';

type Float = Node<'float'>; type Vec2 = Node<'vec2'>; type Vec3 = Node<'vec3'>; type Vec4 = Node<'vec4'>;
const flat = (hex: string): Vec3 => { const { r, g, b } = new Color(hex); return vec3(r, g, b); };
const either = (...some: Float[]): Float => some.reduce((a, b) => max(a, b)), both = (...all: Float[]): Float => all.reduce((a, b) => a.mul(b));
const within = (v: Float, low: number | Float, high: number | Float): Float => step(low, v).mul(step(v, high));

/** `real`: the grains of Texture, over metres; without them, Poly: openings, shutters and beams on plain paint. */
export function createFacades(real: { grain: (q: Vec2) => Vec4; stain: (q: Vec2) => Float } | null) {
  const dyed = vertexColor().rgb, paint = real ? mix(vec3(dot(dyed, vec3(0.2126, 0.7152, 0.0722))), dyed, 0.68) : dyed, grain = real?.grain, made = floor(vertexColor().a.mul(255).add(0.5)), u = uv().x, v = uv().y;
  /** One number of `made`, that takes `size` values and counts from `from`. */
  const field = (from: number, size: number): Float => floor(made.div(from)).sub(floor(made.div(from * size)).mul(size)), is = (what: Float, value: number): Float => within(what, value - 0.5, value + 0.5);
  /** A steady number from 0 to 1 for this building, and for one of its openings. */
  const own = fract(sin(dot(floor(dyed.mul(255).add(0.5)), vec3(12.9898, 78.233, 37.719))).mul(43758.5)), roll = (at: Vec2, salt: number): Float => fract(sin(dot(at, vec2(12.9898, 78.233)).add(own.mul(61)).add(salt)).mul(43758.5));
  const three = (by: Float, a: string, b: string, c: string): Vec3 => mix(mix(flat(a), flat(b), step(0.36, by)), flat(c), step(0.7, by));

  /* ----- walls ----- */
  const roofed = step(v, -75), opened = step(0, v), walled = step(v, -3).mul(roofed.oneMinus()).add(opened); // what is left: a bridge
  const attic = both(opened, step(4095, u)), count = floor(u.add(1).div(64)).sub(attic.mul(64)), storeys = floor(v.add(20).div(64)), along = mix(u, u.sub(count.mul(64)).sub(attic.mul(4096)), opened), level = v.sub(storeys.mul(64)), left = storeys.sub(level); // `left`: storeys up to the eave
  const sort = field(1, 8), shutters = field(8, 4), shop = field(32, 2), town = field(64, 2), dressed = field(128, 2).mul(opened).mul(walled);
  const brick = is(sort, WALL.brick), ashlar = is(sort, WALL.ashlar), rubble = is(sort, WALL.rubble), timber = is(sort, WALL.timber).mul(opened), chalet = is(sort, WALL.chalet).mul(opened), ribbed = is(sort, WALL.cladding), modern = is(sort, WALL.modern);
  const metres = vec2(mix(u, along.mul(3.3), opened), mix(v.add(50), level.mul(2.9), opened)); // along the wall and up it, or nearly
  const cell = vec2(floor(along), floor(level)), hole = vec2(fract(along), fract(level)), aside = hole.x.sub(0.5).abs(), ground = step(level, 1), blur = smoothstep(0.5, 0.15, max(fwidth(u), fwidth(v))), fine = smoothstep(0.24, 0.08, fwidth(metres.x).add(fwidth(metres.y)));
  const lofty = both(attic, step(level, storeys), step(storeys.sub(1), level)); // a mansard that is only painted, over the last storey
  const bay = both(opened, step(0, level), step(level, storeys)), chosen = floor(roll(vec2(count, storeys), 5).mul(count).min(count.sub(1))), entrance = both(bay, ground, within(cell.x, chosen.sub(0.5), chosen.add(0.5)), step(0.35, roll(vec2(count, storeys), 6)));
  // A house of a village has walls without an opening here and there; a town keeps its rows.
  const lodged = lofty.oneMinus(), pierced = both(bay, max(town, step(0.24, roll(cell, 1))), entrance.oneMinus()), sold = both(bay, shop, ground);
  const wide = mix(mix(float(0.13), float(0.155), town), float(0.36), modern).mul(own.mul(0.2).add(0.9)), sill = mix(mix(float(0.33), float(0.16), town), float(0.3), modern), head = mix(float(0.76), float(0.82), town);
  const tall = within(hole.y, sill, head), pane = both(pierced, sold.oneMinus(), step(aside, wide), tall), closed = both(pane, lodged, step(0.5, shutters), step(roll(cell, 2), 0.13)), leaf = both(pierced, lodged, sold.oneMinus(), step(0.5, shutters), step(aside, wide.mul(1.95)), step(wide, aside), tall);
  const wings = mix(mix(three(own, '#7f95a3', '#93a08a', '#b9b29d'), three(own, '#6b3a30', '#47584a', '#5b4335'), is(shutters, SHUTTERS.dark)), three(own, '#dcd8cd', '#a9b0ae', '#c5bda9'), is(shutters, SHUTTERS.pale));
  const door = both(entrance, sold.oneMinus(), step(aside, mix(float(0.15), float(0.36), both(town.oneMinus(), step(0.55, own)))), step(hole.y, 0.74)), gate = three(fract(own.mul(7)), '#5d4535', '#7c8a86', '#8d8477');
  const glazed = both(sold, step(aside, 0.43), within(hole.y, 0.06, 0.74)), sign = both(sold, step(aside, 0.47), within(hole.y, 0.74, 0.95)), signs = three(fract(own.mul(13)), '#6d3b34', '#3c4f5c', '#55604c');

  const beams = (() => { // half timbering, over the ground storey: posts, rails, and a brace in one panel out of two
    const post = step(fract(along.mul(2)).sub(0.5).abs(), 0.42).oneMinus(), rail = either(step(hole.y, 0.055), step(0.95, hole.y), step(hole.y.sub(0.28).abs(), 0.022)), lean = fract(along.mul(2)), braced = step(0.45, roll(vec2(floor(along.mul(2)), cell.y), 3));
    return both(timber, step(1, level.add(step(storeys, 1.5))), either(post, rail, both(braced, step(mix(lean, lean.oneMinus(), step(0.72, own)).sub(hole.y).abs(), 0.06))), pane.add(leaf).min(1).oneMinus());
  })();
  const edge = min(along, count.sub(along)).mul(3.3), quoin = both(dressed, step(edge, mix(float(0.32), float(0.55), step(0.5, fract(metres.y.div(0.8)))))), surround = both(dressed, pierced, sold.oneMinus(), step(aside, wide.add(0.035)), within(hole.y, sill.sub(0.05), head.add(0.05)), pane.oneMinus(), leaf.oneMinus());
  const string = both(opened, lodged, max(dressed, town), step(0.9, level), step(hole.y, 0.045), step(0.5, left)), cornice = both(opened, max(dressed, town), within(left, 0, 0.09)), balcony = both(modern, opened, step(0.5, level), step(hole.y, 0.2), step(level, storeys));
  const trim = either(quoin.mul(lodged), surround, string, cornice, both(attic, within(left.sub(1).abs(), 0, 0.05)), both(lofty, pierced, step(aside, wide.add(0.05)), step(hole.y, 0.9), pane.oneMinus())), dressing = mix(paint.mul(1.25).add(0.03), flat('#d9ceb6'), brick.mul(0.75));
  const loft = both(chalet, step(mix(float(1), float(0.55), step(storeys, 1.5)), level)), planks = mix(flat('#7a5638'), flat('#93704c'), own);

  const facade = (() => {
    let wall: Vec3 = mix(mix(paint, planks, loft), dressing, trim.mul(0.8).mul(blur));
    if (real && grain) {
      const course = floor(metres.y.div(0.16)), bricks = vec2(metres.x.div(0.44).add(course.mul(0.5)), metres.y.div(0.16)), bricked = mix(float(1), roll(floor(bricks), 7).mul(0.34).add(0.8), fine), joint = either(step(fract(bricks.x), 0.06), step(fract(bricks.y), 0.16)).mul(fine);
      const row = floor(metres.y.div(0.42)), blocks = vec2(metres.x.div(0.95).add(row.mul(0.37)), metres.y.div(0.42)), cut = either(step(fract(blocks.x), 0.025), step(fract(blocks.y), 0.055)).mul(fine), tint = mix(float(1), roll(floor(blocks), 9).mul(0.14).add(0.93), fine);
      const stones = grain(metres.div(3.1)), patch = real.stain(metres.div(vec2(37, 53)).add(own)), plaster = grain(metres.div(2.5)).g.mul(0.22).add(0.86);
      wall = wall.mul(mix(mix(mix(plaster, tint.mul(cut.mul(-0.22).add(1)).mul(plaster.mul(0.4).add(0.6)), ashlar), stones.g.mul(0.6).add(stones.a.mul(0.25)).add(0.15), rubble), bricked, brick.mul(trim.oneMinus())));
      wall = mix(wall, flat('#b7a897'), joint.mul(brick).mul(trim.oneMinus()).mul(0.55));
      wall = wall.mul(mix(float(1), smoothstep(0.1, 0.35, fract(metres.x.div(0.3)).sub(0.5).abs()).mul(0.16).add(0.88), ribbed.mul(fine))).mul(mix(float(1), step(fract(metres.x.div(0.22)), 0.1).mul(-0.35).add(1), loft.mul(fine)));
      wall = wall.mul(patch.sub(0.5).mul(0.55).add(1)); // weather, over metres
    }
    const foot = smoothstep(0.55, 0.05, mix(metres.y.div(2.9), level, opened)).mul(own.mul(0.22).add(0.08)), shade = both(opened, smoothstep(0.3, 0, left.abs())).mul(0.3); // damp and splashes at the foot, and the shadow of the eave (baked ambient occlusion)
    wall = mix(wall, flat('#6b5340').mul(own.mul(0.5).add(0.75)), beams.mul(blur)).mul(foot.add(shade).oneMinus());
    wall = mix(wall, mix(paint.mul(1.12).add(0.05), paint.mul(0.6), step(0.14, hole.y)), balcony.mul(blur));
    wall = mix(wall, flat('#8a8f95').mul(own.mul(0.25).add(0.85)).mul(grain ? step(fract(metres.y.div(0.3)), 0.12).mul(-0.25).mul(fine).add(1) : 1), both(lofty, trim.oneMinus())); // its slates
    const lattice = grain ? sin(hole.y.mul(190)).mul(0.1).mul(fine).add(0.94) : float(0.95), bars = grain ? max(step(aside, 0.009), step(hole.y.sub(sill.add(head).div(2)).abs(), 0.009)).mul(modern.oneMinus()) : float(0), frame = grain ? both(pane, max(step(wide.sub(0.02), aside), step(head.sub(0.025), hole.y))) : float(0);
    const glass = mix(flat('#2f353a'), flat('#87969f'), roll(cell, 4).mul(roll(cell, 21)).mul(0.9).add(hole.y.mul(0.3))), lit = mix(glass, flat('#dcd7ca'), max(bars, frame).mul(0.85));
    wall = mix(wall, wings.mul(lattice), leaf.add(closed).min(1).mul(blur));
    wall = mix(wall, lit, pane.mul(closed.oneMinus()).mul(blur));
    wall = mix(wall, gate.mul(grain ? step(fract(aside.mul(18)), 0.1).mul(-0.2).add(1) : 1), door.mul(blur));
    return mix(mix(wall, flat('#3a4145'), glazed.mul(blur)), signs, sign.mul(blur));
  })();

  /* ----- roofs: u along the slope, `down` from its ridge ----- */
  const down = v.add(100).negate(), cover = field(1, 8), dormers = both(field(8, 2), roofed), on = (kind: number): Float => is(cover, kind);
  const canal = on(COVER.canal), tiles = on(COVER.tile), slates = on(COVER.slate), zinc = on(COVER.zinc), stone = on(COVER.stone), terrace = on(COVER.terrace), metal = on(COVER.metal), glass = on(COVER.glass);
  const size = vec2(canal.mul(0.24).add(tiles.mul(0.3)).add(slates.mul(0.36)).add(zinc.mul(0.65)).add(stone.mul(0.6)).add(terrace.mul(4)).add(metal.mul(0.5)).add(glass.mul(0.9)), canal.mul(0.42).add(tiles.mul(0.34)).add(slates.mul(0.26)).add(zinc.mul(7)).add(stone.mul(0.45)).add(terrace.mul(5)).add(metal.mul(9)).add(glass.mul(1.6))).max(0.05);
  const course = floor(down.div(size.y)), piece = vec2(u.div(size.x).add(course.mul(0.5).mul(max(tiles, max(slates, stone)))), down.div(size.y)), near = smoothstep(0.7, 0.2, max(fwidth(u.div(size.x)), fwidth(down.div(size.y)))), round = piece.x.mul(2 * Math.PI);
  const light = vec2(u.div(3.4), down.sub(0.35).div(1.7)), dormer = both(dormers, step(fract(light.x).sub(0.5).abs(), 0.2), within(light.y, 0, 1)), window = both(dormers, step(fract(light.x).sub(0.5).abs(), 0.13), within(light.y, 0.15, 0.95));
  const skylight = both(roofed, max(tiles, max(slates, zinc)), dormers.oneMinus(), step(0.95, roll(vec2(floor(u.div(3.1)), floor(down.div(2.4))), 11)), step(fract(u.div(3.1)).sub(0.5).abs(), 0.13), within(fract(down.div(2.4)), 0.3, 0.75));
  const roof = (() => {
    let top: Vec3 = paint;
    if (real && grain) {
      const tone = roll(floor(piece), 13), spread = canal.mul(0.28).add(tiles.mul(0.24)).add(slates.mul(0.2)).add(zinc.mul(0.08)).add(stone.mul(0.45)).add(terrace.mul(0.05)).add(metal.mul(0.05));
      const lap = fract(piece.y), seam = step(fract(piece.x), zinc.mul(0.07).add(slates.mul(0.05)).add(tiles.mul(0.06)).add(stone.mul(0.07)).add(glass.mul(0.06))), hollow = canal.add(metal.mul(0.5)).mul(sin(round.add(Math.PI / 2)).mul(0.2).sub(0.06)), shadow = smoothstep(0.78, 1, lap).mul(canal.add(tiles).add(slates).add(stone).min(1)).mul(0.3);
      const moss = real.stain(vec2(u, down).div(61).add(own)), old = real.stain(vec2(u, down.mul(0.4)).div(17).add(own)), ridge = both(step(down, 0.22), canal.add(tiles).add(slates).min(1));
      top = top.mul(mix(float(1), tone.sub(0.5).mul(spread).add(1).add(hollow).sub(shadow).mul(seam.mul(-0.3).add(1)), near)).mul(old.sub(0.5).mul(0.4).add(1)).mul(moss.sub(0.5).mul(0.5).add(1));
      top = mix(top, mix(flat('#8d8a72'), flat('#6f7058'), own), smoothstep(0.5, 0.75, moss).mul(canal.add(tiles).add(stone).min(1)).mul(0.4)); // lichen
      top = top.mul(ridge.mul(near).mul(0.14).add(1)).mul(mix(float(1), grain(vec2(u, down).div(1.3)).g.mul(0.3).add(0.7), terrace));
    }
    top = mix(mix(top, flat('#d9d2c2'), dormer.mul(near.max(0.6))), flat('#2b333b'), window.mul(near.max(0.6)));
    return mix(top, flat('#39444d'), skylight.mul(near));
  })();

  const uphill = normalize(normalWorldGeometry.xz.add(vec2(1e-4, 0))), wave = sin(round).mul(-0.5).mul(roofed).mul(near).mul(canal.add(metal.mul(0.4)));
  const lamps = either(pane.mul(closed.oneMinus()).mul(step(0.6, roll(cell, 17))).mul(blur), glazed.mul(step(0.35, own)).mul(blur), window.mul(step(0.6, roll(floor(light), 19))).mul(near));
  return {
    colour: mix(mix(paint, facade, walled), roof, roofed),
    /** Where a lamp shows at night, 0 to 1: behind two panes out of five, and in most shops. Far away they melt into their mean. */
    lamps: mix(opened.mul(step(level, storeys)).mul(0.05), lamps, mix(blur, float(1), roofed)),
    normal: transformNormalToView(normalize(normalWorldGeometry.add(vec3(uphill.y.negate(), 0, uphill.x).mul(wave)))),
  };
}
