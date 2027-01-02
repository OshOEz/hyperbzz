// What every kind of village must hold to, on every village of that kind: for the test of each file of scene/kinds/. `holdsTo('stilts')` is all that a new kind needs to call.
import assert from 'node:assert/strict';
import test from 'node:test';
import { MeshBasicNodeMaterial, PerspectiveCamera } from 'three/webgpu';
import type { Floor, Kind, Site, Sites } from '../../../commun/kinds.ts';
import type { Village } from '../../../commun/line.ts';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import haltes from '../../../referentiel/haltes.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
// @ts-expect-error a script, without types
import { openLine, siteAt } from '../../../outils/villages.mjs';
import { aboard, byInn, innOf, stagedAt, type Cue, type Place } from '../acts/act.ts';
import { exitOf } from '../acts/exit.ts';
import { PULL, joinOf } from '../acts/join.ts';
import { DECORS } from '../build/decor.ts';
import { ALONG, follow, origin } from '../camera.ts';
import { LOOKS } from './kinds/index.ts';
import { placeAt, villageAt, type Halt } from './station.ts';
import type { Box } from './terrace.ts';
import { CAP, CORNERS, createVillage, piecesOf } from './village.ts';

/** Runs as if outils/places.mjs had set nothing down in the towns: their halts have an inn again, on the real land. */
export function bare<T>(run: () => T): T {
  const all = [...DECORS];
  DECORS.splice(0, all.length, ...all.filter(({ set }) => !set));
  try { return run(); } finally { DECORS.splice(0, DECORS.length, ...all); }
}
/** The sixteen villages of the line with what stands under them, drawn in the game or not yet; each as an ordinary halt, whatever decor.json or haltes.json has there. */
export const SIXTEEN = bare(() => { const open = openLine('lyon-valensole'); return (villages as Village[]).filter(({ end }) => !end).map(village => ({ id: village.id, ...villageAt(village, { ...(known as unknown as Sites), ...(haltes.some(({ halt }) => halt === village.id) && { [village.id]: siteAt(open, village.s, village.kind) as Site }) }) })); }).map(({ modelled, perch, ...halt }) => halt as Halt & { id: string; name: string; kind: Kind; site: Site });
export type Drawn = (typeof SIXTEEN)[number];
/** The same halt with a village of its own in 3D, whether decor.json has one there or not. */
export const modelledOf = (village: Drawn): Drawn => ({ ...village, id: `${village.id}, modelled`, modelled: true });
/** Runs with nothing of ours at a halt, whatever decor.json has there: she then sits at its inn. */
export function towerless(id: string, run: () => void): void {
  const at = DECORS.findIndex(({ halt }) => halt === id), taken = at < 0 ? [] : DECORS.splice(at, 1);
  try { run(); } finally { DECORS.splice(at, 0, ...taken); }
}
/** Every act of a village, but the still ones. */
export const actsOf = ({ site, kind }: Pick<Drawn, 'site' | 'kind'>): [string, Cue[]][] => [...(['long', 'wink', 'short', 'quick', 'first'] as const).map((v): [string, Cue[]] => [`exit ${v}`, exitOf(v, site, kind)]), ...(['long', 'wink', 'short', 'quick'] as const).map((v): [string, Cue[]] => [`join ${v}`, joinOf(v, site, kind)])];

/** Metres from a point to a box, which turns only around z. */
export function away([x, y, z]: number[], [bx, by, bz, w, h, d, , tilt = 0]: Box): number {
  const dx = x - bx, dy = y - by, c = Math.cos(tilt), s = Math.sin(tilt), out = (v: number, size: number) => Math.max(0, Math.abs(v) - size / 2);
  return Math.hypot(out(dx * c + dy * s, w), out(dy * c - dx * s, h), out(z - bz, d));
}
/** The lowest point of a box. */
export const lowest = ([, y, , w, h, , , tilt = 0]: Box) => y - (Math.abs(w * Math.sin(tilt)) + Math.abs(h * Math.cos(tilt))) / 2;
/** Half of what a box takes across and up, however it leans. */
export const spread = ([, , , w, h, , , tilt = 0]: Box) => [(Math.abs(w * Math.cos(tilt)) + Math.abs(h * Math.sin(tilt))) / 2, (Math.abs(w * Math.sin(tilt)) + Math.abs(h * Math.cos(tilt))) / 2];
/** The lowest and the highest of a box between two x: a long stay that leans is not all of the room around it. */
export const between = (box: Box, from: number, to: number): [low: number, high: number] => {
  const [x, y, , w, h, , , tilt = 0] = box, [wide, tall] = spread(box); if (Math.abs(tilt) > 1 || w < 1) return [y - tall, y + tall];
  const ends = [Math.max(from, x - wide), Math.min(to, x + wide)].map(at => y + (at - x) * Math.tan(tilt)), half = h / 2 / Math.cos(tilt); return [Math.min(...ends) - half, Math.max(...ends) + half];
};
/** The planks of the station, its sign, and its clock. */
export const PLATFORM: Box[] = [[-4.65, -0.95, -1.4, 2.4, 0.1, 2.6, ''], [-4.65, 0.9, -2.75, 2.4, 1.2, 0.1, ''], [-4.65, 1.93, -2.75, 0.8, 0.8, 0.2, '']];
/** The inn around her chair, as boxes: its eaves, its wall and its table. */
const innAround = (site: Site): Box[] => ([[[-7.875, -1.6, 0.9], [3.05, 0.6, 5.1]], [[-9.45, -3, 0.9], [0.1, 3.05, 4.8]], [[-6.41, -4.03, 0], [0.62, 0.73, 0.64]]] as [Place, number[]][]).map(([at, [w, h, d]]) => { const [x, y, ahead] = byInn(site, at); return [x, y, -ahead, w, h, d, '']; });
export const HER = 0.9; // metres that she takes across, wings folded
const RESTS = [4.4, 5.2, 6]; // metres from her chair to the view, wherever a zoom takes it

/** `kind`: every village of that kind is looked at, whether it is `ready` or not, then again as a modelled one. */
export function holdsTo(kind: Kind): void {
  const look = LOOKS[kind], all = SIXTEEN.filter(village => village.kind === kind).flatMap(village => [village, modelledOf(village)]), pieces = new Map(all.map(village => [village.id, piecesOf(village)])), solid = new Map([...pieces].map(([id, { still, loose }]) => [id, [...still, ...loose]])), shown = new Map([...pieces].map(([id, { site }]) => [id, site])); // `shown`: with the homes that are drawn
  assert.ok(all.length, `no village is a ${kind}`);

  test(`${kind}: every floor is held at its corners, down to what is under it; in the air, from above`, () => {
    for (const { id, modelled } of all) {
      const { inn, homes, emblem } = shown.get(id)!, floors: [string, Floor, readonly number[]][] = [['the inn', inn, CORNERS.inn], ...homes.map((home, i): [string, Floor, readonly number[]] => [`home ${i}`, home, CORNERS.home]), ...(look.hive === false || modelled ? [] : [['the emblem', emblem, CORNERS.emblem] as [string, Floor, readonly number[]]])];
      for (const [name, { at: [x, up, ahead], air }, [left, right, front, back]] of floors) {
        const held = [left, right].flatMap(dx => [front, back].map(dz => solid.get(id)!.some(box => {
          const [wide, tall] = spread(box), beside = Math.max(Math.abs(box[0] - x - dx) - wide, Math.abs(box[2] + ahead - dz) - box[5] / 2) < 0.6; // metres: under its corner, or a little inside
          return beside && (kind === 'air' ? box[1] + tall > up + 2.5 && box[1] - tall < up + 1 : box[1] - tall <= up - air + 0.05 && box[1] + tall > up - 0.5);
        })));
        const wants = kind === 'ledge' ? 2 : 4; // against a slope only the two of the lower side go down to the lowest ground
        assert.ok(held.filter(Boolean).length >= wants, `${id}, ${name}: ${held}`);
      }
    }
  });
  test(`${kind}: she keeps 0.45 m from all that stands, in every act`, () => {
    for (const village of all) for (const [act, cues] of actsOf(village)) for (let i = 0; i <= cues.at(-1)!.at * 60; i++) {
      const { place: [right, up, ahead], posture } = stagedAt(cues, i / 60), low = up - 0.78 + 0.02 + (posture.name === 'rest' ? 0.4 : 0);
      for (const box of [...solid.get(village.id)!, ...innAround(village.site).slice(0, 1)]) { // the wall and the table are held by act.test.ts, moved with her
        if (posture.name === 'rest' && box[6] === '') continue; // she sits right under the eaves
        const [wide] = spread(box), [below, above] = between(box, right - HER / 2, right + HER / 2);
        assert.ok(Math.abs(box[0] - right) >= wide + HER / 2 || Math.abs(box[2] + ahead) >= (box[5] + HER) / 2 || above <= low || below >= up + 0.7, `${village.id}, ${act}, ${(i / 60).toFixed(2)} s, at ${[right, up, ahead].map(v => v.toFixed(2))}: ${box}`);
      }
    }
  });
  const camera = new PerspectiveCamera(60, 390 / 844, 1, 9000);
  /** Where the view is, in the axes of the station. */
  const eyeAt = (s: number): number[] => {
    const axis = placeAt(line, s, [0, 0, 0]), east = placeAt(line, s, [1, 0, 0]), yaw = Math.atan2(east.y - axis.y, east.x - axis.x), dx = camera.position.x + origin.x - axis.x, dy = origin.y - camera.position.z - axis.y;
    return [dx * Math.cos(yaw) + dy * Math.sin(yaw), camera.position.y - axis.z, dx * Math.sin(yaw) - dy * Math.cos(yaw)];
  };
  test(`${kind}: the view keeps 1 m from everything, all the way`, () => {
    for (const village of all) for (const [act, cues] of actsOf(village)) {
      delete camera.userData.view; delete camera.userData.aim; delete camera.userData.back;
      const { s, site, id } = village, out = act.startsWith('exit'), boxes = [...solid.get(id)!, ...innAround(site).slice(0, 2), ...(out ? PLATFORM : [])], begins = cues.findIndex(({ lift }) => lift), top = cues.findLast(({ ride }) => ride)?.at ?? 0;
      for (let i = 0; i <= cues.at(-1)!.at * 60; i++) {
        const { place, view } = stagedAt(cues, i / 60);
        follow(camera, placeAt(line, s, place), i ? 1 / 60 : 0, ALONG, undefined, view, view.back);
        if (site.ride ? (out ? i / 60 < cues[begins - 1].at : i / 60 >= top) : false) continue; // before the way down, and after the way up, it is the act of today
        const eye = eyeAt(s), near = (site.ride ? boxes : solid.get(id)!).find(box => away(eye, box) < 0.97);
        assert.ok(!near, `${id}, ${act}, ${(i / 60).toFixed(2)} s: ${near && away(eye, near).toFixed(2)} m from ${near}`);
      }
    }
  });
  test(`${kind}: at rest nothing stands in the view, as far as it turns`, () => {
    for (const { id, s, site } of all) for (const back of RESTS) for (let turn = site.turn?.[0] ?? -180; turn <= (site.turn?.[1] ?? 180); turn += 10) {
      follow(camera, placeAt(line, s, innOf(site)), 0, ALONG, undefined, { turn: turn * Math.PI / 180, tilt: 0 }, back);
      const eye = eyeAt(s), near = solid.get(id)!.find(box => away(eye, box) < 0.4);
      assert.ok(!near, `${id}, turned by ${turn}°, from ${back} m: ${near}`);
    }
  });
  test(`${kind}: she and the carrier go together, and what moves is always as many boxes`, () => {
    for (const { id, site, kind } of all) {
      const { ride } = site;
      if (!ride) { assert.deepEqual([look.carrier, look.pot], [[], []], id); continue; }
      const { top, foot } = aboard(site), own = shown.get(id)!;
      for (const [act, cues] of actsOf({ site, kind })) if (!/exit (quick|first)/.test(act)) for (let i = 0; i <= cues.at(-1)!.at * 60; i++) {
        const { place, lift } = stagedAt(cues, i / 60);
        if (cues[cues.findLastIndex(cue => cue.at <= i / 60) + 1]?.ride) assert.ok(Math.hypot(...place.map((v, axis) => v - top[axis] - (foot[axis] - top[axis]) * lift)) < 0.02, `${id}, ${act}, ${i / 60} s`);
      }
      assert.deepEqual([0.25, 0.5, 1].map(lift => look.ropes(own, lift).length), Array(3).fill(look.ropes(own, 0).length), id);
      if (look.loose) assert.deepEqual([0.25, 0.5, 1].map(prop => look.loose!(own, prop).length), Array(3).fill(look.loose(own, 0).length), id);
      assert.ok(look.carrier.length && look.pot.length, id);
    }
  });
  test(`${kind}: the acts are neither long nor abrupt, and it has a limit of boxes`, () => {
    const real = createVillage(new MeshBasicNodeMaterial()); // it refuses too many boxes
    const most: Record<string, number> = { 'exit long': 17, 'exit wink': 14, 'exit short': 12, 'exit quick': 9.5, 'exit first': 17, 'join long': 16, 'join wink': 12, 'join short': 11, 'join quick': 8.5 }; // seconds, the pull of the tube included
    for (const village of all) {
      for (const [act, cues] of actsOf(village)) { const lasts = cues.at(-1)!.at + (act.startsWith('join') ? PULL[act.slice(5) as keyof typeof PULL] : 0); assert.ok(lasts <= most[act], `${village.id}, ${act}: ${lasts} s`); }
      real.show(line, village, 0);
      const { still, loose, carrier, pot, ropes } = pieces.get(village.id)!, count = [still, loose, carrier, pot, ropes].flat().length;
      assert.ok(count <= CAP[kind === 'mast' ? 'mast' : 'other'], `${village.id}: ${count} boxes`);
      for (const box of [still, loose, carrier, pot, ropes].flat()) assert.ok(box.every(v => typeof v === 'string' || Number.isFinite(v)), `${village.id}: ${box}`);
    }
    real.dispose();
  });
}
