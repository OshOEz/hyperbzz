// The way of a bee, from her town to Valensole: lines joined end to end, seen as one. Pure: the server and the page run the same code.
import { communeAt, partsOf, pointAt, type Line, type LinePoint, type Place, type Spot, type Village } from './line.ts';

/** A line with all that is told along it. */
export type Ground = { line: Line; places: Place[]; spots: Spot[]; villages: Village[] };
/** `from`: the metre where she comes on this line; on the first one, 0 or the very metre of a village, the inn she leaves from. `to`: the metre where she leaves it, its end; null says the same. */
export type Part = Ground & { from: number; to: number | null };
/** As referentiel/trajets.json tells it. `id`: the one of the town. `version`: to raise when any of its lines, or its parts, change. */
export type Route = { id: string; version: number; parts: { line: string; from: number; to: number | null }[] };
/** `id`: the one of the town. `line.version`: the one of the journey. */
export type Journey = Ground & { id: string };

// The rule of docs/explorations/c3-jonctions.md, section 1: metres, a slope, degrees.
const GAP = 10, SLOPE = 0.15, AROUND = 100, TURN = 60, APART = 200;

const tenth = (s: number): number => Math.round(s * 10) / 10; // everywhere the same: `village.s` and `line.length` are compared with ===
const bearing = (a: LinePoint, b: LinePoint): number => Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI;

/** What is left of a line from metre `from` on, counted from there: nothing of what is before. The commune she is over there is entered at 0. */
function cut({ line, places, spots, villages, from }: Part): Ground {
  if (!from) return { line, places, spots, villages };
  const at = (s: number) => tenth(s - from), rest = <T extends { s: number }>(list: T[]) => list.filter(({ s }) => s >= from).map(x => ({ ...x, s: at(x.s) })), under = communeAt(places, from);
  return {
    line: { ...line, id: `${line.id}@${from}`, length: at(line.length), parts: [{ id: line.id, s: 0, from }], points: [{ ...pointAt(line, from), s: 0 }, ...rest(line.points).filter(p => p.s > 0)] }, // `id`: the map draws again when it changes
    places: [{ ...under, s: 0, at: Math.max(0, at(under.at)) }, ...rest(places.filter(p => p !== under)).map(p => ({ ...p, at: at(p.at) }))],
    spots: rest(spots), villages: rest(villages),
  };
}

/** Goes on from the end of `before` with the rest of a line. Nothing goes lower than either of them. */
function join(before: Ground, part: Part): Ground {
  const { line: { id: joined }, from } = part, { line, places, spots, villages } = cut(part), id = `${before.line.id}+${joined}`, refuse = (why: string): never => { throw new Error(`${id}: ${why}`); };
  const node = before.line.length, last = before.line.points.at(-1)!, entry = line.points[0], at = (s: number) => tenth(node + s);
  const gap = Math.hypot(entry.x - last.x, entry.y - last.y);
  if (gap >= GAP) refuse(`the first line ends ${gap.toFixed(1)} m away from metre ${from} of the second one, and ${GAP} m is too far`);

  const top = Math.max(last.z, entry.z);
  const points = [...before.line.points.slice(0, -1), { ...entry, s: node }, ...line.points.slice(1).map(p => ({ ...p, s: at(p.s) }))]
    .map(p => ({ ...p, z: Math.max(p.z, top - SLOPE * Math.abs(p.s - node)) }));
  const a = points.findLast(p => p.s <= node - AROUND), b = points.find(p => p.s >= node + AROUND);
  if (!a || !b) return refuse(`a line is shorter than ${AROUND} m`);
  const turn = Math.abs(((bearing(entry, b) - bearing(a, entry) + 540) % 360) - 180);
  if (turn > TURN) refuse(`a turn of ${turn.toFixed(0)}°, and ${TURN}° is the most`);
  const [c, d] = villages.some(({ s, end }) => !s && !end) ? [points.findLast(p => p.s <= node - 2 * AROUND) ?? a, points.find(p => p.s === node)!] : [a, b]; // before a halt she has turned already: its station stands as on its own line

  const under = communeAt(places, 0), told = under.name === communeAt(before.places, node).name; // the one she is over at the node: the first line may have opened it
  const lastSpot = before.spots.at(-1)?.s ?? -Infinity;
  return {
    line: { id, version: line.version, length: at(line.length), parts: [...partsOf(before.line), { id: joined, s: node, from }], points: points.map(p => (p.s > c.s && p.s < d.s ? { ...p, heading: pointAt({ ...line, points: [c, d] }, p.s).heading } : p)) },
    places: [...before.places, ...(told ? [] : [{ ...under, s: node, at: Math.max(node, at(under.at)) }]), ...places.filter(p => p !== under).map(p => ({ ...p, s: at(p.s), at: at(p.at) }))],
    spots: [...before.spots, ...spots.map(p => ({ ...p, s: at(p.s) })).filter(p => p.s - lastSpot >= APART)],
    villages: [...before.villages.filter(v => v.s < node), ...villages.map(v => ({ ...v, s: at(v.s) }))], // the end of a line has no inn: here she flies on
  };
}

/** One line alone, from its start, comes back unchanged. Throws when she would leave without an inn, or when a join breaks the rule: the drawing of the line is then to be corrected. */
export function joinLines(parts: Part[]): Ground {
  for (const { line, to } of parts) if (to !== null && to !== line.length) throw new Error(`${line.id}: left at metre ${to}, and not at its end, ${line.length}`);
  const [first, ...others] = parts, { line, villages, from } = first;
  if (from && !villages.some(({ s, end }) => s === from && !end)) throw new Error(`${line.id}: she leaves from metre ${from}, and no village with an inn is there`);
  return others.reduce(join, cut(first));
}

/** `grounds`: those of the lines of its parts, in order. */
export function journeyOf({ id, version, parts }: Route, grounds: Ground[]): Journey {
  try {
    const ground = joinLines(parts.map(({ from, to }, i) => ({ ...grounds[i], from, to })));
    return { ...ground, id, line: { ...ground.line, version } };
  } catch (error) { throw new Error(`journey ${id}: ${(error as Error).message}`); }
}
