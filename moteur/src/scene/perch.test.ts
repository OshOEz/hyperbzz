import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { PerspectiveCamera, Quaternion, Vector3 } from 'three';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import { STANDS, before, stagedAt, type Place } from '../acts/act.ts';
import { exitOf } from '../acts/exit.ts';
import { joinOf } from '../acts/join.ts';
import { DECORS } from '../build/decor.ts';
import { buildTop } from '../build/index.ts';
import { STYLES } from '../build/styles.ts';
import { TRIED } from '../build/tried.fake.ts';
import { VIEWS, openViews } from '../build/views.ts';
import { ALONG, carry, follow, frame, LIFT, origin, rebase, yawOf } from '../camera.ts';
import { overPerch } from '../free/around.ts';
import { landing, rising } from '../free/glide.ts';
import { perchOf, standsOn } from './perch.ts';
import { haltOf, perchOn, placeAt } from './station.ts';
import { builtOf, ray, topAround, under, wrongOnWay } from './way.fake.ts';

const LINES = new URL('../../../referentiel/lignes/', import.meta.url), read = <T>(id: string, file: string): T => JSON.parse(readFileSync(new URL(`${id}/${file}`, LINES), 'utf8'));
/** The halts of each line that has a village of ours at one. */
const halts = readdirSync(LINES).filter(id => existsSync(new URL(`${id}/sites.json`, LINES)) && DECORS.some(({ halt }) => halt && halt in read<Sites>(id, 'sites.json'))).flatMap(id => {
  const sites = read<Sites>(id, 'sites.json'), line = read<Line>(id, 'ligne.json');
  return read<Village[]>(id, 'villages.json').map(village => ({ id: village.id, on: id, line, ...haltOf(village, sites) }));
});
const perches = TRIED.map(decor => ({ decor, name: decor.style, perch: perchOf(decor)! }));

test('every village of ours has a ledge on its tower: note it in styles.ts, see the skill creer-village', () => {
  assert.deepEqual(perches.filter(({ perch }) => !perch).map(({ name }) => name), []);
});

for (const { decor, name, perch } of perches) if (perch) test(`${name}: she stands on her ledge, takes off and comes back through nothing, and is seen with the village`, () => {
  const built = builtOf(decor), { pose, view } = perch, me = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y), feet = me.clone().setY(pose.z - STANDS);
  // Nothing in her body, 80 cm wide, on both ways.
  const around = overPerch(perch), home = { x: me.x, y: me.y, z: me.z }, off = { x: around.off!.x - origin.x, y: around.off!.z, z: origin.y - around.off!.y };
  const flat = new Vector3(off.x - home.x, 0, off.z - home.z).normalize(), aside = new Vector3(-flat.z, 0, flat.x);
  // Flat within 10 cm, 1 m along the void and 80 cm deep, and 1.9 m free above it: a slab that juts out has that, and so has a gallery all around a belfry.
  for (const along of [-0.5, -0.25, 0, 0.25, 0.5]) for (const deep of [-0.4, -0.2, 0, 0.2, 0.4]) {
    const hits = under(built, feet.clone().addScaledVector(aside, along).addScaledVector(flat, deep), 1.9, 0.5);
    assert.ok(hits.length && Math.abs(Math.max(...hits)) < 0.1, `${along} m along, ${deep} m out: ${hits}`);
  }
  for (let i = 0; i <= 50; i++) for (const [way, { x, y, z }] of [['up', rising(home, off, 1.4 * i / 50)], ['back', landing(off, home, off, 1.2 * i / 50)]] as const) for (const side of [-0.4, 0, 0.4]) {
    assert.deepEqual(under(built, new Vector3(x, y, z).addScaledVector(aside, side), 0.9, 0.7), [], `${way}, ${i} of 50, ${side} m aside`);
  }
  // From the view of her arrival nothing hides her, and the middle of the village is in the picture.
  for (const [width, height] of [...VIEWS.phone, ...VIEWS.desktop]) {
    const camera = new PerspectiveCamera(60, 1, 0.1, 90_000);
    frame(camera, width, height); if (height > width) camera.setViewOffset(width, height, 0, LIFT * height, width, height); follow(camera, pose, 0, ALONG, undefined, { turn: view.turn, tilt: view.tilt }, view.back); camera.updateMatrixWorld();
    for (const up of [0.6, 0, -0.5]) { const way = me.clone().setY(me.y + up).sub(camera.position), far = way.length(); ray.set(camera.position, way.normalize()); ray.far = far - 0.25; assert.equal(ray.intersectObjects(built, false).length, 0, `hidden at ${up} m, ${width} × ${height}`); }
    const { x, y, z } = new Vector3(decor.x - origin.x, decor.land!.z + 2, origin.y - decor.y).project(camera);
    assert.ok(z < 1 && Math.abs(x) < 0.9 && Math.abs(y) < 0.95, `the village is at ${x.toFixed(2)}, ${y.toFixed(2)}, ${width} × ${height}`);
    // Nor does the view look down at the courtyard alone: on a computer the land runs up to the sky, unless the village lies so deep under her that it would leave the picture.
    const depth = Math.atan2(me.y - decor.land!.z - 2, Math.hypot(pose.x - decor.x, pose.y - decor.y)), sky = camera.position.clone().add(camera.getWorldDirection(new Vector3()).setY(0).setLength(1e5)).project(camera).y;
    if (width === VIEWS.desktop[0][0] && depth < 0.54) assert.ok(sky < 0.95, `no sky, ${width} × ${height}: the horizon is at ${sky.toFixed(2)}`);
  }
});

for (const { decor, name, perch: { pose, view } } of perches) test(`${name}: on her ledge she tries things on facing the view, from near, and turns back once the trunk is closed`, () => {
  const built = builtOf(decor), me = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y), camera = new PerspectiveCamera(60, 390 / 844, 0.1, 90_000), was = new Vector3(), wrong: string[] = [];
  /** Radians between her front, turned by `facing` as in scene.ts, and the view. */
  const aside = (facing: number) => { const angle = yawOf(pose) + facing - Math.atan2(camera.position.x - me.x, camera.position.z - me.z); return Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle))); };
  const settles = (dressing: boolean) => { const to = standsOn(view, dressing); for (let i = 0; i < 240; i++) {
    was.copy(camera.position); follow(camera, pose, 1 / 60, ALONG, undefined, to.view, to.view.back);
    const eye = camera.position; if (was.distanceTo(eye) > 0.2) wrong.push(`it jumps by ${was.distanceTo(eye).toFixed(1)} m`);
    for (const [x, y, z] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) { ray.set(eye, new Vector3(x, y, z)); ray.far = 0.4; if (ray.intersectObjects(built, false).length) wrong.push('it is in a wall'); }
    for (const up of [0.6, 0, -0.5]) { const way = me.clone().setY(me.y + up).sub(eye), far = way.length(); ray.set(eye, way.normalize()); ray.far = far - 0.25; if (ray.intersectObjects(built, false).length) wrong.push('she is hidden'); }
  } return to; };
  follow(camera, pose, 0, ALONG, undefined, view, view.back); const usual = camera.position.clone();
  const { facing } = settles(true); assert.ok(aside(facing) < 0.4, `her front is ${aside(facing).toFixed(2)} rad from the view`); assert.ok(camera.position.distanceTo(me) < 5.5);
  assert.equal(settles(false).facing, Math.PI); assert.ok(camera.position.distanceTo(usual) < 0.01);
  assert.deepEqual([...new Set(wrong)], []);
});

test('in the axes of a station a perch is the same place, the same nose and the same view', () => {
  for (const { id, s, line, perch } of halts) if (perch) {
    const { place, yaw, view } = perchOn(line, s, perch), there = placeAt(line, s, place), same = (a: number, b: number) => assert.ok(Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < 1e-6, `${id}: ${a}, ${b}`);
    assert.ok(Math.hypot(there.x - perch.pose.x, there.y - perch.pose.y, there.z - perch.pose.z) < 0.001, id);
    same(yawOf(there) + yaw, yawOf(perch.pose)); same(yawOf(there) + view.turn, yawOf(perch.pose) + perch.view.turn);
  }
});

test('from an act to the ledge and from the ledge to an act the view goes on: it does not jump', () => {
  for (const { id, line, s, site, kind, perch } of halts) {
    if (!perch) continue;
    const ledge = perchOn(line, s, perch), camera = new PerspectiveCamera(60, 390 / 844, 0.1, 9000), was = new Vector3(), turn = new Quaternion(), out = exitOf('quick', site, kind, ledge), back = joinOf('quick', site, kind, ledge);
    rebase(perch.pose.x, perch.pose.y);
    let nose = 0;
    const act = (cues: typeof out, at: number, dt: number) => { const { place, view } = stagedAt(cues, at), pose = placeAt(line, s, place); if (at === 0 && dt) carry(camera, yawOf(pose) - nose, view.turn); nose = yawOf(pose); follow(camera, pose, dt, ALONG, undefined, view, view.back); };
    /** Metres and radians since the last time. */
    const step = () => { const by = [was.distanceTo(camera.position), turn.angleTo(camera.quaternion)]; was.copy(camera.position); turn.copy(camera.quaternion); return by; };
    const goes = (what: string, now: number[], before: number[]) => assert.ok(now[0] < before[0] + 0.01 && now[1] < before[1] + 0.002, `${id}, ${what}: ${now.map(by => by.toFixed(3))} after ${before.map(by => by.toFixed(3))}`);
    let before: number[] = [];
    for (let i = 0; i / 60 < out.at(-1)!.at; i++) { act(out, i / 60, i && 1 / 60); before = step(); }
    carry(camera, yawOf(perch.pose) - nose, perch.view.turn); nose = yawOf(perch.pose);
    follow(camera, perch.pose, 1 / 60, ALONG, undefined, perch.view, perch.view.back); const landed = step(); goes('she lands', landed, before);
    act(back, 0, 1 / 60); goes('she leaves', step(), landed);
  }
});

test('a tower under low eaves says how high she passes over its railing, 1.4 m when it says nothing', () => {
  const decor = DECORS.find(({ halt }) => halt)!, own = Object.values(STYLES[decor.style].pieces).find(({ ledge }) => ledge)!, was = own.ledge!, { line, s } = halts.find(({ id }) => id === decor.halt)!;
  const passes = () => { const ledge = perchOn(line, s, perchOf(decor)!), up = (cues: typeof back) => Math.max(...cues.filter(({ place: [right, , ahead] }) => right === ledge.place[0] && ahead === ledge.place[2]).map(({ place }) => place[1])) - ledge.place[1], back = joinOf('quick', undefined, undefined, ledge); return [up(exitOf('quick', undefined, undefined, ledge)), up(back)].map(up => up.toFixed(3)); };
  assert.deepEqual(passes(), ['1.400', '1.400']);
  try { own.ledge = { ...was, rise: 0.6 }; assert.deepEqual(passes(), ['0.600', '0.600']); } finally { own.ledge = was; }
});

// The end of the ways is the same at every station, so the towers without a halt are read too: that of Tuffeau has a railing, 1 m high and 1.4 m before her.
for (const { decor, name, perch: { pose, view, rise } } of perches) test(`${name}: an act comes in to the ledge over its railing, and leaves over it`, () => {
  const built = builtOf(decor), nose = yawOf(pose), seat: Place = [-30, 5, 10], ledge = { place: seat, yaw: nose, view, rise }, wrong: string[] = []; // a station that looks north, wherever the village is
  for (const [what, cues] of [['out', exitOf('quick', undefined, undefined, ledge)], ['back', joinOf('long', undefined, undefined, ledge)]] as const) {
    const off = cues.find(({ place }) => String(place) === String(before(ledge)))!.at, [from, to] = what === 'out' ? [off, cues.at(-1)!.at] : [0, off]; // up to there the way hangs on the station: read for each halt below
    for (let at = from; at <= to; at += 1 / 60) {
      const [x, up, north] = stagedAt(cues, at).place.map((v, axis) => v - seat[axis]);
      for (const right of [-0.4, 0, 0.4]) for (const ahead of [-0.4, 0, 0.4]) if (under(built, new Vector3(pose.x - origin.x + x + right * Math.cos(nose) - ahead * Math.sin(nose), pose.z + up, origin.y - pose.y - north - right * Math.sin(nose) - ahead * Math.cos(nose)), 0.9, 0.7).length) wrong.push(`${what}, ${at.toFixed(2)} s: ${right} m to her right, ${ahead} m ahead`);
    }
  }
  assert.deepEqual(wrong, []);
});

const walked = halts.filter(({ id, perch }) => perch && TRIED.some(({ halt }) => halt === id)), views = new Map(walked.map(({ on }) => [on, openViews(on)]));
test('every village of ours with a halt is at one of a line, and has its ledge', () => {
  assert.deepEqual(DECORS.flatMap(({ halt }) => halt ?? []).sort(), halts.flatMap(({ id, perch }) => (perch ? id : [])).sort());
});
for (const { id, ...halt } of walked) test(`${id}: from the platform to the ledge and back, neither she nor the view meets a roof, a wall or a tree, and nothing hides her`, () => {
  const { tileOf, available, hamlets } = views.get(halt.on)!, decor = DECORS.find(({ halt }) => halt === id)!;
  assert.deepEqual([...wrongOnWay({ ...halt, perch: halt.perch! }, decor, topAround(hamlets.find(hamlet => hamlet.decor === decor)!, key => buildTop(tileOf(key)), available))], []);
});
