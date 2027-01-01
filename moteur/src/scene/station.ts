// The station: a place beside the line, where she leaves the tube and gets back in. The inn hangs under it, and the plate of the door beside.
// An original drawing: the woods of the terrace, and the paper, the ink and the honey of style.css.
import { CanvasTexture, CircleGeometry, DoubleSide, Group, InstancedMesh, Mesh, MeshBasicNodeMaterial, MeshLambertNodeMaterial, PlaneGeometry, SRGBColorSpace, type BufferGeometry } from 'three/webgpu';
import { color, texture } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Emblem, Kind, Site, Sites } from '../../../commun/kinds.ts';
import regions from '../../../referentiel/regions.json' with { type: 'json' };
import { partsOf, type Line, type Village } from '../../../commun/line.ts';
import type { Ledge, Place } from '../acts/act.ts';
import { DECORS } from '../build/decor.ts';
import { origin, poseAt, yawOf, type Pose } from '../camera.ts';
import { BLOCKED } from './blocked.ts';
import { LOOKS, type Words } from './kinds/index.ts';
import { U } from './materials.ts';
import { perchOf, type Perch } from './perch.ts';
import { DARK, WOOD, joinery, setBox, type Box } from './terrace.ts';
import { HOLE, MIDDLE, RADIUS } from './tunnel.ts';

/** Where a flight halts, in metres along the line, and the name of the village: null at an inn of fortune. `site`: the village under it, absent where the inn hangs alone; it never goes without its `kind`. `modelled`: decor.json has a village of ours there, in 3D: neither homes, nor emblem, nor chalet. `set`: that one is the village of its region, set among what is really there. `region`: elsewhere, the style that lends the halt its buildings (build/kits.ts), see outils/regions.mjs. */
export type Halt = { s: number; name: string | null; kind?: Kind; emblem?: Emblem; site?: Site; modelled?: true; set?: true; region?: string; perch?: Perch };
/** The edge of the platform, where a kind that slides has the top of its way. */
const EDGE: Place = [-7.4, -0.9, 1.4];
/** The halt of a village with what stands under it, ready to be drawn or not. */
export function villageAt({ id, s, name, kind, emblem }: Village, sites: Sites): Halt {
  const site = sites[id], decor = DECORS.find(({ halt }) => halt === id), perch = decor && perchOf(decor);
  return site && kind ? { s, name, kind, emblem, site: LOOKS[kind].slides && site.ride ? { ...site, ride: { ...site.ride, top: EDGE } } : site, ...(decor ? { modelled: true, ...(decor.set && { set: true }) } : { region: (regions as Record<string, string>)[id] }), ...(perch && { perch }) } : { s, name };
}
/** The same for the game: a kind that is not ready hangs under the tube, without a village. */
export const haltOf = (village: Village, sites: Sites): Halt => (village.kind && LOOKS[village.kind].ready ? villageAt(village, sites) : { s: village.s, name: village.name });
/** Where the station of a halt at `s` stands: there, or a little before where the inn would hang in a roof or a tree. A village is never moved. */
export function clearAt(line: Line, s: number): number {
  const part = partsOf(line).findLast(part => part.s <= s)!, shift = part.s - part.from, blocked = BLOCKED[part.id]?.find(([from, to]) => s - shift > from && s - shift < to); // each table counts along its own line
  return blocked ? blocked[0] + shift : s;
}
/** Metres from the halt to the axis of its station: what she takes to brake. */
export const BEFORE = 9;

/** The pose of a place of the station of the halt at `s`: along the line, straight on past its two ends, then sideways on the level. Every object of the station stands there by this alone. */
export function placeAt(line: Line, s: number, [right, up, ahead]: Place): Pose {
  const at = s + BEFORE + ahead, past = at - Math.min(line.length, Math.max(0, at)), pose = poseAt(line, at), end = yawOf(pose);
  pose.x -= past * Math.sin(end); pose.y += past * Math.cos(end);
  const yaw = yawOf(pose), leans = Math.min(1, Math.max(0, 1.5 - Math.abs(right) / 20)); // up to 10 m from the line she leans with it, from 30 m on she flies level: over a village it may be in a tight turn
  return { ...pose, pitch: pose.pitch * leans, bank: pose.bank * leans, x: pose.x + right * Math.cos(yaw), y: pose.y + right * Math.sin(yaw), z: pose.z + up };
}

/** The same in the axes of the station at `s`, for the acts, which count a yaw from the line, to her left, and a view from the line too. */
export function perchOn(line: Line, s: number, { pose, view, rise }: Perch): Ledge {
  /** Metres that the pose lies ahead of the axis `ahead` metres on, and to its right. */
  const from = (ahead: number) => { const at = placeAt(line, s, [0, 0, ahead]), yaw = yawOf(at), dx = pose.x - at.x, dy = pose.y - at.y; return { ahead: dy * Math.cos(yaw) - dx * Math.sin(yaw), right: dx * Math.cos(yaw) + dy * Math.sin(yaw), up: pose.z - at.z }; };
  // Several points of a line that turns may have the pose right beside them: the nearest one to the station, out from it metre by metre, then halved.
  let low = 0, high = 0;
  for (let far = 1; low === high; far++) { if (from(far - 1).ahead >= 0 && from(far).ahead <= 0) [low, high] = [far - 1, far]; else if (from(-far).ahead >= 0 && from(1 - far).ahead <= 0) [low, high] = [-far, 1 - far]; }
  for (let i = 0; i < 40; i++) { const middle = (low + high) / 2; if (from(middle).ahead >= 0) low = middle; else high = middle; }
  const { right, up } = from(low), place: Place = [right, up, low], at = placeAt(line, s, place);
  const left = ((at.heading - pose.heading) % 360 + 360) % 360 * Math.PI / 180, turn = view.turn + left;
  return { place, yaw: left, view: { ...view, turn: Math.atan2(Math.sin(turn), Math.cos(turn)) }, ...(rise && { rise }) };
}

/** The words on the boards, already in the language of the player. */
export type Signs = { station: string; platform: string; pull: string; push: string } & Record<Words, string>;

const PARIS = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
/** The hands of the clock at an instant, in France: radians, clockwise from noon. */
export function handsAt(t: number): { hour: number; minute: number } {
  const [hours, minutes] = PARIS.format(t).split(':').map(Number);
  return { hour: (hours % 12 + minutes / 60) / 12 * 2 * Math.PI, minute: minutes / 60 * 2 * Math.PI };
}

/** Metres from the axis of the station: a piece of the wall, on its left. The hinge is at the far edge, and the door opens inwards by `swing` radians. */
export const DOOR = { ahead: 1.4, ...HOLE, swing: 100 * Math.PI / 180, plate: { up: 1.2, width: 1.06, height: 0.4 } } as const;
const PAPER = '#e6e1f1', INK = '#2b1d4a', HONEY = '#ffd76a', STRAW = ['#8c7446', '#b39a62'];
const TOP = -0.9, OUTER = -5.85, INNER = -3.45, AHEAD = 1.3; // metres: the top of the planks, their edges, and half their length
const SIGN = { x: (OUTER + INNER) / 2, y: 0.9, z: -1.35, width: INNER - OUTER, height: 1.2 }, DIAL = { x: SIGN.x, y: 1.93, z: -1.35, radius: 0.36 }, SIDES = 12;

/** Local axes: x to the right of the line, y up, z behind. Upright, whatever the slope of the line. */
function* boards(): Generator<Box> {
  for (let i = 0; i < 3; i++) yield [OUTER + (i + 0.5) * 0.8, TOP - 0.05, 0, 0.775, 0.1, 2 * AHEAD, WOOD[i]];
  yield [OUTER + 0.12, TOP + 0.005, 0, 0.08, 0.012, 2 * AHEAD, HONEY]; // not to be crossed, on the edge of the void
  yield [INNER - 0.42, TOP + 0.01, 0, 0.62, 0.024, 1.1, STRAW[0]];
  yield [INNER - 0.42, TOP + 0.02, 0, 0.5, 0.024, 0.98, STRAW[1]];
  for (const z of [0.95, -0.95]) yield [-3.72, -1.72, z, 3.3, 0.1, 0.1, DARK, -0.44]; // the braces, down to the wall of the tube
  for (const z of [0.95, -0.95]) yield [(OUTER + INNER) / 2 + 0.15, TOP - 0.15, z, 2.6, 0.1, 0.1, DARK];
  // The sign on its two posts, and the clock above.
  for (const x of [OUTER + 0.1, INNER - 0.1]) yield [x, (TOP + SIGN.y) / 2, SIGN.z - 0.1, 0.09, SIGN.y - TOP, 0.07, DARK];
  yield [SIGN.x, SIGN.y, SIGN.z - 0.04, SIGN.width, SIGN.height, 0.06, INK];
  for (let i = 0; i < 3; i++) yield [DIAL.x, DIAL.y, DIAL.z - 0.03, DIAL.radius * 1.35, DIAL.radius * 1.35, 0.08, INK, i * Math.PI / 6];
  for (let i = 0; i < SIDES; i++) { const angle = (i + 0.5) / SIDES * 2 * Math.PI; yield [DIAL.x + Math.cos(angle) * DIAL.radius, DIAL.y + Math.sin(angle) * DIAL.radius, DIAL.z, 0.06, 0.2, 0.16, INK, angle]; }
}
// The door, in the axes of the tube: x to the right, y up, z behind. The leaf is counted from its hinge.
export const HINGE = { x: -3.28, z: -DOOR.ahead - DOOR.width / 2 };
/** Metres right of the axis, where the wall is at a height; `within`: how far inside it. */
export const wallAt = (y: number, within = 0): number => MIDDLE[0] - Math.sqrt((RADIUS - within) ** 2 - (y - MIDDLE[1]) ** 2);
/** The handle, near the free edge: a bar, from the hinge. */
export const BAR = { x: wallAt(-0.05) - HINGE.x + 0.2, y: -0.05, along: DOOR.width - 0.3, height: 0.62 };
/** A post that follows the curve of the wall, between two heights. */
function* post(z: number, width: number, within: number, x0: number, colour: string, low: number = DOOR.low, high: number = DOOR.high): Generator<Box> {
  const parts = 6, step = (high - low) / parts;
  for (let i = 0; i < parts; i++) {
    const [y, above] = [low + i * step, low + (i + 1) * step], [x, further] = [wallAt(y, within), wallAt(above, within)];
    yield [(x + further) / 2 - x0, (y + above) / 2, z, 0.07, Math.hypot(further - x, step) + 0.012, width, colour, Math.atan2(x - further, step)];
  }
}
function* frame(): Generator<Box> {
  for (const side of [-1, 1]) yield* post(-DOOR.ahead + side * (DOOR.width / 2 + 0.05), 0.1, -0.03, 0, HONEY, DOOR.low - 0.08, DOOR.high + 0.08);
  for (const y of [DOOR.low - 0.05, DOOR.high + 0.05]) yield [wallAt(y, -0.03), y, -DOOR.ahead, 0.1, 0.1, DOOR.width + 0.2, HONEY];
}
function* leaf(): Generator<Box> {
  for (const z of [0.05, DOOR.width - 0.05]) yield* post(z, 0.08, 0.02, HINGE.x, INK, DOOR.low + 0.02, DOOR.high - 0.02);
  for (const y of [DOOR.low + 0.05, DOOR.high - 0.05]) yield [wallAt(y, 0.02) - HINGE.x, y, DOOR.width / 2, 0.07, 0.08, DOOR.width - 0.04, INK];
  yield [BAR.x, BAR.y, BAR.along, 0.07, BAR.height, 0.07, HONEY];
  for (const y of [0.16, -0.26]) yield [BAR.x - 0.1, y, BAR.along, 0.2, 0.06, 0.06, HONEY];
}
/** Radians: how the wall leans at a height. */
const leaning = (y: number): number => -Math.asin((y - MIDDLE[1]) / RADIUS);

const hand = (angle: number, length: number, width: number, z: number): Box => { const out = length / 2 - 0.04; return [DIAL.x + Math.sin(angle) * out, DIAL.y + Math.cos(angle) * out, DIAL.z + z, width, length, 0.012, INK, -angle]; };
const handsOf = (t: number): Box[] => { const { hour, minute } = handsAt(t); return [hand(hour, 0.24, 0.05, 0.035), hand(minute, 0.34, 0.032, 0.05)]; };

// One texture atlas for all that is written: the sign above, the face of the clock under it.
type Cut = [x: number, y: number, width: number, height: number]; // pixels, from the top left
const SHEET = { width: 512, height: 1024 }, ON_SIGN: Cut = [0, 0, 512, 256], ON_PLATE: Cut = [0, 256, 340, 128], ON_BACK: Cut = [0, 384, 340, 128], ON_DIAL: Cut = [384, 256, 128, 128];
/** The boards of the villages, which scene/village.ts hangs, and that of scene/rucher.ts. */
export const ON_BOARD: Record<Words, Cut> = { nofly: [384, 384, 128, 128], step: [0, 512, 256, 170], floor0: [256, 512, 256, 170], floor1: [0, 682, 256, 170], floor2: [256, 682, 256, 170], floor3: [0, 852, 256, 170], rucher: [256, 852, 256, 170] };
export function cutOut(geometry: BufferGeometry, [x, y, w, h]: Cut): BufferGeometry {
  const { uv } = geometry.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (x + uv.getX(i) * w) / SHEET.width, 1 - (y + (1 - uv.getY(i)) * h) / SHEET.height);
  return geometry;
}
const LABELS = '"Sofia Sans Condensed", "Roboto Condensed", "Arial Narrow", sans-serif', PLACES = '"Gentium Book Plus", Palatino, Georgia, serif';

/** Paints what is written, and again when the letters of the game have come. */
function createWriting(signs: Signs) {
  const sheet = Object.assign(document.createElement('canvas'), SHEET), ink = sheet.getContext('2d')!, map = Object.assign(new CanvasTexture(sheet), { colorSpace: SRGBColorSpace, anisotropy: 4 });
  let name: string | null | undefined;
  /** The largest letters that hold in `width`. */
  const write = (text: string, font: string, size: number, x: number, y: number, width: number, colour: string) => {
    ink.font = font.replace('*', String(size));
    const wide = ink.measureText(text).width;
    if (wide > width) ink.font = font.replace('*', String(size * width / wide));
    ink.fillStyle = colour; ink.fillText(text, x, y);
  };
  const paint = () => {
    ink.textAlign = 'center'; ink.textBaseline = 'middle';
    ink.fillStyle = PAPER; ink.fillRect(0, 0, SHEET.width, SHEET.height);
    const lower = name ? 0 : 58; // with no name to write, the first line comes down to the middle
    write(signs.station.toUpperCase(), `700 *px ${LABELS}`, 112, 138, 74 + lower, 220, INK);
    ink.fillRect(272, 26 + lower, 214, 88); write(signs.platform, `700 *px ${LABELS}`, 72, 379, 74 + lower, 186, HONEY);
    if (name) { ink.fillStyle = HONEY; ink.fillRect(26, 132, 460, 4); write(name, `italic 700 *px ${PLACES}`, 84, 256, 192, 440, INK); }
    for (const [word, [x, y, w, h]] of [[signs.pull, ON_PLATE], [signs.push, ON_BACK]] as const) {
      ink.fillStyle = INK; ink.fillRect(x, y, w, h); ink.fillStyle = PAPER; ink.fillRect(x + 10, y + 10, w - 20, h - 20);
      write(word.toUpperCase(), `700 *px ${LABELS}`, 118, x + w / 2, y + h / 2 + 6, w - 44, INK);
    }
    for (const [board, [x, y, w, h]] of Object.entries(ON_BOARD) as [Words, Cut][]) {
      const words = signs[board].toUpperCase().split(' '), step = (h - 20) / words.length; // one word for each line
      ink.fillStyle = PAPER; ink.fillRect(x, y, w, h);
      words.forEach((word, i) => write(word, `700 *px ${LABELS}`, Math.min(h * 0.44, step * 1.1), x + w / 2, y + 12 + step * (i + 0.5), w - 14, INK));
    }
    const [x, y, size] = ON_DIAL, middle = size / 2;
    ink.strokeStyle = INK;
    for (let i = 0; i < 12; i++) {
      const angle = i / 12 * 2 * Math.PI, way = [Math.sin(angle), -Math.cos(angle)];
      ink.lineWidth = i % 3 ? 4 : 8; ink.beginPath();
      for (const [k, out] of [i % 3 ? 48 : 42, 56].entries()) ink[k ? 'lineTo' : 'moveTo'](x + middle + way[0] * out, y + middle + way[1] * out);
      ink.stroke();
    }
    map.needsUpdate = true;
  };
  paint();
  Promise.allSettled([`700 10px ${LABELS}`, `italic 700 10px ${PLACES}`].map(font => document.fonts.load(font))).then(paint); // without one of them, that of the device stays
  return { map, say(now: string | null) { if (now !== name) { name = now; paint(); } } };
}

export function createStation(signs: Signs) {
  const group = new Group(), platform = new Group(), writing = createWriting(signs), wood = new MeshLambertNodeMaterial({ flatShading: true }), paper = new MeshBasicNodeMaterial();
  paper.colorNode = texture(writing.map).mul(U.light.mul(0.55).add(0.45)); // read at night too
  const list = [...boards()], boxes = joinery([...list, ...handsOf(0)], wood);
  const written = new Mesh(mergeGeometries([
    cutOut(new PlaneGeometry(SIGN.width - 0.12, SIGN.height - 0.12).translate(SIGN.x, SIGN.y, SIGN.z), ON_SIGN),
    cutOut(new CircleGeometry(DIAL.radius - 0.02, SIDES).translate(DIAL.x, DIAL.y, DIAL.z + 0.025), ON_DIAL),
  ]), paper);
  boxes.castShadow = boxes.receiveShadow = true;
  platform.add(boxes, written);

  // The door casts no shadow: two draw calls less, for a shadow in the air.
  const door = new Group(), hinge = new Group(), glass = new MeshBasicNodeMaterial({ side: DoubleSide, transparent: true, depthWrite: false, fog: false }), { up, width, height } = DOOR.plate;
  glass.colorNode = color('#cbbff0').mul(U.light.mul(0.75).add(0.25)); glass.opacity = 0.34;
  const pane = new PlaneGeometry(DOOR.width, DOOR.high - DOOR.low, 1, 12).rotateY(Math.PI / 2).translate(0, (DOOR.high + DOOR.low) / 2, DOOR.width / 2), { position } = pane.attributes;
  for (let i = 0; i < position.count; i++) position.setX(i, wallAt(position.getY(i)) - HINGE.x);
  const panel = Object.assign(new Mesh(pane, glass), { name: 'panel', renderOrder: -1 }); // as the wall
  // The plate hangs by the middle of its upper edge: "pull" inside, "push" on the back.
  const side = (within: number, turn: number, cut: Cut) => cutOut(new PlaneGeometry(width, height), cut).rotateY(turn * Math.PI / 2).translate(within, -height / 2, 0);
  const plate = Object.assign(new Mesh(mergeGeometries([side(0.05, 1, ON_PLATE), side(-0.03, -1, ON_BACK)]), paper), { name: 'plate' });
  plate.position.set(wallAt(up + height / 2) - HINGE.x, up + height / 2, DOOR.width / 2); plate.rotation.order = 'ZXY'; plate.rotation.z = leaning(up);
  hinge.position.set(HINGE.x, 0, HINGE.z);
  hinge.add(panel, plate, joinery([...leaf()], wood)); door.add(hinge, joinery([...frame()], wood));
  group.add(platform, door);
  const meshes: Mesh[] = [];
  group.traverse(object => { if (object instanceof Mesh) meshes.push(object); });
  let minute = 0;
  return {
    group, paper,
    /** `t`: the instant of the clock. `open`: the door, 0 shut, 1 as far as it goes. */
    show(line: Line, halt: Halt | null, t: number, open: number): void {
      group.visible = !!halt;
      if (!halt) return;
      const at = placeAt(line, halt.s, [0, 0, DOOR.ahead]), axis = placeAt(line, halt.s, [0, 0, 0]);
      platform.position.set(at.x - origin.x, at.z, origin.y - at.y);
      platform.rotation.y = yawOf(at);
      door.position.set(axis.x - origin.x, axis.z, origin.y - axis.y);
      door.rotation.set(axis.pitch, yawOf(axis), 0, 'YXZ'); // with the tube
      hinge.rotation.y = open * DOOR.swing;
      plate.rotation.x = Math.min(open, 0.005) * 28; // it swings on its hook as soon as the door stirs
      writing.say(halt.name);
      if (minute !== (minute = Math.floor(t / 60_000))) { handsOf(t).forEach((box, i) => setBox(boxes, list.length + i, box)); boxes.instanceMatrix.needsUpdate = true; }
    },
    dispose(): void {
      for (const mesh of meshes) { mesh.geometry.dispose(); if (mesh instanceof InstancedMesh) mesh.dispose(); }
      for (const material of [wood, paper, glass]) material.dispose();
      writing.map.dispose();
    },
  };
}
