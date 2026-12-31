// The page of the animations: the way out of the tube and the way back, at one village of each kind, by day or by night, each in its six versions. A trial page: nothing of it is kept.
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import type { ExitVersion } from '../acts/act.ts';
import { exitOf } from '../acts/exit.ts';
import { PULL, joinOf } from '../acts/join.ts';
import { createPlayer } from '../acts/play.ts';
import { JULY, type Director } from '../bench.ts';
import type { Moment, View } from '../scene/scene.ts';
import { BEFORE, haltOf, perchOn } from '../scene/station.ts';
import { HIVE, writeText } from '../ui/nectar.ts';

const SHOWN = ['lyon', 'loriol', 'merindol', 'manosque', 'valence', 'villelaure', 'vienne', 'cavaillon']; // one of each kind; the others by the address (choix de l'agent)
const HOURS = { day: Date.UTC(2026, 5, 21, 8), night: Date.UTC(2026, 5, 21, 22) };
/** What the address may say, and the key of its words: `&heure=nuit&version=courte&acte=retour`. */
const ADDRESS = {
  hour: { jour: 'day', nuit: 'night' }, version: { longue: 'long', clin: 'wink', courte: 'short', eclair: 'quick', premiere: 'first', calme: 'calm' }, act: { sortie: 'exit', retour: 'join' },
} as const;

export function createActs(texts: Texts, line: Line, villages: Village[], sites: Sites, query: URLSearchParams): Director & { view(): View } {
  const asked = <T extends string>(name: string, known: Record<string, T>, usual: T): T => { const word = query.get(name) ?? ''; return Object.hasOwn(known, word) ? known[word] : usual; };
  const chosen = {
    village: villages.find(({ id }) => id === query.get('village')) ?? villages[0],
    hour: asked<keyof typeof HOURS>('heure', ADDRESS.hour, 'day'), version: asked<ExitVersion>('version', ADDRESS.version, matchMedia('(prefers-reduced-motion: reduce)').matches ? 'calm' : 'long'), act: asked<'exit' | 'join'>('acte', ADDRESS.act, 'exit'),
  };
  const speed = Number(query.get('vitesse')) || 25, player = createPlayer(texts); // km/h
  let now = 0, flown = 0, cost = [0, 0];

  const page = document.createElement('section'), title = page.appendChild(document.createElement('h1'));
  page.id = 'acts'; title.className = 'unseen';
  title.textContent = t(texts, 'acts.title');
  const marks: (() => void)[] = [];
  const replay = (from?: HTMLElement) => {
    const { village, version } = chosen, { s, site, kind, perch } = haltOf(village, sites), ledge = perch && perchOn(line, s, perch), back = version === 'first' ? 'short' : version, act = chosen.act === 'exit' ? { cues: exitOf(version, site, kind, ledge), pull: 0 } : { cues: joinOf(back, site, kind, ledge), pull: PULL[back] };
    now = HOURS[chosen.hour]; flown = 0; cost = [0, 0];
    for (const mark of marks) mark();
    player.start({ ...act, stills: version === 'calm', dark: chosen.hour === 'night' }, village.name, () => from?.focus()); // the act hid it
  };
  const button = (row: HTMLElement, text: string, choose: () => void) => {
    const made = row.appendChild(document.createElement('button'));
    made.type = 'button'; writeText(made, text);
    made.onclick = () => { choose(); replay(made); };
    return made;
  };
  const row = <T>(key: string, choices: [string, T][], now: () => T, choose: (value: T) => void) => {
    const group = page.appendChild(document.createElement('div'));
    group.setAttribute('role', 'group'); group.setAttribute('aria-label', t(texts, `acts.${key}`));
    for (const [text, value] of choices) { const made = button(group, text, () => choose(value)); marks.push(() => made.setAttribute('aria-pressed', String(now() === value))); }
  };
  const named = <T extends string>(keys: T[]) => keys.map((key): [string, T] => [t(texts, `acts.${key}`), key]);
  row('village', SHOWN.flatMap(shown => villages.find(({ id }) => id === shown) ?? []).map((village): [string, Village] => [HIVE + village.name, village]), () => chosen.village, village => { chosen.village = village; });
  row('hour', named(Object.values(ADDRESS.hour)), () => chosen.hour, hour => { chosen.hour = hour; });
  row('version', named(Object.values(ADDRESS.version)), () => chosen.version, version => { chosen.version = version; });
  const plays = page.appendChild(document.createElement('div'));
  plays.className = 'plays';
  for (const [text, act] of named(Object.values(ADDRESS.act))) button(plays, text, () => { chosen.act = act; });
  document.body.append(page, player.veil, player.box);
  replay();

  return {
    view: () => 'vision-tube',
    next(seconds) {
      const step = Math.min(seconds, 1), station = haltOf(chosen.village, sites), { s } = station, leaves = chosen.act === 'join';
      now += step * 1000;
      if (leaves && (!player.on || player.at)) flown += speed / 3.6 * step; // she does not fly while the act waits for its landscape
      const moment: Moment = { s: Math.min(line.length, s + flown), t: now, weather: JULY, station, ...(leaves ? { speed } : { rest: chosen.hour === 'day' ? 'coffee' : 'sleep' }) };
      const picture = player.next(seconds, flown - BEFORE);
      document.body.dataset.at = picture ? player.at.toFixed(2) : ''; // outils/capture-animations.mjs waits for it
      if (picture) return { ...moment, ...picture };
      if (leaves) delete moment.station; // it stays behind her
      return player.back() ? { ...moment, cut: true } : moment;
    },
    drawn(scene, _, { triangles, drawCalls }) {
      if (!player.on) return;
      player.drawn(scene.pending);
      if (!player.at) return; // its landscape is still coming
      cost = [Math.max(cost[0], triangles), Math.max(cost[1], drawCalls)];
      document.body.dataset.cost = cost.join(' ');
    },
  };
}
