import assert from 'node:assert/strict';
import test from 'node:test';
import type { Line } from '../../commun/line.ts';
import fr from '../../traductions/fr.json' with { type: 'json' };
import { Arrivals, FrameTimes, LongFrames, createBench, stretchAt } from './bench.ts';
import type { GameScene, News } from './scene/scene.ts';
import { fakePage } from './ui/dom.fake.ts';

test('median, 95th percentile, longest and slow frames of a flight', () => {
  const times = new FrameTimes();
  assert.equal(times.quantile(0.5), 0);
  for (let i = 0; i < 94; i++) times.push(16.7);
  for (const ms of [33.3, 33.3, 33.3, 50, 50.1, 2400]) times.push(ms);
  assert.deepEqual([times.quantile(0.5), times.quantile(0.95), times.longest, times.slow, times.count], [16.7, 33.3, 2400, 2, 100]);
});
test('the share of a flight during which tiles were missing is a share of its time, not of its pictures', () => {
  const times = new FrameTimes();
  assert.equal(times.missing, 0);
  times.push(100, true); times.push(100); times.push(200);
  assert.equal(times.missing, 0.25);
});
test('each opening of the engine says how long the tiles took to be all there, without the time asleep', () => {
  const arrivals = new Arrivals();
  arrivals.drawn(500, true); // not opened: nothing to say
  arrivals.opened(1000);
  arrivals.drawn(2000, false); arrivals.slept(60_000); arrivals.drawn(81_000, true); arrivals.drawn(82_000, true);
  arrivals.slept(60_000); arrivals.drawn(200_000, false); arrivals.drawn(201_000, true); // a tile that comes in flight is not an opening
  arrivals.opened(300_000); arrivals.opened(400_000); arrivals.drawn(418_500, true); // lost again before they came
  assert.deepEqual(arrivals.seconds, [20, 18.5]);
});

const nothing: News = { tiles: [], gone: [], preparing: [], kinds: [], update: 1, render: 2 }, frame = (ms: number, back = false) => ({ at: 1, speed: 1, km: 312.4, ms, back, pipelines: 0, bytes: 0 });
test('a long frame names what came with it, or with the picture before', () => {
  const log = new LongFrames(), tile = { key: '939_6309', level: 0 as const };
  log.push(nothing, frame(16));
  log.push({ ...nothing, tiles: [tile], kinds: ['trees'] }, frame(120));
  log.push(nothing, frame(50));
  assert.deepEqual([log.longest, log.more], [[{ ...nothing, ...frame(120), size: undefined, tiles: [tile], kinds: ['trees'] }], 0]);
  log.push({ ...nothing, tiles: [tile] }, frame(16)); // the next interval holds the work of this picture
  log.push({ ...nothing, kinds: ['water'] }, frame(80));
  log.push(nothing, frame(70));
  log.push(nothing, frame(60, true));
  assert.deepEqual(log.longest.map(f => [f.ms, f.tiles.length, f.kinds, f.back]), [[120, 1, ['trees'], false], [80, 1, ['water'], false], [70, 0, ['water'], false], [60, 0, [], true]]);
});
test('a picture that is not measured gives no row, but its news count for the next one', () => {
  const log = new LongFrames();
  log.push({ ...nothing, kinds: ['bee'] });
  assert.equal(log.longest.length, 0);
  log.push(nothing, frame(90));
  assert.deepEqual(log.longest[0].kinds, ['bee']);
});
test('forty long frames give the thirty longest, and ten more', () => {
  const log = new LongFrames();
  for (let i = 0; i < 40; i++) log.push(nothing, frame(51 + (i * 7) % 40));
  assert.deepEqual([log.longest.map(f => f.ms), log.more], [Array.from({ length: 30 }, (_, i) => 90 - i), 10]);
});
test('a long frame gives the work of the picture it waited for, the tiles that left and the new size of the picture', () => {
  const log = new LongFrames(), gone = [{ key: '936_6309', level: 1 as const }];
  log.push({ ...nothing, gone, size: '844 × 340', update: 12, render: 30 }, frame(16));
  log.push({ ...nothing, update: 3, render: 4 }, { ...frame(90), pipelines: 2, bytes: 5e6 });
  log.push(nothing, frame(60));
  assert.deepEqual(log.longest.map(f => [f.ms, f.update, f.render, f.pipelines, f.bytes, f.gone, f.size]), [[90, 12, 30, 2, 5e6, gone, '844 × 340'], [60, 3, 4, 0, 0, [], undefined]]);
});

test('the measure flies the last six kilometres, or six from the kilometre asked, and never past the end', () => {
  const at = (km: string | null) => { const { start, length } = stretchAt({ length: 317_804.8 } as Line, km); return [start, Math.round(length)]; };
  assert.deepEqual(at(null), [311_804.8, 6000]);
  assert.deepEqual(at('0'), [0, 6000]);
  assert.deepEqual(at('120.5'), [120_500, 6000]);
  assert.deepEqual(at('315'), [315_000, 2805]);
  for (const beyond of ['400', 'Infinity']) assert.deepEqual(at(beyond), [316_804.8, 1000]);
  for (const wrong of ['-3', 'Lyon', '']) assert.deepEqual(at(wrong), [0, 6000]);
});

/** The measurement page without a browser, and a scene that says what is on show. A picture every two seconds: the table is written at each one. */
function fakeBench(t: test.TestContext) {
  const { page } = fakePage(), heard: (() => void)[] = [], scene = { onMainThread: false, news: nothing, pending: 0, absent: 0, complete: true };
  let clock = 1000;
  t.mock.method(performance, 'now', () => clock); t.mock.method(Date, 'now', () => clock);
  Object.assign(page, { documentElement: { lang: 'fr' }, addEventListener: (type: string, listener: () => void) => { if (type === 'visibilitychange') heard.push(listener); } });
  Object.assign(globalThis, { innerWidth: 390, innerHeight: 844 });
  const bench = createBench(fr, { length: 317_804.8 } as Line, 0, null);
  return {
    bench,
    picture(news: Partial<typeof scene> = {}) {
      Object.assign(scene, news); clock += 2000;
      bench.next(2); bench.drawn!(scene as unknown as GameScene, 2, { triangles: 1, drawCalls: 1 });
    },
    sleep(ms: number) { for (const hidden of [true, false]) { page.hidden = hidden; for (const listener of heard) listener(); clock += hidden ? ms : 0; } },
    says: () => page.body.textContent,
    share: () => page.body.all('tr').map(row => row.textContent).find(text => text.startsWith(fr['bench.missing']))!.slice(fr['bench.missing'].length),
  };
}
test('the page counts the time with tiles absent, not that with a tile about to change level', t => {
  const { bench, picture, share } = fakeBench(t);
  bench.engine!('webgl2');
  picture(); picture(); // the first one settles, and is not counted
  for (let i = 0; i < 3; i++) picture({ pending: 1, complete: false });
  assert.match(share(), /^0,0.%/);
  picture({ pending: 1, absent: 1 });
  assert.match(share(), /^20,0.%/);
});
test('the page says after how long everything was there, without the time asleep, and never for a scenery with a tile given up', t => {
  const { bench, picture, sleep, says } = fakeBench(t);
  bench.engine!('webgl2');
  picture({ pending: 1, absent: 1, complete: false });
  sleep(60_000);
  picture({ pending: 0 }); // given up
  assert.doesNotMatch(says(), /Décor complet/);
  picture({ absent: 0, complete: true });
  assert.match(says(), /Décor complet après\u00a0: 6,0 s/);
});
