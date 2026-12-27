// A very plain stadium: one straight glass tube, two lanes, two stands, two bees in plumber's clothes (cap and dungarees).
import * as THREE from 'three';

const SKY = 0x2b1d4a, HONEY = 0xffc53d, LANE = 1.05, SPAN = 260;
const mat = (color, extra) => new THREE.MeshLambertMaterial({ color, ...extra });
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

function bee(color) {
  const g = new THREE.Group(), cloth = mat(color), black = mat(0x2a2030), honey = mat(HONEY), ball = new THREE.SphereGeometry(1, 20, 14);
  const add = (geometry, material, p, s = [1, 1, 1], parent = g) => { const m = new THREE.Mesh(geometry, material); m.position.set(...p); m.scale.set(...s); parent.add(m); return m; };
  add(ball, honey, [0, 0, 0], [0.42, 0.42, 0.62]);
  add(new THREE.TorusGeometry(0.4, 0.06, 8, 24), black, [0, 0, -0.12]);
  add(ball, cloth, [0, -0.05, 0.24], [0.45, 0.43, 0.46]); // dungarees, seen from behind
  for (const x of [-0.2, 0.2]) add(new THREE.BoxGeometry(0.09, 0.05, 0.62), cloth, [x, 0.38, -0.06]).rotation.x = 0.1;
  for (const x of [-0.2, 0.2]) add(ball, mat(0xffe08a), [x, 0.36, -0.33], [0.06, 0.05, 0.06]);
  add(ball, honey, [0, 0.12, -0.72], [0.33, 0.33, 0.32]);
  for (const x of [-0.16, 0.16]) add(ball, black, [x, 0.12, -0.97], [0.08, 0.11, 0.06]);
  add(new THREE.SphereGeometry(0.36, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), cloth, [0, 0.2, -0.7]);
  add(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 20), cloth, [0, 0.22, -0.98]);
  const wing = mat(0xffffff, { transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  g.wings = [-1, 1].map((side) => { const pivot = new THREE.Group(); pivot.position.set(side * 0.15, 0.38, -0.1); add(ball, wing, [side * 0.42, 0, 0.05], [0.42, 0.02, 0.22], pivot); g.add(pivot); return pivot; });
  return g;
}

function stands(scene) {
  const step = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 1, SPAN + 40), mat(0x4a3778), 12), m = new THREE.Matrix4(), c = new THREE.Color();
  const seats = 150, crowd = [0, 1].map(() => new THREE.InstancedMesh(new THREE.BoxGeometry(0.62, 0.85, 0.5), mat(0xffffff), 6 * seats));
  const shirts = [0xff7b6b, 0x7bd88f, 0xffd166, 0xb9a2ff, 0x6ec6ff, 0xfff6e0];
  let k = 0;
  for (const side of [-1, 1]) for (let row = 0; row < 6; row++) {
    step.setMatrixAt(k++, m.makeTranslation(side * (6.5 + row * 1.5), -2.6 + row * 0.95, 20 - SPAN / 2));
    for (let i = 0; i < seats; i++) {
      const half = crowd[(i + row) % 2], n = (half.used = (half.used ?? 0) + 1) - 1;
      half.setMatrixAt(n, m.makeTranslation(side * (6.4 + row * 1.5), -1.7 + row * 0.95, 14 - i * 1.7 + (row % 2) * 0.6));
      half.setColorAt(n, c.setHex(shirts[(i * 7 + row * 5 + (side > 0 ? 3 : 0)) % shirts.length]));
    }
  }
  crowd.forEach((h) => { h.count = h.used; });
  scene.add(step, ...crowd);
  return crowd;
}

function banner() { // black and cream squares, no text
  const c = Object.assign(document.createElement('canvas'), { width: 128, height: 32 }), x = c.getContext('2d');
  for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#fff6e0' : '#2a2030'; x.fillRect(i * 8, j * 8, 8, 8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; return t;
}

export function createScene(holder) {
  const renderer = new THREE.WebGLRenderer({ antialias: true }), scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, 0.1, 220);
  renderer.setPixelRatio(Math.min(2, devicePixelRatio)); holder.append(renderer.domElement);
  scene.background = new THREE.Color(SKY); scene.fog = new THREE.Fog(SKY, 40, 170);
  const sun = new THREE.DirectionalLight(0xffe2b0, 2.2); sun.position.set(-6, 12, 8); scene.add(sun, new THREE.HemisphereLight(0xcdbcff, 0x5a4a2a, 1.6));

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, SPAN + 60), mat(0x5b4691)); ground.rotation.x = -Math.PI / 2; ground.position.set(0, -3.1, -SPAN / 2 + 20); scene.add(ground);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.4, SPAN, 28, 1, true), mat(0xcdbcff, { transparent: true, opacity: 0.13, side: THREE.BackSide, depthWrite: false })); tube.rotation.x = Math.PI / 2; tube.position.z = 15 - SPAN / 2; scene.add(tube);
  const rings = new THREE.InstancedMesh(new THREE.TorusGeometry(3.4, 0.09, 8, 36), mat(HONEY), SPAN / 5), m = new THREE.Matrix4();
  for (let i = 0; i < rings.count; i++) rings.setMatrixAt(i, m.makeTranslation(0, 0, 10 - i * 5)); scene.add(rings);
  for (const [x, color] of [[-LANE, 0xe5484d], [LANE, 0x3fae5a]]) { const lane = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.04, SPAN), mat(color, { transparent: true, opacity: 0.5 })); lane.position.set(x, -2.35, 15 - SPAN / 2); scene.add(lane); }

  const start = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.06, 0.3), mat(0xfff6e0)); start.position.set(0, -2.3, -1.1); scene.add(start);
  const finish = new THREE.Group(), check = new THREE.MeshBasicMaterial({ map: banner(), side: THREE.DoubleSide });
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.1), check); cloth.position.y = 2.6; const line = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.1), check); line.rotation.x = -Math.PI / 2; line.position.y = -2.28; finish.add(cloth, line); scene.add(finish);
  const crowd = stands(scene);

  const bees = [bee(0xe5383b), bee(0x2fa84f)]; bees.forEach((b, i) => { b.position.x = i ? LANE : -LANE; scene.add(b); });
  const confetti = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.13, 0.2), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), 160), dummy = new THREE.Object3D(), c = new THREE.Color();
  const bits = Array.from({ length: 160 }, (_, i) => { confetti.setColorAt(i, c.setHex([HONEY, 0xe5383b, 0x2fa84f, 0xb9a2ff, 0xfff6e0][i % 5])); return { x: (Math.random() - 0.5) * 5, y: 2.6 + Math.random() * 4, z: (Math.random() - 0.5) * 7, s: 1 + Math.random(), r: Math.random() * 6 }; });
  confetti.visible = false; confetti.frustumCulled = false; scene.add(confetti);

  let lift = 0.24;
  const resize = () => { const w = holder.clientWidth, h = holder.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(holder); resize();

  return {
    // red, green: { x, v }; cheer: seconds since the player's arrival or null; winner: 0 (red) or 1 (green); raised: a panel covers the bottom
    draw(now, red, green, length, cheer, winner, raised) {
      finish.position.z = -length - 1.05;
      [red, green].forEach((s, i) => {
        const b = bees[i], won = cheer !== null && winner === i, spin = won && !calm ? Math.min(1, cheer / 1.4) : 0;
        b.position.z = -s.x; b.position.y = -0.55 + Math.sin(now * 3 + i * 2) * 0.08 + Math.sin(spin * Math.PI) * 1.3;
        b.rotation.set(-Math.min(0.25, s.v * 0.016) - spin * Math.PI * 2, 0, Math.sin(now * 2.1 + i) * 0.05);
        const flap = Math.sin(now * (30 + s.v * 4) + i) * 0.6; b.wings[0].rotation.z = -flap - 0.2; b.wings[1].rotation.z = flap + 0.2;
      });
      const excited = calm ? 0 : cheer === null ? 0.12 + red.v * 0.012 : 0.45;
      crowd.forEach((h, i) => { h.position.y = Math.abs(Math.sin(now * 5 + (i * Math.PI) / 2)) * excited; });
      const turn = cheer === null ? 0 : calm ? 0.55 : Math.min(1, cheer / 2.2) ** 0.6 * 0.72, a = turn * Math.PI, far = 6.2 - turn * 2, side = -0.2 - turn * (LANE - 0.2);
      // The camera turns around the bee without ever leaving the tube.
      camera.position.set(Math.min(2.2, side + Math.sin(a) * far), 1.25, -red.x + Math.cos(a) * far); camera.lookAt(side, -0.35, -red.x - (cheer === null ? 3 : Math.max(0, 3 - cheer * 8)));
      lift += ((raised ? 0.24 : 0) - lift) * 0.12; // the bees stay above the panel
      camera.setViewOffset(holder.clientWidth, holder.clientHeight, 0, lift * holder.clientHeight, holder.clientWidth, holder.clientHeight);
      const fov = 62 + (calm ? 0 : red.v * 0.9); if (Math.abs(fov - camera.fov) > 0.1) { camera.fov = fov; camera.updateProjectionMatrix(); }
      confetti.visible = cheer !== null && winner === 0;
      if (confetti.visible) { bits.forEach((p, i) => { dummy.position.set(p.x + Math.sin(now * 2 + p.r) * 0.2, 2.6 - ((cheer * p.s * 1.5 + p.y) % 5), -red.x + p.z); dummy.rotation.set(now * p.s * 2 + p.r, p.r, now * p.s); dummy.updateMatrix(); confetti.setMatrixAt(i, dummy.matrix); }); confetti.instanceMatrix.needsUpdate = true; }
      renderer.render(scene, camera);
    },
  };
}
