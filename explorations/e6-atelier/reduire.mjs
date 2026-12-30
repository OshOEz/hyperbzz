// Takes triangles off a building that batiment.mjs has finished: node reduire.mjs <in.glb> <out.glb> --triangles 1500
// Its pictures stay as they are, byte for byte: only corners go, those that change its shape, its smooth normals, its UVs and its `_AO` the least. For a slight cut: from the dense model, batiment.mjs bakes anew.
import { parseArgs } from 'node:util';
import { NodeIO, VertexLayout } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { compactPrimitive } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';

const { values, positionals: [input, output] } = parseArgs({ allowPositionals: true, options: { triangles: { type: 'string' } } }), triangles = Number(values.triangles);
if (!output || !(triangles > 0)) throw new Error('arguments : voir le début du fichier');
await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE), doc = await io.read(input), prims = doc.getRoot().listMeshes().flatMap((mesh) => mesh.listPrimitives());
if (prims.length !== 1) throw new Error(`${prims.length} primitives, une seule attendue`);
const [prim] = prims, position = prim.getAttribute('POSITION'), watched = ['NORMAL', 'TEXCOORD_0', '_AO'].map((name) => prim.getAttribute(name)), before = prim.getIndices().getCount() / 3;
const looks = new Float32Array(Array.from({ length: position.getCount() }, (_, i) => watched.flatMap((attribute) => attribute.getElement(i, []))).flat());
const [kept, error] = MeshoptSimplifier.simplifyWithAttributes(new Uint32Array(prim.getIndices().getArray()), new Float32Array(position.getArray()), 3, looks, 6, [0.3, 0.3, 0.3, 1, 1, 0.2], null, triangles * 3, 1);
if (kept.length / 3 > triangles) throw new Error(`${kept.length / 3} triangles, ${triangles} au plus`);
prim.getIndices().setArray(new Uint16Array(kept));
compactPrimitive(prim);
await io.write(output, doc);
console.log(`${output} : ${before} -> ${kept.length / 3} triangles, écart ${(100 * error).toFixed(1)} % de sa taille`);
