// The game itself: the journey the server tells, drawn and written as it stands at each picture.
import type { Glimmer, State } from '../../../commun/api.ts';
import { canTouch, passesAt } from '../../../commun/draws.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Place, Village } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { MINUTE, sunTimes } from '../../../commun/sun.ts';
import type { Town } from '../../../commun/towns.ts';
import { CALM } from '../../../commun/weather.ts';
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import { createStage, stationOf } from '../acts/stage.ts';
import type { Director } from '../bench.ts';
import { createFree } from '../free/free.ts';
import { takeKey } from '../key.ts';
import { airAt, liveS, stateAt } from '../live.ts';
import { createNet } from '../net.ts';
import { createPresence } from '../presence.ts';
import { haltOf } from '../scene/station.ts';
import { readData, type GameScene, type Moment, type View } from '../scene/scene.ts';
import { createArrival } from '../ui/arrival.ts';
import { adder, createBirth, wrong } from '../ui/birth.ts';
import { createBulletin } from '../ui/bulletin.ts';
import { createButtons } from '../ui/buttons.ts';
import { createCredits, createSheet, followMoment } from '../ui/credits.ts';
import { createDeck } from '../ui/deck.ts';
import { clock, type Language } from '../ui/format.ts';
import type { Arrived, Step } from '../ui/loading.ts';
import { writeLogbook } from '../ui/logbook.ts';
import { departed } from '../ui/halts.ts';
import { createMap, offerOf } from '../ui/map.ts';
import { createMoment, momentAction, phaseOf, restBy, restOf, type MomentAction } from '../ui/moment.ts';
import { createNews } from '../ui/notice.ts';
import { writePassport } from '../ui/passport.ts';
import type { Outline } from '../ui/place.ts';
import { createProfile } from '../ui/profile.ts';
import { createPortraits, nameOf, otherWaiting } from '../ui/portraits.ts';
import { createReplay, type Show } from '../ui/replay.ts';
import { createScenes } from '../ui/scenes.ts';
import { answered, createRead, writeSheet } from '../ui/sheet.ts';
import { createTalk } from '../ui/talk.ts';
import { createTrunk } from '../ui/trunk.ts';

const FADE = 200; // milliseconds, as in style.css
const CATCH = 1000; // milliseconds that the object takes to reach her (scene/find.ts), and a little more
const LINE = 'lignes/lyon-valensole';
/** What the page shows for each thing to do: style.css reads it on the body. */
const SCREENS: Partial<Record<MomentAction, string>> = { depart: 'waiting', sheet: 'waiting', out: 'arrived', sister: 'arrived' };

/** `key`: of the passport whose link opened the page. */
export async function openGame(texts: Texts, arrived: Arrived, key: string | null): Promise<{ line: Line; director: Director & { view(): View } }> {
  const net = createNet(), lang = document.documentElement.lang as Language, say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  await net.refresh(); // it says which version of the line to load
  if (!net.offline) arrived('state'); // a newcomer has no hive, and that is an answer
  const told = async <T>(step: Step, what: Promise<T>) => { const found = await what; arrived(step); return found; };
  const [line, [places, villages, sites], plateau] = await Promise.all([told('line', readData<Line>(`${LINE}/ligne.json`, net.state ? String(net.state.lineVersion) : undefined)), told('places', Promise.all([readData<Place[]>(`${LINE}/lieux.json`), readData<Village[]>(`${LINE}/villages.json`), readData<Sites>(`${LINE}/sites.json`)])), told('plateau', readData<Plateau>(`${LINE}/plateau.json`))]);
  net.ride(line.version);
  document.addEventListener('visibilitychange', net.look);
  addEventListener('online', net.look);
  const presence = createPresence(net.presence);
  for (const gesture of ['pointerdown', 'keydown']) addEventListener(gesture, presence.gesture, { capture: true, passive: true });

  const { lon, lat } = line.points[0], hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0');

  const replay = createReplay(texts, line, villages, sites), journal = createSheet(texts), page = createSheet(texts); // the logbook, and the sheet of a stage over it: neither closes when the moment changes, they tell the past
  const read = createRead(), show: Show = (...what) => { page.close(); journal.close(); replay.play(...what); };
  const sorry = (body: HTMLElement, code: string) => { body.appendChild(document.createElement('p')).textContent = wrong(texts, code); };
  const openStage = (stage: number) => page.load(net.sheet(stage), (body, found) => {
    const flight = net.state?.flight, answer = answered(found, stage, flight);
    if (typeof found !== 'string') writeSheet(texts, lang, line.length, body, found, show); else sorry(body, answer.wrong!);
    if (answer.read) read.add(flight!.wokenAt); // from the logbook too. A stage that has no sheet must not keep her from the choice
  });
  const openLogbook = () => journal.load(net.log(), (body, lines) => {
    if (typeof lines === 'string') sorry(body, lines); else writeLogbook(texts, lang, body, lines, show, openStage);
  });
  const deck = createDeck(texts, lang, line, places), trunk = createTrunk(texts, lang, net);
  const credits = createCredits(texts), openProfile = createProfile(texts, lang, net, towns as Town[], credits);
  const buttons = createButtons(texts, credits, openLogbook, trunk.open, () => { if (net.state?.plateau?.outAt) fly(); else goOut(); }, openProfile), sheet = createSheet(texts), follow = followMoment(sheet, deck.sheet);
  const birth = createBirth(texts, lang, net, towns as Town[], () => readData<Outline>('france.json')), talk = createTalk(texts, lang, net), scenes = createScenes(texts, lang, net);
  const bulletin = createBulletin(texts, lang, () => sheet.load(Promise.all([net.secret(), net.readPlayer()]), (body, [secret]) => {
    if (!secret || !net.player) { sorry(body, 'offline'); return; }
    adder(body)('h2', say('passport.title')); writePassport(texts, body, { ...net.player, secret });
  }));
  const arrival = createArrival(texts, lang, line, () => send(sendSister)), free = createFree(texts, plateau), stage = createStage(texts, sites);
  const map = createMap(texts, lang, line, places, { relief: () => readData(`${LINE}/relief.json`), log: net.log }, village => send(async () => {
    const before = now(), granted = before && stage.leaving(before), wrong = departed(await net.depart({ village }), net.state, village);
    if (net.state?.flight.phase === 'flying') map.close(); // or it stays open, and says what is wrong
    if (!wrong) granted?.(); // the act dresses a departure that is done
    return wrong;
  }));

  let action: MomentAction | null = null, busy = false, born = false, trouble: { code: string; at: number } | null = null, renewed = 0;
  const fail = (code: string | null) => { trouble = code ? { code, at: Date.now() } : null; };
  const send = async (what: () => Promise<string | null>) => { if (busy) return; busy = true; fail(await what()); busy = false; action = null; }; // what the button said is done: it waits for the next picture
  /** Another bee of the same town. When one is on her way already, sent by another screen or by a request whose answer was lost, the page goes to her. */
  const sendSister = async (): Promise<string | null> => {
    const town = net.state?.town;
    if (!town) return null;
    const wrong = await net.send(town), there = wrong === 'on-her-way' && net.player?.bees.find(bee => bee.town === town && bee.phase !== 'arrived');
    if (!there) return wrong;
    net.watch(there.sister);
    return null;
  };
  /** To another bee: the picture fades out, she is asked for, and it comes back with her. `asked`: from then on the page waits for her first state. */
  let passing: 'fading' | 'asked' | null = null, kept: Moment | null = null; // the last picture of the present: without it, the page would show the start of the line meanwhile
  const fade = Object.assign(document.createElement('div'), { id: 'fade' });
  const pass = (sister: number) => {
    if (passing || sister === net.sister) return;
    passing = 'fading'; document.body.dataset.pass = '';
    setTimeout(() => { passing = 'asked'; net.watch(sister); }, FADE);
  };
  const portraits = createPortraits(texts, pass);
  /** On the plateau, at any hour: the flight deck waits behind. */
  const fly = () => { page.close(); journal.close(); map.close(); if (buttons.view !== 'tunnel') buttons.toggle(); free.enter(); };
  const goOut = () => send(async () => { const wrong = await net.out(); if (net.state?.plateau?.outAt) fly(); return wrong; });
  const moment = createMoment(() => {
    if (action === 'depart') map.open();
    else if (action === 'out') goOut();
    else if (action === 'sister') send(sendSister);
    else if (action === 'vision' || action === 'glimmer') buttons.toggle();
    else if (action === 'sheet') openStage(net.state!.flight.stage);
    else if (action === 'talk') talk.open();
    else if (action === 'other') pass(otherWaiting(net.player!, net.sister)!.sister);
  });
  const news = createNews();
  deck.band.after(news.line, map.button, moment.bar);
  deck.band.before(portraits.bar);
  document.querySelector('nav')!.before(bulletin.panel, arrival.panel, birth.panel);
  document.body.append(replay.bar, stage.veil, stage.box, fade);

  // What waits by the road. A finger touches this button, which follows it on the picture: a keyboard and a screen reader find it too.
  const lure = Object.assign(document.createElement('button'), { id: 'find', hidden: true });
  let taking: { glimmer: Glimmer; since: number } | null = null; // on its way to her
  /** What can be touched now. Counted from where she is on this phone: the server does the same with the wind it knows. */
  const near = ({ now, speed, flight: { phase } }: State, s: number): Glimmer | null => {
    const { glimmer } = net;
    return glimmer && phase === 'flying' && canTouch(passesAt(glimmer.spot.s, s, speed, now), now) ? glimmer : null;
  };
  lure.onpointerdown = lure.onclick = async () => { // it moves: waiting for the finger to go up would miss it
    const { glimmer } = net;
    if (taking || lure.hidden || !glimmer) return;
    const mine = taking = { glimmer, since: Date.now() }, found = await net.touch(glimmer.id);
    if (typeof found === 'string') { taking = null; fail(found); return; }
    setTimeout(() => { taking = null; if (net.state) trunk.stamp(found); }, Math.max(0, mine.since + CATCH - Date.now())); // once it has reached her
  };
  document.querySelector('nav')!.before(lure);
  function follows(at: GameScene['waitingAt']): void {
    const shown = !!at && !replay.on && !taking;
    if (lure.hidden === shown) lure.hidden = !shown;
    if (at && shown) Object.assign(lure.style, { left: `${at.x}px`, top: `${at.y}px`, width: `${at.size}px`, height: `${at.size}px` });
  }

  /** The last answer of the server, as it stands now. */
  const now = () => net.state && stateAt(net.state, net.receivedAt, Date.now(), line, net.offline);

  /** The server speaks of another line: the page opens again as soon as that one can be read, and shows nothing of it before. Never over a birth: the number would go. */
  async function renew(version: number): Promise<void> {
    if (Date.now() - renewed < MINUTE) return;
    renewed = Date.now();
    try { if ((await readData<Line>(`${LINE}/ligne.json`, String(version))).version === version && !born) location.reload(); } catch { /* it is being published: again in a minute */ }
  }

  function tell(): void {
    if (trouble && (net.hive === 'none' || net.receivedAt > trouble.at)) trouble = null; // it was about a hive that is gone, or the server has answered since
    const text = net.outdated !== null ? say('news.line') : net.offline ? (net.state ? say('news.offlineSince', { time: hour(net.state.now) }) : say('news.offline')) : trouble ? wrong(texts, trouble.code, { name: net.state?.halt?.name ?? '' }) : action === 'glimmer' && !lure.hidden ? say('news.glimmer') : net.hive === 'open' && !net.state && !born ? say('news.loading') : '';
    map.tell(busy ? say('news.wait') : text);
    news.tell(text);
  }

  const openKey = async (key: string | null) => { if (key !== null) fail(await birth.open(key)); };
  addEventListener('hashchange', () => openKey(takeKey())); // a link of a passport, in a page already open
  await openKey(key);

  return {
    line,
    director: {
      view: () => (replay.on && buttons.view === 'tunnel' ? 'vision' : buttons.view),
      drawn(scene, seconds) { replay.drawn(scene.pending); stage.drawn(scene.pending); free.drawn(scene, seconds); follows(scene.waitingAt); if (passing === 'asked' && (net.state || net.offline || net.hive !== 'open')) { passing = null; delete document.body.dataset.pass; } },
      next(seconds) {
        const state = now(), localNow = Date.now();
        born = birth.update();
        if (net.outdated !== null && !born) renew(net.outdated);
        const reading = state && { serverNow: state.now, receivedAt: localNow, flight: state.flight, speed: state.speed, landsAt: state.forecast.landsAt }, s = reading ? liveS(reading, localNow, line) : 0;
        const glimmer = taking?.glimmer ?? (state && near(state, s));
        presence.update(!born && !free.on && state?.flight.phase === 'flying'); // over the plateau, nobody looks at the road of the sister who travels: no object would be seen (choix de l'agent)
        const other = net.player && otherWaiting(net.player, net.sister);
        portraits.show(born ? null : net.player, net.sister);
        action = state && !born ? momentAction(state, { other: !!other, sheet: state.flight.stage > 0 && !read.has(state.flight.wokenAt), glimmer: !!glimmer }) : null;
        tell();
        follow(action);
        const screen = action === 'talk' ? (state!.flight.phase === 'arrived' ? 'arrived' : 'waiting') : SCREENS[action!] ?? 'deck';
        document.body.dataset.game = born ? 'birth' : action ? screen : 'none';
        buttons.plateau(!!state?.plateau && action !== 'out'); // one way out at a time
        if (!action) { replay.stop(); free.leave(); stage.stop(); map.close(); } // the hive it was about is gone
        if (!state || !reading) { // nobody yet: she who will be born, where she will be
          moment.show('', false);
          if (passing && kept) return kept;
          return { s: 0, t: localNow, weather: CALM, rest: restBy({ now: localNow, ...sunTimes(lon, lat, localNow) }), station: haltOf(villages[0], sites) };
        }
        const { flight, weather, speed, forecast, outfit } = state, halt = state.halt?.name ?? null, offer = offerOf(state), air = airAt(net.state!, net.receivedAt, localNow);
        const flown = state.plateau && free.next(seconds, { t: state.now, weather: state.plateau.weather, air });
        if (flown) return Object.assign(flown, { outfit });
        if (glimmer) { const label = say('moment.catch', { item: say(`item.${glimmer.item}`) }); if (lure.ariaLabel !== label) lure.ariaLabel = label; }
        deck.show(reading, { weather, halt, windUnknown: flight.phase === 'arrived' && !state.skyKnown }, localNow); // on her way, the calm that stands in is the air she flies in
        if (screen === 'waiting') bulletin.show(state);
        if (screen === 'arrived') arrival.show(state, action !== 'sister' && !state.plateau?.outAt);
        const label = action === 'depart' && !offer ? '' : null; // without her halts, no departure is offered
        moment.show(label ?? (!action || (['vision', 'glimmer', 'other'].includes(action) && buttons.view !== 'tunnel') ? '' : action === 'depart' && !flight.stage ? say('moment.takeoff') : say(`moment.${action}`, action === 'other' ? { name: nameOf(other!.town, other!.nth) } : {})), busy, action === 'talk');
        const past = replay.next(seconds), act = stage.next(state, s, !past && !born && !document.querySelector('dialog[open]'), seconds), cuts = past ? [] : [replay.back(), free.back(), stage.back()]; // each one says it once
        const drawn: Moment = past ?? {
          s, t: state.now, weather, speed, air, rest: restOf(state), station: flight.phase === 'resting' ? stationOf(state, sites) : undefined, ...act, cut: act?.cut || cuts.includes(true) || passing === 'asked',
          waiting: glimmer && !act ? { item: glimmer.item, spot: glimmer.spot, taken: !!taking } : undefined,
        };
        if (past) map.show({ ...reading, flight: { ...flight, phase: phaseOf(past.rest), s: past.s, t: state.now }, landsAt: state.now }, null, localNow, null); // where that was, and nothing of what came next
        else if (action && (buttons.view !== 'tunnel' || map.on)) map.show(reading, { halt, landsS: forecast.landsS }, localNow, offer);
        scenes.next(!past && !act && !passing && !document.querySelector('dialog[open]')); // once she has landed under the player's eyes
        if (!past) kept = { ...drawn, cut: false, outfit };
        return Object.assign(drawn, { outfit, dressing: trunk.on, strip: !portraits.bar.hidden }); // in a replay too: what she wears is not kept (choix de l'agent)
      },
    },
  };
}
