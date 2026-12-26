// Poses and motions written by code. Each one is a function of time that returns a pose for Rig.apply().
// Axes: +x is the bee's own left, +y up, +z forward. Free roles take [x, y, z] angles in radians;
// limbs take one direction per segment, in the axes of the torso (arms) or of the pelvis (legs, tail).
// The abdomen takes either `abdomen` angles, from its rest position, or a `tail` direction.
import { Quaternion, Vector3 } from 'three';

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
const turn = (axis, angle) => new Quaternion().setFromAxisAngle(axis, angle);
const mirror = (limb) => limb.map(([x, y, z]) => [-x, y, z]);
const mix = (a, b, t) => a + (b - a) * t;

/** Uneven gusts from three sines whose periods never line up. Range about -1..1. */
const gust = (t, seed = 0) => (Math.sin(1.3 * t + seed) + Math.sin(2.9 * t + 2 * seed) * 0.6 + Math.sin(5.3 * t + 3 * seed) * 0.4) / 2;

function flight(t, { speed, wind }, roll = 0) {
  const pitch = mix(0.3, 1.15, speed) + 0.05 * Math.sin(1.7 * t);
  const shake = mix(0.05, 0.13, speed) + 0.08 * wind, rate = mix(4, 11, speed);
  // Drag pulls backwards, weight pulls down; both are brought into the leaning body's axes.
  const drag = mix(0.25, 1, speed), weight = mix(1, 0.35, speed);
  const down = -Math.cos(pitch) * weight - Math.sin(pitch) * drag, back = Math.sin(pitch) * weight - Math.cos(pitch) * drag;
  const wave = (phase) => shake * Math.sin(rate * t - phase) + 0.12 * wind * gust(t, phase);
  const arm = (side, phase) => [
    [side * (0.62 - 0.12 * speed) + 0.4 * wave(phase), down * 0.8 + wave(phase), back * 0.8 - 0.15],
    [side * (0.35 - 0.1 * speed) + 0.6 * wave(phase + 0.9), down + 1.3 * wave(phase + 0.9), back - 0.2],
  ];
  // The thighs stop before they reach the abdomen, the shins trail further.
  const leg = (side, phase) => [
    [side * 0.2, -1, Math.max(back * 0.5, -0.45) + wave(phase)],
    [side * 0.12, -1, Math.max(back, -0.6) - 0.35 + 1.4 * wave(phase + 0.9)],
    [side * 0.1, -0.75, 0.55 + 1.2 * wave(phase + 1.7)],
  ];
  return {
    height: 0.34 + 0.02 * Math.sin(2.1 * t),
    tilt: turn(Y, roll * 0.5).multiply(turn(Z, -roll)).multiply(turn(X, pitch)),
    torso: [0.06 * Math.sin(1.7 * t + 0.6), 0, 0.04 * wind * gust(t)],
    head: [-0.62 * pitch, 0.35 * roll, 0.25 * roll],
    // The abdomen trails too, but never folds down between the legs.
    tail: [[0.06 * wind * gust(t, 4), -0.25 * Math.cos(pitch) - Math.sin(pitch) + 0.06 * Math.sin(rate * 0.5 * t), Math.min(-0.55, 0.25 * Math.sin(pitch) - Math.cos(pitch))]],
    antennaL: [-0.5 * speed + 0.12 * Math.sin(rate * t), 0, 0], antennaR: [-0.5 * speed + 0.12 * Math.sin(rate * t + 1), 0, 0],
    armL: arm(1, 0), armR: arm(-1, 2.1), legL: leg(1, 1), legR: leg(-1, 3.6),
    flap: 1,
  };
}

function hover(t) {
  const sway = Math.sin(1.9 * t), arm = [[0.75, -0.62, 0.05 + 0.08 * sway], [0.42, -0.8, 0.45 + 0.1 * Math.sin(1.9 * t - 0.8)]];
  const leg = (phase) => [[0.16, -1, 0.12 + 0.07 * Math.sin(1.9 * t - phase)], [0.08, -1, -0.32 + 0.12 * Math.sin(1.9 * t - phase - 0.8)], [0.12, -0.5, 0.86]];
  return {
    height: 0.24 + 0.035 * sway, tilt: turn(X, 0.12 + 0.03 * Math.sin(1.9 * t + 1)),
    torso: [0.03 * sway, 0, 0.02 * Math.sin(0.9 * t)], head: [-0.08 - 0.03 * sway, 0.12 * Math.sin(0.55 * t), 0.03 * Math.sin(0.9 * t)],
    abdomen: [0.06 * Math.sin(1.9 * t - 1), 0, 0],
    antennaL: [0.08 * Math.sin(1.9 * t - 1.2), 0, 0], antennaR: [0.08 * Math.sin(1.9 * t - 1.4), 0, 0],
    armL: arm, armR: mirror(arm), legL: leg(0.5), legR: mirror(leg(1.3)), flap: 1,
  };
}

/** All poses. `t` is in seconds; `fade` the crossfade towards it, in seconds. */
export const POSES = {
  croisiere: { label: 'Croisière', fade: 0.7, at: flight },
  surplace: { label: 'Surplace', fade: 0.7, at: hover },
  virage: {
    label: 'Virage', fade: 0.7,
    at(t, wish) {
      const { roll } = wish, pose = flight(t, wish, roll); // the roll follows the path: positive banks to the bee's left
      // The arm outside the turn opens, the legs swing outwards.
      for (const [arm, side] of [[pose.armL, 1], [pose.armR, -1]]) { arm[0][0] += side * 0.5 * Math.abs(roll) + 0.2 * roll; arm[1][0] += side * 0.4 * Math.abs(roll) + 0.3 * roll; }
      for (const leg of [pose.legL, pose.legR]) { leg[0][0] += 0.2 * roll; leg[1][0] += 0.45 * roll; }
      return pose;
    },
  },
  frappe: { label: 'Frappe', fade: 0.08, at: (t, wish) => ({ ...flight(t, wish), armR: [[-0.25, 0.1, 1], [-0.1, 0.25, 1]] }) },
  combat: { // the two modes of pass 3: a key pose of blows.js, already mixed, given by `wish.move`
    label: 'Combat', fade: 0.12,
    at(t, { move: m }) {
      const live = 0.05 * Math.sin(5.2 * t), ant = [m.ant + 0.1 * Math.sin(7 * t), 0, 0];
      return { height: 0.27 + 0.02 * Math.sin(2.6 * t), tilt: turn(Y, m.yaw).multiply(turn(Z, m.roll)).multiply(turn(X, m.pitch)).multiply(turn(Y, m.spin)), torso: [m.torso[0] + live, m.torso[1], m.torso[2]], head: m.head, tail: [m.tail], antennaL: ant, antennaR: ant, armL: m.armL, armR: m.armR, legL: m.legL, legR: m.legR, flap: 1 };
    },
  },
  sommeil: { // from E6: dozing, sitting, legs out, head hanging
    label: 'Dodo', fade: 1.2,
    at(t, { info }) {
      const breath = Math.sin(1.1 * t), { pelvis, torso } = info.joints, seat = pelvis[1] - 1.1 * (torso[1] - pelvis[1]);
      const arm = [[0.75, -0.75, 0.05], [0.5, -0.6, 0.35]], leg = [[0.42, 0.3, 1], [0.3, 0.12, 1], [0.35, 0.65, 0.7]];
      return {
        height: 0.02 - seat, tilt: turn(X, 0.06), torso: [0.22 + 0.03 * breath, 0, 0], head: [0.42 - 0.05 * breath, 0.1, 0.14], abdomen: [0.75 + 0.03 * breath, 0, 0],
        antennaL: [0.4, 0, 0], antennaR: [0.3, 0, 0], armL: arm, armR: mirror(arm), legL: leg, legR: mirror(leg), flap: 0, fold: 1,
      };
    },
  },
};
