import assert from 'node:assert/strict';
import test from 'node:test';
import { Frustum, Matrix4, type Mesh, MeshBasicMaterial, PerspectiveCamera } from 'three/webgpu';
import { Grid } from '../../../commun/tile.ts';
import { CALM } from '../../../commun/weather.ts';
import { TUFTS } from '../budget.ts';
import { rows } from '../build/crops.ts';
import { Ground } from '../build/ground.ts';
import { VIEWS } from '../build/views.ts';
import { frame } from '../camera.ts';
import { U, setAir } from './materials.ts';
import { RING, createTufts, plantsOf } from './tufts.ts';

const T = Date.UTC(2026, 6, 1), flat = new Ground(new Grid(939_000, 6_309_000, 20, 51, new Float32Array(51 * 51).fill(300)));
/** Nothing but one crop, 300 m wide: no real field asks for more. */
const field = (code: string) => rows(flat, [{ code, axis: 20, rings: [[[300, -700], [600, -700], [600, -400], [300, -400]]] }]);

test('the tufts of the same rows are always the same, stand on them, and no two stretches of a row show the same ones', () => {
  for (const code of ['LAV', 'PME']) for (const cell of field(code)) {
    const [near, far] = plantsOf(cell);
    assert.deepEqual(plantsOf(cell), [near, far]);
    assert.ok(near.length > 1.5 * far.length && far.length > 0);
    for (let i = 0; i < near.length; i += 8) {
      const { x, z, half } = cell.cell;
      assert.ok(Math.abs(near[i] - x) < half + 3 && Math.abs(near[i + 2] - z) < half + 3 && Math.abs(near[i + 1] - 300) < 0.2, `${near.slice(i, i + 3)}`);
    }
    assert.ok(new Set(Array.from({ length: near.length / 8 }, (_, i) => near[i * 8 + 3].toFixed(6))).size > near.length / 8 * 0.95, 'the same heights come back');
  }
  for (const cell of field('BTH')) assert.deepEqual(plantsOf(cell).map(plants => plants.length), [0, 0], 'the wheat keeps its ridges, without tufts');
});

test('the tufts keep to what TUFTS allows, wherever the view is over a crop without an end, and reach as far as RING says', () => {
  const shown: string[] = [];
  for (const code of ['LAV', 'PME']) {
    const beds = field(code).map(data => ({ data, dx: 0, dz: 0 })), { group, show, dispose } = createTufts(new MeshBasicMaterial());
    for (const [width, height] of [...VIEWS.phone, ...VIEWS.desktop]) for (const up of [1.5, 4, 9, 20]) for (const down of [0, 0.35, 0.9]) for (const turn of [0, 0.8]) {
      const camera = new PerspectiveCamera(60, 1, 1, 90_000); frame(camera, width, height);
      camera.position.set(450, 300 + up, -550); camera.rotation.set(-down, turn, 0, 'YXZ'); camera.updateMatrixWorld();
      show(() => beds, camera, new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)), true, true);
      const meshes = (group.children as Mesh[]).filter(mesh => mesh.visible), triangles = meshes.reduce((sum, { geometry, count }) => sum + geometry.index!.count / 3 * count, 0);
      assert.ok(triangles <= TUFTS.triangles && meshes.length <= TUFTS.drawCalls, `${code}, ${width} × ${height}, ${up} m up: ${triangles} triangles, ${meshes.length} calls`);
      const [near] = meshes, roots = near.geometry.getAttribute('root').array, last = (near.count - 1) * 4, reach = Math.hypot(roots[last] - 450, roots[last + 1] - 300 - up, roots[last + 2] + 550);
      if (!down && up < 9) assert.ok(reach > RING.near - RING.fade, `${code}, ${width} × ${height}: the last tuft is ${reach} m away`);
      shown.push(`${code} ${width}x${height} up ${up} down ${down}: ${triangles}`);
    }
    dispose();
  }
  const most = shown.reduce((a, b) => (Number(a.split(': ')[1]) > Number(b.split(': ')[1]) ? a : b));
  console.log(`tufts: at most ${most} triangles`);
});

/** Each field of gusts by what it is, and its share: what the picture depends on, whatever slot holds it. */
const gusts = () => new Map([0, 1].map(k => [[...U.waves[k].value.toArray(), ...U.rolls[k].value.toArray()].map(v => (v + 1).toFixed(5)).join(' '), U.share.value.getComponent(k)]));
test('a wind that turns never makes the gusts jump: only their shares change, little by little', () => {
  let before = gusts();
  for (let windFrom = 0; windFrom <= 720; windFrom += 0.5) {
    setAir(T, { ...CALM, windFrom: windFrom % 360, windSpeed: 20 }, 0);
    const now = gusts();
    if (windFrom) for (const key of new Set([...before.keys(), ...now.keys()])) assert.ok(Math.abs((now.get(key) ?? 0) - (before.get(key) ?? 0)) < 0.03, `${windFrom}°`);
    before = now;
  }
});
test('the gusts go on without a jump, and the same ones do not come back within a quarter of an hour', () => {
  const at = (seconds: number) => { setAir(T + seconds * 1000, { ...CALM, windFrom: 290, windSpeed: 20 }, 0); return U.rolls.flatMap(u => u.value.toArray()); };
  const apart = (a: number[], b: number[]) => Math.max(...a.map((v, i) => { const d = Math.abs(v - b[i]); return Math.min(d, 1 - d); })), start = at(0); // a picture repeats every whole number
  for (let s = 0; s < 4000; s += 7.3) assert.ok(apart(at(s), at(s + 1 / 60)) < 0.002, `${s} s`);
  for (let s = 5; s < 900; s += 0.25) assert.ok(apart(start, at(s)) > 0.02, `the same gusts after ${s} s`);
});
