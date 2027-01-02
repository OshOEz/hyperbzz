// The real land around a village of ours, brought to what its picture shows: `land` of its decor.json. Pure: whatever reads the ground of a tile goes through it.
import { spotAt, tileOf, type Decor, type High, type Spot } from '../../../commun/decor.ts';
import { Grid, tileKey, type Point, type Tile } from '../../../commun/tile.ts';
import { DECORS } from './decor.ts';
import { Ground, SIDE, area, clamp, clip, hash, lerp, nearest, signedArea, smoothstep, spans, type P } from './ground.ts';
import { FIR_WOOD } from './trees.ts';

const SLOPE = 60; // metres around that land where the real relief comes back (choix de l'agent)
const FINE = { reach: 46, soft: 8, grain: 0.5, most: 4, flat: 0.3, same: 0.02, paved: 0.06 }; // metres: how far from its middle the ground of a village is drawn finely, over how many it goes back to that of the tile, between two readings, the side of the largest square, how far a square may be from what it joins, what nobody sees, and what the flagstones still hide (choix de l'agent)
const BLOCK = 20, UNDER = 0.5; // metres: the side of what goes down as one, that of a cell of the plainer relief (FAR_STEP), and how far under the fine ground it goes: nearer, the two would flicker from afar
const CRAG = { wide: 1.8, grows: 0.45, crack: 0.45, deep: 0.8 }; // metres: how wide the blocks of a cliff are, and how much more for each metre they stand out; how wide a crack is, and how far back it goes for each of these metres (choix de l'agent)
type Sides = ((p: P) => number)[];

const sizeOf = (rings: P[][]) => rings.reduce((sum, ring, i) => sum + (i ? -1 : 1) * area(ring), 0);
/**
 * What of a shape lies on the near side of a line, `side` positive: one shape for each piece. `clip` would leave the pieces of a hollow outline joined by an edge without width, and a hole that is cut against the edge
 * of its outline: neither can be drawn in triangles. Here the line is crossed an even number of times, and its crossings, two by two along it, close the pieces.
 */
function cut(rings: P[][], side: Sides[number]): P[][][] {
  const whole: P[][] = [], parts: P[][] = [];
  for (const ring of rings) {
    const far = ring.map(side), n = ring.length, first = far.findIndex((v, i) => v >= 0 && far[(i + n - 1) % n] < 0);
    if (first < 0) { if (far[0] >= 0) whole.push(ring); continue; }
    const on = (i: number, k: number): P => { const t = far[i] / (far[i] - far[k]); return [lerp(ring[i][0], ring[k][0], t), lerp(ring[i][1], ring[k][1], t)]; };
    for (let m = 0; m < n; m++) {
      const i = (first + m) % n, before = (i + n - 1) % n, after = (i + 1) % n;
      if (far[i] < 0) continue;
      if (far[before] < 0) parts.push([on(before, i)]);
      parts.at(-1)!.push(ring[i]);
      if (far[after] < 0) parts.at(-1)!.push(on(i, after));
    }
  }
  const ends = parts.flatMap((part, i) => [{ i, last: false, at: part[0] }, { i, last: true, at: part.at(-1)! }]), spread = (k: 0 | 1) => Math.max(...ends.map(({ at }) => at[k])) - Math.min(...ends.map(({ at }) => at[k])), along = spread(0) > spread(1) ? 0 : 1;
  ends.sort((a, b) => a.at[along] - b.at[along]);
  const used = new Set<number>(), loops: P[][] = [];
  for (const { i: from } of ends) if (!used.has(from)) {
    const loop: P[] = [];
    for (let i = from, back = false; !used.has(i);) {
      used.add(i); loop.push(...(back ? parts[i].toReversed() : parts[i]));
      const k = ends.findIndex(end => end.i === i && end.last !== back), next = ends[k ^ 1]; i = next.i; back = next.last;
    }
    loops.push(loop);
  }
  const big = (ring: P[]) => ring.length > 2 && area(ring) > 1, outlines = [...(whole[0] === rings[0] ? [whole[0]] : []), ...loops].filter(big), holes = whole.filter(ring => ring !== rings[0] && big(ring));
  return outlines.map(outline => [outline, ...(outlines.length > 1 ? holes.filter(([[x, y]]) => spans([outline], [1, 0], y).some(([a, b]) => x > a && x < b)) : holes)]);
}
/** What is left of a shape outside: what is beyond the first side, then beyond the second one, and so on. The shape itself when it does not come in. */
function leftOf(rings: P[][], sides: Sides): P[][][] {
  const out: P[][][] = [];
  let within = [rings];
  for (const side of sides) { out.push(...within.flatMap(one => cut(one, p => -side(p)))); within = within.flatMap(one => cut(one, side)); }
  return within.length ? out : [rings];
}
/** What of it lies within them all. */
const keptIn = (rings: P[][], sides: Sides): P[][][] => sides.reduce((left, side) => left.flatMap(one => cut(one, side)), [rings]);
/** The stretches of a line outside an outline without a hollow, given how far a point is within each of its sides. */
function stretches(line: P[], sides: Sides): P[][] {
  const out: P[][] = [];
  let open = false;
  const go = (p: P, q: P) => { if (open) out.at(-1)!.push(q); else out.push([p, q]); open = true; };
  for (let i = 1; i < line.length; i++) {
    const p = line[i - 1], q = line[i], at = (t: number) => p.map((v, k) => lerp(v, q[k], t));
    let from = 0, to = 1; // what lies inside, along pq
    for (const side of sides) { const a = side(p), b = side(q); if (a < 0 && b < 0) to = -1; else if (a < 0) from = Math.max(from, a / (a - b)); else if (b < 0) to = Math.min(to, a / (a - b)); }
    if (from >= to) { go(p, q); continue; }
    if (from > 0) go(p, at(from));
    open = false;
    if (to < 1) go(at(to), q);
  }
  return out;
}

/** How far the face of a cliff of upright blocks stands back from its line, at a point: each block of its own, up to `most` metres before or behind, and the cracks between them (Voronoi cells, F2 - F1). */
function block(x: number, y: number, most: number): number {
  const wide = CRAG.wide + CRAG.grows * most, a = x / wide, b = y / wide, i = Math.floor(a), j = Math.floor(b);
  let near = 9, next = 9, back = 0;
  for (let v = j - 1; v <= j + 1; v++) for (let u = i - 1; u <= i + 1; u++) {
    const far = Math.hypot(u + 0.15 + 0.7 * hash(u, v) - a, v + 0.15 + 0.7 * hash(v, u + 7) - b);
    if (far < near) { next = near; near = far; back = 2 * hash(u + 3, v + 5) - 1; } else if (far < next) next = far;
  }
  return most * (back + CRAG.deep * smoothstep(CRAG.crack, 0, (next - near) * wide));
}

/** The height that the levels of a village make of the real one, each over those before it, and what they may touch: its corners, and how far around them. */
function shaper(decor: Decor) {
  const { z, levels = [] } = decor.land!, all = levels.map(level => {
    const way = 'way' in level, at = (way ? level.way : [...level.line, level.line[0]]).map((spot: Spot | High): P => [...spotAt(decor, spot), spot[2] ?? 0]), half = way ? level.size / 2 : 0, { fade } = level, crags = (!way && level.crags) || 0, reach = half + fade + crags;
    const [west, south] = [0, 1].map(k => Math.min(...at.map(p => p[k])) - reach), [east, north] = [0, 1].map(k => Math.max(...at.map(p => p[k])) + reach);
    return { at, up: way ? null : level.up, half, fade, crags, reach, west, south, east, north };
  });
  return { reached: all.map(({ at, reach }) => ({ at, reach })), shape(x: number, y: number, real: number): number {
    for (const { at, up, half, fade, crags, west, south, east, north } of all) {
      if (x < west || x > east || y < south || y > north) continue;
      const near = nearest([x, y], at), out = up === null ? Math.max(0, near.far - half) : spans([at], [1, 0], y).some(([a, b]) => x >= a && x <= b) ? crags && -near.far : near.far, share = 1 - Math.max(0, crags && Math.abs(out) < fade + 2 * crags ? out + block(x, y, crags) : out) / fade;
      if (share > 0) real = lerp(real, z + (up ?? near.up), fade > 6 ? smoothstep(0, 1, share) : share);
    }
    return real;
  } };
}
type Shape = ReturnType<typeof shaper>['shape'];

/** The relief of a tile as those levels want it. Around the village that stands on it, a finer one hides it: there it goes down in whole blocks, under the lowest point of each, so that it never comes through, neither near nor far. */
function carved(decor: Decor, real: Grid, shape: Shape): Grid {
  const { x: west, y: south, step, cols } = real, north = south + SIDE, base = new Ground(real).grid, shaped = new Grid(west, south, step, cols, base.z.map((v, k) => shape(west + (k % cols) * step, north - Math.floor(k / cols) * step, v)));
  if (tileOf(decor) !== tileKey(west / 1000, south / 1000)) return shaped;
  const drawn = new Ground(shaped), old = drawn.grid, { soft, grain, most, same } = FINE, { flat = FINE.flat, reach = FINE.reach } = decor.land ?? {}, n = BLOCK / grain, k = step / grain;
  const [first, back] = [decor.x - west, north - decor.y].map(v => clamp(Math.floor((v - reach) / BLOCK) - 1, 0, SIDE / BLOCK)), [last, front] = [decor.x - west, north - decor.y].map(v => clamp(Math.ceil((v + reach) / BLOCK) + 1, 0, SIDE / BLOCK));
  const wide = last - first, deep = front - back, across = wide * n + 1, down = deep * n + 1, z = new Float32Array(across * down), sizes = new Uint8Array((across - 1) * (down - 1)), x0 = west + first * BLOCK, y0 = north - back * BLOCK;
  const blocks = Array.from({ length: wide * deep }, (_, b) => ({ i: b % wide, j: Math.floor(b / wide), own: false, low: Infinity }));
  /** Every point from one corner of a square to the other one. */
  const each = (i: number, j: number, size: number, use: (at: number, u: number, v: number) => void) => { for (let v = 0; v <= size; v++) for (let u = 0; u <= size; u++) use((j + v) * across + i + u, u / size, v / size); };
  const fixed = new Uint8Array(z.length).fill(1), moved = new Uint8Array(z.length); // the edge of the fine ground is that of the tile
  const paved = decor.dressing.filter(({ kind }) => kind === 'flagstones').map(({ line = [] }) => line.map(spot => spotAt(decor, spot as Spot))), floor = z.map((_, at) => (paved.some(line => spans([line], [1, 0], y0 - Math.floor(at / across) * grain).some(([a, b]) => x0 + (at % across) * grain >= a && x0 + (at % across) * grain <= b)) ? 1 : 0));
  for (let at = 0; at < z.length; at++) {
    const x = x0 + (at % across) * grain, y = y0 - Math.floor(at / across) * grain, was = old.height(x, y), share = clamp((Math.min(reach - Math.hypot(x - decor.x, y - decor.y), Math.min(x - west, west + SIDE - x, y - south, north - y) - BLOCK) / soft), 0, 1);
    z[at] = share ? lerp(was, shape(x, y, base.height(x, y)), share) : was;
    if (Math.abs(z[at] - was) > same) moved[at] = 1;
  }
  for (const block of blocks) { each(block.i * n, block.j * n, n, at => { if (moved[at]) block.own = true; }); if (block.own) each(block.i * n, block.j * n, n, at => { fixed[at] = 0; }); }
  for (const { i, j, own } of blocks) if (!own) each(i * n, j * n, n, at => { fixed[at] = 1; });
  // Squares, from the largest: each one that is nearly flat is drawn whole, and all its points move onto its two facets, as in `Ground`.
  const facet = (i: number, j: number, size: number) => { const [nw, ne, sw, se] = [[0, 0], [size, 0], [0, size], [size, size]].map(([u, v]) => z[(j + v) * across + i + u]); return (u: number, v: number) => (u > v ? nw + (ne - nw) * u + (se - ne) * v : nw + (sw - nw) * v + (se - sw) * u); };
  const joined: [i: number, j: number, size: number][] = [];
  const join = (i: number, j: number, size: number): void => {
    const on = facet(i, j, size); let whole = true;
    if (size > 1) each(i, j, size, (at, u, v) => { if (Math.abs(z[at] - on(u, v)) > (fixed[at] ? same : floor[at] ? Math.min(FINE.paved, flat) : flat)) whole = false; });
    if (whole) joined.push([i, j, size]); else for (const u of [0, size / 2]) for (const v of [0, size / 2]) join(i + u, j + v, size / 2);
  };
  for (const { i, j, own } of blocks) if (own) for (let v = 0; v < n; v += most / grain) for (let u = 0; u < n; u += most / grain) join(i * n + u, j * n + v, most / grain);
  for (const [i, j, size] of joined.sort((a, b) => b[2] - a[2])) {
    const on = facet(i, j, size); each(i, j, size, (at, u, v) => { z[at] = on(u, v); });
    for (let v = 0; v < size; v++) sizes.fill(size, (j + v) * (across - 1) + i, (j + v) * (across - 1) + i + size);
  }
  const low = new Float32Array(old.z.length).fill(Infinity), nodes = (i: number, j: number) => Array.from({ length: (BLOCK / step + 1) ** 2 }, (_, m) => ((back + j) * BLOCK / step + Math.floor(m / (BLOCK / step + 1))) * cols + (first + i) * BLOCK / step + m % (BLOCK / step + 1));
  for (const { i, j, own } of blocks) if (own) { let least = Infinity; each(i * n, j * n, n, at => { least = Math.min(least, z[at]); }); for (const node of nodes(i, j)) low[node] = Math.min(low[node], least - UNDER); }
  if (!joined.length) return shaped;
  // Beside them, the tile has lost an edge: the fine ground takes its place there too, with the very squares of the tile.
  for (const { i, j, own } of blocks) if (!own && nodes(i, j).some(node => low[node] < Infinity)) for (let v = 0; v < n; v += k) for (let u = 0; u < n; u += k) {
    const size = drawn.square((first * n + i * n + u) / k, (back * n + j * n + v) / k).size * k;
    for (let row = 0; row < k; row++) sizes.fill(size, (j * n + v + row) * (across - 1) + i * n + u, (j * n + v + row) * (across - 1) + i * n + u + k);
  }
  return new Grid(west, south, step, cols, old.z.map((v, node) => (low[node] < Infinity ? low[node] : v)), { grid: new Grid(x0, y0 - deep * BLOCK, grain, across, z), sizes });
}

/** A tile as the villages of ours want it: level where they stand, free there of the fields, the trees, the hedges, the roads and the houses that no picture shows, and with their own far fields, water and woods. The real water stays, unless `drained`; the real woods go from what is `cleared` too. */
export function landed(tile: Tile, decors: Decor[] = DECORS): Tile {
  for (const decor of decors) if (decor.land) {
    const { z: level, line, crops, levels, moor, water = [], woods = [], cleared = [], felled = [], slope = SLOPE, drained, thin = 1, conifers } = decor.land, kindOf = (kind: string) => (conifers ? FIR_WOOD : kind), { reached, shape } = shaper(decor), lay = (spots: Spot[]): Point[] => spots.map(spot => spotAt(decor, spot)), outline = lay(line), way = Math.sign(signedArea(outline));
    const edgesOf = (outline: Point[]) => outline.map(([x, y], i) => { const [a, b] = outline[(i + 1) % outline.length], l = Math.hypot(a - x, b - y); return { x, y, u: (a - x) / l, v: (b - y) / l, l }; });
    const sidesOf = (edges: ReturnType<typeof edgesOf>, way: number): Sides => edges.map(({ x, y, u, v }) => p => way * (u * (p[1] - y) - v * (p[0] - x)));
    const edges = edgesOf(outline), sides = sidesOf(edges, way), inside = (p: P) => sides.every(side => side(p) >= 0), around = (rings: Spot[][]) => rings.map(lay).map(ring => sidesOf(edgesOf(ring), Math.sign(signedArea(ring)))), bare = [sides, ...around(cleared)], open = [sides, ...around(felled)];
    const away = (p: P) => (inside(p) ? 0 : Math.min(...edges.map(({ x, y, u, v, l }) => { const t = clamp((p[0] - x) * u + (p[1] - y) * v, 0, l); return Math.hypot(x + u * t - p[0], y + v * t - p[1]); })));
    const { ground: { x, y, step, cols, rows, z } } = tile, east = x + (cols - 1) * step, north = y + (rows - 1) * step;
    const beyond = ({ at, reach }: { at: P[]; reach: number }) => at.every(p => p[0] < x - reach) || at.every(p => p[0] > east + reach) || at.every(p => p[1] < y - reach) || at.every(p => p[1] > north + reach);
    if ([{ at: outline, reach: levels ? 0 : slope }, ...reached, ...[...[...water, ...woods].map(({ line }) => line), ...cleared, ...felled, ...(moor ? [moor] : [])].map(line => ({ at: lay(line), reach: 0 }))].every(beyond)) continue;
    /** What of an outline is on this tile: none when it is under a square metre. */
    const onTile = (spots: Spot[]): Point[][] => { const whole = lay(spots), part = [(p: P) => p[0] - x, (p: P) => east - p[0], (p: P) => p[1] - y, (p: P) => north - p[1]].reduce<P[]>(clip, whole) as Point[]; return part.length > 2 && area(part) > 1 ? [part] : []; };
    const shapes = <T extends { rings: Point[][] }>(list: T[]) => list.flatMap(one => leftOf(one.rings, sides).map(rings => ({ ...one, rings: rings as Point[][] })));
    const lines = <T extends { line: Point[] }>(list: T[]) => list.flatMap(one => stretches(one.line, sides).map(line => ({ ...one, line: line as Point[] })));
    const plain = !levels && !crops.length; // no fields nor levels of its own to cover the ground
    const ofGround = <T extends { rings: Point[][] }>(list: T[], ways: Sides[]) => list.flatMap(one => ways.flatMap(sides => keptIn(one.rings, sides).map(rings => ({ ...one, rings: rings as Point[][] }))));
    tile = {
      // Its ground keeps the colours around it, or its land would show as a pale rectangle.
      ...tile, ...(plain && { cleared: { crops: [...(tile.cleared?.crops ?? []), ...ofGround(tile.crops, [sides])], woods: [...(tile.cleared?.woods ?? []), ...ofGround(tile.woods, bare)] } }), ...(conifers && { firs: true as const }), ...(moor && { moor: { line: lay(moor), style: decor.style } }), ground: levels ? carved(decor, tile.ground, shape) : new Grid(x, y, step, cols, z.map((v, k) => lerp(level, v, smoothstep(0, slope, away([x + (k % cols) * step, north - Math.floor(k / cols) * step]))))),
      crops: [...shapes(tile.crops), ...crops.map(({ code, rows, line }) => ({ code, axis: ((90 - decor.heading - rows) % 180 + 180) % 180, rings: [lay(line)] }))],
      woods: [...tile.woods.flatMap(wood => bare.reduce<P[][][]>((left, sides) => left.flatMap(rings => leftOf(rings, sides)), [wood.rings]).map(rings => (thin === 1 && !conifers && rings === wood.rings ? wood : { ...wood, kind: kindOf(wood.kind), rings: rings as Point[][], trees: Math.round(wood.trees * thin * sizeOf(rings as Point[][]) / sizeOf(wood.rings)) }))), ...woods.flatMap(({ line, height, trees }) => onTile(line).map(ring => ({ kind: kindOf('Bois'), height, trees: Math.round(trees * area(ring) / area(lay(line))), rings: [ring], ...(plain && { bare: true as const }) })))],
      streams: drained ? lines(tile.streams) : tile.streams, basins: [...(drained ? shapes(tile.basins) : tile.basins), ...water.flatMap(({ up, line, dry = [], shore }) => onTile(line).map(ring => ({ kind: 'Plan d\'eau', permanent: true, up: level + up, ...(shore && { shore: lay(shore) }), rings: [ring, ...dry.flatMap(onTile)] })))], hedges: lines(tile.hedges), roads: lines(tile.roads),
      buildings: tile.buildings.filter(({ rings }) => !sides.reduce<P[]>(clip, rings[0]).length), trees: tile.trees.filter(({ x, y }) => !open.some(sides => sides.every(side => side([x, y]) >= 0))),
    };
  }
  return tile;
}
/** The relief that is drawn, and that all stands on: around a village with levels, in its own squares, far smaller than those of the tile. */
export function groundOf(tile: Tile, decors?: Decor[]): Ground {
  const ground = new Ground(landed(tile, decors).ground), { finer } = ground.grid;
  if (!finer) return ground;
  const { grid: { x, y, rows, cols, step }, sizes } = finer, k = ground.step / step, left = (x - tile.ground.x) / step, back = (tile.ground.y + SIDE - y) / step - rows + 1;
  return ground.like({ step, cells: SIDE / step, square(i, j) {
    const u = i - left, v = j - back, size = u >= 0 && v >= 0 && u < cols - 1 && v < rows - 1 ? sizes[v * (cols - 1) + u] : 0;
    if (size) return { i: i - i % size, j: j - j % size, size };
    const far = ground.square(Math.floor(i / k), Math.floor(j / k)); return { i: far.i * k, j: far.j * k, size: far.size * k };
  } });
}
