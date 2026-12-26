// Comparison plate from the nine captures: CHROMIUM=… node outils/planche.mjs
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { chromium } = createRequire(new URL('../../e1-rendu/package.json', import.meta.url))('playwright-core'), folder = new URL('../captures/', import.meta.url).pathname;
const looks = { facettes: 'Facettes', 'semi-realiste': 'Semi-réaliste', orthophoto: '+ orthophoto' }, cell = (view, look) => `<div style="background:url(data:image/jpeg;base64,${readFileSync(`${folder}${view}-${look}.jpg`, 'base64')}) 50% 52%/cover"></div>`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM }), page = await browser.newPage({ viewport: { width: 1080, height: 1440 } });
await page.setContent(`<style>body{margin:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:44px repeat(3,1fr);gap:6px;height:100vh;background:#2b1d4a;color:#fff6e0;font:700 24px/44px system-ui,sans-serif;text-align:center}</style>${Object.values(looks).map((t) => `<b>${t}</b>`).join('')}${['croisiere', 'rasante', 'dessus'].flatMap((v) => Object.keys(looks).map((l) => cell(v, l))).join('')}`);
await page.screenshot({ path: `${folder}comparaison.jpg`, type: 'jpeg', quality: 66 }); await browser.close();
