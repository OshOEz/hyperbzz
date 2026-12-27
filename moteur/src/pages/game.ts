// The game itself: the journey the server tells, drawn and written as it stands at each picture.
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line, Place } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { DAY, MINUTE, sunTimes } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import type { Director } from '../bench.ts';
import { createFree } from '../free/free.ts';
import { liveS, stateAt } from '../live.ts';
import { createNet } from '../net.ts';
import { readData, type View } from '../scene/scene.ts';
import { createArrival, heldBack } from '../ui/arrival.ts';
import { createBirth, writeNumber, wrong } from '../ui/birth.ts';
import { createBulletin } from '../ui/bulletin.ts';
import { createButtons } from '../ui/buttons.ts';
import { createCredits, createSheet, followMoment } from '../ui/credits.ts';
import { createDeck } from '../ui/deck.ts';
import { clock, type Language } from '../ui/format.ts';
import { writeLogbook } from '../ui/logbook.ts';
import { createMoment, momentAction, nextSunrise, restOf, type MomentAction } from '../ui/moment.ts';
import { createReplay, type Show } from '../ui/replay.ts';
import { writeSheet } from '../ui/sheet.ts';

const LINE = 'lignes/lyon-valensole';
/** What the page shows for each thing to do: style.css reads it on the body. */
const SCREENS: Partial<Record<MomentAction, string>> = { wake: 'waiting', out: 'arrived', sister: 'arrived' };

export async function openGame(texts: Texts): Promise<{ line: Line; director: Director & { view(): View } }> {
  const net = createNet(), lang = document.documentElement.lang as Language, say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  await net.refresh(); // it says which version of the line to load
  const [line, places, plateau] = await Promise.all([readData<Line>(`${LINE}/ligne.json`, net.state ? String(net.state.lineVersion) : undefined), readData<Place[]>(`${LINE}/lieux.json`), readData<Plateau>(`${LINE}/plateau.json`)]);
  net.ride(line.version);
  document.addEventListener('visibilitychange', net.look);
  addEventListener('online', net.look);

  const { lon, lat } = line.points[0], hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0');
  /** The next sunrise in Lyon, null by day: a bee that is born now would sleep until then. */
  const sleepsUntil = (): number | null => { const now = Date.now(), { sunrise, sunset } = sunTimes(lon, lat, now); return now < sunrise ? sunrise : now > sunset ? sunTimes(lon, lat, now + DAY).sunrise : null; };

  const replay = createReplay(texts, line), journal = createSheet(texts), page = createSheet(texts); // the logbook, and the sheet of a stage over it: neither closes when the moment changes, they tell the past
  const show: Show = (...what) => { page.close(); journal.close(); replay.play(...what); };
  const sorry = (body: HTMLElement, code: string) => { body.appendChild(document.createElement('p')).textContent = wrong(texts, code); };
  const openStage = (stage: number) => page.load(net.sheet(stage), (body, found) => {
    if (typeof found === 'string') sorry(body, found); else writeSheet(texts, lang, line.length, body, found, action === 'sheet' ? asleep() : null, show);
  });
  const openLogbook = () => journal.load(net.log(), (body, lines) => {
    if (typeof lines === 'string') sorry(body, lines); else writeLogbook(texts, lang, body, lines, show, openStage);
  });
  const deck = createDeck(texts, lang, line, places), buttons = createButtons(texts, createCredits(texts), openLogbook, () => { if (net.state?.plateau?.outAt) fly(); else goOut(); }), sheet = createSheet(texts), follow = followMoment(sheet, deck.sheet);
  const birth = createBirth(texts, net, () => { const { state } = net; return state && momentAction(state) === 'sleep' ? hour(nextSunrise(line, state)) : null; });
  const bulletin = createBulletin(texts, lang, line, async () => {
    const secret = await net.secret();
    if (secret) sheet.read(body => writeNumber(texts, body, secret)); else fail('offline');
  });
  const arrival = createArrival(texts, lang, line, () => send(net.sister)), free = createFree(texts, plateau);

  let action: MomentAction | null = null, busy = false, born = false, trouble: { code: string; at: number } | null = null, renewed = 0;
  const fail = (code: string | null) => { trouble = code ? { code, at: Date.now() } : null; };
  const asleep = () => say('moment.asleep', { time: hour(nextSunrise(line, now()!)) });
  const send = async (what: () => Promise<string | null>) => { if (busy) return; busy = true; fail(await what()); busy = false; action = null; }; // what the button said is done: it waits for the next picture
  /** On the plateau, at any hour: the flight deck waits behind. */
  const fly = () => { page.close(); journal.close(); if (buttons.view !== 'tunnel') buttons.toggle(); free.enter(); };
  /** What the sky says to the bee that wants to come out, null when it lets her, or when the server has yet to say that she is there. */
  const refusal = () => { const { sister, flight, plateau } = net.state!; return plateau && plateau.outAt === null && (flight.phase !== 'arrived' || plateau.sister === sister) ? heldBack(texts, lang, plateau.weather, plateau.elevation) : null; };
  const explain = () => sheet.read(body => { for (const text of [refusal()!, say('out.rule')]) body.appendChild(document.createElement('p')).textContent = text; });
  const goOut = () => {
    if (refusal()) return explain();
    send(async () => { const wrong = await net.out(); if (net.state?.plateau?.outAt) fly(); else if (!wrong && net.state && refusal()) explain(); return wrong; });
  };
  const moment = createMoment(() => {
    if (action === 'wake') send(net.wake);
    else if (action === 'out') goOut();
    else if (action === 'sister') send(net.sister);
    else if (action === 'vision') buttons.toggle();
    else if (action === 'sheet') openStage(net.state!.flight.stage);
    else if (action === 'sleep') sheet.read(body => { body.appendChild(document.createElement('p')).textContent = asleep(); });
  });
  const news = Object.assign(document.createElement('p'), { id: 'news', hidden: true });
  news.setAttribute('role', 'status');
  deck.band.after(news, moment.bar);
  document.querySelector('nav')!.before(bulletin.panel, arrival.panel, birth.panel);
  document.body.append(replay.bar);

  /** The last answer of the server, as it stands now. */
  const now = () => net.state && stateAt(net.state, net.receivedAt, Date.now(), line);

  /** The server speaks of another line: the page opens again as soon as that one can be read, and shows nothing of it before. Never over a birth: the number would go. */
  async function renew(version: number): Promise<void> {
    if (Date.now() - renewed < MINUTE) return;
    renewed = Date.now();
    try { if ((await readData<Line>(`${LINE}/ligne.json`, String(version))).version === version && !born) location.reload(); } catch { /* it is being published: again in a minute */ }
  }

  function tell(): void {
    if (trouble && (net.hive === 'none' || net.receivedAt > trouble.at)) trouble = null; // it was about a hive that is gone, or the server has answered since
    const text = net.outdated !== null ? say('news.line') : net.offline ? (net.state ? say('news.offlineSince', { time: hour(net.state.now) }) : say('news.offline')) : trouble ? wrong(texts, trouble.code) : net.hive === 'open' && !net.state && !born ? say('news.loading') : '';
    if (news.textContent !== text) { news.textContent = text; news.hidden = !text; }
  }

  return {
    line,
    director: {
      view: () => (replay.on && buttons.view === 'tunnel' ? 'vision' : buttons.view),
      drawn: (scene, seconds) => { replay.drawn(scene.pending); free.drawn(scene, seconds); },
      next(seconds) {
        const state = now(), localNow = Date.now();
        born = birth.update();
        if (net.outdated !== null && !born) renew(net.outdated);
        tell();
        action = state && !born ? momentAction(state, { sheet: state.flight.stage > 0 }) : null;
        follow(action);
        document.body.dataset.game = born ? 'birth' : action ? SCREENS[action] ?? 'deck' : 'none';
        buttons.plateau(!!state?.plateau && action !== 'out'); // one way out at a time
        if (!action) { replay.stop(); free.leave(); } // the hive it was about is gone
        if (!state) { // nobody yet: she who will be born, where she will be
          moment.show('', false);
          return { s: 0, t: localNow, weather: CALM, rest: sleepsUntil() ? 'sleep' : 'coffee' };
        }
        const air = state.pace === 1 ? undefined : localNow; // in a trial the clouds would race
        const flown = state.plateau && free.next(seconds, { t: state.now, weather: state.plateau.weather, air });
        if (flown) return flown;
        const { flight, weather, speed, forecast } = state, reading = { serverNow: state.now, receivedAt: localNow, flight, speed, landsAt: forecast.landsAt };
        deck.show(reading, { weather, stagesLeft: forecast.stagesLeft }, localNow);
        if (action === 'wake') bulletin.show(state);
        if (action === 'out' || action === 'sister') arrival.show(state, action === 'out');
        const label = action === 'out' ? refusal() ?? say('out.go') : null;
        moment.show(label ?? (!action || (action === 'vision' && buttons.view !== 'tunnel') ? '' : action === 'wake' && !flight.stage ? say('moment.takeoff') : say(`moment.${action}`, action === 'sleep' ? { time: hour(nextSunrise(line, state)) } : {})), busy);
        return replay.next(seconds) ?? {
          s: liveS(reading, localNow, line), t: state.now, weather, speed,
          air, ...restOf(state), cut: replay.back() || free.back(),
        };
      },
    },
  };
}
