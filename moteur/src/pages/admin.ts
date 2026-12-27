// The maintainer's panel: its key, its three views, and the report they read each minute. It only reads.
import type { AdminReport, BeeDetail } from '../../../commun/api.ts';
import type { Texts } from '../../../commun/i18n.ts';
import { MINUTE } from '../../../commun/sun.ts';
import { request, type Answer, type Ask } from '../net.ts';
import { wrong } from '../ui/birth.ts';
import type { Language } from '../ui/format.ts';
import { createBees, type Ground } from './bees.ts';
import { make } from './draw.ts';
import { drawNetwork } from './network.ts';
import { createWords } from './words.ts';

type View = { view: HTMLElement; show(report: AdminReport): void };
/** The views, by their address. */
const VIEWS = [['abeilles', 'bees'], ['cartographie', 'coverage'], ['serveur', 'server']] as const;

/** `look`: to call when the page is seen again. `hidden`: nobody looks at it, so nothing is read. */
export function createPanel(texts: Texts, lang: Language, ground: Ground, ask: Ask = request, hidden = () => document.hidden): { panel: HTMLElement; look(): void } {
  const words = createWords(texts, lang), { say } = words, panel = document.createElement('main');
  panel.className = 'admin';
  const top = make(panel, 'header'), news = make(panel, 'p', '', 'news'), content = make(panel, 'div', '', 'content');
  make(top, 'h1', say('title'));
  news.setAttribute('role', 'status');
  let timer: ReturnType<typeof setTimeout> | undefined, readAt = 0, turn = 0, show: ((report: AdminReport) => void) | null = null;

  /** Null when no answer came. */
  const call = (...what: Parameters<Ask>): Promise<Answer | null> => ask(...what).catch(() => null);
  const codeOf = (answer: Answer | null): string => (answer ? (answer.body as { error?: string } | null)?.error ?? 'server' : 'offline');
  /** What a route gives, or the code of what went wrong. A session that is over asks for the key. */
  async function read<T>(path: string): Promise<T | string> {
    const mine = turn, answer = await call('GET', path);
    if (answer?.status === 200) return answer.body as T;
    if (answer?.status === 401 && mine === turn) askKey();
    return codeOf(answer);
  }

  async function refresh(): Promise<void> {
    clearTimeout(timer);
    const mine = ++turn, report = await read<AdminReport>('admin/report');
    if (mine !== turn) return; // the session was closed meanwhile, or a later question is on its way
    readAt = Date.now();
    timer = setTimeout(() => { if (!hidden()) refresh(); }, MINUTE); // hidden: `look` starts again
    news.textContent = typeof report === 'string' ? wrong(texts, report) : '';
    if (typeof report === 'string') return;
    show ??= openBoard();
    show(report);
  }

  /** Runs once until its answer comes, whatever the number of touches. */
  async function once(button: HTMLElement, act: () => Promise<void>): Promise<void> {
    if (button.ariaBusy === 'true') return;
    button.ariaBusy = 'true';
    await act();
    button.ariaBusy = 'false';
  }

  let turnTo: () => void = () => {}, tabsOf: HTMLElement | null = null; // not a `nav`: style.css pins those of the game to a corner
  addEventListener('hashchange', () => turnTo());

  function askKey(): void {
    turn++; clearTimeout(timer); show = null; turnTo = () => {}; news.textContent = '';
    tabsOf?.remove(); content.replaceChildren();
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

  /** The three views, one shown at a time: the one that the address names, or the first. Gives what fills them. */
  function openBoard(): (report: AdminReport) => void {
    content.replaceChildren();
    const nav = tabsOf = make(top, 'div', '', 'tabs'), views: Record<(typeof VIEWS)[number][1], View> = {
      bees: createBees(words, ground, id => read<BeeDetail>(`admin/bees/${id}`)),
      coverage: roads(),
      server: health(),
    };
    nav.setAttribute('role', 'navigation'); nav.ariaLabel = say('tabs');
    const tabs = VIEWS.map(([address, name]) => {
      const link = make(nav, 'a', say(`tab.${name}`)), { view } = views[name];
      link.href = `#${address}`; view.ariaLabel = say(`tab.${name}`); view.setAttribute('role', 'region');
      content.append(view);
      return { address, link, view };
    });
    turnTo = () => {
      const now = tabs.find(({ address }) => location.hash === `#${address}`) ?? tabs[0];
      for (const tab of tabs) { tab.view.hidden = tab !== now; tab.link.setAttribute('aria-current', tab === now ? 'page' : 'false'); }
    };
    turnTo();
    return report => { for (const { show } of Object.values(views)) show(report); };
  }

  function roads(): View {
    const view = document.createElement('div');
    if (ground.network) view.append(...Object.values(drawNetwork(texts, lang, ground.network, ground.france))); else make(view, 'p', say('networkMissing'));
    return { view, show() {} };
  }

  function health(): View {
    const view = document.createElement('div'), facts = make(view, 'dl'), entries = make(view, 'ol'), leave = make(view, 'button', say('signOut'));
    leave.onclick = () => once(leave, signOut);
    return { view, show({ now, server: s }) {
      const ago = (at: number) => words.ago(now - at);
      words.facts(facts, [
        [say('started'), `${words.when(s.startedAt)} (${ago(s.startedAt)})`], [say('build'), s.build ?? say('noBuild')], [say('lineVersion'), String(s.lineVersion)], [say('size'), words.weight(s.size)],
        [say('weather'), s.weather.failingSince !== null ? say('weatherFails', { at: words.when(s.weather.failingSince) }) : s.weather.readAt === null ? say('weatherNever') : say('weatherRead', { ago: ago(s.weather.readAt) })],
        [say('wrongKeys'), String(s.wrongKeys)],
      ]);
      entries.replaceChildren();
      for (const { t: at, text } of [...s.log].reverse()) { const row = make(entries, 'li'); make(row, 'time', words.when(at)); make(row, 'span', text); }
    } };
  }
  async function signOut(): Promise<void> {
    const answer = await call('POST', 'admin/logout');
    if (answer?.status === 204 || answer?.status === 401) askKey(); else news.textContent = wrong(texts, codeOf(answer)); // the session is still open: never say otherwise
  }

  refresh();
  return { panel, look() { if (show && !hidden() && Date.now() - readAt >= MINUTE) refresh(); } };
}
