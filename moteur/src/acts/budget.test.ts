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
import { available, builtOf, line, pictureCost } from '../build/cost.fake.ts';
import { ALONG, FARTHEST, follow, type Pose } from '../camera.ts';
import { createMaterials, U } from '../scene/materials.ts';
import { createSky } from '../scene/sky.ts';
import { placeAt } from '../scene/station.ts';
import { USUAL, wantedTiles } from '../stream.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { AXIS, INN, type Version } from './act.ts';
import { EXIT } from './exit.ts';
import { JOIN, PULL } from './join.ts';
import { createPlayer } from './play.ts';

const VIEWS: [number, number][] = [[390, 844], [844, 390], [1280, 800]], OWN = { triangles: 8200, calls: 13 }; // the station with its door, the terrace with its cup, the tube: what the engine draws over this count, checked at Valence and Montélimar
const DAY = Date.UTC(2026, 5, 21, 8), NIGHT = Date.UTC(2026, 5, 21, 22), STEP = 0.1, EVERY = 3; // seconds, and one picture out of three is counted

const sky = createSky(createMaterials(false), false, true);
const lightAt = (s: number, t: number): Vector3 => { const { x, y, lon, lat } = pointAt(line, s), { elevation, azimuth } = sunAt(lon, lat, t); sky.setSun(elevation, azimuth, gridConvergence(x, y)); return U.sunDir.value.clone(); };
type Seen = { at: number; pose: Pose; look: { aim: { turn: number; tilt: number }; back: number } };
/** An act as the scene draws it at 25 km/h: the pull of the tube is in it, and the view is eased. */
function played(s: number, act: 'exit' | 'join', version: Version): Seen[] {
  setMaxListeners(0, fakePage().page as unknown as EventTarget);
  const player = createPlayer(fr), camera = new PerspectiveCamera(60, 1, 1, 90_000), seen: Seen[] = [];
  player.start({ cues: (act === 'exit' ? EXIT : JOIN)[version], stills: version === 'calm', pull: act === 'join' ? PULL[version] : 0 }, null); player.next(0); player.drawn(0);
  for (let i = 0; ; i++) {
    const picture = player.next(i ? STEP : 0, 25 / 3.6 * i * STEP - 9);
    if (!picture) return seen;
    const { staged, cut } = picture, pose = placeAt(line, s, staged.place);
    follow(camera, pose, cut || !i ? 0 : STEP, ALONG, undefined, staged.view, staged.view.back);
    if (i % EVERY === 0 || cut) seen.push({ at: i * STEP, pose, look: { aim: { ...camera.userData.aim }, back: camera.userData.back } });
  }
}

/** By day, by night, and when the shadows are the longest. */
const HOURS = ['day', 'night', 'sunset', 'before sunset'], sunsAt = (s: number) => { const { lon, lat } = pointAt(line, s); return [DAY, NIGHT, sunTimes(lon, lat, DAY).sunset, sunTimes(lon, lat, DAY).sunset - 20 * 60_000].map(t => lightAt(s, t)); };
const usual = { ...USUAL, fullTiles: LEAN.fullTiles };
/** The tiles on show at a station, chosen as in scene.ts. */
const heavyAt = ({ x, y }: Pose) => wantedTiles(x, y, available, usual).reduce((sum, { key, level }) => sum + (level && builtOf(key, 1).meshes[0].position.length / 9), 0) > LEAN.heavy;

test('she rests within the budget, at every station, on every screen, at any hour; and a twentieth over it at most when the player turns the view and sends it as far as it goes', () => {
  const over: string[] = [], views = [{ aim: { turn: 0, tilt: 0 }, back: 5.2, bears: 1 }, ...[0, 1, 2, 3, 4, 5, 6, 7].map(k => ({ aim: { turn: k * Math.PI / 4, tilt: 0 }, back: FARTHEST, bears: 1.05 }))];
  let most = 0;
  for (const { id, s } of villages.slice(0, -1)) {
    const suns = sunsAt(s), pose = placeAt(line, s, INN), held = wantedTiles(pose.x, pose.y, available, heavyAt(pose) ? LEAN : usual);
    for (const look of views) for (const [hour, sun] of suns.entries()) for (const view of [VIEWS[0], VIEWS[2]]) {
      const cost = pictureCost(pose, view, { ...look, sun, lift: view[0] < view[1] ? 0.2 : 0 }, held), triangles = cost.triangles + OWN.triangles, calls = cost.calls + OWN.calls;
      most = Math.max(most, triangles);
      if (triangles > look.bears * BUDGET.triangles || calls > BUDGET.drawCalls) over.push(`${id}, ${JSON.stringify(look)}, ${view.join(' × ')}, ${HOURS[hour]}: ${triangles} and ${calls}`);
    }
  }
  assert.deepEqual(over, []); assert.ok(most > 0.8 * BUDGET.triangles, `${most}`);
});
test('both acts keep to the budget, at every station, on every screen, by day, by night and at sunset, in every version', () => {
  const over: string[] = [], light: string[] = [], most = VIEWS.map(([width, height]) => ({ view: `${width} × ${height}`, triangles: 0, calls: 0 }));
  for (const { id, s } of villages.slice(0, -1)) {
    const suns = sunsAt(s), heavy = heavyAt(placeAt(line, s, AXIS));
    if (!heavy) light.push(id);
    for (const act of ['exit', 'join'] as const) for (const version of Object.keys(EXIT) as Version[]) for (const { at, pose, look } of played(s, act, version)) {
      const held = wantedTiles(pose.x, pose.y, available, heavy ? LEAN : usual);
      for (const [hour, sun] of suns.entries()) VIEWS.forEach((view, i) => {
        const cost = pictureCost(pose, view, { ...look, sun }, held), triangles = cost.triangles + OWN.triangles, calls = cost.calls + OWN.calls;
        most[i].triangles = Math.max(most[i].triangles, triangles); most[i].calls = Math.max(most[i].calls, calls);
        if (triangles > BUDGET.triangles || calls > BUDGET.drawCalls) over.push(`${id}, ${act} ${version}, ${at.toFixed(1)} s, ${most[i].view}, ${HOURS[hour]}: ${triangles} and ${calls}`);
      });
    }
  }
  assert.deepEqual(over, []);
  for (const { view, triangles } of most) assert.ok(triangles > 0.8 * BUDGET.triangles, `${view}: ${triangles}`); // it has seen heavy ones
  assert.deepEqual(light, ['sarras', 'loriol', 'trois-chateaux', 'merindol', 'villelaure', 'mirabeau']);
});
