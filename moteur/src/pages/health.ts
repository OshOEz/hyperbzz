// « Le serveur »: is it well, what happened in thirty days, and its last lines.
import type { AdminReport, DayCount } from '../../../commun/api.ts';
import { HOUR } from '../../../commun/sun.ts';
import { make } from './draw.ts';
import type { Words } from './words.ts';

const OLD = 4 * HOUR; // a weather read before that, while a bee flies: the server reads it again every three hours, for the bees in flight only
export type Sign = { name: string; value: string; note: string; alert: boolean };
/** The cards of health. One in alert says why in its note. */
export function signsOf({ say, when, ago, lasted, weight }: Words, { now, server: { build, startedAt, size, weather: { readAt, failingSince }, wrongKeys, lineVersion }, counts: { flying } }: Pick<AdminReport, 'now' | 'server' | 'counts'>): Sign[] {
  const sign = (name: string, value: string, note: string, alert = false): Sign => ({ name: say(name), value, note, alert }), read = readAt === null ? say('weatherNever') : ago(now - readAt), late = flying > 0 && (readAt === null || now - readAt > OLD);
  return [
    build ? sign('build', build.split('-').at(-1)!.slice(0, 7), say('buildSince', { at: when(startedAt) })) : sign('build', say('unknownBuild'), say('noBuild'), true),
    sign('started', lasted(now - startedAt), say('startedNote', { at: when(startedAt) })),
    sign('size', weight(size), say('sizeNote')),
    sign('weather', read, failingSince !== null ? say('weatherFails', { at: when(failingSince) }) : readAt === null ? say('weatherNeverNote') : late ? say('weatherOld') : say('weatherNote'), late),
    sign('wrongKeys', String(wrongKeys), say(wrongKeys ? 'keysNote' : 'keysNone'), wrongKeys > 0),
    sign('lineVersion', String(lineVersion), say('lineNote')),
  ];
}

export function createHealth(words: Words, signOut: (button: HTMLElement) => void) {
  const { say, when, figure } = words, view = document.createElement('div'), cards = make(view, 'dl', '', 'signs'), charts = make(view, 'div', '', 'charts');
  view.className = 'view';
  const chart = (key: string, name: string) => {
    const box = make(charts, 'section'); make(box, 'h3', say(key));
    const total = make(box, 'p', '', 'total'), bars = make(box, 'ol', '', 'bars');
    make(box, 'p', say(`${key}Note`), 'note');
    return (days: DayCount[]) => {
      const most = Math.max(1, ...days.map(({ count }) => count));
      total.textContent = say('daysTotal', { count: figure(days.reduce((sum, { count }) => sum + count, 0)) });
      bars.replaceChildren();
      days.forEach(({ day, count }, i) => {
        const row = make(bars, 'li', '', (days.length - 1 - i) % 7 ? '' : 'told'); // a date under one bar a week, today's among them
        make(row, 'span', words.day(Date.parse(`${day}T12:00Z`)), 'date'); make(row, 'b', count ? figure(count) : '');
        make(row, 'i', '', name).style.height = `${Number((count / most * 100).toFixed(1))}%`;
      });
    };
  };
  const births = chart('births', 'born'), arrivals = chart('arrivals', 'reached');

  const journal = make(view, 'section', '', 'journal'); make(journal, 'h3', say('journal'));
  const label = make(journal, 'label', say('filterLog')), field = label.appendChild(document.createElement('input')), none = make(journal, 'p'), entries = make(journal, 'ol', '', 'log');
  make(journal, 'p', say('journalNote'), 'note');
  field.type = 'search'; field.addEventListener('input', write); none.setAttribute('role', 'status');
  const leave = make(view, 'button', say('signOut'), 'leave');
  leave.type = 'button'; leave.onclick = () => signOut(leave);

  let log: AdminReport['server']['log'] = [];
  function write(): void {
    const kept = log.filter(({ text }) => text.toLowerCase().includes(field.value.trim().toLowerCase())).reverse();
    none.textContent = kept.length ? '' : say('noLine');
    entries.replaceChildren();
    for (const { t, text, error } of kept) { const row = make(entries, 'li', '', error ? 'error' : ''); make(row, 'time', when(t)); if (error) make(row, 'b', say('fault')); make(row, 'span', text); }
  }
  return {
    view,
    show(report: AdminReport): void {
      cards.replaceChildren();
      for (const { name, value, note, alert } of signsOf(words, report)) { const card = make(cards, 'div', '', alert ? 'alert' : ''); make(card, 'dt', name); make(card, 'dd', value, 'figure'); make(card, 'dd', note); }
      births(report.births); arrivals(report.arrivals);
      ({ log } = report.server); write();
    },
  };
}
