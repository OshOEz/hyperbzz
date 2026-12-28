// What stands under a place of a line, which kinds of village it allows, where their floors go, and which kind each station takes.
// The trees are given, as the engine plants them: outils/villages.mjs fetches them. The game never calls this: it reads sites.json.
import { KINDS, LEVELS, type Kind, type Place } from './kinds.ts';
import { gridConvergence, pointAt, type Line } from './line.ts';
import { tileKey, type Point, type Tile } from './tile.ts';

/* ---------- what covers the ground ---------- */
const SIDE = 1000; // metres of a tile
/** What covers a square metre: one bit each. ROAD is also a small stream: nobody builds in it, and it is too narrow to live on. */
export const BUILT = 1, ROAD = 2, WATER = 4, TREE = 8, ROW = 16;
const ROWED = ['LAV', 'PRF', 'BTH', 'BDH', 'AVH', 'ORH', 'TTH', 'SGH', 'EPE', 'PME', 'ARP', 'AAR']; // the crops drawn as rows, see moteur/src/build/crops.ts
const RIDGE = 1.5; // metres from the eave of a roof to what stands on it, on average

/** Lambert-93, metres. `r`: of the crown. */
export type Tree = { x: number; y: number; r: number; height: number };

/** One tile, metre by metre: what covers it, and the altitude of the highest thing. */
function survey(tile: Tile, trees: Tree[]) {
  const { ground } = tile, X = ground.x, Y = ground.y;
  const what = new Uint8Array(SIDE * SIDE), top = new Float32Array(SIDE * SIDE).fill(-Infinity);
  const mark = (i: number, j: number, bit: number, z: number) => {
    if (i < 0 || j < 0 || i >= SIDE || j >= SIDE) return;
    const k = j * SIDE + i;
    what[k] |= bit;
    top[k] = Math.max(top[k], z);
  };
  const fill = (rings: Point[][], bit: number, z = -Infinity) => {
    const ys = rings[0].map(p => p[1] - Y);
    for (let j = Math.max(0, Math.floor(Math.min(...ys))); j <= Math.min(SIDE - 1, Math.max(...ys)); j++) {
      const y = Y + j + 0.5, cuts: number[] = [];
      for (const ring of rings) ring.forEach(([a, b], i) => {
        const [c, d] = ring[(i + 1) % ring.length];
        if (b > y !== d > y) cuts.push(a + (y - b) / (d - b) * (c - a) - X);
      });
      cuts.sort((p, q) => p - q);
      for (let n = 0; n + 1 < cuts.length; n += 2) for (let i = Math.max(0, Math.floor(cuts[n])); i <= Math.min(SIDE - 1, Math.floor(cuts[n + 1])); i++) mark(i, j, bit, z);
    }
  };
  const disc = (x: number, y: number, r: number, bit: number, z = -Infinity) => {
    for (let i = Math.floor(x - r - X); i <= x + r - X; i++) for (let j = Math.floor(y - r - Y); j <= y + r - Y; j++) {
      if (Math.hypot(i + 0.5 + X - x, j + 0.5 + Y - y) <= r) mark(i, j, bit, z);
    }
  };
  const along = (line: Point[], r: number, bit: number) => {
    for (let n = 1; n < line.length; n++) {
      const [a, b] = line[n - 1], [c, d] = line[n], long = Math.hypot(c - a, d - b) || 1;
      for (let s = 0; s <= long; s++) disc(a + (c - a) * s / long, b + (d - b) * s / long, r, bit);
    }
  };

  for (const { rings, height } of tile.buildings) {
    const feet = rings[0].map(([x, y]) => ground.height(x, y)), foot = feet.reduce((a, b) => a + b) / feet.length;
    fill(rings, BUILT, Math.max(foot + (height || 3), Math.max(...feet) + 2) + RIDGE); // 3: when IGN does not give the height
  }
  for (const { line, width } of tile.roads) if (width) along(line, width / 2 + 0.5, ROAD); // a path has no width: it may be built on
  for (const { rings } of tile.basins) fill(rings, WATER);
  for (const { line, permanent } of tile.streams) if (permanent) along(line, 3, ROAD);
  for (const { x, y, r, height } of trees) disc(x, y, Math.max(0.5, r), TREE, ground.height(x, y) + height);
  for (const { code, rings } of tile.crops) if (ROWED.includes(code.slice(0, 3))) fill(rings, ROW);
  return { what, top };
}

/** What stands around a line. A tile that is not there is null, never an error. */
export function terrain(line: Line, tileOf: (key: string) => Tile | null, treesOf: (key: string) => Tree[]) {
  const seen = new Map<string, ReturnType<typeof survey>>();
  /** At a point of the map: what covers it, and the altitudes of the ground and of the highest thing. */
  const at = (x: number, y: number) => {
    const key = tileKey(Math.floor(x / SIDE), Math.floor(y / SIDE)), tile = tileOf(key);
    if (!tile) return null;
    let known = seen.get(key);
    if (!known) seen.set(key, known = survey(tile, treesOf(key)));
    const k = Math.floor(y - tile.ground.y) * SIDE + Math.floor(x - tile.ground.x), ground = tile.ground.height(x, y);
    return { what: known.what[k], ground, top: Math.max(ground, known.top[k]) };
  };
  /** From metres right of the axis of the station of the halt at `s`, and ahead of it, to the map: as `placeAt` in moteur/src/scene/station.ts. `z`: of the line there. */
  const map = (s: number, right: number, ahead: number): { x: number; y: number; z: number } => {
    const { x, y, z, heading } = pointAt(line, s + 9 + ahead), yaw = (gridConvergence(x, y) - heading) * Math.PI / 180;
    return { x: x + right * Math.cos(yaw), y: y + right * Math.sin(yaw), z };
  };
  const under = (s: number, right: number, ahead: number) => {
    const { x, y } = map(s, right, ahead);
    return at(x, y);
  };
  return { at, map, under };
}
export type Terrain = ReturnType<typeof terrain>;

/* ---------- what it allows ---------- */
/** What a kind wants under a floor. `suits`: share of the floor over it. `floor`: metres over the highest ground, or the highest top, under it. `flat`: metres of slope at most under any floor. `steep` and `uneven`: at least, and at most, under the inn alone. */
type Ground = { suits: number; wants: (what: number) => boolean; over: 'ground' | 'top'; floor: number; flat?: number; steep?: number; uneven?: number };
export const GROUNDS: Record<'clearing' | 'water' | 'roofs' | 'canopy' | 'ledge', Ground> = {
  clearing: { suits: 1, wants: w => !(w & (BUILT | ROAD | WATER | TREE | ROW)), over: 'ground', floor: 0.15, flat: 1.2 },
  water: { suits: 1, wants: w => !!(w & WATER) && !(w & (BUILT | ROAD | TREE)), over: 'ground', floor: 2.2 },
  roofs: { suits: 0.6, wants: w => !!(w & BUILT), over: 'top', floor: 0.3, uneven: 6 },
  canopy: { suits: 0.5, wants: w => !!(w & TREE) && !(w & (BUILT | WATER)), over: 'top', floor: 0.3, uneven: 14 },
  ledge: { suits: 1, wants: w => !(w & (BUILT | ROAD | WATER)), over: 'ground', floor: 0.3, steep: 2.6 },
};
/** Metres, but `homes`, their number at least. `gangway` and `ride`: at most. `mast`: a longer ride is one. `barge`: of water, at the narrowest. `inn` and `home`: under the quay, at least. `apart`: up or down between a home and the inn, at most. */
export const REACH = { gangway: 36, ride: 60, mast: 60, barge: 60, inn: 3.6, home: 3.2, apart: 14, homes: 4 };
const DECK = GROUNDS.water.floor - 0.6; // metres: how much lower than a floor on stilts the deck of a barge is

/** Metres right and ahead of its middle. */
type Size = [west: number, east: number, back: number, front: number];
const LANDING: Size = [-1.4, 1.4, -1.4, 1.4], INN: Size = [-2.4, 2.1, -1.9, 3.8], HOME: Size = [-1.6, 1.6, -1.6, 1.6], EMBLEM: Size = [-1.3, 1.3, -1.3, 1.3];

/** The lowest and the highest of what holds a floor; null where it may not be. */
function holds(t: Terrain, s: number, g: Ground, right: number, ahead: number, size: Size): { low: number; high: number } | null {
  const [west, east, back, front] = size, ground = [Infinity, -Infinity], top = [Infinity, -Infinity];
  let all = 0, good = 0;
  for (let i = 0; i <= 5; i++) for (let j = 0; j <= 6; j++) {
    const u = t.under(s, right + west + (east - west) * i / 5, ahead + back + (front - back) * j / 6);
    if (!u) return null;
    all++;
    if (g.wants(u.what)) good++;
    ground[0] = Math.min(ground[0], u.ground); ground[1] = Math.max(ground[1], u.ground);
    top[0] = Math.min(top[0], u.top); top[1] = Math.max(top[1], u.top);
  }
  const slope = ground[1] - ground[0], [low, high] = g.over === 'ground' ? ground : top;
  if (good / all < g.suits || (g.flat && slope > g.flat)) return null;
  if (size === INN && ((g.steep && slope < g.steep) || (g.uneven && top[1] - top[0] > g.uneven))) return null;
  return { low, high };
}

/** A kind that holds at a station. Metres; `up` is here an altitude. `gangway`: from the quay to the carrier. `homes`: some that would hold, only to be counted: the places of a site are those of `siteOf`. */
export type Option = { kind: Kind; gangway: number; ride: number; top: Place; foot: Place; inn: Place; homes: Place[] };

const QUAY = { right: -7.4, ahead: 1.4, up: -0.9 }; // metres from the line: where the carrier hangs, at the edge of the planks
/** Altitude of the planks of the station. */
const quayOf = (t: Terrain, s: number) => t.map(s, 0, QUAY.ahead).z + QUAY.up;
/** Where the carrier may land, the nearest first: under the edge of the quay, then every 2 m, to the left only. */
const LANDINGS: [right: number, ahead: number, gangway: number][] = [];
for (let right = 0; right >= -REACH.gangway; right -= 2) for (let ahead = -REACH.gangway; ahead <= REACH.gangway; ahead += 2) {
  const gangway = Math.hypot(right, ahead);
  if (gangway <= REACH.gangway) LANDINGS.push([QUAY.right + right, QUAY.ahead + ahead, gangway]);
}
LANDINGS.sort((p, q) => p[2] - q[2]);

/** The first place of a village on a ground, from the nearest landing to the farthest; null when there is none. */
function placeOn(t: Terrain, s: number, g: Ground): Omit<Option, 'kind'> | null {
  const quay = quayOf(t, s);
  const floorAt = (right: number, ahead: number, size: Size) => { const u = holds(t, s, g, right, ahead, size); return u && u.high + g.floor; };
  /** The gangway goes over all it crosses, with 1.5 m to spare. */
  const clear = (right: number, ahead: number, gangway: number) => {
    for (let d = 2; d < gangway; d += 2) {
      const u = t.under(s, QUAY.right + (right - QUAY.right) * d / gangway, QUAY.ahead + (ahead - QUAY.ahead) * d / gangway);
      if (!u || u.top > quay - 1.5) return false;
    }
    return true;
  };
  /** Behind the landing: the nearest to 7.5 m behind and 1.5 m to the left. */
  const innOf = (right: number, ahead: number): Place | null => {
    let inn: Place | null = null, least = Infinity;
    for (let da = -10; da <= -4; da++) for (let dr = -6; dr <= 4; dr++) {
      const off = Math.abs(da + 7.5) + 0.7 * Math.abs(dr + 1.5), r = right + dr, a = ahead + da;
      if (off >= least) continue;
      const floor = floorAt(r, a, INN);
      if (floor === null || quay - floor < REACH.inn) continue;
      const eye = t.under(s, r + 2.5, a - 4.6); // of the view at rest
      if (!eye || floor + 2.55 - eye.top < 0.4) continue;
      inn = [r, floor, a]; least = off;
    }
    return inn;
  };
  const homesOf = (right: number, ahead: number, inn: Place): Place[] => {
    const homes: Place[] = [];
    for (let d = 8; d <= 28; d += 2) for (let q = -11; q <= 11; q++) {
      const way = q * 0.12 - 0.1, r = inn[0] + d * Math.sin(way), a = inn[2] + d * Math.cos(way);
      if (Math.hypot(r - right, a - ahead) < 4.2 || homes.some(([x, , y]) => Math.hypot(x - r, y - a) < 5.5)) continue;
      const floor = floorAt(r, a, HOME);
      if (floor !== null && quay - floor >= REACH.home && Math.abs(floor - inn[1]) <= REACH.apart) homes.push([r, floor, a]);
    }
    return homes;
  };
  for (const [right, ahead, gangway] of LANDINGS) {
    const landing = clear(right, ahead, gangway) ? floorAt(right, ahead, LANDING) : null, inn = landing === null ? null : innOf(right, ahead);
    if (landing === null || !inn) continue;
    const homes = homesOf(right, ahead, inn);
    if (homes.length >= REACH.homes) return { gangway, ride: quay - Math.max(landing, inn[1]), top: [right, quay, ahead], foot: [right, landing, ahead], inn, homes };
  }
  return null;
}

/** The kinds that hold at the station of the halt at `s`, with their places. In the air, it always may: see `hungSite`. */
export function optionsAt(t: Terrain, s: number): Option[] {
  const out: Option[] = [];
  const add = (kind: Kind, found: Omit<Option, 'kind'>) => { if (kind === 'mast' || found.ride <= REACH.ride) out.push({ kind, ...found }); };
  for (const [name, ground] of Object.entries(GROUNDS)) {
    const found = placeOn(t, s, ground);
    if (!found) continue;
    if (name === 'clearing') add(found.ride > REACH.mast ? 'mast' : 'clearing', found);
    else if (name !== 'water') add(name as Kind, found);
    else {
      add('stilts', found);
      const down = ([right, up, ahead]: Place): Place => [right, up - DECK, ahead];
      if (widthAt(t, s, found.foot) >= REACH.barge) add('barge', { ...found, ride: found.ride + DECK, foot: down(found.foot), inn: down(found.inn), homes: found.homes.map(down) });
    }
  }
  return out;
}

/** The narrowest way across the water that holds a place, in metres. */
function widthAt(t: Terrain, s: number, [right, , ahead]: Place): number {
  const { x, y } = t.map(s, right, ahead), wet = (u: number, v: number) => !!((t.at(u, v)?.what ?? 0) & WATER);
  let least = Infinity;
  for (let k = 0; k < 18; k++) {
    const c = Math.cos(k * Math.PI / 18), d = Math.sin(k * Math.PI / 18);
    let n = 0; // the survey also takes the metres that the bank cuts: one too many, as this one
    for (const way of [1, -1]) for (let l = 1; l < 400 && wet(x + way * c * l, y + way * d * l); l++) n++;
    least = Math.min(least, n);
  }
  return least;
}

/** What the view is worth: metres between the lowest ground and the highest, 150 m around. */
export function dropAround(t: Terrain, s: number): number {
  const { x, y } = t.map(s, 0, 0);
  let low = Infinity, high = -Infinity;
  for (let i = -150; i <= 150; i += 10) for (let j = -150; j <= 150; j += 10) {
    const ground = Math.hypot(i, j) <= 150 ? t.at(x + i, y + j)?.ground : undefined;
    if (ground !== undefined) { low = Math.min(low, ground); high = Math.max(high, ground); }
  }
  return high - low;
}

/* ---------- the kind of each village ---------- */
export type Station = { id: string; options: Pick<Option, 'kind' | 'gangway' | 'ride'>[]; drop: number };
type Count = Partial<Record<Kind, number>>;
/** From the rarest ground to the commonest: it decides between equals. */
const RARE: Kind[] = ['ledge', 'barge', 'stilts', 'canopy', 'roofs', 'clearing'];
const MASTS = 10; // on the whole network; one a line
/** Villages of one kind at most, on a line of `n`. */
const capOf = (n: number) => (n >= 8 ? Math.floor(n * 0.3) : n >= 4 ? 2 : 1);

/** The kind of each station of a line, in the order of the journey. The same stations always give the same kinds. `network`: villages of each kind on the other lines. `before`: the last kind of every line that ends where this one begins. `after`: the first kind of the line that begins where it ends. `told`: where a rule had to give way. */
export function choose(stations: Station[], network: Count = {}, before: Kind[] = [], after: Kind[] = []): { kinds: Kind[]; told: string[] } {
  const n = stations.length, cap = capOf(n), kinds: (Kind | null)[] = stations.map(() => null), told: string[] = [];
  const all = Object.values(network).reduce((a, b) => a + b, 0), shareOf = (kind: Kind) => (all ? (network[kind] ?? 0) / all : 0);
  const count = (kind: Kind) => kinds.filter(k => k === kind).length;
  const around = (i: number): (Kind | null)[] => [...(i ? [kinds[i - 1]] : before), ...(i + 1 < n ? [kinds[i + 1]] : after)];
  /** What a station allows, the great mast apart: that one is kept for the longest ride. */
  const allowed = stations.map(({ options }) => options.filter(o => o.kind !== 'mast'));

  // 1. The great mast: the longest ride of the line.
  const rides = stations.map(({ options }) => options.find(o => o.kind === 'mast')?.ride ?? 0), longest = Math.max(0, ...rides);
  if (longest && (network.mast ?? 0) < MASTS) kinds[rides.indexOf(longest)] = 'mast';

  // 2. In the air: where nothing else holds, then where the ground falls the most, up to one village in eight.
  allowed.forEach((options, i) => { if (!kinds[i] && !options.length) kinds[i] = 'air'; });
  for (const i of stations.map((_, i) => i).sort((a, b) => stations[b].drop - stations[a].drop)) {
    if (count('air') >= Math.round(n / 8)) break;
    if (!kinds[i] && allowed[i].length > 1 && !around(i).includes('air')) kinds[i] = 'air';
  }

  // 3. The others, in the order of the journey.
  stations.forEach(({ id }, i) => {
    if (kinds[i]) return;
    const only = i + 1 < n && !kinds[i + 1] && allowed[i + 1].length === 1 ? allowed[i + 1][0].kind : null;
    const free = allowed[i].filter(o => !around(i).includes(o.kind)), good = free.filter(o => o.kind !== only && count(o.kind) < cap);
    if (!good.length) told.push(`${id}: ${free.length ? 'over the cap, or as the next one' : 'the same as its neighbour'}`);
    const note = (o: { kind: Kind; gangway: number }) => count(o.kind) + o.gangway / 24 + 4 * shareOf(o.kind);
    const list = good.length ? good : free.length ? free : allowed[i];
    kinds[i] = [...list].sort((a, b) => note(a) - note(b) || RARE.indexOf(a.kind) - RARE.indexOf(b.kind))[0].kind;
  });
  return { kinds: kinds as Kind[], told };
}

/** `levels`: per cent. `wrong`: over a limit, a station has to move. `told`: between the range and the limit, a sentence is due in the road book. Each one begins with what it is about: a level, a kind, or « kinds ». */
export type Balance = { levels: Record<'low' | 'middle' | 'high', number>; wrong: string[]; told: string[] };
const levelsOf = (kinds: Kind[]) => {
  const at = (level: string) => (kinds.length ? Math.round(kinds.filter(kind => LEVELS[kind] === level).length / kinds.length * 100) : 0);
  return { low: at('low'), middle: at('middle'), high: at('high') };
};
const timesOf = (kinds: Kind[]) => KINDS.map(kind => ({ kind, times: kinds.filter(k => k === kind).length }));
/** Per cent, of eight villages and more: the range, and the limit. */
const RANGES = { low: { from: 35, to: 50, least: 0, most: 60 }, middle: { from: 35, to: 55, least: 25, most: 100 }, high: { from: 5, to: 15, least: 0, most: 100 } } as const;
function ranges(levels: Balance['levels'], out: Balance) {
  for (const [level, { from, to, least, most }] of Object.entries(RANGES)) {
    const share = levels[level as keyof typeof levels];
    if (share < least || share > most) out.wrong.push(`${level}: ${share} %, ${share < least ? `under ${least}` : `over ${most}`}`);
    else if (share < from || share > to) out.told.push(`${level}: ${share} %, not ${from} to ${to}`);
  }
}

/** The kinds of a line, in the order of the journey, against the ranges of the conception (docs/superpowers/specs/2026-12-28-village-design.md, section 4). `before` and `after`: as in `choose`. */
export function balance(kinds: Kind[], before: Kind[] = [], after: Kind[] = []): Balance {
  const n = kinds.length, times = timesOf(kinds), levels = levelsOf(kinds), out: Balance = { levels, wrong: [], told: [] };
  const most = capOf(n), least = n >= 8 ? 5 : n >= 4 ? 3 : n, different = times.filter(t => t.times).length;
  if (n >= 8) ranges(levels, out);
  else if (n >= 4) {
    for (const level of ['low', 'middle'] as const) if (!levels[level]) out.wrong.push(`${level}: none, one at least`);
    if (kinds.filter(kind => kind === 'air').length > 1) out.wrong.push('high: more than one');
  } else if (levels.high) out.told.push('high: none, unless nothing else holds there');
  for (const { kind, times: some } of times) {
    if (kind === 'mast' && some > 1) out.wrong.push(`mast: ${some}, one a line`);
    else if (kind !== 'air' && some > most) out.told.push(`${kind}: ${some} of ${n}, ${most} at most`);
  }
  if (different < least) out.told.push(`kinds: ${different} different, ${least} at least`);
  kinds.forEach((kind, i) => { if (i ? kinds[i - 1] === kind : before.includes(kind)) out.wrong.push(`${kind}: twice in a row, at village ${i + 1}`); });
  if (n && after.includes(kinds[n - 1])) out.wrong.push(`${kinds[n - 1]}: twice in a row, with the first village of the next line`);
  return out;
}
const SMALL = 40; // villages: a network with fewer is told, never wrong
/** Every line together. */
export function balanceOfNetwork(lines: Kind[][]): Balance {
  const kinds = lines.flat(), levels = levelsOf(kinds), out: Balance = { levels, wrong: [], told: [] };
  ranges(levels, out);
  for (const { kind, times } of timesOf(kinds)) {
    if (!times) out.told.push(`${kind}: none yet`);
    else if (kind === 'mast' && times > MASTS) out.wrong.push(`mast: ${times}, ${MASTS} at most`);
    else if (times / kinds.length > 0.25) out.told.push(`${kind}: ${times} of ${kinds.length}, a quarter at most`);
  }
  return kinds.length < SMALL ? { levels, wrong: [], told: [...out.wrong, ...out.told] } : out;
}
