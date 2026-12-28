import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { EMBLEMS, KINDS, LEVELS, type Floor, type Kind, type Place, type Sites } from './kinds.ts';
import type { Village } from './line.ts';

const lines = new URL('../referentiel/lignes/', import.meta.url), read = <T>(path: string): T => JSON.parse(readFileSync(new URL(path, lines), 'utf8'));
const place = (at: Place, what: string) => assert.ok(at.length === 3 && at.every(Number.isFinite), what);
const floor = ({ at, air }: Floor, what: string) => { place(at, what); assert.ok(at[1] < 0 && air >= 0, `${what}: ${at[1]} m up, ${air} m of air`); };

for (const id of readdirSync(lines).filter(name => existsSync(new URL(`${name}/villages.json`, lines)))) {
  const villages = read<Village[]>(`${id}/villages.json`), stations = villages.slice(0, -1), sites = existsSync(new URL(`${id}/sites.json`, lines)) ? read<Sites>(`${id}/sites.json`) : {};
  test(`${id}: every village has a kind that the game knows, and an emblem of its own if it has one; the end of the line has neither`, () => {
    for (const { id, kind, emblem, end } of stations) { assert.ok(KINDS.includes(kind!), `${id}: ${kind}`); assert.ok(!emblem || EMBLEMS.includes(emblem), `${id}: ${emblem}`); assert.equal(end, undefined, id); }
    const emblems = stations.flatMap(({ emblem }) => emblem ?? []); assert.equal(new Set(emblems).size, emblems.length);
    const { kind, emblem, end } = villages.at(-1)!; assert.deepEqual([kind, emblem, end], [undefined, undefined, true]);
  });
  test(`${id}: every site is that of a village, and whole: an inn, three to seven homes, an emblem, and a way down unless it is in the air`, () => {
    for (const [name, { inn, ride, homes, emblem }] of Object.entries(sites)) {
      const kind = stations.find(village => village.id === name)?.kind; assert.ok(kind, `${name} is not a village of the line`);
      floor(inn, `${name}, the inn`); floor(emblem, `${name}, the emblem`); homes.forEach((home, i) => floor(home, `${name}, home ${i}`));
      assert.ok(homes.length >= 3 && homes.length <= 7, `${name}: ${homes.length} homes`);
      assert.equal(!!ride, kind !== 'air', name);
      if (ride) { place(ride.top, name); place(ride.foot, name); assert.ok(ride.foot[1] < ride.top[1], name); }
    }
  });
}
test('Lyon to Valensole has the eight kinds, seven villages low, seven between and two in the air, never twice the same in a row; its two villages of the first lot are there', () => {
  const kinds = read<Village[]>('lyon-valensole/villages.json').slice(0, -1).map(({ kind }) => kind as Kind), at = (level: string) => kinds.filter(kind => LEVELS[kind] === level).length;
  assert.deepEqual([new Set(kinds).size, at('low'), at('middle'), at('high')], [8, 7, 7, 2]);
  assert.ok(kinds.every((kind, i) => kind !== kinds[i - 1]));
  const sites = read<Sites>('lyon-valensole/sites.json'); assert.ok(sites.lyon && sites.villelaure);
});
