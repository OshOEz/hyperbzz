// The talk at the inn (conception of the collection, sections 5.4 and 7): a greeting, why she is stuck there, and the friend whose card she has, or some nonsense. The server has drawn the card; the words follow the bee and her stage, so the same talk is always told the same way.
import type { State } from '../../../commun/api.ts';
import type { Gift } from '../../../commun/gifts.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Net } from '../net.ts';
import { adder, wrong } from './birth.ts';
import { createSheet } from './credits.ts';
import type { Language } from './format.ts';
import { TOWNS, nameOf, whereOf, writeCard } from './portraits.ts';

const REASONS = 20, TURNS = 8, NONSENSE = 30; // how many of each there are in traductions/
/** What her friends say of the bee of a town, in the words of that town; the common ones while it has none. */
const ofBee = (texts: Texts, town: string, part: 'friend' | 'about', values: Record<string, string>) => t(texts, Object.hasOwn(texts, `bee.${town}.${part}`) ? `bee.${town}.${part}` : `talk.${part}`, values);

export type Talk = { level: number; sister: number; stage: number; arrived: boolean; gift: Gift | null; first: boolean };
/** What she says, a paragraph at a time. `arrived`: she stayed at the end of the line. `first`: the first talk ever of this player. */
export function talkWords(texts: Texts, lang: Language, { level, sister, stage, arrived, gift, first }: Talk): string[] {
  const say = (key: string, values?: Record<string, string>) => t(texts, `talk.${key}`, values), nth = (of: number, step: number) => 1 + (sister * step + stage) % of; // `step`: prime to `of`, and large: a bee says the words of the one before her many inns later. shortcut: her third neighbour is one inn away for the reasons, write more of them if five bees sound alike
  const news = !gift ? say(`nonsense.${nth(NONSENSE, 11)}`) : `${say(`turn.${nth(TURNS, 3)}`)} ${'card' in gift ? ofBee(texts, gift.card, 'friend', { name: nameOf(gift.card), where: whereOf(texts, lang, gift.card) }) : say('item', { item: t(texts, `item.${gift.item}`) })}`;
  return [`${say(`hello.${level}`)} ${say(arrived ? 'reason.terminus' : `reason.${nth(REASONS, 7)}`)}`, news, ...(first ? [say('first')] : [])];
}

/** `openCard`: opens the identity card of a town, from where its bee leaves. */
export function createTalk(texts: Texts, lang: Language, net: Pick<Net, 'state' | 'player' | 'talk'>, openCard: (town: string) => void): { open(): void; readonly owed: boolean } {
  const sheet = createSheet(texts, 'talk'), say = (key: string, values?: Record<string, string>) => t(texts, `talk.${key}`, values);
  let asked = ''; // the last talk whose words have not been shown: the server gives it again
  const nameTalk = ({ sister, flight }: State) => `${sister}/${flight.stage}`;
  const give = (town: string, about: string) => sheet.read(body => {
    const add = adder(body);
    add('p', about);
    writeCard(texts, lang, body, town);
    add('p', say('got')).className = 'stub';
  });
  return {
    /** The answer was lost, or the sheet closed before it came: the talk is still to be heard. */
    get owed() { return !!net.state && asked === nameTalk(net.state); },
    open() {
      const { state } = net;
      if (!state) return;
      const { sister, halt, flight: { stage, phase } } = state, arrived = phase === 'arrived';
      asked = nameTalk(state);
      sheet.load(net.talk(), (body, told) => {
        const add = adder(body), { player } = net;
        if (told !== 'offline') asked = '';
        if (typeof told === 'string' || !player) { add('p', wrong(texts, typeof told === 'string' ? told : 'server')); return; }
        const { gift } = told, spoken = player.badges.find(({ id }) => id === 'chatter')?.value ?? 0; // this one counts
        add('h2', arrived ? say('terminus') : say('inn', { name: halt?.name ?? '' }));
        for (const words of talkWords(texts, lang, { level: player.level, sister, stage, arrived, gift, first: spoken <= 1 })) add('p', words);
        const answer = (words: string, act: () => void, kind = 'go') => { const button = add('button', words); button.className = kind; button.onclick = act; };
        if (gift && 'card' in gift && TOWNS.has(gift.card)) {
          const name = nameOf(gift.card);
          answer(say('go'), () => { sheet.close(); openCard(gift.card); });
          answer(say('who', { name }), () => give(gift.card, ofBee(texts, gift.card, 'about', { name })), 'ask');
        } else answer(say(gift ? 'thanks' : 'bye'), sheet.close);
      });
    },
  };
}
