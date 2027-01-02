import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Sample } from '../../../commun/flight.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Village } from '../../../commun/line.ts';
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { CALM } from '../../../commun/weather.ts';
import { liveS } from '../live.ts';
import { U, aloft, setAir } from '../scene/materials.ts';
import { piecesOf } from '../scene/village.ts';
import { createButtons } from './buttons.ts';
import { bare } from '../scene/village.fake.ts';
import { fakePage } from './dom.fake.ts';
import { createReplay, replayAt } from './replay.ts';

const sites = known as unknown as Sites, T = Date.parse('2026-06-21T12:05Z'), sample: Sample = { t: T, s: 120_000, speed: 36, weather: { ...CALM, code: 95 } }; // 36 km/h is 10 m/s

test('a replay starts on what she noted, and goes on for thirty seconds as she did then', () => {
  assert.deepEqual(replayAt(line, sample, false, 0), { s: 120_000, t: T, air: T, weather: sample.weather, speed: 36 });
  const { s, t, air } = replayAt(line, sample, false, 12);
  assert.deepEqual([s, t, air], [120_120, T + 12_000, T + 12_000]);
  const reading = { serverNow: T, receivedAt: 0, flight: { phase: 'flying', s: sample.s, t: T, stage: 1, wokenAt: T, destination: null, free: false, energy: 100 }, speed: 36, landsAt: T + 1e9 } as const;
  assert.equal(liveS(reading, 12_000, line), s); // the same place as live
});
test('landed in a village, she is at its station; elsewhere, at one without a name', () => {
  const village = { id: 'x', s: 120_000, name: 'Gradins-Dorés', place: 'Vienne' }, at = (landed: boolean, s = 120_000) => { fakePage(); const replay = createReplay(fr, { line, villages: [village] }, {}); replay.play({ ...sample, s }, landed, ''); return replay.next(0)!.station; };
  assert.deepEqual([at(true), at(true, 120_001), at(false)], [{ s: 120_000, name: 'Gradins-Dorés' }, undefined, undefined]);
});
test('landed at Orange, the village is under the station, with its homes', () => bare(() => {
  fakePage(); const replay = createReplay(fr, { line, villages: villages as Village[] }, sites), { s, name, kind } = villages.find(({ id }) => id === 'orange')!; replay.play({ ...sample, s }, true, '');
  const { station, rest } = replay.next(0)!; assert.deepEqual([rest, station], ['coffee', { s, name, kind, emblem: station!.emblem, site: sites.orange, region: 'comtat' }]); assert.ok(piecesOf(station!).site.homes.length > 2);
}));
test('after thirty seconds she hovers there, in air that still moves', () => {
  assert.deepEqual(replayAt(line, sample, false, 100), { s: 120_300, t: T + 30_000, air: T + 100_000, weather: sample.weather, speed: 0 });
});
test('the end of a flight is drawn again at rest: with a coffee by day, asleep by night, or arrived at the end of the line, which she never flies past', () => {
  assert.deepEqual(replayAt(line, sample, true, 5), { s: 120_000, t: T + 5_000, weather: sample.weather, rest: 'coffee' });
  const dusk = Date.parse('2026-06-21T19:30Z'), rest = (t: number, seconds = 5) => replayAt(line, { ...sample, t }, true, seconds).rest; // the sun sets there at 19:33
  assert.deepEqual([rest(dusk), rest(dusk + 10 * 60_000), rest(dusk, 3600)], ['coffee', 'sleep', 'coffee']); // as she landed, however long the player looks
  assert.equal(replayAt(line, { ...sample, s: line.length }, true, 5).rest, 'arrived');
  assert.equal(replayAt(line, { ...sample, s: line.length - 20 }, false, 5).s, line.length);
});

const open = () => {
  const { page } = fakePage(), replay = createReplay(fr, { line, villages: [] }, {});
  page.body.append(replay.bar as never);
  return { page, replay, bar: replay.bar, status: page.body.all('p').at(-1)!, back: page.body.all('button')[0] };
};
test('it waits for its landscape before it starts, and says so', () => {
  const { replay, status } = open();
  assert.equal(replay.next(1), null);
  replay.play(sample, false, 'Orage');
  assert.deepEqual([replay.on, replay.next(1)!.t, replay.next(1)!.t, status.textContent], [true, T, T, fr['scene.loading']]);
  replay.drawn(4); assert.equal(replay.next(1)!.t, T);
  replay.drawn(0); assert.equal(status.textContent, '');
  assert.equal(replay.next(1)!.t, T + 1000);
  replay.drawn(3); assert.equal(replay.next(1)!.t, T + 2000); // the next tiles, on her way, stop nothing
});
test('a landscape that never comes is not waited for longer than thirty seconds', () => {
  const { replay } = open();
  replay.play(sample, false, 'Orage');
  for (let i = 0; i < 30; i++) { assert.equal(replay.next(1)!.t, T); replay.drawn(2); }
  assert.equal(replay.next(1)!.t, T + 1000);
});
test('the view jumps to the instant, and back to the present, without gliding over the line', () => {
  const { replay, page, back } = open();
  replay.play(sample, false, 'Orage');
  assert.deepEqual([replay.next(0.1)!.cut, replay.next(0.1)!.cut, page.activeElement === back], [true, undefined, true]);
  assert.deepEqual([replay.back(), 'replay' in page.body.dataset], [false, true]);
  back.click();
  assert.equal('replay' in page.body.dataset, false); // or the page would stay hidden
  assert.deepEqual([replay.on, replay.next(0.1), replay.back(), replay.back()], [false, null, true, false]);
  replay.play(sample, false, 'Orage'); replay.next(1); replay.drawn(0); replay.next(1);
  replay.play({ ...sample, t: T + 9 }, false, 'Autre'); // another one starts from its own beginning
  assert.deepEqual([replay.next(1)!.t, replay.on], [T + 9, true]);
});
test('on the way out the focus goes to a button that can be seen, in both views', () => {
  const { replay, page, back } = open(), { toggle } = createButtons(fr, () => {}, () => {});
  const leave = () => { replay.play(sample, false, 'Orage'); back.click(); return page.activeElement!.id; };
  assert.equal(leave(), 'logbook');
  toggle(); assert.equal(leave(), 'vision'); // over the landscape the logbook has no button
});
test('a page that slept does not come back at the end of the replay', () => {
  const { replay } = open();
  replay.play(sample, false, 'Orage'); replay.next(0); replay.drawn(0);
  assert.equal(replay.next(3600)!.t, T + 1000);
});
test('a replayed instant has the weather it had, its snow on the ground too, from its first picture; so has the present after it', () => {
  const { replay, back } = open(), snowy: Sample = { ...sample, weather: { ...CALM, temperature: -2, precipitation: 1, snowfall: 0.7, snowDepth: 12, cloudCover: 100, windSpeed: 40, gusts: 70, code: 45 } };
  const draw = (moment: { t: number; air?: number; weather: Sample['weather']; cut?: boolean }) => { // as main.ts and scene.ts do
    setAir(moment.air ?? moment.t, moment.weather, 0, moment.cut ? 0 : 0.02);
    return [U.snow.value, U.fog.value, U.cover.value, U.gustForce.value, aloft.snow];
  };
  const alone = (moment: Parameters<typeof draw>[0]) => draw({ ...moment, cut: true }), today = { t: T + 1e9, weather: CALM };
  const live = alone(today), then = alone(snowy);
  assert.ok(then.every((value, i) => value > live[i]), `${then} / ${live}`);
  alone(today);
  replay.play(snowy, false, 'Neige');
  assert.deepEqual(draw(replay.next(0.02)!), then);
  replay.drawn(0);
  assert.deepEqual(draw(replay.next(0.02)!), then);
  back.click();
  assert.deepEqual(draw({ ...today, cut: replay.back() }), live);
});
