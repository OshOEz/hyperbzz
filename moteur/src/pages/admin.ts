// The maintainer's panel: is the game alive, and what happens in it. It reads, and has a copy of the database made.
import type { AdminReport } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Place } from '../../../commun/line.ts';
import type { Network } from '../../../commun/network.ts';
import { DAY, HOUR, MINUTE } from '../../../commun/sun.ts';
import { request, type Answer, type Ask } from '../net.ts';
import { wrong } from '../ui/birth.ts';
import { clock, duration, type Language } from '../ui/format.ts';
import { make } from './draw.ts';
import { drawNetwork } from './network.ts';

const TOWN = 20_000, APART = 15_000; // inhabitants, and metres between two names: closer, they would be written one over the other (choix de l'agent)
/** The towns where the line passes, and its last commune. */
export function stopsOf(places: Place[]): Place[] {
  const communes = places.filter(({ kind }) => kind === 'commune'), last = communes.reduce<Place | undefined>((far, place) => (far && far.at > place.at ? far : place), undefined), stops: Place[] = [];
  for (const place of communes) if (place.population! >= TOWN && place.at - (stops.at(-1)?.at ?? -APART) >= APART && place.name !== last!.name) stops.push(place);
  return last ? [...stops, last] : [];
}

/** What the page draws and does not ask the server for. `network`: null when it could not be read. `france`: its outline, closed rings of longitudes and latitudes. */
export type Ground = { places: Place[]; network: Network | null; france: [number, number][][] };

/** `look`: to call when the page is seen again. `hidden`: nobody looks at it, so nothing is read. */
export function createPanel(texts: Texts, lang: Language, { network, france }: Ground, ask: Ask = request, hidden = () => document.hidden): { panel: HTMLElement; look(): void } {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `admin.${key}`, values);
  const date = new Intl.DateTimeFormat(lang, { timeZone: 'Europe/Paris', day: 'numeric', month: 'short' });
  const when = (at: number) => `${date.format(at)}, ${clock(at, lang)}`;
  const lasted = (ms: number) => (ms < DAY ? duration(ms) : say('days', { days: Math.floor(ms / DAY), hours: Math.floor(ms % DAY / HOUR) }));
  const size = (bytes: number) => { const [unit, by] = bytes < 1e6 ? ['kilobyte', 1e3] : ['megabyte', 1e6]; return new Intl.NumberFormat(lang, { style: 'unit', unit: unit as string, maximumFractionDigits: by === 1e3 ? 0 : 1 }).format(bytes / Number(by)); };

  const panel = document.createElement('main');
  panel.className = 'admin';
  make(panel, 'h1', say('title'));
  const news = make(panel, 'p', '', 'news'), content = make(panel, 'div');
  news.setAttribute('role', 'status');
  let timer: ReturnType<typeof setTimeout> | undefined, readAt = 0, turn = 0, show: ((report: AdminReport) => void) | null = null;

  /** Null when no answer came. */
  const call = (...what: Parameters<Ask>): Promise<Answer | null> => ask(...what).catch(() => null);
  const codeOf = (answer: Answer | null): string => (answer ? (answer.body as { error?: string } | null)?.error ?? 'server' : 'offline');

  async function refresh(): Promise<void> {
    clearTimeout(timer);
    const mine = ++turn, answer = await call('GET', 'admin/report');
    if (mine !== turn) return; // the session was closed meanwhile, or a later question is on its way
    if (answer?.status === 401) { askKey(); return; }
    readAt = Date.now();
    timer = setTimeout(() => { if (!hidden()) refresh(); }, MINUTE); // hidden: `look` starts again
    if (answer?.status !== 200) { news.textContent = wrong(texts, codeOf(answer)); return; }
    news.textContent = '';
    show ??= openBoard();
    show(answer.body as AdminReport);
  }

  /** Runs once until its answer comes, whatever the number of touches. */
  async function once(button: HTMLElement, act: () => Promise<void>): Promise<void> {
    if (button.ariaBusy === 'true') return;
    button.ariaBusy = 'true';
    await act();
    button.ariaBusy = 'false';
  }

  function askKey(): void {
    turn++; clearTimeout(timer); show = null; news.textContent = '';
    content.replaceChildren();
    const form = make(content, 'form'), label = make(form, 'label', say('key')), input = label.appendChild(document.createElement('input')), go = make(form, 'button', say('signIn'), 'go'), error = make(form, 'p');
    Object.assign(input, { type: 'password', required: true, autocomplete: 'current-password' });
    error.setAttribute('role', 'alert');
    form.onsubmit = event => {
      event.preventDefault();
      once(go, async () => {
        const key = input.value;
        input.value = ''; error.textContent = '';
        const answer = await call('POST', 'admin/session', { key });
        if (answer?.status === 204) await refresh(); else error.textContent = wrong(texts, codeOf(answer));
      });
    };
  }

  /** The sections, empty. Gives what fills them: only their content changes each minute, so a finger or a focus on a button stays there. */
  function openBoard(): (report: AdminReport) => void {
    content.replaceChildren();
    const section = (key: string) => { const box = make(content, 'section'); make(box, 'h2', say(key)); return box; };
    const server = section('server'), serverFacts = make(server, 'dl');
    const hives = section('hives'), hiveFacts = make(hives, 'dl'), recent = make(hives, 'ul');
    const roads = section('network');
    if (network) roads.append(...Object.values(drawNetwork(texts, lang, network, france))); else make(roads, 'p', say('networkMissing'));
    const journal = section('journal'), entries = make(journal, 'ol');
    const leave = make(content, 'button', say('signOut'));
    make(journal, 'p', say('journalNote'));

    leave.onclick = () => once(leave, async () => {
      const answer = await call('POST', 'admin/logout');
      if (answer?.status === 204 || answer?.status === 401) askKey(); else news.textContent = wrong(texts, codeOf(answer)); // the session is still open: never say otherwise
    });

    const facts = (list: HTMLElement, rows: [string, string][]) => { list.replaceChildren(); for (const [key, value] of rows) { make(list, 'dt', say(key)); make(list, 'dd', value); } };
    return ({ now, server: s, counts, bees }) => {
      const ago = (at: number) => say('ago', { time: lasted(now - at) });
      facts(serverFacts, [
        ['now', when(now)], ['started', `${when(s.startedAt)} (${ago(s.startedAt)})`], ['build', s.build ?? say('noBuild')], ['lineVersion', String(s.lineVersion)], ['size', size(s.size)],
        ['weather', s.weather.failingSince !== null ? say('weatherFails', { at: when(s.weather.failingSince) }) : s.weather.readAt === null ? say('weatherNever') : say('weatherRead', { ago: ago(s.weather.readAt) })],
        ['wrongKeys', String(s.wrongKeys)],
      ]);
      facts(hiveFacts, (['total', 'today', 'week', 'flying', 'arrived'] as const).map(key => [key, String(counts[key])]));
      recent.replaceChildren();
      for (const { pseudo, sister, status, s: at, seenAt, flown } of bees) {
        const row = make(recent, 'li');
        make(row, 'strong', sister > 1 ? say('sister', { pseudo, sister }) : pseudo);
        make(row, 'span', say('place', { status: say(`one.${status}`), km: Math.floor(at / 1000), age: say(flown ? 'flownSince' : 'born', { time: lasted(now - seenAt) }) }));
      }
      entries.replaceChildren();
      for (const { t: at, text } of [...s.log].reverse()) { const row = make(entries, 'li'); make(row, 'time', when(at)); make(row, 'span', text); }
    };
  }

  refresh();
  return { panel, look() { if (show && !hidden() && Date.now() - readAt >= MINUTE) refresh(); } };
}
