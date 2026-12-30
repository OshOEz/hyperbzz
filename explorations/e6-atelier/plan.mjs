// The plan of a village in metres, from the pixels read on its picture: node plan.mjs <survey.json> <folder for plan.json, plan.png and overlay.png>
// `node plan.mjs --models` prints the named points of the models of moteur/public/modeles that start with the names given after it.
// `node plan.mjs --zoom <picture.png> <out.png> <x> <y> <width> <height>` enlarges a part of a picture under a grid that carries its pixels: read the marks there, never on the whole picture.
// One picture gives no distance by itself. The buildings do: their models are in metres, so their corners, read on the picture, give the camera (landmark camera fit, Levenberg-Marquardt), and the camera gives
// the metres of any pixel of the ground. Axes: those of decor.json, [right, front] as one looks at the front of the village, plus how high.
// The survey (all pixels from the top left corner of the picture; unknown keys are refused, so that a typing mistake cannot go unseen):
// { "picture": "x.png", "horizon": 190, "middle": [760, 500], "shrink": 0.9,
//   "buildings": [{ "name": "auberge", "model": "village-valensole-auberge", "up": 0, "marks": { "foot-front-left": [x, y], … }, "checks": { … }, "points": [{ "at": [x, height, z] of the model, "px": [x, y], "check": true }] }],
//   "ground": [{ "kind": "wall", "note": "…", "sure": "seen" | "guessed", "line": [[x, y], …], "spots": [[x, foot y, top y], …], "tall": [x, foot y, top y], "wide": [[x, y], [x, y]], "rows": [[x, y], [x, y]], "size": 1 }],
//   "colours": [{ "name": "mur de l'auberge", "zone": [[x, y], …] }] }
// `horizon_sure`: true where the picture shows a true horizon, of a plain or of the sea: the fit then holds to it.
// `shrink`: makes the whole plan smaller, heights and camera included; the picture stays the same. `middle`: the pixel of the ground that becomes [0, 0].
// A point of a `line` may carry its own height, [x, y, up]: the top of a wall that climbs, a flight of steps.
// `up`: metres from the ground of the village to that of this building, or of this thing on the ground, before `shrink`, where the picture shows a slope. `fov`: degrees, for a picture taken from far away through a long lens; without it, that of the game.
// Marks are used by the fit, checks only measure it. A mark is `foot|roof|top`-`front|back`-`left|right`, left and right as one looks at the front of the building. `foot`: its walls at the ground. `roof`: the low corners of its roof, absent where it has none. `top`: the ends of its ridge.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import sharp from 'sharp';

const RAD = Math.PI / 180, MODELS = join(import.meta.dirname, '../../moteur/public/modeles');
/** What each miss weighs: pixels that a mark may be off, how far the scale of a building may be from that of its model and one side from the others (natural logarithms), pixels from the skyline to the true horizon. */
const SIGMA = { mark: 3, scale: 0.3, side: 0.1, horizon: 15 };
/** The game's own angle on a 16:9 screen, see WIDEST in moteur/src/camera.ts. A drawn picture fits as well through any angle, so the plan is made through the one it will be seen by. */
const GAME_FOV = 2 * Math.atan(Math.tan(34.2 * RAD) * 9 / 16) / RAD;

/** Pixels of [right, up, front], and how deep it is. `yaw`: radians to the right of who looks away from the front. `pitch`: radians down. `focal`: pixels. */
export function project({ right, front, up, yaw, pitch, focal, width, height }, [x, y, z]) {
  const a = x - right, b = z - front, ahead = a * Math.sin(yaw) - b * Math.cos(yaw), side = a * Math.cos(yaw) + b * Math.sin(yaw), over = y - up;
  const depth = Math.max(0.1, ahead * Math.cos(pitch) - over * Math.sin(pitch));
  return [width / 2 + focal * side / depth, height / 2 - focal * (ahead * Math.sin(pitch) + over * Math.cos(pitch)) / depth, depth];
}

function ray({ yaw, pitch, focal, width, height }, [px, py]) {
  const side = (px - width / 2) / focal, v = (height / 2 - py) / focal, ahead = Math.cos(pitch) + v * Math.sin(pitch), over = v * Math.cos(pitch) - Math.sin(pitch);
  return [ahead * Math.sin(yaw) + side * Math.cos(yaw), over, side * Math.sin(yaw) - ahead * Math.cos(yaw)];
}
/** [right, front] of a pixel of what is level at `up`, or null where it cannot be: over the horizon for what is under the eye, under it for what is above. */
export function groundAt(camera, px, up = 0) {
  const [x, y, z] = ray(camera, px), t = (up - camera.up) / y;
  return Math.abs(y) > 1e-4 && t > 0 ? [camera.right + x * t, camera.front + z * t] : null;
}
/** How tall is what stands on the pixel [x, foot] and ends at [x, top]. */
export function tallAt(camera, [x, foot, top], up = 0) {
  const at = groundAt(camera, [x, foot], up);
  if (!at) return null;
  const [a, b, c] = ray(camera, [x, top]);
  return camera.up - up + b * Math.hypot(at[0] - camera.right, at[1] - camera.front) / Math.hypot(a, c);
}

/** Least squares by Levenberg-Marquardt, with numerical slopes. */
function solve(start, missesOf) {
  let at = start, misses = missesOf(at), cost = sum(misses), damping = 1e-2;
  for (let turn = 0; turn < 200 && damping < 1e9; turn++) {
    const slopes = at.map((v, i) => { const h = 1e-5 * Math.max(1, Math.abs(v)); return missesOf(at.with(i, v + h)).map((m, k) => (m - misses[k]) / h); });
    const square = slopes.map((a) => slopes.map((b) => dot(a, b))), pull = slopes.map((a) => -dot(a, misses));
    for (; damping < 1e9; damping *= 5) {
      const step = gauss(square.map((row, i) => row.map((v, j) => (i === j ? v * (1 + damping) + 1e-9 : v))), pull), next = at.map((v, i) => v + step[i]), found = missesOf(next), less = sum(found);
      if (!(less < cost)) continue;
      const gain = (cost - less) / cost;
      [at, misses, cost, damping] = [next, found, less, damping / 5];
      if (gain < 1e-9) return { at, cost };
      break;
    }
  }
  return { at, cost };
}
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), sum = (a) => dot(a, a);
function gauss(m, v) {
  const n = v.length, a = m.map((row, i) => [...row, v[i]]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r;
    [a[i], a[p]] = [a[p], a[i]];
    for (let r = i + 1; r < n; r++) { const k = a[r][i] / a[i][i]; for (let c = i; c <= n; c++) a[r][c] -= k * a[i][c]; }
  }
  const x = Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) x[i] = (a[i][n] - a[i].reduce((s, k, c) => (c > i && c < n ? s + k * x[c] : s), 0)) / a[i][i];
  return x;
}

/** A point of a model, once its sides are stretched, turned and put in the village. */
const stand = ({ right, front, turn, sides, up = 0 }, [x, y, z]) => {
  const a = x * sides[0], b = z * sides[2], c = Math.cos(turn), s = Math.sin(turn);
  return [right + a * c + b * s, up + y * sides[1], front + b * c - a * s];
};

/** The camera, where each building stands, its scale and how its sides compare with those of its model. `buildings`: { up, points: [{ at, px, check }] }. `fov`: degrees, from top to bottom. */
export function fit({ width, height, horizon, sure, buildings, fov = GAME_FOV }) {
  const used = buildings.map(({ points }) => points.filter(({ check }) => !check));
  used.forEach((points, i) => { if (points.length < 3) throw new Error(`${buildings[i].name} : ${points.length} repère(s) pour le calcul, trois au moins`); });
  const focal = height / 2 / Math.tan(fov * RAD / 2), cameraOf = ([up, pitch]) => ({ right: 0, front: 0, yaw: 0, up: Math.exp(up), pitch, focal, width, height });
  const bodyOf = (v, i) => { const [right, front, turn, scale, ...sides] = v.slice(2 + i * 7, 9 + i * 7); return { right, front, turn, scale: Math.exp(scale), sides: sides.map((k) => Math.exp(scale + k)), up: buildings[i].up }; };
  const missesOf = (v) => {
    const camera = cameraOf(v), skyline = height / 2 - camera.focal * Math.tan(camera.pitch);
    return [horizon === undefined ? 0 : (skyline - horizon) / (sure ? 1 : SIGMA.horizon),
      ...used.flatMap((points, i) => { const body = bodyOf(v, i); return [...points.flatMap(({ at, px }) => { const [x, y] = project(camera, stand(body, at)); return [(x - px[0]) / SIGMA.mark, (y - px[1]) / SIGMA.mark]; }), Math.log(body.scale) / SIGMA.scale, ...body.sides.map((k) => Math.log(k / body.scale) / SIGMA.side)]; })];
  };
  let best;
  for (const up of [4, 8, 14, 30]) {
    const pitch = horizon === undefined ? 0.25 : Math.atan((height / 2 - horizon) / focal), start = [Math.log(up), pitch], camera = cameraOf(start);
    const bodies = used.flatMap((points, i) => {
      const low = points.reduce((a, b) => (b.at[1] < a.at[1] ? b : a)), [right, front] = groundAt(camera, [low.px[0], Math.max(low.px[1], horizon ?? 0, height / 2 - camera.focal * Math.tan(pitch)) + 4], buildings[i].up) ?? [0, -40];
      const miss = (turn) => sum(points.flatMap(({ at, px }) => { const [x, y] = project(camera, stand({ right, front, turn, sides: [1, 1, 1], up: buildings[i].up }, at)); return [x - px[0], y - px[1]]; }));
      return [right, front, Array.from({ length: 36 }, (_, k) => (k - 18) * 10 * RAD).reduce((a, b) => (miss(b) < miss(a) ? b : a)), 0, 0, 0, 0];
    });
    const found = solve([...start, ...bodies], missesOf);
    if (!best || found.cost < best.cost) best = found;
  }
  return { camera: cameraOf(best.at), bodies: buildings.map((_, i) => bodyOf(best.at, i)) };
}

/** `--place` of outils/capture.mjs for a camera. */
export const placeOf = ({ right, front, up, yaw, pitch }) => { const turn = (yaw - Math.atan2(-right, front)) / RAD; return [right, front, up, ((turn + 540) % 360) - 180, pitch / RAD].map((v) => Number(v.toFixed(1)) + 0).join(','); };

/** The points of a model that a picture shows: the corners of its walls at the ground, those of its roof where it is lowest, those of its top. */
export function marksOf(vertices) {
  const over = (list) => [0, 2].map((j) => [Math.min(...list.map((p) => p[j])), Math.max(...list.map((p) => p[j]))]), high = Math.max(...vertices.map((p) => p[1])), marks = {};
  const boxes = { foot: over(vertices.filter((p) => p[1] < high * 0.1)), roof: over(vertices), top: over(vertices.filter((p) => p[1] > high * 0.97)) };
  for (const [part, [xs, zs]] of Object.entries(boxes)) for (const [depth, z] of [['back', zs[0]], ['front', zs[1]]]) for (const [side, x] of [['left', xs[0]], ['right', xs[1]]]) {
    const y = part === 'foot' ? 0 : part === 'top' ? high : vertices.reduce((a, b) => (Math.hypot(b[0] - x, b[2] - z) < Math.hypot(a[0] - x, a[2] - z) ? b : a))[1];
    marks[`${part}-${depth}-${side}`] = [x, y, z].map((v) => Number(v.toFixed(2)));
  }
  // Four corners at about one height, well over the ground, are those of a roof. Otherwise a slab, a porch or a wall sticks out there, and the name would lie.
  const eaves = Object.keys(marks).filter((name) => name.startsWith('roof')), levels = eaves.map((name) => marks[name][1]);
  if (Math.min(...levels) < high * 0.2 || Math.max(...levels) - Math.min(...levels) > high * 0.15) for (const name of eaves) delete marks[name];
  return { marks, size: [boxes.roof[0][1] - boxes.roof[0][0], high, boxes.roof[1][1] - boxes.roof[1][0]] };
}
/** Metres between two outlines without a hollow; under 0, how deep they cross. */
export function gapOf(a, b) {
  const sides = (ring) => ring.map((p, i) => { const q = ring[(i + 1) % ring.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; });
  return Math.max(...[...sides(a), ...sides(b)].map((n) => { const [u, v] = [a, b].map((ring) => ring.map((p) => dot(p, n))); return Math.max(Math.min(...u) - Math.max(...v), Math.min(...v) - Math.max(...u)); }));
}
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
async function modelMarks(name) {
  const doc = await io.read(join(MODELS, `${name}.glb`));
  return marksOf(doc.getRoot().listMeshes().flatMap((mesh) => mesh.listPrimitives()).flatMap((prim) => { const p = prim.getAttribute('POSITION'); return Array.from({ length: p.getCount() }, (_, i) => p.getElement(i, [])); }));
}

const inside = (ring, x, y) => ring.reduce((odd, [ax, ay], i) => { const [bx, by] = ring[(i + 1) % ring.length]; return ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax ? !odd : odd; }, false);
/** The middle colour of a zone, then what is darker than nine tenths of it and lighter than nine tenths. */
function colourOf({ data, info }, ring) {
  const seen = [], [xs, ys] = [0, 1].map((j) => ring.map((p) => p[j]));
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < Math.min(info.height, Math.max(...ys)); y++) for (let x = Math.max(0, Math.floor(Math.min(...xs))); x < Math.min(info.width, Math.max(...xs)); x++) if (inside(ring, x + 0.5, y + 0.5)) seen.push([...data.subarray((y * info.width + x) * 3, (y * info.width + x) * 3 + 3)]);
  if (!seen.length) return null;
  seen.sort((a, b) => sum(a) - sum(b));
  const hex = (from, to) => { const part = seen.slice(Math.floor(seen.length * from), Math.max(Math.floor(seen.length * to), Math.floor(seen.length * from) + 1)); return `#${[0, 1, 2].map((j) => Math.round(part.reduce((s, c) => s + c[j], 0) / part.length).toString(16).padStart(2, '0')).join('')}`; };
  return { middle: hex(0.4, 0.6), dark: hex(0, 0.1), light: hex(0.9, 1) };
}

const KEYS = { survey: ['picture', 'fov', 'horizon', 'horizon_sure', 'middle', 'shrink', 'buildings', 'ground', 'colours'], building: ['name', 'model', 'up', 'marks', 'checks', 'points', 'note'], ground: ['kind', 'note', 'sure', 'line', 'spots', 'tall', 'wide', 'rows', 'size', 'up'], colour: ['name', 'zone'] };
const known = (thing, kind) => { for (const key of Object.keys(thing)) if (!KEYS[kind].includes(key)) throw new Error(`« ${key} » inconnu dans ${thing.name ?? thing.kind ?? 'le relevé'} ; connus : ${KEYS[kind].join(', ')}`); return thing; };

async function main(file, folder) {
  const survey = known(JSON.parse(readFileSync(file, 'utf8')), 'survey'), path = resolve(dirname(file), survey.picture), { data, info } = await sharp(path).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true }), { width, height } = info;
  const buildings = await Promise.all(survey.buildings.map(async (building) => {
    const { name, model, up = 0, marks = {}, checks = {}, points = [] } = known(building, 'building'), { marks: all, size } = await modelMarks(model);
    const named = (list, check) => Object.entries(list).map(([mark, px]) => { if (!all[mark]) throw new Error(`${name} : repère « ${mark} » inconnu ; connus : ${Object.keys(all).join(', ')}`); return { mark, at: all[mark], px, check }; });
    return { name, model, up, all, size, points: [...named(marks, false), ...named(checks, true), ...points.map((p) => ({ mark: `[${p.at}]`, ...p }))] };
  }));
  const { camera, bodies } = fit({ width, height, horizon: survey.horizon, sure: survey.horizon_sure, fov: survey.fov, buildings }), round = (v, n = 1) => Number(v.toFixed(n)) + 0;
  // The middle of the village becomes the origin; its front looks at the camera.
  const [xs, zs] = [bodies.map((b) => b.right), bodies.map((b) => b.front)], middle = survey.middle ? groundAt(camera, survey.middle) : [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2];
  // The whole village made smaller around its middle, camera included, gives the same picture.
  const k = survey.shrink ?? 1;
  for (const thing of [camera, ...bodies]) { thing.right = (thing.right - middle[0]) * k; thing.front = (thing.front - middle[1]) * k; thing.up *= k; }
  for (const body of bodies) { body.scale *= k; body.sides = body.sides.map((v) => v * k); }
  const marks = buildings.flatMap(({ name, points }, i) => points.map(({ mark, at, px, check }) => { const [x, y] = project(camera, stand(bodies[i], at)); return { of: name, mark, check: Boolean(check), px, seen: [round(x), round(y)], miss: round(Math.hypot(x - px[0], y - px[1])) }; }));
  const rms = (list) => (list.length ? round(Math.sqrt(list.reduce((s, m) => s + m.miss ** 2, 0) / list.length)) : null);
  const metresFrom = (up) => (px) => { const at = groundAt(camera, px, up); if (!at) throw new Error(`pixel [${px}] : rien à cette hauteur (${round(up)} m) ne peut y être vu, l'œil est à ${round(camera.up)} m`); return at.map((v) => round(v)); };
  const ground = (survey.ground ?? []).map((item) => {
    const { kind, note, sure = 'seen', line, spots, tall, wide, rows, size, up: above = 0 } = known(item, 'ground'), up = above * k, metres = metresFrom(up), out = { kind, ...(up && { up: round(up, 2) }) }, all = [...(line ?? []), ...(spots ?? []).map(([x, y]) => [x, y])];
    if (tall) { metres(tall); out.size = round(tallAt(camera, tall, up)); } else if (wide) out.size = round(Math.hypot(...[0, 1].map((j) => groundAt(camera, wide[0], up)[j] - groundAt(camera, wide[1], up)[j]))); else if (size !== undefined) out.size = size;
    if (rows) { const [a, b] = rows.map((px) => groundAt(camera, px, up)); out.rows = (Math.round(Math.atan2(a[0] - b[0], b[1] - a[1]) / RAD) + 180) % 180; }
    if (line) out.line = line.map(([x, y, level]) => (level === undefined ? metres([x, y]) : [...metresFrom(level * k)([x, y]), round(level * k, 2)]));
    if (spots) out.spots = spots.map(([x, foot, top]) => [...metres([x, foot]), top === undefined ? size ?? 1 : round(tallAt(camera, [x, foot, top], up))]);
    // What one pixel is worth in depth, where it is worth the most: how far the plan may be off.
    const doubt = Math.max(...all.map(([x, y]) => { const [a, b] = [groundAt(camera, [x, y], up), groundAt(camera, [x, y - 1], up)]; return b ? Math.hypot(a[0] - b[0], a[1] - b[1]) : Infinity; }));
    return { item: out, note, sure, perPixel: round(doubt, 2), farthest: round(Math.max(...[...(out.line ?? []), ...(out.spots ?? [])].map(([x, z]) => Math.hypot(x, z)))), colour: line?.length > 2 && inside(line, ...[0, 1].map((j) => line.reduce((s, p) => s + p[j] / line.length, 0))) ? colourOf({ data, info }, line)?.middle : undefined };
  });
  const corners = (i, sides) => ['front-left', 'front-right', 'back-right', 'back-left'].map((c) => stand({ ...bodies[i], sides }, buildings[i].all[`foot-${c}`]));
  const skyline = height / 2 - camera.focal * Math.tan(camera.pitch), feet = bodies.map(({ scale }, i) => corners(i, Array(3).fill(scale)).map(([x, , z]) => [x, z])), reach = Math.max(...feet.flat().map((p) => Math.hypot(...p))), warnings = [
    ...(Math.abs(skyline - (survey.horizon ?? skyline)) > 40 ? [`horizon lu à ${survey.horizon} px, retrouvé à ${round(skyline)} : la photo est dessinée par un autre objectif, ou son sol penche. Le plan vaut pour la vue du jeu, il serre ou étire la profondeur`] : []),
    ...buildings.flatMap(({ name, points }) => { const used = points.filter((p) => !p.check); return used.some((p) => p.at[1] === 0) ? used.length < 4 ? [`${name} : trois repères seulement, angle et taille peu sûrs`] : [] : [`${name} : aucun pied de mur, sa distance et sa taille sont liées et peu sûres`]; }),
    ...feet.flatMap((a, i) => feet.slice(0, i).flatMap((b, j) => { const gap = gapOf(a, b); return gap < 0.8 ? [`${buildings[j].name} et ${buildings[i].name} ${gap < 0 ? `se traversent de ${round(-gap)} m` : `sont à ${round(gap)} m`}`] : []; })),
    ...bodies.flatMap(({ scale }, i) => (scale / k < 0.5 || scale / k > 2 ? [`${buildings[i].name} : échelle ${round(scale, 2)}, peu croyable : repère mal lu, ou photo au téléobjectif (essaie \`fov\` 30 puis 20)`] : [])),
    ...(reach > 17 ? [`les bâtiments vont à ${round(reach)} m du centre : \`"shrink": ${Math.floor(17 / reach * k * 100) / 100}\` les ferait tenir dans 17 m, avec des portes plus basses d'autant`] : []),
    ...(survey.ground ?? []).filter(({ spots, size }) => size === undefined && spots?.some((p) => p.length < 3)).map(({ kind, note }) => `${kind} (${note ?? 'sans note'}) : sans sommet ni \`size\`, sa taille de 1 n'est pas mesurée`),
    ...[ground.filter((g) => g.farthest > 45)].flatMap((far) => (far.length ? [`${far.length} éléments au-delà de 45 m : ${far.map(({ item, note, farthest }) => `${item.kind} ${note ?? ''} ${Math.round(farthest)} m`).join(' ; ')}`] : [])),
  ];
  const plan = {
    camera: { place: placeOf(camera), fov: round(2 * Math.atan(height / 2 / camera.focal) / RAD), horizon: round(skyline) },
    misses: { marks: rms(marks.filter((m) => !m.check)), checks: rms(marks.filter((m) => m.check)), checks_median: marks.filter((m) => m.check).map((m) => m.miss).sort((a, b) => a - b).at(marks.filter((m) => m.check).length >> 1) ?? null, over_15: marks.filter((m) => m.miss > 15).toSorted((a, b) => b.miss - a.miss) },
    warnings,
    pieces: buildings.map(({ name, model, size }, i) => {
      const { right, front, turn, scale, sides, up } = bodies[i];
      return { name, model, at: [round(right), round(front)], turn: Math.round((((turn / RAD) % 360) + 540) % 360 - 180), ...(up && { up }), scale: round(scale, 2), height: round(size[1] * scale), model_size: size.map((v) => round(v)), picture_size: size.map((v, j) => round(v * sides[j])) };
    }),
    reach: round(reach),
    dressing: ground,
    colours: (survey.colours ?? []).map((c) => ({ name: known(c, 'colour').name, ...colourOf({ data, info }, c.zone) })),
  };
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'plan.json'), `${JSON.stringify(plan, null, 1).replace(/\[\s+(-?[\d.]+),\s+(-?[\d.]+)(?:,\s+(-?[\d.]+))?\s+\]/g, (_, a, b, c) => `[${a}, ${b}${c === undefined ? '' : `, ${c}`}]`)}\n`);

  const COLOUR = { wall: '#ddd', fence: '#c84', gate: '#f80', path: '#fd8', ruts: '#b86', yard: '#fe9', lavenderField: '#95f', wheatField: '#fb2', bed: '#a4f', bush: '#5b4', olive: '#8b5', almond: '#fbd', cypress: '#174' }, tint = (kind) => COLOUR[kind] ?? '#4df';
  const text = (x, y, words, size = 13, fill = '#fff') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="Helvetica" font-size="${size}" fill="${fill}" stroke="#000" stroke-width="3" paint-order="stroke">${String(words).replace(/[&<]/g, (c) => (c === '&' ? '&amp;' : '&lt;'))}</text>`;
  const poly = (points, stroke, extra = '') => `<polyline points="${points.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="none" stroke="${stroke}" stroke-width="2" ${extra}/>`;
  const seen = (points) => points.map((p) => project(camera, p)), closed = (points) => [...points, points[0]], front = (p) => (camera.front - p[1]) > 2;
  // On the picture: the ground every 5 m, each building as the plan sees it, each mark and where the plan puts it.
  const grid = []; for (let v = -45; v <= 45; v += 5) for (const line of [Array.from({ length: 91 }, (_, k) => [v, k - 45]), Array.from({ length: 91 }, (_, k) => [k - 45, v])]) { const kept = line.filter(front); if (kept.length > 1) grid.push(poly(seen(kept.map(([x, z]) => [x, 0, z])), v ? '#ffffff55' : '#ff0a')); }
  const over = [...grid, ...buildings.flatMap(({ name, all }, i) => {
    const ring = (part) => closed(['front-left', 'front-right', 'back-right', 'back-left'].map((c) => stand(bodies[i], all[`${part}-${c}`]))), [x, y] = project(camera, stand(bodies[i], all['top-front-left']));
    return [poly(seen(ring('foot')), '#0ff'), ...(all['roof-front-left'] ? [poly(seen(ring('roof')), '#f0f')] : []), poly(seen(ring('top')), '#ff0'), text(x, y - 8, name, 16)];
  }), ...ground.flatMap(({ item, sure }, i) => [...(item.line ? [poly(survey.ground[i].line, tint(item.kind), sure === 'guessed' ? 'stroke-dasharray="6 5"' : '')] : []), ...(item.spots ?? []).map((_, k) => { const [px, foot, top = foot - 10] = survey.ground[i].spots[k]; return `<line x1="${px}" x2="${px}" y1="${foot}" y2="${top}" stroke="${tint(item.kind)}" stroke-width="3"/>`; })]),
  ...(survey.colours ?? []).map(({ zone }) => poly(closed(zone), '#0f8', 'stroke-dasharray="2 2"')),
  ...marks.map(({ px, seen: [x, y], check }) => `<line x1="${px[0]}" y1="${px[1]}" x2="${x}" y2="${y}" stroke="#f00" stroke-width="2"/><circle cx="${px[0]}" cy="${px[1]}" r="4" fill="${check ? '#f33' : '#3f6'}" stroke="#000"/>`)];
  await sharp(path).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${over.join('')}</svg>`) }]).png().toFile(join(folder, 'overlay.png'));
  // From above: the front is at the bottom, as in the picture. Full: the model at its new scale. Dashed: what the picture shows. Red: its front.
  const S = Math.min(10, 480 / Math.max(48, reach + 5)), [cx, cy] = [500, 500], top = ([x, z]) => [cx + x * S, cy + z * S], flat = (points) => points.map(([x, , z]) => top([x, z])), above = [`<rect width="1000" height="1000" fill="#35402c"/>`, ...[17, 45].map((r) => `<circle cx="${cx}" cy="${cy}" r="${r * S}" fill="none" stroke="#fff8"/>${text(cx + 4, cy - r * S + 14, `${r} m`)}`)];
  for (const { item, sure } of ground) { if (item.line) above.push(poly(item.line.map(top), tint(item.kind), sure === 'guessed' ? 'stroke-dasharray="6 5"' : ''), text(...top(item.line[0]), item.kind, 10, tint(item.kind))); for (const [x, z, size] of item.spots ?? []) above.push(`<circle cx="${top([x, z])[0]}" cy="${top([x, z])[1]}" r="${Math.max(3, size * S / 4)}" fill="${tint(item.kind)}"/>`); }
  buildings.forEach(({ name }, i) => above.push(`<polygon points="${flat(corners(i, Array(3).fill(bodies[i].scale))).join(' ')}" fill="#c96" stroke="#000"/>`, poly(closed(flat(corners(i, bodies[i].sides))), '#0ff', 'stroke-dasharray="5 4"'), poly(flat(corners(i, Array(3).fill(bodies[i].scale)).slice(0, 2)), '#f00'), text(...top([bodies[i].right, bodies[i].front]), name, 14)));
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000">${above.join('')}</svg>`)).png().toFile(join(folder, 'plan.png'));
  const { dressing, colours, ...short } = plan;
  console.log(JSON.stringify(short, null, 1).replace(/\n\s+(?=[-\d"\]])/g, ' '), `\n${dressing.length} éléments au sol, ${colours.length} couleurs. Écrit : plan.json, plan.png, overlay.png dans ${folder}`);
}

async function zoom(from, to, ...numbers) {
  const [x, y, w, h] = numbers.map(Number);
  if (!(x >= 0 && y >= 0 && w > 0 && h > 0)) throw new Error('--zoom <image> <sortie.png> <x> <y> <largeur> <hauteur>');
  const k = Math.min(1500 / w, 1100 / h), step = w > 500 ? 50 : w > 150 ? 20 : 10, first = (v) => Math.ceil(v / step) * step, lines = [], label = (a, b, v) => `<text x="${a}" y="${b}" font-family="Helvetica" font-size="13" fill="#ff0" stroke="#000" stroke-width="3" paint-order="stroke">${v}</text>`;
  for (let v = first(x); v < x + w; v += step) lines.push(`<path d="M${(v - x) * k} 0V${h * k}"/>`, label((v - x) * k + 2, 12, v));
  for (let v = first(y); v < y + h; v += step) lines.push(`<path d="M0 ${(v - y) * k}H${w * k}"/>`, label(2, (v - y) * k - 2, v));
  const [W, H] = [w, h].map((v) => Math.round(v * k));
  await sharp(from).extract({ left: x, top: y, width: w, height: h }).resize(W, H, { kernel: 'cubic', fit: 'fill' }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g stroke="#fff" stroke-opacity=".4">${lines.join('')}</g></svg>`) }]).png().toFile(to);
}

if (import.meta.main) {
  const [first, ...rest] = process.argv.slice(2);
  if (first === '--models') for (const name of readdirSync(MODELS).filter((f) => f.endsWith('.glb') && rest.some((start) => f.startsWith(start))).map((f) => f.slice(0, -4))) console.log(name, JSON.stringify((await modelMarks(name)).marks).replaceAll('],', '], '));
  else if (first === '--zoom') await zoom(...rest);
  else if (first && rest.length === 1) await main(first, rest[0]);
  else throw new Error('usage : node plan.mjs <releve.json> <dossier de sortie>, node plan.mjs --models village-<nom>, ou node plan.mjs --zoom <image> <sortie.png> <x> <y> <largeur> <hauteur>');
}
