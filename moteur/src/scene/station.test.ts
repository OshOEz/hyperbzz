import assert from 'node:assert/strict';
import test, { beforeEach } from 'node:test';
import type { InstancedMesh, Mesh } from 'three/webgpu';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { poseAt, yawOf } from '../camera.ts';
import { BEFORE, createStation, handsAt, placeAt } from './station.ts';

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

/** A page whose canvases note the words they are given. The letters of its fonts come when `arrive` is called. */
let painted: string[] = [], arrive = () => {};
beforeEach(() => {
  painted = [];
  const letters = new Promise<void>(done => { arrive = done; }), ink = new Proxy({ fillText: (text: string) => { painted.push(text); }, measureText: (text: string) => ({ width: text.length * 20 }) } as Record<string, unknown>, { get: (known, key: string) => known[key] ?? (() => {}) });
  Object.defineProperty(globalThis, 'document', { value: { createElement: () => ({ getContext: () => ink }), fonts: { load: () => letters } }, configurable: true });
});
const SIGNS = { station: 'Gare', platform: 'Quai A', pull: 'Tirez' }, DAY = Date.UTC(2026, 5, 21, 7, 30);
/** The words of the sign, without those of the plate on the door. */
const read = () => { const words = painted.filter(text => text !== 'TIREZ'); painted = []; return words; };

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
test('it stands beside its door, upright, and hides without a halt', () => {
  const station = createStation(SIGNS), { group } = station;
  station.show(line, null, DAY, 0); assert.equal(group.visible, false);
  station.show(line, { s: 63_300, name: null }, DAY, 0);
  const at = placeAt(line, 63_300, [0, 0, 1.4]);
  assert.equal(group.visible, true); near(group.children[0].position.y, at.z, 'altitude'); near(group.children[0].rotation.y, yawOf(at), 'turn'); near(group.children[0].rotation.x, 0, 'pitch');
  station.dispose();
});
test('what it adds stays small', () => {
  const station = createStation(SIGNS); let triangles = 0, calls = 0;
  station.group.traverse(object => {
    const { geometry, castShadow, count = 1 } = object as InstancedMesh; if (!(object as Mesh).isMesh) return;
    const times = castShadow ? 2 : 1; calls += times; triangles += times * count * (geometry.index ?? geometry.attributes.position).count / 3;
  });
  assert.ok(triangles <= 6000 && calls <= 11, `${triangles} triangles, ${calls} calls`);
  station.dispose();
});
