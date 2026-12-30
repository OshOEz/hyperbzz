// Widens the ledge of a tower where the bee lands, before batiment.mjs; after it for beffroi.  node replat.mjs estuaire|bocage|beffroi <in.glb> <out.glb>
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const [which, input, output] = process.argv.slice(2), io = new NodeIO().setVertexLayout('separate').registerExtensions(ALL_EXTENSIONS), doc = await io.read(input), p = doc.getRoot().listMeshes()[0].listPrimitives()[0].getAttribute('POSITION');
const min = p.getMin([]), max = p.getMax([]), k = (which === 'beffroi' ? 20.56 : 15) / (max[1] - min[1]), mid = [0, 2].map((j) => (min[j] + max[j]) / 2); let moved = 0; // metres, for a tower 15 m high, or that of the belfry
for (let i = 0; i < p.getCount(); i++) {
  const v = p.getElement(i, []), x = (v[0] - mid[0]) * k, y = (v[1] - min[1]) * k, z = (v[2] - mid[1]) * k, r = Math.max(Math.abs(x), Math.abs(z));
  let to = [x, z];
  if (which === 'estuaire' && y > 10.9 && r < 2.1) { const s = y > 11.1 ? 0.85 : r < 1.6 ? 0.85 : 0.85 + 0.15 * (r - 1.6) / 0.5; to = [x * s, z * s]; } // the lantern gets narrower, the floor follows
  if (which === 'bocage' && y < 10.6 && z > 2.36) to = [x, 2.36 + (z - 2.36) * 1.2]; // the balcony goes further out
  if (which === 'beffroi' && y > 9.7 && y < 12.95 && z < -1.85) to = [x, z - 0.7 * Math.min(1, (y - 9.7) / 0.8)]; // one side of the gallery, behind the village, goes further out on its corbels
  if (to[0] !== x || to[1] !== z) { moved++; p.setElement(i, [to[0] / k + mid[0], v[1], to[1] / k + mid[1]]); }
}
console.log(`${moved} sommets déplacés`); await io.write(output, doc);
