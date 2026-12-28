import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { balanceOfNetwork, choose, EMBLEM, HOME, INN, LANDING } from '../commun/sites.ts';
import { allLines, halts, openLine, sheet, sitesOf, stationsOf } from './villages.mjs';

const lyon = openLine('lyon-valensole'), kindsOf = ({ villages }) => halts(villages).map(({ kind }) => kind);
const opened = allLines().filter(({ villages }) => villages).map(({ id }) => (id === lyon.id ? lyon : openLine(id)));

test('the rule alone gives back the sixteen kinds of the conception, and has nothing to tell', () => {
  const kinds = ['clearing', 'air', 'canopy', 'barge', 'roofs', 'canopy', 'stilts', 'roofs', 'clearing', 'roofs', 'clearing', 'air', 'ledge', 'clearing', 'mast', 'roofs'];
  assert.deepEqual(choose(stationsOf(lyon)), { kinds, told: [] }); assert.deepEqual(kindsOf(lyon), kinds);
});

for (const open of opened) {
  const sites = sitesOf(open);
  test(`${open.id}: sites.json is up to date. If not: node outils/villages.mjs ${open.id}`, () => {
    assert.equal(readFileSync(new URL(`../referentiel/lignes/${open.id}/sites.json`, import.meta.url), 'utf8'), sheet(sites));
  });
  test(`${open.id}: no home, no inn, no emblem and no carrier stands in another, nor in the ground, a roof or a crown`, () => {
    for (const { id, s, kind } of halts(open.villages)) {
      const { inn, ride, homes, emblem } = sites[id];
      const floors = [[inn, INN], ...homes.map((home) => [home, HOME]), [emblem, EMBLEM], ...(ride ? [[{ at: ride.foot }, LANDING]] : [])].map(([{ at: [right, up, ahead] }, [west, east, back, front]]) => ({ up, ahead, west: right + west, east: right + east, back: ahead + back, front: ahead + front }));
      floors.forEach((a, i) => floors.slice(i + 1).forEach((b) => assert.ok(a.east <= b.west || b.east <= a.west || a.front <= b.back || b.front <= a.back, `${id}: floor ${i}`)));
      for (const [i, { up, ahead, west, east, back, front }] of floors.entries()) for (let r = west; r <= east; r += 0.25) for (let a = back; a <= front; a += 0.25) {
        const { ground, top } = open.terrain.under(s, r, a), clear = open.terrain.map(s, 0, ahead).z + up - (['clearing', 'mast', 'ledge'].includes(kind) ? ground : top);
        assert.ok(clear > 0, `${id}, floor ${i}: ${clear.toFixed(2)} m`);
      }
    }
  });
}

test('the network balances', () => { assert.deepEqual(balanceOfNetwork(opened.map(kindsOf)).wrong, []); });
