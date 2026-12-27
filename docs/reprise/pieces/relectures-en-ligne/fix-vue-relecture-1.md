### Spec Compliance

- ❌ **Un point manque : « without breaking the touch on a found object » (brief, point 2).** Une vue tournée cache la lueur, et le jeu demande quand même de la toucher (Important 1). Tout le reste est conforme :
  - lien météo enlevé de la carte, du paysage, du carnet, de la feuille, du rejeu et du vol libre (`ui/deck.ts`, `buttons.ts`, `logbook.ts`, `sheet.ts`, `replay.ts`, `free.ts`) ; `weatherLink` et `weather.source` n'ont plus aucun usage (recherche dans `moteur`, `commun`, `outils`, `traductions`) ; les valeurs météo restent ;
  - « Crédits » en bas à gauche de la carte, vrai bouton, absent du paysage (`ui/buttons.ts:23`, images `vue-6`, `vue-10`) ;
  - Open-Meteo, son lien et CC BY 4.0 dans les crédits, en français et en anglais, avec un test (`ui/credits.test.ts:29`, image `vue-8`) ;
  - « Malle » dans les deux vues, la tenue reste une fois la Malle fermée (`ui/buttons.ts:24`, images `objet-9`, `objet-10`) ;
  - « Recentrer » : vrai bouton nommé, 44 px, en haut à droite, retour doux ou immédiat, absent en vol libre (`main.ts:18` et `:54`, `style.css:100`) ;
  - pages d'essai avec rangée : seules la démonstration et le jeu appellent `createButtons`, et les deux ont la carte.
- ✅ **La réponse au « pourquoi » est juste.** Vérifié : `git log --all -S'pointermove' -- moteur` ne rend que `6193703` (vol libre) et `85d1b37` (cette tâche) ; `touch.ts` n'avait que `713fe01` ; les essais ont bien le geste (`explorations/e1-rendu/site/js/main.js:157`).
- ⚠️ Cannot verify from diff :
  - **le poids d'une vue tournée dans les villes**, donc à Lyon, où le jeu commence : pas calculé (dit par le rapport). Le contrôleur doit décider si ce calcul est exigé avant la mise en ligne ;
  - **les chiffres du budget** (600 vues, 456 225 et 506 301 triangles, 156 appels) : aucun script livré ne les refait ;
  - **un vrai téléphone, l'encoche, WebGPU, un lecteur d'écran** : pas essayés (dit par le rapport) ;
  - **`d67ebb4`** (marge de « Crédits » avec quatre boutons) : les captures datent d'avant. À la lecture du CSS, la correction est bonne.

### Strengths

- La cause est cherchée avant la correction, et la réponse contredit l'hypothèse du brief (une régression) avec des preuves.
- `createOrbit` (`camera.ts`) est petit et séparé de la scène. L'angle est ramené entre −π et π : le retour prend le chemin le plus court, et un test le vérifie après six tours.
- `touch.test.ts` teste le vrai `bindTouch` : glisser, trembler, second doigt, annulation, bouton droit. Un doigt revenu à son point de départ ne secoue pas d'arbre.
- L'entrée en vol libre recentre la vue, et le parcours `plateau` vérifie que le bouton n'y est pas.
- L'écart avec la lecture stricte de la licence (E4, section 10) est écrit dans les documents, pas caché.

### Issues

#### Critical (Must Fix)

Aucun.

#### Important (Should Fix)

1. **Une vue tournée cache la lueur, et l'objet devient impossible à attraper** — `moteur/src/scene/scene.ts`, ligne 270, `const aim = orbit.aim && !dressing ? orbit.aim : …aimAt(…)`, avec `moteur/src/pages/game.ts:82`.
   - **Quoi** : la vue choisie passe avant celle qui montre l'objet, sans limite de temps. Hors de l'image, `find.at` rend `null` (`find.ts:75`), donc `#find` est caché : ni doigt, ni clavier, ni lecteur d'écran.
   - **Preuve** : dans `vue-10-telephone-vole-tournee.png`, le bandeau dit « Touche la lueur pour attraper l'objet. » et aucune lueur n'est visible. `vue-11`, recentrée, la montre.
   - **Le pire cas** : le joueur tourne la vue dans le tube (`vue-7`), puis touche « Une lueur au bord du chemin ». `game.ts:82` ne fait que `buttons.toggle()` : il arrive sur un paysage sans lueur. Le bouton ne tient pas sa promesse, et l'objet ne se touche que pendant 50 secondes (`commun/draws.ts:13`).
   - **Pourquoi c'est important** : avant cette tâche, la vue montrait toujours l'objet. Le rapport le donne comme un choix de l'agent, mais le brief demandait de ne pas casser ce toucher.
   - **Correction** : recentrer quand le joueur touche « Une lueur au bord du chemin ». Dans le paysage, au choix : recentrer quand un objet devient touchable, ou changer le bandeau si `scene.turned` (« Recentre la vue pour voir la lueur », en français et en anglais). Ajouter un test.

#### Minor (Nice to Have)

1. **Budget dépassé dans certaines vues tournées** — contrainte `BUDGET`. D'après le rapport, sur les six derniers kilomètres : 1 vue sur 600 au format téléphone (456 225 triangles), 17 sur ordinateur (506 301 triangles, 156 appels au pire). C'est écrit dans la passation, comme les dépassements déjà connus. À accepter ou refuser par le mainteneur.
2. **Au repos, le chalet cache l'abeille sur une partie du tour** — `scene/terrace.ts`, mur à x = −1,95 m, de z = −3,3 à 1,5 m, pour une vue à 5,2 m. À hauteur d'abeille, cela fait environ un quart du tour ; vue de haut, c'est le toit. Rien n'est traversé. C'est l'état de départ à Lyon, et ni le rapport ni la passation ne le disent.
3. **Le focus se perd si « Recentrer » est pressé pendant un rejeu** — `main.ts:54`. `#recentre` y est montré (`style.css`, règle `data-replay`) mais `nav` est caché, donc `#vision.focus()` ne fait rien. Viser `#replay button` dans ce cas. Même effet sur les pages d'essai sans `#vision`.
4. **« La Malle ouverte montre toujours son visage » est faux** — `docs/passation.md`, « Tourner autour d'elle ». Au repos, `MIRROR` ne s'applique pas ; avec une lueur en vue dans le paysage, `aimAt` passe avant `MIRROR`. Ce second cas devient facile à atteindre, puisque « Malle » est maintenant dans le paysage. Mettre `dressing` avant `waiting`, ou corriger la phrase.
5. **Le contrôle des 44 px est affaibli partout** — `outils/capture.mjs`, `a:not(p a)`. L'exception vise les liens en ligne des crédits, mais elle vaut pour tous les écrans. La limiter à la feuille des crédits.
6. **La rangée de la carte barre l'image sur un écran large** — `style.css:89`, `[data-view=tunnel] nav { left: … }`. Dans `vue-15`, `nav` va de la carte au bord droit : un glisser qui commence dans cette bande transparente de 44 px ne tourne pas la vue. `pointer-events: none` sur `nav`, `auto` sur ses boutons.
7. **La marge de l'encoche est comptée deux fois** — `style.css:102`. Sous le bandeau `.band` ou `#news`, qui l'a déjà, « Recentrer » descend encore de `env(safe-area-inset-top)`. Le bouton reste utilisable.
8. **Tourner la vue n'a pas d'équivalent au clavier** — dit par le rapport. Le brief n'en demandait pas ; la contrainte « Keyboard access » le ferait souhaiter. À trancher.
9. **« Crédits » est inaccessible si la ruchée disparaît pendant le paysage** — `ui/buttons.ts:23` et `style.css` (`data-game=none`) : « Crédits » est caché par la vue, « Vision » par l'état. Cas rare ; avant, « Crédits » y restait.

### Assessment

**Task quality:** Needs fixes

**Reasoning:** Le code est petit, testé et bien documenté, et les demandes écrites du mainteneur sont suivies. Mais une vue tournée casse la prise d'un objet, y compris depuis le bouton qui l'annonce ; la correction est courte.

**Vérifié hors du diff, un contrôle par risque :** usages restants du lien météo ; appelants de `createButtons` et `bindTouch` ; historique de `pointermove` ; géométrie du chalet contre la vue ; ordre des vues dans `scene.ts` et `game.ts` ; `find.ts` pour la zone à toucher ; 14 images. Aucun test ni capture relancé.
