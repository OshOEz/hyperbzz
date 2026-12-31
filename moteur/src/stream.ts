// Which tiles to hold around a place. Pure: a place, not a kilometre, since the bee will also fly off the line.
import { tileKey } from '../../commun/tile.ts';
import { BUDGET, LEAN } from './budget.ts';

/** level 0: everything. level 1: relief, woods and walls, without rows nor windows. */
export type Wanted = { key: string; level: 0 | 1 };

/** `reach`: metres, from the place to the centre of a tile. `near`: a tile whose edge is nearer than that is whole, whatever its rank. */
export type Limits = { fullTiles: number; reach: number; near?: number };
export const USUAL: Limits = { fullTiles: BUDGET.fullTiles, reach: 2500 }; // choix de l'agent
/** During an act and at the inn, see budget.ts. */
export const leanLimits = (heavy: boolean, upright: boolean): Limits => ({ fullTiles: LEAN.fullTiles, reach: heavy ? LEAN.reach : USUAL.reach, near: upright ? LEAN.near : 0 });

/** (x, y) in Lambert-93 metres. Nearest first: the tile under the place always comes first. */
export function wantedTiles(x: number, y: number, available: Set<string>, { fullTiles, reach, near: whole = 0 } = USUAL): Wanted[] {
  const near: { key: string; d: number; edge: number }[] = [], around = Math.ceil(reach / 1000), kx = Math.floor(x / 1000), ky = Math.floor(y / 1000);
  for (let i = kx - around; i <= kx + around; i++) for (let j = ky - around; j <= ky + around; j++) {
    const key = tileKey(i, j), d = Math.hypot(i * 1000 + 500 - x, j * 1000 + 500 - y);
    if (d <= reach && available.has(key)) near.push({ key, d, edge: Math.hypot(Math.max(0, i * 1000 - x, x - i * 1000 - 1000), Math.max(0, j * 1000 - y, y - j * 1000 - 1000)) });
  }
  return near.sort((a, b) => a.d - b.d).map(({ key, edge }, rank) => ({ key, level: rank < fullTiles || edge < whole ? 0 : 1 }));
}

/** What a tile weighs for `lighten`: its ground alone at level 1, all its meshes when it is whole. */
export const weightOf = ({ level, meshes }: { level: 0 | 1; meshes: { count: number }[] }) => (level ? meshes[0].count : meshes.reduce((sum, { count }) => sum + count, 0)) / 3;
/** The same without the farthest tiles, once the ground of those of level 1 weighs over `LEAN.most` together, or over `LEAN.all` with the whole ones. `weigh`: triangles, see `weightOf`, 0 for a tile that has never been there: it comes once, and is weighed. */
export function lighten(wanted: Wanted[], weigh: (key: string, level: 0 | 1) => number): Wanted[] {
  const most = Math.min(LEAN.most, LEAN.all - wanted.reduce((all, { key, level }) => (level ? all : all + weigh(key, 0)), 0));
  let sum = 0;
  return wanted.filter(({ key, level }) => !level || (sum += weigh(key, 1)) <= most);
}

export const RETRY = 5000; // milliseconds before a tile that failed is asked for again
export const TRIES = 3; // failures in a row before a tile is given up until `retry`: the far relief stays there
const ON_THEIR_WAY = 3; // tiles: one in the worker, one waiting for it, one being compiled. An order is never far behind the bee

const CASTERS = 0.5; // casters whose shadow is prepared, per millisecond since the last picture (choix de l'agent): 8 a picture at 60 fps
const CAP = 64; // the most in one picture after a stop (choix de l'agent): a whole tile, up to 80 casters, would make that picture long too
// Milliseconds: from there on an interval is a sleep, not a slow machine (choix de l'agent). The step is sharp: the heaviest tile, 80 casters, takes
// one picture at 1999 ms a picture, and two at 2000.
const ASLEEP = 2000;

/** How many casters go through the shadow map in this picture. `since` the last picture, and `before`: the interval before that one, in
 * milliseconds. A long interval after a short one, or after a sleep, is a stop, and capped. Two long ones are taken for a slow machine, whose
 * tiles the cap would starve: two stops in a row raise it too, to half their milliseconds. A machine that takes `ASLEEP` or more for every
 * picture is not told from a sleep: it stays at the cap. */
export const castersAt = (since: number, before: number): number => Math.ceil(Math.min(CASTERS * since, Math.max(CAP, before < ASLEEP ? CASTERS * before : 0)));

/** What the stream asks of the scene. `Built` comes from the worker, `Tile` is what the graphics card draws. */
type Steps<Built, Tile> = {
  /** Answered later through `answer`. */
  order(wanted: Wanted): void;
  raise(built: Built): Tile;
  /** Resolves when `tile` can be drawn without compiling anything. */
  compile(tile: Tile): Promise<unknown>;
  /** `old`: the other level of the same tile, which leaves its place. */
  show(tile: Tile, old?: Tile): void;
  free(tile: Tile): void;
};

/** The tiles on their way to the picture, and those in it. A tile keeps its old level until the new one is compiled. */
export class TileStream<Built extends Wanted, Tile extends { wanted: Wanted }> {
  /** What the picture shows. */
  readonly held = new Map<string, Tile>();
  /** What the last update took out of the picture. A tile that changes level is not there. */
  gone: Wanted[] = [];
  private readonly steps: Steps<Built, Tile>;
  private wanted: Wanted[] = [];
  private readonly asked = new Map<string, Wanted>(); // from the order until the tile is shown or dropped
  private readonly answers: (Built | (Wanted & { error: string }))[] = [];
  private readonly failed = new Map<string, { times: number; until: number }>();
  private coming: { tile: Tile; compiled: boolean } | null = null;
  constructor(steps: Steps<Built, Tile>) { this.steps = steps; }

  answer(answer: Built | (Wanted & { error: string })): void { this.answers.push(answer); }

  /** Once a picture. `now` in milliseconds. True when the tiles on show have changed. */
  update(wanted: Wanted[], now: number): boolean {
    this.wanted = wanted;
    this.gone = [];
    for (const [key, tile] of this.held) if (!wanted.some(w => w.key === key)) { this.steps.free(tile); this.held.delete(key); this.gone.push(tile.wanted); }
    let changed = this.gone.length > 0;
    if (this.coming?.compiled) {
      const { tile } = this.coming, { key } = tile.wanted, old = this.held.get(key);
      this.coming = null;
      this.asked.delete(key);
      if (this.isWanted(tile.wanted)) {
        if (old) this.steps.free(old);
        this.held.set(key, tile);
        this.steps.show(tile, old);
        this.failed.delete(key);
        changed = true;
      } else this.steps.free(tile);
    }
    while (!this.coming && this.answers.length) {
      const answer = this.answers.shift()!;
      if (!('error' in answer) && this.isWanted(answer)) { this.compile(this.steps.raise(answer)); break; }
      this.asked.delete(answer.key);
      if ('error' in answer) this.fail(answer.key, answer.error, now);
    }
    const leaving = wanted.some(w => w.level === 1 && this.held.get(w.key)?.wanted.level === 0 && this.failed.get(w.key)?.until !== Infinity); // full, and no longer wanted so
    for (const w of leaving ? [...wanted].sort((a, b) => b.level - a.level) : wanted) {
      if (this.asked.size >= ON_THEIR_WAY) break;
      if (leaving && w.level === 0 && this.held.has(w.key)) continue; // its level 1 is on show: it waits for the other to leave, so that the picture never holds one full tile too many
      if (this.asked.has(w.key) || this.has(w) || now < (this.failed.get(w.key)?.until ?? 0)) continue;
      this.asked.set(w.key, w);
      this.steps.order(w);
    }
    return changed;
  }
  /** Forgets every failure: what was given up is asked for again. */
  retry(): void { this.failed.clear(); }
  /** Tiles being fetched, built or compiled, the oldest order first. */
  get preparing(): Wanted[] { return [...this.asked.values()]; }
  /** Tiles still to come at the level wanted, without those given up. Another level of them may be on show. */
  get pending(): number { return this.wanted.filter(w => !this.has(w) && this.failed.get(w.key)?.until !== Infinity).length; }
  /** Tiles of which nothing is on show, those given up included: the far relief is bare there. */
  get absent(): number { return this.wanted.filter(w => !this.held.has(w.key)).length; }
  /** True when every tile is on show at the level wanted: never while one is given up. */
  get complete(): boolean { return this.wanted.every(w => this.has(w)); }
  dispose(): void {
    this.held.forEach(tile => this.steps.free(tile));
    if (this.coming) this.steps.free(this.coming.tile);
    this.coming = null;
  }

  private has({ key, level }: Wanted): boolean { return this.held.get(key)?.wanted.level === level; }
  private isWanted({ key, level }: Wanted): boolean { return this.wanted.some(w => w.key === key && w.level === level); }
  private fail(key: string, error: string, now: number): void {
    const times = (this.failed.get(key)?.times ?? 0) + 1;
    this.failed.set(key, { times, until: times < TRIES ? now + RETRY : Infinity });
    if (times === TRIES) console.warn(`${key} given up after ${TRIES} failures: ${error}`);
  }
  private compile(tile: Tile): void {
    const coming: { tile: Tile; compiled: boolean } = { tile, compiled: false };
    this.coming = coming;
    this.steps.compile(tile).then(() => { coming.compiled = true; }, error => {
      if (this.coming !== coming) return; // the stream was closed meanwhile
      this.coming = null;
      this.steps.free(tile);
      this.answer({ ...tile.wanted, error: String(error) });
    });
  }
}
