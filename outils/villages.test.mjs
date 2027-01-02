import assert from 'node:assert/strict';
import test from 'node:test';
import { PerspectiveCamera, Vector3 } from 'three';
import { spotAt } from '../commun/decor.ts';
import { balanceOfNetwork, choose, EMBLEM, HOME, INN, LANDING } from '../commun/sites.ts';
import { innOf } from '../moteur/src/acts/act.ts';
import { DECORS } from '../moteur/src/build/decor.ts';
import { ALONG, RESTING_LOW, follow, frame, origin } from '../moteur/src/camera.ts';
import { placeAt } from '../moteur/src/scene/station.ts';
import { allLines, around, aroundSaid, checksAt, faultsOf, halts, imageOf, openLine, optionsSaid, sheet, siteAt, sitesOf, stationsOf, wantedOn } from './villages.mjs';

const lyon = openLine('lyon-valensole'), kindsOf = ({ villages }) => halts(villages).map(({ kind }) => kind);
const opened = allLines().filter(({ villages }) => villages).map(({ id }) => (id === lyon.id ? lyon : openLine(id)));

test('the kinds that the rule finds for the line, with nothing to tell; four villages stand apart, by hand', () => {
  const stations = stationsOf(lyon).map((one) => (one.id === 'lyon' ? { ...one, options: one.options.filter(({ kind }) => kind === 'clearing') } : one)); // held: the ground there is shaped by its own village, for a clearing
  const kinds = ['clearing', 'air', 'canopy', 'clearing', 'air', 'canopy', 'barge', 'clearing', 'canopy', 'roofs', 'clearing', 'mast', 'stilts', 'ledge', 'canopy', 'roofs'];
  const apart = { sarras: 'air', tain: 'clearing', loriol: 'stilts', merindol: 'barge' }; // why: the road book
  assert.deepEqual(choose(stations), { kinds, told: [] }); assert.deepEqual(kindsOf(lyon), kinds.map((kind, i) => apart[lyon.villages[i].id] ?? kind));
});

/** Five villages of another line, made up: what holds for the real ones must hold for the next ones too. Their kinds are those of the rule. */
const chartres = ((open) => {
  const stops = [[0, 'chartres', 'Chartres'], [22_000, 'maintenon', 'Maintenon'], [45_000, 'rambouillet', 'Rambouillet'], [68_000, 'chevreuse', 'Chevreuse'], [92_000, 'versailles', 'Versailles']].map(([s, id, place]) => ({ id, s, name: `Essai-${id}`, place }));
  const { network, before, after } = around(open), { kinds } = choose(stationsOf({ ...open, villages: stops }), network, before, after);
  const made = { ...open, villages: [...stops.map((stop, i) => ({ ...stop, kind: kinds[i] })), { id: 'paris', s: open.line.length, name: 'Lutèce-en-Nectar', place: 'Paris', end: true }] };
  return { ...made, id: 'chartres-paris, with made-up villages', written: sheet(sitesOf(made)) };
})(openLine('chartres-paris'));

for (const open of [...opened, chartres]) {
  const sites = sitesOf(open);
  test(`${open.id}: sites.json is up to date. If not: node outils/villages.mjs ${open.id}`, () => {
    assert.equal(open.written, sheet(sites));
  });
  test(`${open.id}: no home, no inn, no emblem and no carrier stands in another, nor in the ground, a roof or a crown`, () => {
    for (const { id, s, kind } of halts(open.villages)) {
      const { inn, ride, homes, emblem } = sites[id], bare = DECORS.some(({ halt, set }) => halt === id && set); // where a whole village was set down, neither its homes nor its emblem are drawn
      const floors = [[inn, INN], ...(bare ? [] : [...homes.map((home) => [home, HOME]), [emblem, EMBLEM]]), ...(ride ? [[{ at: ride.foot }, LANDING]] : [])].map(([{ at: [right, up, ahead] }, [west, east, back, front]]) => ({ up, ahead, west: right + west, east: right + east, back: ahead + back, front: ahead + front }));
      floors.forEach((a, i) => floors.slice(i + 1).forEach((b) => assert.ok(a.east <= b.west || b.east <= a.west || a.front <= b.back || b.front <= a.back, `${id}: floor ${i}`)));
      for (const [i, { up, ahead, west, east, back, front }] of floors.entries()) for (let r = west; r <= east; r += 0.25) for (let a = back; a <= front; a += 0.25) {
        const { ground, top } = open.terrain.under(s, r, a), clear = open.terrain.map(s, 0, ahead).z + up - (['clearing', 'mast', 'ledge'].includes(kind) ? ground : top);
        assert.ok(clear > 0, `${id}, floor ${i}: ${clear.toFixed(2)} m`);
        const { x, y } = open.terrain.map(s, r, a), over = open.terrain.map(s, 0, ahead).z + up - open.roofAt(x, y);
        assert.ok(kind !== 'roofs' || over > 0.1, `${id}, floor ${i}: its planks are ${over.toFixed(2)} m over the slope of a roof`);
      }
    }
  });
}

/* ---------- the view at rest, as the scene places it ---------- */
test('wherever the player turns the view of her on her chair, as far as the site lets it go, it is over all that stands there', () => {
  const camera = new PerspectiveCamera();
  for (const open of opened) for (const [id, site] of Object.entries(sitesOf(open))) if (!DECORS.some(({ halt, set }) => halt === id && set)) { // there she lands on a tower, and never sits
    const { s } = open.villages.find((one) => one.id === id), chair = placeAt(open.line, s, innOf(site)), [left, right] = site.turn ?? [-180, 180];
    for (let turn = left; turn <= right; turn += 2) for (const above of [site.ride ? 0 : RESTING_LOW, ALONG.tilt]) for (const back of [4.4, 5.2, 6]) {
      follow(camera, chair, 0, ALONG, undefined, { turn: turn * Math.PI / 180, tilt: above - ALONG.tilt }, back);
      const { x, y, z } = camera.position, { top } = open.terrain.at(x + origin.x, origin.y - z);
      assert.ok(y > top, `${id}, turned by ${turn}°, from ${back} m: ${(y - top).toFixed(2)} m`);
      const way = ALONG.side + turn * Math.PI / 180, { inn: { at: inn }, ride } = site; // and it stays out of what the carrier comes down along
      if (ride) assert.ok(Math.max(Math.abs(inn[0] + back * Math.sin(way) - ride.foot[0]), Math.abs(inn[2] - back * Math.cos(way) - ride.foot[2])) > 1.6, `${id}, turned by ${turn}°, from ${back} m: at the carrier`);
    }
  }
});

test('on her chair, without a touch, a village of ours is before her, on a phone and on a desktop, and nothing tall stands between; every other halt keeps the usual view', () => {
  const LIFT = 0.2, camera = new PerspectiveCamera(); // of scene/scene.ts: the picture goes up by it on a phone held upright
  for (const open of opened) for (const [id, site] of Object.entries(sitesOf(open))) {
    const decor = DECORS.find(({ halt }) => halt === id);
    assert.equal(!!site.faces, !!decor && !decor.set, id);
    if (!site.faces) continue;
    const { s } = open.villages.find((one) => one.id === id), chair = placeAt(open.line, s, innOf(site)), [turn, tilt] = site.faces, [left, right] = site.turn ?? [-180, 180];
    assert.ok(turn >= left && turn <= right && tilt * Math.PI / 180 >= -ALONG.tilt, `${id}: ${site.faces}`);
    for (const [width, height] of [[390, 844], [1280, 800]]) {
      frame(camera, width, height);
      if (width < height) camera.setViewOffset(width, height, 0, LIFT * height, width, height); else camera.clearViewOffset();
      follow(camera, chair, 0, ALONG, undefined, { turn: turn * Math.PI / 180, tilt: tilt * Math.PI / 180 });
      camera.updateMatrixWorld();
      const seen = decor.pieces.filter(({ at, up = 0 }) => { const [x, y] = spotAt(decor, at), p = new Vector3(x - origin.x, decor.land.z + up + 3, origin.y - y).project(camera); return p.z < 1 && Math.abs(p.x) < 1 && Math.abs(p.y) < 1; });
      const towers = decor.pieces.filter(({ name }) => name === 'tour');
      assert.ok(seen.length >= decor.pieces.length / 4 && towers.some((tower) => seen.includes(tower)), `${id}, ${width} × ${height}: ${seen.length} of ${decor.pieces.length} buildings`);
    }
    const eye = camera.position, { x, y } = decor, far = Math.hypot(x - eye.x - origin.x, y - origin.y + eye.z), way = [(x - eye.x - origin.x) / far, (y - origin.y + eye.z) / far];
    for (let away = 6; away <= 25; away++) { const { top } = open.terrain.at(eye.x + origin.x + way[0] * away, origin.y - eye.z + way[1] * away), high = Math.atan2(top - eye.y, away) * 180 / Math.PI; assert.ok(high < 8, `${id}: something stands ${high.toFixed(0)}° high, ${away} m from the view`); }
  }
});

test('the network balances', () => { assert.deepEqual(balanceOfNetwork(opened.map(kindsOf)).wrong, []); });

/* ---------- the checks, on the real line spoiled on purpose ---------- */
const without = (key) => ({ ...lyon, villages: lyon.villages.map((one) => { const { [key]: _, ...rest } = one; return rest; }) });
const spoiled = (changes, more = {}) => ({ ...lyon, ...more, villages: lyon.villages.map((one) => ({ ...one, ...changes[one.id] })) });
const refused = (open, ...patterns) => { const { faults } = faultsOf(open); for (const pattern of patterns) assert.ok(faults.some((fault) => pattern.test(fault)), `${pattern} in:\n${faults.join('\n')}`); };

test('every line that has villages passes every check, whatever is noted at its first station; and so does Lyon to Valensole once another line has some', () => {
  for (const open of [...opened, chartres, { ...lyon, others: [...lyon.others.filter(({ id }) => id !== 'chartres-paris'), { id: 'chartres-paris', first: chartres.line.points[0], last: chartres.line.points.at(-1), villages: chartres.villages }] }]) assert.deepEqual(faultsOf(open).faults, [], open.id);
  assert.match(faultsOf(chartres).notes.join(), /^chartres: the line turns by 6.1°/);
});
test('--controle: one sentence for each fault', () => {
  refused(spoiled({ roussillon: { s: 51_000 } }), /^vienne: 26.0 km to roussillon/, /^sites.json is not up to date|^roussillon: .* does not allow/, /^roussillon: 51000 m: |^roussillon: Roussillon is not a commune/);
  refused(spoiled({ lyon: { s: 100 } }), /^lyon: the first station is at 100 m/); refused(spoiled({ valensole: { s: 317_000 } }), /^valensole: the end is at 317000 m/);
  refused(spoiled({ vienne: { place: 'Valence' } }), /^vienne: Valence is not a commune less than 3 km away/);
  refused(spoiled({ montelimar: { kind: 'canopy' } }), /^canopy: twice in a row, at trois-chateaux: move the station, or take another kind that holds there$/, /^montelimar: .* the ground does not allow canopy/);
  refused(spoiled({ lyon: { kind: 'canopy' } }), /^lyon: 0 m: the ground does not allow canopy, but clearing, stilts, barge, ledge/); refused(spoiled({ lyon: { kind: 'cave' } }), /^lyon: 0 m: the ground does not allow « cave », which is no kind/); refused(without('kind'), /^lyon: no kind/);
  refused(spoiled({ vienne: { name: 'Mont-Nectar' }, tain: { emblem: 'pots' } }), /^manosque: the name « Mont-Nectar » is already taken/, /^manosque: the emblem « pots » is already taken/);
  refused(spoiled({ vienne: { name: 'La Ruche', emblem: 'dragon', id: 'Vienne 2' } }), /begins with an article/, /no emblem is called « dragon »/, /an id is made of/);
  refused({ ...lyon, written: '{}\n' }, /^sites.json is not up to date: node outils\/villages.mjs lyon-valensole$/); refused(spoiled({ valensole: { end: undefined } }), /the last entry is the end/);
  for (const name of [undefined, '', ' ']) refused(spoiled({ tain: { name } }), /^tain: no name$/);
  refused(spoiled({ tain: { end: true } }), /^tain: "end": true, but it is not the last entry/); refused(spoiled({ tain: { s: undefined } }), /has no « s »/); refused(spoiled({ tain: { id: undefined } }), /an id is made of/);
});
test('--controle: void, turn and edge; the last two are only noted at the first station', () => {
  const { clear } = checksAt(lyon, lyon.villages.find(({ id }) => id === 'orange').s), low = { ...lyon.terrain, under: (...at) => { const u = lyon.terrain.under(...at); return u && { ...u, top: u.top + clear - 4.5 }; } };
  refused({ ...lyon, terrain: low }, /^orange: 4.5 m of void/);
  refused({ ...lyon, tiles: new Set() }, /^vienne: 0 m to the edge/); assert.deepEqual(faultsOf({ ...lyon, tiles: new Set() }).notes, ['lyon: 0 m to the edge of the tiles, 900 at least']);
  const bent = { ...lyon.line, points: lyon.line.points.map((p) => (p.s <= 25_000 && p.s > 24_900 ? { ...p, heading: p.heading + 60 } : p)) };
  refused({ ...lyon, line: bent }, /^vienne: the line turns by/);
});
test('--controle: out of range, a sentence of the road book is enough; over the limit, none is', () => {
  const wet = { ...lyon, roadBook: '' }, five = spoiled({ roussillon: { kind: 'clearing' }, valence: { kind: 'clearing' }, montelimar: { kind: 'clearing' }, 'trois-chateaux': { kind: 'clearing' } }, wet);
  refused(five, /^low: 63 %, over 60/, /^clearing: 7 of 16, 4 at most. Allowed if feuille-de-route.md says why, in a line that begins with « Écart clearing : »/);
  const told = (roadBook) => faultsOf({ ...five, roadBook }).faults.filter((fault) => /^clearing: 7 of|^low/.test(fault)).length;
  assert.equal(told('**Écart clearing :** la vallée est nue.'), 1); assert.equal(told('**écart clearing** : la vallée est nue.'), 1);
  assert.deepEqual([told('Écart clearing :\n'), told('- Écart `clearing` : la vallée est nue, on y campe.\n'), told('Écart low : la vallée est nue.\nÉcart clearing : la vallée est nue.')], [2, 1, 1]);
});
test('the line before and the line after count: the kinds on both sides of a node, the villages of the network, the end that is the first village of the next one', () => {
  const [first, last] = [lyon.line.points[0], lyon.line.points.at(-1)], far = { x: 0, y: 0 };
  const others = [{ id: 'a', first: far, last: first, villages: [{ id: 'one', kind: 'roofs' }, { id: 'two', kind: 'clearing' }, { id: 'lyon', end: true }] }, { id: 'b', first: last, last: far, villages: [{ id: 'valensole', name: 'Lavande', place: 'Valensole', kind: 'roofs' }] }, { id: 'c', first: far, last: far, villages: null }];
  const { network, before, after } = around({ ...lyon, others }); assert.deepEqual([network, before, after], [{ roofs: 2, clearing: 1 }, ['clearing'], ['roofs']]);
  refused({ ...lyon, others }, /^clearing: twice in a row, at lyon, after the last village of the line before: move/, /^roofs: twice in a row, at manosque, before the first village of the next line: move/, /^valensole: its name is « Valensole », the first village of the next line says « Lavande »/);
});

test('--options: a row for each station, and the balance; without kinds, it proposes them all the same', () => {
  const rows = optionsSaid({ ...without('kind'), others: [] }); assert.equal(rows.length, 19); assert.match(rows[0], /^lyon +ledge +drop +7 m +clearing \(gangway 0, ride 7.4, 15 homes\)/); assert.match(rows[16], /^The rule: 16 villages, low 38 %, between 50 %, in the air 13 %. In range.$/);
  assert.match(optionsSaid(spoiled({ valence: { kind: 'canopy' } }))[5], /villages.json says canopy/);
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

/* ---------- each threshold, just within and just over ---------- */
const says = (open, pattern) => faultsOf(open).faults.some((fault) => pattern.test(fault));
test('the gap: 15 km and 25 are held, 14.999 and 25.001 are not; 30 when it is the only one', () => {
  const two = (s, gap) => says(spoiled({ vienne: { s }, roussillon: { s: s + gap } }), /^vienne: [\d.]+ km to roussillon/);
  assert.deepEqual([15_000, 25_000, 14_999, 25_001].map((gap) => two(25_000, gap)), [false, false, true, true]);
  const alone = (s) => says({ ...lyon, villages: [lyon.villages[0], { ...lyon.villages.at(-1), s }] }, /^lyon: [\d.]+ km to valensole/);
  assert.deepEqual([30_000, 30_001].map(alone), [false, true]);
});
test('the void: 5.5 m; the turn: 5 degrees; the edge: 900 m; the commune: 3 km', () => {
  const { clear } = checksAt(lyon, 186_400), raised = (left) => says({ ...lyon, terrain: { ...lyon.terrain, under: (...at) => { const u = lyon.terrain.under(...at); return u && { ...u, top: u.top + clear - left }; } } }, /^orange: .* of void/);
  assert.deepEqual([5.51, 5.49].map(raised), [false, true]);
  const bent = (degrees) => says({ ...lyon, line: { ...lyon.line, points: lyon.line.points.map((p) => (p.s >= 24_900 && p.s <= 25_100 ? { ...p, heading: 90 + (p.s === 25_100 ? degrees / 0.29 : 0) } : p)) } }, /^vienne: the line turns/);
  assert.deepEqual([4.9, 5.1].map(bent), [false, true]);
  const { x, y } = lyon.terrain.map(25_000, 0, 0), square = (edge) => { const shift = Math.floor(x / 1000) * 1000 + edge - x; return says({ ...lyon, terrain: { ...lyon.terrain, map: (s, right, ahead) => { const p = lyon.terrain.map(s, right, ahead); return s === 25_000 && !right && !ahead ? { ...p, x: x + shift } : p; } }, tiles: new Set([-1, 0, 1].flatMap((j) => [0, 1].map((i) => `${Math.floor(x / 1000) + i}_${Math.floor(y / 1000) + j}`))) }, /^vienne: \d+ m to the edge/); };
  assert.deepEqual([901, 899].map(square), [false, true]);
  const commune = (away) => says({ ...lyon, places: [{ kind: 'commune', name: 'Vienne', at: 25_000 + away }] }, /^vienne: Vienne is not/);
  assert.deepEqual([2999, 3001].map(commune), [false, true]);
  assert.equal(commune(-4500), false); // the last one passed: her town hall may be further
});
test('a village in the air is proposed only where it has room; --autour says where it has', () => {
  const open = openLine('chartres-paris'); assert.equal(open.airAt(66_040), null); assert.throws(() => siteAt(open, 66_040, 'air'), /does not allow air/);
  const villages = [0, 22_000, 45_000, 66_040, 92_000].map((s) => ({ id: `v${s}`, s })), rows = optionsSaid({ ...open, villages, others: [] });
  assert.match(rows[3], /no room in the air/); assert.doesNotMatch(rows[3], /^v66040 +air/);
  const said = (s) => { const rows = aroundSaid(open, s + 1000); rows.next(); rows.next(); return rows.next().value; };
  assert.doesNotMatch(said(66_040), /air$/); assert.match(said(68_000), /, air$/);
});
