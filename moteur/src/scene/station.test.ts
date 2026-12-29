import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import { Vector3, type InstancedMesh, type Mesh } from 'three/webgpu';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { STATION } from '../build/views.ts';
import { poseAt, yawOf } from '../camera.ts';
import { airUnder } from './room.fake.ts';
import { BEFORE, DOOR, ON_BOARD, createStation, handsAt, placeAt } from './station.ts';

const near = (a: number, b: number, what: string) => assert.ok(Math.abs(a - b) < 1e-9, `${what}: ${a}, not ${b}`);
test('a place is counted from the line: ahead along it, right and up from there', () => {
  assert.equal(BEFORE, 9);
  for (const s of [0, 63_300, 301_600]) {
    const halt = placeAt(line, s, [0, 0, -9]), here = poseAt(line, s);
    for (const key of ['x', 'y', 'z', 'heading', 'pitch'] as const) near(halt[key], here[key], `${key} at ${s}`);
    const inn = placeAt(line, s, [-7.5, -3.2, 0]), axis = poseAt(line, s + 9), yaw = yawOf(axis), east = inn.x - axis.x, north = inn.y - axis.y;
    near(east * -Math.cos(yaw) - north * Math.sin(yaw), 7.5, `metres to the left at ${s}`);
    near(north * Math.cos(yaw) - east * Math.sin(yaw), 0, `metres ahead at ${s}`);
    near(axis.z - inn.z, 3.2, `metres lower at ${s}`);
    assert.deepEqual([inn.heading, inn.pitch], [axis.heading, axis.pitch]);
  }
});
test('no station is in a building: at least 5.5 m of air under the line, wherever the platform and the inn go', () => {
  assert.deepEqual(villages.slice(0, -1).map(({ id, s }) => ({ id, air: airUnder(line, s) })).filter(({ air }) => air < 5.5), []);
});

/** A page whose canvases note the words they are given. The letters of its fonts come when `arrive` is called. */
let painted: string[] = [], spots: [text: string, x: number, y: number][] = [], arrive = () => {}, lost = false;
beforeEach(() => {
  painted = []; spots = []; lost = false;
  const letters = new Promise<void>(done => { arrive = done; }), ink = new Proxy({ fillText: (text: string, x: number, y: number) => { painted.push(text); spots.push([text, x, y]); }, measureText: (text: string) => ({ width: text.length * 20 }) } as Record<string, unknown>, { get: (known, key: string) => known[key] ?? (() => {}) });
  Object.defineProperty(globalThis, 'document', { value: { createElement: () => ({ getContext: () => ink }), fonts: { load: (font: string) => font.startsWith('italic') && lost ? Promise.reject(new Error('no network')) : letters } }, configurable: true });
});
const SIGNS = { station: 'Gare', platform: 'Quai A', pull: 'Tirez', push: 'Poussez', nofly: 'Défense de voler', step: 'Attention à la marche', floor0: 'Le village', floor1: 'Rien', floor2: 'Rien non plus', floor3: 'Toujours rien', rucher: 'Le petit Rucher' }, DAY = Date.UTC(2026, 5, 21, 7, 30);
/** The words of the sign, without those of the plate on the door and of the boards of the villages. */
const boards = [SIGNS.nofly, SIGNS.step, SIGNS.floor0, SIGNS.floor1, SIGNS.floor2, SIGNS.floor3, SIGNS.rucher].flatMap(words => words.toUpperCase().split(' ')), read = () => { const words = painted.filter(text => text !== 'TIREZ' && text !== 'POUSSEZ' && !boards.includes(text)); painted = []; return words; };

test('the clock tells the hour of France, summer and winter', () => {
  const summer = handsAt(DAY), winter = handsAt(Date.UTC(2026, 11, 21, 7, 30)), evening = handsAt(Date.UTC(2026, 5, 21, 19, 30)), midnight = handsAt(Date.UTC(2026, 5, 20, 22, 0));
  near(summer.hour, 9.5 / 12 * 2 * Math.PI, 'half past nine'); near(summer.minute, Math.PI, 'half past');
  near(winter.hour, 8.5 / 12 * 2 * Math.PI, 'half past eight'); near(evening.hour, summer.hour, 'twelve hours later'); near(midnight.hour, 0, 'midnight');
});
test('the sign says where she is, and no more than it knows', () => {
  const station = createStation(SIGNS);
  read(); // blank until a station shows
  station.show(line, { s: 301_600, name: 'Passe-du-Dard' }, DAY, 0); assert.deepEqual(read(), ['GARE', 'Quai A', 'Passe-du-Dard']);
  station.show(line, { s: 301_600, name: 'Passe-du-Dard' }, DAY + 1e6, 0); station.show(line, null, DAY, 0); station.show(line, { s: 1000, name: 'Passe-du-Dard' }, DAY, 0); assert.deepEqual(read(), []);
  station.show(line, { s: 1000, name: null }, DAY, 0); assert.deepEqual(read(), ['GARE', 'Quai A']);
  station.dispose();
});
test('the sign waits for its letters', async () => {
  const station = createStation(SIGNS), words = ['GARE', 'Quai A', 'Passe-du-Dard'];
  read(); station.show(line, { s: 301_600, name: 'Passe-du-Dard' }, DAY, 0);
  assert.deepEqual(read(), words);
  arrive(); await new Promise(done => setTimeout(done));
  assert.deepEqual(read(), words);
  station.dispose();
});
test('letters that never come do not hold back the others', async () => {
  lost = true;
  const station = createStation(SIGNS);
  station.show(line, { s: 301_600, name: 'Passe-du-Dard' }, DAY, 0);
  read(); arrive(); await new Promise(done => setTimeout(done));
  assert.deepEqual(read(), ['GARE', 'Quai A', 'Passe-du-Dard']);
  station.dispose();
});
test('it stands beside its door, upright, and hides without a halt', () => {
  const station = createStation(SIGNS), { group } = station;
  station.show(line, null, DAY, 0); assert.equal(group.visible, false);
  station.show(line, { s: 63_300, name: null }, DAY, 0);
  const at = placeAt(line, 63_300, [0, 0, 1.4]);
  assert.equal(group.visible, true); near(group.children[0].position.y, at.z, 'altitude'); near(group.children[0].rotation.y, yawOf(at), 'turn'); near(group.children[0].rotation.x, 0, 'pitch');
  station.dispose();
});
test('the panel fills its hole when shut, and turns inwards', () => {
  const station = createStation(SIGNS), [, door] = station.group.children, corners = (open: number) => {
    station.show(line, { s: 224_000, name: null }, DAY, open); station.group.updateMatrixWorld(true);
    const glass = door.getObjectByName('panel') as Mesh, { position } = glass.geometry.attributes;
    return Array.from({ length: position.count }, (_, i) => door.worldToLocal(glass.localToWorld(new Vector3().fromBufferAttribute(position, i)))); // in the axes of the tube
  };
  const shut = corners(0), ahead = shut.map(({ z }) => -z), up = shut.map(({ y }) => y);
  for (const { x, y } of shut) assert.ok(Math.abs(Math.hypot(x - 0.9, y - 0.45) - 4.2) < 0.01 && x < 0, `${x} ${y}`);
  const edges = [Math.min(...ahead), Math.max(...ahead), Math.min(...up), Math.max(...up)], hole = [DOOR.ahead - DOOR.width / 2, DOOR.ahead + DOOR.width / 2, DOOR.low, DOOR.high];
  edges.forEach((edge, i) => assert.ok(Math.abs(edge - hole[i]) < 0.01, `${edge}, not ${hole[i]}`));
  const free = corners(1).filter((_, i) => ahead[i] < DOOR.ahead - DOOR.width / 2 + 0.01), middle = free.reduce((a, b) => (Math.abs(a.y - 0.45) < Math.abs(b.y - 0.45) ? a : b));
  assert.ok(Math.abs(middle.x + 0.92) < 0.05 && Math.abs(-middle.z - 3.02) < 0.05, `${middle.x} ${-middle.z}`);
  const axis = placeAt(line, 224_000, [0, 0, 0]);
  near(door.position.y, axis.z, 'altitude'); near(door.rotation.x, axis.pitch, 'the slope of the tube');
  station.dispose();
});
test('the plate says which way on each side of the door, and rattles when the door is knocked', () => {
  const station = createStation(SIGNS), plate = station.group.getObjectByName('plate')!, askew = (open: number) => { station.show(line, { s: 1000, name: null }, DAY, open); return Math.abs(plate.rotation.x); };
  assert.ok(painted.includes('TIREZ') && painted.includes('POUSSEZ'));
  assert.equal(askew(0), 0);
  for (const open of [0.005, 0.5, 1]) assert.ok(askew(open) > 0.1 && askew(open) < 0.2, `${askew(open)}`); // it hangs back as long as the door turns, and never jumps
  station.dispose();
});
test('every board has its own place on the sheet, off that of the sign and of the plates', () => {
  createStation(SIGNS).dispose(); for (const word of boards) assert.ok(painted.includes(word), word);
  const [x0, y0, w0, h0] = ON_BOARD.nofly; assert.deepEqual(spots.filter(([, x, y]) => x > x0 && x < x0 + w0 && y > y0 && y < y0 + h0).map(([text]) => text), ['DÉFENSE', 'DE', 'VOLER']); // one under the other, on their own board
  const cuts = [[0, 0, 512, 256], [0, 256, 340, 256], [384, 256, 128, 128], ...Object.values(ON_BOARD)];
  cuts.forEach(([x, y, w, h], i) => { assert.ok(x + w <= 512 && y + h <= 1024); for (const [u, v, p, q] of cuts.slice(i + 1)) assert.ok(x + w <= u || u + p <= x || y + h <= v || v + q <= y, `${[x, y]} over ${[u, v]}`); });
});
test('what it adds stays small, and is what the budget counts', () => {
  const station = createStation(SIGNS); let triangles = 0, calls = 0;
  station.group.traverse(object => {
    const { geometry, castShadow, count = 1 } = object as InstancedMesh; if (!(object as Mesh).isMesh) return;
    const times = castShadow ? 2 : 1; calls += times; triangles += times * count * (geometry.index ?? geometry.attributes.position).count / 3;
  });
  assert.ok(triangles <= 6000 && calls <= 11, `${triangles} triangles, ${calls} calls`);
  assert.deepEqual({ calls, triangles }, STATION);
  station.dispose();
});
