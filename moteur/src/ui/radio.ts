// The car radio: a list of stations, and YouTube's own player while one is on. Nothing is asked of YouTube before a station is chosen.
// Only the sound is wanted here: the player is created full-size and rendered (so the stream, started by the click on a station, keeps playing), then hidden with CSS (#player: opacity 0).
// Safari, and every browser of an iPhone, starts no sound without a touch inside the player itself: there it shows until it plays (class « blocked »).
import { t, type Texts } from '../../../commun/i18n.ts';

// shortcut: each one is the identifier of one live; when a channel starts a new one, put its identifier here.
const STATIONS = { lofi: 'rFZHOHl-L8A', christmas: '4t4AQ15yj1M', synthwave: '4xDzrJKXOOY', cyberpunk: 'mQahxfypquE' };

/** Always off when the page opens: a sound waits for a choice (OshOEz, 2026-12-28). */
export function createRadio(texts: Texts): HTMLElement {
  const box = Object.assign(document.createElement('div'), { className: 'radio' }), line = box.appendChild(Object.assign(document.createElement('div'), { className: 'station' })), playing = line.appendChild(Object.assign(document.createElement('span'), { className: 'playing', hidden: true }));
  for (let bar = 0; bar < 3; bar++) playing.append(document.createElement('i'));
  const dial = line.appendChild(Object.assign(document.createElement('select'), { id: 'radio', ariaLabel: t(texts, 'radio.label') }));
  for (const station of ['off', ...Object.keys(STATIONS)]) dial.appendChild(Object.assign(document.createElement('option'), { value: station, textContent: t(texts, `radio.${station}`) }));
  let player: HTMLIFrameElement | null = null;
  const EVENTS = ['onAutoplayBlocked', 'onStateChange'];
  addEventListener('message', ({ source, data }) => {
    if (!player || source !== player.contentWindow) return;
    const { event, info } = JSON.parse(data) as { event: string; info: unknown };
    if (event === 'onAutoplayBlocked' || (event === 'onStateChange' && info === 1)) player.className = (playing.hidden = event === 'onAutoplayBlocked') ? 'blocked' : ''; // 1: it plays
  });
  dial.onchange = () => {
    const live = STATIONS[dial.value as keyof typeof STATIONS] as string | undefined; // none: off
    player?.remove(); player = null; // the stream stops with it; a new frame for each station, or the button « back » would go through them
    // The page sends no referrer, and YouTube refuses to play without one (its error 153): this frame alone gives the address of the site.
    if (live) player = box.appendChild(Object.assign(document.createElement('iframe'), { id: 'player', title: t(texts, 'radio.player'), allow: 'autoplay; encrypted-media', referrerPolicy: 'strict-origin-when-cross-origin', src: `https://www.youtube-nocookie.com/embed/${live}?autoplay=1&playsinline=1&enablejsapi=1` }));
    if (player) player.onload = ({ target }) => { // the messages of YouTube's own script (iframe_api), which the page does not load
      for (const message of [{ event: 'listening' }, ...EVENTS.map(name => ({ event: 'command', func: 'addEventListener', args: [name] }))]) (target as HTMLIFrameElement).contentWindow!.postMessage(JSON.stringify(message), 'https://www.youtube-nocookie.com');
    };
    playing.hidden = !live;
    setTimeout(() => dial.blur()); // once the list has closed and given the focus back; or the arrows of the free flight would change the station
  };
  return box;
}
