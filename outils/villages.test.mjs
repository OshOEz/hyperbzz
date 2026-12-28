import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { balanceOfNetwork, choose, EMBLEM, HOME, INN, LANDING } from '../commun/sites.ts';
import { allLines, around, aroundSaid, faultsOf, halts, imageOf, openLine, optionsSaid, sheet, sitesOf, stationsOf, wantedOn } from './villages.mjs';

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

/* ---------- the checks, on the real line spoiled on purpose ---------- */
const without = (key) => ({ ...lyon, villages: lyon.villages.map((one) => { const { [key]: _, ...rest } = one; return rest; }) });
const spoiled = (changes, more = {}) => ({ ...lyon, ...more, villages: lyon.villages.map((one) => ({ ...one, ...changes[one.id] })) });
const refused = (open, ...patterns) => { const { faults } = faultsOf(open); for (const pattern of patterns) assert.ok(faults.some((fault) => pattern.test(fault)), `${pattern} in:\n${faults.join('\n')}`); };

test('every line that has villages passes every check', () => { for (const open of opened) assert.deepEqual(faultsOf(open), { faults: [], notes: [] }, open.id); });
test('--controle: one sentence for each fault', () => {
  refused(spoiled({ roussillon: { s: 51_000 } }), /^vienne: 26.0 km to roussillon/, /^sites.json is not up to date|^roussillon: .* does not allow/, /^roussillon: 51000 m: |^roussillon: Roussillon is not a commune/);
  refused(spoiled({ lyon: { s: 100 } }), /^lyon: the first station is at 100 m/); refused(spoiled({ valensole: { s: 317_000 } }), /^valensole: the end is at 317000 m/);
  refused(spoiled({ vienne: { place: 'Valence' } }), /^vienne: Valence is not a commune less than 3 km away/);
  refused(spoiled({ valence: { kind: 'roofs' } }), /^roofs: twice in a row, at village 6/, /^sites.json is not up to date/);
  refused(spoiled({ lyon: { kind: 'ledge' } }), /^lyon: 0 m: the ground does not allow ledge, but clearing, air/); refused(spoiled({ lyon: { kind: 'cave' } }), /^lyon: 0 m: the ground does not allow « cave », which is no kind/); refused(without('kind'), /^lyon: no kind/);
  refused(spoiled({ vienne: { name: 'Mont-Nectar' }, tain: { emblem: 'pots' } }), /^manosque: the name « Mont-Nectar » is already taken/, /^manosque: the emblem « pots » is already taken/);
  refused(spoiled({ vienne: { name: 'La Ruche', emblem: 'dragon', id: 'Vienne 2' } }), /begins with an article/, /no emblem is called « dragon »/, /an id is made of/);
  refused({ ...lyon, written: '{}\n' }, /^sites.json is not up to date: node outils\/villages.mjs lyon-valensole$/); refused(spoiled({ valensole: { end: undefined } }), /the last entry is the end/);
});
test('--controle: void, turn and edge; the last two are only noted at the first station', () => {
  const low = { ...lyon.terrain, under: (...at) => { const u = lyon.terrain.under(...at); return u && { ...u, top: u.top + 2 }; } }; // Entraigues has 6 m of void
  refused({ ...lyon, terrain: low }, /^entraigues: 4.0 m of void/);
  refused({ ...lyon, tiles: new Set() }, /^vienne: 0 m to the edge/); assert.deepEqual(faultsOf({ ...lyon, tiles: new Set() }).notes, ['lyon: 0 m to the edge of the tiles, 900 at least']);
  const bent = { ...lyon.line, points: lyon.line.points.map((p) => (p.s <= 25_000 && p.s > 24_900 ? { ...p, heading: p.heading + 60 } : p)) };
  refused({ ...lyon, line: bent }, /^vienne: the line turns by/);
});
test('--controle: out of range, a sentence of the road book is enough; over the limit, none is', () => {
  const wet = { ...lyon, roadBook: '' }, five = spoiled({ roussillon: { kind: 'clearing' }, valence: { kind: 'clearing' }, montelimar: { kind: 'clearing' } }, wet);
  refused(five, /^low: 63 %, over 60/, /^clearing: 7 of 16, 4 at most. Allowed if feuille-de-route.md says why, in a line that begins with « Écart clearing : »/);
  const told = (roadBook) => faultsOf({ ...five, roadBook }).faults.filter((fault) => /^clearing: 7 of|^low/.test(fault)).length;
  assert.deepEqual([told('Écart clearing :\n'), told('- Écart `clearing` : la vallée est nue, on y campe.\n'), told('Écart low : la vallée est nue.\nÉcart clearing : la vallée est nue.')], [2, 1, 1]);
});
test('the line before and the line after count: the kinds on both sides of a node, the villages of the network, the end that is the first village of the next one', () => {
  const [first, last] = [lyon.line.points[0], lyon.line.points.at(-1)], far = { x: 0, y: 0 };
  const others = [{ id: 'a', first: far, last: first, villages: [{ id: 'one', kind: 'roofs' }, { id: 'two', kind: 'clearing' }, { id: 'lyon', end: true }] }, { id: 'b', first: last, last: far, villages: [{ id: 'valensole', name: 'Lavande', place: 'Valensole', kind: 'roofs' }] }, { id: 'c', first: far, last: far, villages: null }];
  const { network, before, after } = around({ ...lyon, others }); assert.deepEqual([network, before, after], [{ roofs: 2, clearing: 1 }, ['clearing'], ['roofs']]);
  refused({ ...lyon, others }, /^clearing: twice in a row, at village 1/, /^roofs: twice in a row, with the first village of the next line/, /^valensole: its name is « Valensole », the first village of the next line says « Lavande »/);
});

test('--options: a row for each station, and the balance; without kinds, it proposes them all the same', () => {
  const rows = optionsSaid(without('kind')); assert.equal(rows.length, 19); assert.match(rows[0], /^lyon +clearing +drop +2 m +clearing \(gangway 0, ride 29.5, 31 homes\)$/); assert.match(rows[16], /^The rule: 16 villages, low 44 %, between 44 %, in the air 13 %. In range.$/);
  assert.match(optionsSaid(spoiled({ valence: { kind: 'clearing' } }))[5], /villages.json says clearing/);
});
test('how many villages a line wants', () => { assert.deepEqual([28_000, 44_000, 114_246, 156_490].map((length) => wantedOn(length).least), [1, 2, 5, 7]); });
for (const [id, middle] of [['chartres-paris', 20_000], ['paris-sens', 60_000]]) test(`--autour: ${id}, with or without stations`, () => {
  const rows = aroundSaid(openLine(id), middle); assert.match(rows.next().value, /^Named near/); rows.next();
  assert.match(rows.next().value, /^[* ] +\d+ +void +\d+\.\d +turn +\d+\.\d +zone +\d+ +drop +\d+ +[a-z]/);
});
test('--autour: a place off the line is refused', () => { assert.throws(() => aroundSaid(lyon, 400_000).next(), /wants metres/); assert.throws(() => aroundSaid(lyon, NaN).next(), /wants metres/); });
test('--image: every floor, and the names as they are', () => {
  const image = imageOf(lyon, lyon.villages[4]); for (const word of ['inn', 'carrier', 'emblem', '1', '7', 'Vigne-Bourdonne']) assert.ok(image.includes(`>${word}</text>`), word);
});
