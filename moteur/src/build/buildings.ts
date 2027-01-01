// Buildings from their footprint and height. The tile gives no roof shape and no opening: both are chosen here, as the houses of the region are (houses.ts).
import { Color } from 'three';
import { area, clip, lengthOf, mulberry32, put, signedArea, triangles, type Cover, type Ground, type Local, type P, type Sheet } from './ground.ts';
import { COVER, SHUTTERS, WALL, drawn, regionAt } from './houses.ts';

const PITCHES: [RegExp, number][] = [[/^Serre/, 0.25], [/^Silo/, 0.2], [/^Industriel/, 0.1], [/Annexe$/, 0.3], [/./, 0.32]]; // first match on the kind given by BD TOPO, "nature/usage"
const UNKNOWN_HEIGHT = 3; // metres: the tile writes 0 when BD TOPO has no height
const RIDGE = 5; // metres above the eave at most: on a wide building the slope lies down. The line is drawn to clear the walls, and used to fly through the roofs of the largest ones

/** Unit vector along the narrowest strip that holds the ring: the way the ridge of the roof runs. */
function longAxis(ring: P[]): P {
  let best = [1, 0], width = Infinity;
  ring.forEach(([x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length], l = Math.hypot(a - x, b - z);
    if (l < 1) return;
    const ux = (a - x) / l, uz = (b - z) / l, side = ring.map(([p, q]) => q * ux - p * uz), w = Math.max(...side) - Math.min(...side);
    if (w < width - 0.01) { width = w; best = [ux, uz]; }
  });
  return best;
}

const convex = (ring: P[]) => { const turns = ring.map(([x, z], i) => { const [a, b] = ring[(i + 1) % ring.length], [c, d] = ring[(i + 2) % ring.length]; return (a - x) * (d - b) - (b - z) * (c - a); }); return turns.every(t => t >= 0) || turns.every(t => t <= 0); };

/** A ring without the corners that stand less than `off` metres away from it (Douglas-Peucker). */
export function simplify(ring: P[], off: number): P[] {
  const open = (line: P[]): P[] => {
    const [x, z] = line[0], [a, b] = line[line.length - 1], l = Math.hypot(a - x, b - z) || 1, far = line.map(([p, q]) => Math.abs((p - x) * (b - z) - (q - z) * (a - x)) / l), k = far.indexOf(Math.max(...far));
    return far[k] > off ? [...open(line.slice(0, k + 1)), ...open(line.slice(k)).slice(1)] : [line[0], line[line.length - 1]];
  };
  const from = (p: P) => ring.map(([x, z]) => Math.hypot(x - p[0], z - p[1])), farthest = (p: P) => { const d = from(p); return d.indexOf(Math.max(...d)); }; // two corners that stay: the ends of the longest way across
  const i = farthest(ring[0]), turned = [...ring.slice(i), ...ring.slice(0, i)], j = turned.reduce((k, [x, z], n) => (Math.hypot(x - turned[0][0], z - turned[0][1]) > Math.hypot(turned[k][0] - turned[0][0], turned[k][1] - turned[0][1]) ? n : k), 0);
  const out = [...open(turned.slice(0, j + 1)), ...open([...turned.slice(j), turned[0]]).slice(1, -1)];
  return out.length > 2 ? out : ring;
}

/** From afar: the outline without its small corners, or the rectangle around it when the building fills that share of it. */
function outlineFrom(ring: P[], { off, full }: Plain): P[] {
  const plain = simplify(ring, off);
  if (plain.length === 4) return plain;
  const [ux, uz] = longAxis(plain), us = plain.map(([x, z]) => x * ux + z * uz), vs = plain.map(([x, z]) => z * ux - x * uz), [a, b, c, d] = [Math.min(...us), Math.max(...us), Math.min(...vs), Math.max(...vs)];
  return area(plain) < full * (b - a) * (d - c) ? plain : [[a, c], [b, c], [b, d], [a, d]].map(([u, v]) => [u * ux - v * uz, u * uz + v * ux]);
}

/** How plain a building is from afar. `off`: a corner that stands less than that many metres away from its wall goes. `full`: see `outlineFrom`. */
export type Plain = { off: number; full: number };
const SMALL = 40, LOW = 8; // square metres and metres: from afar a building that is smaller and lower is left out: sheds and garages (choix de l'agent)

/**
 * What a building may fill, in metres of altitude: the foot of the walls on average and at the lowest, the eave, and a gable over a point. The line, the inns and the free flight are drawn to clear it
 * (top.ts): whatever roof a region gives stays under it, see `houseOf`. `side`: metres from the line under the ridge, `half`: the furthest it goes, `along`: metres along the ridge.
 */
export function shapeOf(ground: Ground, { kind, height, rings: [ring] }: { kind: string; height: number; rings: P[][] }) {
  const most = PITCHES.find(([test]) => test.test(kind))![1], feet = ring.map(([x, z]) => ground.height(x, z)), low = Math.min(...feet) - 0.6, mean = feet.reduce((a, b) => a + b) / feet.length;
  const [ux, uz] = longAxis(ring), across = ([x, z]: P) => z * ux - x * uz, sides = ring.map(across), middle = (Math.min(...sides) + Math.max(...sides)) / 2, half = (Math.max(...sides) - Math.min(...sides)) / 2;
  const side = (p: P) => across(p) - middle, pitch = Math.min(most, RIDGE / half), least = Math.max(...feet) + 2, eave = Math.max(mean + (height || UNKNOWN_HEIGHT), least);
  const way = ([x, z]: P) => x * ux + z * uz, ways = ring.map(way), centre = (Math.min(...ways) + Math.max(...ways)) / 2, along = (p: P) => way(p) - centre;
  return { low, mean, least, eave, pitch, half, long: (Math.max(...ways) - Math.min(...ways)) / 2, side, along, roof: (p: P) => eave + pitch * Math.max(0, half - Math.abs(side(p))) };
}

type Raised = { kind: string; height: number; all: P[][]; rings: P[][] };
/** One slope of a roof. `up`: metres over the eave, linear over the plan. `u`: metres along it. `top` and `steep`: where its metres are counted from, and its slope. `cover`: see COVER, 8 more when it has dormers. */
type Slope = { up: (p: P) => number; u: (p: P) => number; top: number; steep: number; cover: number; dye: Color };
const LOWEST = 2.3, UNDER = 0.7, ATTIC = 2.5, INSET = 0.9; // metres: a wall at least; how far a ridge stays under what the building may fill, for its chimney; a mansard, how high its lower slope goes, and over how much (choix de l'agent)
const ZINCS = ['#8b9196', '#7f868c', '#6c7278'], SLATES = ['#585c63', '#62666c', '#6b6f74'], GREY = ['#8d8a84', '#7d7b77', '#999487', '#86817a'], SHED = ['#8f8b84', '#9a958a', '#a3a7a6', '#8a6f61'], BOARD = ['#8a7059', '#7c6652', '#96806a'], SHEETS = ['#d6d3cb', '#c4c8c8', '#b9b3a6', '#a8b0b0', '#cfc6b4'], BRICKS = ['#9b6a55', '#a87a62', '#b3a694'];

/** What a building looks like: of its region, of its use and of its size, drawn from its true outline, so the same near and far. The numbers `wall` and `cover` are for scene/facades.ts. */
function houseOf(ground: Ground, { kind, height, all, rings }: Raised) {
  const cx = all[0].reduce((sum, p) => sum + p[0], 0) / all[0].length, cz = all[0].reduce((sum, p) => sum + p[1], 0) / all[0].length, size = area(all[0]), tall = height || UNKNOWN_HEIGHT;
  const rnd = mulberry32(Math.round(cx * 2) * 7919 + Math.round(cz * 2)), pick = (colours: string[]) => new Color(colours[Math.floor(rnd() * colours.length)]).multiplyScalar(0.92 + rnd() * 0.14), is = (test: RegExp) => test.test(kind);
  const region = regionAt(ground.grid.x + cx, ground.grid.y - cz), shape = shapeOf(ground, { kind, height, rings }), { mean, least, half, long, side, along } = shape, wide = rings === all ? half : shapeOf(ground, { kind, height, rings: all }).half, squat = all[0].length > 6 && !convex(all[0]) && wide > 7; // what it is depends on the true outline alone
  const walls = drawn(region.walls.map(one => [one, one.of]), rnd()), roofs = drawn(region.roofs.map(one => [one, one.of]), rnd()), chance = rnd(), choice = rnd(), slope = region.pitch[0] + (region.pitch[1] - region.pitch[0]) * rnd(), shutters = drawn(Object.entries(region.shutters) as [keyof typeof SHUTTERS, number][], rnd());
  // `eaves`: the tops of top.ts are read every 4 m, and say nothing of what passes the walls: the higher the wall, the less it passes.
  const own = { attic: false, wall: WALL[walls.is] as number, dye: pick(walls.dye), cover: COVER[roofs.is] as number, top: pick(roofs.dye), pitch: slope, form: 'gable' as 'gable' | 'hip' | 'mansard' | 'lean' | 'flat', eaves: Math.min(region.eaves, 4 * UNDER / tall), bay: region.bay * (0.9 + 0.25 * rnd()), storey: 2.9, shutters: SHUTTERS[shutters] as number, shop: false, town: tall >= 8.5, dressed: chance < 0.35, blind: false };
  const as = (other: Partial<typeof own>) => Object.assign(own, other), dyed = (wall: number, dye: string[], cover: number, top: string[]) => ({ wall, dye: pick(dye), cover, top: pick(top) });
  const block = () => as({ ...dyed(WALL.modern, ['#dcd8cf', '#cfcac0', '#c8c9c6', '#e4e0d6', '#d6c8b4'], COVER.terrace, GREY), form: 'flat', shutters: 0, dressed: false, storey: 2.8, bay: 3.3, eaves: 0 });
  if (is(/^Serre/)) as({ ...dyed(WALL.cladding, ['#cfe0dd'], COVER.glass, ['#d3e4e1']), pitch: 0.3, blind: true, eaves: 0 });
  else if (is(/^Silo/)) as({ ...dyed(WALL.cladding, ['#c4c8cb'], COVER.metal, ['#a9afb4']), pitch: 0.2, blind: true, eaves: 0 });
  else if (is(/^(Eglise|Chapelle)|Religieux$/)) as({ wall: walls.is === 'brick' ? WALL.brick : choice < 0.5 ? WALL.ashlar : WALL.rubble, dye: pick(walls.is === 'brick' || walls.is === 'rubble' || walls.is === 'ashlar' ? walls.dye : ['#cbbd9e', '#bdb095']), pitch: Math.min(1, slope * 1.3), shutters: 0, town: true, dressed: true, storey: 7, bay: 4.6, eaves: 0.2 });
  else if (is(/^(Tour|Fort|Monument|Arène|Arc)/)) as({ wall: WALL.rubble, ...(wide > 6 ? { form: 'flat', cover: COVER.terrace, top: pick(GREY) } : { form: 'hip' }), shutters: 0, dressed: true, bay: 5.5, storey: 4, eaves: 0.2 });
  else if (is(/^Château/)) as({ wall: walls.is === 'brick' ? WALL.brick : WALL.ashlar, form: 'hip', pitch: Math.min(1.1, slope * 1.25), town: true, dressed: true });
  else if (tall >= 24) block();
  else if (is(/^(Industriel|Tribune)|Sportif$|(Commercial et services|Industriel)$/) && (tall < 9 || is(/^Industriel/)) && size > 120 && !(is(/^Industriel.*(Indifférencié|Résidentiel|Agricole)$/) && size < 260)) {
    const offices = choice < 0.25 || tall >= 9, level = offices || choice < 0.55;
    as({ ...dyed(offices ? WALL.modern : WALL.cladding, SHEETS, level ? COVER.terrace : COVER.metal, level ? GREY : SHED), form: level ? 'flat' : 'gable', pitch: 0.12, blind: !offices, shutters: 0, dressed: false, eaves: 0 });
  }
  else if (is(/^Industriel/) || (size > 260 && is(/Agricole$/))) as({ ...(choice < 0.45 ? dyed(WALL.cladding, BOARD, COVER.metal, SHED) : { cover: choice < 0.7 ? COVER.metal : own.cover }), pitch: Math.min(0.45, slope), blind: chance < 0.7, shutters: 0 });
  else if (is(/Annexe$/) || size < 32) as({ ...(choice < 0.3 && dyed(WALL.cladding, BOARD, own.cover, roofs.dye)), pitch: Math.min(0.5, slope), form: chance < 0.5 && wide < 3.5 ? 'lean' : 'gable', blind: true, eaves: own.eaves * 0.6 });
  else if (tall >= 11 && size > 220 && choice < (region.mansard! > 0.5 ? 0.12 : tall > 17 ? 0.6 : 0.22) && is(/^Indiff/)) block();
  else if (tall >= 11.5 && choice > 1 - (region.mansard ?? 0) && wide > 3) as({ form: squat ? 'flat' : all[0].length > 6 ? 'gable' : 'mansard', attic: squat || all[0].length > 6, cover: COVER[region.roofs.some(({ is }) => is === 'zinc') ? 'zinc' : 'slate'], top: pick(ZINCS), shop: chance < 0.45, dressed: chance < 0.8, pitch: 0.25, eaves: 0 });
  else if (squat && tall >= 8.5 && choice < 0.6) as({ form: 'flat', cover: COVER.terrace, top: pick(GREY), shop: chance < 0.3, eaves: 0 });
  else if (tall >= 8.5) as({ ...(tall >= 11.5 && region.mansard! > 0.5 && { cover: COVER.zinc, top: pick(ZINCS), pitch: 0.3, attic: true }), shop: chance < 0.3 || is(/Commercial et services$/), form: choice < region.hips && all[0].length < 7 ? 'hip' : 'gable', wall: own.wall === WALL.chalet ? WALL.render : own.wall });
  else as({ form: choice < region.hips && size > 70 && all[0].length < 7 ? 'hip' : 'gable', wall: size > 300 && own.wall === WALL.timber ? WALL.render : own.wall });
  const { form } = own, edge = (form === 'lean' ? 2 : 1) * half, full = shape.eave + shape.pitch * half, highest = form === 'gable' || form === 'hip' ? full - UNDER : shape.eave - (form === 'mansard' ? UNDER : form === 'lean' ? 0.3 : 0), floor = Math.min(highest, Math.max(mean + LOWEST, least - 0.1));
  // As steep as its region has it, as long as the walls keep a storey: the ridge stays where it was and the eave comes down.
  const rise = form === 'flat' ? 0 : form === 'mansard' ? Math.min(ATTIC, highest - floor) : Math.max(Math.min(0.04 * edge, highest - mean), Math.min(own.pitch * edge, squat ? 1.5 : RIDGE, highest - floor)), eave = Math.min(shape.eave, highest - rise), pitch = form === 'mansard' ? Math.min(own.pitch, shape.pitch) : rise / edge, blunt = pitch * Math.min(1.2, Math.max(1, half / long));
  const slopes: Slope[] = [], lay = (up: Slope['up'], u: Slope['u'], top: number, steep: number, cover = own.cover, dye = own.top) => { slopes.push({ up, u, top, steep, cover, dye }); };
  if (form === 'flat') lay(() => 0, along, 0, 0);
  else if (form === 'lean') lay(p => pitch * (half + side(p)), p => -along(p), rise, pitch);
  else for (const s of [1, -1]) {
    const u = (p: P) => s * along(p), from = (p: P) => half - s * side(p);
    if (form !== 'mansard') { lay(p => pitch * from(p), u, rise, pitch); continue; }
    const steep = rise / INSET; lay(p => steep * from(p), u, rise, steep, COVER.slate + 8, new Color(SLATES[Math.floor(chance * 97) % SLATES.length]));
    lay(p => rise + pitch * (from(p) - INSET), u, rise + pitch * (half - INSET), pitch);
  }
  if (form === 'hip') for (const s of [1, -1]) lay(p => blunt * (long - s * along(p)), p => -s * side(p), rise, blunt);
  const roof = (p: P) => { let least = Infinity; for (const { up } of slopes) least = Math.min(least, up(p)); return eave + least; };
  const storeys = Math.max(1, Math.round((eave - mean) / own.storey)), wall = own.wall + 8 * own.shutters + 32 * Number(own.shop) + 64 * Number(own.town) + 128 * Number(own.dressed);
  // Chimneys: on the line of the ridge, near a gable or both, or the room of the lift on a terrace, no higher than what the building may fill.
  const stacks = !own.blind && form !== 'lean' && size > (form === 'flat' ? 200 : 55) && !is(/Religieux|^Tour/) ? [1, -1].slice(0, chance * 97 % 1 < (own.town ? 0.3 : 0.1) ? 2 : 1).map(s => (choice < 0.5 ? s : -s) * (form === 'flat' ? long * 0.45 : Math.max(0, long - (form === 'hip' ? half * 0.9 : 0.5)))) : [];
  return { ...own, wall, cx, cz, shape, rise, eave, slopes, roof, storeys, stacks, soot: pick(own.wall === WALL.render || own.wall === WALL.timber ? walls.dye : BRICKS) };
}
const CROWD = 2200; // buildings: a tile with more has no chimney, for its triangles (choix de l'agent)
const SOOT = new Color('#4b4641');
type House = ReturnType<typeof houseOf>;

const inside = (ring: P[], x: number, z: number) => { let odd = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) odd = !odd; } return odd; };
const BLOCK = 25, BESIDE = 0.8, SLIT = { near: 0.05, afar: 0.4 }; // metres: the squares where neighbours are looked for, how far in front of a wall, and how much of it may show over them (choix de l'agent)
/** Whether another building hides a whole wall, as in a row of houses: it stands right against it, and goes as high, at five points along it. */
function hiddenBy(list: (Raised & { house: House })[], slit: number) {
  const squares = new Map<string, { ring: P[]; holes: P[][]; roof: (p: P) => number; owner: object }[]>();
  for (const building of list) {
    const { rings: [ring, ...holes], house: { roof } } = building, xs = ring.map(p => Math.floor(p[0] / BLOCK)), zs = ring.map(p => Math.floor(p[1] / BLOCK));
    for (let i = Math.min(...xs); i <= Math.max(...xs); i++) for (let j = Math.min(...zs); j <= Math.max(...zs); j++) { const key = `${i}|${j}`, there = squares.get(key), one = { ring, holes, roof, owner: building }; if (there) there.push(one); else squares.set(key, [one]); }
  }
  /** From one end of the wall to the other, under its own roof. */
  return (owner: object, [x, z]: P, [a, b]: P, top: (p: P) => number): boolean => {
    const l = Math.hypot(a - x, b - z), ox = (b - z) / l * BESIDE, oz = -(a - x) / l * BESIDE;
    return [0.08, 0.3, 0.5, 0.7, 0.92].every(k => {
      const at = [x + (a - x) * k, z + (b - z) * k], px = at[0] + ox, pz = at[1] + oz;
      return squares.get(`${Math.floor(px / BLOCK)}|${Math.floor(pz / BLOCK)}`)?.some(o => o.owner !== owner && o.roof(at) >= top(at) - slit && inside(o.ring, px, pz) && !o.holes.some(hole => inside(hole, px, pz)));
    });
  };
}

/** A convex outline, turning as the walls do, with each side moved out by its own metres: the edge of a roof over its walls. */
function widened(ring: P[], out: number[]): P[] {
  const normal = (i: number) => { const a = ring[i], b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, (a[0] - b[0]) / l]; };
  return ring.map(([x, z], i) => {
    const h = (i + ring.length - 1) % ring.length, [a, b] = normal(h), [c, d] = normal(i), cross = a * d - b * c;
    if (Math.abs(cross) < 0.35) { const most = Math.min(out[h], out[i]); return [x + a * most, z + b * most]; } // nearly in line, or a spike
    return [x + (out[h] * d - out[i] * b) / cross, z + (out[i] * a - out[h] * c) / cross];
  });
}

/**
 * Raises walls and roofs; their openings, shutters, bricks and tiles are drawn by the material from uv (scene/facades.ts). Without `plain`, near: every building as it is. With it, from afar (discrete
 * LOD), a plainer massing: a plainer outline under the same roof, and no shed.
 * uv of a wall with openings: (64 × how many it has + openings along it, 4096 more when its last storey is a mansard that is only painted, 64 × its storeys + storeys up); its foot on a slope is a few storeys below 0. Without: (metres along the wall, metres up - 50). Of a roof:
 * (metres along it, -100 less the metres down the slope). The fourth byte of the colour, which means nothing else on this layer, says what it is made of.
 */
export function buildings(ground: Ground, list: Local['buildings'], sheet: Sheet, plain?: Plain): void {
  const outlines: Raised[] = !plain ? list.map(building => ({ ...building, all: building.rings })) : list.filter(({ height, rings: [ring] }) => area(ring) >= SMALL || height >= LOW).map(({ rings: [ring, ...holes], ...building }) =>
    ({ ...building, all: [ring], rings: [outlineFrom(ring, plain), ...holes.filter(r => area(r) >= SMALL).map(r => simplify(r, plain.off))] }));
  const raised = outlines.map(building => ({ ...building, house: houseOf(ground, building) })), hidden = hiddenBy(raised, plain ? SLIT.afar : SLIT.near); // by its neighbours as they are drawn: a plainer one may stand back
  const drawnHere = sheet.layer === 'building';
  for (const building of raised) {
    const { rings, house } = building, [ring] = rings, { shape: { low, mean }, eave, rise, slopes, roof, storeys } = house, heap = sheet.at(house.cx, house.cz);
    const point = ([x, z]: P, y: number, c: Color, made: number, u: number, v: number) => { put(heap, x, y, z, c, drawnHere ? (made + 0.5) / 255 : 1); if (drawnHere) heap.uv.push(u, v); };
    let edge = ring, out: number[] = [];
    for (const r of rings) {
      const way = signedArea(r) > 0 === (r === ring) ? r : [...r].reverse();
      const over = way.map((a, i) => {
        const b = way[(i + 1) % way.length], l = lengthOf([a, b]), n = !house.blind && l > 2.6 ? Math.min(63, Math.round(l / house.bay) || 1) : 0;
        if (hidden(building, a, b, roof)) return 0;
        const ya = roof(a), yb = roof(b), at = (k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], breaks: number[] = []; // where the roof over the wall changes its slope
        for (let i = 0; i < slopes.length; i++) for (let j = 0; j < i; j++) { const from = slopes[i].up(a) - slopes[j].up(a), to = slopes[i].up(b) - slopes[j].up(b), k = from / (from - to); if (from * to < 0 && Math.abs(eave + slopes[i].up(at(k)) - roof(at(k))) < 1e-4 && roof(at(k)) > ya + (yb - ya) * k + 0.02) breaks.push(k); }
        const corners: [P, number, number][] = [[a, low, 0], [a, ya, 0], ...breaks.sort((p, q) => p - q).map((k): [P, number, number] => [at(k), roof(at(k)), k]), [b, yb, 1], [b, low, 1]]; // in one piece
        for (let k = 1; k + 1 < corners.length; k++) for (const [p, y, t] of [corners[0], corners[k], corners[k + 1]]) point(p, y, house.dye, house.wall, n ? 4096 * Number(house.attic) + 64 * n + t * n : t * l, n ? 64 * storeys + Math.max(-19, (y - mean) / (eave - mean) * storeys) : Math.max(-74, Math.min(-5, y - mean - 50)));
        return house.eaves;
      });
      if (r === ring) { edge = way; out = over; }
    }
    const whole = rings.length === 1 && convex(ring);
    for (const t of whole ? [widened(edge, out)] : triangles(rings)) for (const one of slopes) {
      const part = slopes.reduce((left, other) => (other === one ? left : clip(left, p => other.up(p) - one.up(p))), t);
      if (part.length < 3 || area(part) < 1e-3) continue;
      const up = signedArea(part) < 0 ? part : [...part].reverse(), down = Math.hypot(1, one.steep);
      for (let k = 1; k + 1 < up.length; k++) for (const p of [up[0], up[k], up[k + 1]]) point(p, eave + one.up(p), one.dye, one.cover, one.u(p), -100 - (one.steep ? (one.top - one.up(p)) / one.steep * down : house.shape.half + house.shape.side(p)));
    }
    if (!plain && drawnHere && list.length < CROWD) for (const at of house.stacks) chimney(at);
    function chimney(at: number) {
      const { shape: { along, side, roof: most } } = house, [x, z] = ring[0], a0 = along([x, z]), s0 = side([x, z]), ex = along([x + 1, z]) - a0, ez = along([x, z + 1]) - a0; // the way of the ridge
      const spot = (a: number, s: number): P => { const da = a - a0, ds = s - s0; return [x + da * ex - ds * ez, z + da * ez + ds * ex]; }, lift = house.cover === COVER.terrace, [wide, deep] = lift ? [1.9, 1.5] : [0.28, 0.45], feet = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, s]) => spot(at + a * wide, s * deep));
      if (!feet.every(p => inside(ring, ...p as [number, number]))) return;
      const foot = Math.min(...feet.map(roof)), head = Math.min(Math.min(...feet.map(most)) - 0.1, roof(spot(at, 0)) + (lift ? 2.3 : 1.3)), way = signedArea(feet) > 0 ? feet : feet.reverse();
      if (head < foot + 0.5) return;
      way.forEach((a, i) => { const b = way[(i + 1) % 4], l = lengthOf([a, b]); for (const [p, y, u] of [[a, foot, 0], [a, head, 0], [b, foot, l], [b, foot, l], [a, head, 0], [b, head, l]] as const) point(p, y, lift ? house.dye : house.soot, lift ? WALL.render : WALL.brick, u, y - foot - 40); });
      for (const k of [2, 1, 0, 3, 2, 0]) point(way[k], head, SOOT, COVER.terrace, along(way[k]) - at, -100 - side(way[k]) - deep);
    }
  }
}
export const markBuildings = (list: Local['buildings'], busy: Cover) => { for (const { rings } of list) busy.fill(rings, 1); };
