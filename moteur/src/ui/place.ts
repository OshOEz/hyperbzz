// Where a player is born: the open town closest to her, or the one she picks. Her position is compared here, then forgotten: nothing keeps it, sends it or writes it down.
import { t, type Texts } from '../../../commun/i18n.ts';
import { nearestTown, type Town } from '../../../commun/towns.ts';
import { daysFrom } from '../journeys.ts';
import { adder } from './birth.ts';

/** referentiel/france.json: closed rings of longitudes and latitudes, the mainland and Corsica. */
export type Outline = [number, number][][];
const PATIENCE = 10_000; // milliseconds
const COAST = 0.03; // degrees, some 3 km: the outline is simplified, and a harbour can fall beside it

export function isInFrance(outline: Outline, lon: number, lat: number): boolean {
  const inside = (x: number, y: number) => outline.some(ring => ring.reduce((odd, [x1, y1], i) => { const [x2, y2] = ring[(i + 1) % ring.length]; return (y1 > y) !== (y2 > y) && x < x1 + (y - y1) * (x2 - x1) / (y2 - y1) ? !odd : odd; }, false));
  return [[0, 0], [COAST, 0], [-COAST, 0], [0, COAST], [0, -COAST]].some(([x, y]) => inside(lon + x, lat + y));
}

/** `outline`: asked for with the position, never before. `picked`: a town has just been chosen. `show` opens the list. `town`: an id, '' as long as none is chosen. */
export function createPlace(texts: Texts, towns: Town[], outline: () => Promise<Outline>, picked = () => {}): { box: HTMLElement; readonly town: string; show(): void } {
  const box = document.createElement('fieldset'), add = adder(box), say = (key: string, values?: Record<string, string>) => t(texts, `town.${key}`, values), open = towns.filter(town => town.open).toSorted((a, b) => a.name.localeCompare(b.name, 'fr'));
  add('legend', say('label'));
  const locate = add('button', say('locate')), byHand = add('button', say('choose')), list = add('select'), said = add('p', open.length === 1 ? say('only', { town: open[0].name }) : '');
  add('small', say('private'));
  locate.type = byHand.type = 'button'; // or Enter in the pseudo would press the first one
  byHand.className = 'plain'; list.hidden = true; list.ariaLabel = say('label'); said.setAttribute('role', 'status');
  const option = adder(list);
  if (open.length > 1) option('option', say('pick')).value = '';
  for (const { id, name } of open) option('option', [name, daysFrom(texts, id)].filter(Boolean).join(', ')).value = id;
  list.value = open.length === 1 ? open[0].id : '';

  let chosen = false; // by hand: a position that comes late does not change it
  list.onchange = () => { chosen = true; said.textContent = ''; picked(); };
  const show = () => { list.hidden = false; byHand.hidden = true; };
  const end = (sentence: string) => { locate.ariaBusy = 'false'; if (!chosen) said.textContent = sentence; show(); };
  byHand.onclick = () => { show(); list.focus(); };
  locate.onclick = () => {
    if (locate.ariaBusy === 'true') return;
    chosen = false;
    if (!navigator.geolocation) { end(say('refused')); return; }
    locate.ariaBusy = 'true'; said.textContent = say('wait');
    const slow = setTimeout(() => end(say('slow')), PATIENCE), france = outline(); // the clock of the browser starts once she has answered it: ours does not wait
    const none = (key: string) => { clearTimeout(slow); end(say(key)); };
    france.catch(() => {}); // told below, if a position comes
    navigator.geolocation.getCurrentPosition(async ({ coords: { longitude, latitude } }) => {
      try {
        if (!isInFrance(await france, longitude, latitude)) { none('abroad'); return; }
        clearTimeout(slow);
        const { id, name } = nearestTown(open, longitude, latitude);
        if (!chosen) list.value = id;
        end(say('found', { town: name })); picked();
      } catch { none('refused'); }
    }, ({ code }) => none(code === 3 ? 'slow' : 'refused'), { timeout: PATIENCE });
  };
  return { box, get town() { return list.hidden ? '' : list.value; }, show };
}
