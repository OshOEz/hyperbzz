import * as THREE from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { abs, color, min, mix, positionGeometry, smoothstep, step, texture, vec2 } from 'three/tsl';
import { MAPS, Rig } from './rig.js';
import { POSES } from './poses.js';
import { addProps, addWings, beatWings } from './gear.js';

const $ = (id) => document.getElementById(id), stage = $('stage');
const say = (text) => { $('status').textContent = text; };
/** One colour per role, the same for both skeletons so that they can be compared. */
const COLORS = {
  pelvis: 0x8d5a3b, torso: 0xffd23f, head: 0x4fb3e8, abdomen: 0xf08bb4, upperArmL: 0xe8513f, foreArmL: 0xff9f5a, upperArmR: 0x2f9e64, foreArmR: 0x9be07a,
  thighL: 0x7a3fd6, shinL: 0xb58cff, footL: 0xe6d6ff, thighR: 0x136f8a, shinR: 0x3fc7c0, footR: 0xc4fff4, antennaL: 0xffffff, antennaR: 0x222222, shoulderL: 0xb02a1c, shoulderR: 0x1c6b41,
};

// `?moteur=webgl` forces the WebGL 2 path, to test it where WebGPU exists.
const renderer = new THREE.WebGPURenderer({ antialias: true, forceWebGL: new URLSearchParams(location.search).get('moteur') === 'webgl' });
await renderer.init();
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
stage.append(renderer.domElement);
const engine = renderer.backend.isWebGPUBackend ? 'WebGPU' : 'WebGL 2';
$('engine').textContent = `Moteur de rendu : ${engine}`;

const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30), controls = new OrbitControls(camera, renderer.domElement);
scene.background = new THREE.Color(0xb8a2ea);
const sun = new THREE.DirectionalLight(0xfff0d0, 2.6);
sun.position.set(1.5, 3, 2.5);
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a6fc9, 2.2), sun);
const ground = new THREE.Mesh(new THREE.CircleGeometry(0.62, 64), new THREE.MeshBasicMaterial({ color: 0x9d84d6 }));
const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.24, 40), new THREE.MeshBasicMaterial({ color: 0x5b3f9b, transparent: true, depthWrite: false }));
ground.rotation.x = shadow.rotation.x = -Math.PI / 2;
ground.position.y = -0.004; shadow.position.y = 0.001;
scene.add(ground, shadow);
controls.enablePan = false; controls.enableDamping = true; controls.minDistance = 1.8; controls.maxDistance = 6;
controls.target.set(0, 0.62, 0);
camera.position.set(1.5, 1.0, 3.3);

const loader = new GLTFLoader();
// Decode images through <img> and not fetch(blob:): the host's security policy may refuse the latter.
loader.register((parser) => { parser.textureLoader = new THREE.TextureLoader(); return { name: 'HYPERBZZ_img_textures' }; });

let bee = null, pose = 'surplace', since = 0, clock = 0, frozen = false, frames = 0, loading = 0;
const wish = { speed: 0.55, wind: 0.5 };

/** Lights zones of the rest pose, each given as a convex outline in (|x|, y): emissive node, no texture and no extra mesh. */
function glowing(material, zones) {
  const lit = new THREE.MeshStandardNodeMaterial({ map: material.map, roughness: material.roughness, metalness: material.metalness, side: material.side });
  const p = vec2(abs(positionGeometry.x), positionGeometry.y); // the attribute itself: skinning moves positionLocal, not this
  const lights = zones.map(({ shape, back, rim, core, intensity, fade = 0.013 }) => {
    const inside = shape.map(([x, y], i) => {
      const [nx, ny] = shape[(i + 1) % shape.length], long = Math.hypot(nx - x, ny - y);
      return p.sub(vec2(x, y)).dot(vec2((y - ny) / long, (nx - x) / long)); // distance to the edge, positive inside
    });
    const depth = inside.reduce((a, b) => min(a, b)), mask = smoothstep(0, 0.003, depth).mul(step(back, positionGeometry.z));
    return { mask, light: mix(color(rim), color(core), smoothstep(0.003, fade, depth)).mul(intensity).mul(mask) };
  });
  lit.colorNode = lights.reduce((c, { mask }) => c.mul(mask.oneMinus()), texture(material.map)); // no sunlight on a lit zone: it would wash its colour out
  lit.emissiveNode = lights.map(({ light }) => light).reduce((a, b) => a.add(b));
  return lit;
}

async function build(id, skeleton) {
  // Meshy's skeleton may not be republished: it is read from outside site/, so only a local server of the parent folder has it.
  const file = skeleton === 'meshy' ? '../bruts/allege-rig-meshy-r3a-athlete.glb' : `modeles/${id}.glb`;
  const [gltf, info] = await Promise.all([loader.loadAsync(file), fetch(`modeles/${id}.json`).then((r) => r.json())]);
  const rig = new Rig(gltf.scene, info, MAPS[skeleton]), wings = addWings(rig), props = addProps(rig);
  const skin = gltf.scene.getObjectByProperty('isSkinnedMesh', true);
  skin.frustumCulled = false; // its bounds are those of the rest pose
  if (id.includes('facettes')) skin.material.flatShading = true;

  if (info.glow) skin.material = glowing(skin.material, [info.glow].flat());

  const roleOf = new Map(Object.entries(rig.roles).flatMap(([role, bones]) => bones.map(({ bone }) => [bone, role])));
  const boneRole = skin.skeleton.bones.map((bone) => { let b = bone; while (b && !roleOf.has(b)) b = b.parent; return roleOf.get(b); });
  const { skinIndex, skinWeight, position } = skin.geometry.attributes, colors = new Float32Array(position.count * 3), color = new THREE.Color();
  for (let v = 0; v < position.count; v++) {
    const sum = {};
    for (let k = 0; k < 4; k++) { const role = boneRole[skinIndex.getComponent(v, k)]; sum[role] = (sum[role] ?? 0) + skinWeight.getComponent(v, k); }
    color.set(COLORS[Object.keys(sum).reduce((a, b) => (sum[a] >= sum[b] ? a : b))]).toArray(colors, 3 * v);
  }
  skin.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const materials = { skin: skin.material, weights: new THREE.MeshLambertMaterial({ vertexColors: true }) };

  const bones = new THREE.Group(), lines = new THREE.SkeletonHelper(gltf.scene);
  lines.material.depthTest = false; lines.renderOrder = 10;
  bones.add(lines);
  const dot = new THREE.SphereGeometry(0.011, 10, 8), balls = [];
  for (const [role, list] of Object.entries(rig.roles)) for (const { bone } of list) {
    const ball = new THREE.Mesh(dot, new THREE.MeshBasicMaterial({ color: COLORS[role], depthTest: false, transparent: true }));
    ball.renderOrder = 11; balls.push([ball, bone]); bones.add(ball);
  }
  return { rig, wings, props, skin, materials, boneRole, bones, balls };
}

function toggles() {
  if (!bee) return;
  const dressed = $('model').value.startsWith('abeille-'); // hat, box and boots are cut for the bees
  bee.props.hat.visible = dressed && $('hat').checked; bee.props.box.visible = dressed && $('box').checked;
  for (const boot of bee.props.boots) boot.visible = dressed && $('boots').checked;
  for (const id of ['hat', 'box', 'boots']) $(id).disabled = !dressed;
  bee.bones.visible = $('bones').checked;
  bee.skin.material = $('weights').checked ? bee.materials.weights : bee.materials.skin;
}

async function show() {
  const id = $('model').value, athlete = id.includes('athlete'), turn = ++loading;
  $('skeleton').disabled = !athlete;
  if (!athlete) $('skeleton').value = 'maison';
  say('Chargement de l’abeille…');
  try {
    const next = await build(id, $('skeleton').value);
    if (turn !== loading) return; // a later choice won
    if (bee) {
      scene.remove(bee.rig.object, bee.bones);
      for (const root of [bee.rig.object, bee.bones]) root.traverse((o) => { o.geometry?.dispose(); o.dispose?.(); for (const m of [o.material ?? []].flat()) { m.map?.dispose(); m.dispose(); } });
      Object.values(bee.materials).forEach((m) => { m.map?.dispose(); m.dispose(); });
    }
    const grown = next.rig.scale / (bee?.rig.scale ?? 1); // step back for a taller model, so that its head stays in the picture
    controls.target.multiplyScalar(grown); camera.position.multiplyScalar(grown);
    bee = next;
    scene.add(bee.rig.object, bee.bones);
    bee.rig.fade(0);
    toggles();
    say('');
  } catch (error) {
    if (turn !== loading) return;
    if ($('skeleton').value === 'meshy') {
      $('skeleton').value = 'maison';
      await show();
      return say('Squelette de Meshy : non disponible ici, sa licence interdit de le republier.');
    }
    console.error(error);
    say(`Modèle illisible : ${error.message}`);
  }
}

function choose(name) {
  pose = name; since = 0;
  bee?.rig.fade(POSES[name].fade);
  for (const button of $('poses').children) button.setAttribute('aria-pressed', button.dataset.pose === name);
  if (name === 'tenue' && !$('box').checked) { $('box').checked = true; toggles(); }
}

function draw(delta) {
  clock += delta; since += delta;
  if (bee) {
    wish.speed += ($('speed').value / 100 - wish.speed) * (1 - Math.exp(-4 * delta));
    wish.info = bee.rig.info;
    bee.rig.apply(POSES[pose].at(since, wish), delta);
    beatWings(bee.wings, clock, bee.rig.now);
    bee.rig.object.updateMatrixWorld(true);
    for (const [ball, bone] of bee.balls) ball.position.setFromMatrixPosition(bone.matrixWorld);
    shadow.material.opacity = 0.55 - 0.9 * Math.max(0, bee.rig.now.height);
    shadow.scale.setScalar(1 + Math.max(0, bee.rig.now.height));
  }
  renderer.render(scene, camera);
}

function resize() {
  const { clientWidth: w, clientHeight: h } = stage;
  camera.aspect = w / h;
  camera.fov = w / h < 0.85 ? 38 : 32;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
}
const watcher = new ResizeObserver(resize);
watcher.observe(stage);
resize();

for (const [name, { label }] of Object.entries(POSES)) {
  const button = document.createElement('button');
  button.type = 'button'; button.dataset.pose = name; button.textContent = label;
  button.addEventListener('click', () => choose(name));
  $('poses').append(button);
}
$('speed').addEventListener('input', () => { $('speed-value').textContent = `${$('speed').value} %`; });
for (const id of ['model', 'skeleton']) $(id).addEventListener('change', show);
for (const id of ['hat', 'box', 'boots', 'bones', 'weights']) $(id).addEventListener('change', toggles);
choose(pose);

const timer = new THREE.Timer();
timer.connect(document);
renderer.setAnimationLoop(() => {
  timer.update();
  if (frozen && frames-- <= 0) return;
  if (!frozen) controls.update();
  draw(frozen ? 0 : Math.min(timer.getDelta(), 0.1));
});
await show();

/** Handle for captures.mjs: holds the bee in an exact state. */
globalThis.essai = {
  THREE, POSES, engine, scene, camera, renderer, get bee() { return bee; }, load: show, toggles,
  freeze(name, t, speed, eye, target = [0, 0.62, 0]) {
    frozen = true; frames = 2; pose = name; since = t; clock = 0.02;
    $('speed').value = speed * 100; wish.speed = speed;
    camera.position.set(...eye).multiplyScalar(bee.rig.scale); camera.lookAt(...target.map((v) => v * bee.rig.scale)); // same framing for every size
    bee.rig.fade(0);
  },
};
