import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import { haltOf, perchOn } from '../scene/station.ts';
import { HER, PLATFORM, SIXTEEN, between as within, modelledOf, spread } from '../scene/village.fake.ts';
import { piecesOf } from '../scene/village.ts';
import { STANDS, between, stagedAt, type ExitVersion, type Place, type Version } from './act.ts';
import { exitOf } from './exit.ts';
import { joinOf } from './join.ts';

const TOWERS = (villages as Village[]).map(village => haltOf(village, known as unknown as Sites)).filter(({ perch }) => perch).map(halt => ({ ...halt, ledge: perchOn(line as unknown as Line, halt.s, halt.perch!) }));
const OUT: ExitVersion[] = ['long', 'wink', 'short', 'quick', 'first'], BACK: Version[] = ['long', 'wink', 'short', 'quick'];

test('at a halt with a tower she ends on its ledge, her nose to the void, and leaves from there', () => {
  assert.ok(TOWERS.length > 1);
  for (const { name, site, kind, ledge } of TOWERS) {
    for (const version of [...OUT, 'calm'] as ExitVersion[]) {
      const { place, view, posture, yaw } = exitOf(version, site, kind, ledge).at(-1)!, rounds = (yaw - ledge.yaw) / (2 * Math.PI);
      assert.deepEqual([place, view, posture], [ledge.place, ledge.view, 'rest'], `${name}, ${version}`); assert.ok(Math.abs(rounds - Math.round(rounds)) < 1e-9);
    }
    for (const version of BACK) { const [first] = joinOf(version, site, kind, ledge); assert.deepEqual([first.place, first.view, first.at], [ledge.place, ledge.view, 0], `${name}, ${version}`); }
  }
});
test('on neither way does she jump: under 0.4 m and 0.2 rad between two pictures', () => {
  for (const { name, site, kind, ledge } of TOWERS) for (const [what, cues] of [...OUT.map(version => [`out, ${version}`, exitOf(version, site, kind, ledge)] as const), ...BACK.map(version => [`back, ${version}`, joinOf(version, site, kind, ledge)] as const)]) {
    for (let at = 1 / 60, was = stagedAt(cues, 0); at < cues.at(-1)!.at; at += 1 / 60) {
      const now = stagedAt(cues, at);
      assert.ok(between(now.place, was.place) < 0.4 && Math.abs(now.yaw - was.yaw) < 0.2, `${name}, ${what}, ${at.toFixed(2)} s: ${between(now.place, was.place).toFixed(2)} m, ${(now.yaw - was.yaw).toFixed(2)} rad`);
      was = now;
    }
    if (process.env.TELL) console.log(name, what, cues.at(-1)!.at.toFixed(1));
  }
});
test('to a tower on the right of the line and back she meets nothing of the station, whatever carries down to the village', () => {
  const ledge = { place: [40, -5, 60] as Place, yaw: 0, view: TOWERS[0].ledge.view }, wrong = new Set<string>();
  for (const { site, kind, ...village } of SIXTEEN) for (const [what, cues] of [['out', exitOf('quick', site, kind, ledge)], ['back', joinOf('quick', site, kind, ledge)]] as const) {
    const { still, loose } = piecesOf(modelledOf({ site, kind, ...village })), planks = [...PLATFORM, ...still, ...loose];
    for (let at = 0; at < cues.at(-1)!.at; at += 1 / 60) {
      const [right, up, ahead] = stagedAt(cues, at).place; if (right > -4.9 && up < 3) continue; // in the tube and at its door: the act of everywhere
      const met = planks.find(box => { const [low, high] = within(box, right - HER / 2, right + HER / 2); return Math.abs(box[0] - right) < spread(box)[0] + HER / 2 && Math.abs(box[2] + ahead) < (box[5] + HER) / 2 && high > up - STANDS + 0.02 && low < up + 0.7; });
      if (met) wrong.add(`${kind}, ${what}: ${met}`);
    }
  }
  assert.deepEqual([...wrong], []);
});
