// Turns the control SVG into a JPEG. Usage: NODE_PATH=<node_modules with playwright-core> node capture.cjs in.svg out.jpg
const { chromium } = require('playwright-core');
const { resolve } = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1500, height: 821 } });
  await page.goto('file://' + resolve(process.argv[2]));
  await page.screenshot({ path: process.argv[3], type: 'jpeg', quality: 75 });
  await browser.close();
})();
