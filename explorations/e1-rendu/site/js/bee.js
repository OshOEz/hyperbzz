// Placeholder bee, drawn by code. The real one will be a GLB: replace createBee() and keep its contract,
// { group, update(seconds) } with the head towards +Z and a body about 2 units long.
import * as THREE from 'three/webgpu';
import { positionLocal, normalView, positionViewDirection, float } from 'three/tsl';
import { paint, merge, blob, stick } from './shapes.js';

export function createBee() {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const honey = '#ffb31a', dark = '#3a2430', cream = '#ffd057';
  const bands = [dark, honey, dark, honey, dark, honey, honey, honey];
  const abdomen = new THREE.SphereGeometry(1, 11, 8).rotateX(-Math.PI / 2).scale(0.62, 0.58, 0.86); // poles on Z, so each ring is a stripe
  const parts = [
    paint(abdomen, (m) => bands[Math.min(7, Math.floor((Math.acos(Math.max(-1, Math.min(1, -m.z / 0.86))) / Math.PI) * 8))], 0.07).translate(0, -0.06, -0.72),
    paint(new THREE.ConeGeometry(0.07, 0.26, 5).rotateX(-Math.PI / 2).translate(0, -0.06, -1.66), dark),
    paint(blob(0.54, 2, 0.05, 3, [0, 0.04, 0.12]), (m) => (m.z > 0.42 ? cream : honey), 0.09),
    paint(blob(0.47, 2, 0.02, 5, [0, 0.1, 0.8]), (m) => (m.y > 0.42 ? honey : '#ffc84a'), 0.05),
  ];
  for (const s of [-1, 1]) {
    parts.push(
      paint(blob(0.2, 1, 0, 1, [s * 0.32, 0.16, 1.04], [0.8, 1.15, 0.75]), '#1d1420', 0.05),
      paint(blob(0.065, 0, 0, 1, [s * 0.36, 0.28, 1.19]), '#ffffff', 0),
      paint(blob(0.075, 0, 0, 1, [s * 0.3, -0.12, 1.12]), '#ff8f7a', 0),
      paint(stick(V(s * 0.12, 0.5, 0.95), V(s * 0.24, 0.86, 1.12), 0.028, 0.022, 4), dark), paint(stick(V(s * 0.24, 0.86, 1.12), V(s * 0.34, 0.9, 1.4), 0.022, 0.02, 4), dark),
      paint(blob(0.07, 0, 0, 1, [s * 0.34, 0.9, 1.42]), dark),
    );
    for (const z of [0.36, 0.08, -0.2]) parts.push(paint(stick(V(s * 0.3, -0.32, z), V(s * 0.42, -0.62, z - 0.12), 0.055, 0.04, 4), dark), paint(stick(V(s * 0.42, -0.62, z - 0.12), V(s * 0.34, -0.8, z - 0.34), 0.045, 0.03, 4), dark));
  }
  const group = new THREE.Group();
  const body = new THREE.Mesh(merge(parts), new THREE.MeshLambertNodeMaterial({ vertexColors: true, flatShading: true }));
  body.castShadow = true; group.add(body);

  // Translucent wings: a faceted fan, more opaque at grazing angles (Fresnel term).
  const outline = [[0, 0], [0.35, 0.3], [0.85, 0.46], [1.3, 0.36], [1.5, 0.06], [1.3, -0.2], [0.75, -0.26], [0.3, -0.14]];
  const wingPoints = outline.slice(1).flatMap(([x, z], i) => { const n = outline[(i + 2) % outline.length] ?? outline[0]; return [V(0.55, 0.05, 0.06), V(x, 0, z), V(n[0], 0, n[1])]; });
  wingPoints.push(V(0.55, 0.05, 0.06), V(0, 0, 0), V(0.35, 0, 0.3));
  const wingMaterial = new THREE.MeshLambertNodeMaterial({ vertexColors: true, flatShading: true, transparent: true, side: THREE.DoubleSide, depthWrite: false, forceSinglePass: true });
  wingMaterial.opacityNode = float(0.5).add(float(1).sub(normalView.dot(positionViewDirection).abs()).mul(0.4)).add(positionLocal.x.abs().mul(0.05));
  wingMaterial.emissive = new THREE.Color('#5a7fa0');
  const wings = [-1, 1].map((s) => {
    const g = new THREE.BufferGeometry().setFromPoints(wingPoints).scale(s, 1, 1).rotateY(s * 0.42);
    const w = new THREE.Mesh(paint(g, '#e8f7ff', 0.12, 3), wingMaterial);
    w.position.set(s * 0.16, 0.5, 0.05); w.renderOrder = 2; group.add(w); return w;
  });
  return {
    group,
    update(t) {
      const beat = Math.sin(t * 58); // about 9 beats a second: slower than a real bee (about 230), so that 60 images a second can show it
      wings.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (0.28 + beat * 0.62); w.rotation.y = (i ? 1 : -1) * Math.cos(t * 58) * 0.16; });
      body.position.y = -beat * 0.03;
      body.rotation.x = Math.sin(t * 2.1) * 0.05;
    },
  };
}
