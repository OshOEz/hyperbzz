// The station: a place beside the line, where she leaves the tube and gets back in. The inn hangs under it.
// An original drawing: the woods of the terrace, and the paper, the ink and the honey of style.css.
import { CanvasTexture, CircleGeometry, Group, Mesh, MeshBasicNodeMaterial, MeshLambertNodeMaterial, PlaneGeometry, SRGBColorSpace, type BufferGeometry } from 'three/webgpu';
import { texture } from 'three/tsl';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Line } from '../../../commun/line.ts';
import type { Place } from '../acts/act.ts';
import { origin, poseAt, yawOf, type Pose } from '../camera.ts';
import { U } from './materials.ts';
import { DARK, WOOD, joinery, setBox, type Box } from './terrace.ts';

/** Where a flight halts, in metres along the line, and the name of the village: null at an inn of fortune. */
export type Halt = { s: number; name: string | null };
/** Metres from the halt to the axis of its station: what she takes to brake. */
export const BEFORE = 9;

/** The pose of a place of the station of the halt at `s`: along the line, then sideways on the level. Every object of the station stands there by this alone. */
export function placeAt(line: Line, s: number, [right, up, ahead]: Place): Pose {
  const pose = poseAt(line, s + BEFORE + ahead), yaw = yawOf(pose);
  return { ...pose, x: pose.x + right * Math.cos(yaw), y: pose.y + right * Math.sin(yaw), z: pose.z + up };
}

/** The words on the boards, already in the language of the player. */
export type Signs = { station: string; platform: string; pull: string };

const PARIS = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' });
/** The hands of the clock at an instant, in France: radians, clockwise from noon. */
export function handsAt(t: number): { hour: number; minute: number } {
  const [hours, minutes] = PARIS.format(t).split(':').map(Number);
  return { hour: (hours % 12 + minutes / 60) / 12 * 2 * Math.PI, minute: minutes / 60 * 2 * Math.PI };
}

const MIDDLE = 1.4; // metres ahead of the axis: the middle of the platform, and its door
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
const hand = (angle: number, length: number, width: number, z: number): Box => { const out = length / 2 - 0.04; return [DIAL.x + Math.sin(angle) * out, DIAL.y + Math.cos(angle) * out, DIAL.z + z, width, length, 0.012, INK, -angle]; };
const handsOf = (t: number): Box[] => { const { hour, minute } = handsAt(t); return [hand(hour, 0.24, 0.05, 0.035), hand(minute, 0.34, 0.032, 0.05)]; };

// One texture atlas for all that is written: the sign above, the face of the clock under it.
type Cut = [x: number, y: number, width: number, height: number]; // pixels, from the top left
const SHEET = { width: 512, height: 384 }, ON_SIGN: Cut = [0, 0, 512, 256], ON_DIAL: Cut = [384, 256, 128, 128];
function cutOut(geometry: BufferGeometry, [x, y, w, h]: Cut): BufferGeometry {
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
  Promise.all([`700 10px ${LABELS}`, `italic 700 10px ${PLACES}`].map(font => document.fonts.load(font))).then(paint, () => {}); // without them, those of the device stay
  return { map, say(now: string | null) { if (now !== name) { name = now; paint(); } } };
}

export function createStation(signs: Signs) {
  const group = new Group(), platform = new Group(), writing = createWriting(signs), wood = new MeshLambertNodeMaterial({ flatShading: true }), paper = new MeshBasicNodeMaterial();
  paper.colorNode = texture(writing.map).mul(U.light.mul(0.55).add(0.45)); // read at night too
  const list = [...boards()], boxes = joinery([...list, ...handsOf(0)], wood);
  const boardsOfPaper = new Mesh(mergeGeometries([
    cutOut(new PlaneGeometry(SIGN.width - 0.12, SIGN.height - 0.12).translate(SIGN.x, SIGN.y, SIGN.z), ON_SIGN),
    cutOut(new CircleGeometry(DIAL.radius - 0.02, SIDES).translate(DIAL.x, DIAL.y, DIAL.z + 0.025), ON_DIAL),
  ]), paper);
  boxes.castShadow = boxes.receiveShadow = true;
  platform.add(boxes, boardsOfPaper); group.add(platform);
  let minute = 0;
  return {
    group,
    /** `t`: the instant of the clock. `door`: 0 shut, 1 open. */
    show(line: Line, halt: Halt | null, t: number, door: number): void {
      group.visible = !!halt;
      if (!halt) return;
      const at = placeAt(line, halt.s, [0, 0, MIDDLE]);
      platform.position.set(at.x - origin.x, at.z, origin.y - at.y);
      platform.rotation.y = yawOf(at);
      writing.say(halt.name);
      if (minute !== (minute = Math.floor(t / 60_000))) { handsOf(t).forEach((box, i) => setBox(boxes, list.length + i, box)); boxes.instanceMatrix.needsUpdate = true; }
    },
    dispose(): void {
      boxes.geometry.dispose(); boxes.dispose(); boardsOfPaper.geometry.dispose(); writing.map.dispose();
      for (const material of [wood, paper]) material.dispose();
    },
  };
}
