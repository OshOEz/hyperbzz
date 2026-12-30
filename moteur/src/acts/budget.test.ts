// Both acts as they are played, and the rest between them, at every station, against the budget: counted, nothing is drawn.
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import test from 'node:test';
import { PerspectiveCamera } from 'three';
import type { Kind, Site, Sites } from '../../../commun/kinds.ts';
import sites from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { pointAt, type Village } from '../../../commun/line.ts';
import { sunAt, sunTimes } from '../../../commun/sun.ts';
import { BUDGET, LEAN } from '../budget.ts';
import { buildTile, type BuiltTile } from '../build/index.ts';
import { DRESSED, costOf, openViews } from '../build/views.ts';
import { ALONG, FARTHEST, follow, type Pose } from '../camera.ts';
import { clearAt, haltOf, perchOn, placeAt, villageAt, type Halt } from '../scene/station.ts';
import { CAP } from '../scene/village.ts';
import { leanLimits, wantedTiles, type Wanted } from '../stream.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { AXIS, INN, innOf, type ExitVersion, type Ledge, type Version } from './act.ts';
import { EXIT, exitOf } from './exit.ts';
import { PULL, joinOf } from './join.ts';
import { createPlayer } from './play.ts';

const VIEWS: [number, number][] = [[390, 844], [844, 390], [1280, 800]], OWN = { triangles: 8200, calls: 14 }; // the station with its door, the terrace with its cup, the tube: what the engine draws over this count, checked at Valence and Montélimar, and one call of room, since a picture of Valence drew one more
const DAY = Date.UTC(2026, 5, 21, 8), NIGHT = Date.UTC(2026, 5, 21, 22), STEP = 0.1; // seconds

/** READY=all: as if every kind were drawn, with as many boxes and calls as it may have. */
const ALL = process.env.READY === 'all';
type Stop = Halt & { id: string; adds: Cost };
const STATIONS = (known as Village[]).slice(0, -1).map((village): Stop => { const halt = (ALL ? villageAt : haltOf)(village, sites as unknown as Sites); return { id: village.id, ...halt, adds: ALL ? { ...costOf(halt, CAP[halt.kind === 'mast' ? 'mast' : 'other']), calls: 6 } : costOf(halt) }; });
const { line, available, tileOf, builtOf, drawnFrom } = openViews('lyon-valensole');
/** The same where she stands on the ledge of a tower, as the game plays it; the scene at the table is kept, so it stays counted. */
const TOWERS = STATIONS.flatMap(({ perch, ...stop }) => (perch ? { ...stop, id: `${stop.id}, tower`, perch, ledge: perchOn(line, stop.s, perch) } : []));
type Look = { aim: { turn: number; tilt: number }; back: number };
type Seen = { at: number; pose: Pose; look: Look };
/** Of a settled view of her. `lift`: of the height of the screen, how far up the picture goes. */
const cost = (pose: Pose, [width, height]: [number, number], { aim, back }: Look, suns: ReturnType<typeof sunsAt>, held: Wanted[], adds: Cost = { triangles: 0, calls: 0 }, lift = 0): Cost =>
  drawnFrom(pose, [width, height], { held, suns, extras: { triangles: OWN.triangles + adds.triangles, calls: OWN.calls + adds.calls }, aim: camera => { follow(camera, pose, 0, ALONG, undefined, aim, back); camera.setViewOffset(width, height, 0, lift * height, width, height); } });
/** An act as the scene draws it at 25 km/h: the pull of the tube is in it, and the view is eased. */
function played(s: number, act: 'exit' | 'join', version: ExitVersion, every: number, site?: Site, kind?: Kind, ledge?: Ledge): Seen[] {
  setMaxListeners(0, fakePage().page as unknown as EventTarget);
  const player = createPlayer(fr), camera = new PerspectiveCamera(60, 1, 1, 90_000), seen: Seen[] = [];
  player.start({ ...(act === 'exit' ? { cues: exitOf(version, site, kind, ledge), pull: 0 } : { cues: joinOf(version as Version, site, kind, ledge), pull: PULL[version as Version] }), stills: version === 'calm' }, null); player.next(0); player.drawn(0);
  for (let i = 0; ; i++) {
    const picture = player.next(i ? STEP : 0, 25 / 3.6 * i * STEP - 9);
    if (!picture) return seen;
    const { staged, cut } = picture, pose = placeAt(line, s, staged.place);
    follow(camera, pose, cut || !i ? 0 : STEP, ALONG, undefined, staged.view, staged.view.back);
    if (i % every === 0 || cut) seen.push({ at: i * STEP, pose, look: { aim: { ...camera.userData.aim }, back: camera.userData.back } });
  }
}

/** By day, by night, and when the shadows are the longest. */
const HOURS = ['day', 'night', 'sunset', 'before sunset'], sunsAt = (s: number) => { const { lon, lat } = pointAt(line, s); return [DAY, NIGHT, sunTimes(lon, lat, DAY).sunset, sunTimes(lon, lat, DAY).sunset - 20 * 60_000].map(t => sunAt(lon, lat, t)); };
/** The tiles on show at a station for each of VIEWS, chosen as in scene.ts, which weighs them in the same way. */
const heldAt = (s: number, fortune: boolean) => { const { x, y } = placeAt(line, s, AXIS); return VIEWS.map(([width, height]) => width < height).map(upright => wantedTiles(x, y, available, leanLimits(fortune || heavyAt(s, upright), upright))); };
const heavyAt = (s: number, upright: boolean) => { const { x, y } = placeAt(line, s, AXIS); return wantedTiles(x, y, available, leanLimits(false, upright)).reduce((sum, { key, level }) => sum + (level && builtOf(key, 1).meshes[0].count / 3), 0) > LEAN.heavy; };

type Cost = { triangles: number; calls: number };
/** The most that is drawn, before what she wears, and what is over the budget once she wears the heaviest outfit. */
class Worst {
  readonly triangles = VIEWS.map(() => 0); readonly calls = VIEWS.map(() => 0); private readonly worn: Cost;
  constructor(worn: Cost) { this.worn = worn; }
  see(cost: Cost, view: number) { this.triangles[view] = Math.max(this.triangles[view], cost.triangles); this.calls[view] = Math.max(this.calls[view], cost.calls); }
  over(): [triangles: number, calls: number] { return [Math.max(0, Math.max(...this.triangles) + this.worn.triangles - BUDGET.triangles), Math.max(0, Math.max(...this.calls) + this.worn.calls - BUDGET.drawCalls)]; }
}
/** What goes over, by name, once she wears the heaviest outfit. */
const overs = (all: [string, Worst][]) => Object.fromEntries(all.map(([id, worst]): [string, [number, number]] => [id, worst.over()]).filter(([, over]) => over.some(Boolean)));
const tell = (all: [string, Worst][], worn: Cost) => { if (process.env.TELL) for (const [id, { triangles, calls }] of all) console.log(`| ${id} | ${VIEWS.map((_, i) => `${(triangles[i] + worn.triangles).toLocaleString('fr')} et ${calls[i] + worn.calls}`).join(' | ')} |`); }; // the table of docs/passation.md
/** Both acts at one place. */
function acts(s: number, fortune: boolean, versions: ExitVersion[], { site, kind, adds, ledge }: Partial<Stop & { ledge: Ledge }> = {}): Worst {
  const worst = new Worst(DRESSED.act), suns = sunsAt(s), held = heldAt(s, fortune);
  for (const act of ['exit', 'join'] as const) for (const version of versions) if (act === 'exit' || version !== 'first') for (const { pose, look } of played(s, act, version, version === 'long' && versions.length > 1 ? 1 : 3, site, kind, ledge)) {
    VIEWS.forEach((view, i) => worst.see(cost(pose, view, look, suns, held[i], adds), i));
  }
  return worst;
}

const RAISED = [0.2, 0.166 + 109 / 844]; // on a phone, without the bulletin and over it: those of scene/scene.ts
test('she rests within the budget, whatever she wears, at every station, on every screen, at any hour; also when the player turns the view and sends it as far as it goes, and at an inn of fortune', () => {
  const at = (s: number, looks: Look[], fortune = false, { site, adds }: Partial<Stop> = {}, stands?: Pose) => {
    const worst = new Worst(DRESSED.rest), suns = sunsAt(s), pose = stands ?? placeAt(line, s, innOf(site)), held = heldAt(s, fortune);
    for (const look of looks) VIEWS.forEach((view, i) => { for (const lift of view[0] < view[1] ? RAISED : [0]) worst.see(cost(pose, view, look, suns, held[i], adds, lift), i); });
    return worst;
  };
  const usually = [{ aim: { turn: 0, tilt: 0 }, back: 5.2 }], turned = Array.from({ length: 8 }, (_, k) => ({ aim: { turn: k * Math.PI / 4, tilt: 0 }, back: FARTHEST })), below = Array.from({ length: 36 }, (_, k) => ({ aim: { turn: k * Math.PI / 18, tilt: 0 }, back: 6 })); // in a village the view goes no further, see scene.ts
  const rests = STATIONS.map((stop): [string, Worst] => [stop.id, at(stop.s, usually, false, stop)]), round = STATIONS.map((stop): [string, Worst] => [stop.id, at(stop.s, stop.site ? below : turned, false, stop)]);
  const ledges = TOWERS.map((stop): [string, Worst] => [stop.id, at(stop.s, [5.2, FARTHEST, stop.perch.view.back].map(back => ({ aim: stop.perch.view, back })), false, stop, stop.perch.pose)]);
  tell(rests, DRESSED.rest); tell(ledges, DRESSED.rest); tell(round.map(([id, worst]) => [`${id}, turned`, worst]), DRESSED.rest);
  assert.deepEqual(overs(rests), {});
  assert.deepEqual(overs(ledges), {});
  assert.deepEqual(overs(round), {});
  assert.deepEqual(overs(FORTUNE.map(s => [String(s), at(s, usually, true)])), {});
});
/** Inns of fortune, every 3 km. */
const FORTUNE = Array.from({ length: Math.floor(line.length / 3000) }, (_, i) => clearAt(line, i * 3000 + 1));
test('the rivers and the lakes near her are drawn, at every station, on every screen', () => {
  let shores = 0;
  for (const { id, s } of STATIONS) {
    const { x, y } = placeAt(line, s, INN);
    for (const held of heldAt(s, false)) for (const key of available) {
      const [i, j] = key.split('_').map(Number), east = x - i * 1000, south = j * 1000 - y;
      if (Math.hypot(Math.max(0, -east, east - 1000), Math.max(0, south, -1000 - south)) > 300) continue;
      /** Metres from her to the corners of the water. */
      const nearest = ({ meshes }: BuiltTile) => { let least = Infinity; for (const { layer, position: p } of meshes) if (layer === 'water') for (let k = 0; k < p.length; k += 3) least = Math.min(least, Math.hypot(p[k] - east, p[k + 2] - south)); return least; };
      if (nearest(buildTile({ ...tileOf(key), streams: [] }, 0)) > 300) continue; // a stream is 4 m wide, and is not drawn in a tile of level 1
      shores++;
      const shown = held.find(tile => tile.key === key); assert.ok(shown && nearest(builtOf(key, shown.level)) < 330, `${id}, ${key}`);
    }
  }
  assert.ok(shores >= 3 * 6, `${shores}`);
});
test('both acts keep to the budget, at every station, on every screen, by day, by night and at sunset, in every version, whatever she wears', () => {
  const all = [...STATIONS, ...TOWERS].map((stop): [string, Worst] => [stop.id, acts(stop.s, false, Object.keys(EXIT) as ExitVersion[], stop)]);
  tell(all, DRESSED.act);
  assert.deepEqual(overs(all), {});
  assert.deepEqual(STATIONS.filter(({ s }) => heavyAt(s, false)), []); // they all keep their landscape as far as in flight
});
test('and so they do at an inn of fortune', () => { // nobody chooses to halt there: only a flight from before the villages may
  const all = FORTUNE.map((s): [string, Worst] => [String(s), acts(s, true, ['long'])]);
  assert.deepEqual(overs(all), {});
});
