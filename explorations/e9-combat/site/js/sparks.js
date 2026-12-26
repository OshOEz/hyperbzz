// Every flying bit of the duel in one InstancedMesh: shards of a hit, pieces of a fallen hornet, dart streaks. Ages in real time, so it runs through a hit stop.
import * as THREE from 'three/webgpu';
import { mulberry32 } from './tile.js';

const MOST = 220, HOT = [[1, 0.85, 0.25], [1, 0.55, 0.1], [0.75, 0.12, 0.05]]; // yellow, orange, red
const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color(), Z = new THREE.Vector3(0, 0, 1), side = new THREE.Vector3(), up = new THREE.Vector3();

export function createSparks(scene) {
  const material = new THREE.MeshBasicNodeMaterial({ fog: false }), mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, MOST), bits = [], rnd = mulberry32(9);
  mesh.setColorAt(0, c.set(1, 1, 1)); mesh.frustumCulled = false; mesh.count = 1; mesh.visible = false; scene.add(mesh);
  const add = (bit) => { if (bits.length >= MOST) bits.shift(); bits.push({ age: 0, spin: rnd() * 6, ...bit }); };
  return {
    mesh, get count() { return bits.length; },
    clear() { bits.length = 0; mesh.visible = false; },
    /** Directional burst: `dir` is where the blow goes, `half` the half angle of the cone in radians. */
    burst(at, dir, n, half = 0.35, speed = 13) {
      side.set(dir.z, 0, -dir.x); if (side.lengthSq() < 1e-6) side.set(1, 0, 0); side.normalize(); up.crossVectors(dir, side);
      for (let i = 0; i < n; i++) { const a = rnd() * 6.283, r = Math.tan(half) * Math.sqrt(rnd()), go = v.copy(dir).addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r).normalize(); add({ at: at.clone().addScaledVector(side, 0.5 * (rnd() - 0.5)).addScaledVector(up, 0.9 * (rnd() - 0.5)), go: go.clone().multiplyScalar(speed * (0.2 + 0.8 * rnd())), drag: 6, fall: 0, life: 0.6 * (0.7 + 0.3 * rnd()), size: 0.05 + 0.1 * rnd(), long: 2.2, hot: true }); }
    },
    /** A body bursts: pieces of its own colours that fall, and sparks everywhere. */
    pop(at, colours, size) {
      const all = () => v.set(rnd() * 2 - 1, rnd() * 2 - 0.7, rnd() * 2 - 1).normalize().clone();
      for (let i = 0; i < 35; i++) add({ at: at.clone(), go: all().multiplyScalar(size * (2 + 4 * rnd())), drag: 1.5, fall: 11, life: 0.6 + 0.3 * rnd(), size: size * (0.09 + 0.1 * rnd()), long: 1, colour: colours[i % colours.length] });
      for (let i = 0; i < 18; i++) add({ at: at.clone(), go: all().multiplyScalar(size * (6 + 6 * rnd())), drag: 5, fall: 0, life: 0.6 + 0.2 * rnd(), size: 0.07 + 0.09 * rnd(), long: 2.2, hot: true });
    },
    /** A dart so fast that only its streak shows. */
    streak(from, to, colour) { add({ at: from.clone().lerp(to, 0.5), go: to.clone().sub(from).multiplyScalar(0.001), drag: 0, fall: 0, life: 0.16, size: 0.07, long: from.distanceTo(to) / 0.07, colour, still: true }); },
    update(dt) {
      for (let i = bits.length - 1; i >= 0; i--) if ((bits[i].age += dt) > bits[i].life) bits.splice(i, 1);
      mesh.visible = bits.length > 0; mesh.count = Math.max(1, bits.length); if (!bits.length) return;
      bits.forEach((b, i) => {
        const k = b.age / b.life, slow = Math.exp(-b.drag * dt); b.go.multiplyScalar(slow); b.go.y -= b.fall * dt; if (!b.still) b.at.addScaledVector(b.go, dt);
        q.setFromUnitVectors(Z, v.copy(b.go).normalize()); const w = b.size * (b.still ? 1 - k : b.hot ? 1 - k * k : Math.min(1, 4 * (1 - k)));
        if (!b.still && !b.hot) q.setFromAxisAngle(v.set(Math.sin(b.spin), Math.cos(b.spin), 0.3).normalize(), b.spin + b.age * 9);
        mesh.setMatrixAt(i, m4.compose(b.at, q, s.set(w, w, b.still ? b.size * b.long : w * b.long)));
        if (b.hot) { const [x, y, z] = HOT[Math.min(2, Math.floor(k * 3))]; c.setRGB(x * 1.2, y * 1.2, z * 1.2); } else c.set(b.colour);
        mesh.setColorAt(i, c);
      });
      mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true;
    },
  };
}
