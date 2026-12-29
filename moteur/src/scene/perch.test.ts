import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { BufferAttribute, BufferGeometry, DoubleSide, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { spotAt, type Decor } from '../../../commun/decor.ts';
import { STANDS } from '../acts/act.ts';
import { DECORS, yawAt } from '../build/decor.ts';
import { STYLES } from '../build/styles.ts';
import { VIEWS } from '../build/views.ts';
import { ALONG, follow, frame, LIFT, origin, rebase } from '../camera.ts';
import { overPerch } from '../free/around.ts';
import { landing, rising } from '../free/glide.ts';
import { perchOf } from './perch.ts';

/** The triangles of a model, as its file has them. */
function shapeOf(file: string): BufferGeometry {
  const bytes = readFileSync(new URL(`../../public/modeles/${file}`, import.meta.url)), length = bytes.readUInt32LE(12), { meshes: [{ primitives: [{ attributes, indices }] }], accessors, bufferViews } = JSON.parse(bytes.toString('utf8', 20, 20 + length));
  const cut = (index: number, width: number) => { const { bufferView, byteOffset = 0, count } = accessors[index], from = bytes.byteOffset + 28 + length + (bufferViews[bufferView].byteOffset ?? 0) + byteOffset; return bytes.buffer.slice(from, from + count * width) as ArrayBuffer; };
  return new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(cut(attributes.POSITION, 12)), 3)).setIndex(new BufferAttribute(accessors[indices].componentType === 5125 ? new Uint32Array(cut(indices, 4)) : new Uint16Array(cut(indices, 2)), 1));
}
/** The buildings of a village where the game stands them, around the floating origin. */
function builtOf(decor: Decor): Mesh[] {
  rebase(decor.x, decor.y);
  return decor.pieces.map(({ name, at, turn, scale = 1, up = 0 }) => {
    const mesh = new Mesh(shapeOf(STYLES[decor.style].pieces[name].file), new MeshBasicMaterial({ side: DoubleSide })), [x, y] = spotAt(decor, at);
    mesh.position.set(x - origin.x, decor.land!.z + up, origin.y - y); mesh.rotation.y = yawAt(decor, turn); mesh.scale.set(...(typeof scale === 'number' ? [scale, scale, scale] as const : scale));
    mesh.updateMatrixWorld(true);
    return mesh;
  });
}
const DOWN = new Vector3(0, -1, 0), ray = new Raycaster();
/** Altitudes of what a vertical line meets, from `high` metres above a point down to `low` under it, counted from that point. */
const under = (built: Mesh[], { x, y, z }: Vector3, high: number, low: number): number[] => { ray.set(new Vector3(x, y + high, z), DOWN); ray.far = high + low; return ray.intersectObjects(built, false).map(({ point }) => point.y - y); };
const perches = DECORS.map(decor => ({ decor, name: decor.style, perch: perchOf(decor)! }));

test('every village of ours has a ledge on its tower: note it in styles.ts, see the skill creer-village', () => {
  assert.deepEqual(perches.filter(({ perch }) => !perch).map(({ name }) => name), []);
});

for (const { decor, name, perch } of perches) if (perch) test(`${name}: she stands on her ledge, takes off and comes back through nothing, and is seen with the village`, () => {
  const built = builtOf(decor), { pose, view } = perch, me = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y), feet = me.clone().setY(pose.z - STANDS);
  // Nothing in her body, 80 cm wide, on both ways.
  const around = overPerch(perch), home = { x: me.x, y: me.y, z: me.z }, off = { x: around.off!.x - origin.x, y: around.off!.z, z: origin.y - around.off!.y };
  const flat = new Vector3(off.x - home.x, 0, off.z - home.z).normalize(), aside = new Vector3(-flat.z, 0, flat.x);
  // Flat within 10 cm, 1 m along the void and 80 cm deep, and 1.9 m free above it: a slab that juts out has that, and so has a gallery all around a belfry.
  for (const along of [-0.5, -0.25, 0, 0.25, 0.5]) for (const deep of [-0.4, -0.2, 0, 0.2, 0.4]) {
    const hits = under(built, feet.clone().addScaledVector(aside, along).addScaledVector(flat, deep), 1.9, 0.5);
    assert.ok(hits.length && Math.abs(Math.max(...hits)) < 0.1, `${along} m along, ${deep} m out: ${hits}`);
  }
  for (let i = 0; i <= 50; i++) for (const [way, { x, y, z }] of [['up', rising(home, off, 1.4 * i / 50)], ['back', landing(off, home, off, 1.2 * i / 50)]] as const) for (const side of [-0.4, 0, 0.4]) {
    assert.deepEqual(under(built, new Vector3(x, y, z).addScaledVector(aside, side), 0.9, 0.7), [], `${way}, ${i} of 50, ${side} m aside`);
  }
  // From the view of her arrival nothing hides her, and the middle of the village is in the picture.
  for (const [width, height] of [...VIEWS.phone, ...VIEWS.desktop]) {
    const camera = new PerspectiveCamera(60, 1, 0.1, 90_000);
    frame(camera, width, height); if (height > width) camera.setViewOffset(width, height, 0, LIFT * height, width, height); follow(camera, pose, 0, ALONG, undefined, { turn: view.turn, tilt: view.tilt }, view.back); camera.updateMatrixWorld();
    for (const up of [0.6, 0, -0.5]) { const way = me.clone().setY(me.y + up).sub(camera.position), far = way.length(); ray.set(camera.position, way.normalize()); ray.far = far - 0.25; assert.equal(ray.intersectObjects(built, false).length, 0, `hidden at ${up} m, ${width} × ${height}`); }
    const { x, y, z } = new Vector3(decor.x - origin.x, decor.land!.z + 2, origin.y - decor.y).project(camera);
    assert.ok(z < 1 && Math.abs(x) < 0.9 && Math.abs(y) < 0.95, `the village is at ${x.toFixed(2)}, ${y.toFixed(2)}, ${width} × ${height}`);
  }
});
