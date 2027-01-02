// The only place that talks to the server. It keeps the last answer, and asks again when something may have changed.
import type { Find, FlockMap, Glimmer, LogLine, Player, SendRefusal, StageSheet, State } from '../../commun/api.ts';
import type { Gift } from '../../commun/gifts.ts';
import { MINUTE } from '../../commun/sun.ts';

export type Answer = { status: number; body: unknown };
/** Fails when no answer comes. */
export type Ask = (method: 'GET' | 'POST' | 'PUT', path: string, body?: object) => Promise<Answer>;

const PATIENCE = 15_000, SOON = 2000, STALE = 10 * MINUTE; // milliseconds: before a silent server is given up, between two reads at least, and before the player is read again though nothing happened here (choix de l'agent)

export const request: Ask = async (method, path, body) => {
  const response = await fetch(`/api/${path}`, { method, headers: body && { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(PATIENCE) });
  return { status: response.status, body: response.status === 204 ? null : await response.json() }; // a page in place of JSON: there is no server behind it
};

/** Milliseconds until the state is worth reading again: a minute, or less when she lands or the sun rises before. */
export function nextRead({ now, pace, flight: { phase }, forecast, sunrise }: State): number {
  const turns = phase === 'flying' ? [forecast.landsAt] : phase === 'resting' ? [sunrise] : [];
  return Math.max(SOON, Math.min(MINUTE, ...turns.filter(t => t > now).map(t => t - now + 1)) / pace);
}

/** Something has happened to one of her bees since the player was read: a departure, a landing, a word heard; or she is not the one the player has. */
const behind = ({ now, sister, town, talk, flight: { phase } }: State, { bees }: Player): boolean => bees.find(bee => bee.sister === sister)?.town !== town
  || bees.some(bee => (bee.sister === sister ? bee.phase !== phase || bee.talk !== (talk === 'waits') : bee.landsAt !== null && bee.landsAt <= now));

export type Net = ReturnType<typeof createNet>;
/** `hidden`: nobody is looking at the page, so nothing is read. */
export function createNet(ask: Ask = request, hidden = () => document.hidden) {
  let state: State | null = null, receivedAt = 0, hive: 'unknown' | 'none' | 'open' = 'unknown', versions: Map<string, number> | null = null, outdated: { town: string; version: number } | null = null; // `versions`: of the journeys the page draws, by town
  let player: Player | null = null, sister: number | null = null, met = 0, metAt = 0, playerPath = 'player'; // `sister`: the rank of the bee on show, null until the player is known. `met`: as `held`, for the player. `metAt`: when it came
  let glimmer: Glimmer | null = null, epoch = 0, dressing: Promise<unknown> = Promise.resolve(); // `epoch`: an answer about what waits for her counts only if it is still the same
  const seen = new Set<number>(); // the scenes this page has played: a player read meanwhile may still have them
  let failures = 0, sent = 0, held = 0, timer: ReturnType<typeof setTimeout> | undefined;

  /** Null when no answer came, or one that is not the game's. */
  async function call(...what: Parameters<Ask>): Promise<Answer | null> {
    try {
      const answer = await ask(...what);
      if (answer.status >= 500 || (answer.status === 404 && !['no-sheet', 'no-bee'].includes(codeOf(answer)))) throw new Error(`HTTP ${answer.status}`);
      failures = 0;
      return answer;
    } catch { failures++; plan(); return null; }
  }
  /** A hive has just opened: what was asked before is about another one, or none, and its answer will not count. */
  function opened(): Promise<string | null> {
    hive = 'open'; player = null; sister = null; state = null; glimmer = null; epoch++; held = met = ++sent;
    return refresh();
  }
  /** The other one is forgotten: an answer about her that is still to come will not count. */
  function watch(rank: number): void {
    sister = rank; state = null; glimmer = null; epoch++; held = ++sent;
    refresh();
  }
  const codeOf = (answer: Answer | null): string => (answer ? (answer.body as { error?: string } | null)?.error ?? 'server' : 'offline');

  /** What a route gives, or the code of what went wrong. */
  async function read<T>(path: string): Promise<T | string> {
    const answer = await call('GET', path);
    return answer?.status === 200 ? answer.body as T : codeOf(answer);
  }

  /** Measured on a journey that this page does not draw: another version, or a town it has never heard of. */
  const isOutdated = ({ town, lineVersion }: State): boolean => !!versions && versions.get(town) !== lineVersion;
  /** The state that answers request number `order`. One that left before the last one kept is late: it says less. */
  function keep(news: State, order: number): void {
    if (order < held) return;
    held = order; hive = 'open';
    if (isOutdated(news)) { outdated = { town: news.town, version: news.lineVersion }; return; }
    outdated = null; state = news; receivedAt = Date.now();
    if (player && behind(news, player)) readPlayer();
  }
  /** The same for the player. The first time, she says which bee to show: the last one on her way, or else the last one. */
  function meet(news: Player, order: number): void {
    if (order < met) return;
    met = order; metAt = Date.now(); hive = 'open'; player = { ...news, scenes: news.scenes.filter(({ id }) => !seen.has(id)) };
    for (const { id } of news.scenes) if (seen.has(id)) tellSeen(id); // the server has not heard it, or not yet: twice does no harm
    sister ??= (news.bees.findLast(bee => bee.phase !== 'arrived') ?? news.bees.at(-1)!).sister;
  }
  const tellSeen = (id: number) => call('POST', `scenes/${id}/seen`);
  /** What went wrong with request number `order`. Without a valid cookie there is no hive any more. */
  function failed(answer: Answer | null, order: number): string {
    if (answer?.status === 401 && order >= held) { player = null; sister = null; state = null; glimmer = null; epoch++; outdated = null; hive = 'none'; }
    return codeOf(answer);
  }
  /** Asks for the state of the bee on show, and says what went wrong. A 409 brings the state too: someone was faster, and she is as she should be. */
  async function askState(method: 'GET' | 'POST', path = '', body?: object): Promise<string | null> {
    const order = ++sent, answer = await call(method, `bees/${sister}${path}`, body);
    if (answer?.status === 200 || answer?.status === 409) { keep(answer.body as State, order); return null; }
    if (codeOf(answer) === 'no-bee' && order >= held) return opened(); // another tab has opened a hive with fewer bees
    return failed(answer, order);
  }
  async function readPlayer(): Promise<string | null> {
    const order = ++sent, path = playerPath;
    playerPath = 'player';
    const answer = await call('GET', path);
    if (answer?.status !== 200) return failed(answer, order);
    meet(answer.body as Player, order);
    return null;
  }
  /** `canLeave` comes with time alone: no event tells it, so the player is read with the state while a bee rests without it. So is what another device did. */
  function plan(): void {
    clearTimeout(timer);
    if (hive === 'none' && !failures) return; // nothing to read until a hive opens
    timer = setTimeout(() => { if (hidden()) return; if (!failures && player && (Date.now() - metAt >= STALE || player.bees.some(bee => bee.phase === 'resting' && !bee.canLeave))) readPlayer(); refresh(); }, failures ? Math.min(MINUTE, 1000 * 2 ** failures) : state ? nextRead(state) : MINUTE);
  }
  /** The same question about the same bee, asked while the first one waits for its answer, is the first one. */
  const once = (ask: (body?: object) => Promise<string | null>) => {
    let running: Promise<string | null> | null = null, mine = epoch;
    return (body?: object): Promise<string | null> => {
      if (running && mine === epoch) return running;
      mine = epoch;
      const asked: Promise<string | null> = running = ask(body).finally(() => { if (running === asked) running = null; plan(); });
      return asked;
    };
  };
  const refresh = once(async () => {
    const mine = epoch;
    if (sister === null) { const wrong = await readPlayer(); if (wrong !== null || mine !== epoch) return wrong; }
    return askState('GET');
  });

  return {
    /** The last answer, null before the first one. `receivedAt`: when it came, by the phone's clock. */
    get state() { return state; },
    get receivedAt() { return receivedAt; },
    /** What the player has, and all her bees, by the last answer that told it: `readPlayer` asks again. */
    get player() { return player; },
    /** The rank of the bee on show, null while nobody knows it. */
    get sister() { return sister; },
    /** `none`: this browser holds no valid cookie. */
    get hive() { return hive; },
    get offline() { return failures > 0; },
    /** The journey the server speaks of, of the bee on show, when it is not the one of the page. */
    get outdated() { return outdated; },
    /** Says which journeys the page draws: the version of each, by town. */
    ride(drawn: Map<string, number>): void {
      versions = drawn;
      outdated = state && isOutdated(state) ? { town: state.town, version: state.lineVersion } : null;
      if (outdated !== null) state = null;
    },
    /** The answers below give null, or the code of what went wrong. */
    refresh, readPlayer,
    /** The first read of the page, once, waited for before any birth or link: the server then writes the cookie for a year again. */
    start(): Promise<string | null> { playerPath = 'player?opening'; return refresh(); },
    /** Shows another bee of the hive. */
    watch,
    /** Sends her to a village. Null too when she could not leave: the state says where she is. */
    depart: once(body => askState('POST', '/depart', body)),
    out: once(() => askState('POST', '/out')),
    /** Sends the bee of a town, who is then the one on show. Refused, the one on show stays. */
    async send(town: string): Promise<string | null> {
      const order = ++sent, mine = epoch, answer = await call('POST', 'bees', { town });
      if (answer?.status !== 201 && answer?.status !== 409) return failed(answer, order);
      const told = answer.body as { sent: number | null; refused: SendRefusal | null; player: Player };
      meet(told.player, order);
      if (told.sent !== null && mine === epoch) watch(told.sent); // unless another hive has opened meanwhile, or the player looks at another bee
      return told.refused;
    },
    /** Another town for the first bee, as long as she has never flown. Refused, nothing moves. */
    async firstTown(town: string): Promise<string | null> {
      const order = ++sent, mine = epoch, answer = await call('PUT', 'first-town', { town });
      if (answer?.status !== 200 && answer?.status !== 409) return failed(answer, order);
      const told = answer.body as { refused: string | null; player: Player };
      meet(told.player, order);
      if (!told.refused && mine === epoch) watch(sister!); // the state on show is that of the town she has left
      return told.refused;
    },
    /** The player is back, or the network is: reads at once, unless it has just been done. */
    look(): void { if (!hidden() && (failures || (hive !== 'none' && Date.now() - receivedAt > SOON))) { refresh(); if (player) readPlayer(); } },
    /** `replace`, here and below: the player knows that this phone will forget the hive it has. */
    async open(secret: string, replace = false): Promise<string | null> {
      const answer = await call('POST', 'session', { secret, replace });
      if (answer?.status !== 204) return codeOf(answer);
      opened(); // not waited for: the phone holds this hive now, even when its first read fails
      return null;
    },
    /** `town`: where her first bee is born. The number comes at once: the first state can take long. */
    async create(pseudo: string, town: string, replace = false): Promise<{ secret: string } | { error: string }> {
      const answer = await call('POST', 'hive', { pseudo, town, replace });
      if (answer?.status !== 201) return { error: codeOf(answer) };
      opened();
      return answer.body as { secret: string };
    },
    /** Opens the hive this browser turned out to hold. */
    reopen: opened,
    /** What waits for her by the road, by the last signal. */
    get glimmer() { return glimmer; },
    /** A signal of the player, `gestureAgo` milliseconds after the last gesture. Without an answer, what waited still does. */
    async presence(gestureAgo: number): Promise<void> {
      if (sister === null) return;
      const mine = epoch, answer = await call('POST', `bees/${sister}/presence`, { gestureAgo });
      if (answer?.status === 200 && mine === epoch) ({ glimmer } = answer.body as { glimmer: Glimmer | null });
    },
    /** Takes what waits for her, or gives the code of what went wrong. Asked once more when no answer comes: it can have been hers already, and that is no error. */
    async touch(id: number): Promise<Find | string> {
      const path = `bees/${sister}/finds/${id}`, ask = () => call('POST', path), answer = await ask() ?? await new Promise(done => setTimeout(done, SOON)).then(ask);
      if (answer && glimmer?.id === id) { glimmer = null; epoch++; }
      return answer?.status === 200 || answer?.status === 409 ? answer.body as Find : codeOf(answer);
    },
    /** Dresses her at once, and tells the server, one change after the other. Refused, the next state undresses her. */
    async wear(items: string[]): Promise<string | null> {
      const mine = hive === 'open' && state;
      if (!mine) return 'offline';
      const path = `bees/${sister}/outfit`;
      state = { ...mine, outfit: items }; held = ++sent; // a state asked before this one does not know it
      const answer = await (dressing = dressing.then(() => call('PUT', path, { items }))) as Answer | null;
      if (answer?.status === 204) return null;
      if (answer) refresh();
      return codeOf(answer);
    },
    /** All that the hive found, the first one first. */
    finds: () => read<Find[]>('finds'),
    /** The page has played this scene: it does not come back, even before the server knows. */
    saw(id: number): void {
      seen.add(id);
      if (player) player = { ...player, scenes: player.scenes.filter(scene => scene.id !== id) };
      tellSeen(id);
    },
    /** Hears the bee of the inn, then reads the player again: a card may have come. Gives what she had, or the code of what went wrong. */
    async talk(): Promise<{ gift: Gift | null } | string> {
      const mine = epoch, answer = await call('POST', `bees/${sister}/talk`);
      if (answer?.status !== 200) { if (answer) refresh(); return codeOf(answer); }
      if (state && mine === epoch) { state = { ...state, talk: 'told' }; held = ++sent; } // a state asked before does not know it
      await readPlayer();
      return answer.body as { gift: Gift | null };
    },
    /** The logbook of the bee, and the sheet of one of her stages; or the code of what went wrong. */
    log: () => read<LogLine[]>(`bees/${sister}/log`),
    sheet: (stage: number) => read<StageSheet>(`bees/${sister}/stages/${stage}`),
    /** The bees of every player, or the code of what went wrong. */
    flock: () => read<FlockMap>('map'),
    /** The number of the hive this browser holds. */
    async secret(): Promise<string | null> { return ((await call('GET', 'secret'))?.body as { secret?: string } | undefined)?.secret ?? null; },
  };
}
