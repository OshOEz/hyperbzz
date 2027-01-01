// The villages under the stations of a line: what the ground allows, the kind of each one, and the place of every floor. All of it is calculated from the tiles.
//   node outils/villages.mjs <line>                    writes referentiel/lignes/<line>/sites.json from the kinds of its villages.json
//   node outils/villages.mjs <line> --autour 60000     before a station is set: every 20 m, 1 km on both sides of a place in metres, the kinds that hold and the checks
//   node outils/villages.mjs <line> --options          what every station of its villages.json allows, the kind the rule gives it, and the balance
//   node outils/villages.mjs <line> --controle         refuses what the line may not have: one sentence a fault, and code 1
//   node outils/villages.mjs <line> --image [village]  fabrique/bruts/villages/<village>.svg: seen from above, what the tiles say and where the floors go
// The rule and its thresholds: commun/sites.ts. The section for the agents who trace the lines: docs/carto/gares-et-villages.md.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { PerspectiveCamera, Vector3 } from 'three';
import { EMBLEMS, KINDS } from '../commun/kinds.ts';
import { pointAt } from '../commun/line.ts';
import { balance, balanceOfNetwork, BUILT, choose, dropAround, EMBLEM, HOME, hungSite, INN, LANDING, optionsAt, ROAD, ROW, siteOf, terrain, TREE, WATER } from '../commun/sites.ts';
import { decodeTile, tileKey } from '../commun/tile.ts';
import { edgeAround } from '../commun/zone.ts';
import { tileOf as tileUnder } from '../commun/decor.ts';
import { innOf } from '../moteur/src/acts/act.ts';
import { shapeOf } from '../moteur/src/build/buildings.ts';
import { DECORS, placed } from '../moteur/src/build/decor.ts';
import { Ground, localise, spans } from '../moteur/src/build/ground.ts';
import { buildTile } from '../moteur/src/build/index.ts';
import { groundOf, landed } from '../moteur/src/build/land.ts';
import { STYLES } from '../moteur/src/build/styles.ts';
import { modelOf } from '../moteur/src/build/views.ts';
import { ALONG, aimAt, follow, frame, origin } from '../moteur/src/camera.ts';
import { placeAt } from '../moteur/src/scene/station.ts';

const DATA = new URL('../referentiel/', import.meta.url), JOIN = 50, OVER_ROOF = 0.2; // metres between two points that are the same node; and from a roof up to the planks over it
const at = (path) => new URL(path, DATA);
const readText = (path) => (existsSync(at(path)) ? readFileSync(at(path), 'utf8') : '');
const read = (path) => JSON.parse(readText(path) || 'null');
const once = (make) => { const known = new Map(); return (key) => { if (!known.has(key)) known.set(key, make(key)); return known.get(key); }; };

/** Every line that is made, with its two ends; `villages` is null where no station is set. */
export const allLines = () => readdirSync(at('lignes')).filter((id) => existsSync(at(`lignes/${id}/ligne.json`))).map((id) => {
  const { points } = read(`lignes/${id}/ligne.json`);
  return { id, first: points[0], last: points.at(-1), villages: read(`lignes/${id}/villages.json`) };
});

/** All that is known of a line. `optionsAt`, `airAt` (the site of a village in the air, or null) and `dropAt` remember what they found. */
export function openLine(id) {
  const line = read(`lignes/${id}/ligne.json`);
  if (!line) throw new Error(`${id}: no such line. There are: ${allLines().map((one) => one.id).join(', ')}`);
  const tiles = new Set(Object.keys(read(`lignes/${id}/carreaux.json`).tiles)), realOf = (key) => decodeTile(read(`carreaux/${key}.json`)), tileOf = once((key) => (tiles.has(key) ? landed(realOf(key)) : null));
  /** The trees as the engine plants them: in a wood, IGN gives their number, not their places. */
  const treesOf = (key) => {
    const [west, south] = key.split('_').map((km) => Number(km) * 1000);
    return buildTile(realOf(key), 0).instances.filter(({ shape }) => shape !== 'row' && shape !== 'shade').flatMap(({ matrices: m }) => Array.from({ length: m.length / 16 }, (_, i) => i * 16)
      .map((i) => ({ x: west + m[i + 12], y: south - m[i + 14], r: Math.hypot(m[i], m[i + 2]) * 0.45, height: m[i + 5] })));
  };
  const ground = terrain(line, tileOf, treesOf);
  /** The roofs of a tile as the engine draws them, with their slopes. */
  const roofsOf = once((key) => { const tile = tileOf(key), relief = tile && new Ground(tile.ground); return tile ? localise(tile).buildings.map((building) => { const [xs, zs] = [0, 1].map((k) => building.rings[0].map((p) => p[k])); return { rings: building.rings, box: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], roof: shapeOf(relief, building).roof }; }) : []; });
  /** Altitude of the highest roof there; minus infinity beside them all. Lambert-93, metres. */
  const roofAt = (x, y) => {
    const [i, j] = [x, y].map((v) => Math.floor(v / 1000)), at = [x - i * 1000, j * 1000 - y];
    return Math.max(-Infinity, ...roofsOf(tileKey(i, j)).filter(({ rings, box: [west, east, north, south] }) => at[0] >= west && at[0] <= east && at[1] >= north && at[1] <= south && spans(rings, [1, 0], at[1]).some(([from, to]) => at[0] >= from && at[0] <= to)).map(({ roof }) => roof(at)));
  };
  return { id, line, tiles, realOf, roofAt, terrain: ground, villages: read(`lignes/${id}/villages.json`), places: read(`lignes/${id}/lieux.json`), written: readText(`lignes/${id}/sites.json`), roadBook: readText(`lignes/${id}/feuille-de-route.md`), others: allLines().filter((one) => one.id !== id), optionsAt: once((s) => optionsAt(ground, s)), airAt: once((s) => hungSite(ground, s)), dropAt: once((s) => dropAround(ground, s)) };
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
export const stationsOf = (open) => halts(open.villages).map(({ id, s }) => ({ id, options: open.optionsAt(s), air: !!open.airAt(s), drop: open.dropAt(s) }));

/** The place of a village of a kind at a station. Throws when the ground does not allow it. */
export function siteAt(open, s, kind) {
  const option = open.optionsAt(s).find((one) => one.kind === kind), site = kind === 'air' ? open.airAt(s) : option && siteOf(open.terrain, s, option);
  if (!site) throw new Error(`${s} m: the ground does not allow ${KINDS.includes(kind) ? kind : `« ${kind} », which is no kind`}, but ${allowedAt(open, s).join(', ') || 'nothing: move the station'}`);
  return kind === 'roofs' ? raised(open, s, site) : site;
}
/** The rule knows a roof by its eave and half of its slope: here each floor goes up until no tile of the real one comes through its planks. */
function raised({ terrain: ground, roofAt }, s, { inn, ride, homes, emblem, ...rest }) {
  const lift = ([right, up, ahead], [west, east, back, front]) => {
    let top = -Infinity;
    for (let r = west; r <= east; r += 0.25) for (let a = back; a <= front; a += 0.25) { const { x, y } = ground.map(s, right + r, ahead + a); top = Math.max(top, roofAt(x, y)); }
    return Math.max(0, Math.ceil((top + OVER_ROOF - ground.map(s, 0, ahead).z - up) * 100) / 100);
  }, round = (v) => Math.round(v * 100) / 100, high = ([right, up, ahead], by) => [right, round(up + by), ahead];
  const floor = ({ at, air }, size) => { const by = lift(at, size); return { at: high(at, by), air: round(air + by) }; };
  return { inn: floor(inn, INN), ride: { ...ride, foot: high(ride.foot, lift(ride.foot, LANDING)) }, homes: homes.map((home) => floor(home, HOME)), emblem: floor(emblem, EMBLEM), ...rest };
}
const SKYLINE = 0.15; // radians over her that the usual view shows, on a phone held upright, with a little sky
const FACING = 6; // degrees: nearer than that, the village is before her already, and a turn would only take away what is beside it, as the Rhône at Lyon (choix de l'agent)
/** Degrees, the view at rest that has the village of decor.json before her, in the middle of its buildings and low enough for the highest of them, turned further when its tower would be out of the view of a phone held upright; undefined at a halt without one, and where it was set down whole, for she stands on its tower there and never sits. Within what the site lets the view turn. */
export function facesOf({ line, tiles, realOf }, id, s, site) {
  const decor = DECORS.find(({ halt }) => halt === id), key = decor && tileUnder(decor);
  if (!decor || decor.set || !tiles.has(key)) return undefined;
  const ground = groundOf(realOf(key)), { x: west, y: north } = ground.grid, chair = placeAt(line, s, innOf(site)), [left, right] = site.turn ?? [-180, 180], degrees = (radians) => Math.round(radians * 180 / Math.PI) || 0;
  const pieces = placed(decor, ground, (name) => modelOf(STYLES[decor.style].pieces[name].file)), middle = (axis) => pieces.reduce((sum, piece) => sum + piece[axis], 0) / pieces.length;
  const { turn } = aimAt(chair, { x: west + middle('x'), y: north - middle('z'), z: chair.z }), high = Math.max(...pieces.map(({ x, z, top }) => Math.atan2(top - chair.z, Math.hypot(west + x - chair.x, north - z - chair.y))));
  const tilt = Math.max(-Math.floor(ALONG.tilt * 180 / Math.PI), degrees(Math.min(0, SKYLINE - high))), tower = pieces.find(({ name }) => name === 'tour'), phone = new PerspectiveCamera();
  /** How far to the right of the middle the tower is, 1 being the edge of the picture. */
  const off = (turned) => { frame(phone, 390, 844); follow(phone, chair, 0, ALONG, undefined, { turn: turned * Math.PI / 180, tilt: tilt * Math.PI / 180 }); phone.updateMatrixWorld(); return new Vector3(west + tower.x - origin.x, tower.y, origin.y - north + tower.z).project(phone).x; };
  let turned = Math.abs(degrees(turn)) < FACING ? 0 : degrees(turn);
  for (let more = 0; tower && more < 30 && Math.abs(off(turned)) > 0.9; more++) turned -= Math.sign(off(turned));
  return [Math.min(right, Math.max(left, turned)), tilt];
}
/** The kinds that hold at a station, the air included. */
const allowedAt = (open, s) => [...open.optionsAt(s).map(({ kind }) => kind), ...(open.airAt(s) ? ['air'] : [])];
export const sitesOf = (open) => Object.fromEntries(halts(open.villages).map(({ id, s, kind }) => {
  if (!kind) throw new Error(`${id} has no kind: --options proposes one`);
  const site = siteAt(open, s, kind), faces = facesOf(open, id, s, site);
  return [id, faces ? { ...site, faces } : site];
}));
/** sites.json: one line a village. */
export const sheet = (sites) => `{\n${Object.entries(sites).map(([id, site]) => `  ${JSON.stringify(id)}: ${JSON.stringify(site)}`).join(',\n')}\n}\n`;

/* ---------- the checks ---------- */
/** Thresholds of the conception, section 6: metres, and degrees for `turn`. `alone`: the one gap of a line that has a single village. */
export const VOID = 5.5;
const LEAST_GAP = 15_000, MOST_GAP = 25_000, ALONE = 30_000, NEAR = 3000, TURN = 5, EDGE = 900;
/** Under a station and around it: metres of void from 2 m right to 10.5 m left, degrees of turn over 40 m, metres from its axis to the edge of the zone of the free flight. */
export function checksAt({ line, tiles, terrain: ground }, s) {
  let clear = Infinity;
  for (let right = -10.5; right <= 2; right += 0.5) for (let ahead = -4; ahead <= 5; ahead += 0.5) clear = Math.min(clear, ground.map(s, right, ahead).z - (ground.under(s, right, ahead)?.top ?? Infinity));
  const heading = (at) => pointAt(line, at).heading, { x, y } = ground.map(s, 0, 0);
  return { clear, turn: Math.abs((heading(s + 29) - heading(s - 11) + 540) % 360 - 180), edge: edgeAround(tiles, x, y) };
}
const holdsAt = ({ clear, turn, edge }) => clear >= VOID && turn <= TURN && edge >= EDGE;

/** What a line may not have, a sentence each; `notes`: said, not refused. */
export function faultsOf(open) {
  const { id: name, line, villages, places, others, roadBook } = open, faults = [], notes = [], stations = halts(villages), end = villages.at(-1), { before, after, next } = around(open);
  if (!stations.length) return { faults: ['no village but the end'], notes };
  if (!villages.every(({ s }) => Number.isFinite(s))) return { faults: ['a village has no « s », in metres along the line'], notes };
  const gaps = villages.slice(1).map(({ s }, i) => s - villages[i].s), most = gaps.length === 1 ? ALONE : MOST_GAP;
  if (stations[0].s !== 0) faults.push(`${stations[0].id}: the first station is at ${stations[0].s} m, not at the first point of the line`);
  gaps.forEach((gap, i) => { if (gap < LEAST_GAP || gap > most) faults.push(`${villages[i].id}: ${(gap / 1000).toFixed(1)} km to ${villages[i + 1].id}, not ${LEAST_GAP / 1000} to ${most / 1000}`); });

  if (!end.end || end.kind || end.emblem) faults.push(`${end.id}: the last entry is the end of the line: "end": true, without kind or emblem`);
  for (const { id } of villages.slice(0, -1).filter((one) => one.end)) faults.push(`${id}: "end": true, but it is not the last entry`);
  if (end.s !== line.length) faults.push(`${end.id}: the end is at ${end.s} m, the line stops at ${line.length}`);
  for (const other of next) for (const key of ['id', 'name', 'place']) if (other[key] !== end[key]) faults.push(`${end.id}: its ${key} is « ${end[key]} », the first village of the next line says « ${other[key]} »`);

  const elsewhere = others.flatMap((one) => halts(one.villages));
  for (const [i, { id = '', name: called = '', place, emblem }] of villages.entries()) {
    if (!/^[a-z]+(-[a-z]+)*$/.test(id)) faults.push(`${id}: an id is made of small letters and hyphens`);
    if (!called.trim()) faults.push(`${id}: no name`);
    if (/^(Les?|La)[ -]|^L['’]/.test(called)) faults.push(`${id}: « ${called} » begins with an article`);
    const communes = places.filter((p) => p.kind === 'commune'), passed = communes.filter((p) => p.at <= villages[i].s).sort((a, b) => a.at - b.at).at(-1); // a large commune may have its town hall further than that
    if (passed?.name !== place && !communes.some((p) => p.name === place && Math.abs(p.at - villages[i].s) < NEAR)) faults.push(`${id}: ${place} is not a commune less than ${NEAR / 1000} km away along the line`);
    if (emblem && !EMBLEMS.includes(emblem)) faults.push(`${id}: no emblem is called « ${emblem} »`);
    for (const [key, value] of Object.entries({ id, name: called, emblem })) if (value && [...villages.slice(0, i), ...(i < stations.length ? elsewhere : [])].some((one) => one[key] === value)) faults.push(`${id}: the ${key} « ${value} » is already taken`);
  }

  for (const [i, { id, s, kind }] of stations.entries()) {
    const { clear, turn, edge } = checksAt(open, s), first = i ? faults : notes;
    if (!(clear >= VOID)) faults.push(`${id}: ${clear.toFixed(1)} m of void under the station, ${VOID} at least`);
    if (turn > TURN) first.push(`${id}: the line turns by ${turn.toFixed(1)}° at the station, ${TURN} at most`);
    if (edge < EDGE) first.push(`${id}: ${Math.round(edge)} m to the edge of the tiles, ${EDGE} at least`);
    try { if (kind) siteAt(open, s, kind); else faults.push(`${id}: no kind; --options proposes one`); } catch (error) { faults.push(`${id}: ${error.message}`); }
  }
  if (stations.every(({ kind }) => KINDS.includes(kind))) {
    const { wrong, told } = balance(stations.map(({ kind }) => kind), before, after, stations.map(({ id }) => id));
    faults.push(...wrong, ...told.filter((said) => !explained(roadBook, said)).map((said) => `${said}. Allowed if feuille-de-route.md says why, in a line that begins with « Écart ${said.split(':')[0]} : »`));
  }
  try { if (open.written !== sheet(sitesOf(open))) faults.push(`sites.json is not up to date: node outils/villages.mjs ${name}`); } catch { /* said above, village by village */ }
  return { faults, notes };
}
/** Whether the road book has its sentence, of three words or more: « Écart low : the river … ». */
const explained = (roadBook, said) => new RegExp(`^\\W*Écart ${said.split(':')[0]}\\s*:(\\s+\\S+){3}`, 'im').test(roadBook.replace(/[`*]/g, ''));

/* ---------- what is said to the one who traces ---------- */
const km = (metres) => (metres / 1000).toFixed(1), list = (kinds) => kinds.join(', ') || 'nothing';
/** How many villages a line wants. */
export const wantedOn = (length) => { const least = length <= ALONE ? 1 : Math.ceil(length / MOST_GAP); return { least, most: Math.max(least, Math.floor(length / LEAST_GAP)) }; };
const none = ({ id, line }) => { const { least, most } = wantedOn(line.length); return `${id} has no villages.json yet. ${km(line.length)} km: ${least} to ${most} villages, the first at 0. Look for each station with --autour <metres>`; };

const said = ({ levels, wrong, told }) => `low ${levels.low} %, between ${levels.middle} %, in the air ${levels.high} %. ${[...wrong.map((what) => `OVER THE LIMIT, ${what}`), ...told.map((what) => `out of range, ${what}`)].join('; ') || 'In range'}.`;
export function optionsSaid(open) {
  const stations = stationsOf(open), { network, before, after } = around(open), { kinds, told } = choose(stations, network, before, after), villages = halts(open.villages), own = villages.map(({ kind }) => kind), ids = villages.map(({ id }) => id), whole = own.every((kind) => KINDS.includes(kind));
  const rows = stations.map(({ id, options, air, drop }, i) => `${id.padEnd(16)}${kinds[i].padEnd(10)}drop ${drop.toFixed(0).padStart(3)} m   ${options.map((o) => `${o.kind} (gangway ${o.gangway.toFixed(0)}, ride ${o.ride.toFixed(1)}, ${o.homes.length} homes)`).join('  ') || 'nothing on the ground'}${air ? '' : '  no room in the air'}${own[i] && own[i] !== kinds[i] ? `  villages.json says ${own[i]}` : ''}`);
  const taken = [...open.others, open].flatMap((one) => halts(one.villages)).map(({ emblem }) => emblem);
  return [
    ...rows, ...told.map((what) => `the rule gave way at ${what}`),
    `The rule: ${kinds.length} villages, ${said(balance(kinds, before, after, ids))}`,
    ...(whole && own.some((kind, i) => kind !== kinds[i]) ? [`villages.json: ${said(balance(own, before, after, ids))}`] : []),
    `The network with this line: ${said(balanceOfNetwork([...open.others.map((one) => halts(one.villages).flatMap(({ kind }) => kind ?? [])), whole ? own : kinds]))}`,
    `Emblems still free: ${list(EMBLEMS.filter((emblem) => !taken.includes(emblem)))}.`,
  ];
}

/** Every 20 m, up to 1 km on both sides of a place of the line. */
export function* aroundSaid(open, middle) {
  const { line, places } = open;
  if (!(middle >= 0 && middle <= line.length)) throw new Error(`--autour wants metres along the line, from 0 to ${line.length}`);
  yield `Named near ${km(middle)} km: ${places.filter((p) => p.name && Math.abs(p.at - middle) <= (p.kind === 'commune' ? NEAR : 1000)).map((p) => `${p.name} (${p.kind}, ${Math.round(p.at)})`).join(', ') || 'nothing'}.`;
  yield `*: every check holds and something else than the air does. void ${VOID} m at least, turn ${TURN}° at most, zone ${EDGE} m at least; drop: how far the ground falls around, for a village in the air.`;
  for (let s = Math.max(0, middle - 1000); s <= Math.min(line.length, middle + 1000); s += 20) {
    const checks = checksAt(open, s), kinds = allowedAt(open, s);
    yield `${holdsAt(checks) && open.optionsAt(s).length ? '*' : ' '} ${String(Math.round(s * 10) / 10).padStart(8)}  void ${checks.clear.toFixed(1).padStart(5)}  turn ${checks.turn.toFixed(1).padStart(4)}  zone ${String(Math.round(checks.edge)).padStart(4)}  drop ${open.dropAt(s).toFixed(0).padStart(3)}  ${kinds.join(', ') || 'nothing'}`;
  }
}

/* ---------- seen from above ---------- */
const COVER = [[BUILT, '#b5543f', 'building'], [WATER, '#6fa8dc', 'water'], [ROAD, '#8a8a8a', 'road or stream'], [TREE, '#5f9450', 'tree'], [ROW, '#c9a4d8', 'rows']], BARE = '#efe6c8';
/** One village from above, the way of the line up, 80 m a side or more if it is wider: the tiles metre by metre, the contours of the ground, then the line, the gangway and the floors. */
export function imageOf(open, { id, s, name, kind }) {
  const site = siteAt(open, s, kind), { inn, ride, homes, emblem } = site, ground = open.terrain;
  const floors = [[inn, INN, 'inn'], ...homes.map((home, i) => [home, HOME, `${i + 1}`]), [emblem, EMBLEM, 'emblem'], ...(ride ? [[{ at: ride.foot, air: null }, LANDING, 'carrier']] : [])], eye = [inn.at[0] + 2.5, inn.at[2] - 4.6];
  const xs = [0, -10.5, eye[0], ...floors.flatMap(([{ at }, [west, east]]) => [at[0] + west, at[0] + east])], ys = [-5, 5, eye[1], ...floors.flatMap(([{ at }, [, , back, front]]) => [at[2] + back, at[2] + front])];
  const span = (all) => [Math.min(...all), Math.max(...all)], [[west, east], [south, north]] = [span(xs), span(ys)], side = Math.max(80, Math.ceil(Math.max(east - west, north - south)) + 6), left = Math.round((west + east - side) / 2), low = Math.round((south + north - side) / 2);
  const y = (ahead) => low + side - ahead, out = [], heights = [];
  const box = (x, up, w, h, more) => out.push(`<rect x="${x.toFixed(2)}" y="${up.toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" ${more}/>`);
  for (let j = 0; j < side; j++) {
    let run = 0, last = null; heights.push([]);
    for (let i = 0; i <= side; i++) {
      const u = i < side ? ground.under(s, left + i + 0.5, low + side - j - 0.5) : null, colour = u ? COVER.find(([bit]) => u.what & bit)?.[1] ?? BARE : '#000';
      if (i < side) heights[j].push(u?.ground ?? 0);
      if (i === side || colour !== last) { if (last) box(left + run, j, i - run, 1, `fill="${last}"`); run = i; last = colour; }
    }
  }
  // the slope: a line every metre of altitude, a darker one every five
  const steps = (a, b) => { const [m, n] = [Math.floor(a), Math.floor(b)]; return m === n ? '' : Math.floor(a / 5) === Math.floor(b / 5) ? '0.12' : '0.4'; };
  heights.forEach((row, j) => row.forEach((z, i) => {
    const right = i + 1 < side && steps(z, row[i + 1]), below = j + 1 < side && steps(z, heights[j + 1][i]);
    if (right) out.push(`<path d="M${left + i + 1} ${j}v1" stroke="#000" stroke-opacity="${right}" stroke-width=".2"/>`);
    if (below) out.push(`<path d="M${left + i} ${j + 1}h1" stroke="#000" stroke-opacity="${below}" stroke-width=".2"/>`);
  }));
  const text = (x, up, words, size = 2, more = '') => out.push(`<text x="${x.toFixed(2)}" y="${up.toFixed(2)}" font-size="${size}" ${more}>${words.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</text>`);
  out.push(`<path d="M0 0V${side}" stroke="#2b1d4a" stroke-width="3" stroke-opacity=".35"/>`); // the tube
  box(-5.85, y(1.4 + 1.3), 2.4, 2.6, 'fill="#ffd76a" stroke="#2b1d4a" stroke-width=".3"'); // the platform
  if (ride) out.push(`<path d="M-5.85 ${y(1.4)}L${ride.top[0]} ${y(ride.top[2])}" stroke="#ff7a00" stroke-width="1"/>`);
  for (const [{ at: [right, , ahead], air }, [w, e, back, front], word] of floors) {
    box(right + w, y(ahead + front), e - w, front - back, `fill="#fff" fill-opacity=".45" stroke="${word === 'carrier' ? '#ff7a00' : '#2b1d4a'}" stroke-width=".4"`);
    text(right + w + 0.3, y(ahead + (back + front) / 2) + 0.2, word, word.length > 2 ? 0.7 : 1.6, 'font-weight="bold"');
    if (air !== null) text(right + w + 0.3, y(ahead + (back + front) / 2) + 1.2, `${air} m`, 0.7);
  }
  out.push(`<circle cx="${eye[0]}" cy="${y(eye[1])}" r=".6" fill="#d00"/>`);
  const width = side + 30, x = left + side + 2; box(left + side, 0, 30, side, 'fill="#fff"');
  text(x, 5, name, 2.6, 'font-weight="bold"'); text(x, 8.5, `${kind}, ${km(s)} km`); if (ride) text(x, 11.5, `ride ${open.optionsAt(s).find((option) => option.kind === kind).ride.toFixed(1)} m`);
  [...COVER.map(([, colour, word]) => [colour, word]), [BARE, 'bare ground']].forEach(([colour, word], i) => { box(x, 15 + i * 3.5, 2.5, 2.5, `fill="${colour}" stroke="#000" stroke-width=".1"`); text(x + 3.5, 17 + i * 3.5, word); });
  ['lines: 1 m of altitude', 'violet band: the tube', 'yellow: the platform', 'orange: gangway, carrier', 'red: the view at rest', 'under a floor: its void'].forEach((words, i) => text(x, 40 + i * 3, words, 1.8));
  box(x, side - 5, 10, 0.5, 'fill="#000"'); text(x, side - 6, '10 m');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width * 10}" height="${side * 10}" viewBox="${left} 0 ${width} ${side}" font-family="sans-serif">\n${out.join('\n')}\n</svg>\n`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { positionals: [id, one], values: { autour, options, controle, image } } = parseArgs({ allowPositionals: true, options: { autour: { type: 'string' }, options: { type: 'boolean' }, controle: { type: 'boolean' }, image: { type: 'boolean' } } });
  try {
    if (!id) throw new Error(`which line? There are: ${allLines().map((known) => known.id).join(', ')}`);
    const open = openLine(id);
    if (autour !== undefined) for (const row of aroundSaid(open, Number(autour))) console.log(row);
    else if (!open.villages) throw new Error(none(open));
    else if (options) console.log(optionsSaid(open).join('\n'));
    else if (controle) {
      const { faults, notes } = faultsOf(open);
      for (const note of notes) console.log(`note, not refused: ${note}`);
      if (faults.length) throw new Error(faults.join('\n'));
      console.log(`${id}: ${halts(open.villages).length} villages, every check holds`);
    } else if (image) {
      const folder = new URL('../fabrique/bruts/villages/', import.meta.url), wanted = halts(open.villages).filter((village) => !one || village.id === one);
      if (!wanted.length) throw new Error(`${id} has no village « ${one} »`);
      mkdirSync(folder, { recursive: true });
      for (const village of wanted) { const file = new URL(`${village.id}.svg`, folder); writeFileSync(file, imageOf(open, village)); console.log(fileURLToPath(file)); }
    } else {
      writeFileSync(at(`lignes/${id}/sites.json`), sheet(sitesOf(open)));
      console.log(`${id}: ${halts(open.villages).length} sites written`);
    }
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
