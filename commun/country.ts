// The map of France: every line in one small file, referentiel/carte.json, and each halt that has a village of ours. outils/carte.mjs writes it.

/** Lambert-93 decametres: a point, then the steps to each of the next ones. */
export type Way = number[];
/** A halt that has its village. `name`: made up. `place`: the real commune. `line`: one that flies there. `city`: a large town of referentiel/villes.json, or the end of the journey. `at`: on the line, as a `Way` counts. */
export type Halt = { id: string; name: string; place: string; line: string; city?: true; at: [x: number, y: number] };
export type Country = { ways: { id: string; way: Way }[]; halts: Halt[] };

const UNIT = 10; // metres
type Metres = { x: number; y: number };
export const pack = (points: Metres[]): Way => points.map(({ x, y }) => [Math.round(x / UNIT), Math.round(y / UNIT)]).flatMap(([x, y], i, all) => (i ? [x - all[i - 1][0], y - all[i - 1][1]] : [x, y]));
export function unpack(way: Way): Metres[] {
  const points: Metres[] = [];
  for (let i = 0, x = 0, y = 0; i < way.length; i += 2) { x += way[i]; y += way[i + 1]; points.push({ x: x * UNIT, y: y * UNIT }); }
  return points;
}

/** How far a point is from a stretch. */
export function awayFrom({ x, y }: Metres, a: Metres, b: Metres): number {
  const dx = b.x - a.x, dy = b.y - a.y, along = dx || dy ? Math.min(1, Math.max(0, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy))) : 0;
  return Math.hypot(a.x + along * dx - x, a.y + along * dy - y);
}
/** Ramer-Douglas-Peucker: no point left out is further than `off` metres from what is kept. */
export function simplify(points: Metres[], off: number): Metres[] {
  const kept = new Set([0, points.length - 1]), todo = [[0, points.length - 1]];
  for (let part = todo.pop(); part; part = todo.pop()) {
    const [from, to] = part;
    let far = off, at = 0;
    for (let i = from + 1; i < to; i++) { const away = awayFrom(points[i], points[from], points[to]); if (away > far) { far = away; at = i; } }
    if (at) { kept.add(at); todo.push([from, at], [at, to]); }
  }
  return points.filter((_, i) => kept.has(i));
}
