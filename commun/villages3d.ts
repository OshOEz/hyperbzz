// The villages of bees made in 3D, as referentiel/villages-3d.json tells them: where each one can stand, and how far it is made.

/** From the inventory of its picture to the last check: .claude/skills/creer-village/SKILL.md. */
export const STEPS = 9;
/** `fixed`: the exact place is chosen (`site`), or a halt of a line is already there (`halt`); without it, only the town is named. */
export type Village3d = { id: string; name: string; region: string; places: { name: string; at: [number, number]; fixed?: 'halt' | 'site' }[]; /** Steps made. */ done: number; /** The next one is under way. */ doing?: boolean; /** What it waits for, in the maintainer's words. */ waits?: string; note?: string; /** Meshy credits spent on it. */ credits?: number; /** Pictures of a first try exist, before it is in the game. */ trial?: boolean };
export const PROGRESS = ['finished', 'underway', 'blocked', 'todo'] as const;
export type Progress = (typeof PROGRESS)[number];

export const progressOf = ({ done, doing, waits }: Village3d): Progress => (done >= STEPS ? 'finished' : waits ? 'blocked' : done || doing ? 'underway' : 'todo');
/** The state of its nth step, from 0. */
export const stepOf = ({ done, doing }: Village3d, step: number): Progress => (step < done ? 'finished' : step === done && doing ? 'underway' : 'todo');
