// Her real hands against the real door, picture after picture with their crossfades: on a flat and straight line.
import assert from 'node:assert/strict';
import test from 'node:test';
import { Vector3 } from 'three';
import { openBee, triangles } from '../bee/bee.fake.ts';
import { BAR, DOOR, HINGE, wallAt } from '../scene/station.ts';
import { stagedAt, type Cue } from './act.ts';
import { EXIT } from './exit.ts';
import { JOIN } from './join.ts';

const PLAYED = ['long', 'wink', 'short', 'quick'] as const, UP = new Vector3(0, 1, 0);
const { bee, body, hands } = await openBee();
type Touch = { at: number; door: number; name: string; bar: number; glass: number[]; body: [least: number, most: number] };
/** At each picture, metres from the middle of her nearest hand to the bar of the handle, and from each hand to the glass, positive inside the tube. `body`: the same of what is the furthest out and in of her body, while the door leaves. */
function touches(cues: Cue[]): Touch[] {
  return Array.from({ length: Math.ceil(cues.at(-1)!.at * 60) }, (_, i) => {
    const at = i / 60, { place: [right, up, ahead], yaw, posture: { name, at: since }, door } = stagedAt(cues, at);
    bee.group.position.set(right, up, -ahead); bee.group.rotation.set(0, Math.PI + yaw, 0);
    bee.update(at, i ? 1 / 60 : 0, 0, 0.3, 'coffee', name === 'rest' ? undefined : { name, at: since, long: 1 }); bee.group.updateMatrixWorld(true);
    const onPanel = (point: Vector3) => point.sub(new Vector3(HINGE.x, 0, HINGE.z)).applyAxisAngle(UP, -door * DOOR.swing), beyond = ({ x, y }: Vector3) => x - (wallAt(y) - HINGE.x), local = hands().map(onPanel);
    const skin = door > 0 && door < 0.12 ? triangles(body) : [], gaps = Array.from({ length: skin.length / 9 }, (_, k) => beyond(onPanel(new Vector3().fromArray(skin, k * 9))));
    return {
      at, door, name, glass: local.map(beyond), body: [gaps.reduce((a, b) => Math.min(a, b), Infinity), gaps.reduce((a, b) => Math.max(a, b), -Infinity)],
      bar: Math.min(...local.map(({ x, y, z }) => Math.hypot(x - BAR.x, Math.max(0, Math.abs(y - BAR.y) - BAR.height / 2), z - BAR.along))),
    };
  });
}
/** While the door leaves its frame, up to `until`: a knock only rattles it, by 0.005 at most. */
const leaving = (all: Touch[], until: number) => { const first = all.findIndex(({ door }) => door > 0.006); return all.slice(first - 1, all.findIndex(({ door }) => door > until)); };
const touchBody = (body: number[]) => body.map(v => v.toFixed(2)).join(' to ');
const tell = ({ at, door, name, bar, glass, body }: Touch) => `${at.toFixed(2)} s, door ${door.toFixed(3)}, ${name}: ${bar.toFixed(2)} m from the handle, ${glass.map(v => v.toFixed(2))} from the glass, her body from ${touchBody(body)}`;

test('the door opens because she pulls it: a hand is on the handle, and stays there until it gives', () => {
  for (const version of PLAYED) for (const touch of leaving(touches(EXIT[version]), 0.08)) assert.ok(touch.name === 'pull' && touch.bar <= 0.15 && touch.body[0] > -0.02, `${version}, ${tell(touch)}`);
});
test('and on the way back because she pushes it: both hands are on the glass, and not through it', () => {
  for (const version of PLAYED) for (const touch of leaving(touches(JOIN[version]), 0.1)) assert.ok(touch.name === 'push' && touch.glass.every(gap => gap <= 0.03 && gap >= -0.15) && touch.body[1] < 0.1, `${version}, ${tell(touch)}`);
});
