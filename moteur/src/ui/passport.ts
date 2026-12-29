// The passport (conception of the collection, section 5.11): an image to keep, whose QR code opens the collection again. It is the key of the account: it says so, and sharing it asks for a yes.
import { t, type Texts } from '../../../commun/i18n.ts';
import { LEVELS } from '../../../commun/levels.ts';
import { linkOf } from '../key.ts';
import { adder, writeNumber } from './birth.ts';

type Passport = { pseudo: string; level: number; secret: string };
const WIDTH = 1080, HEIGHT = 1500, EDGE = 48, CODE = 640; // pixels of the image

const levelWords = (texts: Texts, level: number): string => t(texts, 'passport.level', { level, name: t(texts, `level.${LEVELS[level - 1]}`) });

async function draw(texts: Texts, { pseudo, level, secret }: Passport): Promise<File> {
  const style = getComputedStyle(document.documentElement), [paper, ink, honey, lavender, labels, places] = ['paper', 'ink', 'honey', 'lavender', 'labels', 'places'].map(name => style.getPropertyValue(`--${name}`).trim());
  const [{ encode }] = await Promise.all([import('uqr'), ...[`700 9px ${labels}`, `italic 700 9px ${places}`].map(font => document.fonts.load(font).catch(() => {}))]); // without them, the fonts of the phone
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT }), pen = canvas.getContext('2d')!;
  const fill = (colour: string, x: number, y: number, width: number, height: number) => { pen.fillStyle = colour; pen.fillRect(x, y, width, height); };
  /** One line in the middle, `y` its foot, smaller when it would not hold. */
  const write = (text: string, y: number, size: number, font = `700 9px ${labels}`) => {
    const sized = (px: number) => { pen.font = font.replace('9px', `${px}px`); }, room = WIDTH - 4 * EDGE;
    sized(size); sized(Math.min(size, Math.floor(size * room / pen.measureText(text).width)));
    pen.fillStyle = ink; pen.fillText(text, WIDTH / 2, y);
  };
  fill(paper, 0, 0, WIDTH, HEIGHT);
  for (const x of [WIDTH / 3, WIDTH * 2 / 3]) fill('#2b1d4a12', x - 14, 0, 28, HEIGHT); // folded in three, as the sheets of the game
  fill(lavender, EDGE, EDGE, WIDTH - 2 * EDGE, 128);
  pen.strokeStyle = ink; pen.lineWidth = 6; pen.strokeRect(EDGE, EDGE, WIDTH - 2 * EDGE, HEIGHT - 2 * EDGE); pen.strokeRect(EDGE, EDGE, WIDTH - 2 * EDGE, 128);
  pen.textAlign = 'center';
  write(t(texts, 'passport.name').toUpperCase(), 136, 64);
  write(pseudo, 296, 116, `italic 700 9px ${places}`);
  write(levelWords(texts, level), 372, 54);

  const { size, data } = encode(linkOf(secret), { ecc: 'M', border: 0 }), dot = Math.floor(CODE / (size + 8)), side = dot * (size + 8), left = (WIDTH - side) / 2, top = 420; // four dots of white around it, or a phone does not find it
  fill('#fff', left, top, side, side); pen.strokeRect(left, top, side, side);
  data.forEach((row, y) => row.forEach((dark, x) => { if (dark) fill(ink, left + (x + 4) * dot, top + (y + 4) * dot, dot, dot); }));

  write(secret.replace(/(\d{4})(?=\d)/g, '$1  '), 1184, 104);
  fill(honey, EDGE, HEIGHT - EDGE - 208, WIDTH - 2 * EDGE, 208); pen.strokeRect(EDGE, HEIGHT - EDGE - 208, WIDTH - 2 * EDGE, 208);
  write(t(texts, 'passport.keep'), HEIGHT - EDGE - 122, 68);
  write(t(texts, 'passport.risk'), HEIGHT - EDGE - 44, 60);
  const blob = await new Promise<Blob | null>(done => canvas.toBlob(done, 'image/png'));
  if (!blob) throw new Error('the canvas gives no image');
  return new File([blob], t(texts, 'passport.file'), { type: 'image/png' });
}

let shown = ''; // the address of the last image: one at a time stays in memory
/** Writes the passport: its image, « Enregistrer », « Partager » where the phone can, and the number, which is there even when the image is not. */
export function writePassport(texts: Texts, parent: HTMLElement, passport: Passport): void {
  const box = adder(parent)('div'), add = adder(box), say = (key: string) => t(texts, `passport.${key}`), image = add('img'), said = add('p', say('wait')), acts = add('div');
  box.className = 'passport'; acts.className = 'acts'; image.hidden = true; said.setAttribute('role', 'status');
  image.alt = `${say('name')}. ${passport.pseudo}. ${levelWords(texts, passport.level)}. ${say('keep')} ${say('risk')}`;
  const button = (words: string, act: () => void) => { const made = adder(acts)('button', say(words)); made.onclick = act; return made; };
  draw(texts, passport).then(file => {
    URL.revokeObjectURL(shown);
    const address = shown = URL.createObjectURL(file);
    Object.assign(image, { src: address, hidden: false });
    /** `asking`: a touch on « Partager » shows what it risks first. */
    const offer = (asking = false) => {
      acts.replaceChildren(); said.textContent = asking ? say('sure') : '';
      if (asking) { button('yes', () => { offer(); navigator.share({ files: [file] }).catch(() => {}); /* closed without sharing */ }); button('no', () => offer()).focus(); return; }
      button('save', () => Object.assign(document.createElement('a'), { href: address, download: file.name }).click()).className = 'go';
      if (navigator.canShare?.({ files: [file] })) button('share', () => offer(true));
    };
    offer();
  }).catch(() => { said.textContent = say('failed'); });
  writeNumber(texts, box, passport.secret);
}
