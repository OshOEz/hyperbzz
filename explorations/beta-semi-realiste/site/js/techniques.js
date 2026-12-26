// The techniques of the lexicon (section 7.1 of the orientations) added by the third pass, each behind its own switch.
// What belongs to a material is read by ./realistic.js when the dressing is built; what belongs to the whole picture is here.
import * as THREE from 'three/webgpu';
import {
  Fn, Loop, attribute, builtinAOContext, cameraPosition, color, dot, emissive, float, fract, interleavedGradientNoise, ivec2, length, lightShadowMatrix, max, mix, mrt, normalize, normalView, output, pass, positionWorld,
  rtt, screenCoordinate, screenUV, smoothstep as sstep, step, texture, textureLoad, uniform, vec2, vec3,
} from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';
import { ao } from 'three/addons/tsl/display/GTAONode.js';

/** `on` = default state. `build` = read while the dressing is built. `when` = hours at which it does something.
 *  `at` = metres along the loop where the bench measures it, when the start shows nothing of it. */
export const TECHNIQUES = {
  ibl: { label: 'Image-based lighting : le ciel éclaire tout', on: true, build: true },
  ao: { label: 'Ambient occlusion cuite aux sommets', on: true, build: true },
  fractal: { label: 'Fractal trees : quatre silhouettes de Provence', on: true, build: true },
  interieurs: { label: 'Interior mapping : pièces derrière les fenêtres', on: true, build: true, at: 2200 },
  bloom: { label: 'Emissive + bloom', on: false, when: ['crepuscule', 'nuit'] },
  rayons: { label: 'Crepuscular rays, demi-résolution', on: false, when: ['crepuscule'] },
  tramage: { label: 'Tramage temporel des fondus', on: true },
  sillage: { label: 'Wingtip vortices : ruban derrière les ailes', on: false },
  pcss: { label: 'Soft shadows (PCSS)', on: false, build: true },
  reflet: { label: 'Planar reflection sur la rivière, demi-résolution', on: false, build: true, at: 1500 },
  deplacement: { label: 'Displacement mapping sous la caméra', on: false, build: true },
  gtao: { label: 'Ambient occlusion d’écran (GTAO), demi-résolution', on: false },
  post: { label: 'Chaîne de post-traitement, vide', on: false },
};
export const HOURS = { midi: ['Midi', 13.67], jour: ['Fin d’après-midi', 18.2], crepuscule: ['Crépuscule', 20.9], nuit: ['Nuit', 23.2] };

export const T = { sky: uniform(1), aspect: uniform(1), night: uniform(0), dusk: uniform(0), grain: uniform(0), sunScreen: uniform(new THREE.Vector3()), bounce: uniform(new THREE.Color()) };

/* ---------- image-based lighting: the sky of the moment, filtered into a PMREM ---------- */
export function createSkyLight(renderer, { U, sun: first, nodes: { skyColour } }) {
  const scene = new THREE.Scene(), m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, fog: false, depthWrite: false }), dir = normalize(positionWorld.sub(cameraPosition)), generator = new THREE.PMREMGenerator(renderer);
  const drawn = skyColour(dir), sky = mix(drawn, vec3(dot(drawn, vec3(0.3, 0.55, 0.15))), T.night.mul(0.3).add(0.42)); // the drawn sky is more saturated than a real one: it would tint everything blue
  m.colorNode = mix(sky, T.bounce, sstep(0.04, -0.12, dir.y)); scene.add(new THREE.Mesh(new THREE.IcosahedronGeometry(10, 4), m));
  let target = null;
  const light = {
    get texture() { return target.texture; },
    /** Only when the hour changes. The ground sends back the light of the sun and of the sky, in the colour of dry earth. */
    refresh(sun) {
      T.bounce.value.copy(sun.color).multiplyScalar((sun.intensity * Math.max(0, U.sunDir.value.y)) / Math.PI).add(new THREE.Color().copy(U.zenith.value).lerp(U.horizon.value, 0.5).multiplyScalar(0.6)).multiply(new THREE.Color('#9b8562'));
      target = generator.fromScene(scene, 0, 0.1, 100, target ? { renderTarget: target } : {});
    },
  };
  light.refresh(first); return light; // materials need the texture before the first change of hour
}

/* ---------- soft shadows: percentage-closer soft shadows, the blur grows with the distance to the caster ---------- */
// Reads the shadow map of the light without its comparison sampler, which WebGL2 cannot do: there, the page widens the ordinary PCF filter.
export function softShadow(sun, spread) {
  return () => {
    const { shadow } = sun, depth = shadow.map.depthTexture, size = shadow.mapSize.x, at = lightShadowMatrix(sun).mul(positionWorld), uvz = vec3(at.x, at.y.oneMinus(), at.z.add(shadow.bias)), spin = interleavedGradientNoise(screenCoordinate.xy).mul(6.283);
    const disc = (i, n, r) => { const a = i.toFloat().mul(2.39996).add(spin), q = i.toFloat().add(0.5).div(n).sqrt().mul(r); return vec2(a.cos().mul(q), a.sin().mul(q)); };
    return Fn(() => {
      const range = shadow.camera.far - shadow.camera.near, metres = shadow.camera.right - shadow.camera.left, sum = float(0).toVar(), n = float(0).toVar(), lit = float(0).toVar();
      Loop(5, ({ i }) => { const d = textureLoad(depth, ivec2(uvz.xy.add(disc(i, 5, spread * 9 / metres)).mul(size).clamp(0, size - 1))).x, blocks = step(d, uvz.z.sub(0.0004)); sum.addAssign(d.mul(blocks)); n.addAssign(blocks); });
      const gap = uvz.z.sub(sum.div(max(n, 1))).mul(range), radius = gap.mul(spread / metres).clamp(0.6 / size, spread * 12 / metres); // the sun's disc seen as `spread` metres of blur per metre of distance
      Loop(9, ({ i }) => { lit.addAssign(texture(depth, uvz.xy.add(disc(i, 9, radius))).compare(uvz.z)); });
      const inside = step(uvz.xy.sub(0.5).abs().x, 0.5).mul(step(uvz.xy.sub(0.5).abs().y, 0.5)).mul(step(uvz.z, 1));
      return mix(1, lit.div(9), inside.mul(shadow.intensity));
    })();
  };
}

/* ---------- the post-processing chain: built only for what is active ---------- */
export function buildChain(renderer, scene, camera, active) {
  const wants = Object.fromEntries(['post', 'bloom', 'rayons', 'gtao'].map((k) => [k, active(k)])); if (!Object.values(wants).some(Boolean)) return null;
  const pipe = new THREE.RenderPipeline(renderer), beauty = pass(scene, camera), owned = [beauty]; let out = beauty.getTextureNode('output');
  if (wants.bloom) beauty.setMRT(mrt({ output, emissive }));
  if (wants.gtao) { // depth and normal prepass, then GTAO at half resolution, fed into the ambient term of the lighting: as in E1
    const before = pass(scene, camera, { samples: 0 }); before.transparent = false; before.setMRT(mrt({ output: normalView }));
    const node = ao(before.getTextureNode('depth'), before.getTextureNode(), camera); node.resolutionScale = 0.5; node.radius.value = 2.2; node.scale.value = 1.3;
    beauty.contextNode = builtinAOContext(node.getTextureNode().sample(screenUV).r); owned.push(before, node);
  }
  if (wants.rayons) { // from each pixel towards the sun: what stands in front of the bright sky cuts the beam
    const STEPS = 28, sky = beauty.getTextureNode('output'), sun = T.sunScreen;
    const beams = rtt(Fn(() => {
      const from = screenUV.toVar(), way = sun.xy.sub(from).div(STEPS), sum = vec3(0).toVar(), keep = float(1).toVar(); from.addAssign(way.mul(fract(interleavedGradientNoise(screenCoordinate.xy).add(T.grain))));
      Loop(STEPS, () => { const c = sky.sample(from).rgb, near = sstep(0.55, 0, length(from.sub(sun.xy).mul(vec2(T.aspect, 1)))); sum.addAssign(c.mul(sstep(0.45, 1.2, dot(c, vec3(0.4, 0.5, 0.1)))).mul(near.mul(near)).mul(keep)); keep.mulAssign(0.967); from.addAssign(way); });
      return sum.div(STEPS).mul(sun.z);
    })(), null, null, { resolutionScale: 0.5, depthBuffer: false });
    out = out.add(beams); owned.push(beams);
  }
  if (wants.bloom) { const node = bloom(beauty.getTextureNode('emissive'), 0.75, 0.45, 0); out = out.add(node); owned.push(node); }
  pipe.outputNode = out;
  return { render: () => pipe.render(), dispose() { pipe.dispose(); for (const n of owned) n.dispose(); }, wants };
}
const spot = new THREE.Vector3();
export function aimBeams(camera, U) { // where the sun falls on the screen, and how much it counts once it leaves it
  spot.copy(U.sunDir.value).multiplyScalar(1000).add(camera.position).project(camera);
  const seen = spot.z < 1 ? Math.max(0, 1 - Math.max(0, Math.max(Math.abs(spot.x), Math.abs(spot.y)) - 1) / 0.6) : 0;
  T.sunScreen.value.set(spot.x * 0.5 + 0.5, 0.5 - spot.y * 0.5, seen); T.aspect.value = camera.aspect;
}

/* ---------- wingtip vortices: one ribbon per wing, carried by the air once the tip has left it ---------- */
export function createTrails(group) {
  const N = 48, geometry = new THREE.BufferGeometry(), at = new THREE.BufferAttribute(new Float32Array(N * 4 * 3), 3), fade = new THREE.BufferAttribute(new Float32Array(N * 4), 1), side = new THREE.BufferAttribute(new Float32Array(N * 4), 1), index = [], strength = uniform(0);
  at.setUsage(THREE.DynamicDrawUsage); fade.setUsage(THREE.DynamicDrawUsage);
  for (let t = 0; t < 2; t++) for (let i = 0; i < N; i++) { const a = (t * N + i) * 2; side.array[a] = -1; side.array[a + 1] = 1; if (i + 1 < N) index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  geometry.setAttribute('position', at); geometry.setAttribute('aFade', fade); geometry.setAttribute('aSide', side); geometry.setIndex(index);
  const m = new THREE.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide }), across = attribute('aSide', 'float').toVarying(); m.colorNode = color('#ffffff'); m.opacityNode = attribute('aFade', 'float').toVarying().mul(sstep(1, 0.1, across.abs())).mul(strength);
  const mesh = new THREE.Mesh(geometry, m); mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 5;
  const tips = [1, -1].map((s) => new THREE.Vector3(s * 0.42, 0.12, -0.1)), past = [[], []], p = new THREE.Vector3(), d = new THREE.Vector3(), e = new THREE.Vector3();
  return {
    mesh,
    update(camera, roll) {
      if (!mesh.visible) { past[0].length = past[1].length = 0; return; }
      strength.value += (0.16 + Math.min(1, Math.abs(roll) * 1.6) * 0.5 - strength.value) * 0.05;
      group.updateWorldMatrix(true, false);
      past.forEach((list, t) => {
        const tip = p.copy(tips[t]).applyMatrix4(group.matrixWorld); if (!list.length || list[0].distanceTo(tip) > 0.18) { if (list.length && list[0].distanceTo(tip) > 20) list.length = 0; list.unshift(tip.clone()); if (list.length > N - 1) list.pop(); }
        for (let i = 0; i < N; i++) {
          const a = i ? list[Math.min(i - 1, list.length - 1)] : tip, b = list[Math.min(i, list.length - 1)], o = (t * N + i) * 2, w = 0.012 + i * 0.0035; d.subVectors(a, b); if (d.lengthSq() < 1e-6) d.set(0, 0, 1); e.subVectors(camera.position, a).cross(d).normalize().multiplyScalar(w);
          const curl = Math.sin(i * 0.8 + t * 3.14) * i * 0.0022; at.setXYZ(o, a.x - e.x, a.y - e.y + curl, a.z - e.z); at.setXYZ(o + 1, a.x + e.x, a.y + e.y + curl, a.z + e.z);
          const f = Math.min(1, i / 4) * (1 - i / (N - 1)) ** 1.5 * Math.min(1, Math.max(0, camera.position.distanceTo(a) - 1.2) / 2) * (i <= list.length ? 1 : 0); fade.array[o] = fade.array[o + 1] = f;
        }
      });
      at.needsUpdate = fade.needsUpdate = true;
    },
  };
}
