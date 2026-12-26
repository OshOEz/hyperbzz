// Contact sheets of every model, and a functional check of the page. Usage: node captures.mjs [part of a model name | tenues | tenues-<part of a name> | porte | porte-<part of a name> | test]
// Chromium needs its libraries first on this machine: . /data/.local/share/chromium-libs/env.sh
import { spawn } from 'node:child_process';
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import sharp from 'sharp';

const OUT = join(import.meta.dirname, 'planches'), PORT = 8812, CELL = 420, wanted = process.argv[2] ?? '';
await mkdir(OUT, { recursive: true });
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1', '--directory', join(import.meta.dirname, 'site')], { stdio: 'ignore' });
process.on('exit', () => server.kill());
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

async function open(viewport, options = {}) {
  const context = await browser.newContext({ viewport, ...options }), page = await context.newPage(), problems = [];
  const fallback = /No available adapters|WebGPU is not available/; // expected here: no GPU, so the page must fall back to WebGL 2
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !fallback.test(m.text())) problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('requestfailed', (r) => problems.push(`${r.url()} ${r.failure()?.errorText}`));
  for (let i = 0; ; i++) { try { await page.goto(`http://127.0.0.1:${PORT}/`); break; } catch (e) { if (i > 20) throw e; await new Promise((r) => setTimeout(r, 200)); } }
  await page.waitForFunction(() => window.atelier, null, { timeout: 60_000 });
  page.setDefaultTimeout(120_000); // software rendering is slow
  return { page, problems };
}
const settle = (page, frames = 3) => page.evaluate((n) => new Promise((done) => { const next = () => (n-- ? requestAnimationFrame(next) : done()); next(); }), frames);

const escape = (text) => text.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
async function sheet(file, title, rows) {
  const width = 4 * CELL, height = 44 + rows.length * CELL;
  const text = [`<text x="14" y="30" font-size="22" font-weight="700">${escape(title)}</text>`, ...rows.map(({ label }, i) => `<text x="14" y="${44 + i * CELL + 26}" font-size="18">${escape(label)}</text>`)];
  await sharp({ create: { width, height, channels: 3, background: '#cfe4f2' } }).composite([
    ...rows.flatMap(({ shots }, row) => shots.map((input, column) => ({ input, left: column * CELL, top: 44 + row * CELL }))),
    { input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" font-family="sans-serif" fill="#2a1f4a">${text.join('')}</svg>`) },
  ]).png({ palette: true, quality: 90 }).toFile(join(OUT, file));
  console.log(`planches/${file}`);
}

/** Four views of one model; `worn` maps anchors to accessories. */
async function shoot(page, id, rendu, worn = {}) {
  const shots = [];
  await page.evaluate(async ([model, look, accessories]) => {
    const { atelier } = window;
    await atelier.show(atelier.models.find((m) => m.id === model), look);
    atelier.change(['accessoires'], accessories);
    atelier.change(['ailes', 'battre'], false);
    atelier.buildWings();
    await atelier.dress();
  }, [id, rendu, worn]);
  for (const view of ['face', 'trois-quarts', 'profil', 'dos']) {
    await page.evaluate((v) => window.atelier.frameCamera(v), view);
    await settle(page);
    shots.push(await page.screenshot());
  }
  return shots;
}

const LOOKS = { lisse: 'tel quel', facettes: 'facettes', faces: 'couleur par face' };
const OUTFITS = {
  'canotier, sac, ordinateur, bottes': { tete: 'acc-canotier', dos: 'acc-sac-a-dos', 'main-gauche': 'acc-ordinateur', 'pied-gauche': 'acc-botte', 'pied-droit': 'acc-botte' },
  'masque concombre, sac T3 quad': { visage: 'acc-masque-concombre', dos: 'acc-sac-a-dos-t3quad' },
  'casque d’armure, bottes': { tete: 'acc-casque-armure', 'pied-gauche': 'acc-botte', 'pied-droit': 'acc-botte' },
};

async function sheets() {
  const { page, problems } = await open({ width: CELL, height: CELL });
  await page.addStyleTag({ content: '#scene{position:fixed;inset:0;z-index:9}#scene>:not(canvas),#panneau{display:none!important}' });
  await settle(page, 5);
  const models = await page.evaluate(() => window.atelier.models);
  for (const model of models.filter((m) => m.id.includes(wanted))) {
    const looks = model.brut.triangles < 5000 && model.type === 'abeille' ? ['facettes', 'lisse', 'faces'] : ['lisse', 'faces'], rows = [];
    for (const look of looks) if (look !== 'faces' || model.variantes.faces) rows.push({ label: LOOKS[look], shots: await shoot(page, model.id, look) });
    await sheet(`${model.id}.png`, `${model.nom} (${model.groupe.toLowerCase()})`, rows);
  }
  if (!wanted || wanted.startsWith('tenues')) for (const model of models.filter((m) => m.groupe === 'Finalistes' && m.id.includes(wanted.replace(/^tenues-?/, '')))) {
    const rows = [];
    for (const [label, worn] of Object.entries(OUTFITS)) rows.push({ label, shots: await shoot(page, model.id, 'lisse', worn) });
    await sheet(`tenues-${model.id}.png`, `${model.nom} et accessoires`, rows);
  }
  if (!wanted) {
    const rows = [];
    for (const model of models.filter((m) => m.groupe === 'Finalistes' || m.detaille)) rows.push({ label: model.nom, shots: await shoot(page, model.id, 'lisse') });
    await sheet('comparatif.png', 'Comparatif des candidates', rows);
  }
  assert.deepEqual(problems, []);
}

/** Every accessory that names its anchors in ancres.json, worn by the chosen bee: one strip of four views each. */
async function worn() {
  const { defaut, accessoires } = JSON.parse(await readFile(join(import.meta.dirname, 'site/modeles/ancres.json'), 'utf8')), part = wanted.replace(/^porte-?/, '');
  const { page, problems } = await open({ width: CELL, height: CELL });
  await page.addStyleTag({ content: '#scene{position:fixed;inset:0;z-index:9}#scene>:not(canvas),#panneau{display:none!important}' });
  await settle(page, 5);
  for (const [id, { ancres }] of Object.entries(accessoires).filter(([id, { ancres }]) => ancres && id.includes(part))) {
    const outfit = Object.fromEntries(Object.keys(defaut.ancres).map((anchor) => [anchor, ancres.includes(anchor) ? id : '']));
    await sheet(`porte-${id}.png`, id, [{ label: ancres.join(', '), shots: await shoot(page, 'abeille-r3a-athlete-t3', 'lisse', outfit) }]);
  }
  assert.deepEqual(problems, []);
}

async function check() {
  const { page, problems } = await open({ width: 390, height: 844 }, { deviceScaleFactor: 1, hasTouch: true, isMobile: true });
  await settle(page, 20);
  await page.screenshot({ path: join(OUT, 'page-telephone.png') });
  const report = await page.evaluate(async () => {
    const { atelier } = window, wait = (n) => new Promise((done) => { const next = () => (n-- ? requestAnimationFrame(next) : done()); next(); });
    const missing = [];
    for (const model of atelier.models) for (const look of ['lisse', 'facettes', 'faces']) {
      await atelier.show(model, look);
      await wait(1);
      if (document.getElementById('message').textContent || atelier.state.model !== model) missing.push(`${model.id} ${look}`);
    }
    await atelier.show(atelier.models[0], 'lisse');
    atelier.change(['accessoires'], { tete: 'forme:cone', 'pied-droit': 'acc-botte' });
    await atelier.dress();
    const angles = new Set();
    for (let i = 0; i < 12; i++) { await wait(1); angles.add(atelier.wings[0].pivot.rotation.y.toFixed(3)); }
    const hand = atelier.anchorGroup.getObjectByName('main-gauche'), position = hand.position.clone();
    const seen = [];
    for (const angle of [0, 1.2]) {
      atelier.bee.rotation.y = angle;
      atelier.bee.updateMatrixWorld(true);
      const world = hand.getWorldPosition(position.clone()), expected = hand.position.clone().applyAxisAngle({ x: 0, y: 1, z: 0 }, angle);
      seen.push(world.distanceTo(expected));
    }
    return { missing, wingAngles: angles.size, drift: Math.max(...seen), overflow: document.documentElement.scrollWidth - innerWidth, engine: document.getElementById('moteur').textContent };
  });
  console.log(report);
  assert.deepEqual(report.missing, []);
  assert.ok(report.wingAngles > 3, 'the wings beat');
  assert.ok(report.drift < 1e-6, 'an anchor follows the bee');
  assert.equal(report.overflow, 0);
  // Through the real controls: crowd, accessory tab, dark ground, engine restart, copy.
  await page.click('[data-onglet=affichage]');
  for (const n of [10, 50]) { await page.click(`[data-nombre="${n}"]`); await settle(page, 4); await page.screenshot({ path: join(OUT, `page-${n}-abeilles.png`) }); }
  await page.click('[data-nombre="1"]');
  await page.check('#taille-jeu'); await page.check('#fond-sombre'); await settle(page, 4);
  await page.screenshot({ path: join(OUT, 'page-taille-jeu.png') });
  await page.uncheck('#taille-jeu');
  await page.check('#forcer-webgl');
  await page.waitForFunction(() => !document.getElementById('message').textContent);
  await page.click('[data-onglet=ailes]'); await page.check('#ailes-eventail'); await settle(page, 6);
  await page.screenshot({ path: join(OUT, 'page-eventail.png') });
  await page.click('[data-onglet=ancres]'); await page.selectOption('#ancre', 'tete'); await settle(page, 6);
  await page.screenshot({ path: join(OUT, 'page-accessoires.png') });
  await page.click('#copier'); // the clipboard is refused here, so the fallback must appear
  const text = await page.waitForFunction(() => document.getElementById('copie').value || (document.getElementById('copie-etat').textContent === 'Réglages copiés.' && 'copied'));
  console.log('copie :', (await text.jsonValue()).slice(0, 60).replaceAll('\n', ' '));
  assert.deepEqual(problems, []);
  console.log('contrôle de la page : ok');
}

try { await (wanted === 'test' ? check() : wanted.startsWith('porte') ? worn() : sheets()); } finally { await browser.close(); }
process.exit();
