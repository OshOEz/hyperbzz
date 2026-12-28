// Both acts as they are played, and the rest between them, at every station, against the budget: counted, nothing is drawn.
import assert from 'node:assert/strict';
import { setMaxListeners } from 'node:events';
import test from 'node:test';
import { PerspectiveCamera, type Vector3 } from 'three';
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { gridConvergence, pointAt } from '../../../commun/line.ts';
import { sunAt, sunTimes } from '../../../commun/sun.ts';
import { BUDGET, LEAN } from '../budget.ts';
import { DRESSED, available, builtOf, line, pictureCost, tileOf } from '../build/cost.fake.ts';
import { buildTile, type BuiltTile } from '../build/index.ts';
import { ALONG, FARTHEST, follow, type Pose } from '../camera.ts';
import { createMaterials, U } from '../scene/materials.ts';
import { createSky } from '../scene/sky.ts';
import { clearAt, placeAt } from '../scene/station.ts';
import { leanLimits, wantedTiles } from '../stream.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { AXIS, INN, type Version } from './act.ts';
import { EXIT } from './exit.ts';
import { JOIN, PULL } from './join.ts';
import { createPlayer } from './play.ts';

const VIEWS: [number, number][] = [[390, 844], [844, 390], [1280, 800]], OWN = { triangles: 8200, calls: 14 }; // the station with its door, the terrace with its cup, the tube: what the engine draws over this count, checked at Valence and Montélimar, and one call of room, since a picture of Valence drew one more
const DAY = Date.UTC(2026, 5, 21, 8), NIGHT = Date.UTC(2026, 5, 21, 22), STEP = 0.1; // seconds

const sky = createSky(createMaterials(false), false, true);
const lightAt = (s: number, t: number): Vector3 => { const { x, y, lon, lat } = pointAt(line, s), { elevation, azimuth } = sunAt(lon, lat, t); sky.setSun(elevation, azimuth, gridConvergence(x, y)); return U.sunDir.value.clone(); };
type Seen = { at: number; pose: Pose; look: { aim: { turn: number; tilt: number }; back: number } };
/** An act as the scene draws it at 25 km/h: the pull of the tube is in it, and the view is eased. */
function played(s: number, act: 'exit' | 'join', version: Version, every: number): Seen[] {
  setMaxListeners(0, fakePage().page as unknown as EventTarget);
  const player = createPlayer(fr), camera = new PerspectiveCamera(60, 1, 1, 90_000), seen: Seen[] = [];
  player.start({ cues: (act === 'exit' ? EXIT : JOIN)[version], stills: version === 'calm', pull: act === 'join' ? PULL[version] : 0 }, null); player.next(0); player.drawn(0);
  for (let i = 0; ; i++) {
    const picture = player.next(i ? STEP : 0, 25 / 3.6 * i * STEP - 9);
    if (!picture) return seen;
    const { staged, cut } = picture, pose = placeAt(line, s, staged.place);
    follow(camera, pose, cut || !i ? 0 : STEP, ALONG, undefined, staged.view, staged.view.back);
    if (i % every === 0 || cut) seen.push({ at: i * STEP, pose, look: { aim: { ...camera.userData.aim }, back: camera.userData.back } });
  }
}

/** By day, by night, and when the shadows are the longest. */
const HOURS = ['day', 'night', 'sunset', 'before sunset'], sunsAt = (s: number) => { const { lon, lat } = pointAt(line, s); return [DAY, NIGHT, sunTimes(lon, lat, DAY).sunset, sunTimes(lon, lat, DAY).sunset - 20 * 60_000].map(t => lightAt(s, t)); };
/** The tiles on show at a station for each of VIEWS, chosen as in scene.ts, which weighs them in the same way. */
const heldAt = (s: number, fortune: boolean) => { const { x, y } = placeAt(line, s, AXIS); return VIEWS.map(([width, height]) => width < height).map(upright => wantedTiles(x, y, available, leanLimits(fortune || heavyAt(s, upright), upright))); };
const heavyAt = (s: number, upright: boolean) => { const { x, y } = placeAt(line, s, AXIS); return wantedTiles(x, y, available, leanLimits(false, upright)).reduce((sum, { key, level }) => sum + (level && builtOf(key, 1).meshes[0].position.length / 9), 0) > LEAN.heavy; };

type Cost = { triangles: number; calls: number };
/** The most that is drawn, whatever she wears, and what is over the budget, once she wears the heaviest outfit. */
class Worst {
  readonly triangles = VIEWS.map(() => 0); readonly calls = VIEWS.map(() => 0); private readonly worn: Cost;
  constructor(worn: Cost) { this.worn = worn; }
  see(cost: Cost, view: number) { this.triangles[view] = Math.max(this.triangles[view], cost.triangles + OWN.triangles); this.calls[view] = Math.max(this.calls[view], cost.calls + OWN.calls); }
  over(worn: Cost = { triangles: 0, calls: 0 }): [triangles: number, calls: number] { return [Math.max(0, Math.max(...this.triangles) + worn.triangles - BUDGET.triangles), Math.max(0, Math.max(...this.calls) + worn.calls - BUDGET.drawCalls)]; }
  get dressed() { return this.over(this.worn); }
}
const none = ([triangles, calls]: [number, number]) => !triangles && !calls;
/** What goes over, by name: nothing else may, and what is written here is not to grow. */
const overs = (all: [string, Worst][], dressed: boolean) => Object.fromEntries(all.map(([id, worst]): [string, [number, number]] => [id, dressed ? worst.dressed : worst.over()]).filter(([, over]) => !none(over)));
const tell = (all: [string, Worst][], worn: Cost) => { if (process.env.TELL) for (const [id, { triangles, calls }] of all) console.log(`| ${id} | ${VIEWS.map((_, i) => `${(triangles[i] + worn.triangles).toLocaleString('fr')} et ${calls[i] + worn.calls}`).join(' | ')} |`); }; // the table of docs/passation.md
/** Both acts at one place. */
function acts(s: number, fortune: boolean, versions: Version[]): Worst {
  const worst = new Worst(DRESSED.act), suns = sunsAt(s), held = heldAt(s, fortune);
  for (const act of ['exit', 'join'] as const) for (const version of versions) for (const { pose, look } of played(s, act, version, version === 'long' && versions.length > 1 ? 1 : 3)) {
    for (const sun of suns) VIEWS.forEach((view, i) => worst.see(pictureCost(pose, view, { ...look, sun }, held[i]), i));
  }
  return worst;
}

test('she rests within the budget, whatever she wears, at every station, on every screen, at any hour; and a twentieth over it at most when the player turns the view and sends it as far as it goes', () => {
  const at = (s: number, looks: { aim: { turn: number; tilt: number }; back: number }[], fortune = false) => {
    const worst = new Worst(DRESSED.rest), suns = sunsAt(s), pose = placeAt(line, s, INN), held = heldAt(s, fortune);
    for (const look of looks) for (const sun of suns) VIEWS.forEach((view, i) => worst.see(pictureCost(pose, view, { ...look, sun, lift: view[0] < view[1] ? 0.2 : 0 }, held[i]), i));
    return worst;
  };
  const usually = [{ aim: { turn: 0, tilt: 0 }, back: 5.2 }], turned = Array.from({ length: 8 }, (_, k) => ({ aim: { turn: k * Math.PI / 4, tilt: 0 }, back: FARTHEST })), stations = villages.slice(0, -1);
  const rests = stations.map(({ id, s }): [string, Worst] => [id, at(s, usually)]), round = stations.map(({ id, s }): [string, Worst] => [id, at(s, turned)]);
  tell(rests, DRESSED.rest);
  assert.deepEqual(overs(rests, false), {}); assert.deepEqual(overs(rests, true), { valence: [0, 10] });
  for (const [id, worst] of round) assert.ok(none(worst.over()) || (worst.over()[0] < BUDGET.triangles / 20 && !worst.over()[1]), `${id}: ${worst.over()}`);
  within(overs(FORTUNE.map(s => [String(s), at(s, usually, true)]), false), 9, 0, 18);
});
/** So many places over it at most, by so much. */
const within = (found: Record<string, [number, number]>, places: number, triangles: number, calls: number) => assert.ok(Object.keys(found).length <= places && Object.values(found).every(over => over[0] <= triangles && over[1] <= calls), JSON.stringify(found));
/** Inns of fortune, every 3 km. */
const FORTUNE = Array.from({ length: Math.floor(line.length / 3000) }, (_, i) => clearAt(i * 3000 + 1));
test('the rivers and the lakes near her are drawn, at every station, on every screen', () => {
  let shores = 0;
  for (const { id, s } of villages.slice(0, -1)) {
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
test('both acts keep to the budget, at every station, on every screen, by day, by night and at sunset, in every version, but for a few draw calls', () => {
  const stations = villages.slice(0, -1).map(({ id, s }) => ({ id, s, heavy: heavyAt(s, false) })), all = stations.map(({ id, s }): [string, Worst] => [id, acts(s, false, Object.keys(EXIT) as Version[])]);
  tell(all, DRESSED.act);
  assert.deepEqual(overs(all, false), { valence: [0, 2] });
  assert.deepEqual(overs(all, true), { valence: [0, 12], montelimar: [0, 1], entraigues: [0, 1] });
  assert.deepEqual(stations.filter(({ heavy }) => !heavy).map(({ id }) => id), ['loriol', 'trois-chateaux', 'mirabeau']);
});
test('at an inn of fortune one place in five goes over it, two in five with the heaviest outfit: never by more than this', () => { // nobody chooses to halt there: only a flight from before the villages may
  const all = FORTUNE.map((s): [string, Worst] => [String(s), acts(s, true, ['long'])]);
  within(overs(all, false), 21, 50_309, 31); within(overs(all, true), 41, 62_381, 41);
});
