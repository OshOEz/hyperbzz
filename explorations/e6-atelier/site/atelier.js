// Throwaway model viewer for exploration E6. French strings are inline on purpose: no translation system in a prototype.
import * as THREE from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { finish } from './metal.js';

const $ = (id) => document.getElementById(id);
const stage = $('scene'), RAD = Math.PI / 180, STORE = 'hyperbzz-e6-atelier', GAME_PIXELS = 72;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- settings: shipped defaults < file per model < this device
const isObject = (v) => v && typeof v === 'object' && !Array.isArray(v);
const merge = (...layers) => layers.reduce((all, layer) => {
  for (const [key, value] of Object.entries(layer ?? {})) all[key] = isObject(value) ? merge(isObject(all[key]) ? all[key] : {}, value) : structuredClone(value);
  return all;
}, {});
let local = {};
try { local = JSON.parse(localStorage.getItem(STORE)) ?? {}; } catch { /* storage may be missing: the page works without it */ }
local.modeles ??= {};
local.accessoires ??= {};
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(local)); } catch { /* same */ } };

const state = { model: null, rendu: null, jeu: false, tourner: false, nombre: 1, ancre: 'tete', onglet: 'infos', forcer: false };
let models = [], shipped, settings;

// ---------------------------------------------------------------- scene graph
// bee (turns) > support (centres and scales the file to a 1-unit box) > glTF scene. Wings and anchors are children of `bee`.
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.05, 200);
const bee = new THREE.Group(), support = new THREE.Group(), anchorGroup = new THREE.Group(), crowd = new THREE.Group();
bee.add(support, anchorGroup);
const key = new THREE.DirectionalLight(0xffffff, 2.2), rim = new THREE.DirectionalLight(0xdfe8ff, 1);
key.position.set(2, 3, 4);
rim.position.set(-3, 2, -3);
const marker = new THREE.AxesHelper(0.18);
marker.material.depthTest = false;
marker.renderOrder = 10;
scene.add(bee, crowd, key, rim, new THREE.HemisphereLight(0xffffff, 0xb9a9d8, 0.7));

let renderer, controls;

async function startRenderer() {
  renderer?.setAnimationLoop(null);
  controls?.dispose();
  if (renderer) { renderer.domElement.remove(); renderer.dispose(); }
  cache.clear();
  renderer = new THREE.WebGPURenderer({ antialias: true, forceWebGL: state.forcer });
  await renderer.init(); // falls back to WebGL 2 by itself when WebGPU is missing
  renderer.toneMapping = THREE.NeutralToneMapping; // keeps the painted hues
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  stage.prepend(renderer.domElement);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.minDistance = 0.8;
  controls.maxDistance = 60;
  resize();
  const engine = renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL 2';
  $('moteur').textContent = engine;
  $('capacites').textContent = `Moteur actif : ${engine}. Dans cette page, WebGPU est ${navigator.gpu ? 'proposé' : 'absent'} et WebAssembly est ${wasmWorks() ? 'autorisé' : 'refusé'} ; la page marche sans l'un et sans l'autre.`;
  renderer.setAnimationLoop(frame);
}

function wasmWorks() {
  try { return !!new WebAssembly.Module(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0])); } catch { return false; }
}

function resize() {
  const { clientWidth: w, clientHeight: h } = stage;
  if (!renderer || !w || !h) return;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  if (state.jeu) frameCamera();
}

const VIEWS = { face: 0, 'trois-quarts': 35, profil: 90, dos: 180 };
function frameCamera(view) {
  const tan = Math.tan(camera.fov * RAD / 2);
  const spread = state.nombre === 1 ? 1.36 : 1.3 * Math.sqrt(state.nombre);
  const distance = state.jeu ? stage.clientHeight / (2 * GAME_PIXELS * tan) : spread / (2 * tan * Math.min(1, camera.aspect));
  if (view) {
    bee.rotation.y = 0;
    setTurning(false);
    camera.position.set(Math.sin(VIEWS[view] * RAD), 0.12, Math.cos(VIEWS[view] * RAD));
  }
  controls.target.set(0, -0.05, 0); // leaves room for the view buttons
  camera.position.setLength(distance);
  controls.update();
}

// ---------------------------------------------------------------- models
const cache = new Map();
const loader = new GLTFLoader().register((parser) => {
  // GLTFLoader reads embedded images with fetch(blob:), which a page policy may refuse; <img src=blob:> is allowed.
  parser.textureLoader = new THREE.TextureLoader(parser.options.manager);
  return { name: 'images-as-elements' };
});
const load = (url) => {
  if (!cache.has(url)) cache.set(url, loader.loadAsync(url).then((gltf) => gltf.scene).catch((error) => { cache.delete(url); throw error; }));
  return cache.get(url);
};

/** Most accessories only ship with their texture: they keep it in the "faces" look. */
const variantFor = ({ variantes }, rendu) => (rendu === 'faces' && variantes.faces) || variantes.texture;

/** Loads one entry of modeles.json in a given look; the look changes the file ("faces") or only the material. */
async function loadEntry(entry, rendu) {
  const variant = variantFor(entry, rendu);
  const root = (await load(`modeles/${variant.fichier}`)).clone();
  root.traverse(({ material }) => {
    if (!material) return;
    material.userData.normalMap ??= material.normalMap;
    material.flatShading = rendu !== 'lisse';
    material.normalMap = rendu === 'lisse' ? material.userData.normalMap : null; // a normal map hides the facets
    material.needsUpdate = true;
  });
  dressMetal(root, entry.id);
  return decorate(root, accessorySettings(entry.id));
}

/** Gives a piece the `finitions` of its armour, found by id prefix, the longest last; one material per file, shared by both sides. */
function dressMetal(root, id) {
  const finitions = merge(...Object.keys(shipped.finitions).filter((prefix) => id.startsWith(prefix)).sort((a, b) => a.length - b.length).map((prefix) => shipped.finitions[prefix]));
  if (!Object.keys(finitions).length) return;
  root.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const { userData, flatShading } = mesh.material;
    mesh.material = userData.fini ??= finish(mesh.material, finitions);
    mesh.material.flatShading = flatShading;
    mesh.material.needsUpdate = true;
  });
}

/** Optional fields of an accessory: `matiere` tints and dulls its material, `decalque` projects a picture onto its front. */
async function decorate(root, { matiere, decalque }) {
  if (matiere) root.traverse(({ material }) => { if (material) { material.color.setScalar(matiere.couleur); material.roughness = matiere.rugosite; } });
  if (!decalque) return root;
  const { image, position: [x, y], taille: [width, height], couleur } = decalque;
  if (!cache.has(image)) cache.set(image, new THREE.TextureLoader().loadAsync(image));
  const map = await cache.get(image);
  map.colorSpace = THREE.SRGBColorSpace;
  root.updateMatrixWorld(true);
  const [hit] = new THREE.Raycaster(new THREE.Vector3(x, y, 9), new THREE.Vector3(0, 0, -1)).intersectObject(root);
  if (!hit) throw new Error('décalque hors du modèle');
  const normal = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
  const facing = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().lookAt(normal, new THREE.Vector3(), root.up)); // upright, flat on the surface
  root.add(new THREE.Mesh(
    new DecalGeometry(hit.object, hit.point, facing, new THREE.Vector3(width, height, 0.15)),
    new THREE.MeshStandardMaterial({ map, color: new THREE.Color().setScalar(couleur), roughness: 0.8, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }),
  ));
  return root;
}

/** Puts an object inside a holder so that it fits a 1-unit box, resting on its centre or on its bottom. */
function fit(holder, object, bottom = false) {
  const box = new THREE.Box3().setFromObject(object), size = box.getSize(new THREE.Vector3());
  const centre = box.getCenter(new THREE.Vector3()), scale = 1 / Math.max(size.x, size.y, size.z);
  if (bottom) centre.y = box.min.y;
  holder.scale.setScalar(scale);
  holder.position.copy(centre).multiplyScalar(-scale);
  holder.add(object);
  return holder;
}

/** Finds the anchors that ancres.json describes by a rule: a ray onto the surface, the middle of the body, or the tip of a limb. */
function resolveAnchors(rules) {
  bee.updateMatrixWorld(true);
  const points = [];
  support.traverse((mesh) => {
    const position = mesh.geometry?.attributes.position;
    for (let i = 0; i < (position?.count ?? 0); i++) points.push(new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld));
  });
  const found = {}, ray = new THREE.Raycaster();
  const cast = (from, to) => {
    ray.set(new THREE.Vector3(...from), new THREE.Vector3(...to));
    return ray.intersectObject(support)[0]?.point;
  };
  for (const [id, { rayon, extremite, milieu }] of Object.entries(rules)) {
    // `milieu`: a height where the depth is taken halfway between the front and the back of the body.
    const [front, rear] = milieu === undefined ? [] : [cast([0, milieu, 2], [0, 0, -1]), cast([0, milieu, -2], [0, 0, 1])];
    const middle = front && rear && new THREE.Vector3(0, milieu, (front.z + rear.z) / 2);
    let point = rayon ? cast(middle ? [rayon.de[0], rayon.de[1], middle.z] : rayon.de, rayon.vers) : middle;
    if (extremite) {
      const { axe, sens, cote } = extremite;
      const side = points.filter((p) => !cote || p.x * cote > 0.01);
      const tip = side.reduce((far, p) => Math.max(far, p.getComponent(axe) * sens), -Infinity);
      const near = side.filter((p) => p.getComponent(axe) * sens > tip - 0.04);
      if (near.length) point = near.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(near.length);
      if (point && axe === 1) point.y = tip * sens; // soles rest on the ground, not on the average of the foot
    }
    if (point) found[id] = { position: point.toArray().map((v) => +v.toFixed(3)) };
  }
  const back = Object.fromEntries([1, -1].map((side) => [side, (x, y) => cast([side * x, y, -2], [0, 0, 1])?.z]));
  return { found, back };
}

let resolved = { found: {} }, request = 0;
function refreshSettings() {
  const { id, type } = state.model;
  settings = merge(shipped.defaut, { ancres: resolved.found, accessoires: {} }, type === 'accessoire' ? { ailes: { visible: false } } : {}, shipped.modeles[id], local.modeles[id]);
}
const accessorySettings = (id) => merge(shipped.accessoires.defaut, shipped.accessoires[id], local.accessoires[id]);

/** Changes one setting on this device only; `root` is the current model's or an accessory's own settings. */
function write(root, path, value) {
  let node = root;
  for (const name of path.slice(0, -1)) node = node[name] ??= {};
  node[path.at(-1)] = value;
  save();
  refreshSettings();
}
const change = (path, value) => write(local.modeles[state.model.id] ??= {}, path, value);

async function show(entry, rendu = state.rendu ?? 'lisse') {
  const ticket = ++request;
  $('message').textContent = `Chargement de ${entry.nom}…`;
  try {
    const root = await loadEntry(entry, rendu);
    if (ticket !== request) return; // a newer choice was made while this one was loading
    state.model = entry;
    state.rendu = rendu;
    support.clear();
    // The yaw sits inside the fitted box, so that anchors and wings stay in the same frame whatever the file's front is.
    const yaw = new THREE.Group();
    yaw.rotation.y = (local.modeles[entry.id]?.lacet ?? shipped.modeles[entry.id]?.lacet ?? shipped.defaut.lacet) * RAD;
    yaw.add(root);
    const turn = bee.rotation.y;
    bee.rotation.y = 0;
    fit(support, yaw);
    resolved = resolveAnchors(shipped.defaut.ancres);
    refreshSettings();
    buildWings();
    bee.rotation.y = turn;
    await dress();
    if (ticket !== request) return;
    $('message').textContent = '';
    drawPanel();
  } catch (error) {
    console.error(error);
    if (ticket === request) $('message').textContent = `Impossible de charger ${entry.nom} : ${error.message}`;
  }
}

// ---------------------------------------------------------------- wings
// Outline of each lobe, hinge first, for a wing one unit long lying in the XY plane; `ridge` is a raised inner point.
const LOBES = [
  { rim: [[0, 0], [0.22, 0.24], [0.55, 0.44], [0.86, 0.46], [1, 0.32], [0.9, 0.12], [0.5, 0]], ridge: [0.6, 0.24, 0.05] },
  { rim: [[0, 0], [0.42, -0.02], [0.68, -0.14], [0.66, -0.3], [0.46, -0.38], [0.2, -0.24]], ridge: [0.42, -0.17, 0.04] },
];
const wingMaterial = new THREE.MeshStandardMaterial({
  color: 0xb5dcff, roughness: 0.25, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, forceSinglePass: true, flatShading: true,
});
const fanMaterial = wingMaterial.clone();
fanMaterial.opacity = 0.2;

function geometryOf(triangles, side) {
  const geometry = new THREE.BufferGeometry();
  // Mirror the points rather than using a negative scale, which would flip the lighting of the instanced copies.
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(triangles.flat().flatMap(([x, y, z]) => [x * side, y, z]), 3));
  geometry.computeVertexNormals();
  return geometry;
}
const bladeTriangles = () => LOBES.flatMap(({ rim: outline, ridge }) => outline.map((p, i) => [[...p, 0], [...outline[(i + 1) % outline.length], 0], ridge]));
/** Swept fan: the boundary of the volume a beating wing covers (both extreme blades and the band its rim draws). */
function fanTriangles(amplitude, steps = 6) {
  const turn = ([x, y, z], a) => [x * Math.cos(a) + z * Math.sin(a), y, z * Math.cos(a) - x * Math.sin(a)];
  const angle = (s) => (-1 + 2 * s / steps) * amplitude * RAD;
  const triangles = [0, steps].flatMap((s) => bladeTriangles().map((t) => t.map((p) => turn(p, angle(s)))));
  for (const { rim: outline } of LOBES) for (let i = 1; i < outline.length - 1; i++) for (let s = 0; s < steps; s++) {
    const [a, b] = [[...outline[i], 0], [...outline[i + 1], 0]];
    const [a0, a1, b0, b1] = [turn(a, angle(s)), turn(a, angle(s + 1)), turn(b, angle(s)), turn(b, angle(s + 1))];
    triangles.push([a0, b0, b1], [a0, b1, a1]);
  }
  return triangles;
}

const wings = [1, -1].map((side) => {
  const pivot = new THREE.Group(), blade = new THREE.Mesh(geometryOf(bladeTriangles(), side), wingMaterial), fan = new THREE.Mesh(new THREE.BufferGeometry(), fanMaterial);
  pivot.rotation.order = 'XZY'; // tilt the whole wing, raise its tip, then beat around the hinge
  pivot.add(blade, fan);
  bee.add(pivot);
  return { side, pivot, blade, fan };
});

function buildWings() {
  const w = settings.ailes, turn = bee.rotation.y;
  bee.rotation.y = 0; // the ray that finds the back works in the bee's own frame
  bee.updateMatrixWorld(true);
  for (const { side, pivot, blade, fan } of wings) {
    pivot.visible = w.visible;
    blade.visible = !w.eventail;
    fan.visible = w.eventail;
    if (w.eventail) { fan.geometry.dispose(); fan.geometry = geometryOf(fanTriangles(w.amplitude), side); }
    // Without a stored depth, the hinge sinks slightly into the back.
    pivot.position.set(side * w.ecart, w.y, w.z ?? (resolved.back[side](w.ecart, w.y) ?? -0.1) + 0.015);
    pivot.scale.setScalar(w.taille);
  }
  bee.rotation.y = turn;
  beat(0);
  buildCrowd();
}
function beat(seconds) {
  const w = settings.ailes, flap = w.battre && !w.eventail ? w.amplitude * Math.sin(2 * Math.PI * w.frequence * seconds) : 0;
  for (const { side, pivot } of wings) pivot.rotation.set(w.inclinaison * RAD, side * (w.ouverture + flap) * RAD, side * w.diedre * RAD);
}

// ---------------------------------------------------------------- anchors and accessories
// anchor group (belongs to the bee) > mount (belongs to the accessory) > fitted object: any object fits any bee.
const plain = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, flatShading: true });
const SHAPES = {
  'forme:cone': ['Chapeau cône (forme de remplacement)', () => new THREE.Mesh(new THREE.ConeGeometry(0.45, 1, 8), plain(0x7a4fd0))],
  'forme:boite': ['Boîte (forme de remplacement)', () => new THREE.Mesh(new THREE.BoxGeometry(1, 0.7, 0.7), plain(0xe8574a))],
};
/** `fuseau` is [low y, factor there, high y, factor there], for the width and the depth. */
const taper = ([low, a, high, b], y) => THREE.MathUtils.lerp(a, b, THREE.MathUtils.smoothstep(y, low, high));
/** Moves every vertex with `place(point, index)`, in the frame of `frame`; the file's own geometry stays in `userData.full`. */
function warp(mesh, frame, place) {
  const full = mesh.userData.full ??= mesh.geometry, from = full.attributes.position, to = new Float32Array(3 * from.count), p = new THREE.Vector3();
  const there = frame.matrixWorld.clone().invert().multiply(mesh.matrixWorld), back = there.clone().invert();
  for (let i = 0; i < from.count; i++) place(p.fromBufferAttribute(from, i).applyMatrix4(there), i).applyMatrix4(back).toArray(to, 3 * i);
  mesh.geometry = full.clone().setAttribute('position', new THREE.BufferAttribute(to, 3));
}
/** Vertex indices grouped by connected shell; vertices doubled along a texture seam count as one. */
function shellsOf({ index, attributes: { position } }) {
  const seen = new Map(), groups = new Map(), parent = Array.from({ length: position.count }, (_, i) => {
    const place = [position.getX(i), position.getY(i), position.getZ(i)].join();
    return seen.get(place) ?? (seen.set(place, i), i);
  });
  const root = (i) => { while (parent[i] !== i) i = parent[i] = parent[parent[i]]; return i; };
  const corner = (i) => root(index?.getX(i) ?? i);
  for (let i = 0; i < (index ?? position).count; i += 3) for (const j of [1, 2]) parent[corner(i + j)] = corner(i);
  parent.forEach((_, i) => { if (!groups.has(root(i))) groups.set(root(i), []); groups.get(root(i)).push(i); });
  return [...groups.values()];
}
/** Slims the bee under an armour. Each shell belongs to the nearest part of the model's `corps`; the parts in `names` are scaled around their pivot. */
function slim(names) {
  const parts = Object.entries(settings.corps ?? {}), turn = bee.rotation.y, front = new THREE.Vector3(0, 0, 1), pivot = new THREE.Vector3(), v = new THREE.Vector3();
  bee.rotation.y = 0;
  bee.updateMatrixWorld(true);
  support.traverse((mesh) => {
    if (!mesh.isMesh) return;
    const { full } = mesh.userData;
    if (full && mesh.geometry !== full) { mesh.geometry.dispose(); mesh.geometry = full; }
    if (!parts.some(([name]) => names.includes(name))) return;
    const owner = [], toBee = bee.matrixWorld.clone().invert().multiply(mesh.matrixWorld);
    for (const shell of shellsOf(mesh.geometry)) {
      const box = new THREE.Box3();
      for (const i of shell) box.expandByPoint(v.fromBufferAttribute(mesh.geometry.attributes.position, i).applyMatrix4(toBee));
      const centre = box.getCenter(new THREE.Vector3()), side = centre.x < -0.05 ? -1 : 1; // the right limbs mirror the settings of the left ones
      centre.x = Math.abs(centre.x);
      const [name, part] = parts.reduce((near, one) => (centre.distanceTo(v.fromArray(one[1].repere)) < centre.distanceTo(pivot.fromArray(near[1].repere)) ? one : near));
      if (names.includes(name)) for (const i of shell) owner[i] = { side, part };
    }
    warp(mesh, bee, (p, i) => {
      if (!owner[i]) return p;
      const { side, part: { axe = 0, echelle: [x, y, z], decalage = [0, 0, 0], fuseau } } = owner[i];
      pivot.fromArray(owner[i].part.pivot);
      p.x *= side;
      p.sub(pivot).applyAxisAngle(front, -axe * RAD);
      const f = fuseau ? taper(fuseau, p.y) : 1;
      p.set(p.x * x * f, p.y * y, p.z * z * f).applyAxisAngle(front, axe * RAD).add(pivot).add(v.fromArray(decalage));
      p.x *= side;
      return p;
    });
    // Rays still meet the bee's own shape: the wing hinges must not move with the armour.
    mesh.raycast = function (...hit) {
      const worn = this.geometry;
      this.geometry = this.userData.full;
      THREE.Mesh.prototype.raycast.apply(this, hit);
      this.geometry = worn;
    };
  });
  bee.rotation.y = turn;
}
let dressing = 0;
async function dress() {
  const ticket = ++dressing, ready = [];
  for (const id of Object.keys(settings.ancres)) {
    const choice = settings.accessoires[id], group = new THREE.Group();
    group.name = id;
    const entry = models.find((m) => m.id === choice);
    const object = SHAPES[choice]?.[1]() ?? (entry && await loadEntry(entry, state.rendu));
    if (object) {
      const mount = new THREE.Group(), { origine, fuseau } = accessorySettings(choice);
      mount.name = choice;
      mount.add(fit(new THREE.Group(), object, origine === 'bas'));
      if (fuseau) {
        mount.updateMatrixWorld(true);
        object.traverse((mesh) => { if (mesh.isMesh) warp(mesh, mount, (p) => { const f = taper(fuseau, p.y); return p.set(p.x * f, p.y, p.z * f); }); });
      }
      group.add(mount);
    }
    ready.push(group);
  }
  if (ticket !== dressing) return;
  slim(Object.values(settings.accessoires).flatMap((id) => (id && accessorySettings(id).corps) || []));
  anchorGroup.clear();
  anchorGroup.add(...ready);
  placeAnchors();
  buildCrowd();
}
const pose = (object, { position, rotation }) => {
  object.position.fromArray(position);
  object.rotation.set(...rotation.map((v) => v * RAD));
};
function placeAnchors() {
  for (const group of anchorGroup.children) {
    const anchor = settings.ancres[group.name], [mount] = group.children;
    pose(group, anchor);
    group.scale.setScalar(anchor.echelle);
    if (anchor.miroir) group.scale.x *= -1; // one boot model serves both feet
    if (!mount) continue;
    const own = accessorySettings(mount.name);
    pose(mount, own);
    mount.scale.fromArray(own.etirement ?? [1, 1, 1]).multiplyScalar(own.echelle); // clothes may need a stretch to follow the body
  }
  marker.removeFromParent();
  if (state.onglet !== 'ancres') return;
  pose(marker, settings.ancres[state.ancre]);
  bee.add(marker);
}

// ---------------------------------------------------------------- crowd: instanced copies of everything the first bee wears
const step = new THREE.Matrix4(), copy = new THREE.Matrix4(), flip = new THREE.Matrix4().makeScale(-1, 1, 1);
function buildCrowd() {
  for (const mesh of crowd.children) mesh.dispose();
  crowd.clear();
  if (state.nombre === 1) return;
  bee.updateMatrixWorld(true);
  bee.traverseVisible((mesh) => {
    if (!mesh.isMesh) return;
    const many = new THREE.InstancedMesh(mesh.geometry, mesh.material, state.nombre - 1);
    many.userData.source = mesh;
    many.frustumCulled = false;
    // three.js picks the front face from the mesh, not from its instances: mirrored parts need a mirrored parent.
    if (mesh.matrixWorld.determinant() < 0) many.scale.x = -1;
    crowd.add(many);
  });
}
function moveCrowd() {
  const columns = Math.ceil(Math.sqrt(state.nombre)), half = Math.floor(columns / 2), halfRows = Math.floor(Math.ceil(state.nombre / columns) / 2);
  const middle = halfRows * columns + half; // the original keeps the middle slot
  for (const many of crowd.children) {
    for (let i = 0; i < many.count; i++) {
      const slot = i < middle ? i : i + 1, column = slot % columns, row = Math.floor(slot / columns);
      step.makeTranslation((column - half) * 1.15, (halfRows - row) * 1.15, -0.4 * ((column + row) % 3));
      copy.multiplyMatrices(step, many.userData.source.matrixWorld);
      if (many.scale.x < 0) copy.premultiply(flip);
      many.setMatrixAt(i, copy);
    }
    many.instanceMatrix.needsUpdate = true;
  }
}

// ---------------------------------------------------------------- frame loop
const deltas = [];
let last = 0, shown = 0;
function frame(now) {
  if (last) { deltas.push(now - last); if (deltas.length > 120) deltas.shift(); }
  const delta = Math.min(0.1, (now - last) / 1000);
  last = now;
  if (settings) beat(now / 1000);
  if (state.tourner) bee.rotation.y += delta * 0.7;
  bee.updateMatrixWorld(true);
  if (crowd.children.length) moveCrowd();
  controls.update(delta);
  renderer.render(scene, camera);
  if (now - shown > 500 && deltas.length > 5) {
    shown = now;
    const median = [...deltas].sort((a, b) => a - b)[deltas.length >> 1];
    $('cadence').textContent = `${Math.round(1000 / median)} images/s · ${median.toFixed(1).replace('.', ',')} ms`;
  }
}

// ---------------------------------------------------------------- panel
const number = (v) => v.toLocaleString('fr-FR');
const weight = (bytes) => (bytes > 1e6 ? `${(bytes / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Mo` : `${number(Math.round(bytes / 1000))} Ko`);
const press = (container, attribute, value) => {
  for (const button of container.querySelectorAll(`[data-${attribute}]`)) button.setAttribute('aria-pressed', button.dataset[attribute] === String(value));
};
const option = (value, text) => Object.assign(document.createElement('option'), { value, textContent: text });

function slider(container, label, { min, max, step: increment, value, unit = '' }, onInput) {
  const row = Object.assign(document.createElement('label'), { className: 'curseur' });
  const input = Object.assign(document.createElement('input'), { type: 'range', min, max, step: increment, value });
  const output = document.createElement('output');
  const print = () => { output.textContent = `${(+input.value).toLocaleString('fr-FR')}${unit}`; };
  input.addEventListener('input', () => { print(); onInput(+input.value); });
  print();
  row.append(label, input, output);
  container.append(row);
}

/** Seven sliders for a position, a rotation and a scale; `read` returns the live values, `edit` stores one of them. */
function poseSliders(container, read, edit) {
  container.replaceChildren();
  ['Gauche-droite', 'Hauteur', 'Avant-arrière'].forEach((label, axis) => slider(container, label, { min: -1, max: 1, step: 0.005, value: read().position[axis] },
    (value) => edit('position', read().position.with(axis, value))));
  ['Bascule', 'Pivot', 'Roulis'].forEach((label, axis) => slider(container, label, { min: -180, max: 180, step: 1, unit: '°', value: read().rotation[axis] },
    (value) => edit('rotation', read().rotation.with(axis, value))));
  slider(container, 'Échelle', { min: 0.02, max: 3, step: 0.01, value: read().echelle }, (value) => edit('echelle', value));
}

const WING_SLIDERS = [
  ['ecart', 'Écart', { min: 0, max: 0.4, step: 0.005 }], ['y', 'Hauteur', { min: -0.5, max: 0.5, step: 0.005 }], ['z', 'Profondeur', { min: -0.5, max: 0.5, step: 0.005 }],
  ['taille', 'Taille', { min: 0.1, max: 1, step: 0.01 }], ['ouverture', 'Vers l’arrière', { min: -30, max: 90, step: 1, unit: '°' }],
  ['diedre', 'Relevé', { min: -60, max: 80, step: 1, unit: '°' }], ['inclinaison', 'Inclinaison', { min: -90, max: 90, step: 1, unit: '°' }],
  ['amplitude', 'Amplitude', { min: 0, max: 70, step: 1, unit: '°' }], ['frequence', 'Fréquence', { min: 1, max: 20, step: 0.5, unit: ' Hz' }],
];

function drawPanel() {
  const { model } = state, variant = variantFor(model, state.rendu);
  $('modele').value = model.id;
  press($('rendu'), 'rendu', state.rendu);
  press($('onglets'), 'onglet', state.onglet);
  press($('nombre'), 'nombre', state.nombre);
  for (const page of document.querySelectorAll('[data-page]')) page.hidden = page.dataset.page !== state.onglet;

  const rows = [['Poids', (m) => weight(m.poids)], ['Triangles', (m) => number(m.triangles)], ['Sommets', (m) => number(m.sommets)], ['Textures', (m) => m.textures.join(', ') || 'aucune']];
  $('tableau').replaceChildren(...rows.map(([label, read]) => {
    const row = document.createElement('tr');
    row.append(...[label, read(model.brut), read(variant)].map((text) => Object.assign(document.createElement('td'), { textContent: text })));
    return row;
  }));
  $('fichier').textContent = `Fichier affiché : ${variant.fichier}`;
  $('concept').hidden = !model.concept;
  if (model.concept) $('concept').src = `modeles/${model.concept}`;

  for (const name of ['visible', 'battre', 'eventail']) $(`ailes-${name}`).checked = settings.ailes[name];
  $('curseurs-ailes').replaceChildren();
  for (const [name, label, range] of WING_SLIDERS)
    slider($('curseurs-ailes'), label, { ...range, value: settings.ailes[name] ?? wings[0].pivot.position.z }, (value) => { change(['ailes', name], value); buildWings(); });

  $('ancre').replaceChildren(...Object.entries(settings.ancres).map(([id, { nom }]) => option(id, nom)));
  $('ancre').value = state.ancre;
  $('accessoire').replaceChildren(option('', 'Aucun'), ...models.filter((m) => m.type === 'accessoire').map((m) => option(m.id, m.nom)), ...Object.entries(SHAPES).map(([id, [name]]) => option(id, name)));
  const choice = settings.accessoires[state.ancre] ?? '';
  $('accessoire').value = choice;
  poseSliders($('curseurs-ancre'), () => settings.ancres[state.ancre], (field, value) => { change(['ancres', state.ancre, field], value); placeAnchors(); });
  $('titre-objet').hidden = $('curseurs-objet').hidden = !choice;
  if (choice) poseSliders($('curseurs-objet'), () => accessorySettings(choice), (field, value) => { write(local.accessoires[choice] ??= {}, [field], value); placeAnchors(); });

  $('curseurs-modele').replaceChildren();
  slider($('curseurs-modele'), 'Orientation', { min: -180, max: 180, step: 5, unit: '°', value: settings.lacet }, (value) => { change(['lacet'], value); show(state.model); });
}

function setTurning(on) { state.tourner = on; $('tourner').setAttribute('aria-pressed', on); }
function setDark(on) {
  scene.background = new THREE.Color(on ? 0x1c1730 : 0xcfe4f2);
  stage.classList.toggle('sombre', on);
}
/** The shape of ancres.json, so that the text can be pasted there. */
function settingsText() {
  const { lacet, ailes, accessoires, ancres } = settings;
  const worn = Object.values(accessoires).filter(Boolean);
  return JSON.stringify({
    modeles: { [state.model.id]: { lacet, ailes, accessoires, ancres: Object.fromEntries(Object.entries(ancres).map(([id, { position, rotation, echelle }]) => [id, { position, rotation, echelle }])) } },
    accessoires: Object.fromEntries(worn.map((id) => [id, accessorySettings(id)])),
  }, null, 1);
}

function bindPanel() {
  const on = (id, event, action) => $(id).addEventListener(event, action);
  const neighbour = (offset) => show(models[(models.indexOf(state.model) + offset + models.length) % models.length]);
  on('modele', 'change', (e) => show(models.find((m) => m.id === e.target.value)));
  on('precedent', 'click', () => neighbour(-1));
  on('suivant', 'click', () => neighbour(1));
  on('rendu', 'click', ({ target }) => target.dataset.rendu && show(state.model, target.dataset.rendu));
  on('onglets', 'click', ({ target }) => { if (!target.dataset.onglet) return; state.onglet = target.dataset.onglet; drawPanel(); placeAnchors(); });
  on('vues', 'click', ({ target }) => target.dataset.vue && frameCamera(target.dataset.vue));
  on('tourner', 'click', () => setTurning(!state.tourner));
  for (const name of ['visible', 'battre', 'eventail']) on(`ailes-${name}`, 'change', (e) => { change(['ailes', name], e.target.checked); buildWings(); });
  on('ancre', 'change', (e) => { state.ancre = e.target.value; drawPanel(); placeAnchors(); });
  on('accessoire', 'change', async (e) => { change(['accessoires', state.ancre], e.target.value); await dress(); drawPanel(); });
  on('fond-sombre', 'change', (e) => setDark(e.target.checked));
  on('taille-jeu', 'change', (e) => { state.jeu = e.target.checked; frameCamera(); });
  on('forcer-webgl', 'change', (e) => { state.forcer = e.target.checked; start(); });
  on('nombre', 'click', ({ target }) => { if (!target.dataset.nombre) return; state.nombre = +target.dataset.nombre; press($('nombre'), 'nombre', state.nombre); buildCrowd(); frameCamera(); });
  on('origine', 'click', () => {
    for (const id of Object.values(settings.accessoires)) delete local.accessoires[id];
    delete local.modeles[state.model.id];
    save();
    $('copie-etat').textContent = 'Réglages d’origine remis pour ce modèle et ses accessoires.';
    show(state.model);
  });
  on('copier', 'click', async () => {
    const text = settingsText();
    try {
      await navigator.clipboard.writeText(text);
      $('copie').hidden = true;
      $('copie-etat').textContent = 'Réglages copiés.';
    } catch { // refused by the frame: offer the text to select by hand
      $('copie').hidden = false;
      $('copie').value = text;
      $('copie').select();
      $('copie-etat').textContent = 'Copie refusée par le navigateur : copie le texte sélectionné ci-dessous.';
    }
  });
}

/** (Re)starts the 3D engine, then shows the current model again. */
async function start() {
  try {
    await startRenderer();
  } catch (error) {
    console.error(error);
    $('moteur').textContent = 'Aucun moteur';
    $('message').textContent = `La 3D ne démarre pas sur cet appareil : ${error.message}`;
    return;
  }
  await show(state.model ?? models[0]);
  frameCamera(state.jeu ? undefined : 'trois-quarts');
}

const readJson = async (path) => {
  const answer = await fetch(path);
  if (!answer.ok) throw new Error(`${path} : ${answer.status}`);
  return answer.json();
};
try {
  [{ modeles: models }, shipped] = await Promise.all([readJson('modeles/modeles.json'), readJson('modeles/ancres.json')]);
  if (reducedMotion) shipped.defaut.ailes.battre = false;
  for (const name of new Set(models.map((m) => m.groupe))) {
    const group = Object.assign(document.createElement('optgroup'), { label: name });
    group.append(...models.filter((m) => m.groupe === name).map((m) => option(m.id, m.nom)));
    $('modele').append(group);
  }
  setDark(false);
  bindPanel();
  new ResizeObserver(resize).observe(stage);
  await start();
  // Used by captures.mjs.
  window.atelier = { state, models, show, frameCamera, change, buildWings, dress, bee, anchorGroup, wings, controls: () => controls };
} catch (error) {
  console.error(error);
  $('message').textContent = `La page ne démarre pas : ${error.message}`;
}
