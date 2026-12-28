// The villages under the stations of a line: what the ground allows, the kind of each one, and the place of every floor. Calculated from the tiles, nothing is drawn.
//   node outils/villages.mjs <line>                    writes referentiel/lignes/<line>/sites.json from the kinds of its villages.json
// The rule and its thresholds: commun/sites.ts. The section for the agents who trace the lines: docs/carto/gares-et-villages.md.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { KINDS } from '../commun/kinds.ts';
import { dropAround, hungSite, optionsAt, siteOf, terrain } from '../commun/sites.ts';
import { decodeTile } from '../commun/tile.ts';
import { buildTile } from '../moteur/src/build/index.ts';

const DATA = new URL('../referentiel/', import.meta.url), JOIN = 50; // metres between two points that are the same node
const at = (path) => new URL(path, DATA);
const read = (path) => (existsSync(at(path)) ? JSON.parse(readFileSync(at(path), 'utf8')) : null);
const once = (make) => { const known = new Map(); return (key) => { if (!known.has(key)) known.set(key, make(key)); return known.get(key); }; };

/** Every line that is made, with its two ends; `villages` is null where no station is set. */
export const allLines = () => readdirSync(at('lignes')).filter((id) => existsSync(at(`lignes/${id}/ligne.json`))).map((id) => {
  const { points } = read(`lignes/${id}/ligne.json`);
  return { id, first: points[0], last: points.at(-1), villages: read(`lignes/${id}/villages.json`) };
});

/** All that is known of a line. `optionsAt` and `dropAt` remember what they found. */
export function openLine(id) {
  const line = read(`lignes/${id}/ligne.json`);
  if (!line) throw new Error(`${id}: no such line. There are: ${allLines().map((one) => one.id).join(', ')}`);
  const tiles = new Set(Object.keys(read(`lignes/${id}/carreaux.json`).tiles)), tileOf = once((key) => (tiles.has(key) ? decodeTile(read(`carreaux/${key}.json`)) : null));
  /** The trees as the engine plants them: in a wood, IGN gives their number, not their places. */
  const treesOf = (key) => {
    const [west, south] = key.split('_').map((km) => Number(km) * 1000);
    return buildTile(tileOf(key), 0).instances.filter(({ shape }) => shape !== 'row' && shape !== 'shade').flatMap(({ matrices: m }) => Array.from({ length: m.length / 16 }, (_, i) => i * 16)
      .map((i) => ({ x: west + m[i + 12], y: south - m[i + 14], r: Math.hypot(m[i], m[i + 2]) * 0.45, height: m[i + 5] })));
  };
  const ground = terrain(line, tileOf, treesOf);
  return { id, line, tiles, terrain: ground, villages: read(`lignes/${id}/villages.json`), places: read(`lignes/${id}/lieux.json`), others: allLines().filter((one) => one.id !== id), optionsAt: once((s) => optionsAt(ground, s)), dropAt: once((s) => dropAround(ground, s)) };
}

/** The villages of a line where one sleeps: all but its end. */
export const halts = (villages) => (villages ?? []).filter(({ end }) => !end);
/** What the other lines weigh on the choice: the villages of each kind, and the kinds on the other side of the two ends. */
export function around({ line, others }) {
  const same = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < JOIN, [first, last] = [line.points[0], line.points.at(-1)], kindsOf = ({ villages }) => halts(villages).flatMap(({ kind }) => kind ?? []);
  const network = {}, next = others.filter((one) => same(one.first, last));
  for (const kind of others.flatMap(kindsOf)) network[kind] = (network[kind] ?? 0) + 1;
  return { network, before: others.filter((one) => same(one.last, first)).flatMap((one) => kindsOf(one).slice(-1)), after: next.flatMap((one) => kindsOf(one).slice(0, 1)), next: next.flatMap((one) => halts(one.villages).slice(0, 1)) };
}
export const stationsOf = (open) => halts(open.villages).map(({ id, s }) => ({ id, options: open.optionsAt(s), drop: open.dropAt(s) }));

/** The place of a village of a kind at a station. Throws when the ground does not allow it. */
export function siteAt(open, s, kind) {
  if (kind === 'air') return hungSite(open.terrain, s);
  const option = open.optionsAt(s).find((one) => one.kind === kind);
  if (!option) throw new Error(`${s} m: the ground does not allow ${KINDS.includes(kind) ? kind : `« ${kind} », which is no kind`}, but ${[...open.optionsAt(s).map((one) => one.kind), 'air'].join(', ')}`);
  return siteOf(open.terrain, s, option);
}
export const sitesOf = (open) => Object.fromEntries(halts(open.villages).map(({ id, s, kind }) => {
  if (!kind) throw new Error(`${id} has no kind: --options proposes one`);
  return [id, siteAt(open, s, kind)];
}));
/** sites.json: one line a village. */
export const sheet = (sites) => `{\n${Object.entries(sites).map(([id, site]) => `  ${JSON.stringify(id)}: ${JSON.stringify(site)}`).join(',\n')}\n}\n`;

const none = ({ id }) => `${id} has no villages.json yet`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { positionals: [id] } = parseArgs({ allowPositionals: true });
  if (!id) throw new Error(`which line? ${allLines().map((one) => one.id).join(', ')}`);
  const open = openLine(id);
  if (!open.villages) throw new Error(none(open));
  writeFileSync(at(`lignes/${id}/sites.json`), sheet(sitesOf(open)));
  console.log(`${id}: ${halts(open.villages).length} sites written`);
}
