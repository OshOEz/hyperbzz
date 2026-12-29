// Opens a passport again: by the camera, or from an image that was kept. The pictures are read here, and go nowhere.
import type jsQR from 'jsqr';
import { t, type Texts } from '../../../commun/i18n.ts';
import { keyIn } from '../key.ts';
import { adder, wrong } from './birth.ts';

const EVERY = 200; // milliseconds between two looks at the camera

/** What the QR code of a picture says, null without one. `most`: the longest side that is read, in pixels. */
function readCode(read: typeof jsQR, picture: CanvasImageSource, width: number, height: number, most: number): string | null {
  const scale = Math.min(1, most / Math.max(width, height)), w = Math.round(width * scale), h = Math.round(height * scale);
  const pen = Object.assign(document.createElement('canvas'), { width: w, height: h }).getContext('2d', { willReadFrequently: true })!;
  pen.drawImage(picture, 0, 0, w, h);
  return read(pen.getImageData(0, 0, w, h).data, w, h)?.data ?? null;
}

/** `found`: gets the key, the button that gave it, and where to say what goes wrong. Gives back what closes the camera. `reader`: only a test gives another. */
export function writeScan(texts: Texts, parent: HTMLElement, found: (key: string, button: HTMLElement, said: HTMLElement) => void, reader: () => Promise<{ default: typeof jsQR }> = () => import('jsqr')): () => void {
  const add = adder(parent), say = (key: string) => t(texts, `scan.${key}`), camera = add('button', say('camera')), load = add('button', say('import')), file = add('input'), video = add('video'), said = add('p');
  Object.assign(file, { type: 'file', accept: 'image/*', hidden: true }); Object.assign(video, { muted: true, playsInline: true, hidden: true, ariaLabel: say('aim') });
  said.setAttribute('role', 'alert');
  camera.hidden = !navigator.mediaDevices?.getUserMedia;
  let stream: MediaStream | null = null, turn = 0, on = false; // `turn`: a camera that opens after it was closed is not wanted any more
  const stop = () => { turn++; on = false; stream?.getTracks().forEach(track => track.stop()); stream = null; video.hidden = true; camera.textContent = say('camera'); };

  /** What reads a picture comes on demand: null without a network, and nothing else is to blame. */
  const fetchReader = () => reader().then(({ default: read }) => read, () => null);

  camera.onclick = async () => {
    if (on) { stop(); said.textContent = ''; return; }
    const mine = ++turn;
    on = true; camera.textContent = say('stop'); said.textContent = say('aim');
    const read = await fetchReader();
    if (mine !== turn) return;
    if (!read) { stop(); said.textContent = wrong(texts, 'offline'); return; }
    try {
      const opened = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (mine !== turn) { opened.getTracks().forEach(track => track.stop()); return; }
      stream = video.srcObject = opened; video.hidden = false;
      await video.play();
      while (mine === turn) {
        const text = video.videoWidth ? readCode(read, video, video.videoWidth, video.videoHeight, 800) : null, key = text && keyIn(text);
        if (key) { stop(); said.textContent = ''; found(key, camera, said); return; }
        if (text) said.textContent = say('other');
        await new Promise(done => setTimeout(done, EVERY));
      }
    } catch { if (mine === turn) { stop(); said.textContent = say('refused'); } }
  };
  load.onclick = () => { stop(); said.textContent = ''; file.click(); };
  file.onchange = async () => {
    const [chosen] = file.files ?? [];
    if (!chosen) return;
    let text: string | null = null;
    const read = await fetchReader();
    if (!read) { file.value = ''; said.textContent = wrong(texts, 'offline'); return; }
    try {
      const picture = await createImageBitmap(chosen);
      for (const most of [1600, 800, 400]) text ??= readCode(read, picture, picture.width, picture.height, most); // a photo of a screen is read better when it is small
    } catch { /* not an image: said below */ }
    file.value = ''; // the same one can be chosen again
    const key = text && keyIn(text);
    if (key) found(key, load, said); else said.textContent = say(text ? 'other' : 'none');
  };
  return stop;
}
