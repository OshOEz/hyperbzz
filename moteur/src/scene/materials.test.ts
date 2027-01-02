import assert from 'node:assert/strict';
import test from 'node:test';
import { Color } from 'three';
import type { Node, TextureNode } from 'three/webgpu';
import { DAY } from '../../../commun/sun.ts';
import { Grid } from '../../../commun/tile.ts';
import { CALM } from '../../../commun/weather.ts';
import { WILD, fields, floorOf, rowShapes, rows } from '../build/crops.ts';
import { Ground, Sheet, bare, type Local } from '../build/ground.ts';
import { canopy, treeInstances, treeShapes, type Stand } from '../build/trees.ts';
import { LIGHT, STYLES } from '../build/styles.ts';
import { U, createBuilt, createMaterials, setAir } from './materials.ts';
import { seasonOf } from './season.ts';
import { colourAt, type Point } from './shader.fake.ts';

const JULY = Date.UTC(2026, 6, 1), days = (step: number) => Array.from({ length: Math.ceil(365 / step) }, (_, i) => Date.UTC(2026, 0, 1) + i * step * DAY);
const flat = new Ground(new Grid(939_000, 6_309_000, 20, 51, new Float32Array(51 * 51).fill(300)));
/** The day and the snow, in centimetres, as scene.ts sets them. A clear sky and still air: no shadow of a cloud, no wave of wind. */
const on = (t: number, snowDepth = 0) => { const { leaves, green } = seasonOf(t, 300); setAir(t, { ...CALM, snowDepth }, 0); U.season.value.set(leaves, green); U.shade.value.z = 0; U.gustForce.value = 0; };
/** The vertex colours of a mesh, one for each facet. */
const facets = (color: ArrayLike<number>) => Array.from({ length: color.length / 12 }, (_, i) => Array.from({ length: 4 }, (_, k) => color[i * 12 + k] / 255));
const field = (code: string): Local['crops'] => [{ code, axis: 0, rings: [[[100, -200], [200, -200], [200, -100], [100, -100]]] }];
const far = (a: number[], b: number[]) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));

test('a field cut in two goes on as one: its rows have no gap where the parts meet, and one beside another crop ends there', () => {
  const long = (crops: Local['crops']) => rows(flat, crops).reduce((sum, { matrices: m }) => { for (let i = 0; i < m.length; i += 16) sum += Math.hypot(m[i], m[i + 1], m[i + 2]); return sum; }, 0);
  const half = (code: string, from: number): Local['crops'][number] => ({ code, axis: 0, rings: [[[from, -200], [from + 50, -200], [from + 50, -100], [from, -100]]] }), whole = long(field('BTH'));
  assert.ok(Math.abs(long([half('BTH', 100), half('BTH', 150)]) - whole) < 0.01 * whole);
  assert.ok(long([half('BTH', 100), half('LAV', 150)]) < 0.99 * whole);
});

// Both looks keep the same rules of colour.
for (const [look, materials] of [['Poly', createMaterials()], ['Texture', createMaterials(true)]] as const) {
test(`${look}: the lavender of Valensole is the same violet every day of the year, and never under the snow`, () => {
  const sheet = new Sheet('sheet', 1000);
  fields(flat, field('LAV'), sheet);
  const [planted] = rows(flat, field('LAV')), colour = floorOf('LAV');
  const lavender: [string, object, Point][] = [
    ...facets(rowShapes()[0].getAttribute('color').array).map((color, i): [string, object, Point] => ['a row', materials.row, { color, instanceData: [...planted.data.slice(4 * i, 4 * i + 4)] }]),
    ...facets(sheet.meshes()[0].color).map((color): [string, object, Point] => ['its floor', materials.sheet, { color, uv: [0, 1] }]),
    ...[materials.ground, materials.far].map((material): [string, object, Point] => ['from afar', material, { color: [...colour, 1] }]),
  ];
  assert.ok(lavender.length > 20);
  U.eye.value.set(0, 200, 0); // beyond the tufts: between them there is earth
  for (const [what, material, point] of lavender) {
    on(JULY); const violet = colourAt(material, point);
    assert.ok(violet[2] > 1.3 * violet[1] && violet[2] > violet[0], `${what}: ${violet}`);
    for (const t of days(15)) for (const snow of [0, 30]) { on(t, snow); assert.ok(far(colourAt(material, point), violet) < 1e-9, `${what}, ${new Date(t).toISOString()}, ${snow} cm of snow`); }
  }
  U.eye.value.set(0, 0, 0);
});
test(`${look}: the real trees take the colours of a village that asks for it, all year long, less and less with the distance, and have their own back once it is gone`, () => {
  const { light } = createBuilt(), point: Point = { color: [0.05, 0.3, 0.05, 1], position: [0, 0, 0], instanceData: [1, 0, 0, 0.5] }, seen = () => colourAt(materials.tree, point), from = (away: number) => { light(STYLES.zinc.light, away, 0, 1); return seen(); };
  on(JULY); const own = seen(), [near, mid, gone] = [100, 335, 600].map(from);
  on(Date.UTC(2026, 10, 1)); const autumn = from(100);
  on(JULY); U.night.value = 1; light(); const dark = seen(); light(LIGHT, 0, 0, 1); const plain = seen(); U.night.value = 0; light(); const back = seen(); // before any assertion: the other tests share these uniforms
  assert.ok(near[1] < 0.7 * own[1] && mid[1] > near[1] && mid[1] < own[1], `${[near, mid, own]}`);
  for (const [a, b] of [[gone, own], [back, own], [autumn, near], [plain, dark]]) assert.ok(far(a, b) < 1e-9, `${a}; ${b}`);
});
test(`${look}: the real wheat takes the colours of a village that asks for it, less and less with the distance, and neither the lavender nor the meadow does`, () => {
  const { light } = createBuilt(), { wheat, ...rest } = STYLES.tuffeau.light!;
  on(JULY);
  const fieldAt = (code: string, away: number, card = STYLES.tuffeau.light!) => { light(card, away, 0, 1); return [colourAt(materials.sheet, { color: [...floorOf(code), 1], uv: [0, 0], position: [0, 0, 0] }), colourAt(materials.row, { color: [0.9, 0.9, 1, 1], instanceData: [...rows(flat, field(code))[0]?.data.slice(0, 4) ?? [1, 1, 1, 1]], position: [0, 0, 0] })]; };
  const [near, mid, gone, own] = [[100], [335], [600], [100, rest]].map(([away, card]) => fieldAt('BTH', away as number, card as typeof rest)), lavender = [fieldAt('LAV', 100), fieldAt('LAV', 100, rest)], meadow = [fieldAt('PTR', 100), fieldAt('PTR', 100, rest)];
  U.night.value = 1; const [moonlit, dark] = [fieldAt('BTH', 100), fieldAt('BTH', 100, rest)]; U.night.value = 0;
  light(); // before any assertion: the other tests share these uniforms
  for (const k of [0, 1]) {
    assert.ok(far(near[k], own[k].map((v, i) => v * wheat![i])) < 1e-6 && mid[k][2] > near[k][2] && mid[k][2] < own[k][2], `${near[k]}; ${mid[k]}; ${own[k]}`);
    assert.ok(far(dark[k], own[k]) < 1e-9 && moonlit[k][2] / moonlit[k][0] > 1.5 * near[k][2] / near[k][0], `at night, as grey as the wheat of the picture: ${moonlit[k]}; ${near[k]}`);
    for (const [a, b] of [[gone[k], own[k]], [lavender[0][k], lavender[1][k]], [meadow[0][k], meadow[1][k]]]) assert.ok(far(a, b) < 1e-9, `${a}; ${b}`);
  }
});
test(`${look}: the garrigue turns to the blue of the moon at night, and no other field does`, () => {
  const { light } = createBuilt(); on(JULY); light(STYLES.occitanie.light!, 0, 0, 1);
  const blue = (code: string, contrast: number) => [0, 1].map(night => { U.night.value = night; const c = colourAt(materials.sheet, { color: [...floorOf(code), 1], uv: [0, contrast], position: [0, 0, 0] }); U.night.value = 0; return c[2] / c[0]; }), [[day, moon], [noon, dusk]] = [blue('GAR', WILD), blue('BTH', 0)];
  light(); // before any assertion: the other tests share these uniforms
  assert.ok(moon > 2 * day && Math.abs(dusk / noon - 1) < 0.01, `${day} to ${moon}; ${noon} to ${dusk}`);
});

test(`${look}: the snow whitens what looks up, and not the walls`, () => {
  const point: Point = { color: [...floorOf('BTH'), 1] };
  on(Date.UTC(2026, 0, 15), 30);
  for (const material of [materials.ground, materials.far, materials.sheet]) assert.ok(Math.min(...colourAt(material, point)) > 0.7);
  assert.ok(Math.min(...colourAt(materials.building, { ...point, uv: [0, -1] })) > 0.7);
  assert.ok(Math.min(...colourAt(materials.building, { ...point, uv: [0, -1], normal: [1, 0, 0] })) < 0.3);
});

test(`${look}: the darkest and the lightest grain change neither the violet nor what the snow covers`, () => {
  const violet = [...floorOf('LAV'), 1], colours = [floorOf('BTH'), floorOf('PPH'), new Color('#67b052')].map(c => [...c, 1]);
  let dark = 1, light = 0;
  U.sunDir.value.set(0.8, 0.42, 0.42); // low: the relief of the grain is at its strongest
  on(Date.UTC(2026, 0, 15), 30); U.eye.value.set(0, 800, 0); // beyond the tufts: under them a row is green, and whitens
  for (let i = 0; i < 3000; i++) {
    const position = [(i * 0.6180339887 * 997) % 1000, 300, -((i * 0.7548776662 * 991) % 1000)], onRow = [position[0] / 1000 - 0.5, (i % 97) / 97, (i % 2) - 0.5], instanceData = [1, 1, 1, i / 3000];
    for (const color of colours) for (const [what, material, point] of [
      ['ground', materials.ground, { color, position }], ['field', materials.sheet, { color, position, uv: [i / 7, 1] }], ['row', materials.row, { color, position: onRow, instanceData }],
    ] as const) assert.ok(Math.min(...colourAt(material, point as unknown as Point)) > 0.7, `${what} under the snow, at ${position}: ${colourAt(material, point as unknown as Point)}`);
    for (const [what, material, point] of [
      ['ground', materials.ground, { color: violet, position }], ['field', materials.sheet, { color: violet, position, uv: [0, 1] }], ['row', materials.row, { color: violet, position: onRow, instanceData }],
    ] as const) {
      const [r, g, b] = colourAt(material, point as unknown as Point);
      assert.ok(g > 0 && b > 1.3 * g && b > r, `${what} of lavender, at ${position}: ${[r, g, b]}`);
      if (what === 'ground') { dark = Math.min(dark, b); light = Math.max(light, b); }
    }
  }
  U.eye.value.set(0, 0, 0);
  if (look === 'Texture') assert.ok(light > 8 * dark, `the grain was hardly met: ${dark} to ${light}`);
});

const tree = (shape: Stand['shape'], x = 500): Stand => ({ shape, x, z: -500, height: 8 });
/** The mean colour of a crown at the instant set by `on`: as a tree, near and less near, then as the facets that stand for it beyond 250 m. */
function crowns(stand: Stand): number[][] {
  const [{ shape, data }] = treeInstances(flat, [stand], () => 0.5), sheet = new Sheet('ground', 1000), mean = (list: number[][]) => [0, 1, 2].map(k => list.reduce((sum, c) => sum + c[k], 0) / list.length);
  canopy(flat, { woods: [], hedges: [] } as unknown as Local, [stand], sheet, false);
  const leaves = (color: ArrayLike<number>) => facets(color).filter(([r, g, b]) => g > r && g > b); // the bark is brown
  return [
    ...treeShapes()[shape as Stand['shape']].map(near => mean(leaves(near.getAttribute('color').array).map(color => colourAt(materials.tree, { color, instanceData: [...data], normal: [1, 0, 0] })))),
    mean(facets(sheet.meshes()[0].color).map(color => colourAt(materials.ground, { color, normal: [1, 0, 0] }))),
  ];
}
const hue = ([r, g, b]: number[]) => [r / g, b / g];
test(`${look}: a tree has the same season near and far, and leaves without a jump of colour`, () => {
  for (const shape of ['fruit', 'broadleaf'] as const) for (const x of [500, 520, 543]) {
    on(JULY); const summer = crowns(tree(shape, x)), apart = far(hue(summer[1]), hue(summer[2]));
    for (const t of days(15)) {
      on(t); const [close, there, beyond] = crowns(tree(shape, x));
      for (const near of [close, there]) assert.ok(far(hue(near), hue(beyond)) < apart + 0.03, `${shape}, ${new Date(t).toISOString()}: ${near} / ${beyond}`);
    }
    on(Date.UTC(2026, 0, 15));
    for (const [r, g] of crowns(tree(shape, x))) assert.ok(r > g, `${shape} is still green in January`);
  }
});
test(`${look}: a conifer keeps its colour all year long, near and far`, () => {
  on(JULY); const summer = crowns(tree('conifer'));
  for (const t of days(15)) { on(t); crowns(tree('conifer')).forEach((colour, i) => assert.ok(far(colour, summer[i]) < 1e-9, `${new Date(t).toISOString()}: ${colour} / ${summer[i]}`)); }
});
test(`${look}: grass pales in winter, it is not a crown: no russet, no bare twigs`, () => {
  const winter = (c: Color) => { on(Date.UTC(2026, 10, 19)); return hue(colourAt(materials.ground, { color: [...c, 1] })); };
  for (const c of [new Color('#67b052'), bare(new Color(), 0.3, 300), floorOf('PPH')]) { // along a river, on a slope, in a meadow
    const [red] = winter(c);
    assert.ok(red < 1, `#${c.getHexString()}: ${red}`);
  }
});
}

test('Texture: the snow lies on top of a crown, whichever way its facets are turned, and not under it', () => {
  const { tree } = createMaterials(true), light = (y: number) => { const [r, g, b] = colourAt(tree, { color: [0.05, 0.3, 0.05, 1], instanceData: [8, 0, 0, 0], normal: [1, 0, 0], position: [0, 0.55 + y * 0.3, 0], crown: [0, y, 0, 1] }); return Math.min(r, g, b); };
  on(Date.UTC(2026, 0, 15), 30);
  assert.ok(light(1) > 0.5 && light(-1) < 0.2, `${light(1)} above, ${light(-1)} under`);
});

test('Poly reads no picture of Texture, which adds three, its grain, its tufts and its sprigs, and the material of the tufts', () => {
  const pictures = (materials: object) => new Set(Object.values(materials).flatMap(material => {
    const found: unknown[] = [];
    for (const node of Object.values(material)) (node as Node | null)?.isNode && (node as Node).traverse(inner => { if ((inner as TextureNode).isTextureNode) found.push((inner as TextureNode).value); });
    return found;
  })).size, plain = createMaterials(), textured = createMaterials(true);
  assert.deepEqual([pictures(plain), pictures(textured)], [1, 4]);
  assert.deepEqual([Object.keys(plain).length, Object.keys(textured)], [10, [...Object.keys(plain), 'tuft']]);
});

test('the tiles of a roof stand still: the picture gives its normal with a small error, and a roof may be 1 km from the corner of its tile', () => {
  const { building } = createMaterials(true), roof = (normal: number[], i: number) => colourAt(building, { color: [0.6, 0.2, 0.05, 1], uv: [i * 0.37, -100 - i * 0.11], position: [990 + i * 0.3, 520, -990], normal });
  on(JULY);
  for (let i = 0; i < 40; i++) assert.ok(far(roof([0.2, 0.952, 0.232], i), roof([0.2003, 0.9519, 0.2317], i)) < 0.002, `${roof([0.2, 0.952, 0.232], i)} / ${roof([0.2003, 0.9519, 0.2317], i)}`);
  assert.ok(new Set(Array.from({ length: 40 }, (_, i) => roof([0.2, 0.952, 0.232], i)[0].toFixed(3))).size > 10, 'no pattern at all');
});
