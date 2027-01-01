import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { after, before } from 'node:test';
import { Box3, Frustum, Matrix4, SkinnedMesh, Sprite, Vector3, type BufferAttribute, type Camera, type InstancedMesh, type Mesh, type Object3D, type PerspectiveCamera, type Scene, type WebGPURenderer } from 'three/webgpu';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import index from '../../../referentiel/lignes/lyon-valensole/carreaux.json' with { type: 'json' };
import type { Sites } from '../../../commun/kinds.ts';
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import { AXIS, INN, STANDS, innOf, stagedAt } from '../acts/act.ts';
import { EXIT, exitOf } from '../acts/exit.ts';
import { JOIN, joinOf, withCup } from '../acts/join.ts';
import { CALM } from '../../../commun/weather.ts';
import { BUDGET, TUFTS } from '../budget.ts';
import { FARTHEST, origin, poseAt, yawOf, type Pose } from '../camera.ts';
import { U } from './materials.ts';
import type { GameScene, Moment } from './scene.ts';
import { seasonOf } from './season.ts';
import { createJourneys } from '../journeys.ts';
import { DOOR, clearAt, placeAt } from './station.ts';
import { RINGS } from './tunnel.ts';
import { LOOKS } from './kinds/index.ts';
import { SIXTEEN } from './village.fake.ts';
import { piecesOf } from './village.ts';
import { openViews } from '../build/views.ts';
import { leanLimits, lighten, wantedTiles, weightOf } from '../stream.ts';

// The real scene, under node: a page and a renderer that draw nothing, the model of the bee from the disk, and a line without tiles.
let scene: GameScene, drawn: Scene, view: Camera, renderer: WebGPURenderer, published = false; // `published`: with its tiles
const SIGNS = { station: 'Gare', platform: 'Quai A', pull: 'Tirez', push: 'Poussez', nofly: 'Défense de voler', step: 'Attention à la marche', floor0: 'Le village', floor1: 'Rien', floor2: 'Rien non plus', floor3: 'Toujours rien', rucher: 'Le petit Rucher' };
before(async () => {
  const image = { addEventListener(name: string, done: () => void) { if (name === 'load') queueMicrotask(done); }, removeEventListener() {} };
  Object.assign(globalThis, {
    self: globalThis, innerWidth: 390, innerHeight: 844, matchMedia: () => ({ matches: true }),
    document: { baseURI: new URL('../../public/', import.meta.url).href, createElementNS: () => ({ ...image }), fonts: { load: async () => [] },
      createElement: () => ({ getContext: () => new Proxy({ measureText: () => ({ width: 1 }) } as Record<string, unknown>, { get: (known, key: string) => known[key] ?? (() => {}) }) }) },
    fetch: async (asked: string | Request) => {
      const url = typeof asked === 'string' ? asked : asked.url;
      if (published && url.includes('/referentiel/')) {
        const file = await readFile(new URL(`../../../referentiel/${url.split('/referentiel/')[1]}`, import.meta.url), 'utf8');
        return new Response(url.endsWith('carreaux.json') ? file.replace(/": ?"[^"]*"/g, '":""') : file); // no version: the address asks Vite about it
      }
      return new Response(url.endsWith('carreaux.json') ? '{"tiles":{},"far":{}}' : await readFile(new URL(url)));
    },
    ProgressEvent: class extends Event {},
  });
  renderer = { shadowMap: {}, compileAsync: async () => {}, render(root: Object3D, camera: Camera) { drawn = root as Scene; view = camera; } } as unknown as WebGPURenderer;
  scene = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS);
});
after(() => scene.dispose());

const T = Date.UTC(2026, 6, 1, 12), S = 300_000, show = (moment: Partial<Moment>, dt = 0, view: 'vision' | 'tunnel' = 'vision') => scene.show({ s: S, t: T, weather: CALM, ...moment }, view, dt);
/** The sprites of the picture: rain, snow, pollen. */
const falling = () => { let count = 0; drawn.traverseVisible(o => { if (o instanceof Sprite && o.count > 1) count++; }); return count; };

test('what falls is that of the moment and of the view', () => {
  const wet = { ...CALM, precipitation: 4, code: 63 };
  show({ t: Date.UTC(2026, 0, 15, 12) }); assert.equal(falling(), 0); // a dry winter day, without pollen
  show({ weather: wet }); assert.equal(falling(), 1);
  show({ weather: { ...wet, snowfall: 1 } }); assert.equal(falling(), 2);
  show({ weather: wet }, 0, 'tunnel'); assert.equal(falling(), 0);
  scene.show({ t: T, weather: wet, pose: poseAt(line, line.length), hovers: false }, 'tunnel', 0); assert.equal(falling(), 1); // off the line there is no tube, whatever the view was
});
test('the leaves are those of the day and of the altitude she flies at', () => {
  for (const t of [Date.UTC(2026, 0, 15, 12), T, Date.UTC(2026, 10, 5, 12)]) {
    show({ t });
    const { leaves, green } = seasonOf(t, poseAt(line, S).z);
    assert.deepEqual(U.season.value.toArray(), [leaves, green], new Date(t).toISOString());
  }
});
test('the fog of a new hour comes with the time between two pictures, and at once after a cut', () => {
  const foggy = { ...CALM, code: 45 };
  show({}); show({ weather: foggy }, 1); const first = U.fog.value;
  for (let i = 0; i < 9; i++) show({ weather: foggy }, 1);
  const later = U.fog.value;
  show({ weather: foggy }); const whole = U.fog.value;
  assert.ok(0 < first && first < 0.2 * whole && first < later && later < 0.9 * whole, `${first} ${later} ${whole}`);
});

/** Metres between the view and her. */
const away = ({ x, y, z }: Pose = poseAt(line, S)) => Math.hypot(view.position.x - (x - origin.x), view.position.y - z, view.position.z - (origin.y - y));
const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-6, `${a} m, not ${b}`);
test('the zoom is for the landscape: the tunnel view keeps its own distance, and does not hear it', t => {
  t.after(() => scene.recentre());
  show({}, 0, 'tunnel'); scene.zoom(1.5); show({}, 0, 'tunnel'); near(away(), 5.2); assert.equal(scene.turned, false);
  show({}); scene.zoom(1.5); show({}, 0.02); near(away(), 7.8); assert.equal(scene.turned, true);
  show({}, 0.02, 'tunnel'); near(away(), 5.2); assert.equal(scene.turned, false); // no way back to press where nothing has moved
  show({}, 0.02); near(away(), 7.8);
  show({ dressing: true }, 0.02); near(away(), 5.2); // the open bag shows her from its own place
  show({}, 0.02); scene.recentre(); show({}, 0.02); near(away(), 5.2); assert.equal(scene.turned, false);
});
test('while she waits on the terrace no zoom takes the view through its wall', t => {
  t.after(() => scene.recentre());
  show({ rest: 'coffee' }); scene.zoom(0.1); show({ rest: 'coffee' }, 0.02); near(away(placeAt(line, S, INN)), 4.4);
  show({}, 0.02); near(away(), 4.4); // she leaves, and the view does not come nearer by itself
  scene.zoom(0.1); show({}, 0.02); assert.ok(away() < 2.7); // in flight it may
});
test('nor does it for who takes the motion: the view stops there at once, and she never sits down in front of a nearer one', async t => {
  const { matchMedia } = globalThis; Object.assign(globalThis, { matchMedia: () => ({ matches: false }) });
  const lively = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS).finally(() => Object.assign(globalThis, { matchMedia }));
  t.after(() => lively.dispose());
  const show = (rest?: 'coffee') => { lively.show({ s: S, t: T, weather: CALM, rest }, 'vision', 1 / 60); return away(rest && placeAt(line, S, INN)); };
  show('coffee'); lively.zoom(0.1);
  for (let i = 0; i < 60; i++) near(show('coffee'), 4.4);
  show(); lively.zoom(0.1); assert.ok(show() < 2.7);
  assert.ok(show('coffee') >= 4.4 - 1e-6, 'she lands under a near view');
});
test('at rest the view stops before the roofs below, even left low by the flight', t => {
  t.after(() => scene.recentre());
  const above = (rest?: 'coffee') => { const seat = rest ? placeAt(line, S, INN) : poseAt(line, S); show({ rest }, 0.02); return Math.asin((view.position.y - seat.z) / away(seat)); };
  above(); scene.turn(0, -9000); const flying = above(), seated = above('coffee');
  scene.turn(0, -9000); const pushed = above('coffee');
  assert.ok(Math.abs(flying + 0.25) < 0.05 && Math.abs(seated + 0.1) < 0.05 && Math.abs(pushed + 0.1) < 0.05, `${flying} ${seated} ${pushed}`); // the slope of the line leans it a little
});
test('with a site she rests at its inn, on the ground, seen from no lower than she is, and from 6 m at most', t => {
  t.after(() => scene.recentre());
  const site = (known as unknown as Sites).lyon, rest = { s: 0, rest: 'coffee' as const, station: { s: 0, name: 'Traboule-Miel', kind: 'clearing' as const, site } }, seat = placeAt(line, 0, innOf(site)), village = () => drawn.children.find(({ children }) => (children[0] as InstancedMesh)?.isInstancedMesh && (children[0] as InstancedMesh).count > 60 && children.length < 4 && children[0].parent !== things().inn && things().station !== children[0].parent)!;
  show(rest); stands(things().bee, seat); stands(things().inn, seat); assert.equal(village().visible, true);
  scene.turn(0, -9000); show(rest, 0.02); assert.ok(Math.abs(Math.asin((view.position.y - seat.z) / away(seat))) < 0.05, `${view.position.y - seat.z}`);
  scene.zoom(9); show(rest, 0.02); near(away(seat), 6);
  const stays = () => { const boxes = things().inn.children[0] as InstancedMesh, at = new Matrix4(); let none = 0; for (let i = 0; i < boxes.count; i++) { boxes.getMatrixAt(i, at); if (!at.elements[0] && !at.elements[5]) none++; } return none; };
  assert.equal(stays(), 2); // it stands: nothing holds it from above
  const { length } = things().inn.children.filter(({ visible }) => visible), feet = () => (things().rest as Object3D[])[1].position.y, floor = feet();
  show({ ...rest, station: { ...rest.station, modelled: true } }); assert.ok(stays() > 2); assert.equal(things().inn.children.filter(({ visible }) => visible).length, length - 1); near(floor - feet(), site.homes[0].air); // no chalet, and the neighbour on the ground
  show(rest); assert.equal(stays(), 2);
  show({ rest: 'coffee' }); assert.deepEqual([stays(), village().visible], [0, false]); stands(things().bee, placeAt(line, S, INN)); // without a site, as before
  show(rest, 0, 'tunnel'); assert.equal(village().visible, true);
});
test('the carrier is down while she rests, up when she leaves the platform, and under her feet all the way', () => {
  const [lyon] = SIXTEEN, { s, site } = lyon, station = { ...lyon }, { still, loose } = piecesOf(lyon), first = still.length + loose.length, at = new Matrix4(), cues = exitOf('short', site, 'clearing');
  /** Metres: the floor of the carrier, over the axis of the station. */
  const floor = (moment: Partial<Moment>) => { show({ s, rest: 'coffee', station, ...moment }); const [village] = things().rest as Object3D[]; (village.children[0] as InstancedMesh).getMatrixAt(first, at); return at.elements[13] - LOOKS.clearing.carrier[0][1]; };
  const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 0.1, `${a} m, not ${b}`); // the line climbs along the village
  close(floor({}), site.ride!.foot[1]); close(floor({ staged: stagedAt(cues, 0) }), site.ride!.top[1]);
  const rides = cues.findIndex(({ ride }) => ride), [from, to] = [cues[rides - 1].at, cues[rides].at], staged = stagedAt(cues, (from + to) / 2); close(floor({ staged }), staged.place[1] - STANDS); assert.ok(staged.lift > 0.4 && staged.lift < 0.6);
});
test('at rest the view stops where a tree would stand in it, even when the flight left it there', t => {
  t.after(() => scene.recentre());
  const site = { ...(known as unknown as Sites).lyon, turn: [-90, 60] as [number, number] }, station = { s: 0, name: 'Traboule-Miel', kind: 'clearing' as const, site }, seat = placeAt(line, 0, innOf(site));
  /** Degrees around her, to her right from right behind her. */
  const turned = () => { show({ s: 0, rest: 'coffee', station }); const angle = Math.atan2(view.position.x - (seat.x - origin.x), view.position.z - (origin.y - seat.y)) - yawOf(seat); return Math.round(Math.atan2(Math.sin(angle), Math.cos(angle)) * 180 / Math.PI - 0.5 * 180 / Math.PI); };
  show({}); scene.turn(400, 0); show({}); assert.ok(Math.abs(turned() - 60) <= 1, `${turned()}`); // 149 degrees in flight
  scene.turn(400, 0); assert.ok(Math.abs(turned() - 60) <= 1); scene.turn(-2000, 0); assert.ok(Math.abs(turned() + 90) <= 1, `${turned()}`);
});
test('at a halt with a village of ours, the view at rest is the one its site says; a drag leaves it, the way back gives it again, and her mirror has the usual one', t => {
  t.after(() => scene.recentre());
  const { entraigues: site } = known as unknown as Sites, station = { s: 0, name: 'Pollen-les-Melons', kind: 'clearing' as const, site }, seat = placeAt(line, 0, innOf(site)), at = { s: 0, rest: 'coffee' as const, station };
  const turned = (moment: Partial<Moment> = {}) => { show({ ...at, ...moment }); const angle = Math.atan2(view.position.x - (seat.x - origin.x), view.position.z - (origin.y - seat.y)) - yawOf(seat); return Math.round(Math.atan2(Math.sin(angle), Math.cos(angle)) * 180 / Math.PI - 0.5 * 180 / Math.PI); };
  assert.ok(Math.abs(turned() - site.faces![0]) <= 1 && !scene.turned, `${turned()}`);
  scene.turn(100, 0); assert.ok(Math.abs(turned() - site.faces![0] - 37) <= 1, `${turned()}`);
  scene.recentre(); assert.ok(Math.abs(turned() - site.faces![0]) <= 1); assert.ok(Math.abs(turned({ dressing: true })) <= 1, `${turned({ dressing: true })}`);
});
test('a village in the air keeps the low view and the stays of an inn that hangs alone, but not its far view', t => {
  t.after(() => scene.recentre());
  const site = (known as unknown as Sites).vienne, s = 25_000, rest = { s, rest: 'coffee' as const, station: { s, name: 'Gradins-Dorés', kind: 'air' as const, site } }, seat = placeAt(line, s, innOf(site));
  show(rest); stands(things().bee, placeAt(line, s, INN)); scene.turn(0, -9000); show(rest, 0.02); assert.ok(Math.abs(Math.asin((view.position.y - seat.z) / away(seat)) + 0.1) < 0.05);
  scene.zoom(9); show(rest, 0.02); near(away(seat), 6);
});
test('on a boat she, her inn, the village and its neighbour roll as one, only once she sits; neither the view nor the station does, nor anything with less motion', async t => {
  const { matchMedia } = globalThis; Object.assign(globalThis, { matchMedia: () => ({ matches: false }) });
  const lively = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS).finally(() => Object.assign(globalThis, { matchMedia }));
  const { LOOKS } = await import('./kinds/index.ts'), kept = LOOKS.clearing.roll;
  LOOKS.clearing.roll = { angle: 0.02, seconds: 5 };
  t.after(() => { LOOKS.clearing.roll = kept; lively.dispose(); });
  const site = (known as unknown as Sites).lyon, station = { s: 0, name: 'Traboule-Miel', kind: 'clearing' as const, site }, cues = exitOf('quick', site, 'clearing'), end = cues.at(-1)!.at, pivot = placeAt(line, 0, site.inn.at);
  const up = (o: Object3D) => new Vector3(0, 1, 0).applyQuaternion(o.quaternion), lean = (o: Object3D) => up(o).angleTo(new Vector3(0, 1, 0));
  const picture = (on: GameScene, moment: Partial<Moment>, dt = 1 / 30) => {
    on.show({ s: 0, t: T, weather: CALM, rest: 'coffee', station, ...moment }, 'vision', dt);
    const { bee, inn, station: gate, rest } = things(), [village, neighbour] = rest as Object3D[]; return { bee, inn, gate, village, neighbour, eye: view.position.clone() };
  };
  picture(lively, { staged: stagedAt(cues, end) }, 0);
  for (let i = 0; i < 60; i++) assert.equal(lean(picture(lively, { staged: stagedAt(cues, end) }).inn), 0); // not yet
  let most = 0, last = 0, eye: Vector3 | null = null;
  for (let i = 0; i < 300; i++) {
    const { bee, inn, gate, village, neighbour, eye: now } = picture(lively, {}), angle = lean(inn); if (!i) assert.ok(angle < 0.001, `it begins at once: ${angle}`);
    for (const other of [bee, village, neighbour]) assert.ok(Math.abs(lean(other) - angle) < 1e-6 && up(other).angleTo(up(inn)) < 1e-6);
    assert.ok(lean(gate) < 1e-6 && Math.abs(angle - last) < 0.0015, `${i}: from ${last} to ${angle}`);
    const spot = new Vector3(pivot.x - origin.x, pivot.z, origin.y - pivot.y); near(inn.position.distanceTo(spot), 1.25); // around the floor of the inn
    if (i > 200) { if (eye) assert.ok(now.distanceTo(eye) < 1e-6); eye = now; }
    most = Math.max(most, angle); last = angle;
  }
  assert.ok(most > 0.0195 && most < 0.0201, `${most}`);
  const leaves = joinOf('quick', site, 'clearing'); for (let i = 0; i < 15; i++) last = lean(picture(lively, { staged: stagedAt(leaves, i / 30) }).inn); assert.equal(last, 0); // flat before she leaves
  assert.equal(lean(picture(scene, {}, 0).inn), 0); for (let i = 0; i < 100; i++) assert.equal(lean(picture(scene, {}).inn), 0); // `scene` was opened with less motion
});
test('an inn of fortune does not hang where it would touch a roof', () => {
  const s = 120_060;
  show({ s, rest: 'coffee' }); assert.ok(clearAt(line, s) < s); stands(things().inn, placeAt(line, clearAt(line, s), INN)); stands(things().bee, placeAt(line, clearAt(line, s), INN));
});
test('the free flight has the zoom and not the turn, and both its ways in and out give the usual view back', () => {
  const pose = poseAt(line, line.length), free = () => scene.show({ t: T, weather: CALM, pose, hovers: false }, 'tunnel', 0.02);
  show({}); scene.zoom(1.5); scene.turn(200, 0); free(); near(away(pose), 5.2); assert.equal(scene.turned, false);
  scene.turn(200, 0); free(); assert.equal(scene.turned, false);
  scene.zoom(9); free(); near(away(pose), FARTHEST); assert.equal(scene.turned, true);
  show({}, 0.02); near(away(), 5.2); assert.equal(scene.turned, false);
});

/** What the scene holds, in the order it was given. */
const things = () => { const [, , bee, tube, inn, , , station, ...rest] = drawn.children; return { bee, tube, inn, station, rest }; };
const stands = ({ position }: Object3D, { x, y, z }: Pose) => [position.x - (x - origin.x), position.y - z, position.z - (origin.y - y)].forEach(gap => near(gap, 0));
test('she rests outside the tube, seen from the same place, and flies on the line', () => {
  show({ rest: 'coffee' }); stands(things().bee, placeAt(line, S, INN)); stands(things().inn, placeAt(line, S, INN)); near(away(placeAt(line, S, INN)), 5.2);
  show({ rest: 'coffee' }, 0, 'tunnel'); stands(things().tube, placeAt(line, S, AXIS));
  show({}); stands(things().bee, poseAt(line, S)); near(away(), 5.2);
});
test('at rest the card shows the landscape through the tube; in flight it shows the tube alone', async t => {
  published = true; t.after(() => { published = false; });
  const other = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS), moment = { s: line.length - 1100, t: T, weather: CALM };
  t.after(() => other.dispose());
  for (other.show(moment, 'vision', 0); other.pending; other.show(moment, 'vision', 0)) await new Promise(done => setTimeout(done, 5));
  const seen = (rest: 'sleep' | undefined, view: 'tunnel' | 'vision') => { other.show({ ...moment, rest }, view, 0); const { tube, rest: land } = things(); return [tube.visible, land.filter(o => o.visible).length > 5]; }; // tiles and relief
  assert.deepEqual([seen('sleep', 'tunnel'), seen(undefined, 'tunnel'), seen('sleep', 'vision')], [[true, true], [true, false], [false, true]]);
});
test('another bee flies another journey in the same scene: its own ground around her, and nothing left of the one before', async t => {
  published = true; t.after(() => { published = false; });
  const { load } = createJourneys(async path => (await fetch(new URL(`referentiel/${path}`, document.baseURI).href)).json()), { line: journey } = await load('saint-etienne');
  const other = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS);
  t.after(() => other.dispose());
  const count = async (s: number) => { for (other.show({ s, t: T, weather: CALM }, 'vision', 0); other.pending; other.show({ s, t: T, weather: CALM }, 'vision', 0)) await new Promise(done => setTimeout(done, 5)); return drawn.children.length; };
  const before = await count(1000);
  (await other.prepare(journey))(); assert.equal(other.line, journey);
  await count(1000); assert.ok(other.complete && other.absent === 0); stands(things().bee, poseAt(journey, 1000));
  (await other.prepare(line))(); assert.equal(await count(1000), before);
});
test('the inn stays behind her until she is 60 m away, and a cut takes it at once', () => {
  const inn = (metres: number, dt = 0.02) => { show({ s: S + metres }, dt); return things().inn.visible; };
  show({ rest: 'coffee' });
  assert.deepEqual([inn(20), inn(68), inn(70), inn(20)], [true, true, false, false]); // gone for good
  show({ rest: 'coffee' }, 0.02); stands(things().inn, placeAt(line, S, INN));
  assert.equal(inn(20, 0), false);
});
test('at Valensole nothing changes', () => {
  show({ s: line.length, rest: 'arrived' }, 0, 'tunnel');
  assert.equal(things().inn.visible, false); stands(things().bee, poseAt(line, line.length));
});

const STATION = { s: S, name: null }, play = (cues = EXIT.long, at = 0, dt = 0) => show({ rest: 'coffee', station: STATION, staged: stagedAt(cues, at) }, dt, 'tunnel');
test('an act places her, turns her, and frames her from the line', () => {
  const { place: spot, yaw, view: { back } } = stagedAt(EXIT.long, 4.8), place = placeAt(line, S, spot);
  play(EXIT.long, 4.8);
  stands(things().bee, place); near(things().bee.rotation.y, yawOf(place) + Math.PI + yaw); near(away(place), back);
  assert.equal(things().tube.visible, true); stands(things().tube, placeAt(line, S, AXIS));
  play(EXIT.long, 6.3, 0.02); near(things().bee.rotation.y, yawOf(place) + Math.PI + Math.PI / 2); // she turns by the cues alone
});
test('a turned view does not frame an act', t => {
  t.after(() => scene.recentre());
  play(EXIT.long, 4.8); const { x, y, z } = view.position.clone();
  show({}); scene.turn(200, 0); scene.zoom(1.5); show({}, 0.02);
  play(EXIT.long, 4.8, 0); near(view.position.distanceTo({ x, y, z }), 0);
  scene.turn(200, 0); scene.zoom(1.5); play(EXIT.long, 4.8, 0); near(view.position.distanceTo({ x, y, z }), 0); assert.equal(scene.turned, false); // nor does a finger during it
});
test('the end of the exit is the picture of the rest that follows', () => {
  const picture = () => { const { bee } = things(); return { bee: bee.position.clone(), turn: bee.quaternion.clone(), view: view.position.clone(), look: view.quaternion.clone() }; };
  play(EXIT.long, EXIT.long.at(-1)!.at); const end = picture();
  show({ rest: 'coffee' }); const rest = picture();
  assert.ok(end.bee.distanceTo(rest.bee) < 1e-3 && end.view.distanceTo(rest.view) < 1e-3 && end.turn.angleTo(rest.turn) < 1e-3 && end.look.angleTo(rest.look) < 1e-3);
});
test('her cup stays on the table until she sits', () => {
  const cups = () => { const seen: string[] = []; drawn.traverseVisible(o => { if (o.name === 'cup') seen.push(o.parent === things().inn ? 'table' : 'hand'); }); return seen; };
  play(EXIT.long, EXIT.long.at(-1)!.at - 0.5); assert.deepEqual(cups(), ['table']);
  show({ rest: 'coffee' }); assert.deepEqual(cups(), ['hand']);
});
test('from her chair to the act and from the act to her chair nothing jumps: neither the view, nor the place of the picture, nor her cup', async t => {
  const { matchMedia } = globalThis; Object.assign(globalThis, { matchMedia: () => ({ matches: false }) });
  const lively = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS).finally(() => Object.assign(globalThis, { matchMedia }));
  t.after(() => lively.dispose());
  type Picture = { view: Vector3; look: Vector3; lift: number; cup: Vector3 };
  let last: Picture | null = null;
  const most = { view: 0, look: 0, lift: 0, cup: 0 }, picture = (moment: Partial<Moment>, dt = 1 / 60) => {
    lively.show({ s: S, t: T, weather: CALM, rest: 'coffee', station: STATION, ...moment }, 'tunnel', dt);
    const cups: Object3D[] = []; drawn.traverseVisible(o => { if (o.name === 'cup') cups.push(o); }); assert.equal(cups.length, 1);
    const camera = view as PerspectiveCamera, now = { view: camera.position.clone(), look: camera.getWorldDirection(new Vector3()), lift: camera.view!.offsetY, cup: cups[0].getWorldPosition(new Vector3()) };
    if (last && dt) { for (const key of ['view', 'look', 'cup'] as const) most[key] = Math.max(most[key], now[key].distanceTo(last[key])); most.lift = Math.max(most.lift, Math.abs(now.lift - last.lift)); }
    last = now; return now;
  };
  const within = (what: string) => { assert.ok(most.view < 0.25 && most.look < 0.08 && most.lift < 0.012 * 844 && most.cup < 0.12, `${what}: ${JSON.stringify(most)}`); Object.assign(most, { view: 0, look: 0, lift: 0, cup: 0 }); };
  picture({}, 0); lively.turn(200, 0); const seated = picture({}, 0); // and the player had turned the view
  for (let i = 0; i < 90; i++) picture({});
  for (let i = 0; i < 90; i++) picture({ staged: stagedAt(withCup(JOIN.long), i / 60) });
  within('she leaves'); const { cup } = picture({ staged: stagedAt(withCup(JOIN.long), 1.5) });
  assert.ok(cup.distanceTo(seated.cup) > 0.5, 'it is on the table');
  picture({ staged: stagedAt(EXIT.long, 9.9) }, 0);
  for (let i = 0; i < 60; i++) picture({ staged: stagedAt(EXIT.long, 9.9 + i / 60) });
  for (let i = 0; i < 90; i++) picture({});
  within('she sits');
});
test('the tube stays on the ground until it takes her, then goes with her', () => {
  const staged = stagedAt(JOIN.quick, 60), taken = (ahead: number) => { show({ station: STATION, speed: 25, staged: { ...staged, place: [0, 0, ahead] } }, 0.02, 'tunnel'); return things().tube; };
  stands(taken(0), placeAt(line, S, AXIS)); stands(taken(12), placeAt(line, S, [0, 0, 12]));
});
test('wherever she halts, no ring crosses the opening of the door', () => {
  for (const s of [63_300, 63_303, 63_301.2]) {
    show({ s, station: { s, name: null }, rest: 'coffee', staged: stagedAt(EXIT.long, 6) });
    const { phase } = things().tube.userData, rings = Array.from({ length: 21 }, (_, i) => RINGS.behind - 5 * i + 20 + phase).map(z => -z); // metres ahead of the axis, 20 m further back than usual
    assert.ok(rings.every(ahead => Math.abs(ahead - DOOR.ahead) > DOOR.width / 2), `${s}: a ring at ${rings.find(ahead => Math.abs(ahead - DOOR.ahead) <= DOOR.width / 2)} m`);
  }
});
test('the station is there at rest and in an act, hidden in the closed tube, and gone in the free flight', () => {
  const seen = () => things().station.visible;
  show({ rest: 'coffee' }); assert.equal(seen(), true);
  show({ s: S + 20 }, 0.02); assert.equal(seen(), true); // behind her
  show({ s: S + 20 }, 0.02, 'tunnel'); assert.equal(seen(), false);
  show({ rest: 'sleep' }, 0, 'tunnel'); assert.equal(seen(), true); // the landscape shows through the tube
  play(EXIT.long, 4.8); assert.equal(seen(), true);
  scene.show({ t: T, weather: CALM, pose: poseAt(line, line.length), hovers: false }, 'vision', 0); assert.equal(seen(), false);
});
test('on a phone the plate is read above her head', () => {
  play(EXIT.long, 4.8); drawn.updateMatrixWorld(true);
  const { bee, tube } = things(), { up, width, height } = DOOR.plate, page = (at: Vector3) => { const { x, y } = at.project(view); return [(x + 1) / 2 * 390, (1 - y) / 2 * 844]; };
  const corners = [up - height / 2, up + height / 2].flatMap(y => [-width / 2, width / 2].map(along => page(tube.localToWorld(new Vector3(0.9 - Math.sqrt(4.2 ** 2 - (y - 0.45) ** 2), y, -DOOR.ahead - along)))));
  const [across, down] = [0, 1].map(axis => corners.map(corner => corner[axis]));
  let head = Infinity; // the top of her antennas
  bee.traverse(o => { if (o instanceof SkinnedMesh) for (let i = 0; i < o.geometry.attributes.position.count; i++) head = Math.min(head, page(o.localToWorld(o.getVertexPosition(i, new Vector3())))[1]); });
  assert.ok(Math.max(...across) - Math.min(...across) >= 90, `${across}`);
  assert.ok(Math.min(...across) >= 0 && Math.max(...across) <= 390 && Math.min(...down) >= 0, `${across} ${down}`);
  assert.ok(Math.max(...down) < head && head < 844, `the plate ends at ${Math.max(...down)} px, she begins at ${head}`);
});

test('an act and the rest that follows hold one whole tile, and the ones right under her on an upright screen, and in a town nothing far either; the flight takes all of it back', async t => {
  published = true; t.after(() => { published = false; });
  const other = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS);
  t.after(() => other.dispose());
  for (const [s, limits, name] of [[281_000, leanLimits(false, true), 'Passe-du-Dard'], [94_000, leanLimits(true, true), 'Pollen-les-Melons'], [242_000, leanLimits(false, true), 'Rive-Bourdonnante'], [281_000, leanLimits(true, true), null]] as const) { // km 94: the heaviest place of the line, where no village is; the last one, an inn of fortune
    const held = new Map<string, number>(), act = stagedAt(EXIT.long, 4.8), { x, y } = placeAt(line, s, AXIS);
    const picture = (staged?: Moment['staged'], rest: Moment['rest'] = staged && 'coffee') => { other.show({ s, t: T, weather: CALM, rest, station: { s, name }, staged }, 'vision', 0); for (const { key } of other.news.gone) held.delete(key); for (const { key, level } of other.news.tiles) held.set(key, level); };
    const settle = async (staged?: Moment['staged']) => { for (picture(staged); other.pending; picture(staged)) await new Promise(done => setTimeout(done, 5)); picture(staged); return [...held].sort(); };
    const all = await settle(); assert.equal(all.filter(([, level]) => !level).length, BUDGET.fullTiles);
    picture(act); if (name !== 'Rive-Bourdonnante') assert.ok(other.pending > 0, 'the act has to wait for it'); // there, all it needs is on show already
    const wants = wantedTiles(x, y, new Set(Object.keys(index.tiles)), limits).map(({ key, level }) => [key, level]).sort();
    assert.deepEqual(await settle(act), wants); picture(act); assert.deepEqual([...held].sort(), wants); // lighter now, and nothing comes back
    picture(undefined, 'coffee'); assert.equal(other.pending, 0); assert.deepEqual([...held].sort(), wants); // she sits, and nothing changes
    assert.deepEqual(await settle(), all);
  }
});
test('in a free flight around a station without a village of ours one tile is whole, as at its inn, and a town loses its farthest tiles; around a village of ours, three', async t => {
  published = true; t.after(() => { published = false; });
  const other = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS), { builtOf } = openViews('lyon-valensole'), held = new Map<string, number>();
  t.after(() => other.dispose());
  for (const [s, modelled, limits] of [[281_000, {}, leanLimits(false, true)], [281_000, { modelled: true }, undefined], [94_000, {}, leanLimits(false, true)]] as const) { // km 94: the heaviest place of the line
    const pose = poseAt(line, s + 300);
    const picture = () => { other.show({ t: T, weather: CALM, pose, hovers: false, station: { s, name: 'Passe-du-Dard', ...modelled } }, 'vision', 0); for (const { key } of other.news.gone) held.delete(key); for (const { key, level } of other.news.tiles) held.set(key, level); };
    for (picture(); other.pending; picture()) await new Promise(done => setTimeout(done, 5));
    const usual = wantedTiles(pose.x, pose.y, new Set(Object.keys(index.tiles)), limits), wants = limits ? lighten(usual, (key, level) => weightOf(builtOf(key, level))) : usual;
    assert.equal(wants.length < usual.length, s === 94_000);
    assert.deepEqual([...held].sort(), wants.map(({ key, level }) => [key, level]).sort()); picture(); assert.equal(other.pending, 0); // and they stay away
  }
});
test('the picture has gone up before the sheet of the inn comes back over its lower half', () => {
  const lift = () => (view as PerspectiveCamera).view!.offsetY / 844, end = EXIT.long.at(-1)!.at;
  play(EXIT.long, 8.6); near(lift(), 0);
  for (let at = 8.6; at < end; at += 0.02) play(EXIT.long, at, 0.02);
  assert.ok(lift() > 0.24, `${lift()}`); // 0.28 in the end, 0.2 without the sheet
  show({ rest: 'coffee' }, 0); near(lift(), 0.2);
});
test('on an upright phone her face and her cup stand between the band and the longest bulletin, at an inn that hangs alone and in each of the sixteen villages', t => {
  t.after(() => { Object.assign(globalThis, { innerWidth: 390, innerHeight: 844 }); show({}); });
  for (const [innerWidth, innerHeight, bulletin] of [[360, 640, 414], [390, 664, 426], [390, 844, 426], [430, 739, 444], [430, 932, 444]]) for (const station of [undefined, ...SIXTEEN]) {
    Object.assign(globalThis, { innerWidth, innerHeight });
    show({ rest: 'coffee', ...(station && { s: station.s, station: { ...station, kind: 'air' } }) }, 0, 'tunnel'); view.updateMatrixWorld(); // the place is that of the site; the kind only draws
    const down = (name: string) => { let at = NaN; drawn.traverseVisible(o => { if (o.name === name) at = (1 - o.getWorldPosition(new Vector3()).project(view).y) / 2 * innerHeight; }); return at; };
    const [forehead, cup] = ['antennaL', 'cup'].map(down); // the root of an antenna, and the foot of the cup
    assert.ok(forehead > 158 - 10 && cup < innerHeight - bulletin + 3, `${station?.id}, ${innerWidth} × ${innerHeight}: ${forehead} px, ${cup} px`); // the smallest screen has no pixel to spare
  }
});
test('a tile of one mesh that is behind the view is not drawn', async t => {
  published = true; t.after(() => { published = false; });
  const other = await (await import('./scene.ts')).createScene(renderer, line, false, SIGNS), moment = { s: line.length - 3100, t: T, weather: CALM };
  t.after(() => other.dispose());
  for (other.show(moment, 'vision', 0); other.pending; other.show(moment, 'vision', 0)) await new Promise(done => setTimeout(done, 5));
  drawn.updateMatrixWorld(true);
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices((view as PerspectiveCamera).projectionMatrix, view.matrixWorldInverse));
  const single = things().rest.filter(({ children }) => children.length === 1 && (children[0] as Mesh).geometry.attributes.position.count > 1000).map(({ children: [mesh] }) => ({ shown: mesh.visible, inside: frustum.intersectsBox(new Box3().setFromBufferAttribute((mesh as Mesh).geometry.attributes.position as BufferAttribute).applyMatrix4(mesh.matrixWorld)) }));
  assert.ok(single.length > 5 && single.some(({ shown }) => shown) && single.some(({ shown }) => !shown), `${single.length}`);
  for (const { shown, inside } of single) assert.equal(shown, inside);
});

test('Texture draws the same meshes as Poly, triangle for triangle, with no more materials, but for its tufts, that keep to TUFTS', async t => {
  published = true; t.after(() => { published = false; });
  const { createScene } = await import('./scene.ts');
  /** All that the picture and its shadow map may draw, over the lavender of the plateau, beside its village and with its real tiles. */
  const look = async (textured: boolean) => {
    const other = await createScene(renderer, line, textured, SIGNS), moment = { s: line.length, t: T, weather: CALM }, materials = new Set<string>(), meshes: string[] = [], village: string[] = [];
    let triangles = 0;
    const tufts = { triangles: 0, drawCalls: 0 };
    for (other.show(moment, 'vision', 0); other.pending; other.show(moment, 'vision', 0)) await new Promise(done => setTimeout(done, 5));
    drawn.traverseVisible(object => {
      const { geometry, material, count = 1, castShadow } = object as InstancedMesh;
      if (!geometry) return;
      if (['earth', 'solid'].includes(object.name)) village.push(object.name);
      const each = (geometry.index ?? geometry.attributes.position).count / 3 * count;
      if (object.parent!.name === 'tufts') { tufts.triangles += each; tufts.drawCalls++; return; }
      triangles += each; materials.add([material].flat()[0].uuid);
      meshes.push(`${[material].flat()[0].type} ${object.parent!.children.indexOf(object)} ${each} ${castShadow}`);
    });
    other.dispose();
    return { triangles, materials: materials.size, meshes: meshes.sort(), village: village.sort(), tufts };
  };
  const { tufts: none, ...poly } = await look(false);
  assert.ok(poly.triangles > 200_000 && poly.meshes.length > 40, `${poly.triangles} triangles, ${poly.meshes.length} meshes`);
  assert.deepEqual(poly.village, ['earth', 'solid']); // the village of the plateau is there, its ground too
  const { tufts, ...rest } = await look(true);
  assert.deepEqual(rest, poly);
  assert.deepEqual(none, { triangles: 0, drawCalls: 0 });
  assert.ok(tufts.triangles > 0 && tufts.triangles <= TUFTS.triangles && tufts.drawCalls <= TUFTS.drawCalls, JSON.stringify(tufts));
});
test('the picture of the warm-up casts with every material that a tile casts with: no shader is left to compile in flight', async t => {
  published = true; t.after(() => { published = false; });
  const pictures: Set<string>[] = [], casting = (root: Object3D) => { const found = new Set<string>(); root.traverseVisible(object => { const { material, castShadow } = object as InstancedMesh; if (material && castShadow) found.add([material].flat()[0].uuid); }); return found; };
  const other = await (await import('./scene.ts')).createScene({ ...renderer, render(root: Object3D) { pictures.push(casting(root)); drawn = root as Scene; } } as unknown as WebGPURenderer, line, false, SIGNS), moment = { s: 185_300, t: T, weather: CALM };
  const [warm] = pictures;
  for (other.show(moment, 'vision', 0); other.pending; other.show(moment, 'vision', 0)) await new Promise(done => setTimeout(done, 5));
  const cold = [...casting(drawn)].filter(material => !warm.has(material));
  other.dispose();
  assert.ok(warm.size > 2);
  assert.deepEqual(cold, []);
});
test('a file that does not come is the network’s fault only when the fetch itself fails', async t => {
  const { Offline, readData } = await import('./scene.ts'), answers: Record<string, () => Response | Promise<Response>> = {
    cut: () => Promise.reject(new TypeError('Failed to fetch')), half: () => new Response(new ReadableStream({ start(body) { body.error(new TypeError('network error')); } })), missing: () => new Response('', { status: 404 }), broken: () => new Response('{"id":'),
  };
  t.mock.method(globalThis, 'fetch', async (url: string) => answers[url.split('/').at(-1)!]());
  for (const [file, offline] of [['cut', true], ['half', true], ['missing', false], ['broken', false]] as const) await assert.rejects(readData(file), (error: Error) => error instanceof Offline === offline, file);
});
