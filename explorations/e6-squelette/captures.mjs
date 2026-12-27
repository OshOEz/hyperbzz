// Opens site/ in headless Chromium, checks it, and writes the contact sheets of planches/. Usage: see README.md.
import { access, mkdir, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { homedir } from 'node:os';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { chromium } from 'playwright-core';

const HERE = import.meta.dirname, OUT = join(HERE, 'planches'), URL_ = process.env.URL_SITE ?? 'http://localhost:8813/site/';
const only = process.argv.slice(2);
async function findChromium() {
  if (process.env.CHROMIUM) return process.env.CHROMIUM;
  const cache = join(homedir(), '.cache/ms-playwright'), dir = (await readdir(cache)).find((d) => d.startsWith('chromium_headless_shell'));
  return join(cache, dir, 'chrome-headless-shell-linux64/chrome-headless-shell');
}
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: await findChromium(), args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const problems = [];
page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/No available adapters|running under WebGL2 backend|GL Driver Message \(OpenGL, Performance/.test(m.text())) problems.push(m.text()); });
page.on('pageerror', (e) => problems.push(e.message));
page.on('requestfailed', (r) => problems.push(`${r.url()} : ${r.failure()?.errorText}`));
await page.goto(URL_);
await page.waitForFunction(() => globalThis.essai?.bee, null, { timeout: 90_000 });
console.log('moteur :', await page.evaluate(() => essai.engine));
const POSES = await page.$$eval('#poses button', (list) => list.map((b) => [b.dataset.pose, b.textContent]));

const CELL = 300, box = () => page.locator('#stage').boundingBox();
const FRONT = [0, 0.62, 3.1], SIDE = [3.1, 0.62, 0], BACK = [-1.7, 1.2, -2.4];
const TIME = { croisiere: 0.4, surplace: 0.6, virage: 1.3, sommeil: 2, salut: 0.6, tenue: 0.6, atterrissage: 0.46 }, SPEED = { croisiere: 0.7, virage: 0.7 };

async function load(model, skeleton, options = {}) {
  await page.evaluate(async ([model, skeleton, options]) => {
    document.getElementById('model').value = model; document.getElementById('skeleton').value = skeleton;
    for (const id of ['hat', 'box', 'boots', 'bones', 'weights']) document.getElementById(id).checked = !!options[id];
    await essai.load(); essai.toggles();
    if (document.getElementById('skeleton').value !== skeleton) throw new Error('squelette de Meshy absent de bruts/ : voir README.md');
  }, [model, skeleton, options]);
}
async function cell(pose, eye, { t = TIME[pose], speed = SPEED[pose] ?? 0.5 } = {}) {
  const target = [0, { sommeil: 0.35, atterrissage: 0.5, croisiere: 0.68, virage: 0.68 }[pose] ?? 0.7, 0];
  await page.evaluate((args) => essai.freeze(...args), [pose, t, speed, eye.map((v, i) => (i === 1 ? target[1] + (v - 0.62) : v)), target]);
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(done)))));
  const { x, y, width, height } = await box(), side = Math.min(width, height);
  // Hide the page's own title so that only the bee is on the sheet.
  return sharp(await page.screenshot({ clip: { x: x + (width - side) / 2, y: y + (height - side) / 2, width: side, height: side }, style: 'h1,#status{visibility:hidden}' })).resize(CELL, CELL).png().toBuffer();
}
async function sheet(name, columns, rows) {
  const left = 120, top = 34, width = left + columns.length * CELL, height = top + rows.length * CELL;
  const text = (x, y, s, anchor) => `<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`;
  const labels = `<svg width="${width}" height="${height}"><style>text{font:600 16px sans-serif;fill:#3a2465}</style>${columns.map((c, i) => text(left + (i + 0.5) * CELL, 23, c, 'middle')).join('')}${rows.map((r, j) => text(left - 10, top + (j + 0.5) * CELL, r.label, 'end')).join('')}</svg>`;
  await sharp({ create: { width, height, channels: 3, background: '#fff6e2' } })
    .composite([{ input: Buffer.from(labels) }, ...rows.flatMap((r, j) => r.cells.map((input, i) => ({ input, left: left + i * CELL, top: top + j * CELL })))])
    .webp({ quality: 82 }).toFile(join(OUT, `${name}.webp`));
  console.log(`planches/${name}.webp`);
}
const wanted = (name) => !only.length || only.includes(name);
const ATHLETE = 'abeille-r3a-athlete-t3';

if (wanted('comparaison')) for (const [name, options] of [['comparaison', {}], ['comparaison-accessoires', { hat: true, box: true, boots: true }], ['comparaison-poids', { weights: true }]]) {
  const shots = {};
  for (const skeleton of ['meshy', 'maison']) { await load(ATHLETE, skeleton, options); shots[skeleton] = []; for (const [pose] of POSES) shots[skeleton].push([await cell(pose, FRONT), await cell(pose, SIDE)]); }
  await sheet(name, ['Meshy, face', 'Maison, face', 'Meshy, profil', 'Maison, profil'], POSES.map(([, label], i) => ({ label, cells: [0, 1].flatMap((v) => [shots.meshy[i][v], shots.maison[i][v]]) })));
}
for (const [short, model] of [['yeux', 'abeille-r3b-yeux-t3'], ['facettes', 'abeille-r3d-facettes-t3'], ['meca', 'meca-robot-t3'], ['exo', 'exo-robot-t3']]) if (wanted(short)) {
  await load(model, 'maison'); const bare = [];
  for (const [pose] of POSES) bare.push([await cell(pose, FRONT), await cell(pose, SIDE), await cell(pose, BACK)]);
  await load(model, 'maison', { hat: true, box: true, boots: true });
  const rows = []; for (const [i, [pose, label]] of POSES.entries()) rows.push({ label, cells: [...bare[i], await cell(pose, [1.7, 1, 2.4])] });
  await sheet(short, ['Face', 'Profil', 'Dos', ['meca', 'exo'].includes(short) ? 'Trois quarts' : 'Accessoires'], rows);
}
/** Shape damage and weights that cross from one part of the body to another, read on the skinned vertices. */
async function measure() {
  return page.evaluate((poses) => {
    const { bee, THREE } = essai, { skin, rig, boneRole } = bee, { position, skinIndex, skinWeight } = skin.geometry.attributes, index = skin.geometry.index.array;
    const kind = (role) => ({ pelvis: 'torso', upperArmL: 'armL', foreArmL: 'armL', upperArmR: 'armR', foreArmR: 'armR', thighL: 'legL', shinL: 'legL', footL: 'legL', thighR: 'legR', shinR: 'legR', footR: 'legR', antennaL: 'head', antennaR: 'head' })[role] ?? role;
    const key = (v) => [0, 1, 2].map((k) => Math.round(position.getComponent(v, k) * 2000)).join(), dominant = {}, foreign = {}, count = {};
    for (let v = 0; v < position.count; v++) {
      const sum = {};
      for (let k = 0; k < 4; k++) { const r = kind(boneRole[skinIndex.getComponent(v, k)]); sum[r] = (sum[r] ?? 0) + skinWeight.getComponent(v, k); }
      dominant[key(v)] = Object.keys(sum).reduce((a, b) => (sum[a] >= sum[b] ? a : b));
      const part = globalThis.truth?.[key(v)];
      if (!part) continue;
      count[part] = (count[part] ?? 0) + 1;
      const own = (sum[part] ?? 0) + (part === 'abdomen' ? sum.torso ?? 0 : 0);
      if (own < 0.9) foreign[part] = (foreign[part] ?? 0) + 1;
    }
    globalThis.truth ??= dominant; // the first model measured is the one skinned shell by shell
    const at = (v) => skin.getVertexPosition(v, new THREE.Vector3()), rest = [], edges = [];
    for (let i = 0; i < index.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) if (index[i + a] < index[i + b]) edges.push([index[i + a], index[i + b]]);
    const from = (v) => new THREE.Vector3().fromBufferAttribute(position, v);
    for (const [a, b] of edges) rest.push(from(a).distanceTo(from(b)));
    const stretch = {}, gaps = {}, props = { hat: bee.props.hat, box: bee.props.box, boot: bee.props.boots[0] }, anchor = {};
    for (const [name, t, speed] of poses) {
      essai.freeze(name, t, speed, [0, 1, 3]);
      rig.apply(essai.POSES[name].at(t, { speed, wind: 0.5, info: rig.info }), 0);
      rig.object.updateMatrixWorld(true); skin.skeleton.update();
      const now = Array.from({ length: position.count }, (_, v) => at(v)), ratio = edges.map(([a, b], i) => now[a].distanceTo(now[b]) / rest[i]).filter(Number.isFinite).sort((a, b) => a - b);
      for (const [prop, object] of Object.entries(props)) { // distance from a prop to one vertex of the part that carries it
        const place = object.getWorldPosition(new THREE.Vector3()), far = now.map((p) => skin.localToWorld(p.clone()).distanceTo(place));
        anchor[prop] ??= far.indexOf(Math.min(...far));
        (gaps[prop] ??= []).push(far[anchor[prop]]);
      }
      stretch[name] = { damaged: +(100 * ratio.filter((r) => r > 1.35 || r < 0.65).length / ratio.length).toFixed(2), p999: +ratio[Math.floor(ratio.length * 0.999)].toFixed(2) };
    }
    return { matched: Object.values(count).reduce((a, b) => a + b, 0), foreign, count, stretch, drift: Object.entries(gaps).map(([k, g]) => `${k} ${(Math.max(...g) - Math.min(...g)).toFixed(4)}`).join(', ') };
  }, POSES.map(([p]) => [p, TIME[p], SPEED[p] ?? 0.5]));
}
if (wanted('mesures')) {
  await load(ATHLETE, 'maison'); await measure();
  const table = { maison: await measure() };
  await load(ATHLETE, 'meshy'); table.meshy = await measure();
  const fused = join(HERE, 'bruts', `fusionne-${ATHLETE}.glb`);
  if (await access(fused).then(() => true, () => false)) {
    await page.route(`**/modeles/${ATHLETE}.glb`, (route) => route.fulfill({ path: fused }));
    await load(ATHLETE, 'maison', { weights: true }); table.fusionne = await measure();
    const row = async () => [await cell('surplace', SIDE), await cell('salut', FRONT), await cell('sommeil', FRONT), await cell('croisiere', SIDE)];
    const weights = await row(); await load(ATHLETE, 'maison');
    await sheet('sans-coquilles', ['Surplace', 'Coucou', 'Dodo', 'Croisière'], [{ label: 'Poids', cells: weights }, { label: 'Texture', cells: await row() }]);
    await page.unroute(`**/modeles/${ATHLETE}.glb`);
  }
  for (const [name, { matched, foreign, count, stretch, drift }] of Object.entries(table)) {
    console.log(`\n${name} : ${matched} sommets comparés`);
    console.log('  sommets tirés à plus de 10 % par un autre membre :', Object.keys(count).map((k) => `${k} ${foreign[k] ?? 0}/${count[k]}`).join(', '));
    console.log('  arêtes déformées de plus de 35 % (en %), étirement au 99,9e centile :', Object.entries(stretch).map(([k, v]) => `${k} ${v.damaged} (${v.p999})`).join(', '));
    console.log('  glissement des accessoires sur les 7 poses (abeille haute de 1) :', drift);
  }
}
assert.deepEqual(problems, [], 'la console doit rester vide');
console.log('console : aucune erreur');
await browser.close();
