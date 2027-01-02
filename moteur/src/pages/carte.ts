// The page of the villages, `?page=carte`: each one is a link to the free flight around it. Neither the engine nor a tile is loaded here.
import type { Halt } from '../../../commun/country.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { createCountry, type readCountry } from '../ui/country.ts';
import { make } from './draw.ts';

/** The trial page of the free flight, around this village: `aroundVillage` finds it. `de`: where its way back leads. */
export const flightTo = ({ id, line }: Pick<Halt, 'id' | 'line'>): string => `./?${new URLSearchParams({ page: 'plateau', ligne: line, village: id, de: 'carte' })}`;
export const MAP = './?page=carte';

export function createMapPage(texts: Texts, lang: string, files: Awaited<ReturnType<typeof readCountry>>): HTMLElement {
  const page = document.createElement('main'), head = make(page, 'header'), title = t(texts, 'free.title'), { stage } = createCountry(texts, title, files, { link: flightTo });
  page.className = 'villages';
  make(head, 'h1', title); make(head, 'p', t(texts, 'country.villages', { count: files.country.halts.length.toLocaleString(lang) }));
  page.append(stage);
  return page;
}
