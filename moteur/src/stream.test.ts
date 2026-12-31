import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { pointAt, type Line } from '../../commun/line.ts';
import { tileKey, type TileIndex } from '../../commun/tile.ts';
import { LongFrames } from './bench.ts';
import { BUDGET, LEAN } from './budget.ts';
import { TileStream, castersAt, wantedTiles, type Wanted, leanLimits, lighten } from './stream.ts';

const read = (name: string) => JSON.parse(readFileSync(new URL(`../../referentiel/lignes/lyon-valensole/${name}.json`, import.meta.url), 'utf8'));
const line: Line = read('ligne'), index: TileIndex = read('carreaux');
// every tile the line could ask for, published or not yet
const all = new Set<string>();
for (const { x, y } of line.points) for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) all.add(tileKey(Math.floor(x / 1000) + i, Math.floor(y / 1000) + j));

test('never more than three full tiles, the nearest ones first', () => {
  for (let s = 0; s < line.length; s += 250) {
    const { x, y } = pointAt(line, s), wanted = wantedTiles(x, y, all);
    assert.ok(wanted.filter(w => w.level === 0).length <= BUDGET.fullTiles);
    assert.equal(wanted.find(w => w.key === tileKey(Math.floor(x / 1000), Math.floor(y / 1000)))?.level, 0);
  }
});

test('nearest first, and nothing beyond 2.5 km', () => {
  const wanted = wantedTiles(936_900, 6_309_150, all);
  assert.deepEqual(wanted.slice(0, 4), [
    { key: '936_6309', level: 0 }, { key: '937_6309', level: 0 }, { key: '936_6308', level: 0 }, { key: '937_6308', level: 1 },
  ]);
  assert.equal(new Set(wanted.map(w => w.key)).size, wanted.length);
  assert.ok(!wanted.some(w => w.key === '939_6309') && wanted.some(w => w.key === '938_6309'));
});

test('lean, one full tile under the place, and none whose centre is out of its reach', () => {
  for (let s = 0; s < line.length; s += 250) {
    const { x, y } = pointAt(line, s), [first, ...others] = wantedTiles(x, y, all, leanLimits(true, false));
    assert.deepEqual(first, { key: tileKey(Math.floor(x / 1000), Math.floor(y / 1000)), level: 0 });
    assert.ok(others.every(({ key, level }) => { const [i, j] = key.split('_').map(Number); return level === 1 && Math.hypot(i * 1000 + 500 - x, j * 1000 + 500 - y) <= LEAN.reach; }));
  }
});

test('lean on an upright screen, the tiles that begin under 60 m from the place are whole too', () => {
  const level = (x: number, upright: boolean) => wantedTiles(x, 6_309_500, all, leanLimits(true, upright)).find(({ key }) => key === '936_6309')!.level;
  assert.deepEqual([level(937_050, true), level(937_070, true), level(937_050, false)], [0, 1, 1]);
});

test('free around a town, the farthest tiles go once the ground of the others weighs too much, and the whole one and the nearest stay', () => {
  const wanted = wantedTiles(936_500, 6_309_500, all, leanLimits(false, false)), weight = LEAN.most / 5;
  assert.deepEqual(lighten(wanted, (_, level) => level && weight), wanted.slice(0, 6)); // the whole one and five
  assert.deepEqual(lighten(wanted, (_, level) => (level ? weight : LEAN.all - 2 * weight)), wanted.slice(0, 3)); // a whole one that weighs much leaves less to the others
  assert.deepEqual(lighten(wanted, () => 0), wanted); // not known yet: they are asked for
  assert.deepEqual(lighten(wanted, key => (key === wanted[3].key ? LEAN.most + 1 : 0)), wanted.slice(0, 3)); // nothing farther stands beyond the hole
});

test('a missing tile is skipped, not requested', () => {
  assert.deepEqual(wantedTiles(939_500, 6_309_500, new Set()), []);
  assert.ok(wantedTiles(940_900, 6_309_500, new Set(Object.keys(index.tiles))).every(w => w.key in index.tiles));
});

test('a picture after a stop or a sleep prepares few shadows', () => {
  assert.equal(castersAt(16.7, 16.7), 9);
  assert.deepEqual([castersAt(187, 17), castersAt(20_000, 17)], [64, 64]); // a turn of the phone, a sleep
  assert.deepEqual([castersAt(187, 20_000), castersAt(500, 20_000)], [64, 64]); // the second picture after a sleep
  assert.equal(castersAt(180, 187), 90); // two stops in a row look like a slow machine
});
/** Pictures that the heaviest tile of the line, 80 casters, waits for. The intervals come round again and again. */
const pictures = (...intervals: number[]) => { let left = 80, n = 0; while (left > 0) { left -= castersAt(intervals[(n + 1) % intervals.length], intervals[n % intervals.length]); n++; } return n; };
test('a machine slow at every picture gets its tiles in one', () => {
  assert.deepEqual([250, 330, 500, 1500].map(interval => pictures(interval)), [1, 1, 1, 1]);
});
test('long and short intervals in turn wait for three pictures when the long one reaches the cap, one more when it does not', () => {
  for (const long of [130, 500, 2000]) assert.ok(Math.max(pictures(long, 17), pictures(17, long)) <= 3, String(long)); // there the cap holds, as if it never rose
  assert.deepEqual([pictures(100, 17), pictures(130, 8)], [4, 4]); // nothing is capped below 128 ms, and a shorter picture prepares less
});
test('two seconds are still a slow machine, or already a sleep', () => {
  assert.deepEqual([castersAt(1999, 1999), castersAt(2000, 2000)], [1000, 64]);
  assert.deepEqual([pictures(1999), pictures(2000)], [1, 2]);
});

/** A stream whose worker and compiler answer when the test says so. */
function fakeStream() {
  const ordered: Wanted[] = [], compiling: { name: string; done: () => void; fail: () => void }[] = [], log: string[] = [], name = ({ key, level }: Wanted) => `${key}/${level}`;
  const stream = new TileStream<Wanted, { wanted: Wanted }>({
    order: wanted => ordered.push(wanted),
    raise: ({ key, level }) => ({ wanted: { key, level } }),
    compile: tile => new Promise((done, fail) => compiling.push({ name: name(tile.wanted), done: () => done(undefined), fail: () => fail(new Error('no shader')) })),
    show: (tile, old) => log.push(`show ${name(tile.wanted)}${old ? ` instead of ${name(old.wanted)}` : ''}`),
    free: tile => log.push(`free ${name(tile.wanted)}`),
  });
  const shown = () => [...stream.held.values()].map(tile => name(tile.wanted));
  return { stream, ordered, compiling, log, shown };
}
const settled = () => new Promise(done => setImmediate(done));
const NEAR: Wanted = { key: 'a', level: 0 }, FAR: Wanted = { key: 'a', level: 1 };

test('a tile is not shown before it is compiled', async () => {
  const { stream, ordered, compiling, log, shown } = fakeStream();
  stream.update([NEAR], 0);
  assert.deepEqual(ordered, [NEAR]);
  stream.answer(NEAR);
  for (let i = 0; i < 3; i++) { assert.equal(stream.update([NEAR], i), false); await settled(); }
  assert.deepEqual([compiling.length, shown(), stream.pending], [1, [], 1]);
  compiling[0].done(); await settled();
  assert.deepEqual(shown(), []); // between two pictures nothing moves
  assert.equal(stream.update([NEAR], 3), true);
  assert.deepEqual([shown(), stream.pending, log, ordered.length], [['a/0'], 0, ['show a/0'], 1]);
});
test('the old level stays until the new one is compiled', async () => {
  const { stream, compiling, log, shown } = fakeStream();
  stream.update([FAR], 0); stream.answer(FAR); stream.update([FAR], 0);
  compiling[0].done(); await settled(); stream.update([FAR], 0);
  stream.update([NEAR], 0); stream.answer(NEAR); stream.update([NEAR], 0); await settled(); stream.update([NEAR], 0);
  assert.deepEqual(shown(), ['a/1']);
  compiling[1].done(); await settled(); stream.update([NEAR], 0);
  assert.deepEqual([shown(), log], [['a/0'], ['show a/1', 'free a/1', 'show a/0 instead of a/1']]);
});
test('a tile that leaves the picture is gone for one update, and one that changes level is not', async () => {
  const { stream, compiling } = fakeStream();
  stream.update([FAR], 0); stream.answer(FAR); stream.update([FAR], 0); compiling[0].done(); await settled(); stream.update([FAR], 0);
  stream.update([NEAR], 0); stream.answer(NEAR); stream.update([NEAR], 0); compiling[1].done(); await settled(); stream.update([NEAR], 0);
  assert.deepEqual(stream.gone, []);
  stream.update([], 0);
  assert.deepEqual(stream.gone, [NEAR]);
  stream.update([], 0);
  assert.deepEqual(stream.gone, []);
});
test('a tile that nobody wants any more when its compilation ends is disposed, never shown', async () => {
  const { stream, compiling, log, shown } = fakeStream();
  stream.update([NEAR], 0); stream.answer(NEAR); stream.update([NEAR], 0);
  stream.update([], 0); compiling[0].done(); await settled();
  assert.equal(stream.update([], 0), false);
  assert.deepEqual([shown(), log], [[], ['free a/0']]);
});
test('one tile is compiled at a time, and three at most are on their way', async () => {
  const { stream, ordered, compiling } = fakeStream(), wanted: Wanted[] = ['a', 'b', 'c', 'd'].map(key => ({ key, level: 1 }));
  stream.update(wanted, 0);
  assert.deepEqual(ordered.map(w => w.key), ['a', 'b', 'c']);
  for (const w of ordered.slice()) stream.answer(w);
  stream.update(wanted, 0);
  assert.deepEqual([compiling.map(c => c.name), ordered.length], [['a/1'], 3]);
  compiling[0].done(); await settled(); stream.update(wanted, 0);
  assert.deepEqual([compiling.map(c => c.name), ordered.length], [['a/1', 'b/1'], 4]);
});
test('a tile that fails is asked for again five seconds later, and one that does not compile is disposed', async () => {
  const { stream, ordered, compiling, log } = fakeStream();
  stream.update([NEAR], 0); stream.answer({ ...NEAR, error: '404' });
  stream.update([NEAR], 1000); stream.update([NEAR], 5999);
  assert.equal(ordered.length, 1);
  stream.update([NEAR], 6000);
  assert.equal(ordered.length, 2);
  stream.answer(NEAR); stream.update([NEAR], 6000); compiling[0].fail(); await settled(); stream.update([NEAR], 7000);
  assert.deepEqual([log, ordered.length], [['free a/0'], 2]);
});
test('a stream that closes while a tile is compiling frees it once', async () => {
  const { stream, compiling, log } = fakeStream();
  stream.update([NEAR], 0); stream.answer(NEAR); stream.update([NEAR], 0);
  stream.dispose(); compiling[0].fail(); await settled();
  assert.deepEqual(log, ['free a/0']);
});

test('after three failures a tile is given up, said once, and nothing waits for it any more', () => {
  const { stream, ordered } = fakeStream(), said: unknown[] = [], { warn } = console;
  console.warn = message => said.push(message);
  try {
    for (let i = 0; i < 6; i++) {
      stream.update([NEAR], i * 6000);
      if (ordered.length > i) stream.answer({ ...NEAR, error: 'tile a: 404' });
      stream.update([NEAR], i * 6000);
    }
    stream.update([FAR], 60_000); // another level of the same tile is not worth another try
  } finally { console.warn = warn; }
  assert.deepEqual([ordered.length, stream.pending, said.length], [3, 0, 1]);
  assert.match(String(said[0]), /tile a: 404/);
});
test('a tile given up is asked for again when the journey changes or the network is back', () => {
  const { stream, ordered } = fakeStream(), { warn } = console;
  console.warn = () => {};
  try { for (let i = 0; i < 3; i++) { stream.update([NEAR], i * 6000); stream.answer({ ...NEAR, error: 'offline' }); stream.update([NEAR], i * 6000); } } finally { console.warn = warn; }
  stream.update([NEAR], 60_000); assert.deepEqual([ordered.length, stream.pending], [3, 0]);
  stream.retry(); assert.equal(stream.pending, 1);
  stream.update([NEAR], 60_001); assert.equal(ordered.length, 4);
});
test('a tile that waits for its other level is not absent, and one given up stays so', async () => {
  const { stream, ordered, compiling } = fakeStream(), { warn } = console, says = () => [stream.pending, stream.absent, stream.complete];
  const fail = (wanted: Wanted, from: number) => { for (let i = 0; i < 3; i++) { stream.update([wanted], from + i * 6000); stream.answer({ ...wanted, error: '404' }); stream.update([wanted], from + i * 6000); } };
  stream.update([FAR], 0);
  assert.deepEqual(says(), [1, 1, false]); // nothing on show yet
  stream.answer(FAR); stream.update([FAR], 0); compiling[0].done(); await settled(); stream.update([FAR], 0);
  assert.deepEqual(says(), [0, 0, true]);
  stream.update([NEAR], 0);
  assert.deepEqual(says(), [1, 0, false]); // on show at level 1, wanted at level 0
  console.warn = () => {};
  try {
    fail(NEAR, 0);
    assert.deepEqual([ordered.length, ...says()], [4, 0, 0, false]); // given up, but its level 1 stays there
    fail({ key: 'b', level: 1 }, 30_000);
    assert.deepEqual(says(), [0, 1, false]); // given up: the bare relief stays there
  } finally { console.warn = warn; }
});
test('failures in a row count, not those before a success', async () => {
  const { stream, ordered, compiling, shown } = fakeStream();
  for (const at of [0, 6000]) { stream.update([FAR], at); stream.answer({ ...FAR, error: 'offline' }); stream.update([FAR], at); }
  stream.update([FAR], 12_000); stream.answer(FAR); stream.update([FAR], 12_000); compiling[0].done(); await settled(); stream.update([FAR], 12_000);
  assert.deepEqual(shown(), ['a/1']);
  stream.update([NEAR], 13_000); stream.answer({ ...NEAR, error: 'offline' }); stream.update([NEAR], 13_000); stream.update([NEAR], 19_000);
  assert.deepEqual([ordered.length, stream.pending], [5, 1]);
});

test('a long frame while a tile compiles over several pictures names that tile, in preparation and not shown', async () => {
  const { stream, compiling, log: steps } = fakeStream(), frames = new LongFrames(), shown: Wanted[] = [];
  let done = 0;
  const picture = async (ms: number) => {
    stream.update([NEAR], 0);
    if (steps.length > done) { done = steps.length; shown.push(NEAR); }
    frames.push({ tiles: shown.splice(0), gone: stream.gone, preparing: stream.preparing, kinds: [], update: 0, render: 0 }, { at: 0, speed: 1, km: 0, ms, back: false, pipelines: 0, bytes: 0 });
    await settled();
  };
  await picture(16); // ordered
  stream.answer(NEAR);
  await picture(60); // the worker was at it
  for (const ms of [16, 120, 16]) await picture(ms); // compiled slice by slice
  compiling[0].done(); await settled();
  await picture(90); // the last slice, and the picture that shows it
  await picture(80); // the work of that picture
  await picture(70); // nothing any more
  assert.deepEqual(frames.longest.map(({ ms, tiles, preparing }) => [ms, tiles, preparing]), [
    [120, [], [NEAR]], [90, [NEAR], []], [80, [NEAR], []], [70, [], []], [60, [], [NEAR]],
  ]);
});
test('every tile on its way is in preparation, from the order until it is shown or dropped', async () => {
  const { stream, ordered, compiling } = fakeStream(), wanted: Wanted[] = ['a', 'b', 'c', 'd'].map(key => ({ key, level: 1 }));
  stream.update(wanted, 0); stream.answer(ordered[0]); stream.update(wanted, 0);
  assert.deepEqual(stream.preparing, wanted.slice(0, 3));
  compiling[0].done(); await settled(); stream.update(wanted, 0);
  assert.deepEqual(stream.preparing, wanted.slice(1));
  stream.answer({ ...wanted[1], error: 'offline' }); stream.update(wanted, 0);
  assert.deepEqual(stream.preparing, wanted.slice(2));
});
test('a full tile is ordered once the one it takes the place of has left: the picture never holds four', async () => {
  const { stream, ordered, compiling } = fakeStream(), full = (...keys: string[]): Wanted[] => [...keys].map(key => ({ key, level: 0 })), asked: string[] = [];
  let most = 0, fails = 0;
  const settle = async (wanted: Wanted[]) => {
    for (let i = 0; i < 20; i++) {
      stream.update(wanted, clock += 1000);
      most = Math.max(most, [...stream.held.values()].filter(tile => tile.wanted.level === 0).length);
      for (const w of ordered.splice(0)) { asked.push(`${w.key}${w.level}`); stream.answer(fails-- > 0 ? { ...w, error: 'no network' } : w); }
      for (const { done } of compiling.splice(0)) done();
      await settled();
    }
  };
  let clock = 0;
  await settle([...full('a', 'b', 'c'), { key: 'd', level: 1 }]);
  asked.length = 0; fails = 1; // the level 1 that lets the old one leave comes at the second try only
  await settle([...full('b', 'c', 'd'), { key: 'a', level: 1 }]);
  assert.deepEqual([asked, most, stream.complete], [['a1', 'a1', 'd0'], 3, true]);
});
