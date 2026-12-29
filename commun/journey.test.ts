import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { joinLines, journeyOf, type Ground, type Part, type Route } from './journey.ts';
import { communeAt, pointAt, type Line } from './line.ts';
import type { Town } from './towns.ts';

const read = <T>(path: string): T => JSON.parse(readFileSync(join(import.meta.dirname, '../referentiel', path), 'utf8'));
const groundOf = (id: string): Ground => ({ line: read(`lignes/${id}/ligne.json`), places: read(`lignes/${id}/lieux.json`), spots: read(`lignes/${id}/emplacements.json`), villages: read(`lignes/${id}/villages.json`) });
const routes = read<Route[]>('trajets.json'), grounds = new Map([...new Set(routes.flatMap(route => route.parts.map(part => part.line)))].map(id => [id, groundOf(id)]));
const open = (route: Route) => journeyOf(route, route.parts.map(part => grounds.get(part.line)!));
const arriving = grounds.get('saint-etienne-vienne')!, joined = grounds.get('lyon-valensole')!, FROM = 26_085.9, NODE = 62_219.4;
const parts = (from = FROM): Part[] => [{ ...arriving, from: 0, to: NODE }, { ...joined, from, to: null }];

test('every open town has a journey that ends at Valensole, and each join is where the rule puts it', () => {
  const towns = read<Town[]>('villes.json'), nodes = read<Record<string, { point: [number, number] }>>('lignes/noeuds.json');
  for (const { id } of towns.filter(town => town.open)) assert.ok(routes.some(route => route.id === id), id);
  for (const route of routes) {
    const { id, line, villages, spots } = open(route), last = line.points.at(-1)!, [lon, lat] = nodes.valensole.point;
    assert.deepEqual([line.version, line.points[0].s, last.s, villages[0].s, villages[0].place, villages.at(-1)!.id, villages.at(-1)!.s === line.length], [route.version, 0, line.length, 0, towns.find(town => town.id === id)!.name, 'valensole', true], id);
    assert.ok(Math.abs(last.lon - lon) < 0.01 && Math.abs(last.lat - lat) < 0.01, id);
    for (const list of [villages, spots]) assert.equal(new Set(list.map(x => x.id)).size, list.length, id);
    route.parts.slice(1).forEach((part, i) => { // the closest metre to the end of the line before, or a village less than 100 m from it
      const { line, villages } = grounds.get(part.line)!, end = grounds.get(route.parts[i].line)!.line.points.at(-1)!, away = (s: number) => { const p = pointAt(line, s); return Math.hypot(p.x - end.x, p.y - end.y); };
      let closest = 0;
      for (let n = 0; n <= line.length * 10; n++) if (away(n / 10) < away(closest)) closest = n / 10;
      assert.equal(part.from, villages.find(v => Math.abs(v.s - closest) < 100)?.s ?? closest, id);
    });
  }
});
test('the journey of Lyon is its line of before, to the last figure', () => {
  const alone = joinLines([{ ...joined, from: 0, to: null }]), { id, ...lyon } = open(routes.find(route => route.id === 'lyon')!);
  for (const key of ['line', 'places', 'spots', 'villages'] as const) assert.equal(alone[key], joined[key]);
  assert.deepEqual([id, lyon], ['lyon', joined]);
});
test('at the join: one point, no step in the altitude nor in the heading, nothing lower than either line, 15 % at most', () => {
  const { line } = joinLines(parts()), { points } = line, at = (s: number) => pointAt(line, s);
  assert.deepEqual([points.filter(p => p.s === NODE).length, points.every((p, i) => !i || p.s > points[i - 1].s)], [1, true]);
  for (const [i, b] of points.entries()) {
    if (!i) continue;
    const a = points[i - 1], slope = Math.abs(b.z - a.z) / (b.s - a.s);
    assert.ok(slope < 0.1501, `${b.s}: ${slope}`);
    if (Math.abs(b.s - NODE) < 200) assert.ok(Math.abs((b.heading - a.heading + 540) % 360 - 180) / (b.s - a.s) < 0.2, `${b.s}: ${a.heading} then ${b.heading}`); // degrees a metre: 47 a second without the rule
  }
  for (const p of arriving.line.points.slice(0, -1)) assert.ok(at(p.s).z >= p.z, String(p.s));
  for (const p of joined.line.points) if (p.s >= FROM) assert.ok(at(NODE + p.s - FROM).z >= p.z - 0.02, String(p.s)); // the metres are rounded
  assert.ok(at(NODE).z > 206 && at(NODE - 0.1).z > 206 && at(NODE - 5000).z === pointAt(arriving.line, NODE - 5000).z);
});
test('a halt at the join keeps the place and the heading it has on its own line, and its altitude where a village of ours stands or no line comes in higher', () => {
  for (const [id, line, s] of [['dijon', 'lyon-valensole', 0], ['marseille', 'lyon-valensole', 301_220], ['paris', 'chalon-lyon', 0]] as const) {
    const { line: journey } = open(routes.find(route => route.id === id)!), part = journey.parts!.find(one => one.id.startsWith(line))!, own = grounds.get(line)!.line;
    for (const d of [0, 9, 60, 100]) { const [a, b] = [pointAt(journey, part.s + d), pointAt(own, s + d)]; assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 0.2 && (id === 'paris' || Math.abs(a.z - b.z) < 0.2) && Math.abs(a.heading - b.heading) < 0.2, `${id}, ${d} m: ${JSON.stringify([a, b])}`); }
  }
});
test('what is told along the way: nothing twice, nothing from behind the join, the halts to the very metre', () => {
  const { line, places, spots, villages } = joinLines(parts());
  assert.deepEqual(villages.map(v => v.id).slice(0, 6), ['saint-etienne', 'le-bessat', 'la-terrasse-sur-dorlay', 'longes', 'roussillon', 'sarras']); // Vienne is a kilometre before the join
  assert.deepEqual([villages[4].s, villages.at(-1)!.s === line.length, villages.filter(v => v.end).length], [80_233.5, true, 1]);
  assert.deepEqual([places.filter(p => p.kind === 'commune' && p.name === 'Vienne').length, communeAt(places, NODE + 100).name], [1, 'Vienne']);
  for (const list of [places, spots]) assert.ok(list.every((x, i) => !i || x.s >= list[i - 1].s));
  assert.ok(spots.every((x, i) => !i || x.s - spots[i - 1].s > 199.8) && spots.length > arriving.spots.length + 900);
  for (const spot of spots) { const p = pointAt(line, spot.s); assert.ok(Math.hypot(p.x - spot.x, p.y - spot.y) < 60.5, spot.id); }
});
test('she may leave from a village in the middle of a line: nothing of what is before counts', () => {
  const whole = grounds.get('montpellier-avignon')!, START = 65_840, { line, places, spots, villages } = joinLines([{ ...whole, from: START, to: null }]), { s: _, ...first } = pointAt(whole.line, START);
  assert.deepEqual([line.length, line.points[0], line.points[1].s, line.points.at(-1)!.s, line.parts], [83_070.9, { ...first, s: 0 }, 60, 83_070.9, [{ id: 'montpellier-avignon', s: 0, from: START }]]);
  assert.deepEqual(villages.map(({ id, s }) => [id, s]), [['nimes', 0], ['saint-nicolas', 15_560], ['pont-du-gard', 32_320], ['vallabregues', 47_800], ['rocher-des-doms', 67_040], ['avignon', 83_070.9]]);
  assert.deepEqual([communeAt(places, 0).name, places[0].s, places[0].at], ['Nîmes', 0, 2978.3]);
  assert.deepEqual([places, spots].map(list => list.filter(({ s }) => s < 0 || s > line.length)), [[], []]);
  assert.deepEqual([places.length, spots.length], [whole.places.filter(p => p.s >= START).length + 1, whole.spots.filter(p => p.s >= START).length]);
  for (const s of [100, 40_000]) { const [a, b] = [pointAt(line, s), pointAt(whole.line, s + START)]; assert.ok(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 0.01); }
  assert.deepEqual(joinLines([{ ...whole, from: START, to: null }, { ...joined, from: 206_045.5, to: null }]).line.parts, [{ id: 'montpellier-avignon', s: 0, from: START }, { id: 'lyon-valensole', s: 83_070.9, from: 206_045.5 }]);
});
test('a start where no inn is, by a metre or at the end of the line, is refused', () => {
  for (const from of [65_841, 148_910.9]) assert.throws(() => joinLines([{ ...grounds.get('montpellier-avignon')!, from, to: null }]), new RegExp(`montpellier-avignon: she leaves from metre ${from}, and no village with an inn is there`));
});
test('another commune at the join is entered there', () => {
  const other = { ...arriving, places: arriving.places.filter(p => p.name !== 'Vienne') }, { places } = joinLines([{ ...other, from: 0, to: null }, parts()[1]]);
  assert.deepEqual(places.filter(p => p.name === 'Vienne').map(p => [p.s, p.at]), [[NODE, NODE]]);
});
test('a join against the rule is refused, and says why', () => {
  assert.throws(() => joinLines(parts(26_100)), /^Error: saint-etienne-vienne\+lyon-valensole: the first line ends 1\d\.\d m away/);
  assert.throws(() => joinLines([{ ...arriving, from: 0, to: 60_000 }, parts()[1]]), /left at metre 60000, and not at its end, 62219.4/);
  const corner = (id: string, points: [number, number][]): Ground => ({ line: { id, version: 1, length: 1000, points: points.map(([x, y], i) => ({ s: i * 500, x, y, z: 0, lon: 5, lat: 45, heading: 0 })) } as Line, places: [{ s: 0, at: 0, kind: 'commune', name: 'A' }], spots: [], villages: [] });
  const back = [corner('there', [[0, 0], [0, 500], [0, 1000]]), corner('back', [[0, 1000], [500, 900], [1000, 800]])];
  assert.throws(() => journeyOf({ id: 'a', version: 1, parts: [{ line: 'there', from: 0, to: null }, { line: 'back', from: 0, to: null }] }, back), /^Error: journey a: there\+back: a turn of 101°, and 60° is the most/);
});
