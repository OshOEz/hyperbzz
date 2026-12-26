// The game itself: the journey the server tells, drawn and written as it stands at each picture.
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line, Place } from '../../../commun/line.ts';
import { DAY, MINUTE, sunTimes } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import type { Director } from '../bench.ts';
import { liveS, stateAt } from '../live.ts';
import { createNet } from '../net.ts';
import { readData, type View } from '../scene/scene.ts';
import { createArrival } from '../ui/arrival.ts';
import { createBirth, writeNumber, wrong } from '../ui/birth.ts';
import { createBulletin } from '../ui/bulletin.ts';
import { createButtons } from '../ui/buttons.ts';
import { createCredits, createSheet } from '../ui/credits.ts';
import { createDeck } from '../ui/deck.ts';
import { clock, type Language } from '../ui/format.ts';
import { createMoment, emptyCups, momentAction, nextSunrise, type MomentAction } from '../ui/moment.ts';

const LINE = 'lignes/lyon-valensole';
/** What the page shows for each thing to do: style.css reads it on the body. */
const SCREENS: Partial<Record<MomentAction, string>> = { wake: 'waiting', sister: 'arrived' };

export async function openGame(texts: Texts): Promise<{ line: Line; director: Director & { view(): View } }> {
  const net = createNet(), lang = document.documentElement.lang as Language, say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  await net.refresh(); // it says which version of the line to load
  const [line, places] = await Promise.all([readData<Line>(`${LINE}/ligne.json`, net.state ? String(net.state.lineVersion) : undefined), readData<Place[]>(`${LINE}/lieux.json`)]);
  net.ride(line.version);
  document.addEventListener('visibilitychange', net.look);
  addEventListener('online', net.look);

  const { lon, lat } = line.points[0], hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0');
  /** The next sunrise in Lyon, null by day: a bee that is born now would sleep until then. */
  const sleepsUntil = (): number | null => { const now = Date.now(), { sunrise, sunset } = sunTimes(lon, lat, now); return now < sunrise ? sunrise : now > sunset ? sunTimes(lon, lat, now + DAY).sunrise : null; };

  const deck = createDeck(texts, lang, line, places), buttons = createButtons(texts, createCredits(texts)), sheet = createSheet(texts);
  const read = (write: (body: HTMLElement) => void) => { sheet.body.replaceChildren(); write(sheet.body); sheet.open(); };
  const birth = createBirth(texts, net, () => { const { state } = net, at = state ? (momentAction(state) === 'sleep' ? nextSunrise(line, state) : null) : sleepsUntil(); return at === null ? null : hour(at); });
  const bulletin = createBulletin(texts, lang, line, async () => {
    const secret = await net.secret();
    if (secret) read(body => writeNumber(texts, body, secret)); else trouble = 'offline';
  });
  const arrival = createArrival(texts, lang, line);

  let action: MomentAction | null = null, busy = false, trouble: string | null = null, renewed = 0;
  const send = async (what: () => Promise<string | null>) => { if (busy) return; busy = true; trouble = await what(); busy = false; action = null; }; // what the button said is done: it waits for the next picture
  const moment = createMoment(() => {
    if (action === 'wake') send(net.wake);
    else if (action === 'sister') send(net.sister);
    else if (action === 'vision') buttons.toggle();
    else if (action === 'sleep') read(body => { body.appendChild(document.createElement('p')).textContent = say('moment.asleep', { time: hour(nextSunrise(line, now()!)) }); });
  });
  const news = Object.assign(document.createElement('p'), { id: 'news', hidden: true });
  news.setAttribute('role', 'status');
  deck.band.after(news, moment.bar);
  document.querySelector('nav')!.before(bulletin.panel, arrival.panel, birth.panel);

  /** The last answer of the server, as it stands now. */
  const now = () => net.state && stateAt(net.state, net.receivedAt, Date.now(), line);

  /** The server speaks of another line: the page opens again as soon as that one can be read, and shows nothing of it before. */
  async function renew(version: number): Promise<void> {
    if (Date.now() - renewed < MINUTE) return;
    renewed = Date.now();
    try { if ((await readData<Line>(`${LINE}/ligne.json`, String(version))).version === version) location.reload(); } catch { /* it is being published: again in a minute */ }
  }

  function tell(): void {
    if (!net.offline && trouble === 'offline') trouble = null; // the last read went through
    const text = net.outdated !== null ? say('news.line') : net.offline ? (net.state ? say('news.offlineSince', { time: hour(net.state.now) }) : say('news.offline')) : trouble && net.hive !== 'none' ? wrong(texts, trouble) : '';
    if (news.textContent !== text) { news.textContent = text; news.hidden = !text; }
  }

  return {
    line,
    director: {
      view: () => buttons.view,
      next() {
        const state = now(), localNow = Date.now(), born = birth.update();
        if (net.outdated !== null) renew(net.outdated);
        tell();
        action = state && !born ? momentAction(state) : null;
        document.body.dataset.game = born ? 'birth' : action ? SCREENS[action] ?? 'deck' : 'none';
        if (!state) { // nobody yet: she who will be born, where she will be
          moment.show('', false);
          return { s: 0, t: localNow, weather: CALM, rest: sleepsUntil() ? 'sleep' : 'coffee' };
        }
        const { flight, weather, speed, forecast, sunrise } = state, reading = { serverNow: state.now, receivedAt: localNow, flight, speed, landsAt: forecast.landsAt };
        deck.show(reading, { weather, stagesLeft: forecast.stagesLeft }, localNow);
        if (action === 'wake') bulletin.show(state);
        if (action === 'sister') arrival.show(state);
        moment.show(!action || (action === 'vision' && buttons.view !== 'tunnel') ? '' : action === 'wake' && !flight.stage ? say('moment.takeoff') : say(`moment.${action}`, action === 'sleep' ? { time: hour(nextSunrise(line, state)) } : {}), busy);
        const waits = momentAction(state);
        return {
          s: liveS(reading, localNow, line), t: state.now, weather, speed,
          air: state.pace === 1 ? undefined : localNow, // in a trial the clouds would race
          rest: flight.phase === 'flying' ? undefined : flight.phase === 'arrived' ? 'arrived' : waits === 'wake' ? 'coffee' : 'sleep',
          cups: flight.stage && waits === 'wake' ? emptyCups(sunrise, state.now) : 0, // before her first take-off she has not waited since the morning
        };
      },
    },
  };
}
