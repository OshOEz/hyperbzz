// For the tests and the measures: the bee of the game, dressed by the game's own code, without a browser. It draws nothing.
import { readFileSync } from 'node:fs';
import { Mesh, SkinnedMesh, Texture, Triangle, Vector3 } from 'three';
import info from '../../public/modeles/abeille-r3a-athlete-t3.json' with { type: 'json' };
import { loadBee, type Played, type Rest } from './bee.ts';
import { loader } from './gear.ts';

const at = (url: string) => { const file = readFileSync(new URL(url)); return file.buffer.slice(file.byteOffset, file.byteOffset + file.length) as ArrayBuffer; };

/** `dress` hangs a whole outfit, and waits for it; `pose` puts her at an instant, as `Bee.update`. */
export async function openBee() {
  Object.assign(globalThis, { document: { baseURI: new URL('../../public/', import.meta.url).href } });
  loader.register(parser => {
    const { json } = parser as unknown as { json: { images: { bufferView: number }[] } };
    parser.loadTextureImage = async (_, source) => Object.assign(new Texture(), { userData: { webp: await parser.getDependency('bufferView', json.images[source].bufferView) } });
    return { name: 'no picture here' };
  });
  loader.loadAsync = url => loader.parseAsync(at(url), '');
  const fetched = globalThis.fetch;
  globalThis.fetch = async url => new Response(at(String(url)));
  let prepared = 0;
  const bee = await loadBee(async () => { prepared++; }, false);
  globalThis.fetch = fetched;
  const own = new Set<Mesh>(), body: SkinnedMesh[] = [], wings: Mesh[] = [];
  bee.group.traverse(o => { if (o instanceof Mesh) { own.add(o); if (o instanceof SkinnedMesh) body.push(o); else wings.push(o); } });
  const bones = Object.fromEntries(body[0].skeleton.bones.map(bone => [bone.name, bone]));
  const palms = (['L', 'R'] as const).map(side => { // before any pose: she is still in the one she was drawn in
    const [x, y, z] = info.anchors.handR.position, { pelvis } = info.joints, bone = bones[`foreArm${side}`];
    bone.updateWorldMatrix(true, true);
    return { bone, at: bone.worldToLocal(new Vector3(side === 'L' ? -x : x, y - pelvis[1] - 0.2, z - pelvis[2]).multiplyScalar(1.5)) };
  });
  return {
    bee, body: body[0], wings, bones,
    /** The middle of each hand in the world, her left one first, as `pose` left them. */
    hands: () => palms.map(({ bone, at }) => bone.localToWorld(at.clone())),
    async dress(items: string[]): Promise<void> {
      bee.wear([]); prepared = 0; bee.wear([...items]);
      for (const end = Date.now() + 10_000; prepared < items.length; await new Promise(done => setTimeout(done, 1))) if (Date.now() > end) throw new Error(`${items}: never hung`);
      await new Promise(done => setTimeout(done, 0));
    },
    pose(seconds = 2.025, roll = 0, rest?: Rest, played?: Played): void { bee.update(seconds, 0, roll, 0.3, rest, played); bee.group.updateMatrixWorld(true); },
    /** The meshes of what she wears, as they show. */
    worn(): Mesh[] { const all: Mesh[] = []; bee.group.traverseVisible(o => { if (o instanceof Mesh && !own.has(o)) all.push(o); }); return all; },
  };
}

/** The corners of the triangles of a mesh as `pose` left it, in world axes: nine numbers for each. */
export function triangles(mesh: Mesh): Float32Array {
  const { index, attributes: { position } } = mesh.geometry, points = new Float32Array(position.count * 3), point = new Vector3();
  for (let i = 0; i < position.count; i++) mesh.getVertexPosition(i, point).applyMatrix4(mesh.matrixWorld).toArray(points, i * 3);
  return index ? Float32Array.from({ length: index.count * 3 }, (_, i) => points[index.getX(Math.floor(i / 3)) * 3 + i % 3]) : points;
}

/** Points spread evenly over the surface of a mesh, always the same ones. */
export function samples(corners: Float32Array, count: number): Vector3[] {
  const corner = (i: number) => new Vector3().fromArray(corners, i * 3), areas = Array.from({ length: corners.length / 9 }, (_, i) => corner(i * 3 + 1).sub(corner(i * 3)).cross(corner(i * 3 + 2).sub(corner(i * 3))).length());
  const total = areas.reduce((a, b) => a + b, 0), all: Vector3[] = [];
  let i = 0, sum = areas[0];
  for (let k = 0; k < count; k++) {
    while (sum < (k + 0.5) / count * total && i < areas.length - 1) sum += areas[++i];
    const u = Math.sqrt((k * 0.7548776662) % 1), v = (k * 0.5698402910) % 1; // an even sequence, folded into the triangle
    all.push(corner(i * 3).multiplyScalar(1 - u).addScaledVector(corner(i * 3 + 1), u * (1 - v)).addScaledVector(corner(i * 3 + 2), u * v));
  }
  return all;
}

const [A, B, C] = [new Vector3(), new Vector3(), new Vector3()];
/** How many times a surface goes round a point: 0 outside. It bears holes, and shells that overlap. */
export function winding(corners: Float32Array, point: Vector3): number {
  let sum = 0;
  for (let i = 0; i < corners.length; i += 9) {
    A.fromArray(corners, i).sub(point); B.fromArray(corners, i + 3).sub(point); C.fromArray(corners, i + 6).sub(point);
    const a = A.length(), b = B.length(), c = C.length(), ab = A.dot(B), bc = B.dot(C), ca = C.dot(A);
    sum += Math.atan2(A.dot(B.cross(C)), a * b * c + ab * c + bc * a + ca * b);
  }
  return sum / (2 * Math.PI);
}
const triangle = new Triangle(), nearest = new Vector3();
/** Metres from a point to a surface, negative inside. */
export function depth(corners: Float32Array, point: Vector3): number {
  let least = Infinity;
  for (let i = 0; i < corners.length; i += 9) {
    triangle.a.fromArray(corners, i); triangle.b.fromArray(corners, i + 3); triangle.c.fromArray(corners, i + 6);
    least = Math.min(least, triangle.closestPointToPoint(point, nearest).distanceToSquared(point));
  }
  return Math.sqrt(least) * (winding(corners, point) > 0.5 ? -1 : 1);
}
