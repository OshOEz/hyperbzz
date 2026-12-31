import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { BufferAttribute, BufferGeometry, PerspectiveCamera } from 'three/webgpu';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
// @ts-expect-error a script, without types
import { regionsOf } from '../../../outils/regions.mjs';
import regions from '../../../referentiel/regions.json' with { type: 'json' };
import { innOf, stagedAt } from '../acts/act.ts';
import { APART, FRONT, KITS, PARTS, ROOM, fit, type Part, type Stood } from '../build/kits.ts';
import { STYLES } from '../build/styles.ts';
import { STATION, costAfar, costOf, kitOf, modelOf } from '../build/views.ts';
import { ALONG, follow, origin, yawOf } from '../camera.ts';
import { raiseKit } from './kits.ts';
import { haltOf, placeAt, type Halt } from './station.ts';
import type { Box } from './terrace.ts';
import { MIDDLE, RADIUS } from './tunnel.ts';
import { HER, PLATFORM, actsOf, away } from './village.fake.ts';
import { CAP, piecesOf, settled } from './village.ts';

const LINES = new URL('../../../referentiel/lignes/', import.meta.url), read = (id: string, file: string) => JSON.parse(readFileSync(new URL(`${id}/${file}.json`, LINES), 'utf8'));
/** Every halt of every line, and what stands under it, once its buildings are there. */
const HALTS = readdirSync(LINES).filter(id => existsSync(new URL(`${id}/villages.json`, LINES))).flatMap(id => { const line = read(id, 'ligne') as Line, sites = read(id, 'sites') as Sites; return (read(id, 'villages') as Village[]).filter(({ end }) => !end).map(village => ({ where: `${id}, ${village.id}`, id: village.id, line, halt: haltOf(village, sites) })); });
const PLAIN = HALTS.filter(({ halt }) => !halt.modelled);
/** The bounding box of a part on its floor. */
const boxOf = (region: string, { part, at, size = 1, thin = 1 }: Stood): Box => {
  const { min, max } = kitOf(region)[part], from = APART * PARTS.indexOf(part), side = (x: number) => (FRONT.x + (x - from - FRONT.x) * thin) * size, [x0, x1] = part === 'inn' ? [side(min.x), side(max.x)] : [(min.x - from) * size, (max.x - from) * size];
  return [at[0] + (x0 + x1) / 2, at[1] + (min.y + max.y) / 2 * size, at[2] + (min.z + max.z) / 2 * size, x1 - x0, (max.y - min.y) * size, (max.z - min.z) * size, part];
};
const meet = (a: Box, b: Box): boolean => [0, 1, 2].every(k => Math.abs((a[k] as number) - (b[k] as number)) < ((a[k + 3] as number) + (b[k + 3] as number)) / 2);
/** As the game places them: the line turns and climbs along the village. */
const placedOf = (line: Line, halt: Halt) => piecesOf({ ...halt, site: settled(line, halt.s, halt.site!) }, true);
const boxesOf = (line: Line, halt: Halt): Box[] => placedOf(line, halt).stood.map(stood => boxOf(halt.region!, stood));

test('regions.json is what the departments say, and no halt is without a region', () => {
  const all: { id: string; line: string; region: string }[] = regionsOf();
  for (const { id, line, region } of all) assert.equal((regions as Record<string, string>)[id], region, `${line}, ${id}: run node outils/regions.mjs`);
  assert.equal(new Set(all.map(({ id }) => id)).size, Object.keys(regions).length); assert.equal(all.length, HALTS.length);
});
test('every region has its buildings: pieces of its style, small enough for their floors, and light', () => {
  assert.deepEqual(Object.keys(KITS).sort(), Object.keys(STYLES).sort());
  for (const [region, names] of Object.entries(KITS)) for (const part of PARTS) {
    const piece = STYLES[region].pieces[names[part]]; assert.ok(piece, `${region}: ${names[part]}`);
    const { min, max } = modelOf(piece.file), sides = fit(part, [max.x - min.x, max.y - min.y, max.z - min.z]), { size } = ROOM[part], own = kitOf(region)[part], [x, , z] = part === 'inn' ? [size[2], 0, size[0]] : size;
    assert.ok(sides.every(side => side > 0) && own.max.x - own.min.x <= x + 0.15 && own.max.y - own.min.y <= size[1] + 0.15 && own.max.z - own.min.z <= z + 0.15 && Math.abs(own.min.y) < 0.1, `${region}, ${part}: ${JSON.stringify(own)}`);
    assert.ok(own.triangles <= 600, `${region}, ${part}: ${own.triangles} triangles`);
  }
});
test('at every halt of every line the buildings of its region stand clear of each other, of the tube, the platform and the carrier, within the boxes of a village', () => {
  const faults: string[] = [];
  for (const { where, line, halt } of PLAIN) {
    assert.ok(halt.region && KITS[halt.region] && halt.site, where);
    const { still, loose, carrier, pot, ropes, site } = placedOf(line, halt), boxes = boxesOf(line, halt), count = [still, loose, carrier, pot, ropes].flat().length;
    assert.equal(boxes.length, site.homes.length + 2, where); assert.ok(count <= CAP[halt.kind === 'mast' ? 'mast' : 'other'], `${where}: ${count} boxes`);
    const drawn = piecesOf(halt, true).stood.map(stood => boxOf(halt.region!, stood)); // along the line, where the tube is straight
    boxes.forEach((box, i) => {
      for (const other of boxes.slice(i + 1)) if (meet(box, other)) faults.push(`${where}: ${box[6]} meets ${other[6]}`);
      if (PLATFORM.some(plank => meet(box, plank))) faults.push(`${where}: ${box[6]} meets the platform`);
      if (away([MIDDLE[0], MIDDLE[1], drawn[i][2]], drawn[i]) < RADIUS) faults.push(`${where}: ${box[6]} meets the tube`);
      if (site.ride) for (let k = 0; k <= 40; k++) { const [x, y, ahead] = site.ride.top.map((v, axis) => v + (site.ride!.foot[axis] - v) * k / 40); if (meet(box, [x, y + 0.5, -ahead, 1.6, 1, 1.4, ''])) { faults.push(`${where}: ${box[6]} meets the carrier`); break; } }
    });
  }
  assert.deepEqual(faults, []);
});
test('she and the view keep clear of them, in every act and at rest', () => {
  const camera = new PerspectiveCamera(60, 390 / 844, 1, 9000), faults = new Set<string>();
  for (const { where, line, halt } of PLAIN) {
    const { s, site, kind } = halt, boxes = boxesOf(line, halt), axis = placeAt(line, s, [0, 0, 0]), yaw = yawOf(axis), lean = yawOf(placeAt(line, s, site!.inn.at)) - yaw, [ix, , ahead] = settled(line, s, site!).inn.at;
    const planks: Box = [ix - 1.95, settled(line, s, site!).inn.at[1] + 1.52, -ahead - 0.9, 0.1, 3.04, 4.8, '']; // the wall that it takes the place of, see terrace.ts
    /** A Lambert-93 point in the axes of the station; for the inn, that goes with the terrace, turned back around the middle of its floor. */
    const local = (x: number, y: number, z: number, part: unknown): number[] => { const dx = x - axis.x, dy = y - axis.y, [a, b] = [dx * Math.cos(yaw) + dy * Math.sin(yaw), dx * Math.sin(yaw) - dy * Math.cos(yaw)]; if (part !== 'inn') return [a, z - axis.z, b]; const u = a - ix, v = b + ahead; return [ix + u * Math.cos(lean) - v * Math.sin(lean), z - axis.z, -ahead + u * Math.sin(lean) + v * Math.cos(lean)]; };
    const eye = (part: unknown) => local(camera.position.x + origin.x, origin.y - camera.position.z, camera.position.y, part), near = (metres: number) => boxes.find(box => away(eye(box[6]), box) < metres);
    for (const [act, cues] of actsOf({ site: site!, kind: kind! })) {
      delete camera.userData.view; delete camera.userData.aim; delete camera.userData.back;
      for (let i = 0; i <= cues.at(-1)!.at * 20; i++) {
        const { place, view } = stagedAt(cues, i / 20), her = placeAt(line, s, place);
        follow(camera, her, i ? 1 / 20 : 0, ALONG, undefined, view, view.back);
        const seen = near(0.5), met = boxes.find(box => { const [x, y, z] = local(her.x, her.y, her.z, box[6]), hers: Box = [x, y + 0.35, z, HER, 0.8, HER, '']; return meet(box, hers) && !(box[6] === 'inn' && meet(planks, hers)); }); // two halts have her brush past the wall of planks too
        if (seen) faults.add(`${where}, ${act.split(' ')[0]}: the view, ${seen[6]}`);
        if (met) faults.add(`${where}, ${act.split(' ')[0]}: she, ${met[6]}`);
      }
    }
    for (const back of [4.4, 6]) for (let turn = site!.turn?.[0] ?? -180; turn <= (site!.turn?.[1] ?? 180); turn += 10) {
      follow(camera, placeAt(line, s, innOf(site)), 0, ALONG, undefined, { turn: turn * Math.PI / 180, tilt: 0 }, back);
      const seen = near(0.2); if (seen) faults.add(`${where}, at rest: the view, ${seen[6]}`);
    }
  }
  assert.deepEqual([...faults], []);
});
test('the parts of a halt go into one geometry: each on its floor, with where its corners are in the file', () => {
  const triangle = (part: Part) => { const x = APART * PARTS.indexOf(part); return new BufferGeometry().setIndex([0, 1, 2]).setAttribute('position', new BufferAttribute(Float32Array.of(x, 0, 0, x + 1, 0, 0, x, 1, 0), 3)).setAttribute('normal', new BufferAttribute(Float32Array.of(0, 0, 1, 0, 0, 1, 0, 0, 1), 3)).setAttribute('uv', new BufferAttribute(new Float32Array(6), 2)).setAttribute('_ao', new BufferAttribute(new Float32Array(3), 1)); };
  const { attributes: { position, spot }, index } = raiseKit(Object.fromEntries(PARTS.map(part => [part, triangle(part)])) as Record<Part, BufferGeometry>, [{ part: 'other', at: [5, 6, 7] }, { part: 'tower', at: [0, 0, 0], size: 0.5 }]);
  assert.deepEqual([...position.array], [5, 6, 7, 6, 6, 7, 5, 7, 7, 0, 0, 0, 0.5, 0, 0, 0, 0.5, 0]);
  assert.deepEqual([[...spot.array].slice(0, 6), [...index!.array]], [[APART, 0, 0, APART + 1, 0, 0], [0, 1, 2, 3, 4, 5]]);
});
test('the budget counts the buildings: a draw call and its shadow, none in free flight', () => {
  const { halt } = PLAIN.find(({ id }) => id === 'amiens')!, { region, ...straw } = halt, own = piecesOf(halt, true), kit = kitOf(region!), houses = own.stood.reduce((sum, { part }) => sum + kit[part].triangles, 0), boxes = (all: ReturnType<typeof piecesOf>) => [all.still, all.loose, all.carrier, all.pot, all.ropes].flat().length;
  const [before, after, flying] = [costOf(straw), costOf(halt), costOf(halt, undefined, true)];
  const lost = [flying, costAfar(halt)].map(({ calls }) => calls), plain = [costOf(straw, undefined, true), costAfar(straw)].map(({ calls }) => calls); // from afar the buildings stay, once
  assert.deepEqual([lost[0] - plain[0], lost[1] - plain[1]], [1, 1]); assert.ok(costAfar(halt).triangles - STATION.triangles < flying.triangles);
  assert.deepEqual([after.calls - before.calls, after.calls - flying.calls, after.triangles - flying.triangles], [2, 1, houses]);
  assert.equal(after.triangles - before.triangles, 2 * houses + 24 * (boxes(own) - boxes(piecesOf(halt)))); assert.ok(houses < 5000);
});
