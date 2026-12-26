// Comparison plates from the captures: CHROMIUM=… node outils/planche.mjs passe2 (« passe1 » needs the captures of the first pass)
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(new URL('../../e1-rendu/package.json', import.meta.url))('playwright-core'), folder = new URL('../captures/', import.meta.url).pathname;
const views = ['croisiere', 'rasante', 'dessus'];
const plates = {
  passe1: { file: 'comparaison.jpg', crop: 52, heads: ['Facettes', 'Semi-réaliste', '+ orthophoto'], rows: views.map((v) => [`${v}-facettes`, `${v}-semi-realiste`, `${v}-orthophoto`]) },
  passe2: { file: 'comparaison-passe2.jpg', crop: 58, heads: ['Passe 1', 'Passe 2'], rows: [['touffes-passe1', 'touffes-passe2'], ...views.map((v) => [`${v}-semi-realiste`, `${v}-passe2`])], names: ['Limite des touffes', 'Croisière', 'Rasante', 'De dessus'] },
};
const { file, crop, heads, rows, names } = plates[process.argv[2] ?? 'passe2'], cell = (name, label) => `<div style="background:url(data:image/jpeg;base64,${readFileSync(`${folder}${name}.jpg`, 'base64')}) 50% ${crop}%/cover">${label ? `<i>${label}</i>` : ''}</div>`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM }), page = await browser.newPage({ viewport: { width: 1080, height: 480 * rows.length } });
await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(${heads.length},1fr);grid-template-rows:44px repeat(${rows.length},1fr);gap:6px;height:100vh;background:#2b1d4a;color:#fff6e0;font:700 24px/44px system-ui,sans-serif;text-align:center}div{text-align:left}i{font:600 18px/32px system-ui,sans-serif;background:#2b1d4acc;padding:4px 12px}</style>${heads.map((t) => `<b>${t}</b>`).join('')}${rows.flatMap((r, k) => r.map((n, i) => cell(n, !i && names?.[k]))).join('')}`);
await page.screenshot({ path: `${folder}${file}`, type: 'jpeg', quality: 66 }); await browser.close();
