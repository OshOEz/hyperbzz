// Poses and motions written by code. Each one is a function of time that returns a pose for Rig.apply().
// Axes: +x is the bee's own left, +y up, +z forward. Free roles take [x, y, z] angles in radians;
// limbs take one direction per segment, in the axes of the torso (arms) or of the pelvis (legs, tail).
// The abdomen takes either `abdomen` angles, from its rest position, or a `tail` direction.
import { Quaternion, Vector3 } from 'three';
import type { BodyPose, RigInfo, Triple } from './rig.ts';

/** `speed` and `wind` from 0 to 1, `roll` in radians, positive to her left. `board`: she stands on one. `look`: from -1, down, to 1, up. */
type Wish = { speed: number; wind: number; roll: number; info: RigInfo; board?: boolean; look?: number };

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

/** In the carrier: at attention, wings folded, very dignified. Only her head follows the pot of honey, on her right, that goes the other way. */
function ride(t: number, { look = 0 }: Wish): BodyPose {
  const arm: Triple[] = [[0.42, -1, 0], [0.14, -1, 0.06]];
  return { ...stand(t), head: [-0.5 * look, -0.55, 0], armL: arm, armR: mirror(arm), flap: 0, fold: 1 };
}

/** Under the handle of a cable: both arms up to its two grips, her body straight and leaning back a little, her legs together, that trail. Her head follows the pot, as in the carrier. */
function hang(t: number, { look = 0 }: Wish): BodyPose {
  const sway = Math.sin(2.3 * t), arm: Triple[] = [[0.62, 1, 0.12], [0.1, 1, 0.1]], leg: Triple[] = [[0.06, -1, 0.1 + 0.03 * sway], [0.02, -1, -0.3 + 0.06 * sway], [0.06, -0.8, 0.5]];
  return { ...stand(t), standing: false, tilt: turn(X, -0.1 + 0.02 * sway), torso: [0, 0, 0], head: [-0.4 * look, -0.45, 0], armL: arm, armR: mirror(arm), legL: leg, legR: mirror(leg), flap: 0, fold: 1 };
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

// The poses of the acts: played once, `t` from their own start. Key poses, and the way from one to the next (pose-to-pose animation): she gathers, she does it, she stays there a moment.
const blend = (a: Triple, b: Triple, k: number) => a.map((v, i) => mix(v, b[i], k)) as Triple;
const limb = (a: Triple[], b: Triple[], k: number) => a.map((way, i) => blend(way, b[i], k));
/** From 0 to 1, `lasts` seconds from `from`. */
const during = (t: number, from: number, lasts: number) => smooth((t - from) / lasts);
/** A limb given in the axes of the world, for a body that leans `pitch` radians forward. */
const level = (pitch: number, ways: Triple[]) => ways.map(([x, y, z]): Triple => [x, y * Math.cos(pitch) + z * Math.sin(pitch), z * Math.cos(pitch) - y * Math.sin(pitch)]);
/** What a knock leaves in her head: 1 at once, then a rebound that dies. */
const knock = (t: number, at: number) => t < at ? 0 : Math.exp(-9 * (t - at)) * Math.cos(20 * (t - at));

/** Two tries. She draws back, puts both hands on it and waits: nothing. Then all of her, head down and feet kicking: nothing. */
function push(t: number): BodyPose {
  const out = during(t, 0.14, 0.2), strain = during(t, 0.8, 0.16), tremble = strain * 0.03 * Math.sin(38 * t), lean = mix(-0.2, 0.32, out) + 0.38 * strain, shock = 0.3 * knock(t, 0.35) + 0.35 * knock(t, 0.95);
  const arm = level(lean, limb([[0.75, -0.7, -0.6], [0.1, 0.35, 1]], [[0.42, 0.02, 1], [0.12, 0.12, 1]], out)).map(([x, y, z]): Triple => [x, y + tremble, z]);
  const leg = (side: number): Triple[] => { const kick = strain * 0.5 * Math.sin(21 * t + side); return [[0.2, -1, -0.05 - 0.75 * strain + kick], [0.12, -1, -0.4 - 0.7 * strain + kick], [0.12, -0.6, 0.7]]; };
  return {
    height: 0.24, tilt: turn(X, lean), head: [-0.7 * lean + 0.3 * strain + tremble - shock, 0, 0], abdomen: [-0.25 * strain, 0, 0], antennaL: [-0.15 - 0.6 * strain + 2 * shock, 0, 0], antennaR: [-0.15 - 0.6 * strain + 2 * shock, 0, 0],
    armL: arm, armR: mirror(arm), legL: leg(0), legR: mirror(leg(Math.PI)), flap: 1 + 0.6 * strain,
  };
}
/** Both hands on the handle before her, then all her weight behind them, feet first: her arms stay out, since they hold it. */
function pull(t: number): BodyPose {
  const back = during(t, 0.4, 0.35), lean = mix(0.32, -0.3, back);
  const arm = (side: number) => level(lean, [[side * 0.2, -0.3, 1], [side * -0.55, -0.1, 1]]), leg = level(lean, limb([[0.2, -1, -0.1], [0.1, -1, -0.5], [0.12, -0.5, 0.86]], [[0.3, -0.75, 0.8], [0.2, -0.6, 0.9], [0.12, 0.7, 0.7]], back));
  return { ...hover(t), height: 0.24, tilt: turn(X, lean), torso: [0, 0, 0], head: [-0.6 * lean, 0, 0], antennaL: [0.5 * back, 0, 0], antennaR: [0.5 * back, 0, 0], armL: arm(1), armR: arm(-1), legL: leg, legR: mirror(leg), flap: 1 + 0.5 * back };
}
/** The time of the gag: her head goes up to the plate, on her right, one antenna falls 0.2 s later, and nothing else moves. */
function puzzled(t: number): BodyPose {
  const up = during(t, 0.05, 0.22), falls = during(t, 0.36, 0.13), arm: Triple[] = [[0.4, -1, 0.12], [0.12, -1, 0.2]];
  return { ...hover(0), tilt: turn(X, 0), torso: [0, 0, 0], head: [-0.6 * up, -0.35 * up, -0.22 * up], antennaL: [-0.1 * up, 0, 0], antennaR: [0.75 * falls, 0, 1.15 * falls], armL: arm, armR: mirror(arm) };
}
/** The same plate, from the other side: her head goes up to it, she nods, and her chest comes out, both antennas up and her fists on her hips. */
function proud(t: number): BodyPose {
  const up = during(t, 0, 0.14), nod = during(t, 0.24, 0.12) - during(t, 0.38, 0.14), out = during(t, 0.46, 0.2), arm = limb([[0.75, -0.62, 0.05], [0.42, -0.8, 0.45]], [[1, -0.35, -0.25], [-0.3, -1, 0.3]], out);
  return { ...hover(0), tilt: turn(X, -0.24 * out), torso: [-0.3 * out, 0, 0], head: [-0.42 * up + 0.7 * nod + 0.5 * out, 0, 0], antennaL: [-0.35 * out, 0, -0.3 * out], antennaR: [-0.35 * out, 0, 0.3 * out], armL: arm, armR: mirror(arm) };
}
/** On her chair: she leans over to the table, on her left, and flicks her cup there with the hand that held it; that hand stays out a moment. */
function put(t: number, wish: Wish): BodyPose {
  const sits = coffee(0, wish), over = during(t, 0, 0.2);
  return { ...sits, tilt: turn(Z, -0.3 * over).multiply(sits.tilt!), torso: [0.04, 0.5 * over, -0.3 * over], head: [0.1 * over, 0.3 * over, 0.2 * over], armR: limb(sits.armR!, [[0.6, -0.1, 1], [0.7, 0.05, 0.9]], over) };
}
/** Up from a curl, arms, then wings, then antennas; on her toes; too far: she goes over backwards, both arms round and round, and catches herself. */
function stretch(t: number): BodyPose {
  const rise = during(t, 0.15, 0.7), open = during(t, 0.25, 0.8), toes = during(t, 0.95, 0.4) * (1 - during(t, 1.4, 0.12)), over = during(t, 1.42, 0.26) - during(t, 1.84, 0.28), rebound = during(t, 1.92, 0.14) - during(t, 2.06, 0.14), crouch = 1 - rise;
  const reel = during(t, 1.4, 0.14) - during(t, 1.98, 0.2), round = 17 * (t - 1.4);
  const arm = (side: number): Triple[] => {
    const up = limb([[0.45, -0.75, 0.55], [-0.5, 0.35, 0.8]], [[0.95, 0.75, -0.1], [0.3 - 0.12 * toes, 1, -0.05]], open), wheel: Triple = [0.75, Math.cos(round + side), Math.sin(round + side)], caught = during(t, 1.98, 0.2);
    return limb(limb(up, [wheel, wheel], reel), [[1, 0.05, 0.1], [1, 0.3, 0.15]], caught);
  };
  const leg = (kick: number): Triple[] => limb([[0.2, -1, 0.04 + 0.85 * crouch], [0.08, -1, -0.04 - 0.75 * crouch], [0.12, -0.28 * toes, 1]], [[0.3, -0.35, 1], [0.15, -0.2, 1], [0.12, 0.7, 0.7]], kick);
  const up = during(t, 0.95, 0.3), antenna: Triple = [mix(1.1, -0.2, up) - 0.5 * over + 0.9 * rebound, 0, 0];
  return {
    standing: true, height: 0.03 * toes + 0.025 * over, tilt: turn(X, -0.26 * over), torso: [0.5 * crouch - 0.14 * open * (1 - during(t, 1.7, 0.4)) - 0.26 * over + 0.16 * rebound, 0, 0],
    head: [0.45 * crouch - 0.34 * open * (1 - during(t, 1.42, 0.2)) + 0.4 * over, 0, 0.12 * over], abdomen: [0.3 * crouch, 0, 0], antennaL: antenna, antennaR: antenna,
    armL: arm(0), armR: mirror(arm(Math.PI)), legL: leg(0), legR: mirror(leg(over)), flap: 0.12 + 0.9 * reel, fold: 1 - during(t, 0.4, 0.7),
  };
}
/** Hands behind her back. Her left, her right: nobody. Then only, she looks ahead again and her antennas lie down. */
function glance(t: number): BodyPose {
  const calm = during(t, 0.66, 0.2), look = during(t, 0.02, 0.18) - 2 * during(t, 0.38, 0.17) + during(t, 0.8, 0.16), arm: Triple[] = [[0.6, -0.75, -0.4], [-0.1, -0.55, -0.8]];
  return {
    ...stand(0), torso: [-0.04, 0.22 * look, 0], head: [0.06, 0.68 * look, 0],
    antennaL: [mix(0.7, 0, calm), 0, mix(-0.5, 0, calm)], antennaR: [mix(-0.5, 0, calm), 0, 0], armL: arm, armR: mirror(arm),
  };
}
/** Her antennas point where she is about to go; then her head follows, and her arms. */
function taken(t: number): BodyPose {
  const first = during(t, 0, 0.2), then = during(t, 0.25, 0.25), pose = hover(t), arm = limb(pose.armL!, [[0.5, -0.2, 1], [0.3, 0, 1]], then), antenna: Triple = [1.35 * first + 0.08 * first * Math.sin(40 * t), 0, 0];
  return { ...pose, head: blend(pose.head!, [0.3, 0, 0], then), antennaL: antenna, antennaR: antenna, armL: arm, armR: mirror(arm) };
}

/** All poses. `t` in seconds; `fade`: the crossfade towards it, in seconds. `once`: played from its start, by its own clock. */
export const POSES: Record<'cruise' | 'hover' | 'turn' | 'sleep' | 'coffee' | 'wave' | 'hold' | 'land' | 'push' | 'pull' | 'puzzled' | 'proud' | 'put' | 'stretch' | 'glance' | 'taken' | 'ride' | 'hang' | 'stand', { fade: number; at(t: number, wish: Wish): BodyPose; once?: true }> = {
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
  ride: { fade: 0.25, at: ride }, hang: { fade: 0.25, at: hang }, stand: { fade: 0.45, at: stand },
  push: { fade: 0.25, at: push, once: true }, pull: { fade: 0.25, at: pull, once: true }, puzzled: { fade: 0.3, at: puzzled, once: true },
  proud: { fade: 0.2, at: proud, once: true }, put: { fade: 0.15, at: put, once: true }, stretch: { fade: 0.5, at: stretch, once: true }, glance: { fade: 0.2, at: glance, once: true }, taken: { fade: 0.2, at: taken, once: true },
};
export type PoseName = keyof typeof POSES;
