// Widens the ledge of a tower where the bee lands, before batiment.mjs; after it for beffroi, and for granit, lanterne (estuaire) balcon (bocage) and garde-corps (craie), whose ledge must hold the yellow zone, 1.8 m wide, and show it.  node replat.mjs estuaire|bocage|beffroi|granit|lanterne|balcon|garde-corps <in.glb> <out.glb>
import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const [which, input, output] = process.argv.slice(2), io = new NodeIO().setVertexLayout('separate').registerExtensions(ALL_EXTENSIONS), doc = await io.read(input), p = doc.getRoot().listMeshes()[0].listPrimitives()[0].getAttribute('POSITION');
const min = p.getMin([]), max = p.getMax([]), k = ({ beffroi: 20.56, granit: 12, 'garde-corps': 14 }[which] ?? 15) / (max[1] - min[1]), mid = [0, 2].map((j) => (min[j] + max[j]) / 2); let moved = 0; // metres, for a tower 15 m high, or that of the belfry
for (let i = 0; i < p.getCount(); i++) {
  const v = p.getElement(i, []), x = (v[0] - mid[0]) * k, y = (v[1] - min[1]) * k, z = (v[2] - mid[1]) * k, r = Math.max(Math.abs(x), Math.abs(z));
  let to = [x, z];
  if (which === 'estuaire' && y > 10.9 && r < 2.1) { const s = y > 11.1 ? 0.85 : r < 1.6 ? 0.85 : 0.85 + 0.15 * (r - 1.6) / 0.5; to = [x * s, z * s]; } // the lantern gets narrower, the floor follows
  if (which === 'bocage' && y < 10.6 && z > 2.36) to = [x, 2.36 + (z - 2.36) * 1.2]; // the balcony goes further out
  if (which === 'beffroi' && y > 9.7 && y < 12.95 && z < -1.85) to = [x, z - 0.7 * Math.min(1, (y - 9.7) / 0.8)]; // one side of the gallery, behind the village, goes further out on its corbels
  if (which === 'granit' && y > 9.2 && Math.hypot(x + 2.65, z) < 2) to = [x, z - 0.7]; // the dome stands further back: the gallery is wide in front of it
  if (which === 'lanterne' && y > 10.9 && r < 1.75) to = [x, z - 0.9]; // the same for the lantern
  if (which === 'balcon' && y < 10.6 && z > 2.36) to = [x, 2.36 + (z - 2.36) * 1.7]; // further out again
  const up = which === 'garde-corps' && y > 12.4 ? 12.28 + (y - 12.28) * 0.6 : which === 'balcon' && y > 9.1 && y < 10.33 && (z > 2.36 || z > 2.15 && Math.abs(x - 1) > 1.4 && Math.abs(x - 1) < 1.95) ? 9.1 + (y - 9.1) * 0.5 : y; // a railing 1 m high, that no more hides her
  if (to[0] !== x || to[1] !== z || up !== y) { moved++; p.setElement(i, [to[0] / k + mid[0], up === y ? v[1] : up / k + min[1], to[1] / k + mid[1]]); }
}
console.log(`${moved} sommets déplacés`); await io.write(output, doc);
