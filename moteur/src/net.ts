// The only place that talks to the server. It keeps the last answer, and asks again when something may have changed.
import type { Find, Glimmer, LogLine, StageSheet, State } from '../../commun/api.ts';
import { MINUTE } from '../../commun/sun.ts';

export type Answer = { status: number; body: unknown };
/** Fails when no answer comes. */
export type Ask = (method: 'GET' | 'POST' | 'PUT', path: string, body?: object) => Promise<Answer>;

const PATIENCE = 15_000, SOON = 2000; // milliseconds: before a silent server is given up, and between two reads at least (choix de l'agent)

export const request: Ask = async (method, path, body) => {
  const response = await fetch(`/api/${path}`, { method, headers: body && { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body), signal: AbortSignal.timeout(PATIENCE) });
  return { status: response.status, body: response.status === 204 ? null : await response.json() }; // a page in place of JSON: there is no server behind it
};

/** Milliseconds until the state is worth reading again: a minute, or less when she lands or the sun rises or sets before. */
export function nextRead({ now, pace, flight: { phase }, forecast, sunrise, sunset }: State): number {
  const turns = phase === 'flying' ? [forecast.landsAt] : phase === 'resting' ? [sunrise, sunset] : [];
  return Math.max(SOON, Math.min(MINUTE, ...turns.filter(t => t > now).map(t => t - now + 1)) / pace);
}

export type Net = ReturnType<typeof createNet>;
/** `hidden`: nobody is looking at the page, so nothing is read. */
export function createNet(ask: Ask = request, hidden = () => document.hidden) {
  let state: State | null = null, receivedAt = 0, hive: 'unknown' | 'none' | 'open' = 'unknown', version: number | null = null, outdated: number | null = null;
  let glimmer: Glimmer | null = null, epoch = 0, dressing: Promise<unknown> = Promise.resolve(); // `epoch`: an answer about what waits for her counts only if it is still the same
  let failures = 0, sent = 0, held = 0, timer: ReturnType<typeof setTimeout> | undefined;

  /** Null when no answer came, or one that is not the game's. */
  async function call(...what: Parameters<Ask>): Promise<Answer | null> {
    try {
      const answer = await ask(...what);
      if (answer.status >= 500 || (answer.status === 404 && codeOf(answer) !== 'no-sheet')) throw new Error(`HTTP ${answer.status}`);
      failures = 0;
      return answer;
    } catch { failures++; plan(); return null; }
  }
  /** A hive has just opened: what was asked before is about another one, or none, and its answer will not count. */
  function opened(): Promise<string | null> {
    hive = 'open'; state = null; glimmer = null; epoch++; held = ++sent;
    return askState('GET', 'state').finally(plan); // not `refresh`: a read that left before may still be waiting
  }
  const codeOf = (answer: Answer | null): string => (answer ? (answer.body as { error?: string } | null)?.error ?? 'server' : 'offline');

  /** What a route gives, or the code of what went wrong. */
  async function read<T>(path: string): Promise<T | string> {
    const answer = await call('GET', path);
    return answer?.status === 200 ? answer.body as T : codeOf(answer);
  }

  /** The state that answers request number `order`. One that left before the last one kept is late: it says less. */
  function keep(news: State, order: number): void {
    if (order < held) return;
    held = order; hive = 'open';
    if (version !== null && news.lineVersion !== version) { outdated = news.lineVersion; return; }
    outdated = null; state = news; receivedAt = Date.now();
  }
  /** Asks for a state, and says what went wrong. A 409 brings the state too: someone was faster, and she is as she should be. */
  async function askState(method: 'GET' | 'POST', path: string, body?: object): Promise<string | null> {
    const order = ++sent, answer = await call(method, path, body);
    if (answer?.status === 200 || answer?.status === 409) { keep(answer.body as State, order); return null; }
    if (answer?.status === 401 && order >= held) { state = null; glimmer = null; epoch++; outdated = null; hive = 'none'; }
    return codeOf(answer);
  }
  function plan(): void {
    clearTimeout(timer);
    if (hive === 'none' && !failures) return; // nothing to read until a hive opens
    timer = setTimeout(() => { if (!hidden()) refresh(); }, failures ? Math.min(MINUTE, 1000 * 2 ** failures) : state ? nextRead(state) : MINUTE);
  }
  /** The same question, asked while the first one waits for its answer, is the first one. */
  const once = (method: 'GET' | 'POST', path: string) => {
    let running: Promise<string | null> | null = null;
    return (body?: object) => running ??= askState(method, path, body).finally(() => { running = null; plan(); });
  };
  const refresh = once('GET', 'state');

  return {
    /** The last answer, null before the first one. `receivedAt`: when it came, by the phone's clock. */
    get state() { return state; },
    get receivedAt() { return receivedAt; },
    /** `none`: this browser holds no valid cookie. */
    get hive() { return hive; },
    get offline() { return failures > 0; },
    /** The version of the line the server speaks of, when it is not the one of the page. */
    get outdated() { return outdated; },
    /** Says which line the page draws. */
    ride(lineVersion: number): void {
      version = lineVersion;
      outdated = state && state.lineVersion !== version ? state.lineVersion : null;
      if (outdated !== null) state = null;
    },
    /** The answers below give null, or the code of what went wrong. */
    refresh,
    /** Sends her to a village. Null too when she could not leave: the state says where she is. */
    depart: once('POST', 'depart'),
    sister: once('POST', 'sister'),
    out: once('POST', 'out'),
    /** The player is back, or the network is: reads at once, unless it has just been done. */
    look(): void { if (!hidden() && (failures || (hive !== 'none' && Date.now() - receivedAt > SOON))) refresh(); },
    async open(secret: string): Promise<string | null> {
      const answer = await call('POST', 'session', { secret });
      return answer?.status === 204 ? opened() : codeOf(answer);
    },
    /** `replace`: the player knows that this phone will forget the hive it has. The number comes at once: the first state can take long. */
    async create(pseudo: string, replace = false): Promise<{ secret: string } | { error: string }> {
      const answer = await call('POST', 'hive', { pseudo, replace });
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
      const mine = epoch, answer = await call('POST', 'presence', { gestureAgo });
      if (answer?.status === 200 && mine === epoch) ({ glimmer } = answer.body as { glimmer: Glimmer | null });
    },
    /** Takes what waits for her, or gives the code of what went wrong. Asked once more when no answer comes: it can have been hers already, and that is no error. */
    async touch(id: number): Promise<Find | string> {
      const ask = () => call('POST', `finds/${id}`), answer = await ask() ?? await new Promise(done => setTimeout(done, SOON)).then(ask);
      if (answer && glimmer?.id === id) { glimmer = null; epoch++; }
      return answer?.status === 200 || answer?.status === 409 ? answer.body as Find : codeOf(answer);
    },
    /** Dresses her at once, and tells the server, one change after the other. Refused, the next state undresses her. */
    async wear(items: string[]): Promise<string | null> {
      const mine = hive === 'open' && state;
      if (!mine) return 'offline';
      state = { ...mine, outfit: items }; held = ++sent; // a state asked before this one does not know it
      const answer = await (dressing = dressing.then(() => call('PUT', 'outfit', { items }))) as Answer | null;
      if (answer?.status === 204) return null;
      if (answer) refresh();
      return codeOf(answer);
    },
    /** All that the hive found, the first one first. */
    finds: () => read<Find[]>('finds'),
    /** The logbook of the bee, and the sheet of one of her stages; or the code of what went wrong. */
    log: () => read<LogLine[]>('log'),
    sheet: (stage: number) => read<StageSheet>(`stages/${stage}`),
    /** The number of the hive this browser holds. */
    async secret(): Promise<string | null> { return ((await call('GET', 'secret'))?.body as { secret?: string } | undefined)?.secret ?? null; },
  };
}
