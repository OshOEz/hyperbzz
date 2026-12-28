// Draws the icon of the game, « Sa tête », into moteur/public/: `node outils/icone.mjs`. Provisional: OshOEz wants another one later.
// favicon.svg and the PNG of 32 px are the whole drawing, the PNG of 16 px the one redone for that size. The iPhone one is opaque and square: iOS rounds it.
// Needs a Chromium: CHROMIUM=<path>, or the one Playwright finds.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const INK = '#2b1d4a', HONEY = '#ffd76a', LAVENDER = '#8f80b8', OUT = new URL('../moteur/public/', import.meta.url);
/** The head of the bee, from the front: the dark hood, the golden face with its dip, the large eyes. 64 by 64, about. */
const head = `<path d="M24 16Q23 10 18 7M40 16Q41 10 46 7" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/>
<circle cx="17" cy="6.5" r="4.6" fill="${HONEY}" stroke="${INK}" stroke-width="2.2"/><circle cx="47" cy="6.5" r="4.6" fill="${HONEY}" stroke="${INK}" stroke-width="2.2"/>
<ellipse cx="32" cy="36.5" rx="25.5" ry="24.5" fill="${INK}"/><path fill="${HONEY}" d="M32 23.5C28.5 17.5 23.5 16.5 19.5 18.5C12.5 22 9.5 30 9.5 38C9.5 50.5 19.5 58.5 32 58.5S54.5 50.5 54.5 38C54.5 30 51.5 22 44.5 18.5C40.5 16.5 35.5 17.5 32 23.5Z"/>
<ellipse cx="21.5" cy="37" rx="5.6" ry="8.6" fill="${INK}"/><ellipse cx="42.5" cy="37" rx="5.6" ry="8.6" fill="${INK}"/><ellipse cx="23" cy="33" rx="2" ry="3" fill="#fff"/><ellipse cx="44" cy="33" rx="2" ry="3" fill="#fff"/>
<path d="M27 48.5Q32 53 37 48.5" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
/** The same on a grid of 16: eyes of 2 by 4, no smile. */
const small = `<rect width="16" height="16" rx="3.5" fill="${LAVENDER}"/><path fill="${INK}" d="M4 3H5V4H11V3H12V4L14 6L15 8V12L12 15H4L1 12V8L2 6L4 4Z"/><path fill="${HONEY}" d="M3 1H5V3H3ZM11 1H13V3H11ZM4 5H7L8 6L9 5H12L14 8V12L12 14H4L2 12V8Z"/><path fill="${INK}" d="M4 7H6V11H4ZM10 7H12V11H10Z"/><path fill="#fff" d="M5 7H6V8H5ZM11 7H12V8H11Z"/>`;
const svg = (box, inner, size = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}"${size && ` width="${size}" height="${size}"`}>${inner}</svg>`;

const whole = `<rect width="64" height="64" rx="14" fill="${LAVENDER}"/><g transform="translate(3.2 4.4) scale(.9)">${head}</g>`;

writeFileSync(new URL('favicon.svg', OUT), `${svg(64, whole)}\n`);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
for (const [name, size, box, inner] of [
  ['favicon-16.png', 16, 16, small], ['favicon-32.png', 32, 64, whole],
  ['apple-touch-icon.png', 180, 180, `<rect width="180" height="180" fill="${LAVENDER}"/><g transform="translate(22.8 25) scale(2.1)">${head}</g>`],
]) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<body style="margin:0">${svg(box, inner, size).replace('<svg', '<svg style="display:block"')}`);
  await page.screenshot({ path: fileURLToPath(new URL(name, OUT)), omitBackground: size < 180 }); // the corners of the tab icon stay transparent
  await page.close();
}
await browser.close();
