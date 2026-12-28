// The geometry of the map of her journey: what it shows, from where, and where the names go. Pure, and the same for any line.
import { GAUGE, PER_KM } from '../../../commun/dosage.ts';
import { gridConvergence, partsOf, pointAt, type Line, type Place } from '../../../commun/line.ts';

type Point = { x: number; y: number };
/** `s`: where she comes over it, as `communeAt` counts; `at`: where she passes closest, and where it is drawn. */
export type Town = Point & { name: string; s: number; at: number; population: number; /** It is a village of bees: a hive stands before its name. */ hive?: true };
/** Prepared once for a line: `points` one every 500 m, in Lambert-93 metres. `towns`: each commune once, where she first passes closest, the ends of the line first and then the biggest. `landmarks`: the ones worth announcing, along the line. */
export type Chart = { points: (Point & { s: number })[]; towns: Town[]; landmarks: Town[] };
/** What a map shows: the point of the ground at (cx, cy) in its picture, the direction of its top, in degrees from the north of the grid, and the metres in a pixel. */
export type Frame = Point & { up: number; scale: number; cx: number; cy: number; width: number; height: number };
export type Mode = 'near' | 'follow' | 'whole' | 'reach';

const THIN = 5; // points of the line, 100 m apart
const APART = 10_000; // metres (choix de l'agent): a landmark has no bigger commune this near it along the line
const AROUND = 36_000, AHEAD = 25_000; // metres (choix de l'agent): the side of the small map, and what the big one shows ahead of her
const MARGIN = 30; // pixels, around the whole line, or what she can reach
export const HIVE_WIDE = 22; // pixels: the hive before a name, and the space after it
const ALONE = 32; // pixels (choix de l'agent): how far from a picked halt without its name the other names stay
const TOUCH = 28; // pixels (choix de l'agent): how far from a halt, or a bee, a finger still finds it

const thin = (points: Line['points']) => points.filter((_, i, { length }) => i % THIN === 0 || i === length - 1).map(({ s, x, y }) => ({ s, x, y }));

export function prepare(line: Line, places: Place[]): Chart {
  const communes = places.filter(p => p.kind === 'commune').sort((a, b) => a.at - b.at), first = communes[0], last = communes.at(-1);
  const once = communes.filter((p, i) => p === last || communes.findIndex(q => q.name === p.name && q.department === p.department) === i);
  const towns = once.map(({ name, s, at, population = 0 }) => { const { x, y } = pointAt(line, at); return { name: name!, s, at, population, x, y }; });
  const end = ({ at }: Town) => at === first?.at || at === last?.at;
  return {
    points: thin(line.points),
    towns: towns.toSorted((a, b) => Number(end(b)) - Number(end(a)) || b.population - a.population),
    landmarks: towns.filter(p => p.at === last?.at || !towns.some(q => Math.abs(q.at - p.at) < APART && q.population > p.population)),
  };
}

/** The ways of the other bees, beside the one on show: a line that two of them fly is there once. */
export function waysBeside(shown: Line, others: Line[]): Chart['points'][] {
  const drawn = new Map(partsOf(shown).map(({ id, from }) => [id, from])); // by line, the metre from which it is drawn, down to its end
  return others.flatMap(line => partsOf(line).flatMap(({ id, s, from }, i, all) => {
    const until = drawn.get(id) ?? Infinity, end = Math.min(all[i + 1]?.s ?? Infinity, s + until - from);
    if (from >= until) return [];
    drawn.set(id, from);
    return [thin(line.points.filter(p => p.s >= s && p.s <= end))];
  }));
}

/** The next landmark, and the metres to its edge along the line; null once she is over the last one. */
export function nextTown({ landmarks }: Chart, s: number): { name: string; metres: number } | null {
  const town = landmarks.find(town => town.s > s);
  return town ? { name: town.name, metres: town.s - s } : null;
}

/** Her heading on the map: the one of the line where she is, so it holds while she rests. */
export const gridHeading = (line: Line, s: number): number => { const { x, y, heading } = pointAt(line, s); return heading - gridConvergence(x, y); };

/** `near`: around her, north up. `follow`: she points up, in the lower third. `whole`: the whole line, north up. `reach`: from her to one full gauge ahead, north up. */
export function frameOf(mode: Mode, line: Line, { points }: Chart, s: number, width: number, height: number): Frame {
  const { x, y } = pointAt(line, s), size = { width, height, cx: width / 2 };
  if (mode === 'near') return { ...size, x, y, up: 0, scale: AROUND / width, cy: height / 2 };
  if (mode === 'follow') { const cy = height * 2 / 3; return { ...size, x, y, up: gridHeading(line, s), scale: AHEAD / cy, cy }; }
  const end = Math.min(line.length, s + GAUGE / PER_KM * 1000), shown = mode === 'whole' ? points : [pointAt(line, s), ...points.filter(p => p.s > s && p.s < end), pointAt(line, end)];
  const [xs, ys] = [shown.map(p => p.x), shown.map(p => p.y)], [west, east, south, north] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { ...size, x: (west + east) / 2, y: (south + north) / 2, up: 0, cy: height / 2, scale: Math.max((east - west) / Math.max(1, width - 2 * MARGIN), (north - south) / Math.max(1, height - 2 * MARGIN)) };
}

/** From metres to the picture, as SVG writes it: [a, b, c, d, e, f]. */
export function matrixOf({ x, y, up, scale, cx, cy }: Frame): number[] {
  const angle = up * Math.PI / 180, c = Math.cos(angle) / scale, s = Math.sin(angle) / scale;
  return [c, -s, -s, -c, cx - x * c + y * s, cy + x * s + y * c];
}
export const toPicture = ([a, b, c, d, e, f]: number[], { x, y }: Point): Point => ({ x: a * x + c * y + e, y: b * x + d * y + f });

/** What a touch at `at` finds, a halt or a bee: the nearest one in the picture, null when all are too far from it. */
export function touched<T extends Point>(spots: T[], frame: Frame, at: Point): T | null {
  const matrix = matrixOf(frame), away = (p: Point) => Math.hypot(p.x - at.x, p.y - at.y);
  const near = spots.map(spot => ({ spot, p: toPicture(matrix, spot) })).filter(({ p }) => p.x >= 0 && p.y >= 0 && p.x <= frame.width && p.y <= frame.height && away(p) <= TOUCH);
  return near.sort((a, b) => away(a.p) - away(b.p))[0]?.spot ?? null;
}

export type Box = { left: number; top: number; right: number; bottom: number };
/** A name: its town at (x, y), and the middle of its text, at `side` of it. */
export type Label = Point & { name: string; tx: number; ty: number; anchor: 'start' | 'middle' | 'end'; hive: boolean };
/** Pixels between two boxes. */
const apart = (a: Box, b: Box) => Math.hypot(Math.max(a.left - b.right, 0, b.left - a.right), Math.max(a.top - b.bottom, 0, b.top - a.bottom));
const meet = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
export const around = ({ x, y }: Point, reach: number): Box => ({ left: x - reach, right: x + reach, top: y - reach, bottom: y + reach });

/** The names there is room for, the ends of the line and the biggest towns first, each beside its town, where it hides the least of the line. `taken`: the marks, which no name may cover; a town under one of them keeps its name, a little further. */
export function namesIn({ points, towns }: Chart, frame: Frame, size: number, taken: Box[]): Label[] {
  const matrix = matrixOf(frame), { width, height } = frame, full: Box[] = [], out: Label[] = [], tall = size * 1.1;
  const inside = ({ left, top, right, bottom }: Box) => left >= 2 && top >= 2 && right <= width - 2 && bottom <= height - 2;
  const way = points.map(p => toPicture(matrix, p));
  for (const town of towns) {
    const at = toPicture(matrix, town), { x, y } = at, wide = town.name.length * size * 0.5 + (town.hive ? HIVE_WIDE : 0), dot = around(at, 4), gap = taken.some(box => meet(box, dot)) ? 17 : size * 0.6;
    if (!inside(dot) || full.some(box => meet(box, dot))) continue;
    const others = taken.filter(mark => !meet(mark, dot));
    const box = (left: number, top: number): Box => ({ left, top, right: left + wide, bottom: top + tall });
    const room = [
      { box: box(x + gap, y - tall / 2), tx: x + gap, ty: y, anchor: 'start' as const }, { box: box(x - gap - wide, y - tall / 2), tx: x - gap, ty: y, anchor: 'end' as const },
      { box: box(x - wide / 2, y + gap), tx: x, ty: y + gap + tall / 2, anchor: 'middle' as const }, { box: box(x - wide / 2, y - gap - tall), tx: x, ty: y - gap - tall / 2, anchor: 'middle' as const },
      ...[y - gap - tall, y + gap].flatMap(top => [{ box: box(x - wide, top), tx: x, ty: top + tall / 2, anchor: 'end' as const }, { box: box(x, top), tx: x, ty: top + tall / 2, anchor: 'start' as const }]), // in a corner
    ].filter(({ box }) => inside(box) && ![...taken, ...full].some(other => meet(box, other))).map(spot => ({ ...spot, misleads: others.some(mark => apart(mark, spot.box) <= apart(dot, spot.box) - 4), hidden: way.filter(p => meet(spot.box, around(p, 1))).length })).filter(({ misleads }) => !misleads || !town.hive || town === towns[0]).sort((a, b) => Number(a.misleads) - Number(b.misleads) || a.hidden - b.hidden)[0]; // the name of a halt beside another one would mislead: the list has it. The first is the one that was picked, or where she goes
    if (!room) { if (town.hive && town === towns[0]) full.push(around(at, ALONE)); continue; } // the one that was picked: a name beside it would pass for its own
    const { box: taking, tx, ty, anchor } = room;
    full.push(taking, dot); out.push({ name: town.name, x, y, tx, ty, anchor, hive: !!town.hive });
  }
  return out;
}
