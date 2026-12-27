# Report — « alléger les villes »

Worktree `/data/Hyperbzz-moteur`, branch `feat/villes`, from `dev` `6673e8c`. `origin/dev` moved five times during the task (weather, seasons, free flight; objects and trunk; turned view; deployment): merged each time, then `origin/main` `e7cea16` (PostgreSQL, realistic look) in `6849faa`.
`BUDGET` and `referentiel/` are unchanged.

**DONE_WITH_CONCERNS**, head `8684713`. The brief is carried to its end; stopped cleanly on 2026-12-27 for the move to another machine: see « État à l'arrêt », last section. Never reviewed.

## 1. The command

`node outils/budget.mjs [--de 85 --a 100] [--pas 20]`: every line of `referentiel/lignes/`, every 100 m unless `--pas` says otherwise, 390 × 844, 390 × 651, 844 × 390, 844 × 340 and
1280 × 800, settled and while a level of detail takes the place of another; fails with the kilometres over budget. The calculation is
`moteur/src/build/views.ts`, which `build.test.ts` uses too. 8 minutes since `c297310` (the boxes of the horizon are worked out once), half an hour before.

Before any change it gives the numbers of the brief: 745 639 triangles at km 185.3 on a phone (134 views over, the brief said 135), 1 040 917 at km 93.4 and 202
calls on a desktop. 963 desktop views over, not 916: the 62.5 m rows and the bounded view came after the brief's count.

## 2. The budget, before and after

Whole line, 3 179 views per screen, settled. Each cell: most triangles / most draw calls / views over budget.

| State | Phone 390 × 844 | Phone 390 × 651 | Phone on its side, desktop |
|---|---|---|---|
| Before (`40d0785`) | 745 639 / 150 / 134 | 747 559 / 164 / 217 | 1 040 917 / 202 / 963 |
| Plain buildings at level 1, no sheds (`1115b0a`) | 559 847 / 150 / 36 | 585 865 / 164 / 80 | 807 246 / 202 / 780 |
| Flat squares of relief joined (`a32e716`) | 508 946 / 150 / 7 | 528 401 / 164 / 34 | 676 115 / 202 / 694 |
| Plain buildings in full tiles from 500 m (`e990180`) | 507 584 / 150 / 6 | 518 557 / 164 / 30 | 647 499 / 202 / 668 |
| Level-1 towns cut in four (`154e0e1`) | 489 634 / 155 / 5 | 513 517 / 169 / 38 | 581 156 / 211 / 977 |
| Single trees in four triangles at level 1 (`78ee92b`) | 478 282 / 155 / 4 | 497 515 / 169 / 35 | 546 112 / 211 / 963 |
| Lighter near trees, no far shrub shadow (`4d93d43`) | 400 084 / 153 / 1 | 417 295 / 164 / 25 | 495 670 / 208 / 904 |
| Horizon drawn by blocks (`88d1d74`) | 404 564 / 142 / 0 | 433 679 / 153 / 4 | 504 630 / 193 / 326 |
| Plain roads from 400 m, light cells merged (`341663f`) | 446 078 / 119 / 0 | 452 911 / 131 / 1 | 499 114 / 157 / 19 |
| Lighter trees and far buildings again (`6759f27`) | 381 559 / 127 / 0 | 399 396 / 137 / 0 | 468 993 / 156 / 4 |
| Box culling (`68cdb31`) | 384 810 / 117 / 0 | 399 774 / 122 / 0 | 442 711 / 143 / 0 |
| After merging `dev`, rain counted (`cd05782`) | 386 810 / 118 / 0 | 401 774 / 123 / 0 | 444 711 / 144 / 0 |
| **Near trees cast the shadow of their far shape (`39ab4d2`)** | **364 460 / 118 / 0** | **381 120 / 123 / 0** | **427 578 / 144 / 0** |

**Every 100 m was not enough.** Every 10 m around the heavy places, before that last lever, desktop views went up to 467 951 triangles (km 220.46). With it, the whole line
every 20 m (15 894 views per screen settled, 761 swapping) has **0 view over**: phone 364 460 / 125, with the browser bars 381 120 / 129, desktop 427 578 / 149 settled and 425 207 / 150 swapping.
Phone on its side has the numbers of the desktop. That scan ran at `39ab4d2`; no engine lever changed since.

Cutting towns in four raises draw calls and lowers triangles; the two merges that follow pay it back. Margin left on a desktop: 22 422 triangles (5 %) and **no draw call**.

Final run on the final engine code:

```
lyon-valensole, phone 390 × 844, settled: 0 of 3179 views over budget; at most 364460 triangles (km 185.3, tile 844_6339) and 118 draw calls (km 232.8, tile 869_6299)
lyon-valensole, phone 390 × 651, settled: 0 of 3179 views over budget; at most 381120 triangles (km 185.3, tile 844_6339) and 123 draw calls (km 232.8, tile 869_6299)
lyon-valensole, phone 844 × 390, settled: 0 of 3179 views over budget; at most 427578 triangles (km 185.3, tile 844_6339) and 144 draw calls (km 233.1, tile 869_6299)
lyon-valensole, phone 844 × 340, settled: 0 of 3179 views over budget; at most 427578 triangles (km 185.3, tile 844_6339) and 144 draw calls (km 233.1, tile 869_6299)
lyon-valensole, desktop 1280 × 800, settled: 0 of 3179 views over budget; at most 427578 triangles (km 185.3, tile 844_6339) and 144 draw calls (km 233.1, tile 869_6299)
lyon-valensole, phone 390 × 844, while a level takes the place of another: 0 of 728 views over budget; at most 352430 triangles (km 231.4, tile 868_6300) and 118 draw calls (km 232.8, tile 869_6299)
lyon-valensole, phone 390 × 651, while a level takes the place of another: 0 of 728 views over budget; at most 373734 triangles (km 220.5, tile 862_6309) and 123 draw calls (km 232.8, tile 869_6299)
lyon-valensole, phone 844 × 390, while a level takes the place of another: 0 of 728 views over budget; at most 420663 triangles (km 186.1, tile 844_6338) and 150 draw calls (km 234.2, tile 870_6298)
lyon-valensole, phone 844 × 340, while a level takes the place of another: 0 of 728 views over budget; at most 420663 triangles (km 186.1, tile 844_6338) and 150 draw calls (km 234.2, tile 870_6298)
lyon-valensole, desktop 1280 × 800, while a level takes the place of another: 0 of 728 views over budget; at most 420663 triangles (km 186.1, tile 844_6338) and 150 draw calls (km 234.2, tile 870_6298)
budget: every view holds
exit 0
```

The same run on `6849faa`, with the realistic look merged: the same numbers. That look draws the same meshes (a test of the trunk compares the two, triangle for triangle), so one calculation holds for both. In a browser, desktop, realistic,
every 45 km, 8 stops: at most 329 218 triangles and 110 calls, no error.

**The view turned around her** (`node outils/budget-tour.mjs`, 1 272 places, 48 turned views each, 3 screens; « before » is the table of the trunk):

| Screen | Usual view: places over, before → after | Worst usual, after | Turned: places over, before → after | Worst turned, before → after |
|---|---|---|---|---|
| Phone upright | 54 → 0 | 351 505 / 117 | 212 → 0 | 713 502 / 155 → 351 505 / 124 |
| Phone on its side | 401 → 0 | 416 671 / 141 | 990 → 1 | 998 009 / 206 → 436 873 / 153 |
| Desktop | 399 → 0 | 416 671 / 141 | 991 → 1 | 997 689 / 206 → 436 873 / 153 |

The place still over: km 169.25, one view of 48, 3 draw calls too many. Measured whole on `8ff2fc6` plus the change of `c297310`; on `6849faa` the run was stopped at km 275, identical line for line until there.

## 3. Pictures (phone, 390 × 844 at ×2, same camera; bee, clouds and pollen move)

All in `/data/Hyperbzz-moteur/fabrique/bruts/captures/`, git-ignored; I looked at every pair.

| Place | Before | After | What was lost |
|---|---|---|---|
| Valence, km 93 | `avant-93.png` | `apres-93.png` | From 400 m on, façades have no windows: on the large buildings at the back it shows if one looks for it. Skyline, roofs and colours are the same. |
| Orange, km 185.3 | `avant-185.3.png` | `apres-185.3.png` | The big tree under the bee has larger facets. The town looks the same. |
| Lyon, km 6 (heaviest there) | `avant-6.png` | `apres-6.png` | Nothing I can see: the bee is over the Rhône. |
| Lyon, km 0 (denser to the eye, added) | `avant-0.png` | `apres-0.png` | Windows of the last row of buildings; near trees more angular. |
| Forest, km 231.4 (heaviest wood, added) | `avant-231.4.png` | `apres-231.4.png` | Pines lost their forked branches: a straight trunk instead. Larger facets, more angular shadows. |

**What was honestly lost**: the near trees. 86 triangles instead of 200 shows close to the bee, everywhere on the line, not only in towns. It stays in the faceted
style. On a phone alone there would be room to give some back (65 000 triangles); on a desktop there is not.

`apres-*` predate the merges and the shadow lever. `ombre-0.png`, `ombre-185.3.png` and `ombre-231.4.png` show the final engine: shadows on the ground are plainer polygons, and no wrong dark patch shows on the crowns.

The first « after » of km 231.4 showed pine crowns floating above their trunks: a fault of mine in `4d93d43`, fixed in `8d34786` with a test.

Not caused by this task, seen at km 6: white and turquoise shards over the river, where a stream mesh runs along the river's own surface.

## 4. Memory: a leak, fixed

three.js 0.188 keeps an object and its arrays, through the shared material, until the **object** is disposed; `free()` disposed of the geometry only.
Measured in Chromium, phone format, after garbage collection (heap + arrays):

| | Before | After (`9de4b8f`) |
|---|---|---|
| Flight without jumps, km 80 → 100 in 100 m steps | 79 → 486 MB, about 20 MB per km | 75 to 102 MB, 77 at the end |
| Same flight, renderer process | 375 → 817 MB | 402 → 379 MB, peak 527 |
| Four rounds of km 93, 185.3, 6, at km 93 each time | 94, 212, 330, 448 MB | 94, 94, 94, 94 MB |
| Buffers on the card at km 93 | 2 702, then 600 more per round | 2 702 to 2 706 |

**What a real flight keeps over 20 km: nothing more than the tiles around the bee**, about 80 MB, plus 54 to 82 MB of buffers on the graphics card. The page that fell at km 95
earlier fits this leak; I did not reproduce that fall itself.

`--tous-les` now prints what the page holds at each place and fails over 200 MB.

## 5. The full flight

`--page mesure --tous-les 5km --ecran telephone`, build of `7733256` (the last merge touches no engine file), log `fabrique/bruts/tmp/vol-entier.log`, pictures `ligne-telephone-*.png` (I looked at four).

**All 64 stops, km 0 to 315, on one page that never fell: at most 286 733 triangles and 105 draw calls, 70 to 99 MB held, no growth.** The page is moved from stop to stop; it does not fly the 318 km at 25 km/h.

It ended with exit 1, for one line: `ligne-telephone-015: the slider moves nothing`. The tool did not see the tiles start to load within 30 s; the picture and the numbers of km 15 are right. My own eight
parallel counts were then using up the memory of the machine. Km 5 to 20 flown again alone: exit 0, no alert.
An earlier flight had been cut at km 260 by the interruption of the session.

## 6. The seventeen heaviest tiles against the aerial photo

Pictures `photo-<key>.jpg` in the same folder (photo left, tile drawn over it right). Buildings, roads, woods and crops are in place everywhere. Nothing changed in the data.

- **Wrong**: `846_6493` 90 « trees » up to 24.5 m on the river (bridges, moored boats), covered mouth of the small river drawn at the surface; `844_6442` 82 on the Rhône (two
  bridges, a boat); `863_6305` 46 along the Durance bridge, gravel banks given as water; `841_6519` 18 up to 32.5 m over water, two ancient theatres as closed buildings;
  `922_6302` 192 m of buried stream under the old town; `863_6306` 48 m; `850_6333` 15 m, and two basins over a housing estate; `849_6428` 2 m, 4 trees on an intermittent basin;
  `844_6509` about fifty trees on bare gravel; `923_6307` a missing reservoir basin; `901_6291` a basin over a work site.
- **Doubtful**: `891_6295`, a basin in a garden that the photo does not show.
- **Right**: `844_6338`, `841_6520` (7 points on a footbridge), `877_6297`, `844_6441`, `844_6419` (25 trees overhanging the river).
- Everywhere: no railway, no layer gives them.

## 7. The merge

Seven conflicts in the first one. Mine to know: `views.ts` counts the rain as `dev` asked (`2 * DROPS`, 10 fixed calls); `outils/budget-plateau.mjs` uses it instead of its own copy of the count; near walls and `top.ts` share `shapeOf`.
The test of the tops leaves out the plain buildings, which she never comes near. The lamps `dev` lights at night would have stopped dead at 400 m: plain walls now keep their mean light (`cd05782`, red `24231 near, 0 from afar`).
The merge of the turned view: `outils/budget-tour.mjs` had its own copy of the old count and asked to import it once possible; it now uses `views.ts`.
I did not take a picture at night. The before/after pictures were taken before the merge, so that the seasons do not hide the comparison.

## 8. Tests, red then green

| Change | Red | Green |
|---|---|---|
| Leak (`tile.test.ts`) | `node --test moteur/src/scene/tile.test.ts` → `406 !== 444` objects released | pass |
| Trunks (`build.test.ts`) | `--test-name-pattern="trunk of a near"` → AssertionError `broadleaf` | pass |
| Level-1 trees, near trees, cells with few trees (`6759f27`) | `7920 !== 5940`; near tree over 90 triangles; cells with fewer than 30 trees | pass |
| Shadow of the far shape (`39ab4d2`) | budget test at km 217.81, 220.46, 231.39: 458 182, 467 951, 452 706 triangles | pass |
| Box culling (`68cdb31`) | mutations: box shifted → « in view and left out »; test always true → 708 against 415 | pass |

The other levers each have a count over the real heavy tiles in `build.test.ts`, written first. `build.test.ts` also holds the budget at the seventeen heaviest places of
the line, settled and swapping.

On `8684713`: `npm test` 574 pass, 0 fail; `node outils/check.mjs` → `check: 1846 tracked files, all good`; `tsc` clean.

In a browser, build of `7733256` (before the realistic look): `--webgpu` 0 shader or pipeline out of place in 441 pictures; `--perte-gpu` passes. `--veille` passed much earlier, before any merge. **Not run again on the head.** `--perte-gpu` failed in three runs of six with
« 1 or 2 shader(s) compiled after the first picture »: traced to `compileAsync` of a tile on its way when the card is lost, asked of the dead context. Nothing a player sees; the count now leaves out a lost card (`0810f93`).
The baseline passed in its two runs, so I cannot say whether my work made that race more frequent.

## 9. Choices I made (« choix de l'agent »)

1. Windows go at 400 m instead of 500; full tiles pass to plain buildings there; sheds under 40 m² and 8 m are left out from afar; corners under 1.5 m (full tile) or 3 m (level 1) go.
2. Near trees at 86 triangles, level-1 single trees at 3; cells with fewer than 30 trees or 2 500 triangles join larger ones; towns over 50 000 triangles have plain roads from 400 m.
3. Squares of relief join when they stay within 0.5 m of the finer relief; level-1 tiles over 20 000 triangles are cut in four; the horizon is drawn by 32 km blocks.
4. `fullTiles` stays at 3: the desktop budget holds without lowering it, so there was no desktop option to put to the maintainer.
5. A near tree casts the shadow of its far shape (shadow proxy), and `--pas` in `outils/budget.mjs`.
6. `--ecran telephone|bureau`, and the 200 MB ceiling, in `outils/capture.mjs`.

## 10. Files

Engine: `moteur/src/build/{index,buildings,ground,trees,views}.ts`, `scene/{scene,tile,far,materials}.ts`, `stream.ts` (count of casters, and the comment on slow machines asked for by the
coordinator), `bench.ts`, `scene/shader.fake.ts` (tests). Tests: `build.test.ts`, `stream.test.ts`, `bench.test.ts`, `scene/tile.test.ts`. Tools: `outils/budget.mjs` (new), `outils/budget-plateau.mjs`, `outils/capture.mjs`. Documents: `docs/passation.md`,
lexicon of the orientations document (section 7.1).

## 11. Concerns, and what was not checked

- **No phone.** Smoothness and looks are not verified on a real device; the budget counts triangles and calls, not pictures per second.
- **No draw call of margin on a desktop** at km 234.2, for the moment a level changes, under the rain (150 of 150), and 149 settled at km 232.76. Not in the count, as before, and each enough
  to go over there on a desktop: the tube over the landscape (+2), the found object (+3), the terrace (+8, 5 places of 15 894), a full outfit (+20, 70 places). A phone upright has 25 calls to spare. Whatever is added to the picture next needs a lever first.
- **The free flight over the plateau** (from `dev`, outside the brief): triangles hold everywhere, but 6 desktop views of 1 600 go over in calls (426 892 / 165 at worst), against
  81 and 187 before. A phone holds everywhere (333 680 / 124); before, 20 views were over.
- The second line on another branch was not counted here (its data is not on this branch): run `node outils/budget.mjs` once both are merged.
- **The realistic look shows the lighter trees more than the facets do**: beside the trunk's own picture of the same wood, crowns are more angular and pines have lost their forks.
- Never reviewed by anyone.

## 12. The realistic look (merge `6849faa`)

The trunk writes the metres of a roof in `uv` when it builds a house. Both versions of a building now do: near, as the trunk does; from afar, on the simplified outline and the flat roofs too, and the distant walls carry
metres for their render. The trunk's test of the roofs also reads the distant ones (more than 100 triangles). Pictures I looked at, all right: `realiste-185.3.png`, `realiste-93.png`, `rendu-foret-realiste.png`,
`rendu-vallee-realiste.png`, `rendu-village-realiste.png` (its place is over the river: it shows no village).

## État à l'arrêt (2026-12-27, 16 h 40 UTC)

Branche `feat/villes`, tête `8684713`, arbre propre, tests verts (574 sur 574), rien n'est poussé. Le lot est fini ; **il n'a jamais été relu**.

### À relire

- Base `6673e8c`, tête `8684713`. Le tronc y a été fusionné cinq fois : le travail de ce lot seul se lit par `git diff e7cea16 8684713`
  (`e7cea16` est l'`origin/main` déjà fusionné). Commit par commit : `git log --first-parent --no-merges 6673e8c..8684713`.
- D'abord `moteur/src/build/buildings.ts` et `scene/tile.ts` (la mémoire), puis `build/views.ts` (le compte, dont tout le reste dépend).

### Fait, commit par commit

| Commit | Ce qu'il fait |
|---|---|
| `14d9c88` | Page de mesure : ne compte comme manquants que les carreaux absents de l'image |
| `40d0785` | `outils/budget.mjs`. **C'est l'état « avant »** |
| `1115b0a`, `e990180` | Bâtiments simples de loin, d'abord au niveau 1, puis dans les carreaux complets |
| `a32e716`, `88d1d74` | Carrés plats du relief joints ; horizon dessiné par blocs |
| `154e0e1` | Carreau de niveau 1 trop lourd coupé en quatre |
| `78ee92b`, `4d93d43`, `6759f27`, `8d34786` | Arbres allégés, puis leur tronc remonté jusqu'à la cime |
| `341663f` | Routes simples dès 400 m, cellules presque vides regroupées |
| `c4e28be`, `68cdb31` | Compte des changements de niveau ; box frustum culling |
| `6b4204c`, `4cd1ecf` | Commentaires et nombres de `stream.ts` |
| `8b0231c`, `9de4b8f`, `d7c1bfc` | Mémoire : la mesure, la fuite corrigée, le plafond de 200 Mo |
| `0810f93` | `--perte-gpu` ne compte plus les shaders demandés à une carte perdue |
| `cd05782` | La nuit, les façades lointaines gardent leur lueur |
| `39ab4d2` | Ombre d'un arbre proche faite par sa forme lointaine |
| `e9f4af1`, `c297310` | `--pas` dans `budget.mjs` ; compte plus rapide |
| `0739f81`, `15759a5`, `5cdbd1f`, `3baa5ab`, `8684713` | `docs/passation.md` |
| `40f2304`, `4ee6243`, `7733256`, `8ff2fc6`, `6849faa` | Fusions du tronc |

### Où cela s'arrête

Rien n'est à moitié écrit dans le code. Ont été arrêtés avant leur fin, à refaire sur la tête :

1. `node outils/budget-tour.mjs` : arrêté au kilomètre 275 sur 318, identique ligne à ligne au passage complet d'avant.
2. `node outils/budget-plateau.mjs` : pas refait depuis la fusion du mode réaliste (la géométrie n'a pas changé).
3. `--webgpu`, en facettes et en réaliste, et `--perte-gpu` : jamais lancés sur `6849faa`.
4. `--page mesure --tous-les 45km --ecran bureau --rendu facettes` : arrêté après 7 arrêts sur 8, sans alerte.

### La suite, dans l'ordre

1. `npm ci && npm test && node outils/check.mjs`.
2. `npm run build`, puis `node outils/capture.mjs --webgpu --rendu realiste`, `node outils/capture.mjs --webgpu`, `node outils/capture.mjs --perte-gpu`, `node outils/capture.mjs --veille`, un par un.
3. `node outils/budget-tour.mjs` : attendu, 0 lieu au-dessus au téléphone droit, 1 couché et 1 sur ordinateur (km 169,25, 153 appels).
4. Faire relire la plage ci-dessus.
5. `git fetch origin && git merge origin/main`, puis `node outils/budget.mjs`, et livrer par la voie habituelle.

### Les images

Dans `fabrique/bruts/captures/`, que git ignore : **elles ne suivent pas** sur l'autre machine. Regardées : `avant-{0,6,93,185.3,231.4}.png`, `apres-` (mêmes lieux), `ombre-{0,185.3,231.4}.png`, `realiste-{93,185.3}.png`,
`rendu-{village,foret,vallee}-realiste.png`, `ligne-telephone-{015,095,220,315}.png`, `photo-<carreau>.jpg` (17). **Pas regardées** : `rendu-lavande-*`, les `rendu-*-facettes`, la planche `rendu.png`, les `ligne-bureau-*`, les autres `ligne-telephone-*`.

- `rendu-*` : `npm run build && node outils/capture.mjs --rendu paires`.
- `ligne-*` : `npm run build && node outils/capture.mjs --page mesure --tous-les 5km --ecran telephone`.
- `avant-*`, `apres-*`, `ombre-*`, `realiste-*` viennent d'un script jamais commité, `fabrique/bruts/tmp/shot.mjs`, recopié ici. Le lancer depuis la racine, après `npm run build` :
  `node fabrique/bruts/tmp/shot.mjs . apres 390x844x2 0 6 93 185.3 231.4`. Pour « avant », donner comme premier argument un worktree sur `40d0785`, construit lui aussi. Pour le réaliste, ajouter `&rendu=realiste` à l'adresse.

```js
// node shot.mjs <folder with moteur/> <prefix> <WxHxdpr> km...
import { chromium } from 'playwright-core';
import { createServer } from 'vite';
const [root, prefix, format, ...kms] = process.argv.slice(2), [width, height, deviceScaleFactor] = format.split('x').map(Number);
const { preview } = await import('vite');
const server = await preview({ configFile: `${root}/moteur/vite.config.ts`, preview: { port: 0, host: '127.0.0.1' } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
for (const km of kms) {
  const page = await (await browser.newContext({ viewport: { width, height }, deviceScaleFactor, locale: 'fr-FR' })).newPage();
  page.on('pageerror', e => console.log(km, String(e))); page.on('console', m => { if (m.type() === 'error') console.log(km, m.text()); });
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const c = get.call(this, kind, ...rest); if (kind === 'webgl2') globalThis.card = c; return c; };
    const next = globalThis.requestAnimationFrame.bind(globalThis), pixel = new Uint8Array(4); performance.now0 = performance.now.bind(performance);
    globalThis.requestAnimationFrame = draw => next(() => { draw(1000); const gl = globalThis.card; if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); }); // the clock stands still: the same place for every picture
  });
  const t0 = Date.now();
  await page.goto(new URL(`?page=mesure&km=${km}`, server.resolvedUrls.local[0]).href);
  await page.addStyleTag({ content: '#bench,#engine{display:none!important}' });
  await page.waitForSelector('#stage[data-tiles=ready]', { timeout: 400_000, state: 'attached' });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${root === '.' ? '' : ''}/data/Hyperbzz-moteur/fabrique/bruts/captures/${prefix}-${km}.png`, timeout: 120_000 });
  console.log(prefix, km, Math.round((Date.now() - t0) / 1000), 's');
  await page.context().close();
}
await browser.close(); await server.close();
```

### Les pièges

- **La mémoire de la machine (8 Go)** : huit `budget-tour.mjs` à la fois l'ont remplie. Deux captures sont mortes (« Page crashed », « Target crashed ») et `budget.mjs` a été tué (code 137). Un seul calcul à la fois à côté d'une capture.
- `the slider moves nothing`, pendant `--tous-les`, veut dire que la page n'a pas réagi en 30 s : vu une fois, machine à court de mémoire. Refaire le lieu seul avant de chercher un défaut.
- Une vue peut être plus lourde entre deux centaines de mètres : `budget.mjs` tous les 100 m passait, tous les 10 m non. Après tout ajout au décor, `--pas 20`.
- three.js 0.188 garde un objet tant que l'**objet** n'a pas fait `dispose()` : passer par `free()` de `scene/tile.ts`.
- `uv` d'un bâtiment porte trois sens : v ≥ 0, étages (0 pile pour un mur vu de loin) ; -50, mur sans fenêtre ; sous -75, tuiles. `materials.ts` et `surfaces.ts` lisent les trois.
- `outils/budget-tour.mjs` est récrit ici sur `build/views.ts`. Une autre branche lui ajoute une option `--recul` pour le zoom : conflit probable. Garder cette version, et y passer le recul à `follow`.
- `--perte-gpu` a échoué trois fois sur six avant `0810f93`.

### Pas vérifié

Aucun vrai téléphone. Aucune image de nuit avec les façades lointaines. `--veille` après les fusions. Les parcours `matin`, `soir`, `objet`, `plateau`, `vue` avec ce lot. La mémoire en réaliste, au-delà des 8 arrêts sur ordinateur (78 à 112 Mo).

### Temps mesurés ici

4 cœurs, 8 Go, rendu logiciel, machine partagée avec d'autres agents (charge de 5 à 17) : ce sont des durées sous charge.

| Tâche | Durée |
|---|---|
| `npm ci` | non mesuré |
| `npm run build` | 1,2 s |
| `npx tsc --noEmit -p .` | 2 s |
| `npm test` | 1 min 48, 2 min 11 et 3 min 16 en trois passages |
| `node outils/check.mjs` | 3 min 18, avec trois autres calculs sur la machine |
| `node outils/budget.mjs`, toute la ligne | 7 min 59 ; 11 min 15 pendant une capture ; environ 20 min avant `c297310` |
| `node outils/budget.mjs --de 200 --a 240` | 1 min 04 |
| Toute la ligne tous les 20 m | non mesuré |
| `node outils/budget-tour.mjs`, toute la ligne | 28 min 46 ; une minute et demie par tranche de 15 km environ |
| `node outils/budget-plateau.mjs` | non mesuré seul, moins de 10 min |
| `--page mesure --tous-les 5km --ecran telephone`, 64 arrêts | 39 min 37 |
| `--page mesure --tous-les 45km --ecran bureau --rendu realiste`, 8 arrêts | 10 min 25 |
| `--rendu paires`, 8 images | 13 min 55 |
| `shot.mjs`, une image en réaliste | 81 s et 69 s |
| `--webgpu` | 3 min 39 |
| `--perte-gpu` | 4 min 21 |

Reprises : `--webgpu`, `--perte-gpu` et `budget.mjs`, une fois chacun (mémoire pleine) ; le vol entier, une fois (premier passage coupé au km 260 par l'arrêt de la session). Attente du verrou de capture : 21 min, puis environ 49 min
(dont une partie derrière mon propre vol), puis rien. `fabrique/` : aucune commande lancée. Aucun fichier généré n'est à emporter : `moteur/dist/` se refait en une seconde.
