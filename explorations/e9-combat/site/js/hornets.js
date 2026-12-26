// The opponents: static models placed in the camera's own space, so that each one stays under its zone of the screen.
import * as THREE from 'three/webgpu';
import { loader } from './bee.js';
import { beatWings, wingMesh } from './gear.js';
import { PLACES, kindOf } from './rhythm.js';

const white = new THREE.MeshBasicNodeMaterial({ color: new THREE.Color(1.6, 1.6, 1.6), fog: false }); // hit flash: one flat colour, no shading
const NEAR = 8.5, FAR = 11.5, QUEEN = 11; // metres from the lens
const ease = (rate, dt) => 1 - Math.exp(-rate * dt), v = new THREE.Vector3(), w = new THREE.Vector3(), beats = { flap: 1, fold: 0 };

export async function createHornets(scene) {
  const [near, far, queen] = await Promise.all(['frelon-t3', 'frelon-artilleur', 'reine'].map((n) => loader.loadAsync(`./modeles/adv-${n}.glb`)));
  function body(gltf, size) {
    const box = new THREE.Box3().setFromObject(gltf.scene), height = box.max.y - box.min.y, model = gltf.scene.clone(), group = new THREE.Group(), wings = [1, -1].map(wingMesh);
    model.position.y = -(box.min.y + height * 0.55); let skin; model.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; skin = o.material = o.material.clone(); } }); // its own material: the impact light is per body
    const ghost = model.clone(); ghost.traverse((o) => { if (o.isMesh) o.material = white; }); group.add(model, ghost);
    for (const wing of wings) { const hinge = new THREE.Group(); hinge.position.set(wing.userData.side * 0.04, height * 0.08, -0.1 * height); hinge.scale.setScalar(1.25 * height); hinge.add(wing); group.add(hinge); }
    group.scale.setScalar(size / height); group.visible = false; scene.add(group);
    return { group, model, white: ghost, skin, scale: size / height, wings, local: new THREE.Vector3(), alive: false, fall: 0, knock: 0, lunge: 0 };
  }
  const swarm = Array.from({ length: PLACES }, (_, p) => body(kindOf(p) === 'dard' ? far : near, 1.9)), boss = body(queen, 4.2), all = [...swarm, boss];
  let clock = 0;
  return {
    all, swarm, boss, flap: (h, t) => beatWings(h.wings, t, beats),
    of: (place, isQueen) => (isQueen ? boss : swarm[place]),
    hide() { for (const h of all) { h.alive = false; h.group.visible = false; h.fall = 0; } },
    /** `ray(place, out)` gives the direction of a zone in camera space, with z = -1. Place null means the middle of all of them. */
    update(dt, camera, ray, bee, foes, isQueen) {
      clock += dt;
      const alive = new Set(foes.map((f) => this.of(f.place, isQueen)));
      all.forEach((h, i) => {
        const up = alive.has(h);
        if (up && !h.alive) { ray(h === boss ? null : i, h.local); h.local.multiplyScalar(h === boss ? QUEEN : kindOf(i) === 'dard' ? FAR : NEAR); h.local.x += (h.local.x < 0 ? -1 : 1) * 9; h.local.y += 3; h.group.rotation.z = 0; h.fall = 0; h.knock = h.lunge = 0; } // comes in from the side
        if (!up && h.alive) h.fall = 0.001;
        h.alive = up; h.group.visible = up || h.fall > 0; if (!h.group.visible) return;
        if (h.fall) { h.fall += dt; h.local.y -= h.fall * 14 * dt; h.group.rotateZ(dt * 9); if (h.fall > 1) { h.fall = 0; h.group.visible = false; } }
        else { ray(h === boss ? null : i, v); v.multiplyScalar(h === boss ? QUEEN : kindOf(i) === 'dard' ? FAR : NEAR); v.y += 0.12 * Math.sin(clock * 3.1 + i * 2); h.local.lerp(v, ease(3.2, dt)); }
        h.knock *= Math.exp(-dt * 7); h.lunge = Math.max(0, h.lunge - dt / 0.42);
        const reach = Math.sin(Math.PI * h.lunge) * 0.55; // out and back, more than halfway to the bee
        h.group.position.copy(h.local).applyMatrix4(camera.matrixWorld);
        w.subVectors(bee, h.group.position); h.group.position.addScaledVector(w, reach - h.knock * 0.16);
        if (!h.fall) { v.copy(bee).lerp(camera.position, 0.5); h.group.lookAt(v); h.group.rotateX(0.25 + h.lunge * 0.5 - h.knock * 0.7); } // an Object3D looks along +z, like the models
        beatWings(h.wings, clock + i * 0.03, beats);
      });
    },
  };
}
