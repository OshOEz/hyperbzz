// The bench of what she wears: the bee of the game, dressed and posed by the game's own code, seen from fixed angles on an even background.
// Not part of the built site: `outils/capture.mjs --page tenues` serves it, and calls `sheet` or `coats` in the page.
import type { Coat, Town } from '../../../commun/towns.ts';
import { Box3, Color, DirectionalLight, HemisphereLight, Mesh, NeutralToneMapping, PerspectiveCamera, Scene, Sphere, SkinnedMesh, Vector3 } from 'three/webgpu';
import { loadBee, type Rest } from '../bee/bee.ts';
import { anchorOf } from '../bee/gear.ts';
import { createRenderer } from '../renderer.ts';
import { createTerrace } from '../scene/terrace.ts';

/** `seconds` decides the wing beat, `roll` the turn, `rest` the pose when she does not fly, as in `Bee.update`. */
type Row = { label: string; items: string[]; seconds?: number; roll?: number; rest?: Rest };
const FAR = 5.2, CENTRE = new Vector3(0, 0.38, 0), SETTLED = new Vector3(0, -0.05, 0), WHOLE = 1.17, SEATED = 0.3; // metres and radians: the distance of the game's view, the middle of her in the air and on her chair, what a picture of the whole of her shows around it, and scene.ts
/** Around her from straight behind, positive to her right, and above her: radians. `jeu` is the view of the game, `sac` the one over the open bag. */
const ANGLES = { jeu: [0.5, 0.27], sac: [2.2, 0.12], face: [Math.PI, 0], dos: [0, 0], gauche: [-Math.PI / 2, 0], droite: [Math.PI / 2, 0], dessus: [0, 1.5] } as const;

const canvas = document.querySelector<HTMLCanvasElement>('#stage')!, { renderer } = await createRenderer(canvas), scene = new Scene(), camera = new PerspectiveCamera(20, 1, FAR - 1.6, 20), sun = new DirectionalLight('#ffdfa6', 4.8), terrace = createTerrace();
let prepared = 0;
const bee = await loadBee(async () => { prepared++; }, false);
bee.carry(terrace.cup);
terrace.group.rotation.y = -SEATED;
scene.background = new Color('#dfe6ee');
// The light of the game with the sun at 32°, from the table of sky.ts.
scene.add(new HemisphereLight(new Color('#1f7fe6').lerp(new Color('#ffffff'), 0.35), new Color('#b98a5e').lerp(new Color('#bfe3fa'), 0.3), 3.1), sun, sun.target, bee.group, terrace.group);
Object.assign(renderer, { toneMapping: NeutralToneMapping, toneMappingExposure: 1.02 });

/** What she wears, without the meshes of her own body, in a sphere. */
function around(own: Set<Mesh>): Sphere {
  const box = new Box3();
  bee.group.updateWorldMatrix(true, true);
  bee.group.traverseVisible(o => { if (o instanceof Mesh && !own.has(o)) box.expandByObject(o, true); });
  const sphere = box.getBoundingSphere(new Sphere());
  return sphere.set(sphere.center, Math.max(0.3, sphere.radius * 0.95));
}
const own = new Set<Mesh>();
bee.group.traverse(o => { if (o instanceof Mesh || o instanceof SkinnedMesh) own.add(o as Mesh); });

/** Looks at her from an angle, `radius` metres around `center`. */
function look(name: keyof typeof ANGLES, center: Vector3, radius: number): void {
  const [side, above] = ANGLES[name], turned = name === 'jeu' && terrace.group.visible ? Math.PI - side + SEATED : side; // she waits with her face to the view
  camera.position.set(-Math.sin(turned) * Math.cos(above), Math.sin(above), -Math.cos(turned) * Math.cos(above)).multiplyScalar(FAR).add(center);
  camera.lookAt(center);
  camera.fov = 2 * Math.atan(radius / FAR) * 180 / Math.PI; camera.updateProjectionMatrix();
  sun.position.copy(camera.position).add(new Vector3(1.5, 3, 0)); sun.target.position.copy(center);
  renderer.render(scene, camera);
}

/** Each item is hung again, so that nothing is left from the picture before. */
async function dress(label: string, items: string[], coat?: Coat): Promise<void> {
  bee.wear([], coat);
  prepared = 0;
  bee.wear([...items], coat);
  for (const end = Date.now() + 20_000; prepared < items.length;) { if (Date.now() > end) throw new Error(`${label}: never hung`); await new Promise(done => setTimeout(done, 20)); }
  await new Promise(done => setTimeout(done, 0));
}
/** One row for each outfit, one column for each angle. `close`: the picture is framed on what she wears. */
async function sheet(rows: Row[], size: number, close = false, angles = Object.keys(ANGLES) as (keyof typeof ANGLES)[]): Promise<string> {
  const band = 48, paper = Object.assign(document.createElement('canvas'), { width: angles.length * size, height: rows.length * (size + band) }), ink = paper.getContext('2d')!;
  renderer.setPixelRatio(1); renderer.setSize(size, size, false);
  ink.fillStyle = '#ffffff'; ink.fillRect(0, 0, paper.width, paper.height);
  ink.fillStyle = '#20242c'; ink.font = 'bold 17px sans-serif'; ink.textBaseline = 'middle';
  for (const [i, { label, items, seconds = 2.025, roll = 0, rest }] of rows.entries()) {
    ink.fillText(label, 8, i * (size + band) + 14);
    await dress(label, items);
    bee.update(seconds, 0, roll, 0.3, rest);
    terrace.group.visible = rest === 'coffee' || rest === 'sleep';
    const { center, radius } = close ? around(own) : { center: terrace.group.visible ? SETTLED : CENTRE, radius: WHOLE };
    for (const [j, name] of angles.entries()) {
      look(name, center, radius);
      ink.drawImage(canvas, j * size, i * (size + band) + band);
      ink.fillText(name, j * size + 8, i * (size + band) + 37);
    }
  }
  return paper.toDataURL('image/png').split(',')[1];
}
/** The coats of towns, six to a row: the view of the game, then her face. A town without a coat shows the painted one, and one with an `item` that has a model wears it. */
async function coats(towns: (Pick<Town, 'name' | 'bee'> & { coat?: Coat; item?: string })[], size: number, angles: (keyof typeof ANGLES)[] = ['jeu', 'face']): Promise<string> {
  const dressed = towns.some(({ item }) => item), across = Math.min(6, towns.length), wide = dressed ? size : size * 0.86, band = 34, tall = size + band, cell = wide * angles.length, paper = Object.assign(document.createElement('canvas'), { width: across * cell, height: Math.ceil(towns.length / across) * tall }), ink = paper.getContext('2d')!;
  renderer.setPixelRatio(1); renderer.setSize(size, size, false);
  terrace.group.visible = false;
  ink.fillStyle = '#ffffff'; ink.fillRect(0, 0, paper.width, paper.height);
  ink.fillStyle = '#20242c'; ink.font = 'bold 19px sans-serif'; ink.textAlign = 'center'; ink.textBaseline = 'middle';
  const center = dressed ? CENTRE.clone().add(new Vector3(0, 0.06, 0)) : CENTRE, radius = WHOLE * (dressed ? 1.1 : 0.9); // room for a chimney and for a kite
  for (const [i, { name, bee: called, coat, item }] of towns.entries()) {
    const left = i % across * cell, top = Math.floor(i / across) * tall;
    await dress(called, item && anchorOf(item) ? [item] : [], coat);
    bee.update(2.025, 0, 0, 0.3);
    for (const [j, angle] of angles.entries()) { look(angle, center, radius); ink.drawImage(canvas, (size - wide) / 2, 0, wide, size, left + j * wide, top, wide, size); }
    ink.fillText(`${called}, ${name}`, left + cell / 2, top + size + band / 2);
  }
  return paper.toDataURL('image/png').split(',')[1];
}
Object.assign(globalThis, { sheet, coats });
