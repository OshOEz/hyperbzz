import assert from 'node:assert/strict';
import test from 'node:test';
import { DoubleSide, Matrix4, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster, Triangle, Vector3 } from 'three';
import { tileKey } from '../../../commun/tile.ts';
import { stagedAt } from '../acts/act.ts';
import { leafyShapes } from '../build/leafy.ts';
import { treeShapes } from '../build/trees.ts';
import { openViews } from '../build/views.ts';
import { ALONG, follow, origin, rebase } from '../camera.ts';
import { placeAt } from './station.ts';
import { fell } from './tile.ts';
import { SIXTEEN, actsOf, bare } from './village.fake.ts';

const { line, available, builtOf } = openViews('lyon-valensole'), looks = { Poly: treeShapes(), Texture: leafyShapes() }, leaves = new MeshBasicMaterial({ side: DoubleSide });
/** The real trees less than 60 m from a station, as they are drawn. */
function treesAround(s: number, shapes: typeof looks.Poly) {
  const { x, y } = placeAt(line, s, [0, 0, 0]), keys = new Set([-60, 60].flatMap(dx => [-60, 60].map(dy => tileKey(Math.floor((x + dx) / 1000), Math.floor((y + dy) / 1000))))), trees: { mesh: Mesh; faces: Triangle[]; centre: Vector3; radius: number }[] = [];
  rebase(x, y);
  for (const key of keys) if (available.has(key)) {
    const [west, south] = key.split('_').map(km => Number(km) * 1000), { instances } = structuredClone(builtOf(key, 0)); fell({ key, instances });
    for (const { shape, matrices } of instances) if (shape !== 'row' && shape !== 'shade') for (let i = 0; i < matrices.length; i += 16) {
      const at = new Matrix4().fromArray(matrices, i); at.elements[12] += west - origin.x; at.elements[14] += origin.y - south;
      if (Math.hypot(at.elements[12] - x + origin.x, at.elements[14] - origin.y + y) > 60) continue;
      const geometry = shapes[shape][0].clone().applyMatrix4(at), { position } = geometry.toNonIndexed().attributes, corner = (k: number) => new Vector3().fromBufferAttribute(position, k); geometry.computeBoundingSphere();
      trees.push({ mesh: new Mesh(geometry, leaves), faces: Array.from({ length: position.count / 3 }, (_, k) => new Triangle(corner(3 * k), corner(3 * k + 1), corner(3 * k + 2))), centre: geometry.boundingSphere!.center, radius: geometry.boundingSphere!.radius });
    }
  }
  return trees;
}
for (const [look, shapes] of Object.entries(looks)) test(`${look}: in none of the sixteen villages does she go through a tree, nor does one hide her from the view, in any act`, () => {
  const camera = new PerspectiveCamera(60, 390 / 844, 1, 9000), ray = new Raycaster(), near = new Vector3(), found = new Set<string>();
  for (const village of SIXTEEN) {
    const trees = bare(() => treesAround(village.s, shapes));
    for (const [act, cues] of actsOf(village)) {
      delete camera.userData.view; delete camera.userData.aim; delete camera.userData.back;
      for (let i = 0; i <= cues.at(-1)!.at * 60; i++) {
        const { place, view } = stagedAt(cues, i / 60), pose = placeAt(line, village.s, place); follow(camera, pose, i ? 1 / 60 : 0, ALONG, undefined, view, view.back); if (i % 6) continue;
        const her = [-0.5, 0, 0.4].map(up => new Vector3(pose.x - origin.x, pose.z + up, origin.y - pose.y)), says = (what: string) => found.add(`${village.id}, ${act}, ${(i / 60).toFixed(1)} s: ${what}`);
        if (trees.some(({ faces, centre, radius }) => her.some(part => centre.distanceTo(part) < radius + 0.45 && faces.some(face => face.closestPointToPoint(part, near).distanceTo(part) < 0.45)))) says('in a tree');
        if (her.filter(part => { ray.set(camera.position, part.clone().sub(camera.position).normalize()); ray.far = part.distanceTo(camera.position) - 0.3; return ray.intersectObjects(trees.map(({ mesh }) => mesh)).length; }).length > 1) says('behind a tree');
      }
    }
  }
  assert.deepEqual([...found], []);
});
