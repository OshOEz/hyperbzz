// Stand-in props made by code, hung on bones: wings, hat, box, boots.
import { BufferGeometry, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const paint = (color, roughness = 0.7) => new MeshStandardMaterial({ color, roughness });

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

export function addWings(rig) {
  const material = new MeshStandardMaterial({
    color: 0xe4f6ff, emissive: 0x9fd4ff, emissiveIntensity: 0.25, roughness: 0.25, flatShading: true,
    transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false, forceSinglePass: true,
  });
  const { position } = rig.info.anchors.back;
  return [1, -1].map((side) => {
    const points = OUTLINE.flatMap((p, i) => [[...p, 0], [...OUTLINE[(i + 1) % OUTLINE.length], 0], RIB]);
    const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points.flatMap(([x, y, z]) => [side * x, y, -z]), 3));
    geometry.computeVertexNormals();
    const hinge = new Group(), wing = new Mesh(geometry, material);
    hinge.add(wing);
    hang(rig, 'torso', hinge, [side * 0.035, position[1], position[2] + 0.015]);
    wing.userData.side = side;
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

function boater([width]) {
  const hat = new Group(), r = width * 0.27, straw = paint(0xf3dfae);
  const add = (geometry, material, y) => { const m = new Mesh(geometry, material); m.position.y = y; hat.add(m); };
  add(new CylinderGeometry(r * 1.75, r * 1.75, 0.018, 28), straw, 0);
  add(new CylinderGeometry(r, r, 0.095, 28), straw, 0.05);
  add(new CylinderGeometry(r * 1.02, r * 1.02, 0.03, 28), paint(0x8f6fd6), 0.026);
  return hat;
}

function parcel() {
  const box = new Group(), side = 0.13;
  box.add(new Mesh(new RoundedBoxGeometry(side, side, side, 2, 0.012), paint(0x4fb3e8)));
  box.add(new Mesh(new RoundedBoxGeometry(side * 1.03, side * 1.03, 0.028, 1, 0.004), paint(0xfff3d6)));
  box.add(new Mesh(new RoundedBoxGeometry(0.028, side * 1.03, side * 1.03, 1, 0.004), paint(0xfff3d6)));
  return box;
}

function boot({ size: [w, h, d], ankle }) {
  const boot = new Group(), rubber = paint(0xe8513f, 0.45), sole = paint(0xfff3d6);
  const add = (geometry, material, x, y, z) => { const m = new Mesh(geometry, material); m.position.set(x, y, z); boot.add(m); };
  const low = h * 0.82; // rigid on the foot bone: a taller boot would let the shin through when the ankle bends
  add(new RoundedBoxGeometry(w * 1.16, 0.034, d * 1.14, 3, 0.016), sole, 0, 0.008, 0);
  add(new RoundedBoxGeometry(w * 1.1, low, d * 1.08, 5, low * 0.4), rubber, 0, low / 2 + 0.004, 0);
  add(new CylinderGeometry(w * 0.52, w * 0.52, h * 0.5, 20), rubber, 0, h * 0.68, ankle);
  add(new CylinderGeometry(w * 0.56, w * 0.56, 0.024, 20), sole, 0, h * 0.93, ankle);
  return boot;
}

export function addProps(rig) {
  const { head, handR, footL, footR } = rig.info.anchors, [x, y, z] = head.position;
  const hat = boater(head.size);
  hat.rotation.x = -0.12;
  return {
    hat: hang(rig, 'head', hat, [x, y - 0.03, z - 0.03]), box: hang(rig, 'foreArmR', parcel(), handR.position),
    boots: [hang(rig, 'footL', boot(footL), footL.position), hang(rig, 'footR', boot(footR), footR.position)],
  };
}
