// How the maintainer's panel says things: its keys of traductions/, dates in France, durations, weights.
import { t, type Texts } from '../../../commun/i18n.ts';
import { DAY, HOUR } from '../../../commun/sun.ts';
import { clock, duration, type Language } from '../ui/format.ts';
import { make } from './draw.ts';

export type Words = ReturnType<typeof createWords>;
export function createWords(texts: Texts, lang: Language) {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `admin.${key}`, values);
  const day = new Intl.DateTimeFormat(lang, { timeZone: 'Europe/Paris', day: 'numeric', month: 'short' }), whole = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 });
  const lasted = (ms: number) => (ms < DAY ? duration(ms) : say('days', { days: Math.floor(ms / DAY), hours: Math.floor(ms % DAY / HOUR) }));
  return {
    texts, lang, say, lasted,
    day: (at: number) => day.format(at),
    when: (at: number) => `${day.format(at)}, ${clock(at, lang).replaceAll(' ', '\u00a0')}`,
    ago: (ms: number) => say('ago', { time: lasted(ms) }),
    figure: (n: number) => whole.format(n),
    weight(bytes: number): string { const small = bytes < 1e6; return new Intl.NumberFormat(lang, { style: 'unit', unit: small ? 'kilobyte' : 'megabyte', maximumFractionDigits: small || bytes >= 1e7 ? 0 : 1 }).format(bytes / (small ? 1e3 : 1e6)); },
    /** The words of a list of facts, in place of the old ones: [what, value]. */
    facts(list: HTMLElement, rows: [string, string][]): void { list.replaceChildren(); for (const [name, value] of rows) { const row = make(list, 'div'); make(row, 'dt', name); make(row, 'dd', value); } },
  };
}
