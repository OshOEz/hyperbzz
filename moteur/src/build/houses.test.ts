import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { decodeTile } from '../../../commun/tile.ts';
import { buildings, shapeOf } from './buildings.ts';
import { Ground, SIDE, Sheet, area, localise, mulberry32 } from './ground.ts';
import { COVER, REGIONS, WALL, regionAt } from './houses.ts';

const TILES = { provence: '939_6308', paris: '652_6861', nord: '683_7021', alsace: '1020_6780', bretagne: '256_6791' };
const opened = Object.values(TILES).map(key => { const tile = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${key}.json`, import.meta.url), 'utf8'))); return { ground: new Ground(tile.ground), list: localise(tile).buildings }; });
const PLAIN = { off: 1.5, full: 0.85 };
const meshOf = (ground: Ground, list: (typeof opened)[number]['list'], plain?: typeof PLAIN) => { const sheet = new Sheet('building', SIDE); buildings(ground, list, sheet, plain); return sheet.meshes()[0]; };

test('a town is of its region, and two regions melt into each other', () => {
  const rnd = mulberry32(1), share = (name: string, x: number, y: number) => Array.from({ length: 400 }, () => regionAt(x + rnd() * 2000, y + rnd() * 2000)).filter(region => region === REGIONS[name]).length / 400;
  for (const [name, [x, y]] of Object.entries({ provence: [937e3, 6310e3], paris: [652e3, 6862e3], nord: [704e3, 7060e3], alsace: [1022e3, 6786e3], bretagne: [146e3, 6835e3], toulousain: [574e3, 6279e3] })) assert.ok(share(name, x, y) > 0.85, `${name}: ${share(name, x, y)}`);
  const way = Array.from({ length: 11 }, (_, i) => share('nord', 650e3, 6977e3 - i * 9200)); // from Amiens to the north of Paris
  assert.ok(way[0] > 0.9 && way[10] < 0.1 && way.filter(v => v > 0.05 && v < 0.95).length >= 2, `${way}`);
});

test('no roof, no chimney stands over what the line was drawn to clear, near or far', () => {
  for (const { ground, list } of opened) for (const plain of [undefined, PLAIN]) for (const building of list.slice(0, 500)) {
    if (plain && (area(building.rings[0]) < 40 || !building.rings[0].length)) continue;
    const most = shapeOf(ground, building), mesh = meshOf(ground, [building], plain);
    for (let i = 0; i < mesh.position.length; i += 3) {
      const [x, y, z] = mesh.position.subarray(i, i + 3);
      assert.ok(y < (plain ? most.eave + most.pitch * most.half + 1 : most.roof([x, z])) + 0.02, `${building.kind} of ${building.height} m: ${y} over ${most.roof([x, z])}`); // a plainer outline has its own ridge
    }
  }
});

test('a building has the same colours, the same walls and the same roof near and far', () => {
  const { ground, list } = opened[2];
  for (const building of list.filter(({ rings: [ring] }) => area(ring) > 60).slice(0, 400)) {
    const [near, far] = [undefined, PLAIN].map(plain => { const { color, uv } = meshOf(ground, [building], plain); return new Set(Array.from({ length: color.length / 4 }, (_, i) => [...color.subarray(4 * i, 4 * i + 4), uv![2 * i + 1] <= -75].join())); });
    for (const one of far) assert.ok(near.has(one), `${building.kind}: ${one} is not in ${[...near].join(' | ')}`);
  }
});

test('no town is of one house: walls, roofs and slopes differ, and each region has its own', () => {
  const seen = opened.map(({ ground, list }) => {
    const { color, uv } = meshOf(ground, list), walls = new Map<number, number>(), roofs = new Map<number, number>(); let all = 0, covered = 0;
    for (let i = 0; i < color.length / 4; i++) { const made = color[4 * i + 3] % 8, v = uv![2 * i + 1]; if (v <= -75) { covered++; roofs.set(made, (roofs.get(made) ?? 0) + 1); } else { all++; walls.set(made, (walls.get(made) ?? 0) + 1); } }
    return { wall: (name: keyof typeof WALL) => (walls.get(WALL[name]) ?? 0) / all, roof: (name: keyof typeof COVER) => (roofs.get(COVER[name]) ?? 0) / covered, kinds: [walls.size, roofs.size] };
  }), [provence, paris, nord, alsace, bretagne] = seen;
  assert.ok(provence.roof('canal') > 0.6 && nord.roof('canal') < 0.05 && bretagne.roof('slate') > 0.5 && paris.roof('zinc') + paris.roof('terrace') > 0.3, seen.map(({ roof }) => ['canal', 'slate', 'zinc'].map(name => roof(name as keyof typeof COVER).toFixed(2))).join(' | '));
  assert.ok(nord.wall('brick') > 0.4 && alsace.wall('timber') > 0.15 && provence.wall('brick') < 0.2 && paris.wall('ashlar') > 0.2, seen.map(({ wall }) => ['brick', 'timber', 'ashlar'].map(name => wall(name as keyof typeof WALL).toFixed(2))).join(' | '));
  for (const { kinds } of seen) assert.ok(kinds[0] >= 4 && kinds[1] >= 3, `${kinds}`);
});
