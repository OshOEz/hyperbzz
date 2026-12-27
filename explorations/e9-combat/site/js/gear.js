// Wings made by code, hung on the bee's torso bone or on a hornet.
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial } from 'three';

/** Hangs `object`, placed in the model's own axes, on a bone. The rig must be in its rest pose. */
function hang(rig, role, object, [x, y, z]) {
  object.position.set(x, y, z);
  rig.model.add(object);
  rig.model.updateWorldMatrix(true, true);
  rig.bone(role).attach(object);
  return object;
}

// Outline of the left wing in its own plane, hinge at the origin.
const OUTLINE = [[0, 0.02], [0.13, 0.15], [0.29, 0.2], [0.41, 0.13], [0.4, 0.0], [0.27, -0.07], [0.1, -0.05]], RIB = [0.22, 0.06, 0.025];

const wingMaterial = new MeshStandardMaterial({
  color: 0xe4f6ff, emissive: 0x9fd4ff, emissiveIntensity: 0.25, roughness: 0.25, flatShading: true,
  transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false, forceSinglePass: true,
});
export function wingMesh(side) {
  const points = OUTLINE.flatMap((p, i) => [[...p, 0], [...OUTLINE[(i + 1) % OUTLINE.length], 0], RIB]);
  const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points.flatMap(([x, y, z]) => [side * x, y, -z]), 3));
  geometry.computeVertexNormals();
  const wing = new Mesh(geometry, wingMaterial); wing.userData.side = side; return wing;
}
export function addWings(rig) {
  const { position } = rig.info.anchors.back;
  return [1, -1].map((side) => {
    const hinge = new Group(), wing = wingMesh(side); hinge.add(wing);
    hang(rig, 'torso', hinge, [side * 0.035, position[1], position[2] + 0.015]);
    return wing;
  });
}

/** 10 beats per second: six images per beat at 60 Hz, so no temporal aliasing. */
export function beatWings(wings, t, { flap, fold }) {
  for (const wing of wings) {
    const { side } = wing.userData, sweep = 0.45 + 0.7 * fold + flap * 0.6 * Math.sin(2 * Math.PI * 10 * t);
    wing.rotation.set(0.25 * flap * Math.cos(2 * Math.PI * 10 * t), side * sweep, side * (0.12 - 0.75 * fold), 'YXZ');
  }
}
