// Self-check of the terrain maths: node outils/check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Grid, carveRiver, layParcels, nearestOnRiver, inParcel, stitch } from '../site/js/terrain.js';
const load = (f) => new Grid(JSON.parse(readFileSync(new URL(`../site/data/${f}.json`, import.meta.url))));
const grid = load('valensole'), outer = load('plateau');
assert.ok(Math.abs(grid.height(grid.x(10), grid.x(20)) - grid.y[20 * grid.n + 10]) < 1e-6, 'height() must hit the samples');
const river = carveRiver(grid); stitch(grid, outer);
assert.ok(river.length > 150 && river.length < 600, `river length ${river.length}`);
for (let i = 1; i < river.length; i++) assert.ok(river[i].y <= river[i - 1].y + 1e-4, 'water must not climb');
const inside = river.filter((p) => Math.max(Math.abs(p.x), Math.abs(p.z)) < 920);
assert.ok(inside.every((p) => grid.height(p.x, p.z) < p.y), 'the bed must lie below the water');
assert.ok(Math.abs(grid.height(-1000, 125) - outer.height(-1000, 125)) < 0.05, 'nested grids must meet');
const parcels = layParcels(grid, river);
for (const p of parcels) { assert.ok(nearestOnRiver(river, p.cx, p.cz).d > 60); assert.equal(parcels.filter((q) => inParcel(q, p.cx, p.cz)).length, 1, 'parcels must not overlap'); }
const count = {}; parcels.forEach((p) => (count[p.crop] = (count[p.crop] ?? 0) + 1));
console.log('ok', { river: river.length, fall: +(river[0].y - river.at(-1).y).toFixed(1), parcels: parcels.length, ...count });
if (process.argv[2]) { const { writeFileSync } = await import('node:fs'); writeFileSync(process.argv[2], JSON.stringify({ river, parcels })); }
