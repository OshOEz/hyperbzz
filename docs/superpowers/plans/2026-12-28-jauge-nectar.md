# La jauge de nectar — plan de construction

> **Pour les agents qui exécutent :** SOUS-SKILL OBLIGATOIRE : superpowers:subagent-driven-development (recommandé) ou
> superpowers:executing-plans, tâche par tâche. Les étapes sont des cases à cocher (`- [ ]`).

**But :** le joueur lit « Nectar 64 », suivi du signe, dans un rayon de dix alvéoles, et reconnaît un nom de village à sa ruche.

**Architecture :** un seul module nouveau, `moteur/src/ui/nectar.ts` : le rayon, le signe, la ruche, et `writeText`, qui met les dessins à la
place de deux caractères des traductions. Les fonctions qui font les phrases rendent toujours du texte. Le serveur et `commun/` ne changent pas.

**Technique :** TypeScript 7, SVG en ligne, `node --test`. Aucune dépendance nouvelle.

**Conception :** `docs/superpowers/specs/2026-12-28-jauge-nectar-design.md`. Elle dit ce qu'OshOEz a décidé et ce qui est un choix de l'agent.
Tout ce que ce plan ajoute est un choix de l'agent.

**Ce plan a été essayé** sur une copie jetable de la branche, à partir de `280fca7` : chaque tâche, dans l'ordre, passe `tsc` et les tests de
`moteur/` et de `commun/`. Les blocs `diff` s'appliquent tels quels par `git apply` ; si la branche a bougé, suis leur intention, pas leurs lignes.

## Global Constraints

- `energy` reste `energy` dans le code, l'API et la base : aucun renommage, aucune migration, aucun fichier de `serveur/` ni de `commun/`.
- Aucun texte joueur en dur : `traductions/fr.json` et `traductions/en.json`, mêmes clés, mêmes trous (`commun/i18n.test.ts` le vérifie).
- `¤` est toujours précédé de `\u00a0`, jamais d'une espace simple : c'est ce qui garde le nombre et son signe ensemble.
- Aucun attribut `style` dans du HTML : la politique de sécurité de la page le refuse. Les attributs SVG (`d`, `fill`, `transform`) passent.
- Rien ne se lit par la couleur seule. Le nombre est toujours écrit.
- Le « N » du nord ne change pas : `deck.north`, `deck.latitude`, la rose, la boussole de la carte.
- Hors du plan : `admin.energy` et la page du mainteneur, la ruche par sorte de village, toute animation.
- Un seul commit par tâche, en français, jamais `--no-verify`. Code et commentaires en anglais. Aucun nom de personne.

## Review Focus

1. **Une phrase à deux dessins, ou coupée au bord de l'écran** : le nombre et son signe, la ruche et son nom ne se séparent jamais. → tâche 1, « a text shows its pictures ».
2. **Le café et le coût** : l'en-tête compte le café quand une halte est choisie, et ne promet jamais plus que ce qui restera. → tâche 3, « a halt that is picked says what it takes ».
3. **Une halte hors de portée est choisie** : pas de hachures, pas de « il en restera ». → tâche 3, même test.
4. **Un lecteur d'écran** : un nombre dit une fois, avec son unité ; le rayon du tableau de vol est dans un bouton, donc décoratif. → tâche 1, « a gauge says its name ».
5. **L'écriture à chaque image** : `show` du tableau de vol est appelé à chaque image ; rien n'est réécrit si rien n'a changé. → tâche 1, « drawn again only when a number changes ».

## Tous les endroits qui parlent d'énergie ou de points au joueur

| Endroit | Aujourd'hui | Tâche |
|---|---|---|
| `traductions/*.json`, `deck.energy` (128) | « Énergie {energy} » | 2 : remplacé par `nectar.name` et `nectar.count` |
| `why.energy` (134) | « coûte {perKm} point » | 2 |
| `map.energy` (162) | « Énergie {energy} : {km} km de portée » | 2, et `map.cost` en plus |
| `halts.plain`, `missing`, `never` (165 à 168) | « {points} », « plus d'une jauge pleine » | 2 |
| `halts.point`, `halts.points` (169, 170) | « {count} points » | 2 : retirés, le signe n'a pas de pluriel |
| `bulletin.gauge`, `full`, `coffee` (236 à 238) | « Énergie {energy}. Pleine dans {time}. » | 2 |
| `admin.energy` (445) | « Énergie » | aucune : hors du sujet |
| `sheet.highest` (317) | « Le point le plus haut » | aucune : un autre sens |
| `moteur/src/ui/deck.ts` (52, 65, 78, 106), `style.css` (78, 79) | la barre rayée | 2 |
| `moteur/src/ui/halts.ts` (14), `bulletin.ts` (29, 31), `map.ts` (119) | les phrases | 2, 3 |
| `deck.test.ts` (24 à 44), `bulletin.test.ts` (35 à 63), `halts.test.ts` (16 à 31, 43), `map.test.ts` (31, 118, 127, 139 à 141) | les attendus | 2 |
| `outils/capture.mjs` (442, 445, 615 à 633, 839, 847, 869, 1055, 1059) | les textes attendus à l'écran | 5 |
| `README.md` (20) | « que son énergie permet d'atteindre » | 5 |

Les images de référence sont dans `fabrique/bruts/`, que git ignore : rien à refaire dans le dépôt.

## Les mesures

| Dessin | Taille | Où |
|---|---|---|
| Signe réduit | 14 × 16 px, jamais moins | toutes les phrases |
| Signe entier | 23 × 23 px | à côté du grand nombre du tableau de vol |
| Ruche | 1,2 em, et 19 px sur la carte (22 px avec son espace) | devant les noms de villages |
| Rayon | 248 × 41,6 unités ; 250 px de large sur le tableau de vol et le bulletin | — |
| Alvéole | rayon 14,2 pleine ou entamée, 12,4 vide, au pas de 16 | — |

---

### Task 1: Le rayon, le signe et la ruche

Rien ne s'en sert encore : l'écran ne change pas.

**Files:**
- Create: `moteur/src/ui/nectar.ts`, `moteur/src/ui/nectar.test.ts`
- Modify: `moteur/src/style.css` (après `.gauge i`, ligne 79, et dans le bloc du téléphone couché, ligne 382)

**Interfaces:**
- Produces : `HIVE`, `HIVE_PATHS`, `BIG_SIGN` ; `writeText(node, text, said?, sign?)` ; `cellsOf(energy, cost?)` ;
  `createComb(): { node, show(energy, cost?) }` ; `createMeter(name): { box, show(energy, cost?) }`.

- [ ] **Step 1: Écrire les tests rouges**, `moteur/src/ui/nectar.test.ts`, en entier :

```ts
import assert from 'node:assert/strict';
import test from 'node:test';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { BIG_SIGN, cellsOf, createComb, createMeter, writeText } from './nectar.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
test('ten cells, filled one after the other, and what the flight takes comes off the last ones', () => {
  const full = (energy: number, cost = 0) => cellsOf(energy, cost).map(cell => Number(cell.full.toFixed(3))), left = (energy: number, cost = 0) => cellsOf(energy, cost).map(cell => Number(cell.left.toFixed(3)));
  assert.deepEqual(full(100), Array(10).fill(1)); assert.deepEqual(full(0), Array(10).fill(0));
  assert.deepEqual(full(71), [1, 1, 1, 1, 1, 1, 1, 0.1, 0, 0]);
  assert.deepEqual(left(71, 24), [1, 1, 1, 1, 0.7, 0, 0, 0, 0, 0]);
  near(cellsOf(8)[0].full, 0.8);
  assert.deepEqual(left(20, 30), Array(10).fill(0)); // never less than nothing
});
test('the comb is drawn again only when a number changes, and hatches only what leaves', () => {
  fakePage();
  const { node, show } = createComb(), drawn = node as unknown as FakeNode, count = (what: string) => drawn.innerHTML.split(what).length - 1;
  show(71); assert.deepEqual([count('class="room"'), count('class="empty"'), count('url(#')], [8, 2, 0]);
  show(71, 24); assert.equal(count('url(#'), 4);
  drawn.innerHTML = 'untouched'; show(71, 24); assert.equal(drawn.innerHTML, 'untouched');
});
test('a gauge says its name, its bounds and where it is', () => {
  fakePage();
  const { box, show } = createMeter('Nectar'); show(71, 24);
  assert.deepEqual((box as unknown as FakeNode).attributes, { role: 'meter', 'aria-label': 'Nectar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '71' });
});
test('a text shows its pictures, and says « de nectar » where it is asked to', () => {
  const { page } = fakePage(), node = page.createElement('p'), write = (text: string, ...more: string[]) => writeText(node as unknown as Element, text, ...more), pictures = () => node.all('span').filter(span => span.innerHTML);
  write('Il manque 1\u00a0¤ : à portée', 'de nectar');
  assert.deepEqual([node.textContent, pictures().length], ['Il manque 1\u00a0de nectar : à portée', 1]);
  const [kept] = pictures(); write('Il manque 1\u00a0¤ : à portée', 'de nectar'); assert.equal(pictures()[0], kept); // nothing has changed
  write('Nectar 64\u00a0¤.'); assert.equal(node.textContent, 'Nectar 64\u00a0.');
  write('Vers ⌂Arc-en-Cire'); assert.deepEqual([node.textContent, pictures()[0].innerHTML.includes('class="hive"')], ['Vers Arc-en-Cire', true]);
  write('71\u00a0¤', '', BIG_SIGN); assert.equal(pictures()[0].innerHTML, BIG_SIGN);
  assert.deepEqual((write('À portée : une halte, ⌂Arc-en-Cire. 24 km, 24\u00a0¤, déjà visité'), node.all('span').filter(({ className }) => className === 'together').map(({ textContent }) => textContent)), ['Arc-en-Cire.', '24\u00a0']); // what no line cuts
  write(''); assert.equal(node.textContent, '');
});
```

- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/ui/nectar.test.ts` ; attendu : le module n'existe pas.
- [ ] **Step 3: Écrire `moteur/src/ui/nectar.ts`**, en entier. Les tracés sont définitifs : ne les redessine pas.

```ts
// Her nectar, as the player reads it: the comb that holds it, the sign that counts it, and the hive that says that a name is the one of a village.
import { GAUGE } from '../../../commun/dosage.ts';

/** In a text of traductions/: ¤ stands for the sign of the nectar, ⌂ for the hive. */
export const HIVE = '⌂';
const CELLS = 10, R = 16, r = 14.2, HALF = Math.sqrt(3) / 2;

const drawing = (kind: string, box: string, inside: string) => `<svg class="${kind}" viewBox="${box}" aria-hidden="true">${inside}</svg>`;
/** On a grid of 14 by 16 pixels: never smaller. */
const SIGN = drawing('sign', '0 0 14 16', '<path class="drop" d="M7 .8C8.300 3.200 13.300 6 13.300 9.500A6.300 5.800 0 0 1 .7 9.500C.7 6 5.700 3.200 7 .8Z" /><path class="full" d="M5 6.500H7.200L10.500 13H8.300Z" /><path class="thin" d="M5.500 6.500V11.200C5.500 13 3.900 13.500 3 11.900M10 13V6.500" />');
/** The whole drawing, from 23 pixels up. */
export const BIG_SIGN = drawing('sign big', '0 0 24 24', '<path class="drop" d="M12 .9C14.300 5 21.600 9.600 21.600 14.700A9.600 8.700 0 0 1 2.400 14.700C2.400 9.600 9.700 5 12 .9Z" /><path class="full" transform="translate(2 3.100) scale(0.820)" d="M8.22 13.39L7.41 16.88L7.15 17.00L6.76 17.02L6.42 16.86L6.12 16.51L5.97 16.16L5.89 15.70L5.91 15.12L5.89 14.96L5.81 14.82L5.68 14.72L5.52 14.68L5.36 14.70L5.22 14.77L3.94 17.11L3.89 17.28L3.88 17.99L3.99 18.62L4.22 19.16L4.56 19.59L4.93 19.87L5.22 20.00L5.66 20.08L5.92 20.07L6.49 19.90L6.92 19.62L7.18 19.38L7.57 18.86L9.05 16.02L9.36 15.02L9.74 13.44L11.21 16.72L12.94 20.29L13.10 20.47L13.26 20.52L13.43 20.51L13.58 20.43L13.68 20.30L14.90 17.97L15.57 14.33L16.25 11.64L16.67 11.42L16.97 11.36L17.26 11.39L17.61 11.56L17.87 11.88L17.97 12.19L18.00 12.59L17.90 13.28L17.97 13.44L18.09 13.56L18.25 13.62L18.42 13.61L18.57 13.53L18.68 13.40L19.90 11.09L20.01 10.46L20.01 10.10L19.91 9.58L19.68 9.09L19.47 8.84L19.12 8.56L18.83 8.43L18.34 8.32L17.82 8.35L17.36 8.50L16.87 8.79L16.61 9.03L16.23 9.49L16.06 9.79L14.73 12.33L14.29 13.55L13.77 15.49L12.11 11.87L10.87 8.93L10.66 8.72L10.51 8.68L10.22 8.78L8.94 11.11L8.81 11.46Z" />');
export const HIVE_PATHS = '<path d="M9.500 7.500C7 7.500 7.300 2 10.500 2H13.500C16.700 2 17 7.500 14.500 7.500Z" /><path d="M7.500 13.200C4.300 13.200 4.500 7.500 7.500 7.500H16.500C19.500 7.500 19.700 13.200 16.500 13.200Z" /><path d="M6 19C2.600 19 2.600 13.200 6 13.200H18C21.400 13.200 21.400 19 18 19ZM2 21.700H22" /><path class="door" d="M9.600 19V16.600A2.400 2.400 0 0 1 14.400 16.600V19Z" />';
const HIVE_PICTURE = drawing('hive', '0 0 24 24', HIVE_PATHS);

/** Writes a text with its pictures, when it has changed. `said`: what a screen reader hears for the sign; '' where the word is already there. `sign`: `BIG_SIGN` beside big figures. */
export function writeText(node: Element, text: string, said = '', sign = SIGN): void {
  if (node.textContent === text.replaceAll(HIVE, '').replaceAll('¤', said)) return;
  node.replaceChildren(...text.split(/([^ ]*¤|⌂[^ ]*)/).filter(Boolean).map(part => { // a number and its sign, a hive and its name: no line ends between them
    if (!/[¤⌂]/.test(part)) return part;
    const together = document.createElement('span'), picture = document.createElement('span'), money = part.endsWith('¤');
    together.className = 'together'; picture.innerHTML = money ? sign : HIVE_PICTURE;
    if (money) together.append(part.slice(0, -1), picture, ...(said ? [Object.assign(document.createElement('span'), { className: 'unseen', textContent: said })] : []));
    else together.append(picture, part.slice(1));
    return together;
  }));
}

/** What each cell holds, from 0 to 1: `full` now, `left` once `cost` is paid. */
export function cellsOf(energy: number, cost = 0): { full: number; left: number }[] {
  const part = (nectar: number, i: number) => Math.min(1, Math.max(0, nectar * CELLS / GAUGE - i));
  return Array.from({ length: CELLS }, (_, i) => ({ full: part(energy, i), left: part(energy - cost, i) }));
}

const path = (points: number[][]) => `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
/** The slice of a cell between two levels, from 0 at the bottom to 1 at the top. */
function slice(x: number, y: number, size: number, from: number, to: number): string {
  const half = size * HALF, levels = [from, ...(from < 0.5 && to > 0.5 ? [0.5] : []), to].map(level => half - 2 * half * level), wide = (v: number) => size - Math.abs(v) / Math.sqrt(3);
  return path([...levels.map(v => [x + wide(v), y + v]), ...levels.toReversed().map(v => [x - wide(v), y + v])]);
}

let nth = 0; // a pattern is found by its name
/** The comb: ten cells in a zigzag, filled one after the other. `show` takes whole numbers. Nothing in it moves by itself. */
export function createComb(): { node: SVGSVGElement; show(energy: number, cost?: number): void } {
  const node = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), id = `spent-${nth++}`;
  let drawn = '';
  for (const [name, value] of Object.entries({ class: 'comb', viewBox: `0 0 ${15.5 * R} ${(3 * R * HALF).toFixed(1)}`, 'aria-hidden': 'true' })) node.setAttribute(name, value);
  return {
    node,
    show(energy, cost = 0) {
      const now = `${energy} ${cost}`;
      if (now === drawn) return;
      drawn = now;
      node.innerHTML = `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="ink" width="2" height="5" /></pattern>${cellsOf(energy, cost).map(({ full, left }, i) => {
        const x = R * (1 + 1.5 * i), y = R * HALF * (i % 2 ? 1 : 2);
        if (!full) return `<path class="empty" d="${slice(x, y, 12.4, 0, 1)}" />`;
        return `<path class="room" d="${slice(x, y, r, 0, 1)}" /><path class="honey" d="${slice(x, y, r, 0, full)}" />${left < full ? `<path fill="url(#${id})" d="${slice(x, y, r, left, full)}" />` : ''}
          ${left > 0 && left < full ? `<path class="wall" d="${slice(x, y, r, 0, left)}" />` : ''}${full < 1 ? `<path class="wall" d="${slice(x, y, r, 0, full)}" />` : ''}${left > 0.75 ? `<path class="glint" d="M${x - 8.5} ${y - 1}L${x - 4.6} ${y - 7.6}H${x + 0.5}" />` : ''}<path class="wall" d="${slice(x, y, r, 0, 1)}" />`;
      }).join('')}`;
    },
  };
}
/** The comb as a gauge for a screen reader: not inside a button, which would hide it. `name`: what it measures. */
export function createMeter(name: string): { box: HTMLElement; show(energy: number, cost?: number): void } {
  const box = document.createElement('div'), comb = createComb();
  box.className = 'meter'; box.append(comb.node);
  for (const [key, value] of Object.entries({ role: 'meter', 'aria-label': name, 'aria-valuemin': '0', 'aria-valuemax': String(GAUGE) })) box.setAttribute(key, value);
  return { box, show(energy, cost) { box.setAttribute('aria-valuenow', String(energy)); comb.show(energy, cost); } };
}
```

- [ ] **Step 4: Ajouter les styles** :

```diff
diff --git a/moteur/src/style.css b/moteur/src/style.css
--- a/moteur/src/style.css
+++ b/moteur/src/style.css
@@ -80,2 +80,30 @@ body[data-view] :is(button, a):focus-visible { outline: 3px solid var(--ink); ou
 
+/* The nectar (ui/nectar.ts). Full, empty and spent differ by their line, their size and their hatching: never by the colour alone. */
+.comb { display: block; width: 100%; stroke-linejoin: round; }
+.comb .room { fill: #fff; }
+.comb .honey { fill: var(--honey); }
+.comb .ink { fill: var(--ink); }
+.comb :is(.wall, .glint) { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linecap: round; }
+.comb .glint { stroke-width: 1.6; }
+.comb .empty { fill: none; stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 2.6 2.2; }
+.sheet .energy { justify-content: space-between; gap: 0.7rem; min-height: 3rem; line-height: 1.15; white-space: nowrap; }
+.energy .comb { flex: none; width: 15.6rem; max-width: 72%; }
+.energy b { display: block; }
+.energy-now { font-size: 1.375rem; }
+.map .meter { margin-top: 0.45rem; padding: 0.4rem 0.6rem; border: var(--line); border-radius: 4px; background: var(--paper); } /* honey on honey would not be seen */
+@media (max-height: 44rem) { .map .meter { width: 11rem; } } /* a small phone: the names of the halts need the room */
+.bulletin .meter { width: 15.6rem; margin: 0.2rem 0 0.3rem; } /* no wider: the bee drinks her coffee above */
+.together { white-space: nowrap; }
+.sign { width: 14px; height: 16px; vertical-align: -0.2em; } /* the grid it is drawn on */
+.sign .drop { fill: var(--honey); stroke: currentColor; stroke-width: 1.2; stroke-linejoin: round; }
+.sign .full { fill: currentColor; }
+.sign .thin { fill: none; stroke: currentColor; stroke-linecap: round; }
+.sign.big { width: 23px; height: 23px; }
+.big .drop { stroke-width: 1.7; }
+.hive { fill: var(--honey); stroke: var(--ink); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
+.together .hive { width: 1.2em; height: 1.2em; margin-right: 0.2em; vertical-align: -0.2em; }
+.hive .door { fill: var(--ink); stroke-width: 0.6; }
+.chart .hive path { fill: var(--honey); stroke: var(--ink); }
+.chart .hive .door { fill: var(--ink); }
+
 /* The edge of the map: a graduated frame, with the coordinates in its margin. */
@@ -381,2 +409,3 @@ dialog.paper div > button.go { margin: 0.8rem 0 0; background: var(--honey); }
   [data-view=tunnel] #moment { margin-bottom: calc(0.7rem + env(safe-area-inset-bottom)); } /* no sheet under it */
+  .map .meter { display: none; } /* the figures say it, and the list needs the room */
   .panel { max-height: 100dvh; padding-top: 0.3rem; }
```

- [ ] **Step 5: Vérifier et valider** — `node --test moteur/src/ui/nectar.test.ts` ; attendu : tout passe. Puis `git add -A && node outils/check.mjs` ; attendu :
  `all good`. Commit : « Dessine le rayon de nectar, son signe et la ruche des villages ».

---

### Task 2: Les mots, et le rayon du tableau de vol

Les textes et ce qui les écrit changent ensemble : un `¤` que rien ne remplace s'afficherait tel quel.

**Files:**
- Modify: `traductions/fr.json`, `traductions/en.json`, `moteur/src/ui/deck.ts`, `halts.ts`, `bulletin.ts`, `map.ts`, `moteur/src/style.css`
- Test: `moteur/src/ui/nectar.test.ts`, `deck.test.ts`, `halts.test.ts`, `bulletin.test.ts`, `map.test.ts`

**Interfaces:**
- `journeyWords(…).energy` rend « 64 ¤ » : le mot « Nectar » est écrit à part, une fois. `stopWords` et `innWords` rendent leurs phrases avec `¤` et `⌂`.
- Un `textContent` lu dans la page ne contient ni `¤` ni `⌂` : il contient « de nectar » là où `said` est donné.

- [ ] **Step 1: Mettre les tests au rouge** :

```diff
diff --git a/moteur/src/ui/bulletin.test.ts b/moteur/src/ui/bulletin.test.ts
--- a/moteur/src/ui/bulletin.test.ts
+++ b/moteur/src/ui/bulletin.test.ts
@@ -34,3 +34,3 @@ const state = {
 test('what the inn says: where she is, her gauge as it climbs, how far it goes', () => {
-  assert.deepEqual(innWords(fr, state), { where: 'À l’auberge : Arc-en-Cire.', gauge: 'Énergie 64. Pleine dans 3\u00a0h\u00a036.', coffee: '', reach: 'À portée : 3 haltes, jusqu’à Rive-Bourdonnante.' });
+  assert.deepEqual(innWords(fr, state), { where: 'À l’auberge : ⌂Arc-en-Cire.', gauge: 'Nectar 64\u00a0¤. Plein dans 3\u00a0h\u00a036.', coffee: '', reach: 'À portée : 3 haltes, jusqu’à ⌂Rive-Bourdonnante.' });
   assert.equal(innWords(fr, { ...state, halt: null }).where, 'Auberge de fortune, au bord de la ligne.');
@@ -39,3 +39,3 @@ test('the coffee promises what it really gives, and nothing to a full gauge', ()
   const coffee = (energy: number, coffee = true) => innWords(fr, { ...state, coffee, flight: { ...state.flight, t: now, energy } }).coffee;
-  assert.deepEqual([64, 90, 94.5, 95].map(energy => coffee(energy)), ['Café du matin offert : +10.', 'Café du matin offert : +10.', 'Café du matin offert : +5.', 'Café du matin offert : +5.']);
+  assert.deepEqual([64, 90, 94.5, 95].map(energy => coffee(energy)), ['Café du matin offert : +10\u00a0¤.', 'Café du matin offert : +10\u00a0¤.', 'Café du matin offert : +5\u00a0¤.', 'Café du matin offert : +5\u00a0¤.']);
   assert.deepEqual([coffee(99.5), coffee(100), coffee(64, false)], ['', '', '']); // less than a point is no gift
@@ -44,6 +44,6 @@ test('the gauge never promises a point she has not, nor an hour too soon', () =>
   const gauge = (later: number) => innWords(fr, { ...state, now: now + later }).gauge;
-  assert.equal(gauge(-MINUTE), 'Énergie 63. Pleine dans 3\u00a0h\u00a037.');
-  assert.equal(gauge(1), 'Énergie 64. Pleine dans 3\u00a0h\u00a036.'); // a millisecond less than 3 h 36
-  assert.equal(gauge(216 * MINUTE - 1), 'Énergie 99. Pleine dans 1\u00a0min.');
-  for (const later of [216 * MINUTE, 40 * HOUR]) assert.equal(gauge(later), 'Énergie 100. La jauge est pleine.');
+  assert.equal(gauge(-MINUTE), 'Nectar 63\u00a0¤. Plein dans 3\u00a0h\u00a037.');
+  assert.equal(gauge(1), 'Nectar 64\u00a0¤. Plein dans 3\u00a0h\u00a036.'); // a millisecond less than 3 h 36
+  assert.equal(gauge(216 * MINUTE - 1), 'Nectar 99\u00a0¤. Plein dans 1\u00a0min.');
+  for (const later of [216 * MINUTE, 40 * HOUR]) assert.equal(gauge(later), 'Nectar 100\u00a0¤. Le plein est fait.');
 });
@@ -59,6 +59,6 @@ test('one halt in reach, none, or none that is known', () => {
   const reach = (stops: Stop[], later = 0) => innWords(fr, { ...state, now: now + later, stops }).reach, far = [stop('Entre-deux-Nectars', { inReach: false, readyAt: now + 72 * MINUTE }), stop('Pollen-les-Melons', { inReach: false, readyAt: now + 5 * HOUR })];
-  assert.equal(reach([stop('Entre-deux-Nectars'), far[1]]), 'À portée : une halte, Entre-deux-Nectars.');
-  assert.equal(reach(far), 'Aucune halte à portée. Entre-\u2060deux-\u2060Nectars\u00a0dans\u00a01\u00a0h\u00a012\u00a0de\u00a0repos.');
-  assert.equal(reach(far, 72 * MINUTE - 1), 'Aucune halte à portée. Entre-\u2060deux-\u2060Nectars\u00a0dans\u00a01\u00a0min\u00a0de\u00a0repos.');
-  assert.equal(reach(far, 72 * MINUTE), 'À portée : une halte, Entre-deux-Nectars.'); // the answer of the server has grown older on this phone
+  assert.equal(reach([stop('Entre-deux-Nectars'), far[1]]), 'À portée : une halte, ⌂Entre-deux-Nectars.');
+  assert.equal(reach(far), 'Aucune halte à portée. ⌂Entre-\u2060deux-\u2060Nectars\u00a0dans\u00a01\u00a0h\u00a012\u00a0de\u00a0repos.');
+  assert.equal(reach(far, 72 * MINUTE - 1), 'Aucune halte à portée. ⌂Entre-\u2060deux-\u2060Nectars\u00a0dans\u00a01\u00a0min\u00a0de\u00a0repos.');
+  assert.equal(reach(far, 72 * MINUTE), 'À portée : une halte, ⌂Entre-deux-Nectars.'); // the answer of the server has grown older on this phone
   assert.equal(reach([]), ''); // landed without the server
diff --git a/moteur/src/ui/deck.test.ts b/moteur/src/ui/deck.test.ts
--- a/moteur/src/ui/deck.test.ts
+++ b/moteur/src/ui/deck.test.ts
@@ -23,5 +23,5 @@ test('in flight, the deck counts from the hour of the server, not from the one o
   const sent: Reading = { ...reading, flight: { ...flight, destination: 203_600 } };
-  assert.deepEqual(words(sent, 'Arc-en-Cire'), { sum: '25 + 11 =', total: '36 km/h', left: '200', halt: 'Vers Arc-en-Cire', sun: 'Elle se pose dans 3\u00a0h\u00a012', energy: 'Énergie 100' });
+  assert.deepEqual(words(sent, 'Arc-en-Cire'), { sum: '25 + 11 =', total: '36 km/h', left: '200', halt: 'Vers ⌂Arc-en-Cire', sun: 'Elle se pose dans 3\u00a0h\u00a012', energy: '100\u00a0¤' });
   const last: Reading = { ...reading, flight: { ...flight, destination: line.length, free: true } };
-  assert.deepEqual(words(last, 'Valensole', HOUR), { sum: '25 + 11 =', total: '36 km/h', left: '164', halt: 'Vers Valensole', sun: 'Elle arrive dans 2\u00a0h\u00a012', energy: 'Énergie 100' });
+  assert.deepEqual(words(last, 'Valensole', HOUR), { sum: '25 + 11 =', total: '36 km/h', left: '164', halt: 'Vers ⌂Valensole', sun: 'Elle arrive dans 2\u00a0h\u00a012', energy: '100\u00a0¤' });
   assert.equal(words(sent, null).halt, ''); // her village has moved since: the hour still says when she lands
@@ -30,3 +30,3 @@ test('at rest she has no speed, and the deck says at which inn', () => {
   const resting: Reading = { ...reading, speed: 0, flight: { ...flight, phase: 'resting' } };
-  assert.deepEqual(words(resting, 'Arc-en-Cire', HOUR), { sum: '', total: '0 km/h', left: '200', halt: 'À l’auberge : Arc-en-Cire', sun: 'Elle se repose', energy: 'Énergie 100' });
+  assert.deepEqual(words(resting, 'Arc-en-Cire', HOUR), { sum: '', total: '0 km/h', left: '200', halt: 'À l’auberge : ⌂Arc-en-Cire', sun: 'Elle se repose', energy: '100\u00a0¤' });
   assert.equal(words(resting, null).halt, 'Auberge de fortune');
@@ -35,3 +35,3 @@ test('arrived, the deck says when, in French time', () => {
   const there: Reading = { ...reading, speed: 0, flight: { ...flight, phase: 'arrived', s: line.length, t: Date.parse('2026-06-21T11:08Z') } };
-  assert.deepEqual(words(there, 'Valensole', HOUR), { sum: '', total: '0 km/h', left: '0', halt: 'Elle est à Valensole', sun: 'Arrivée à 13\u00a0h\u00a008', energy: 'Énergie 100' });
+  assert.deepEqual(words(there, 'Valensole', HOUR), { sum: '', total: '0 km/h', left: '0', halt: 'Elle est à Valensole', sun: 'Arrivée à 13\u00a0h\u00a008', energy: '100\u00a0¤' });
   assert.equal(journeyWords(en, 'en', line, there, 'Valensole', receivedAt).sun, 'Arrived at 13:08');
@@ -40,6 +40,6 @@ test('the gauge lives: it climbs at rest, goes down by the kilometre, and never
   const energy = (facts: Partial<Flight>, later = 0) => words({ ...reading, flight: { ...flight, ...facts } }, null, later).energy;
-  assert.equal(energy({ phase: 'resting', t: serverNow - 2 * HOUR, energy: 44 }), 'Énergie 64');
-  assert.equal(energy({ phase: 'resting', t: serverNow - HOUR, energy: 44 }, HOUR), 'Énergie 64');
-  assert.equal(energy({ phase: 'resting', energy: 63.9 }), 'Énergie 63');
-  assert.equal(energy({ destination: 203_600, energy: 80 }, 20 * MINUTE), 'Énergie 68'); // 12 km at 36 km/h
+  assert.equal(energy({ phase: 'resting', t: serverNow - 2 * HOUR, energy: 44 }), '64\u00a0¤');
+  assert.equal(energy({ phase: 'resting', t: serverNow - HOUR, energy: 44 }, HOUR), '64\u00a0¤');
+  assert.equal(energy({ phase: 'resting', energy: 63.9 }), '63\u00a0¤');
+  assert.equal(energy({ destination: 203_600, energy: 80 }, 20 * MINUTE), '68\u00a0¤'); // 12 km at 36 km/h
 });
diff --git a/moteur/src/ui/halts.test.ts b/moteur/src/ui/halts.test.ts
--- a/moteur/src/ui/halts.test.ts
+++ b/moteur/src/ui/halts.test.ts
@@ -15,18 +15,18 @@ const words = (one: Stop, energy = 30, at = now, texts: Record<string, string> =
 test('what is said of a halt: how far, how long, what it costs, and what is missing', () => {
-  assert.equal(words(near), '18 km, 43 min de vol, 18 points');
-  assert.equal(words({ ...near, visited: true }), '18 km, 43 min de vol, 18 points, déjà visité');
-  assert.equal(words(far), '38 km, 1 h 32 de vol. Il manque 8 points : à portée dans 48 min');
-  assert.equal(words(end), '132 km, 5 h 17 de vol. Trop loin d’ici : plus d’une jauge pleine');
-  assert.equal(words({ ...far, visited: true }, 30, now, en), '38 km, 1 h 32 of flight. 8 points short: in reach in 48 min, already visited');
+  assert.equal(words(near), '18 km, 43 min de vol, 18 ¤');
+  assert.equal(words({ ...near, visited: true }), '18 km, 43 min de vol, 18 ¤, déjà visité');
+  assert.equal(words(far), '38 km, 1 h 32 de vol. Il manque 8 ¤ : à portée dans 48 min');
+  assert.equal(words(end), '132 km, 5 h 17 de vol. Trop loin d’ici : plus d’un plein');
+  assert.equal(words({ ...far, visited: true }, 30, now, en), '38 km, 1 h 32 of flight. 8 ¤ short: in reach in 48 min, already visited');
 });
-test('what she needs is rounded up, what it takes to have it too, and one point is one point', () => {
-  assert.equal(words({ ...near, km: 22.4, cost: 22.4 }), '23 km, 43 min de vol, 23 points');
-  assert.match(words(far, 37.2, now + 43.2 * MINUTE), /Il manque 1 point : à portée dans 5 min$/);
-  assert.equal(words({ ...near, km: 0.4, cost: 0.4, lasts: MINUTE }), '1 km, 1 min de vol, 1 point');
+test('what she needs is rounded up, what it takes to have it too, and never less than one', () => {
+  assert.equal(words({ ...near, km: 22.4, cost: 22.4 }), '23 km, 43 min de vol, 23 ¤');
+  assert.match(words(far, 37.2, now + 43.2 * MINUTE), /Il manque 1 ¤ : à portée dans 5 min$/);
+  assert.equal(words({ ...near, km: 0.4, cost: 0.4, lasts: MINUTE }), '1 km, 1 min de vol, 1 ¤');
 });
 test('the coffee to come shortens the wait, not what is missing', () => {
-  assert.match(words({ ...far, readyAt: now + 10 * MINUTE }), /Il manque 8 points : à portée dans 10 min$/); // the sun rises in ten minutes
+  assert.match(words({ ...far, readyAt: now + 10 * MINUTE }), /Il manque 8 ¤ : à portée dans 10 min$/); // the sun rises in ten minutes
 });
 test('a halt that the rest has brought in reach since the answer is in reach', () => {
-  assert.equal(words(far, 38, far.readyAt!), '38 km, 1 h 32 de vol, 38 points');
+  assert.equal(words(far, 38, far.readyAt!), '38 km, 1 h 32 de vol, 38 ¤');
 });
@@ -42,3 +42,3 @@ test('each halt is a button with its name, its place and its words, and says whe
   assert.equal(buttons().length, 4);
-  for (const one of [near, far, end]) for (const text of [one.name, one.place, stopWords(fr, one, now, 30)]) assert.ok(row(one.name).textContent.includes(text), text);
+  for (const one of [near, far, end]) for (const text of [one.name, one.place, stopWords(fr, one, now, 30).replaceAll('¤', 'de nectar')]) assert.ok(row(one.name).textContent.includes(text), text);
   assert.deepEqual([pressed(), halts.picked], [[], null]);
diff --git a/moteur/src/ui/map.test.ts b/moteur/src/ui/map.test.ts
--- a/moteur/src/ui/map.test.ts
+++ b/moteur/src/ui/map.test.ts
@@ -118,3 +118,3 @@ function choosing(what = offer) {
   const halts = () => all.dialog.all('button').slice(0, -3), go = () => all.dialog.all('button').at(-3)!, classes = () => all.dialog.all('circle').map(c => c.attributes.class);
-  return { ...all, choose, halts, go, classes, seen: () => all.dialog.all('p').filter(p => !p.hidden && !p.parent!.hidden).map(p => p.textContent).filter(Boolean) };
+  return { ...all, choose, halts, go, classes, seen: () => all.dialog.all('p').filter(p => !p.hidden && !p.parent!.hidden).map(p => p.textContent.replaceAll('\u00a0', ' ')).filter(Boolean) };
 }
@@ -126,3 +126,3 @@ test('at the inn the big map is the choice: the halts, lit or grey, and a depart
   assert.deepEqual([dialog.open, page.activeElement === halts()[0]], [true, true]);
-  assert.deepEqual(seen(), ['À l’auberge', 'Arc-en-Cire', 'Énergie 64 : 64 km de portée']);
+  assert.deepEqual(seen(), ['À l’auberge', 'Arc-en-Cire', '64 de nectar : 64 km de portée']);
   assert.equal(halts().length, stops.length);
@@ -138,5 +138,5 @@ test('the head of the choice says the coffee, for what it gives, and an inn of f
   const seen = (what: Partial<Offer>) => { const { map, choose, seen } = choosing({ ...offer, ...what }); map.open(); choose(); return seen(); };
-  assert.equal(seen({ coffee: true })[2], 'Énergie 64 : 64 km de portée, 10 de plus avec le café');
-  assert.equal(seen({ coffee: true, energy: 94.6 })[2], 'Énergie 94 : 94 km de portée, 5 de plus avec le café');
-  assert.equal(seen({ coffee: true, energy: 100 })[2], 'Énergie 100 : 100 km de portée');
+  assert.equal(seen({ coffee: true })[2], '64 de nectar : 64 km de portée, 10 de plus avec le café');
+  assert.equal(seen({ coffee: true, energy: 94.6 })[2], '94 de nectar : 94 km de portée, 5 de plus avec le café');
+  assert.equal(seen({ coffee: true, energy: 100 })[2], '100 de nectar : 100 km de portée');
   assert.deepEqual(seen({ halt: null }).slice(0, 2), ['Auberge de fortune', placeWords(fr, 'fr', places as Place[], orange.s).commune]);
diff --git a/moteur/src/ui/nectar.test.ts b/moteur/src/ui/nectar.test.ts
--- a/moteur/src/ui/nectar.test.ts
+++ b/moteur/src/ui/nectar.test.ts
@@ -2,2 +2,4 @@ import assert from 'node:assert/strict';
 import test from 'node:test';
+import en from '../../../traductions/en.json' with { type: 'json' };
+import fr from '../../../traductions/fr.json' with { type: 'json' };
 import { fakePage, type FakeNode } from './dom.fake.ts';
@@ -37 +39,4 @@ test('a text shows its pictures, and says « de nectar » where it is asked to',
 });
+test('no text for the player speaks of energy or of points any more', () => {
+  for (const texts of [fr, en]) for (const [key, text] of Object.entries(texts)) if (!key.startsWith('admin.') && key !== 'sheet.highest') assert.doesNotMatch(text.replace(/\{\w+\}/g, ''), /énergie|energy|\bpoints?\b/i, key);
+});
```

- [ ] **Step 2: Les voir échouer** — `node --test "moteur/src/ui/*.test.ts" "commun/i18n.test.ts"` ; attendu : les phrases disent encore « Énergie » et « points ».
- [ ] **Step 3: Changer les textes**, dans les deux langues :

```diff
diff --git a/traductions/en.json b/traductions/en.json
--- a/traductions/en.json
+++ b/traductions/en.json
@@ -118,4 +118,4 @@
   "deck.left": "{km} km.",
-  "deck.bound": "Heading for {name}",
-  "deck.inn": "At the inn: {name}",
+  "deck.bound": "Heading for ⌂{name}",
+  "deck.inn": "At the inn: ⌂{name}",
   "deck.camp": "A makeshift inn",
@@ -127,3 +127,5 @@
   "deck.arrived": "Arrived at {time}",
-  "deck.energy": "Energy {energy}",
+  "nectar.name": "Nectar",
+  "nectar.count": "{count}\u00a0¤",
+  "nectar.said": "nectar",
   "why.place": "The town under her wings, from IGN data. The line guides her from Lyon to Valensole.",
@@ -133,3 +135,3 @@
   "why.sun": "She flies to the halt that was chosen, by day and by night.",
-  "why.energy": "Her stamina is made up: a real forager flies about 59 km a day. Here, a kilometre costs {perKm} point, and an hour at the inn gives back {perHour}.",
+  "why.energy": "Her stamina is made up: a real forager flies about 59 km a day. Here, a kilometre costs {perKm}\u00a0¤, and an hour at the inn gives back {perHour}\u00a0¤.",
   "buttons.label": "Controls",
@@ -161,11 +163,10 @@
   "map.camp": "A makeshift inn",
-  "map.energy": "Energy {energy}: {km} km in reach",
+  "map.energy": "{energy}\u00a0¤: {km} km in reach",
+  "map.cost": "{cost}\u00a0¤ to get there, {left} left",
   "map.coffee": ", {km} more with the coffee",
   "halts.label": "The halts ahead of her",
-  "halts.plain": "{km} km, {time} of flight, {points}",
+  "halts.plain": "{km} km, {time} of flight, {points}\u00a0¤",
   "halts.visited": ", already visited",
-  "halts.missing": "{km} km, {time} of flight. {points} short: in reach in {wait}",
-  "halts.never": "{km} km, {time} of flight. Too far from here: more than a full gauge",
-  "halts.point": "{count} point",
-  "halts.points": "{count} points",
+  "halts.missing": "{km} km, {time} of flight. {points}\u00a0¤ short: in reach in {wait}",
+  "halts.never": "{km} km, {time} of flight. Too far from here: more than she can carry",
   "halts.pick": "Choose a halt",
@@ -233,10 +234,10 @@
   "bulletin.sister": "Sister no. {sister}, {pseudo}’s hive",
-  "bulletin.inn": "At the inn: {name}.",
+  "bulletin.inn": "At the inn: ⌂{name}.",
   "bulletin.camp": "A makeshift inn, beside the line.",
-  "bulletin.gauge": "Energy {energy}. Full in {time}.",
-  "bulletin.full": "Energy {energy}. The gauge is full.",
-  "bulletin.coffee": "Free morning coffee: +{points}.",
-  "bulletin.reachOne": "In reach: one halt, {name}.",
-  "bulletin.reachMany": "In reach: {count} halts, as far as {name}.",
-  "bulletin.reachNone": "No halt in reach. {name}\u00a0after\u00a0{time}\u00a0of\u00a0rest.",
+  "bulletin.gauge": "Nectar {energy}\u00a0¤. Full in {time}.",
+  "bulletin.full": "Nectar {energy}\u00a0¤. She can carry no more.",
+  "bulletin.coffee": "Free morning coffee: +{points}\u00a0¤.",
+  "bulletin.reachOne": "In reach: one halt, ⌂{name}.",
+  "bulletin.reachMany": "In reach: {count} halts, as far as ⌂{name}.",
+  "bulletin.reachNone": "No halt in reach. ⌂{name}\u00a0after\u00a0{time}\u00a0of\u00a0rest.",
   "bulletin.wind": "The wind on her way, hour by hour",
diff --git a/traductions/fr.json b/traductions/fr.json
--- a/traductions/fr.json
+++ b/traductions/fr.json
@@ -118,4 +118,4 @@
   "deck.left": "{km} km.",
-  "deck.bound": "Vers {name}",
-  "deck.inn": "À l’auberge : {name}",
+  "deck.bound": "Vers ⌂{name}",
+  "deck.inn": "À l’auberge : ⌂{name}",
   "deck.camp": "Auberge de fortune",
@@ -127,3 +127,5 @@
   "deck.arrived": "Arrivée à {time}",
-  "deck.energy": "Énergie {energy}",
+  "nectar.name": "Nectar",
+  "nectar.count": "{count}\u00a0¤",
+  "nectar.said": "de nectar",
   "why.place": "La commune sous ses ailes, d’après l’IGN. La ligne la guide de Lyon à Valensole.",
@@ -133,3 +135,3 @@
   "why.sun": "Elle vole jusqu’à la halte choisie, de jour comme de nuit.",
-  "why.energy": "Son endurance est inventée : une vraie butineuse vole environ 59 km par jour. Ici, un kilomètre coûte {perKm} point, et une heure d’auberge en rend {perHour}.",
+  "why.energy": "Son endurance est inventée : une vraie butineuse vole environ 59 km par jour. Ici, un kilomètre coûte {perKm}\u00a0¤, et une heure d’auberge en rend {perHour}\u00a0¤.",
   "buttons.label": "Commandes",
@@ -161,11 +163,10 @@
   "map.camp": "Auberge de fortune",
-  "map.energy": "Énergie {energy} : {km} km de portée",
+  "map.energy": "{energy}\u00a0¤ : {km} km de portée",
+  "map.cost": "{cost}\u00a0¤ pour y aller, il en restera {left}",
   "map.coffee": ", {km} de plus avec le café",
   "halts.label": "Les haltes devant elle",
-  "halts.plain": "{km} km, {time} de vol, {points}",
+  "halts.plain": "{km} km, {time} de vol, {points}\u00a0¤",
   "halts.visited": ", déjà visité",
-  "halts.missing": "{km} km, {time} de vol. Il manque {points} : à portée dans {wait}",
-  "halts.never": "{km} km, {time} de vol. Trop loin d’ici : plus d’une jauge pleine",
-  "halts.point": "{count} point",
-  "halts.points": "{count} points",
+  "halts.missing": "{km} km, {time} de vol. Il manque {points}\u00a0¤ : à portée dans {wait}",
+  "halts.never": "{km} km, {time} de vol. Trop loin d’ici : plus d’un plein",
   "halts.pick": "Choisis une halte",
@@ -233,10 +234,10 @@
   "bulletin.sister": "Sœur n° {sister}, ruchée de {pseudo}",
-  "bulletin.inn": "À l’auberge : {name}.",
+  "bulletin.inn": "À l’auberge : ⌂{name}.",
   "bulletin.camp": "Auberge de fortune, au bord de la ligne.",
-  "bulletin.gauge": "Énergie {energy}. Pleine dans {time}.",
-  "bulletin.full": "Énergie {energy}. La jauge est pleine.",
-  "bulletin.coffee": "Café du matin offert : +{points}.",
-  "bulletin.reachOne": "À portée : une halte, {name}.",
-  "bulletin.reachMany": "À portée : {count} haltes, jusqu’à {name}.",
-  "bulletin.reachNone": "Aucune halte à portée. {name}\u00a0dans\u00a0{time}\u00a0de\u00a0repos.",
+  "bulletin.gauge": "Nectar {energy}\u00a0¤. Plein dans {time}.",
+  "bulletin.full": "Nectar {energy}\u00a0¤. Le plein est fait.",
+  "bulletin.coffee": "Café du matin offert : +{points}\u00a0¤.",
+  "bulletin.reachOne": "À portée : une halte, ⌂{name}.",
+  "bulletin.reachMany": "À portée : {count} haltes, jusqu’à ⌂{name}.",
+  "bulletin.reachNone": "Aucune halte à portée. ⌂{name}\u00a0dans\u00a0{time}\u00a0de\u00a0repos.",
   "bulletin.wind": "Le vent sur sa route, heure par heure",
```

- [ ] **Step 4: Écrire par `writeText`**, et mettre le rayon à la place de la barre :

```diff
diff --git a/moteur/src/style.css b/moteur/src/style.css
--- a/moteur/src/style.css
+++ b/moteur/src/style.css
@@ -77,4 +77,2 @@ body[data-view] :is(button, a):focus-visible { outline: 3px solid var(--ink); ou
 .icon .honey { fill: var(--honey); }
-.gauge { flex: 1; height: 0.65rem; border: var(--line); background: repeating-linear-gradient(90deg, var(--ink) 0 10%, var(--honey) 10% 20%); }
-.gauge i { display: block; height: 100%; margin-left: auto; border-left: 2.5px solid var(--ink); background: #fff; } /* what is spent */
 
diff --git a/moteur/src/ui/bulletin.ts b/moteur/src/ui/bulletin.ts
--- a/moteur/src/ui/bulletin.ts
+++ b/moteur/src/ui/bulletin.ts
@@ -8,2 +8,3 @@ import { atLeast, clock, type Language } from './format.ts';
 import { giftOf, isInReach } from './halts.ts';
+import { writeText } from './nectar.ts';
 
@@ -58,2 +59,3 @@ export function createBulletin(texts: Texts, lang: Language, openNumber: () => v
   hive.onclick = openNumber;
+  const said = t(texts, 'nectar.said');
   let drawn: State['wind48'] | null = null;
@@ -64,3 +66,3 @@ export function createBulletin(texts: Texts, lang: Language, openNumber: () => v
       write(hive, say(sister > 1 ? 'sister' : 'hive', { pseudo, sister }));
-      write(where, words.where); write(gauge, words.gauge); write(coffee, words.coffee); write(reach, words.reach);
+      writeText(where, words.where); writeText(gauge, words.gauge); writeText(coffee, words.coffee, said); writeText(reach, words.reach);
       if (drawn === wind48) return;
diff --git a/moteur/src/ui/deck.ts b/moteur/src/ui/deck.ts
--- a/moteur/src/ui/deck.ts
+++ b/moteur/src/ui/deck.ts
@@ -1,3 +1,3 @@
 // The flight deck: six values read without touching, drawn as a travel map (rules, sections 6.1 and 6.7).
-import { GAUGE, PER_KM, REST_PER_HOUR } from '../../../commun/dosage.ts';
+import { PER_KM, REST_PER_HOUR } from '../../../commun/dosage.ts';
 import { energyAt } from '../../../commun/flight.ts';
@@ -9,2 +9,3 @@ import { createSheet } from './credits.ts';
 import { clock, coordinates, duration, over, skyOf, speedSum, windSide, type Language } from './format.ts';
+import { BIG_SIGN, createComb, writeText } from './nectar.ts';
 
@@ -51,3 +52,3 @@ export function journeyWords(texts: Texts, lang: Language, line: Line, reading:
     sun: there ? say('deck.arrived', { time: unbroken(clock(flight.t, lang)) }) : flying ? say(flight.destination === line.length ? 'deck.arrives' : 'deck.lands', { time: unbroken(duration(landsAt - serverTime(reading, localNow))) }) : say('deck.rests'),
-    energy: say('deck.energy', { energy: Math.floor(gaugeOf(reading, line, localNow)) }), // never a point she has not
+    energy: say('nectar.count', { count: Math.floor(gaugeOf(reading, line, localNow)) }), // never a point she has not
   };
@@ -58,3 +59,3 @@ export function createDeck(texts: Texts, lang: Language, line: Line, places: Pla
   const communes = places.filter(place => place.kind === 'commune'), whole = (v: number) => (Math.round(v) || 0).toLocaleString(lang), say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
-  const band = document.createElement('header'), sheet = document.createElement('section');
+  const said = say('nectar.said'), band = document.createElement('header'), sheet = document.createElement('section');
   band.className = 'band'; sheet.className = 'sheet'; sheet.setAttribute('aria-label', say('deck.label'));
@@ -63,6 +64,8 @@ export function createDeck(texts: Texts, lang: Language, line: Line, places: Pla
     ${value('sky', `${icon('sky-icon')}<b class="sky-now"></b>`)}${value('sun', `${icon('sun-icon', SUN)}<b class="sun-now"></b>`)}
-    ${value('energy', '<b class="energy-now"></b><i class="gauge"><i></i></i>')}<p class="margin west"><span></span></p><p class="margin east"><span></span></p>`;
+    ${value('energy', '<span><b class="energy-name"></b><b class="energy-now"></b></span>')}<p class="margin west"><span></span></p><p class="margin east"><span></span></p>`;
   document.body.append(band, sheet);
+  const comb = createComb();
+  sheet.querySelector('.energy')!.append(comb.node);
   const find = <T extends Element>(selector: string) => (band.querySelector<T>(selector) ?? sheet.querySelector<T>(selector))!;
-  const write = (selector: string) => { const node = find(selector); return (text: string) => { if (node.textContent !== text) node.textContent = text; }; };
+  const write = (selector: string) => { const node = find(selector); return (text: string) => writeText(node, text, said); };
   const draw = (selector: string, name: string) => { const node = find(selector); return (drawn: string) => { if (node.getAttribute(name) !== drawn) node.setAttribute(name, drawn); }; };
@@ -70,4 +73,4 @@ export function createDeck(texts: Texts, lang: Language, line: Line, places: Pla
   const why = createSheet(texts), reason = why.body.appendChild(document.createElement('p'));
-  for (const button of [...band.querySelectorAll<HTMLElement>('.value'), ...sheet.querySelectorAll<HTMLElement>('.value')]) button.onclick = () => { reason.textContent = say(`why.${button.dataset.why}`, { perKm: PER_KM, perHour: REST_PER_HOUR }); why.open(); };
-  write('.marker text')(say('deck.marker'));
+  for (const button of [...band.querySelectorAll<HTMLElement>('.value'), ...sheet.querySelectorAll<HTMLElement>('.value')]) button.onclick = () => { writeText(reason, say(`why.${button.dataset.why}`, { perKm: PER_KM, perHour: REST_PER_HOUR }), said); why.open(); };
+  write('.marker text')(say('deck.marker')); write('.energy-name')(say('nectar.name'));
 
@@ -75,5 +78,5 @@ export function createDeck(texts: Texts, lang: Language, line: Line, places: Pla
   ['deck.north', 'deck.east', 'deck.south', 'deck.west'].forEach((key, i) => { points[i].textContent = say(key); });
-  const [setOver, setCommune, setDepartment, setSum, setTotal, setWind, setMarker, setLeft, setHalt, setSky, setSun, setEnergy, setWest, setEast] =
-    ['.over', '.commune', '.department', '.sum', '.total', '.cap', '.marker .big', '.left', '.halt', '.sky-now', '.sun-now', '.energy-now', '.west span', '.east span'].map(write);
-  const turnCard = draw('.card', 'transform'), turnWind = draw('.wind', 'transform'), hideWind = draw('.wind', 'visibility'), spent = find<HTMLElement>('.gauge i').style;
+  const [setOver, setCommune, setDepartment, setSum, setTotal, setWind, setMarker, setLeft, setHalt, setSky, setSun, setWest, setEast] =
+    ['.over', '.commune', '.department', '.sum', '.total', '.cap', '.marker .big', '.left', '.halt', '.sky-now', '.sun-now', '.west span', '.east span'].map(write);
+  const energyNow = find('.energy-now'), turnCard = draw('.card', 'transform'), turnWind = draw('.wind', 'transform'), hideWind = draw('.wind', 'visibility');
   let icons = '', turned = NaN;
@@ -105,3 +108,3 @@ export function createDeck(texts: Texts, lang: Language, line: Line, places: Pla
       setSun(words.sun);
-      setEnergy(words.energy); spent.width = `${(1 - gaugeOf(reading, line, localNow) / GAUGE) * 100}%`; // the attribute would break the content security policy
+      writeText(energyNow, words.energy, said, BIG_SIGN); comb.show(Math.floor(gaugeOf(reading, line, localNow)));
     },
diff --git a/moteur/src/ui/halts.ts b/moteur/src/ui/halts.ts
--- a/moteur/src/ui/halts.ts
+++ b/moteur/src/ui/halts.ts
@@ -5,2 +5,3 @@ import { t, type Texts } from '../../../commun/i18n.ts';
 import { atLeast } from './format.ts';
+import { HIVE, writeText } from './nectar.ts';
 
@@ -13,3 +14,3 @@ export const giftOf = (energy: number, coffee: boolean): number => (coffee ? Mat
 export function stopWords(texts: Texts, stop: Stop, now: number, energy: number): string {
-  const say = (key: string, values?: Record<string, string | number>) => t(texts, `halts.${key}`, values), points = (value: number) => { const count = Math.max(1, Math.ceil(value)); return say(count > 1 ? 'points' : 'point', { count }); };
+  const say = (key: string, values?: Record<string, string | number>) => t(texts, `halts.${key}`, values), points = (value: number) => Math.max(1, Math.ceil(value));
   const way = { km: Math.ceil(stop.km), time: atLeast(stop.lasts) }, visited = stop.visited ? say('visited') : '';
@@ -51,3 +52,3 @@ export function createHalts(texts: Texts, picked: () => void, leave: (village: s
     button.type = 'button'; button.onclick = () => pick(stop.id);
-    put('b', stop.name); put('i', stop.place);
+    writeText(put('b'), HIVE + stop.name); put('i', stop.place);
     return { button, words: put('small'), stop };
@@ -62,3 +63,3 @@ export function createHalts(texts: Texts, picked: () => void, leave: (village: s
       if (stops.map(({ id }) => id).join() !== rows.map(({ stop }) => stop.id).join()) { list.replaceChildren(); rows = stops.map(add); } // or the focus would go at each picture
-      rows.forEach((row, i) => { row.stop = stops[i]; row.button.className = isInReach(row.stop, now) ? '' : 'far'; write(row.words, stopWords(texts, row.stop, now, energy)); });
+      rows.forEach((row, i) => { row.stop = stops[i]; row.button.className = isInReach(row.stop, now) ? '' : 'far'; writeText(row.words, stopWords(texts, row.stop, now, energy), t(texts, 'nectar.said')); });
       mark();
diff --git a/moteur/src/ui/map.ts b/moteur/src/ui/map.ts
--- a/moteur/src/ui/map.ts
+++ b/moteur/src/ui/map.ts
@@ -11,2 +11,3 @@ import type { Language } from './format.ts';
 import { createHalts, giftOf, isInReach } from './halts.ts';
+import { HIVE, writeText } from './nectar.ts';
 
@@ -113,3 +114,3 @@ export function createMap(texts: Texts, lang: Language, line: Line, places: Plac
     const gift = offer ? giftOf(offer.energy, offer.coffee) : 0, reach = (points: number) => Math.floor(points / PER_KM);
-    const write = (node: Element, text: string) => { if (node.textContent !== text) node.textContent = text; };
+    const write = (node: Element, text: string) => writeText(node, text, say('nectar.said'));
     const km = town && town.metres / 1000;
@@ -117,3 +118,3 @@ export function createMap(texts: Texts, lang: Language, line: Line, places: Plac
     halts.show(offer?.stops ?? [], serverTime(reading, localNow), (offer?.energy ?? 0) + gift);
-    write(above, offer ? say(offer.halt ? 'map.inn' : 'map.camp') : where.over); write(commune, offer?.halt?.name ?? where.commune);
+    write(above, offer ? say(offer.halt ? 'map.inn' : 'map.camp') : where.over); write(commune, offer?.halt ? HIVE + offer.halt.name : where.commune);
     write(next, offer ? say('map.energy', { energy: Math.floor(offer.energy), km: reach(offer.energy) }) + (gift ? say('map.coffee', { km: reach(gift) }) : '') : km ? say('map.next', { name: town.name, km: Math.max(0.1, km).toLocaleString(lang, { maximumFractionDigits: km < 9.95 ? 1 : 0 }) }) : '');
```

- [ ] **Step 5: Vérifier et valider** — `node --test "moteur/src/ui/*.test.ts" "commun/i18n.test.ts"`, puis `git add -A && node outils/check.mjs` ; attendu : `all good`. Commit : « Compte le nectar
  avec son signe, à la place de l'énergie et des points ».

---

### Task 3: Le rayon à l'auberge et au choix, avec ce que le vol coûtera

**Files:**
- Modify: `moteur/src/ui/bulletin.ts`, `moteur/src/ui/map.ts`
- Test: `moteur/src/ui/map.test.ts`

- [ ] **Step 1: Écrire le test rouge** :

```diff
diff --git a/moteur/src/ui/map.test.ts b/moteur/src/ui/map.test.ts
--- a/moteur/src/ui/map.test.ts
+++ b/moteur/src/ui/map.test.ts
@@ -136,2 +136,11 @@ test('at the inn the big map is the choice: the halts, lit or grey, and a depart
 });
+test('a halt that is picked says what it takes and what will be left, the coffee counted, and nothing when it is out of reach', () => {
+  const { map, choose, halts, seen, dialog } = choosing({ ...offer, coffee: true }), meter = () => dialog.all('div').find(({ className }) => className === 'meter')!;
+  map.open(); choose();
+  assert.deepEqual([seen()[2], meter().attributes['aria-valuenow'], meter().hidden], ['64 de nectar : 64 km de portée, 10 de plus avec le café', '64', false]);
+  halts()[1].click(); // Cavaillon, 38 km
+  assert.deepEqual([seen()[2], meter().attributes['aria-valuenow']], ['38 de nectar pour y aller, il en restera 36', '74']);
+  halts()[3].click();
+  assert.deepEqual([seen()[2], meter().attributes['aria-valuenow']], ['64 de nectar : 64 km de portée, 10 de plus avec le café', '64']);
+});
 test('the head of the choice says the coffee, for what it gives, and an inn of fortune by its commune', () => {
```

- [ ] **Step 2: Le voir échouer** — `node --test moteur/src/ui/map.test.ts` ; attendu : aucun élément `meter`.
- [ ] **Step 3: Poser les deux jauges** :

```diff
diff --git a/moteur/src/ui/bulletin.ts b/moteur/src/ui/bulletin.ts
--- a/moteur/src/ui/bulletin.ts
+++ b/moteur/src/ui/bulletin.ts
@@ -8,3 +8,3 @@ import { atLeast, clock, type Language } from './format.ts';
 import { giftOf, isInReach } from './halts.ts';
-import { writeText } from './nectar.ts';
+import { createMeter, writeText } from './nectar.ts';
 
@@ -59,3 +59,4 @@ export function createBulletin(texts: Texts, lang: Language, openNumber: () => v
   hive.onclick = openNumber;
-  const said = t(texts, 'nectar.said');
+  const meter = createMeter(t(texts, 'nectar.name')), said = t(texts, 'nectar.said');
+  gauge.after(meter.box);
   let drawn: State['wind48'] | null = null;
@@ -67,2 +68,3 @@ export function createBulletin(texts: Texts, lang: Language, openNumber: () => v
       writeText(where, words.where); writeText(gauge, words.gauge); writeText(coffee, words.coffee, said); writeText(reach, words.reach);
+      meter.show(Math.floor(energyAt(state.flight, state.now)));
       if (drawn === wind48) return;
diff --git a/moteur/src/ui/map.ts b/moteur/src/ui/map.ts
--- a/moteur/src/ui/map.ts
+++ b/moteur/src/ui/map.ts
@@ -11,3 +11,3 @@ import type { Language } from './format.ts';
 import { createHalts, giftOf, isInReach } from './halts.ts';
-import { HIVE, writeText } from './nectar.ts';
+import { HIVE, createMeter, writeText } from './nectar.ts';
 
@@ -102,3 +102,4 @@ export function createMap(texts: Texts, lang: Language, line: Line, places: Plac
   dialog.className = 'map'; dialog.ariaLabel = say('map.label');
-  const halts = createHalts(texts, () => draw(), leave), small = picture(button, 12), head = add('div', 'head'), above = add('p', 'over', head), commune = add('p', 'commune', head), next = add('p', 'next', head), news = add('p', 'said', head), big = picture(dialog, 16), foot = add('div', 'foot');
+  const halts = createHalts(texts, () => draw(), leave), small = picture(button, 12), head = add('div', 'head'), above = add('p', 'over', head), commune = add('p', 'commune', head), next = add('p', 'next', head), meter = createMeter(say('nectar.name')), news = add('p', 'said', head), big = picture(dialog, 16), foot = add('div', 'foot');
+  news.before(meter.box);
   const rest = add('div', 'rest', foot);
@@ -115,2 +116,3 @@ export function createMap(texts: Texts, lang: Language, line: Line, places: Plac
     const write = (node: Element, text: string) => writeText(node, text, say('nectar.said'));
+    const picked = offer?.stops.find(stop => stop.id === halts.picked && isInReach(stop, serverTime(reading, localNow))), held = offer ? Math.floor(offer.energy + (picked ? gift : 0)) : 0, cost = picked ? Math.min(held, Math.ceil(picked.cost)) : 0; // what she leaves with has the coffee
     const km = town && town.metres / 1000;
@@ -119,3 +121,4 @@ export function createMap(texts: Texts, lang: Language, line: Line, places: Plac
     write(above, offer ? say(offer.halt ? 'map.inn' : 'map.camp') : where.over); write(commune, offer?.halt ? HIVE + offer.halt.name : where.commune);
-    write(next, offer ? say('map.energy', { energy: Math.floor(offer.energy), km: reach(offer.energy) }) + (gift ? say('map.coffee', { km: reach(gift) }) : '') : km ? say('map.next', { name: town.name, km: Math.max(0.1, km).toLocaleString(lang, { maximumFractionDigits: km < 9.95 ? 1 : 0 }) }) : '');
+    meter.box.hidden = !offer; if (offer) meter.show(held, cost);
+    write(next, picked ? say('map.cost', { cost, left: held - cost }) : offer ? say('map.energy', { energy: Math.floor(offer.energy), km: reach(offer.energy) }) + (gift ? say('map.coffee', { km: reach(gift) }) : '') : km ? say('map.next', { name: town.name, km: Math.max(0.1, km).toLocaleString(lang, { maximumFractionDigits: km < 9.95 ? 1 : 0 }) }) : '');
     write(figure, journey.left); write(left, say('deck.left', { km: journey.left }));
```

- [ ] **Step 4: Vérifier et valider** — `node --test "moteur/src/ui/*.test.ts" "commun/i18n.test.ts"`, puis `git add -A && node outils/check.mjs` ; attendu : `all good`. Commit : « Montre dans le rayon
  ce que le vol coûtera ».

---

### Task 4: La ruche sur la carte

**Files:**
- Modify: `moteur/src/ui/chart.ts` (`Town`, `Label`, `namesIn`), `moteur/src/ui/map.ts`
- Test: `moteur/src/ui/map.test.ts`

`namesIn` réserve la place de la ruche. Le nom et sa ruche forment un bloc, mis là où le nom aurait été : à droite, à gauche, dessous ou dessus.
La largeur vraie du nom vient de `getComputedTextLength`, absent des tests, d'où le `?.`.

- [ ] **Step 1: Écrire le test rouge** :

```diff
diff --git a/moteur/src/ui/map.test.ts b/moteur/src/ui/map.test.ts
--- a/moteur/src/ui/map.test.ts
+++ b/moteur/src/ui/map.test.ts
@@ -145,2 +145,9 @@ test('a halt that is picked says what it takes and what will be left, the coffee
 });
+test('a hive stands before the name of a village, and before no commune', () => {
+  const inn = choosing(); inn.map.open(); inn.choose();
+  const hives = (node: typeof inn.dialog) => node.all('g').filter(g => g.attributes.class === 'hive').length;
+  assert.equal(hives(inn.dialog), inn.names().length);
+  const { show, button, dialog, turn, names } = shown(); show(); button.click(); turn.click();
+  assert.deepEqual([hives(dialog), names().length > 2], [1, true]); // the halt she flies to, among the towns
+});
 test('the head of the choice says the coffee, for what it gives, and an inn of fortune by its commune', () => {
```

- [ ] **Step 2: Le voir échouer** — `node --test moteur/src/ui/map.test.ts` ; attendu : 0 ruche.
- [ ] **Step 3: Dessiner la ruche** :

```diff
diff --git a/moteur/src/ui/chart.ts b/moteur/src/ui/chart.ts
--- a/moteur/src/ui/chart.ts
+++ b/moteur/src/ui/chart.ts
@@ -7,3 +7,3 @@ type Point = { x: number; y: number };
 /** `s`: where she comes over it, as `communeAt` counts; `at`: where she passes closest, and where it is drawn. */
-export type Town = Point & { name: string; s: number; at: number; population: number };
+export type Town = Point & { name: string; s: number; at: number; population: number; /** It is a village of bees: a hive stands before its name. */ hive?: true };
 /** Prepared once for a line: `points` one every 500 m, in Lambert-93 metres. `towns`: each commune once, where she first passes closest, the ends of the line first and then the biggest. `landmarks`: the ones worth announcing, along the line. */
@@ -18,2 +18,3 @@ const AROUND = 36_000, AHEAD = 25_000; // metres (choix de l'agent): the side of
 const MARGIN = 30; // pixels, around the whole line, or what she can reach
+export const HIVE_WIDE = 22; // pixels: the hive before a name, and the space after it
 const TOUCH = 28; // pixels (choix de l'agent): how far from a halt a finger still finds it
@@ -67,3 +68,3 @@ export type Box = { left: number; top: number; right: number; bottom: number };
 /** A name: its town at (x, y), and the middle of its text, at `side` of it. */
-export type Label = Point & { name: string; tx: number; ty: number; anchor: 'start' | 'middle' | 'end' };
+export type Label = Point & { name: string; tx: number; ty: number; anchor: 'start' | 'middle' | 'end'; hive: boolean };
 const meet = (a: Box, b: Box) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
@@ -77,3 +78,3 @@ export function namesIn({ points, towns }: Chart, frame: Frame, size: number, ta
   for (const town of towns) {
-    const at = toPicture(matrix, town), { x, y } = at, wide = town.name.length * size * 0.5, dot = around(at, 4), gap = taken.some(box => meet(box, dot)) ? 17 : size * 0.6;
+    const at = toPicture(matrix, town), { x, y } = at, wide = town.name.length * size * 0.5 + (town.hive ? HIVE_WIDE : 0), dot = around(at, 4), gap = taken.some(box => meet(box, dot)) ? 17 : size * 0.6;
     if (!inside(dot) || full.some(box => meet(box, dot))) continue;
@@ -86,3 +87,3 @@ export function namesIn({ points, towns }: Chart, frame: Frame, size: number, ta
     const { box: taking, tx, ty, anchor } = room;
-    full.push(taking, dot); out.push({ name: town.name, x, y, tx, ty, anchor });
+    full.push(taking, dot); out.push({ name: town.name, x, y, tx, ty, anchor, hive: !!town.hive });
   }
diff --git a/moteur/src/ui/map.ts b/moteur/src/ui/map.ts
--- a/moteur/src/ui/map.ts
+++ b/moteur/src/ui/map.ts
@@ -7,3 +7,3 @@ import { pointAt, type Line, type Place, type Village } from '../../../commun/li
 import { liveS, serverTime, type Reading } from '../live.ts';
-import { around, frameOf, gridHeading, matrixOf, namesIn, nextTown, prepare, stopNear, toPicture, type Frame, type Mode } from './chart.ts';
+import { HIVE_WIDE, around, frameOf, gridHeading, matrixOf, namesIn, nextTown, prepare, stopNear, toPicture, type Frame, type Mode } from './chart.ts';
 import { MARKER, journeyWords, placeWords } from './deck.ts';
@@ -11,3 +11,3 @@ import type { Language } from './format.ts';
 import { createHalts, giftOf, isInReach } from './halts.ts';
-import { HIVE, createMeter, writeText } from './nectar.ts';
+import { HIVE, HIVE_PATHS, createMeter, writeText } from './nectar.ts';
 
@@ -89,7 +89,12 @@ export function createMap(texts: Texts, lang: Language, line: Line, places: Plac
       }
-      const bound = tonight.length && ahead?.halt && mode !== 'near' ? [{ ...pointAt(line, ahead.landsS), name: ahead.halt, s: ahead.landsS, at: ahead.landsS, population: 0 }] : []; // before the towns: it takes the place of the one it stands over
-      const names = choice.length ? { ...chart, towns: choice.map(({ stop: { name, s } }) => ({ ...pointAt(line, s), name, at: s, population: 0 })) } : null;
-      for (const { name: town, x, y, tx, ty, anchor } of namesIn(names ?? { ...chart, towns: [...bound, ...(mode === 'whole' ? chart.towns.filter(p => chart.landmarks.includes(p)) : chart.towns)] }, frame, name, taken)) {
+      const bound = tonight.length && ahead?.halt && mode !== 'near' ? [{ ...pointAt(line, ahead.landsS), name: ahead.halt, s: ahead.landsS, at: ahead.landsS, population: 0, hive: true as const }] : []; // before the towns: it takes the place of the one it stands over
+      const names = choice.length ? { ...chart, towns: choice.map(({ stop: { name, s } }) => ({ ...pointAt(line, s), name, at: s, population: 0, hive: true as const })) } : null;
+      for (const { name: town, x, y, tx, ty, anchor, hive } of namesIn(names ?? { ...chart, towns: [...bound, ...(mode === 'whole' ? chart.towns.filter(p => chart.landmarks.includes(p)) : chart.towns)] }, frame, name, taken)) {
         if (!names) svg('circle', marks, { cx: x, cy: y, r: 3, class: 'town' });
-        svg('text', marks, { x: tx, y: ty, 'text-anchor': anchor, class: 'name' }).textContent = town;
+        const label = svg('text', marks, { x: tx, y: ty, 'text-anchor': anchor, class: 'name' });
+        label.textContent = town;
+        if (!hive) continue;
+        const wide = (label.getComputedTextLength?.() ?? town.length * name * 0.5) + HIVE_WIDE, left = tx - { start: 0, middle: wide / 2, end: wide }[anchor]; // the hive, then the name, as one block where the name had its place
+        label.setAttribute('x', String(left + HIVE_WIDE)); label.setAttribute('text-anchor', 'start');
+        svg('g', marks, { class: 'hive', transform: `translate(${left} ${ty - 10}) scale(.8)` }).innerHTML = HIVE_PATHS;
       }
```

- [ ] **Step 4: Vérifier et valider** — `node --test "moteur/src/ui/*.test.ts" "commun/i18n.test.ts"`, puis `git add -A && node outils/check.mjs` ; attendu : `all good`. Commit : « Pose une ruche devant le
  nom des villages, sur la carte ».

---

### Task 5: Les parcours et les documents

**Files:**
- Modify: `outils/capture.mjs`, `README.md` (20), `docs/passation.md`, `docs/superpowers/specs/2026-12-28-jauge-nectar-design.md`

Dans la page, « 24 [signe] » donne « 24 », un saut de ligne, puis « de nectar » : la partie lue par un lecteur d'écran est hors du flux. D'où les `\\s*`.
`lines` mesurait des rectangles, qu'un dessin dans la phrase multiplie : il compare maintenant la hauteur à une ligne.

- [ ] **Step 1: Mettre à jour les textes attendus** :

```diff
diff --git a/outils/capture.mjs b/outils/capture.mjs
--- a/outils/capture.mjs
+++ b/outils/capture.mjs
@@ -441,6 +441,6 @@ if (options.page === 'rangee') {
   /** The sentences of the bulletin that take more than one line. */
-  const lines = async (name) => { const long = await page.evaluate(() => [...document.querySelectorAll('.bulletin p')].filter((p) => { const range = document.createRange(); range.selectNodeContents(p); return range.getClientRects().length > 1; }).map((p) => p.textContent)); console.log(`${name}: on two lines: ${long.join(' / ') || 'nothing'}`); };
+  const lines = async (name) => { const long = await page.evaluate(() => [...document.querySelectorAll('.bulletin p')].filter((p) => p.clientHeight > 1.5 * parseFloat(getComputedStyle(p).lineHeight)).map((p) => p.textContent)); console.log(`${name}: on two lines: ${long.join(' / ') || 'nothing'}`); };
   if (options.parcours === 'route') {
     const texts = JSON.parse(readFileSync(path(`../traductions/${options.langue}.json`), 'utf8')), START = 'Traboule-Miel', HALT = 'Tuile-Rousse';
-    const says = (key, values = {}) => texts[key].replace(/\{(\w+)\}/g, (_, hole) => values[hole] ?? '\0').replace(/[.*+?()[\]|]/g, '\\$&').replace(/\s/g, '\\s').replaceAll('\0', '.+');
+    const says = (key, values = {}) => texts[key].replace(/[⌂¤]/g, '\0').replace(/\{(\w+)\}/g, (_, hole) => values[hole] ?? '\0').replace(/[.*+?()[\]|]/g, '\\$&').replace(/\s/g, '\\s').replaceAll('\0', '[^]*');
     /** A picture whose every word is there: no hole left open, no line cut by its box. */
@@ -614,11 +614,11 @@ if (options.page === 'rangee') {
     await rests(1, 186_000, 5);
-    await picture('telephone-jour', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*Énergie 64\\. Pleine dans 3\\sh\\s36\\.[^]*À portée : 3 haltes, jusqu’à Rive-Bourdonnante\\.');
+    await picture('telephone-jour', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*Nectar 64\\s*\\. Plein dans 3\\sh\\s36\\.[^]*À portée : 3 haltes, jusqu’à Rive-Bourdonnante\\.');
     await lines('telephone-jour');
     await goTo(started + 8 * HOUR); await seated(); // 23 h in France
-    await picture('telephone-nuit', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*Énergie 100\\.');
+    await picture('telephone-nuit', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*Nectar 100\\s*\\.');
     await rests(1, 190_000, 26);
-    await picture('fortune', 'waiting', 'Auberge de fortune, au bord de la ligne\\.[^]*Café du matin offert : \\+10\\.[^]*À portée : ');
+    await picture('fortune', 'waiting', 'Auberge de fortune, au bord de la ligne\\.[^]*Café du matin offert : \\+10\\s*de nectar\\s*\\.[^]*À portée : ');
     await lines('fortune');
     await rests(1, 203_600, 26);
-    await picture('nom-long', 'waiting', 'À l’auberge : Entre-deux-Nectars\\.[^]*Café du matin offert : \\+10\\.[^]*À portée : ');
+    await picture('nom-long', 'waiting', 'À l’auberge : Entre-deux-Nectars\\.[^]*Café du matin offert : \\+10\\s*de nectar\\s*\\.[^]*À portée : ');
     await lines('nom-long');
@@ -632,3 +632,3 @@ if (options.page === 'rangee') {
     await rests(2, 186_000, 5);
-    await picture('bureau-jour', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*Énergie 64');
+    await picture('bureau-jour', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*Nectar 64');
     await checkShaders(page, 'auberge, bureau');
@@ -838,4 +838,4 @@ if (options.page === 'rangee') {
         const box = (node) => { const { left, right, top, bottom } = node.getBoundingClientRect(), air = node.matches('.name') ? (bottom - top) * 0.15 : 0; return { left, right, top: top + air, bottom: bottom - air, x: left, y: top, width: right - left, height: bottom - top }; }, chart = box(document.querySelector('.map .chart')), meet = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
-        const names = [...document.querySelectorAll('.map .chart .name')], dots = [...document.querySelectorAll('.map .chart .stop')].filter((dot) => meet(box(dot), chart)), go = document.querySelector('.halts .go'), at = box(go);
-        const list = [...names, ...dots], out = names.flatMap((a, i) => list.slice(i + 1).filter((b) => meet(box(a), box(b))).map((b) => `« ${a.textContent} » meets « ${b.textContent || b.getAttribute('class')} »`));
+        const names = [...document.querySelectorAll('.map .chart .name')], hives = [...document.querySelectorAll('.map .chart .hive')], dots = [...document.querySelectorAll('.map .chart .stop')].filter((dot) => meet(box(dot), chart)), go = document.querySelector('.halts .go'), at = box(go);
+        const list = [...names, ...dots, ...hives], out = names.flatMap((a, i) => list.slice(i + 1).filter((b) => meet(box(a), box(b))).map((b) => `« ${a.textContent} » meets « ${b.textContent || b.getAttribute('class')} »`));
         if (!go.contains(document.elementFromPoint(at.x + at.width / 2, at.y + at.height / 2)) || at.bottom > innerHeight) out.push('the departure is not on the screen');
@@ -846,3 +846,3 @@ if (options.page === 'rangee') {
     };
-    const IN_REACH = 'À l’auberge[^]*Arc-en-Cire[^]*Énergie 64 : 64 km de portée[^]*Entre-deux-Nectars[^]*Choisis une halte';
+    const IN_REACH = 'À l’auberge[^]*Arc-en-Cire[^]*64\\s*de nectar\\s*: 64 km de portée[^]*Entre-deux-Nectars[^]*Choisis une halte';
     await settles('Miellette'); await rests(1, 186_000, 5);
@@ -868,3 +868,3 @@ if (options.page === 'rangee') {
     await click('#minimap');
-    await picture('choix-nuit', 'waiting', 'Énergie 97[^]*Choisis une halte', 1500); await tidy('choix-nuit');
+    await picture('choix-nuit', 'waiting', '97\\s*de nectar[^]*Choisis une halte', 1500); await tidy('choix-nuit');
     await page.evaluate(() => [...document.querySelectorAll('.halts .list button')].find((row) => row.matches('.far')).click());
@@ -1054,3 +1054,3 @@ if (options.page === 'rangee') {
   await readSheet(); await closeSheet();
-  await picture('matin', 'waiting', 'Café du matin offert : \\+10\\.');
+  await picture('matin', 'waiting', 'Café du matin offert : \\+10\\s*de nectar\\s*\\.');
   await leaveFor();
@@ -1058,3 +1058,3 @@ if (options.page === 'rangee') {
     await readSheet(); await closeSheet();
-    await page.waitForFunction(() => document.body.dataset.game === 'waiting' && /La jauge est pleine/.test(document.body.innerText), null, { polling: 200, timeout: 200_000 });
+    await page.waitForFunction(() => document.body.dataset.game === 'waiting' && /Le plein est fait/.test(document.body.innerText), null, { polling: 200, timeout: 200_000 });
     await leaveFor();
```

- [ ] **Step 2: Lancer les parcours**, avec `CHROMIUM=<chemin>` si Playwright n'en trouve pas : `npm run build`, puis
  `node outils/capture.mjs --parcours route`, la même avec `--langue en`, puis `--parcours carte`, `--parcours auberge` et `--parcours matin`. Attendu :
  `console: no error` à la fin de chacun. Compte de 5 à 10 minutes par parcours sur une machine sans carte graphique libre.
- [ ] **Step 3: Regarder les images** à 390 × 844, dans `fabrique/bruts/captures/` : `route-7-tableau` (le rayon tient dans sa ligne), `route-8-arrivee`
  (la tasse de l'abeille se voit encore), `carte-5-choix-pris` (les hachures), `route-16-sans-portee` (la ruche et son nom sur la même ligne),
  `carte-2-choix-petit` (360 × 640 : deux noms sur la carte au lieu de cinq, connu et accepté dans la conception), `carte-3-choix-couche` (pas de rayon).
- [ ] **Step 4: Les documents** : `README.md`, ligne 20, « que son nectar permet d'atteindre » ; `docs/passation.md`, une ligne sur la jauge et le tableau
  des fichiers avec `moteur/src/ui/nectar.ts` ; l'état en tête de la conception.
- [ ] **Step 5: Vérifier et valider** — `git add -A && node outils/check.mjs` ; attendu : `all good`. Commit : « Met les parcours et les documents au
  nectar ». Ne pousse pas sans qu'on te le demande.

## Ce que ce plan ne fait pas

- La ruche par sorte de village (au sol, sur l'eau, en l'air) : la donnée n'existe pas encore.
- Un essai sur un vrai téléphone et avec un vrai lecteur d'écran : à demander à OshOEz une fois en ligne.
