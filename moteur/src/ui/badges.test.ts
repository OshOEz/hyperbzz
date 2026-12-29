import assert from 'node:assert/strict';
import test from 'node:test';
import type { Player } from '../../../commun/api.ts';
import { badgesOf, type Counts } from '../../../commun/badges.ts';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { drawBadge, drawLevel, writeBadges } from './badges.ts';
import { fakePage } from './dom.fake.ts';

const counts: Counts = { gatherer: 0, digger: 9.9, chatter: 50, regular: 100, nightowl: 1234.5, soaked: 0, windswept: 19.98, tour: 0 }, badges = badgesOf(counts, { gatherer: 35, tour: 12 });
const written = (level: number, texts: Record<string, string> = fr) => {
  const { page } = fakePage(), body = page.createElement('div');
  writeBadges(texts, texts === fr ? 'fr' : 'en', body as unknown as HTMLElement, { level, badges } as Player);
  return body.all('li');
};
test('five levels and eight families, each with its drawing, its rank and the way to the next one in words', () => {
  const rows = written(2), said = (name: string) => rows.find(row => row.textContent.includes(name))!.textContent.replaceAll('\u202f', ' ');
  assert.equal(rows.length, 13);
  assert.equal(new Set(rows.map(row => row.innerHTML)).size, 13);
  assert.ok(said('Voyageuse').includes('Gagné') && said('Globe-butineuse').includes('À 1 500 km'));
  for (const [name, ...words] of [
    ['La Rassembleuse', 'Pas encore gagné', 'Abeilles ramenées\u00a0: 0 sur 5'], ['La Fouineuse', 'Pas encore gagné', ': 9 sur 10'], ['La Bavarde', 'Rang\u00a0: Miel', ': 50 sur 200'],
    ['La Pilier d’auberge', 'Rang\u00a0: Gelée royale', ': 100. Rien au-dessus.'], ['La Noctambule', 'Rang\u00a0: Miel', ': 1 234 sur 3 000'], ['La Décoiffée', 'Pas encore gagné', ': 19 sur 20'],
  ]) for (const one of words) assert.ok(said(name).includes(one), `« ${one} » in « ${said(name)} »`);
  assert.equal(written(5, en).length, 13);
});
test('what is not won is an outline, and each rank has its dots: the colour never says it alone', () => {
  const dots = (drawing: string) => drawing.match(/<circle/g)?.length ?? 0;
  assert.deepEqual(([0, 1, 2, 3] as const).map(rank => { const drawing = drawBadge({ id: 'tour', rank }); return [dots(drawing), drawing.includes('ink-0')]; }), [[0, true], [1, false], [2, false], [3, false]]);
  assert.deepEqual([drawLevel(3, false).includes('ink-0'), drawLevel(3, true).includes('ink-0')], [true, false]);
});
