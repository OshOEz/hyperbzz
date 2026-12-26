// Rigs a rigid neutral-pose GLB with our own skeleton. Usage: see README.md.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { prune } from '@gltf-transform/functions';

const HERE = import.meta.dirname, OUT = join(HERE, 'site/modeles');

// L is the bee's own left, +x; the bee faces +z.
export const PARENT = {
  pelvis: null, torso: 'pelvis', head: 'torso', abdomen: 'pelvis',
  upperArmL: 'torso', foreArmL: 'upperArmL', upperArmR: 'torso', foreArmR: 'upperArmR',
  thighL: 'pelvis', shinL: 'thighL', footL: 'shinL', thighR: 'pelvis', shinR: 'thighR', footR: 'shinR',
  antennaL: 'head', antennaR: 'head',
  shoulderL: 'torso', shoulderR: 'torso', // armour plates: only a model whose JSON places them has these two
};
const BONES = Object.keys(PARENT);
/** Which bones may move a shell of each kind. A shell never receives weight from another limb. With --rigide, a shell may also name one bone. */
const CHAINS = {
  torso: ['pelvis', 'torso'], head: ['head'], abdomen: ['abdomen'],
  armL: ['upperArmL', 'foreArmL'], armR: ['upperArmR', 'foreArmR'],
  legL: ['thighL', 'shinL', 'footL'], legR: ['thighR', 'shinR', 'footR'],
  antennaL: ['antennaL'], antennaR: ['antennaR'],
};

const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), dist = (a, b) => Math.hypot(...sub(a, b));
const unit = (a) => a.map((v) => v / (Math.hypot(...a) || 1)), mean = (pts) => [0, 1, 2].map((k) => pts.reduce((s, p) => s + p[k], 0) / pts.length);
const box = (pts) => ({ lo: [0, 1, 2].map((k) => pts.reduce((m, p) => Math.min(m, p[k]), Infinity)), hi: [0, 1, 2].map((k) => pts.reduce((m, p) => Math.max(m, p[k]), -Infinity)) });
const middle = (pts) => { const { lo, hi } = box(pts); return lerp(lo, hi, 0.5); };
const smoothstep = (x) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const round = (value) => JSON.parse(JSON.stringify(value, (_, v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v)));

/** Welds UV seams, then splits the surface into its connected shells, biggest first. */
export function findShells(points, indices) {
  const ids = new Map(), weld = points.map((p) => {
    const key = p.map((v) => Math.round(v * 5000)).join();
    if (!ids.has(key)) ids.set(key, ids.size);
    return ids.get(key);
  });
  const up = [...Array(ids.size).keys()], find = (a) => { while (up[a] !== a) a = up[a] = up[up[a]]; return a; };
  const near = up.map(() => new Set());
  for (let i = 0; i < indices.length; i += 3) for (let k = 0; k < 3; k++) {
    const a = weld[indices[i + k]], b = weld[indices[i + (k + 1) % 3]];
    up[find(a)] = find(b); near[a].add(b); near[b].add(a);
  }
  const groups = Map.groupBy(points.keys(), (i) => find(weld[i]));
  return { weld, near, shells: [...groups.values()].sort((a, b) => b.length - a.length) };
}

/** Names each shell from its place: the bee is symmetric, upright, arms apart. */
export function nameShells(points, shells) {
  const boxes = shells.map((s) => { const b = box(s.map((i) => points[i])); return { ...b, c: lerp(b.lo, b.hi, 0.5), size: Math.hypot(...sub(b.hi, b.lo)) }; });
  const all = box(points), tall = all.hi[1] - all.lo[1];
  const big = boxes.filter((b) => Math.abs(b.c[0]) < 0.02 * tall && b.size > 0.25 * tall);
  const head = big.toSorted((a, b) => b.c[1] - a.c[1])[0];
  const torso = big.filter((b) => b !== head).toSorted((a, b) => b.hi[1] - a.hi[1])[0];
  if (!head || !torso) throw new Error('corps d’un seul tenant : écrire articulations/<modèle>.json à la main, puis lancer avec --fusionne');
  return boxes.map((b) => {
    const side = b.c[0] > 0 ? 'L' : 'R', central = Math.abs(b.c[0]) < 0.02 * tall;
    if (b === head) return 'head';
    if (b === torso) return 'torso';
    if (b.lo[1] < all.lo[1] + 0.03 * tall) return `leg${side}`;
    if (b.c[1] < head.hi[1] && b.c.every((v, k) => v > head.lo[k] && v < head.hi[k] + (k === 2 ? 0.05 : 0))) return 'head'; // eyes, mouth
    if (b.hi[1] > head.hi[1]) return `antenna${side}`;
    return central ? 'abdomen' : `arm${side}`;
  });
}

/** First guess of every joint. Fractions were tuned on three upright toys: check the picture, then edit the JSON. */
export function proposeJoints(points, indices, shells, names) {
  // Points are added along every edge: a low-poly limb has too few vertices for thin slices.
  const kind = [], cloud = {};
  shells.forEach((shell, s) => { for (const v of shell) kind[v] = names[s]; });
  for (let i = 0; i < indices.length; i++) {
    const a = points[indices[i]], b = points[indices[i % 3 === 2 ? i - 2 : i + 1]];
    (cloud[kind[indices[i]]] ??= []).push(...[0, 0.25, 0.5, 0.75].map((t) => lerp(a, b, t)));
  }
  const of = (name) => cloud[name] ?? [];
  const need = (name) => { const pts = of(name); if (!pts.length) throw new Error(`aucune coquille reconnue pour « ${name} »`); return pts; };
  const joints = {}, ends = {}, blend = {}, radius = {};
  const torso = box(need('torso')), head = box(need('head').filter((p) => p[1] > 0)), tall = torso.hi[1] - torso.lo[1];
  const slice = (pts, axis, from, to) => pts.filter((p) => { const v = typeof axis === 'number' ? p[axis] : dot(p, axis); return v >= from && v <= to; });
  const atHeight = (y) => middle(slice(need('torso'), 1, y - 0.08 * tall, y + 0.08 * tall));
  joints.pelvis = [0, torso.lo[1] + 0.22 * tall, atHeight(torso.lo[1] + 0.22 * tall)[2]];
  joints.torso = [0, torso.lo[1] + 0.42 * tall, atHeight(torso.lo[1] + 0.42 * tall)[2]];
  joints.head = [0, (torso.hi[1] + head.lo[1]) / 2, atHeight(torso.hi[1] - 0.08 * tall)[2]];
  ends.head = [0, head.hi[1], (head.lo[2] + head.hi[2]) / 2];
  blend.torso = 0.22 * tall;
  radius.head = (head.hi[0] - head.lo[0]) / 2; radius.torso = radius.pelvis = (torso.hi[0] - torso.lo[0]) / 2;

  for (const side of ['L', 'R']) {
    const arm = need(`arm${side}`), byNeck = arm.toSorted((a, b) => dist(a, joints.head) - dist(b, joints.head));
    const root = mean(byNeck.slice(0, arm.length * 0.1)), tip = mean(arm.toSorted((a, b) => dist(b, root) - dist(a, root)).slice(0, arm.length * 0.04));
    const axis = unit(sub(tip, root)), from = Math.min(...arm.map((p) => dot(p, axis))), long = Math.max(...arm.map((p) => dot(p, axis))) - from;
    const cut = (t) => slice(arm, axis, from + (t - 0.05) * long, from + (t + 0.05) * long);
    joints[`upperArm${side}`] = middle(cut(0.17));
    joints[`foreArm${side}`] = middle(cut(0.42));
    ends[`foreArm${side}`] = middle(cut(0.84));
    const b = box(cut(0.42));
    blend[`foreArm${side}`] = 0.45 * (b.hi[2] - b.lo[2]);
    radius[`upperArm${side}`] = radius[`foreArm${side}`] = (b.hi[2] - b.lo[2]) / 2;

    const leg = need(`leg${side}`), l = box(leg), h = l.hi[1] - l.lo[1], at = (t) => middle(slice(leg, 1, l.lo[1] + (t - 0.05) * h, l.lo[1] + (t + 0.05) * h));
    joints[`thigh${side}`] = at(0.8);
    joints[`shin${side}`] = at(0.52);
    joints[`foot${side}`] = [at(0.45)[0], l.lo[1] + 0.27 * h, at(0.45)[2]];
    ends[`foot${side}`] = [(l.lo[0] + l.hi[0]) / 2, joints[`foot${side}`][1], l.hi[2]];
    blend[`shin${side}`] = 0.165 * h;
    blend[`foot${side}`] = 0.13 * h;
    radius[`thigh${side}`] = radius[`shin${side}`] = radius[`foot${side}`] = 0.3 * (l.hi[0] - l.lo[0]);
    radius[`antenna${side}`] = 0.02;

    const antenna = of(`antenna${side}`).toSorted((a, b) => a[1] - b[1]);
    if (antenna.length) { joints[`antenna${side}`] = mean(antenna.slice(0, antenna.length * 0.08)); ends[`antenna${side}`] = mean(antenna.slice(-antenna.length * 0.4)); }
  }
  // Left and right are averaged through the mirror plane.
  for (const set of [joints, ends]) for (const name of Object.keys(set)) if (name.endsWith('L')) {
    const other = `${name.slice(0, -1)}R`, a = set[name], b = set[other], m = [(a[0] - b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
    set[name] = m; set[other] = [-m[0], m[1], m[2]];
  }
  const abdomen = of('abdomen');
  if (abdomen.length) {
    const near = abdomen.toSorted((a, b) => dist(a, joints.torso) - dist(b, joints.torso)), start = mean(near.slice(0, near.length * 0.08));
    joints.abdomen = [0, start[1], start[2]];
    ends.abdomen = mean(near.slice(-near.length * 0.05)).with(0, 0);
    const b = box(abdomen);
    radius.abdomen = (b.hi[0] - b.lo[0]) / 2;
  }
  const foot = box(need('legL').filter((p) => p[1] < joints.footL[1])), hand = middle(need('armR').filter((p) => dist(p, ends.foreArmR) < 0.06));
  const back = Math.min(...slice(need('torso'), 1, torso.lo[1] + 0.6 * tall, torso.lo[1] + 0.85 * tall).map((p) => p[2]));
  const footAnchor = (sign) => ({ position: [sign * (foot.lo[0] + foot.hi[0]) / 2, foot.lo[1], (foot.lo[2] + foot.hi[2]) / 2], size: [foot.hi[0] - foot.lo[0], joints.shinL[1], foot.hi[2] - foot.lo[2]], ankle: joints.footL[2] - (foot.lo[2] + foot.hi[2]) / 2 });
  const anchors = {
    head: { bone: 'head', position: ends.head, size: [head.hi[0] - head.lo[0], head.hi[1] - head.lo[1], head.hi[2] - head.lo[2]] },
    handR: { bone: 'foreArmR', position: hand },
    footL: { bone: 'footL', ...footAnchor(1) }, footR: { bone: 'footR', ...footAnchor(-1) },
    back: { bone: 'torso', position: [0, torso.lo[1] + 0.72 * tall, back] },
  };
  return round({ joints, ends, blend, radius, anchors });
}

const next = (bone) => Object.keys(PARENT).find((b) => PARENT[b] === bone && !['head', 'abdomen'].includes(b));

/** Along one limb: the bone after each joint takes over across the plane that cuts the joint in half. */
export function chainWeights(point, chain, { joints, ends, blend, normals }) {
  const weights = [1];
  for (let i = 1; i < chain.length; i++) {
    const joint = joints[chain[i]], before = unit(sub(joint, joints[chain[i - 1]]));
    const after = unit(sub(ends[chain[i]] ?? joints[chain[i + 1] ?? next(chain[i])] ?? joints.head, joint));
    // The ankle turns by 90 degrees: a tilted plane would cut the heel, so it stays level with the ground.
    const normal = normals?.[chain[i]] ? unit(normals[chain[i]]) : chain[i].startsWith('foot') ? [0, -1, 0] : unit(before.map((v, k) => v + after[k]));
    const taken = smoothstep(dot(sub(point, joint), normal) / (2 * blend[chain[i]]) + 0.5);
    weights[i] = weights[i - 1] * taken;
    weights[i - 1] *= 1 - taken;
  }
  return Object.fromEntries(chain.map((bone, i) => [bone, weights[i]]));
}

/**
 * Cuts limbs out of a skin in one piece. Each cut spreads over the surface from its `seed`, never past its `plane` (point, normal)
 * nor into its `sphere` (centre, radius), nor over an earlier cut; `limb` is a kind of shell, a bone or a list of bones; within `blend` of that limit the weight is shared with the body.
 */
export function cutLimbs(points, weld, near, cuts, perVertex, setup) {
  const first = [], owned = new Set();
  weld.forEach((w, i) => { first[w] ??= points[i]; });
  for (const { limb, seed, plane, sphere, blend } of cuts) {
    const chain = (Array.isArray(limb) ? limb : CHAINS[limb] ?? [limb]).filter((b) => setup.joints[b]), normal = plane && unit(plane.slice(3));
    if (!chain.length) throw new Error(`découpe inconnue : ${limb}`);
    const depth = (p) => (plane ? dot(sub(p, plane.slice(0, 3)), normal) : dist(p, sphere.slice(0, 3)) - sphere[3]);
    const start = first.reduce((best, p, w) => (dist(p, seed) < dist(first[best], seed) ? w : best), 0), reached = new Set([start]);
    for (const w of reached) for (const n of near[w]) if (!owned.has(n) && depth(first[n]) > -blend) reached.add(n);
    weld.forEach((w, v) => {
      if (!reached.has(w)) return;
      const taken = smoothstep(depth(points[v]) / (2 * blend) + 0.5), mixed = Object.fromEntries(Object.entries(perVertex[v]).map(([b, x]) => [b, x * (1 - taken)]));
      for (const [b, x] of Object.entries(chainWeights(points[v], chain, setup))) mixed[b] = (mixed[b] ?? 0) + x * taken;
      perVertex[v] = mixed;
      if (taken > 0.5) owned.add(w);
    });
  }
}

const toSegment = (p, a, b) => { const ab = sub(b, a), t = Math.min(1, Math.max(0, dot(sub(p, a), ab) / (dot(ab, ab) || 1))); return dist(p, lerp(a, b, t)); };

/** For a body in one piece: nearest bone segment (in bone thicknesses), then averaging over neighbouring vertices. */
// shortcut: the blend width follows the mesh density, move to geodesic distances if a fused model is ever chosen.
function fusedWeights(points, weld, near, { joints, ends, radius }, passes = 6) {
  const bones = BONES.filter((b) => joints[b]), count = near.length, first = [];
  weld.forEach((w, i) => { first[w] ??= points[i]; });
  const end = (b) => ends[b] ?? joints[next(b)] ?? joints[b];
  let weights = first.map((p) => {
    const d = bones.map((b) => toSegment(p, b === 'head' ? lerp(joints[b], end(b), 0.5) : joints[b], end(b)) / radius[b]), best = d.indexOf(Math.min(...d));
    return bones.map((_, i) => (i === best ? 1 : 0));
  });
  for (let pass = 0; pass < passes; pass++) weights = weights.map((w, v) => {
    const others = [...near[v]];
    return w.map((x, b) => 0.5 * x + 0.5 * others.reduce((s, o) => s + weights[o][b], 0) / (others.length || 1));
  });
  assert.equal(weights.length, count);
  return weld.map((w) => Object.fromEntries(bones.map((b, i) => [b, weights[w][i]])));
}

const strongest = (weights) => {
  const kept = Object.entries(weights).filter(([, w]) => w > 1e-3).sort((a, b) => b[1] - a[1]).slice(0, 4), total = kept.reduce((s, [, w]) => s + w, 0);
  return kept.map(([bone, w]) => [bone, w / total]);
};

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
async function shrink(doc) {
  doc.createExtension(EXTTextureWebP).setRequired(true);
  for (const texture of doc.getRoot().listTextures()) texture.setMimeType('image/webp')
    .setImage(await sharp(texture.getImage()).resize(1024, 1024, { fit: 'inside', withoutEnlargement: true }).keepXmp().webp({ quality: 85 }).toBuffer());
  for (const material of doc.getRoot().listMaterials()) material.setDoubleSided(false); // the shells are closed
}

async function rig(file, { fused, redo, rigid }) {
  const id = basename(file, '.glb'), doc = await io.read(file), root = doc.getRoot();
  await shrink(doc);
  if (root.listSkins().length) { // Meshy's own rig belongs to Meshy: its lighter copy stays in bruts/, never in site/
    for (const mesh of root.listMeshes()) for (const prim of mesh.listPrimitives()) prim.setAttribute('TANGENT', null);
    await doc.transform(prune({ keepExtras: true, keepLeaves: true }));
    await io.write(join(HERE, 'bruts', `allege-${id}.glb`), doc);
    return console.log(`${id} : déjà squeletté, copie allégée dans bruts/ (à ne pas publier)`);
  }
  const prims = root.listMeshes().flatMap((m) => m.listPrimitives());
  if (prims.length !== 1) throw new Error(`${id} : une seule primitive attendue, ${prims.length} trouvées`);
  const [prim] = prims, position = prim.getAttribute('POSITION'), array = Float32Array.from(position.getArray());
  const ground = position.getMin([])[1];
  for (let i = 1; i < array.length; i += 3) array[i] -= ground; // feet at y = 0
  position.setArray(array);
  const points = Array.from({ length: array.length / 3 }, (_, i) => [...array.subarray(3 * i, 3 * i + 3)]);
  const { weld, near, shells } = findShells(points, [...prim.getIndices().getArray()]);

  const config = join(HERE, 'articulations', `${id}.json`);
  if (redo || !(await access(config).then(() => true, () => false))) {
    const names = nameShells(points, shells), found = proposeJoints(points, prim.getIndices().getArray(), shells, names);
    await mkdir(join(HERE, 'articulations'), { recursive: true });
    const lines = (o) => `{\n${Object.entries(o).map(([k, v]) => `    "${k}": ${JSON.stringify(v)}`).join(',\n')}\n  }`;
    await writeFile(config, `{\n${Object.entries({ ...found, shells: names }).map(([k, v]) => `  "${k}": ${Array.isArray(v) ? JSON.stringify(v) : lines(v)}`).join(',\n')}\n}\n`);
    console.log(`${id} : articulations proposées dans ${config}`);
  }
  const setup = JSON.parse(await readFile(config, 'utf8')), { joints } = setup;
  if (setup.doubleSided) for (const material of root.listMaterials()) material.setDoubleSided(true); // a shell left open by the generator
  // Optional hand correction: moves whole shells, such as a stinger generated away from the body.
  for (const [name, move] of Object.entries(setup.shift ?? {})) shells.forEach((shell, s) => {
    if (setup.shells[s] === name) for (const v of shell) { points[v] = points[v].map((x, k) => x + move[k]); array.set(points[v], 3 * v); }
  });
  position.setArray(array);
  const unknown = fused ? [] : (setup.shells ?? []).filter((name) => !CHAINS[name] && !(rigid && joints[name]));
  if (unknown.length) throw new Error(`${id} : coquilles inconnues : ${[...new Set(unknown)].join(', ')}${rigid ? '' : ' (--rigide accepte un nom d’os)'}`);
  let perVertex;
  if (fused) perVertex = fusedWeights(points, weld, near, setup);
  else {
    if (setup.shells?.length !== shells.length) throw new Error(`${id} : ${shells.length} coquilles dans le modèle, ${setup.shells?.length} dans le JSON (relancer avec --proposer)`);
    perVertex = [];
    shells.forEach((shell, s) => { for (const v of shell) perVertex[v] = chainWeights(points[v], (CHAINS[setup.shells[s]] ?? [setup.shells[s]]).filter((b) => joints[b]), setup); });
    if (setup.cuts) cutLimbs(points, weld, near, setup.cuts, perVertex, setup);
  }

  const bones = BONES.filter((b) => joints[b]), J = new Uint8Array(points.length * 4), W = new Float32Array(points.length * 4);
  perVertex.forEach((weights, v) => strongest(weights).forEach(([bone, w], k) => { J[4 * v + k] = bones.indexOf(bone); W[4 * v + k] = w; }));
  const buffer = root.listBuffers()[0], accessor = (type, data) => doc.createAccessor().setType(type).setArray(data).setBuffer(buffer);
  prim.setAttribute('JOINTS_0', accessor('VEC4', J)).setAttribute('WEIGHTS_0', accessor('VEC4', W));
  const nodes = {}, skin = doc.createSkin('bee');
  for (const bone of bones) {
    const parent = PARENT[bone];
    nodes[bone] = doc.createNode(bone).setTranslation(parent ? sub(joints[bone], joints[parent]) : joints[bone]);
    if (parent) nodes[parent].addChild(nodes[bone]);
    skin.addJoint(nodes[bone]);
  }
  skin.setSkeleton(nodes.pelvis).setInverseBindMatrices(accessor('MAT4', new Float32Array(bones.flatMap((b) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...joints[b].map((v) => -v), 1]))));
  root.listNodes().find((n) => n.getMesh()).setSkin(skin);
  root.listScenes()[0].addChild(nodes.pelvis);
  root.getAsset().extras = { ...root.getAsset().extras, note: 'Mesh and texture generated with Meshy (AI); skeleton and weights made by Hyperbzz' };
  await doc.transform(prune({ keepExtras: true }));
  // A fused result is only a comparison: it stays out of the published folder.
  await io.write(fused ? join(HERE, 'bruts', `fusionne-${id}.glb`) : join(OUT, `${id}.glb`), doc);
  if (!fused) await writeFile(join(OUT, `${id}.json`), JSON.stringify({ joints: setup.joints, ends: setup.ends, anchors: setup.anchors, shells: setup.shells, scale: setup.scale, limits: setup.limits, follow: setup.follow, glow: setup.glow, finitions: setup.finitions }));
  const split = perVertex.filter((w) => strongest(w).length > 1).length;
  console.log(`${id} : ${bones.length} os, ${points.length} sommets dont ${split} partagés entre plusieurs os, ${shells.length} coquilles`);
}

function selfTest() {
  const setup = { joints: { upperArmL: [0, 0, 0], foreArmL: [1, 0, 0] }, ends: { foreArmL: [2, 0, 0] }, blend: { foreArmL: 0.1 } }, chain = CHAINS.armL;
  assert.deepEqual(chainWeights([0.5, 0.3, 0], chain, setup), { upperArmL: 1, foreArmL: 0 });
  assert.deepEqual(chainWeights([1, 0.3, 0], chain, setup), { upperArmL: 0.5, foreArmL: 0.5 });
  assert.deepEqual(chainWeights([1.5, 0, 0], chain, setup), { upperArmL: 0, foreArmL: 1 });
  // Two triangles that only touch through a duplicated (UV seam) edge are one shell; a third one far away is another.
  const pts = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [5, 0, 0], [6, 0, 0], [5, 1, 0]];
  assert.deepEqual(findShells(pts, [0, 1, 2, 3, 4, 5, 6, 7, 8]).shells.map((s) => s.length), [6, 3]);
  // A strip along x whose far half belongs to the arm; a vertex on the right side of the plane but out of reach stays with the body.
  const strip = [[0, 0, 0], [1, 0, 0], [2, 0, 0], [3, 0, 0], [3, 5, 0]], got = strip.map(() => ({ torso: 1 }));
  cutLimbs(strip, [0, 1, 2, 3, 4], [[1], [0, 2], [1, 3], [2], []].map((n) => new Set(n)), [{ limb: 'foreArmL', seed: [3, 0, 0], plane: [1, 0, 0, 1, 0, 0], blend: 0.5 }], got, setup);
  assert.deepEqual(got.map((w) => w.foreArmL ?? 0), [0, 0.5, 1, 1, 0]);
  console.log('auto-test : ok');
}

const args = process.argv.slice(2), files = args.filter((a) => !a.startsWith('--'));
if (args.includes('--test')) selfTest();
else if (!files.length) console.log('usage : node squeletter.mjs [--proposer] [--fusionne] [--rigide] modele.glb …');
else {
  await mkdir(OUT, { recursive: true });
  for (const file of files) await rig(file, { fused: args.includes('--fusionne'), redo: args.includes('--proposer'), rigid: args.includes('--rigide') });
}
