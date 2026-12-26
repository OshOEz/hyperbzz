// What is hung on her bones by code: her wings, for now.
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, type Object3D } from 'three';
import type { Rig, Role, Triple } from './rig.ts';

/** Hangs `object`, placed in the axes of the model, on a bone. The rig must be in its rest pose. */
export function hang(rig: Rig, role: Role, object: Object3D, position: Triple): void {
  object.position.set(...position);
  rig.model.add(object);
  rig.model.updateWorldMatrix(true, true);
  rig.bone(role).attach(object);
}

// Outline of the left wing in its own plane, hinge at the origin.
const OUTLINE = [[0, 0.02], [0.13, 0.15], [0.29, 0.2], [0.41, 0.13], [0.4, 0.0], [0.27, -0.07], [0.1, -0.05]], RIB = [0.22, 0.06, 0.025];

export function addWings(rig: Rig): Mesh[] {
  const material = new MeshStandardMaterial({
    color: 0xe4f6ff, emissive: 0x9fd4ff, emissiveIntensity: 0.25, roughness: 0.25, flatShading: true,
    transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false, forceSinglePass: true,
  });
  const [, y, z] = rig.info.anchors.back.position;
  return [1, -1].map(side => {
    const points = OUTLINE.flatMap((p, i) => [[...p, 0], [...OUTLINE[(i + 1) % OUTLINE.length], 0], RIB]);
    const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points.flatMap(([a, b, c]) => [side * a, b, -c]), 3));
    geometry.computeVertexNormals();
    const hinge = new Group(), wing = new Mesh(geometry, material);
    hinge.add(wing);
    hang(rig, 'torso', hinge, [side * 0.035, y, z + 0.015]);
    wing.userData.side = side;
    return wing;
  });
}

/** 10 beats per second: six images per beat at 60 Hz, so no temporal aliasing. */
export function beatWings(wings: Mesh[], t: number, { flap, fold }: { flap: number; fold: number }): void {
  for (const wing of wings) {
    const side: number = wing.userData.side, sweep = 0.45 + 0.7 * fold + flap * 0.6 * Math.sin(2 * Math.PI * 10 * t);
    wing.rotation.set(0.25 * flap * Math.cos(2 * Math.PI * 10 * t), side * sweep, side * (0.12 - 0.75 * fold), 'YXZ');
  }
}
