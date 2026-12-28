// Poses and motions written by code. Each one is a function of time that returns a pose for Rig.apply().
// Axes: +x is the bee's own left, +y up, +z forward. Free roles take [x, y, z] angles in radians;
// limbs take one direction per segment, in the axes of the torso (arms) or of the pelvis (legs, tail).
// The abdomen takes either `abdomen` angles, from its rest position, or a `tail` direction.
import { Quaternion, Vector3 } from 'three';
import type { BodyPose, RigInfo, Triple } from './rig.ts';

/** `speed` and `wind` from 0 to 1, `roll` in radians, positive to her left. `board`: she stands on one. */
type Wish = { speed: number; wind: number; roll: number; info: RigInfo; board?: boolean };

const X = new Vector3(1, 0, 0), Y = new Vector3(0, 1, 0), Z = new Vector3(0, 0, 1);
const turn = (axis: Vector3, angle: number) => new Quaternion().setFromAxisAngle(axis, angle);
const mirror = (limb: Triple[]) => limb.map(([x, y, z]): Triple => [-x, y, z]);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };

/** Banked enough to turn? Coming out of a turn takes less bank than going in; a cut (`dt` 0) forgets what she was doing. */
export function inFlight(before: string, roll: number, dt: number): 'turn' | 'cruise' {
  return Math.abs(roll) > (dt && before === 'turn' ? 0.1 : 0.2) ? 'turn' : 'cruise';
}

type Flying = BodyPose & Record<'armL' | 'armR' | 'legL' | 'legR', Triple[]>;
type Standing = BodyPose & { torso: Triple; head: Triple };

/** Uneven gusts from three sines whose periods never line up. Range about -1..1. */
const gust = (t: number, seed = 0) => (Math.sin(1.3 * t + seed) + Math.sin(2.9 * t + 2 * seed) * 0.6 + Math.sin(5.3 * t + 3 * seed) * 0.4) / 2;

function flight(t: number, { speed, wind, roll, board }: Wish): Flying {
  const pitch = mix(0.3, 1.15, speed) + 0.05 * Math.sin(1.7 * t), stance = board ? 0.65 : 0; // on a board she stands three quarters on, her left foot ahead, and looks where she goes
  const shake = mix(0.05, 0.13, speed) + 0.08 * wind, rate = mix(4, 11, speed);
  // Drag pulls backwards, weight pulls down; both are brought into the leaning body's axes.
  const drag = mix(0.25, 1, speed), weight = mix(1, 0.35, speed);
  const down = -Math.cos(pitch) * weight - Math.sin(pitch) * drag, back = Math.sin(pitch) * weight - Math.cos(pitch) * drag;
  const wave = (phase: number) => shake * Math.sin(rate * t - phase) + 0.12 * wind * gust(t, phase);
  const arm = (side: number, phase: number): Triple[] => [
    [side * (0.62 - 0.12 * speed) + 0.4 * wave(phase), down * 0.8 + wave(phase), back * 0.8 - 0.15],
    [side * (0.35 - 0.1 * speed) + 0.6 * wave(phase + 0.9), down + 1.3 * wave(phase + 0.9), back - 0.2],
  ];
  // On a board, her legs hold still under her and her soles stay flat on it. Otherwise the thighs stop before they reach the abdomen, the shins trail further.
  const leg = (side: number, phase: number): Triple[] => board ? [[side * 0.22, -1, 0.3 + side * 0.5], [side * 0.14, -1, 0.26 + side * 0.3], [side * 0.1, 0.35, 1]] : [
    [side * 0.2, -1, Math.max(back * 0.5, -0.45) + wave(phase)],
    [side * 0.12, -1, Math.max(back, -0.6) - 0.35 + 1.4 * wave(phase + 0.9)],
    [side * 0.1, -0.75, 0.55 + 1.2 * wave(phase + 1.7)],
  ];
  const tilt = turn(Y, roll * 0.5).multiply(turn(Z, -roll)).multiply(turn(Y, -stance)).multiply(turn(X, pitch)), level = tilt.clone().invert();
  // On a board, her right arm stays out whichever way she leans, for balance: what it holds stays level, and would otherwise go through it.
  const out = (x: number, y: number, z: number): Triple => new Vector3(x, y + 0.5 * wave(2.1), z).applyQuaternion(level).toArray();
  return {
    height: 0.34 + 0.02 * Math.sin(2.1 * t),
    tilt,
    torso: [0.06 * Math.sin(1.7 * t + 0.6), 0, 0.04 * wind * gust(t)],
    head: [-0.62 * pitch, 0.35 * roll + stance, 0.25 * roll],
    // The abdomen trails too, but never folds down between the legs.
    tail: [[0.06 * wind * gust(t, 4), -0.25 * Math.cos(pitch) - Math.sin(pitch) + 0.06 * Math.sin(rate * 0.5 * t), Math.min(-0.55, 0.25 * Math.sin(pitch) - Math.cos(pitch))]],
    antennaL: [-0.5 * speed + 0.12 * Math.sin(rate * t), 0, 0], antennaR: [-0.5 * speed + 0.12 * Math.sin(rate * t + 1), 0, 0],
    armL: arm(1, 0), armR: board ? [out(-0.95, -0.7, -0.2), out(-0.95, -0.55, -0.3)] : arm(-1, 2.1), legL: leg(1, 1), legR: leg(-1, 3.6),
    flap: 1,
  };
}

function hover(t: number): BodyPose {
  const sway = Math.sin(1.9 * t), arm: Triple[] = [[0.75, -0.62, 0.05 + 0.08 * sway], [0.42, -0.8, 0.45 + 0.1 * Math.sin(1.9 * t - 0.8)]];
  const leg = (phase: number): Triple[] => [[0.16, -1, 0.12 + 0.07 * Math.sin(1.9 * t - phase)], [0.08, -1, -0.32 + 0.12 * Math.sin(1.9 * t - phase - 0.8)], [0.12, -0.5, 0.86]];
  return {
    height: 0.24 + 0.035 * sway, tilt: turn(X, 0.12 + 0.03 * Math.sin(1.9 * t + 1)),
    torso: [0.03 * sway, 0, 0.02 * Math.sin(0.9 * t)], head: [-0.08 - 0.03 * sway, 0.12 * Math.sin(0.55 * t), 0.03 * Math.sin(0.9 * t)],
    abdomen: [0.06 * Math.sin(1.9 * t - 1), 0, 0],
    antennaL: [0.08 * Math.sin(1.9 * t - 1.2), 0, 0], antennaR: [0.08 * Math.sin(1.9 * t - 1.4), 0, 0],
    armL: arm, armR: mirror(arm), legL: leg(0.5), legR: mirror(leg(1.3)), flap: 1,
  };
}

function stand(t: number): Standing {
  const breath = Math.sin(1.6 * t), arm: Triple[] = [[0.62, -0.78, 0.02 + 0.02 * breath], [0.34, -0.9, 0.22]], leg: Triple[] = [[0.14, -1, 0.04], [0.06, -1, -0.04], [0.12, 0, 1]];
  return {
    standing: true, height: 0, torso: [0.02 * breath, 0, 0], head: [-0.02 * breath, 0.15 * Math.sin(0.5 * t), 0],
    abdomen: [0.04 * breath, 0, 0], antennaL: [0.05 * Math.sin(1.6 * t - 1), 0, 0], antennaR: [0.05 * Math.sin(1.6 * t - 1.3), 0, 0],
    armL: arm, armR: mirror(arm), legL: leg, legR: mirror(leg), flap: 0.12, fold: 0.6,
  };
}

/** Awake on the chair she sleeps on: her head is up, and one arm carries a cup, that she lifts to her mouth now and then. At 0 the cup is down. */
function coffee(t: number, wish: Wish): BodyPose {
  const round = t % 14, lift = smooth((round - 6.5) / 1.6) - smooth((round - 11) / 1.6), look = Math.sin(0.45 * t) * (1 - lift);
  const between = (down: Triple, up: Triple) => down.map((v, i) => mix(v, up[i], lift)) as Triple;
  return {
    ...POSES.sleep.at(t, wish), torso: [0.04 + 0.02 * Math.sin(1.4 * t), 0, 0], head: [mix(0, 0.16, lift), 0.28 * look - 0.12 * lift, 0.04 * look],
    antennaL: [0.06 * Math.sin(1.4 * t), 0, 0], antennaR: [0.06 * Math.sin(1.4 * t - 0.6), 0, 0],
    armR: [between([-0.5, -0.6, 0.5], [-0.25, -0.1, 1]), between([0.15, 0.15, 1], [0.35, 0.6, 0.85])],
  };
}

const played = { fade: 0.3, at: hover, once: true } as const; // shortcut: the poses of the acts all hover, until each one gets its own play
/** All poses. `t` in seconds; `fade`: the crossfade towards it, in seconds. `once`: played from its start, by its own clock. */
export const POSES: Record<'cruise' | 'hover' | 'turn' | 'sleep' | 'coffee' | 'wave' | 'hold' | 'land' | 'push' | 'pull' | 'puzzled' | 'stretch' | 'glance' | 'taken', { fade: number; at(t: number, wish: Wish): BodyPose; once?: true }> = {
  cruise: { fade: 0.7, at: flight },
  hover: { fade: 0.7, at: hover },
  turn: {
    fade: 0.7,
    at(t, wish) {
      const { roll } = wish, pose = flight(t, wish);
      // The arm outside the turn opens, the legs swing outwards. A board holds her legs, and her right arm stays out.
      for (const [arm, side] of [[pose.armL, 1], [pose.armR, -1]] as const) if (!wish.board || side > 0) { arm[0][0] += side * 0.5 * Math.abs(roll) + 0.2 * roll; arm[1][0] += side * 0.4 * Math.abs(roll) + 0.3 * roll; }
      if (!wish.board) for (const leg of [pose.legL, pose.legR]) { leg[0][0] += 0.2 * roll; leg[1][0] += 0.45 * roll; }
      return pose;
    },
  },
  sleep: {
    fade: 1.2,
    at(t, { info }) {
      // Dozing like a teddy bear: sitting, legs out, head hanging. The painted eyes cannot close, so the face looks down.
      const breath = Math.sin(1.1 * t), { pelvis, torso } = info.joints, seat = pelvis[1] - 1.1 * (torso[1] - pelvis[1]);
      const arm: Triple[] = [[0.75, -0.75, 0.05], [0.5, -0.6, 0.35]], leg: Triple[] = [[0.42, 0.3, 1], [0.3, 0.12, 1], [0.35, 0.65, 0.7]];
      return {
        height: 0.02 - seat, tilt: turn(X, 0.06),
        torso: [0.22 + 0.03 * breath, 0, 0], head: [0.42 - 0.05 * breath, 0.1, 0.14], abdomen: [0.75 + 0.03 * breath, 0, 0],
        antennaL: [0.4, 0, 0], antennaR: [0.3, 0, 0],
        armL: arm, armR: mirror(arm), legL: leg, legR: mirror(leg), flap: 0, fold: 1,
      };
    },
  },
  coffee: { fade: 0.9, at: coffee },
  wave: {
    fade: 0.45,
    at(t) {
      const wag = Math.sin(7.5 * t);
      return { ...hover(t), torso: [0, 0, 0.08], head: [-0.05, -0.1, -0.14], armR: [[-0.9, 0.35, 0.2], [-0.42 - 0.38 * wag, 0.95, 0.25]] };
    },
  },
  hold: {
    fade: 0.45,
    at(t) {
      const sway = Math.sin(1.9 * t);
      return { ...hover(t), head: [0.1, -0.22, 0], armR: [[-0.62, -0.72, 0.3], [-0.2, 0.12 + 0.04 * sway, 1]] };
    },
  },
  land: {
    fade: 0.35,
    at(t) {
      const pose = stand(t);
      // Touchdown: fall for 0.35 s, crouch within 0.14 s, then rise with one small rebound.
      const after = Math.max(0, t - 0.35), hit = Math.min(1, after / 0.14);
      const crouch = mix(0.25, Math.exp(-3.2 * after) * Math.cos(5.5 * after), hit * hit * (3 - 2 * hit));
      pose.height = 0.24 * Math.max(0, 1 - t / 0.35) ** 1.5;
      const leg: Triple[] = [[0.18, -1, 0.04 + 0.85 * Math.max(0, crouch)], [0.08, -1, -0.04 - 0.75 * Math.max(0, crouch)], [0.12, 0, 1]];
      const arm: Triple[] = [[0.62 + 0.5 * crouch, -0.78 + 0.6 * crouch, 0.02], [0.34 + 0.7 * crouch, -0.9 + 0.8 * crouch, 0.22]];
      pose.torso[0] += 0.3 * crouch; pose.head[0] -= 0.2 * crouch; pose.flap = Math.max(0.12, 1 - 1.2 * after);
      return { ...pose, legL: leg, legR: mirror(leg), armL: arm, armR: mirror(arm) };
    },
  },
  push: played, pull: played, puzzled: played, stretch: played, glance: played, taken: played,
};
export type PoseName = keyof typeof POSES;
