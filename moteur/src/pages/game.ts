// The game itself: the journey the server tells, drawn and written as it stands at each picture.
import type { Glimmer, State } from '../../../commun/api.ts';
import { canTouch, passesAt } from '../../../commun/draws.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Journey, Route } from '../../../commun/journey.ts';
import type { Line } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { MINUTE, sunTimes } from '../../../commun/sun.ts';
import type { Town } from '../../../commun/towns.ts';
import { CALM } from '../../../commun/weather.ts';
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import { createStage, stationOf } from '../acts/stage.ts';
import type { Director } from '../bench.ts';
import { DECORS } from '../build/decor.ts';
import { aroundHalt, overPerch, type Around } from '../free/around.ts';
import { createFree } from '../free/free.ts';
import { ROUTES, briefS, createJourneys } from '../journeys.ts';
import { takeKey } from '../key.ts';
import { airAt, liveS, stateAt } from '../live.ts';
import { createNet } from '../net.ts';
import { createPresence } from '../presence.ts';
import { perchOf } from '../scene/perch.ts';
import type { Guest } from '../scene/rucher.ts';
import { haltOf } from '../scene/station.ts';
import { Offline, readData, type FreeMoment, type GameScene, type Moment, type View } from '../scene/scene.ts';
import { createArrival } from '../ui/arrival.ts';
import { adder, createBirth, wrong } from '../ui/birth.ts';
import { createBulletin } from '../ui/bulletin.ts';
import { createButtons } from '../ui/buttons.ts';
import { readCountry } from '../ui/country.ts';
import { createCredits, createSheet, followMoment } from '../ui/credits.ts';
import { createDeck } from '../ui/deck.ts';
import { createFlock } from '../ui/flock.ts';
import { clock, type Language } from '../ui/format.ts';
import type { Arrived, Step } from '../ui/loading.ts';
import { writeLogbook } from '../ui/logbook.ts';
import { departed } from '../ui/halts.ts';
import { createMap, offerOf, type Other } from '../ui/map.ts';
import { createDoer, createMoment, momentAction, phaseOf, restBy, restOf, type MomentAction } from '../ui/moment.ts';
import { createNews } from '../ui/notice.ts';
import { writePassport } from '../ui/passport.ts';
import type { Outline } from '../ui/place.ts';
import { createProfile } from '../ui/profile.ts';
import { coatOf, createPass, createPortraits, guestsOf, nameOf, otherWaiting } from '../ui/portraits.ts';
import { createReplay, type Show } from '../ui/replay.ts';
import { createScenes } from '../ui/scenes.ts';
import { answered, createRead, writeSheet } from '../ui/sheet.ts';
import { createTalk } from '../ui/talk.ts';
import { createTrunk } from '../ui/trunk.ts';

const CATCH = 1000; // milliseconds that the object takes to reach her (scene/find.ts), and a little more
/** Every journey ends at Valensole, on this line: it alone has the plateau, and the relief of the map. */
const LAST = 'lignes/lyon-valensole';
export const PLATEAU = `${LAST}/plateau.json`;
const RETRY = 5000; // milliseconds before a journey that did not come is asked for again
/** What the page shows for each thing to do: style.css reads it on the body. */
const SCREENS: Partial<Record<MomentAction, string>> = { depart: 'waiting', sheet: 'waiting', out: 'arrived', sister: 'arrived' };

/** `key`: of the passport whose link opened the page. */
export async function openGame(texts: Texts, arrived: Arrived, key: string | null): Promise<{ road: Journey; director: Director & { view(): View } }> {
  const net = createNet(), lang = document.documentElement.lang as Language, say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  await net.start(); // it says which bee to show, and so which journey to load
  if (!net.offline) arrived('state'); // a newcomer has no hive, and that is an answer
  const told = async <T>(step: Step, what: Promise<T>) => { const found = await what; arrived(step); return found; };
  const journeys = createJourneys(readData), { sites } = journeys, hers = net.state?.town ?? '', [first] = ROUTES.keys(); // a newcomer sees the first one behind the birth
  const [road, plateau] = await Promise.all([told('places', told('line', journeys.load(ROUTES.has(hers) ? hers : first))).then(journey => ({ ...journey })), told('plateau', readData<Plateau>(PLATEAU))]); // `road`: the journey in the picture. What reads it follows it, see `follow`
  net.ride(new Map([...ROUTES.values()].map(({ id, version }) => [id, version])));
  document.addEventListener('visibilitychange', net.look);
  addEventListener('online', () => { net.look(); landscape?.retry(); });
  const presence = createPresence(net.presence);
  for (const gesture of ['pointerdown', 'keydown']) addEventListener(gesture, presence.gesture, { capture: true, passive: true });

  const hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0');

  const replay = createReplay(texts, road, sites), journal = createSheet(texts), page = createSheet(texts); // the logbook, and the sheet of a stage over it: neither closes when the moment changes, they tell the past
  const read = createRead(), show: Show = (...what) => { page.close(); journal.close(); replay.play(...what); };
  const sorry = (body: HTMLElement, code: string) => { body.appendChild(document.createElement('p')).textContent = wrong(texts, code); };
  /** The bee on show, as on her portrait. */
  const called = () => nameOf(net.state?.town ?? '', net.player?.bees.find(({ sister }) => sister === net.sister)?.nth);
  const openStage = (stage: number) => page.load(net.sheet(stage), (body, found) => {
    const flight = net.state?.flight, answer = answered(found, stage, flight);
    if (typeof found !== 'string') writeSheet(texts, lang, road.line.length, body, called(), found, show); else sorry(body, answer.wrong!);
    if (answer.read) read.add(flight!.wokenAt); // from the logbook too. A stage that has no sheet must not keep her from the choice
  });
  const openLogbook = () => journal.load(net.log(), (body, lines) => {
    if (typeof lines === 'string') sorry(body, lines); else writeLogbook(texts, lang, body, called(), lines, show, openStage);
  });
  const deck = createDeck(texts, lang, road), trunk = createTrunk(texts, lang, net);
  const outline = () => readData<Outline>('france.json'), credits = createCredits(texts), profile = createProfile(texts, lang, net, towns as Town[], credits, outline);
  const flock = createFlock(texts, lang, net.flock, () => readCountry(readData));
  const buttons = createButtons(texts, openLogbook, trunk.open, () => { if (net.state?.plateau?.outAt) visits(); else goOut(); }, profile.open, flock.open), sheet = createSheet(texts), closeOld = followMoment(sheet, deck.sheet);
  const birth = createBirth(texts, lang, net, towns as Town[], outline, code => fail(code)), talk = createTalk(texts, lang, net, profile.openCard), scenes = createScenes(texts, lang, net);
  const bulletin = createBulletin(texts, lang, () => sheet.load(Promise.all([net.secret(), net.readPlayer()]), (body, [secret]) => {
    if (!secret || !net.player) { sorry(body, 'offline'); return; }
    adder(body)('h2', say('passport.title')); writePassport(texts, body, { ...net.player, secret });
  }));
  const arrival = createArrival(texts, lang, road, () => send(sendSister)), free = createFree(texts), stage = createStage(texts, road, sites);
  const map = createMap(texts, lang, road, { relief: () => readData(`${LAST}/relief.json`), log: net.log }, village => send(async () => {
    const { sister } = net, before = now(), granted = before && stage.leaving(before), wrong = departed(await net.depart({ village }), net.state, village, sister);
    if (net.sister !== sister) { net.readPlayer(); return wrong; } // the player looks at another bee: her portrait alone says that she has left
    if (net.state?.flight.phase === 'flying') map.close(); // or it stays open, and says what is wrong
    if (!wrong) granted?.(); // the act dresses a departure that is done
    return wrong;
  }), sister => passTo(sister));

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
  let kept: Moment | FreeMoment | null = null; // the last picture of the present: without it, the page would show the start of the line meanwhile
  const fade = Object.assign(document.createElement('div'), { id: 'fade' });
  const passing = createPass(net, fail), portraits = createPortraits(texts, sister => passTo(sister), profile.openAlbum, buttons.ground);
  /** Her journey is asked for at once: it comes while the picture fades. */
  const passTo = (sister: number) => { const bee = net.player?.bees.find(bee => bee.sister === sister); if (bee) journeys.known(bee.town); passing.pass(sister); };
  let visit = '', there: Guest[] = [];
  /** Who is at the little hive: drawn once for each visit, as she gets there or goes out over the plateau. */
  const guests = (phase: string): Guest[] => {
    const now = `${net.sister}/${phase}/${free.on}`;
    if (net.player && now !== visit) { visit = now; there = guestsOf(net.player, net.sister); }
    return there;
  };
  // Where she rests now, and may fly from. One object for each place: `free.rest` counts on it.
  const mill = DECORS.find(({ x, y }) => Math.max(Math.abs(x - plateau.x) * 2 / plateau.w, Math.abs(y - plateau.y) * 2 / plateau.d) < 1), top = mill && perchOf(mill), over: Around = { ...plateau, ...(top && overPerch(top)) };
  let place: { line: Line; s: number; around: Around | null } | null = null, visiting = false; // `visiting`: over the plateau, while a sister travels
  const placeOf = (state: State): Around | null => {
    const { phase, s } = state.flight;
    if (visiting || (phase === 'arrived' && state.plateau?.outAt)) return over;
    if (phase !== 'resting' || !state.halt || !landscape) return null; // an inn of fortune has no village, and no land known around it
    const { line } = road;
    if (place?.line !== line || place.s !== s) place = { line, s, around: aroundHalt(line, landscape.tiles, stationOf(state, sites, line)) };
    return place.around;
  };
  /** To the plateau while a sister travels, at any hour: the flight deck waits behind. */
  const visits = () => { page.close(); journal.close(); map.close(); visiting = true; free.rest(over); free.enter(); };
  const goOut = () => send(async () => { const wrong = await net.out(); if (net.state?.plateau?.outAt && net.state.flight.phase !== 'arrived') visits(); return wrong; }); // she who has arrived is on the mill at the next picture
  const does = () => {
    if (action === 'depart') map.open();
    else if (action === 'out') goOut();
    else if (action === 'sister') send(sendSister);
    else if (action === 'vision' || action === 'glimmer') buttons.toggle();
    else if (action === 'sheet') openStage(net.state!.flight.stage);
    else if (action === 'talk') talk.open();
    else if (action === 'other') passTo(otherWaiting(net.player!, net.sister)!.sister);
  };
  const moment = createMoment(does), next = createDoer(does); // the same thing to do, from the air
  free.panel.querySelector('.home')!.after(next.button);
  const news = createNews();
  deck.band.after(news.line, map.button, moment.bar);
  deck.band.before(portraits.bar);
  document.querySelector('nav')!.before(bulletin.panel, arrival.panel, birth.panel);
  document.body.append(replay.bar, stage.veil, stage.box, fade);

  // What waits by the road. A finger touches this button, which follows it on the picture: a keyboard and a screen reader find it too.
  const lure = Object.assign(document.createElement('button'), { id: 'find', hidden: true });
  let taking: { glimmer: Glimmer; since: number; sister: number | null } | null = null; // on its way to `sister`
  /** The same, when she is the one on show. */
  const caught = () => (taking?.sister === net.sister ? taking : null);
  /** What can be touched now. Counted from where she is on this phone: the server does the same with the wind it knows. */
  const near = ({ now, speed, flight: { phase } }: State, s: number): Glimmer | null => {
    const { glimmer } = net;
    return glimmer && phase === 'flying' && canTouch(passesAt(glimmer.spot.s, s, speed, now), now) ? glimmer : null;
  };
  lure.onpointerdown = lure.onclick = async () => { // it moves: waiting for the finger to go up would miss it
    const { glimmer } = net;
    if (caught() || lure.hidden || !glimmer) return;
    const mine = taking = { glimmer, since: Date.now(), sister: net.sister }, over = () => { if (taking === mine) taking = null; }, found = await net.touch(glimmer.id); // `over`: meanwhile another bee may be catching hers
    if (typeof found === 'string') { over(); fail(found); return; }
    setTimeout(() => { over(); if (net.state) trunk.stamp(found); }, Math.max(0, mine.since + CATCH - Date.now())); // once it has reached her
  };
  document.querySelector('nav')!.before(lure);
  function follows(at: GameScene['waitingAt']): void {
    const shown = !!at && !replay.on && !caught();
    if (lure.hidden === shown) lure.hidden = !shown;
    if (at && shown) Object.assign(lure.style, { left: `${at.x}px`, top: `${at.y}px`, width: `${at.size}px`, height: `${at.size}px` });
  }

  let landscape: GameScene | null = null, bound: string | null = null, cut = false; // the scene of the last picture; the town whose journey is on its way to it; no answer came to the last request
  /** The picture can show the bee: it has her journey. Not so when an engine that opened again meanwhile still draws the one before. */
  const isThere = () => net.state?.town === road.id && (!landscape || landscape.line === road.line);
  /** Brings the journey of a town in the picture, all at once, while the picture before stays. */
  async function follow(town: string): Promise<void> {
    if (bound === town || !landscape) return;
    bound = town;
    try {
      const journey = await journeys.load(town), change = await landscape.prepare(journey.line);
      if (net.state?.town === town) { change(); Object.assign(road, journey); kept = null; } // or the player has gone back to another one meanwhile
    } catch (error) {
      console.error(error);
      if (bound === town) fail(error instanceof Offline ? 'offline' : 'server');
      await new Promise(done => setTimeout(done, RETRY));
    }
    if (bound === town) bound = null;
  }
  /** The last answer of the server, as it stands now. Null too until the picture has her journey. */
  const now = () => (net.state && isThere() ? stateAt(net.state, net.receivedAt, Date.now(), road.line, net.offline) : null);

  /** The other bees on their way, for the map: each one as soon as her journey is there. */
  const others = (at: number): Other[] => (net.player?.bees ?? []).filter(({ sister, phase }) => sister !== net.sister && phase !== 'arrived').flatMap(bee => {
    const journey = journeys.known(bee.town);
    return journey ? [{ sister: bee.sister, name: nameOf(bee.town, bee.nth), line: journey.line, s: briefS(bee, journey, net.player!.now, at) }] : [];
  });

  /** The server speaks of another version of a journey: the page opens again as soon as that one can be read, and shows nothing of it before. Never over a birth: the number would go. */
  async function renew({ town, version }: NonNullable<typeof net.outdated>): Promise<void> {
    if (Date.now() - renewed < MINUTE) return;
    renewed = Date.now();
    try { if ((await readData<Route[]>('trajets.json')).find(({ id }) => id === town)?.version === version && !born) location.reload(); } catch { /* it is being published: again in a minute */ }
  }

  function tell(): void {
    if (trouble && (net.hive === 'none' || net.receivedAt > trouble.at)) trouble = null; // it was about a hive that is gone, or the server has answered since
    const text = net.outdated !== null ? say('news.line') : net.offline ? (net.state ? say('news.offlineSince', { time: hour(net.state.now) }) : say('news.offline')) : trouble ? wrong(texts, trouble.code, { name: net.state?.halt?.name ?? '' }) : action === 'glimmer' && !lure.hidden ? say('news.glimmer') : net.hive === 'open' && !isThere() && !born ? say('news.loading') : '';
    map.tell(busy ? say('news.wait') : text);
    news.tell(text);
  }

  const openKey = async (key: string | null) => { if (key !== null) fail(await birth.open(key)); };
  addEventListener('hashchange', () => openKey(takeKey())); // a link of a passport, in a page already open
  await openKey(key);

  return {
    road,
    director: {
      view: () => (replay.on && buttons.view === 'tunnel' ? 'vision' : buttons.view),
      drawn(scene, seconds) { landscape = scene; replay.drawn(scene.pending); stage.drawn(scene.pending); free.drawn(scene, seconds); follows(scene.waitingAt); passing.drawn(isThere()); },
      next(seconds) {
        if (net.state && !isThere()) follow(net.state.town);
        if (cut && !net.offline) landscape?.retry(); // the network can come back without the browser saying so
        cut = net.offline;
        const state = now(), localNow = Date.now();
        born = birth.update();
        if (net.outdated !== null && !born) renew(net.outdated);
        const reading = state && { serverNow: state.now, receivedAt: localNow, flight: state.flight, speed: state.speed, landsAt: state.forecast.landsAt }, s = reading ? liveS(reading, localNow, road.line) : 0;
        const glimmer = caught()?.glimmer ?? (state && near(state, s));
        presence.update(!born && !free.on && state?.flight.phase === 'flying'); // over the plateau, nobody looks at the road of the sister who travels: no object would be seen (choix de l'agent)
        const other = net.player && otherWaiting(net.player, net.sister);
        portraits.show(born ? null : net.player, net.sister);
        action = state && !born ? momentAction(talk.owed ? { ...state, talk: 'waits' } : state, { other: !!other, sheet: state.flight.stage > 0 && !read.has(state.flight.wokenAt), glimmer: !!glimmer }) : null;
        tell();
        closeOld(action);
        const screen = action === 'talk' ? (state!.flight.phase === 'arrived' ? 'arrived' : 'waiting') : SCREENS[action!] ?? 'deck';
        document.body.dataset.game = born ? 'birth' : action ? screen : 'none';
        buttons.plateau(!!state?.plateau && state.flight.phase !== 'arrived'); // there she is on it, or has her own way out
        if (!action) { replay.stop(); visiting = false; free.rest(null); stage.stop(); map.close(); flock.close(); } // the hive it was about is gone
        if (!state || !reading) { // nobody yet: she who will be born, where she will be
          moment.show('', false);
          if (kept && !born && net.hive === 'open') passing.hide(); // she comes without a touch on her portrait: from the album, or by another screen
          if (passing.step && kept) return kept;
          const [{ lon, lat }] = road.line.points;
          return { s: 0, t: localNow, weather: CALM, rest: restBy({ now: localNow, ...sunTimes(lon, lat, localNow) }), station: haltOf(road.villages[0], sites), coat: coatOf(net.state?.town || birth.town || road.id) };
        }
        const { flight, weather, speed, forecast, outfit } = state, halt = state.halt?.name ?? null, offer = offerOf(state), air = airAt(net.state!, net.receivedAt, localNow), coat = coatOf(net.state!.town);
        const words = !action || (action === 'depart' && !offer) ? '' : action === 'depart' && !flight.stage ? say('moment.takeoff') : say(`moment.${action}`, action === 'other' ? { name: nameOf(other!.town, other!.nth) } : {}); // without her halts, no departure is offered
        if (!free.on) visiting = false;
        const around = born || replay.on || stage.on ? null : placeOf(state);
        free.rest(around);
        const flown = free.next(seconds, { t: state.now, weather: (around === over && state.plateau?.weather) || weather, air, night: restBy(state) === 'sleep' });
        next.show(free.on && flown && !visiting && (around?.perch ? ['talk'] : ['depart', 'sheet', 'talk']).includes(action!) ? words : '', busy); // over a village the next halt is chosen on the yellow zone of its tower alone. Emptied on the ground: a double touch that sends her off does not press it
        if (free.on && flown) {
          if (map.on) map.show(reading, { halt, landsS: forecast.landsS }, localNow, offer, others(state.now));
          return Object.assign(flown, { outfit, coat, guests: guests(flight.phase) });
        }
        if (free.landed() && offer && !visiting) map.open(); // before the sheet of the stage, which the button still says (choix de l'agent)
        if (glimmer) { const label = say('moment.catch', { item: say(`item.${glimmer.item}`) }); if (lure.ariaLabel !== label) lure.ariaLabel = label; }
        deck.show(reading, { weather, halt, windUnknown: flight.phase === 'arrived' && !state.skyKnown }, localNow); // on her way, the calm that stands in is the air she flies in
        if (screen === 'waiting') bulletin.show(state, called());
        if (screen === 'arrived') arrival.show(state, action !== 'sister' && !state.plateau?.outAt);
        moment.show(['vision', 'glimmer', 'other'].includes(action!) && buttons.view !== 'tunnel' ? '' : words, busy, action === 'talk', around ? say('free.perched') : '');
        const past = replay.next(seconds), act = stage.next(state, s, !past && !born && !document.querySelector('dialog[open]'), seconds), backs = past ? [] : [replay.back(), free.back(), stage.back()]; // each one says it once
        const cuts = (act ?? flown)?.cut || backs.includes(true) || passing.step === 'asked' || !kept; // `kept`: null too when the journey has just changed
        const drawn: Moment | FreeMoment = past ?? (flown && !act ? { ...flown, cut: cuts } : {
          s, t: state.now, weather, speed, air, rest: restOf(state), station: flight.phase === 'resting' ? stationOf(state, sites, road.line) : undefined, ...act, cut: cuts,
          waiting: glimmer && !act ? { item: glimmer.item, spot: glimmer.spot, taken: !!caught() } : undefined,
        });
        if (past) map.show({ ...reading, flight: { ...flight, phase: phaseOf(past.rest), s: past.s, t: state.now }, landsAt: state.now }, null, localNow, null); // where that was, and nothing of what came next
        else if (action && (buttons.view !== 'tunnel' || map.on)) map.show(reading, { halt, landsS: forecast.landsS }, localNow, offer, others(state.now));
        scenes.next(!!kept && !born && !past && !act && !passing.step && !document.querySelector('dialog[open]')); // once she has landed under the player's eyes. `kept`: not at the first picture, the loading screen still hides the page, and nothing there takes the focus
        if (!past) kept = { ...drawn, cut: false, outfit, coat };
        return Object.assign(drawn, { outfit, coat, guests: guests(flight.phase), dressing: trunk.on, strip: !portraits.bar.hidden }); // in a replay too: what she wears is not kept (choix de l'agent)
      },
    },
  };
}
