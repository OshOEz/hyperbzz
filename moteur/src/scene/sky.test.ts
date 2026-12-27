import assert from 'node:assert/strict';
import test from 'node:test';
import { DirectionalLight, Frustum, Matrix4, PerspectiveCamera, Vector3 } from 'three';
import { HORIZON } from '../../../commun/sun.ts';
import { CALM, type Weather } from '../../../commun/weather.ts';
import { DROPS, U, aloft, createMaterials, setAir } from './materials.ts';
import { createSky, keyLight, lightning, noShadows, shadowBox } from './sky.ts';

const T = Date.UTC(2026, 0, 10, 12), under = (weather: Partial<Weather>, dt = 0) => setAir(T, { ...CALM, ...weather }, 0, dt);

test('lightning: one slow brightening at a time, eight seconds apart at least', () => {
  const PICTURE = 1 / 60, starts: number[] = [];
  let before = 0;
  for (let s = 0; s < 1800; s += PICTURE) {
    const now = lightning(T / 1000 + s);
    assert.ok(now >= 0 && now <= 1);
    assert.ok(Math.abs(now - before) < 0.05, `${now - before} in one picture at ${s} s`); // no flash: twenty pictures at least from dark to light
    if (now && !before) starts.push(s);
    before = now;
  }
  assert.ok(starts.length > 60, `${starts.length} in half an hour`);
  assert.ok(Math.min(...starts.slice(1).map((s, i) => s - starts[i])) > 8);
});
test('it lights the sky under a storm only, and never for a player who asked for less motion', () => {
  const brightest = (code: number, calm: boolean) => {
    const sky = createSky(createMaterials(), false, calm), camera = new PerspectiveCamera(), bee = new Vector3(0, 0, -5);
    let most = 0;
    for (let s = 0; s < 60; s += 0.25) { under({ code }); sky.setSun(20, 180); sky.update(T + s * 1000, camera, bee); most = Math.max(most, U.flash.value); }
    sky.dispose();
    return most;
  };
  assert.ok(brightest(95, false) > 0.8);
  assert.deepEqual([brightest(95, true), brightest(61, false)], [0, 0]);
});
test('nothing falls from a clear sky; what falls never passes the number the budget counts', () => {
  const falls = (weather: Partial<Weather>) => { under(weather); return [aloft.rain, aloft.snow]; };
  assert.deepEqual(falls({}), [0, 0]);
  const [drizzle] = falls({ precipitation: 0.2 }), [rain, none] = falls({ precipitation: 4 });
  assert.ok(drizzle > 0 && drizzle < rain && none === 0);
  assert.deepEqual(falls({ precipitation: 1, snowfall: 0.7 })[0], 0); // its water is not rain
  assert.ok(falls({ precipitation: 1, snowfall: 0.7 })[1] > DROPS / 2);
  const [wet, white] = falls({ precipitation: 90, snowfall: 20 });
  assert.ok(wet > 0 && wet + white <= DROPS);
});
test('fog comes and goes with the code of the hour, slowly, and at once after a cut', () => {
  under({ code: 45 }); const thick = U.fog.value;
  assert.ok(thick > 0.002); // one sees less than a kilometre or two
  under({ code: 1 }, 0.1); assert.ok(U.fog.value > 0.9 * thick);
  under({ code: 1 }); assert.equal(U.fog.value, 0);
});
test('the snow of the ground, the gusts and the clouds are those of the weather', () => {
  const look = (weather: Partial<Weather>) => { under(weather); return [U.snow.value, U.gustForce.value, aloft.overcast]; };
  const [bare, still, clear] = look({}), [white, windy, grey] = look({ snowDepth: 10, gusts: 60, cloudCover: 100 });
  assert.deepEqual([bare, clear, grey], [0, 0, 1]);
  assert.ok(white > 0.9 && windy > 10 * still);
});
test('the windows light up when the sun has set, not before', () => {
  const sky = createSky(createMaterials(), false, true), at = (elevation: number) => { sky.setSun(elevation, 270); return U.night.value; };
  assert.deepEqual([at(30), at(HORIZON), at(-10)], [0, 0, 1]);
  sky.dispose();
});
test('what the shadow box holds is what the camera of the shadow map sees', () => {
  const sky = createSky(createMaterials(), false, true), camera = new PerspectiveCamera(), bee = new Vector3(120, 300, -80), point = new Vector3(), seen = new Frustum();
  camera.position.set(123, 302, -76); camera.lookAt(bee); camera.updateMatrixWorld();
  for (const [elevation, azimuth] of [[69, 180], [3, 95], [-20, 10], [18, 300]]) {
    sky.setSun(elevation, azimuth); sky.update(T, camera, bee);
    const light = sky.group.children[0] as DirectionalLight, { camera: map } = light.shadow, shadows = noShadows();
    light.updateMatrixWorld(); light.target.updateMatrixWorld(); light.shadow.updateMatrices(light);
    seen.setFromProjectionMatrix(new Matrix4().multiplyMatrices(map.projectionMatrix, map.matrixWorldInverse));
    shadowBox(camera, bee, keyLight(elevation, azimuth), shadows);
    let inside = 0;
    for (let i = 0; i < 4000; i++) {
      point.set((i % 20) * 40 - 400, Math.floor(i / 20) % 10 * 40 - 200, Math.floor(i / 200) * 40 - 400).add(bee);
      assert.equal(shadows.box.containsPoint(point), seen.containsPoint(point), `${elevation}°: ${point.toArray()}`);
      inside += +shadows.box.containsPoint(point);
    }
    assert.ok(inside > 20 && inside < 1000, String(inside));
  }
  sky.dispose();
});
