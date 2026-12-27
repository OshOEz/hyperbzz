// Counts what the pictures draw all around the bee, wherever a drag may take the view, against the budget: calculated, nothing is drawn.
//   node outils/budget-tour.mjs [--de 0] [--a 6] [--pas 250]     from one kilometre to another, a place every so many metres
// For each kilometre and each screen: the worst of the usual view, then the worst of the 48 turned ones, in triangles / draw calls. It fails on nothing: see docs/passation.md.
// The count is that of the line, for a turned view, settled tiles only: moteur/src/build/views.ts.
import { parseArgs } from 'node:util';
import { PerspectiveCamera } from 'three';
import { BUDGET } from '../moteur/src/budget.ts';
import { openViews } from '../moteur/src/build/views.ts';
import { ALONG, createOrbit, follow, poseAt } from '../moteur/src/camera.ts';

const { values } = parseArgs({ options: { de: { type: 'string', default: '0' }, a: { type: 'string', default: 'Infinity' }, pas: { type: 'string', default: '250' } } });
const SCREENS = { upright: [390, 844], 'on its side': [844, 390], desktop: [1280, 800] };
const TURNS = 12, HIGH = [-9e3, 0, 126, 9e3]; // directions; pixels of a drag upwards: as low as it goes, the usual height, half way up, as high as it goes
const AIMS = [undefined]; // the usual view first
for (const high of HIGH) for (let turn = 0; turn < TURNS; turn++) { const orbit = createOrbit(new PerspectiveCamera(), true); orbit.drag(turn * 2 * Math.PI / TURNS / 0.0065, high); AIMS.push(orbit.aim); }
const { line, drawnFrom } = openViews('lyon-valensole');

/** Every view from one place of the line, for each screen. */
function drawn(s) {
  const pose = poseAt(line, s);
  return Object.entries(SCREENS).flatMap(([screen, size]) => AIMS.map((aim) => ({ screen, turned: !!aim, ...drawnFrom(pose, size, undefined, (camera) => follow(camera, pose, 0, ALONG, undefined, aim)) })));
}

const step = Number(values.pas), from = Number(values.de) * 1000, to = Math.min(line.length, Number(values.a) * 1000), all = [];
if (!(from < to && step > 0)) throw new Error('--de comes before --a, on the line, and --pas is in metres');
const over = (view) => view.triangles > BUDGET.triangles || view.calls > BUDGET.drawCalls, worst = (views, what) => views.reduce((top, view) => (view[what] > top[what] ? view : top));
const perScreen = (views, tell) => Object.keys(SCREENS).map((screen) => { const mine = views.filter((view) => view.screen === screen); return tell(mine.filter((view) => !view.turned), mine.filter((view) => view.turned), screen); });
console.log(`kilometre: ${perScreen([], (usual, turned, screen) => `${screen}, usual → turned`).join(' | ')}`);
for (let km = Math.floor(from / 1000); km * 1000 < to; km++) {
  const here = [];
  for (let s = Math.max(from, km * 1000); s < Math.min(to, (km + 1) * 1000); s += step) here.push(...drawn(s).map((view) => ({ ...view, km: s / 1000 })));
  const tell = (views) => `${Math.round(worst(views, 'triangles').triangles / 1000)} k / ${worst(views, 'calls').calls}`;
  console.log(`${km}: ${perScreen(here, (usual, turned) => `${tell(usual)} → ${tell(turned)}`).join(' | ')}`);
  all.push(...here);
}
perScreen(all, (usual, turned, screen) => {
  const tell = (views) => { const heavy = worst(views, 'triangles'), many = worst(views, 'calls'); return `${views.filter(over).length} of ${views.length} views over, at most ${heavy.triangles} triangles (km ${heavy.km}) and ${many.calls} calls (km ${many.km})`; };
  const places = (views) => new Set(views.filter(over).map((view) => view.km));
  console.log(`${screen}. Usual: ${tell(usual)}. Turned: ${tell(turned)}. Places over in some turned view: ${places(turned).size}, in the usual one: ${places(usual).size}, of ${usual.length}.`);
});
