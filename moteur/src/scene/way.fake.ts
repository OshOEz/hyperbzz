// Her way between the platform of a station and the ledge of the tower of a village of ours, against all that stands there: for the tests, and for outils/places.mjs, which sets the villages down.
import { readFileSync } from 'node:fs';
import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { spotAt, tileOf as tileUnder, type Decor } from '../../../commun/decor.ts';
import type { Line } from '../../../commun/line.ts';
import type { Grid } from '../../../commun/tile.ts';
import { STANDS, stagedAt } from '../acts/act.ts';
import { exitOf } from '../acts/exit.ts';
import { joinOf } from '../acts/join.ts';
import { raiseTops, yawAt } from '../build/decor.ts';
import { STYLES } from '../build/styles.ts';
import { joinTops } from '../build/top.ts';
import type { hamletOf } from '../build/views.ts';
import { ALONG, follow, origin, rebase, yawOf } from '../camera.ts';
import type { Perch } from './perch.ts';
import { perchOn, placeAt, type Halt } from './station.ts';
import { MIDDLE, RADIUS } from './tunnel.ts';
import { HER, PLATFORM, away, between, spread } from './village.fake.ts';
import { piecesOf } from './village.ts';

/** The triangles of a model, as its file has them. */
function shapeOf(file: string): BufferGeometry {
  const bytes = readFileSync(new URL(`../../public/modeles/${file}`, import.meta.url)), length = bytes.readUInt32LE(12), { meshes: [{ primitives: [{ attributes, indices }] }], accessors, bufferViews } = JSON.parse(bytes.toString('utf8', 20, 20 + length));
  const cut = (index: number, width: number) => { const { bufferView, byteOffset = 0, count } = accessors[index], from = bytes.byteOffset + 28 + length + (bufferViews[bufferView].byteOffset ?? 0) + byteOffset; return bytes.buffer.slice(from, from + count * width) as ArrayBuffer; };
  const { bufferView, count } = accessors[attributes.POSITION], { byteStride: stride = 12 } = bufferViews[bufferView], read = new DataView(cut(attributes.POSITION, stride)); // a file may weave its normals between its positions
  return new BufferGeometry().setAttribute('position', new BufferAttribute(Float32Array.from({ length: count * 3 }, (_, i) => read.getFloat32(Math.floor(i / 3) * stride + i % 3 * 4, true)), 3)).setIndex(new BufferAttribute(accessors[indices].componentType === 5125 ? new Uint32Array(cut(indices, 4)) : new Uint16Array(cut(indices, 2)), 1));
}
/** The buildings of a village where the game stands them, around the floating origin. */
export function builtOf(decor: Decor): Mesh[] {
  rebase(decor.x, decor.y);
  return decor.pieces.map(({ name, at, turn, scale = 1, up = 0 }) => {
    const mesh = new Mesh(shapeOf(STYLES[decor.style].pieces[name].file), new MeshBasicMaterial({ side: DoubleSide })), [x, y] = spotAt(decor, at);
    mesh.position.set(x - origin.x, decor.land!.z + up, origin.y - y); mesh.rotation.y = yawAt(decor, turn); mesh.scale.set(...(typeof scale === 'number' ? [scale, scale, scale] as const : scale));
    mesh.updateMatrixWorld(true);
    return mesh;
  });
}
const DOWN = new Vector3(0, -1, 0);
export const ray = new Raycaster();
/** Altitudes of what a vertical line meets, from `high` metres above a point down to `low` under it, counted from that point. */
export const under = (built: Mesh[], { x, y, z }: Vector3, high: number, low: number): number[] => { ray.set(new Vector3(x, y + high, z), DOWN); ray.far = high + low; return ray.intersectObjects(built, false).map(({ point }) => point.y - y); };

/** The heights around a village: the land, its roofs and its crowns, with the crowns that dress it; its own buildings are read from their models. */
export function topAround({ decor, ground, all }: ReturnType<typeof hamletOf>, topOf: (key: string) => Grid, available: ReadonlySet<string>): Grid {
  const [kx, ky] = tileUnder(decor).split('_').map(Number), keys = [-1, 0, 1].flatMap(i => [-1, 0, 1].map(j => `${kx + i}_${ky + j}`)).filter(key => available.has(key)), top = joinTops((kx - 1) * 1000, (ky - 1) * 1000, 3000, 3000, keys.map(topOf));
  raiseTops(top, ground, all.filter(one => !('name' in one))); return top;
}
/** What she, or the view, meets on her way out and back, in every act: nothing, or the village cannot stand there. */
export function* wrongOnWay(halt: Halt & { line: Line; perch: Perch }, decor: Decor, top: Grid): Generator<string> {
  const { s, site, kind, perch, line } = halt, built = builtOf(decor), ledge = perchOn(line, s, perch);
  const clear = ({ x, y, z }: Vector3) => y - top.height(x + origin.x, origin.y - z);
  /** What stands at the station, in its axes. */
  const pieces = piecesOf(halt), planks = [...PLATFORM, ...pieces.still, ...pieces.loose], axis = placeAt(line, s, [0, 0, 0]), yaw = yawOf(axis);
  const inAxes = ({ x, y, z }: Vector3) => { const dx = x + origin.x - axis.x, dy = origin.y - z - axis.y; return [dx * Math.cos(yaw) + dy * Math.sin(yaw), y - axis.z, dx * Math.sin(yaw) - dy * Math.cos(yaw)]; };
  const crosses = (from: Vector3, to: Vector3) => { const way = to.clone().sub(from), far = way.length(); if (far < 1e-6) return false; ray.set(from, way.divideScalar(far)); ray.far = far; return ray.intersectObjects(built, false).length > 0; };
  for (const [what, cues] of [...(['long', 'wink', 'short', 'quick', 'first'] as const).map(version => [`out, ${version}`, exitOf(version, site, kind, ledge)] as const), ...(['long', 'wink', 'short', 'quick'] as const).map(version => [`back, ${version}`, joinOf(version, site, kind, ledge)] as const)]) {
    const camera = new PerspectiveCamera(60, 1, 0.1, 90_000), eye = new Vector3(), me = new Vector3();
    for (let i = 0; i / 60 <= cues.at(-1)!.at; i++) {
      const { place, view, lift } = stagedAt(cues, i / 60), pose = placeAt(line, s, place), was = me.clone(), before = eye.clone();
      follow(camera, pose, i && 1 / 60, ALONG, undefined, view, view.back); eye.copy(camera.position); me.set(pose.x - origin.x, pose.z, origin.y - pose.y);
      if (!lift && place[0] > -5.01) continue; // still in the tube, at its door or on the platform: the act of everywhere
      const tell = (why: string) => `${what}, ${(i / 60).toFixed(2)} s: ${why}, ${place.map(v => v.toFixed(1))}`;
      const [right, up, behind] = inAxes(me), plank = planks.find(box => { const [low, high] = between(box, right - HER / 2, right + HER / 2); return Math.abs(box[0] - right) < spread(box)[0] + HER / 2 && Math.abs(box[2] - behind) < (box[5] + HER) / 2 && high > up - STANDS + 0.02 && low < up + 0.7; });
      if (plank) yield tell(`she meets the station, ${plank}`);
      if (Math.hypot(right - MIDDLE[0], up - MIDDLE[1]) < RADIUS + HER / 2) yield tell('she meets the tube');
      const seen = inAxes(eye), post = planks.find(box => away(seen, box) < 0.4);
      if (post) yield tell(`the view meets the station, ${post}`);
      const flat = me.clone().sub(was).setY(0).normalize();
      for (const side of [-0.4, 0, 0.4]) if (i && under(built, me.clone().add(new Vector3(-flat.z * side, 0, flat.x * side)), 0.9, 0.7).length) { yield tell('she meets a roof'); break; }
      for (const up of [0.8, 0, -0.6]) if (i && crosses(was.clone().setY(was.y + up), me.clone().setY(me.y + up))) yield tell('she meets a wall');
      if (i && crosses(before, eye)) yield tell('the view meets a wall');
      if (!(clear(me) > STANDS)) yield tell(`she meets a tree or the land, ${clear(me).toFixed(1)} m`);
      if (!(clear(eye) > 0.3)) yield tell(`the view meets a tree or the land, ${clear(eye).toFixed(1)} m`);
      for (const up of [0.6, 0, -0.5]) if (crosses(eye, me.clone().setY(me.y + up).lerp(eye, 0.25 / eye.distanceTo(me)))) { yield tell('she is hidden'); break; }
    }
  }
}
