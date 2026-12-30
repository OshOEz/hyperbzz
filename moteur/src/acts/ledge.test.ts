import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import { haltOf, perchOn } from '../scene/station.ts';
import { between, stagedAt, type ExitVersion, type Version } from './act.ts';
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
