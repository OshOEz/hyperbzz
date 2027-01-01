// For the tests: works out what a colour node of a material gives, on the processor and for one point. It throws on any node it does not know.
import { normalWorldGeometry, positionWorld } from 'three/tsl';
import type { DataTexture, Node } from 'three/webgpu';

/** The point: its vertex attributes by name, the four numbers of its instance, and its normal in world axes. `position`: where it stands, for textures that are really read. */
export type Point = { position?: number[]; color: number[]; uv?: number[]; instanceData?: number[]; normal?: number[]; limb?: number[]; crown?: number[] };
type Any = Record<string, any>;
const typeOf = (node: Any): string => (node.constructor as Any).type;

const each = (f: (...v: number[]) => number) => (...lists: number[][]) => Array.from({ length: Math.max(...lists.map(l => l.length)) }, (_, i) => f(...lists.map(l => (l.length === 1 ? l[0] : l[i]))));
const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i], 0);
const OPERATORS: Record<string, (...v: number[][]) => number[]> = { '+': each((a, b) => a + b), '-': each((a, b) => a - b), '*': each((a, b) => a * b), '/': each((a, b) => a / b), '<': each((a, b) => Number(a < b)) };
const MATHS: Record<string, (...v: number[][]) => number[]> = {
  mix: each((a, b, k) => a + (b - a) * k), step: each((edge, v) => (v < edge ? 0 : 1)), max: each(Math.max), min: each(Math.min), abs: each(Math.abs), sin: each(Math.sin), cos: each(Math.cos), exp: each(Math.exp), pow: each(Math.pow),
  smoothstep: each((a, b, v) => { const k = Math.min(1, Math.max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k); }),
  oneMinus: each(v => 1 - v), fract: each(v => v - Math.floor(v)), floor: each(Math.floor), fwidth: each(() => 0), dot: (a, b) => [dot(a, b)], distance: (a, b) => [Math.hypot(...a.map((v, i) => v - b[i]))], negate: each(v => -v), normalize: a => { const l = Math.hypot(...a); return a.map(v => v / l); }, // fwidth: seen from close by
};
const numbers = (v: any): number[] => (typeof v === 'number' ? [v] : v.isColor ? [v.r, v.g, v.b] : v.toArray());

/** The texel under a point of a texture that repeats. */
function texel(map: DataTexture, [u, v]: number[]): number[] {
  const { data, width, height } = map.image, at = (x: number, size: number) => Math.floor((x - Math.floor(x)) * size) % size, i = (at(v, height) * width + at(u, width)) * 4;
  return [...(data as Uint8Array).subarray(i, i + 4)].map(byte => byte / 255);
}
/** Without a position, textures give a middling grey and everything stands at the origin. */
export function colourAt(material: object, point: Point): number[] {
  const known = new Map<unknown, number[]>([[normalWorldGeometry, point.normal ?? [0, 1, 0]], [positionWorld, point.position ?? [0, 0, 0]]]);
  const given: Record<string, number[] | undefined> = { color: point.color, uv: point.uv ?? [0, 0], instanceData: point.instanceData, limb: point.limb, crown: point.crown ?? [0, 0, 0, 1], position: point.position ?? [0, 0, 0] };
  const work = (node: Any): number[] => {
    if (node.isConstNode || (node.isUniformNode && !node.isTextureNode)) return numbers(node.value);
    if (node.isTextureNode) return point.position ? texel(node.value, of(node.uvNode)) : [0.5, 0.5, 0.5, 0.5];
    if (node.isOperatorNode) return OPERATORS[node.op](of(node.aNode), of(node.bNode));
    if (typeOf(node) === 'ConditionalNode') return of(of(node.condNode)[0] ? node.ifNode : node.elseNode);
    if (node.isMathNode) return MATHS[node.method](...[node.aNode, node.bNode, node.cNode].filter(Boolean).map(of));
    if (node.isSplitNode) { const v = of(node.node); return [...node.components as string].map(c => v['xyzw'.indexOf(c) >= 0 ? 'xyzw'.indexOf(c) : 'rgba'.indexOf(c)]); }
    if (node.nodes) return node.nodes.flatMap(of); // vec3(a, b, c)
    if (typeOf(node) === 'ConvertNode') { const v = of(node.node), size = Number(/\d$/.exec(node.convertTo)?.[0] ?? (node.convertTo === 'color' ? 3 : 1)); return v.length === 1 ? Array(size).fill(v[0]) : v.slice(0, size); }
    if (node.isVarNode || node.isVaryingNode || node.isSubBuildNode) return of(node.node);
    if (typeOf(node) === 'ModelNode') return [0, 0, 0];
    const value = given[node.isVertexColorNode ? 'color' : node.property ?? node._attributeName];
    if (!value) throw new Error(`shader.fake.ts does not know ${typeOf(node)} ${node.op ?? node.method ?? node.property ?? node._attributeName ?? ''}`);
    return value;
  };
  const of = (node: Any): number[] => { const value = known.get(node) ?? work(node); known.set(node, value); return value; };
  return of((material as { colorNode: Node }).colorNode).slice(0, 3);
}
