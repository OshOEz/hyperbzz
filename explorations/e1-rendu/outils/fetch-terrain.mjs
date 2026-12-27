// One-off: downloads an elevation grid from the IGN Géoplateforme and writes it next to the page.
// Usage: node outils/fetch-terrain.mjs [lat] [lon] [sideMetres] [points] [outFile]
// The published page never calls this service. Data: IGN RGE ALTI, Licence Ouverte 2.0.
import { writeFileSync } from 'node:fs';

const [lat0 = 43.84, lon0 = 5.98, side = 2000, n = 193] = process.argv.slice(2, 6).map(Number);
const out = process.argv[6] ?? new URL('../site/data/valensole.json', import.meta.url).pathname;
const URL_ = 'https://data.geopf.fr/altimetrie/1.0/calcul/alti/rest/elevation.json';
const CHUNK = 4000; // the service accepts 5000 points per request, 5 requests per second

// shortcut: local flat-earth metres, exact to a few centimetres over 2 km; use Lambert-93 for real sections.
const mLat = 111132.95 - 559.85 * Math.cos((2 * lat0 * Math.PI) / 180);
const mLon = 111412.88 * Math.cos((lat0 * Math.PI) / 180) - 93.5 * Math.cos((3 * lat0 * Math.PI) / 180);

const lon = [], lat = [];
for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { // row 0 = north, column 0 = west
  lon.push((lon0 + ((i / (n - 1) - 0.5) * side) / mLon).toFixed(7));
  lat.push((lat0 - ((j / (n - 1) - 0.5) * side) / mLat).toFixed(7));
}
const z = [];
for (let k = 0; k < lon.length; k += CHUNK) {
  const res = await fetch(URL_, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lon: lon.slice(k, k + CHUNK).join('|'), lat: lat.slice(k, k + CHUNK).join('|'), resource: 'ign_rge_alti_wld', delimiter: '|', indent: 'false', measures: 'false', zonly: 'true' }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  z.push(...(await res.json()).elevations);
  await new Promise((r) => setTimeout(r, 400));
}
if (z.length !== n * n || z.some((v) => !Number.isFinite(v))) throw new Error("missing elevations");
writeFileSync(out, JSON.stringify({
  source: 'IGN – RGE ALTI®, Licence Ouverte 2.0', resource: 'ign_rge_alti_wld', fetched: new Date().toISOString().slice(0, 10),
  lat: lat0, lon: lon0, side, n, z: z.map((v) => Math.round(Math.max(v, 0) * 10)), // decimetres; the no-data value (-99999, open sea) becomes 0
}));
console.log(out, 'min', Math.min(...z), 'max', Math.max(...z));
