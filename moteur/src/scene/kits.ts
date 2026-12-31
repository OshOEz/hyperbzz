// The small buildings of a region at the halts where no village of ours stands: one file, one material, and one mesh for a whole halt. Which pieces, and where they fit: build/kits.ts. The file: explorations/e6-atelier/halte.mjs.
import { BufferAttribute, BufferGeometry, DataTexture, Group, Mesh, RepeatWrapping, SRGBColorSpace, Vector3, type InterleavedBufferAttribute, type Material, type MeshStandardMaterial, type Object3D } from 'three/webgpu';
import { attribute } from 'three/tsl';
import { loader } from '../bee/gear.ts';
import { APART, FRONT, PARTS, kitFile, type Part, type Stood } from '../build/kits.ts';
import { STYLES, type Lamp } from '../build/styles.ts';
import { RETRY, TRIES } from '../stream.ts';
import type { createBuilt } from './materials.ts';

type Built = ReturnType<typeof createBuilt>;
export type Kit = { region: string; parts: Record<Part, BufferGeometry>; material: Material };
const SIZES = { position: 3, normal: 3, uv: 2, _ao: 1, spot: 3 } as const;

/** All the parts of a halt in one geometry: one draw call, and one for its shadow. `spot`: where each corner is in the file, for its lamps. */
export function raiseKit(parts: Record<Part, BufferGeometry>, stood: Stood[]): BufferGeometry {
  const all = { position: [], normal: [], uv: [], _ao: [], spot: [] } as Record<keyof typeof SIZES, number[]>, index: number[] = [], p = new Vector3(), n = new Vector3(), up = new Vector3(0, 1, 0);
  for (const { part, at, size = 1, thin = 1, yaw = 0 } of stood) {
    const from = all._ao.length, { attributes, index: corners } = parts[part], { position, normal, uv, _ao } = attributes as Record<string, BufferAttribute | InterleavedBufferAttribute>;
    for (let i = 0; i < position.count; i++) {
      all.spot.push(position.getX(i), position.getY(i), position.getZ(i));
      p.set(position.getX(i) - APART * PARTS.indexOf(part), position.getY(i), position.getZ(i)); if (thin !== 1) p.x = FRONT.x + (p.x - FRONT.x) * thin;
      p.multiplyScalar(size).applyAxisAngle(up, yaw); all.position.push(p.x + at[0], p.y + at[1], p.z + at[2]);
      n.set(normal.getX(i), normal.getY(i), normal.getZ(i)).applyAxisAngle(up, yaw); all.normal.push(n.x, n.y, n.z);
      all.uv.push(uv.getX(i), uv.getY(i)); all._ao.push(_ao.getX(i));
    }
    for (let i = 0; i < corners!.count; i++) index.push(from + corners!.getX(i));
  }
  const geometry = new BufferGeometry().setIndex(index);
  for (const [name, size] of Object.entries(SIZES)) geometry.setAttribute(name, new BufferAttribute(new Float32Array(all[name as keyof typeof SIZES]), size));
  return geometry;
}
const modelOf = (built: Built, maps: Parameters<Built['model']>[0], lamps: Lamp[]) => built.model(maps, lamps, 0, undefined, 0, attribute<'vec3'>('spot', 'vec3'));

/** One region at a time: that of the halt where she is. `prepare`: compiles what a group holds, its shadows too, before it shows. */
export function createKits(built: Built, prepare: (root: Object3D) => Promise<void>) {
  let kit: Kit | null = null, asked = '', coming = false, failures = 0, closed = false, lit = false;
  const free = ({ parts, material }: Kit) => { const { map, normalMap } = material as MeshStandardMaterial; for (const thing of [...Object.values(parts), material, map, normalMap]) thing?.dispose(); };
  async function open(region: string): Promise<void> {
    const { scene } = await loader.loadAsync(new URL(`modeles/${kitFile(region)}`, document.baseURI).href), found = PARTS.map(part => [part, scene.getObjectByName(part) as Mesh] as const), { map, normalMap } = found[0][1].material as MeshStandardMaterial;
    const next: Kit = { region, parts: Object.fromEntries(found.map(([part, { geometry }]) => [part, geometry])) as Kit['parts'], material: modelOf(built, { map: map!, normalMap: normalMap! }, scene.userData.lamps as Lamp[]) };
    const trial = Object.assign(new Mesh(raiseKit(next.parts, [{ part: 'home', at: [0, 0, 0] }]), next.material), { castShadow: true, receiveShadow: true });
    await prepare(new Group().add(trial)); trial.geometry.dispose();
    if (closed || asked !== region) return free(next);
    const old = kit; kit = next; coming = false; if (old) free(old);
  }
  /** As a tile that fails, see stream.ts. Given up, the halts of the region keep their huts of straw until another region is asked for. */
  const ask = (region: string) => { open(region).catch(error => {
    if (closed || asked !== region) return;
    if (++failures < TRIES) return void setTimeout(() => { if (!closed && asked === region) ask(region); }, RETRY);
    coming = false; console.warn(`the buildings of ${region} are given up after ${TRIES} failures`, error);
  }); };
  return {
    /** Those of this region once they are there; null until then. */
    of(region: string | undefined): Kit | null {
      if (region && region !== asked) { asked = region; coming = kit?.region !== region; failures = 0; if (coming) ask(region); }
      return kit && kit.region === region ? kit : null;
    },
    /** The light of the region on its buildings, once a picture while they show, before that of a village of ours (scene/decor.ts); null gives it back. */
    light(region: string | null): void { if (region) built.light(STYLES[region].light); else if (lit) built.light(); lit = !!region; },
    get pending() { return coming; },
    dispose(): void { closed = true; if (kit) free(kit); kit = null; },
  };
}
export type Kits = ReturnType<typeof createKits>;

/** A speck of a kit: its shader is compiled with the others, before the first picture. */
export function kitSwatch(built: Built): { mesh: Mesh; dispose(): void } {
  const picture = (srgb: boolean) => Object.assign(new DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1), { ...(srgb && { colorSpace: SRGBColorSpace }), wrapS: RepeatWrapping, wrapT: RepeatWrapping, needsUpdate: true }), map = picture(true), normalMap = picture(false);
  const geometry = new BufferGeometry().setIndex([0, 1, 2]), material = modelOf(built, { map, normalMap }, []);
  for (const [name, size] of Object.entries(SIZES)) geometry.setAttribute(name, new BufferAttribute(new Float32Array(3 * size), size));
  return { mesh: Object.assign(new Mesh(geometry, material), { castShadow: true, receiveShadow: true }), dispose() { for (const thing of [map, normalMap, geometry, material]) thing.dispose(); } };
}
