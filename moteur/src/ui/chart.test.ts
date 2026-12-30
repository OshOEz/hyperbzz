import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import found from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import { pointAt, type Line, type Place } from '../../../commun/line.ts';
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { around, frameOf, gridHeading, matrixOf, namesIn, nextTown, prepare, toPicture, touched, waysBeside, type Mode } from './chart.ts';

const places = found as Place[], chart = prepare(line, places), { length } = line, end = length - 0.1;
const near = (a: number, b: number, by = 0.01) => assert.ok(Math.abs(a - b) < by, `${a}, not ${b}`);
const seen = (mode: Mode, s: number, at: { x: number; y: number }, w = 390, h = 600) => toPicture(matrixOf(frameOf(mode, line, chart, s, w, h)), at);

test('the next town and what is left to it: at the start, on the way, just before the last one, and none once over it', () => {
  assert.equal(nextTown(chart, 0)!.name, 'Vienne');
  const { name, metres } = nextTown(chart, 82_000)!;
  assert.equal(name, 'Valence');
  near(metres, places.find(p => p.name === 'Valence')!.s - 82_000); // the edge, as the deck counts
  const edge = places.find(p => p.name === 'Valensole')!.s;
  assert.deepEqual([nextTown(chart, edge - 800)!.name, Math.round(nextTown(chart, edge - 800)!.metres)], ['Valensole', 800]);
  assert.equal(nextTown(chart, edge), null);
});
test('the landmarks are far enough apart to be announced, on a line of hamlets too', () => {
  const at = chart.landmarks.map(p => p.at);
  assert.ok(at.length > 10 && at.every((s, i) => !i || i === at.length - 1 || s - at[i - 1] >= 10_000), String(at));
  const hamlets: Place[] = [['Un', 0, 90], ['Deux', 6000, 40], ['Trois', 20_000, 60], ['Quatre', 40_000, 10]].map(([name, s, population]) => ({ kind: 'commune', name: name as string, s: s as number, at: s as number, population: population as number }));
  assert.deepEqual(prepare(line, hamlets).landmarks.map(p => p.name), ['Un', 'Trois', 'Quatre']);
});
test('north is up around her and on the whole line, which is in the picture from end to end, upright or on its side', () => {
  const here = pointAt(line, 90_000);
  const [middle, north] = [here, { x: here.x, y: here.y + 1000 }].map(p => seen('near', 90_000, p, 104, 104));
  near(middle.x, 52); near(middle.y, 52); near(north.x, 52); assert.ok(north.y < 52);
  for (const [w, h] of [[390, 600], [844, 390], [900, 800]]) for (const p of chart.points) { const { x, y } = seen('whole', 0, p, w, h); assert.ok(x > 29 && x < w - 29 && y > 29 && y < h - 29, `${p.s}: ${x}, ${y}`); }
});
test('when it follows her she is in the lower third and the way ahead goes up, in a bend, at the start and at the very end', () => {
  for (const s of [0, 90_000, 242_000, 285_000, 299_000, end]) {
    const here = seen('follow', s, pointAt(line, s)), angle = gridHeading(line, s) * Math.PI / 180, { x, y } = pointAt(line, s), ahead = seen('follow', s, { x: x + 1000 * Math.sin(angle), y: y + 1000 * Math.cos(angle) });
    near(here.x, 195); near(here.y, 400); near(ahead.x, 195); assert.ok(ahead.y < 399);
  }
  const a = pointAt(line, 90_000), b = pointAt(line, 90_050); // the heading of the line, brought to the grid, is where the line really goes
  near(Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI, gridHeading(line, 90_000) - 360 * Math.round(gridHeading(line, 90_000) / 360), 3);
});
test('the names: none of them on another one, on a mark, or out of the picture; the whole line says both ends', () => {
  for (const [mode, w, h, size] of [['near', 104, 104, 12], ['follow', 390, 560, 16], ['whole', 390, 560, 16]] as const) for (let s = 0, last = ''; s < length; s += 5000) {
    const frame = frameOf(mode, line, chart, s, w, h), bee = around(toPicture(matrixOf(frame), pointAt(line, s)), 12), names = namesIn(chart, frame, size, [bee]);
    const boxes = names.map(({ name, tx, ty, anchor }) => { const wide = name.length * size / 2, left = tx - (anchor === 'start' ? 0 : anchor === 'end' ? wide : wide / 2); return { left, right: left + wide, top: ty - size / 2, bottom: ty + size / 2 }; });
    boxes.forEach((a, i) => {
      assert.ok(a.left > 0 && a.right < w && a.top > 0 && a.bottom < h, names[i].name);
      for (const b of [bee, ...boxes.slice(0, i)]) assert.ok(a.left >= b.right || b.left >= a.right || a.top >= b.bottom || b.top >= a.bottom, `${mode}, ${s} m: ${names[i].name}`);
    });
    last = names.map(p => p.name).join();
    if (mode === 'whole' && s > 20_000 && s < 300_000) assert.match(last, /Lyon.*Valensole|Valensole.*Lyon/);
    if (mode !== 'near') assert.ok(names.length > 1, `${mode}, ${s} m: ${last}`);
  }
});
test('the town she is over keeps its name', () => {
  for (const [mode, w, h, size] of [['near', 104, 104, 12], ['follow', 390, 560, 16]] as const) for (const town of ['Lyon', 'Valence', 'Manosque']) {
    const { at } = chart.towns.find(p => p.name === town)!, frame = frameOf(mode, line, chart, at, w, h);
    assert.ok(namesIn(chart, frame, size, [around({ x: frame.cx, y: frame.cy }, 12)]).some(p => p.name === town), `${mode}, ${town}`);
  }
});
const inside = ({ x, y }: { x: number; y: number }, w = 390, h = 600) => x > 0 && x < w && y > 0 && y < h;
test('the map of the choice holds one full gauge ahead of her, north up, and no more', () => {
  const at = (id: string, w: number, h: number) => seen('reach', 185_900, pointAt(line, villages.find(v => v.id === id)!.s), w, h); // at Orange
  for (const [w, h] of [[390, 260], [844, 300], [900, 800]]) {
    for (const id of ['orange', 'merindol', 'villelaure']) assert.ok(inside(at(id, w, h), w, h), id);
  }
  assert.ok(!inside(at('valensole', 390, 260), 390, 260) && !inside(at('valensole', 390, 600))); // a wide picture has room beside the gauge, and shows more
  const { x, y } = pointAt(line, 185_900), [here, north] = [{ x, y }, { x, y: y + 1000 }].map(p => seen('reach', 185_900, p));
  near(here.x, north.x); assert.ok(north.y < here.y);
});
test('fifty metres before the end of the line, the map of the choice still has a scale, and she is on it', () => {
  const s = length - 50, { scale } = frameOf('reach', line, chart, s, 390, 600);
  assert.ok(Number.isFinite(scale) && scale > 0, String(scale));
  assert.ok(inside(seen('reach', s, pointAt(line, s))) && inside(seen('reach', s, pointAt(line, length))));
});
test('a touch gives the halt under it, the nearest one, and none too far from all of them', () => {
  const stops = villages.filter(v => v.s > 185_900).map(({ id, s }) => ({ ...pointAt(line, s), id })), frame = frameOf('reach', line, chart, 185_900, 390, 600), dot = (id: string) => toPicture(matrixOf(frame), pointAt(line, villages.find(v => v.id === id)!.s));
  const { x, y } = dot('merindol');
  assert.equal(touched(stops, frame, { x: x - 6, y: y + 8 })?.id, 'merindol');
  assert.equal(touched(stops, frame, { x, y: y + 40 }), null);
  assert.equal(touched(stops, frame, dot('valensole')), null); // out of the picture: nobody sees it there
  assert.equal(touched([], frame, { x, y }), null);
});
test('beside the way on show, a line that two bees fly is drawn once', () => {
  const at = (id: string, from: number, to: number, shift = 0): Line => ({ id, version: 1, length: to - from + shift, points: Array.from({ length: (to - from) / 100 + 1 }, (_, i) => ({ s: i * 100 + shift, x: from + i * 100, y: id.length, z: 0, lon: 0, lat: 0, heading: 0 })) });
  const long = at('long', 0, 10_000), side = at('side', 2000, 4000), joined: Line = { id: 'side+long', version: 1, length: 8000, points: [...side.points, ...at('long', 4100, 10_000, 2100).points], parts: [{ id: 'side', s: 0, from: 0 }, { id: 'long', s: 2000, from: 4000 }] };
  const ends = (ways: { x: number; y: number }[][]) => ways.map(way => [way[0].x, way.at(-1)!.x, way[0].y]);
  assert.deepEqual(ends(waysBeside(long, [joined])), [[2000, 4000, 4]]);
  assert.deepEqual(ends(waysBeside(joined, [long])), [[0, 4000, 4]]);
  assert.deepEqual(ends(waysBeside(at('far', 0, 500), [joined, long, joined])), [[2000, 4000, 4], [4000, 10_000, 4], [0, 4000, 4]]);
});
test('a line with a single commune, or none, still has its map', () => {
  const short: Line = { ...line, points: line.points.slice(0, 30), length: line.points[29].s };
  assert.equal(nextTown(prepare(short, []), 0), null);
  assert.deepEqual(prepare(short, places.slice(0, 1)).landmarks.map(p => p.name), ['Lyon']);
});
test('no name of a halt stands nearer to another halt than to its own, but for the first, which always has one if there is room', () => {
  for (const [w, h] of [[360, 198], [390, 272], [864, 800]]) for (const from of villages.slice(0, -1)) {
    const frame = frameOf('reach', line, chart, from.s, w, h), matrix = matrixOf(frame), stops = villages.filter(v => v.s > from.s).map(({ name, s }) => ({ ...pointAt(line, s), name, s, at: s, population: 0, hive: true as const })), dots = stops.map(stop => toPicture(matrix, stop));
    const names = namesIn({ ...chart, towns: stops }, frame, 16, [around(toPicture(matrix, pointAt(line, from.s)), 13), ...dots.map(dot => around(dot, 8))]);
    for (const { name, x, y, tx, ty, anchor } of names.slice(1)) {
      const wide = name.length * 8 + 22, left = tx - { start: 0, middle: wide / 2, end: wide }[anchor], away = (p: { x: number; y: number }) => Math.hypot(Math.max(left - p.x, 0, p.x - left - wide), Math.max(Math.abs(ty - p.y) - 9, 0));
      for (const dot of dots) if (Math.hypot(dot.x - x, dot.y - y) > 12) assert.ok(away(dot) > away({ x, y }) - 6, `${from.name}, ${w} px: ${name}`);
    }
  }
});
test('a halt that is picked and has no room for its name lends its place to no other name', () => {
  let without = 0;
  for (const [w, h] of [[320, 168], [320, 144], [360, 198]]) for (const from of villages.slice(0, -1)) for (const picked of villages.filter(v => v.s > from.s)) {
    const frame = frameOf('reach', line, chart, from.s, w, h), matrix = matrixOf(frame), stops = [picked, ...villages.filter(v => v.s > from.s && v !== picked)].map(({ name, s }) => ({ ...pointAt(line, s), name, s, at: s, population: 0, hive: true as const })), dots = stops.map(stop => toPicture(matrix, stop));
    const names = namesIn({ ...chart, towns: stops }, frame, 16, [around(toPicture(matrix, pointAt(line, from.s)), 13), ...dots.map((dot, i) => around(dot, i ? 8 : 11))]), [{ x, y }] = dots;
    if (names[0]?.name === picked.name || !inside(dots[0], w, h)) continue;
    without++;
    for (const { name, tx, ty, anchor } of names) {
      const wide = name.length * 8 + 22, left = tx - { start: 0, middle: wide / 2, end: wide }[anchor];
      assert.ok(Math.hypot(Math.max(left - x, 0, x - left - wide), Math.max(Math.abs(ty - y) - 9, 0)) > 20, `${from.name}, ${w} px: ${name} beside ${picked.name}`); // its own name would be 17 away; Valensole and Mont-Nectar are 16 px apart there
    }
  }
  assert.ok(without > 0);
});
