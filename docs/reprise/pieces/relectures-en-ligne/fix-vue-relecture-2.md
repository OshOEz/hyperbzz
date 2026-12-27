# Relecture du tour 1 (`079a2e1` → `18b0307`)

**Important 1 : ADDRESSED. Aucun nouveau point Critical ni Important. APPROUVÉ.**

## Important 1 : la vue tournée cachait la lueur — ADDRESSED

- **Retour tout seul dans le paysage** : `scene.ts:270-271` donne à chaque image l'objet à montrer à `orbit.shows` (`camera.ts:61`). Quand cet objet change, la vue choisie est rendue. Le retour est doux, ou immédiat avec moins d'animations (`centre`, même code que « Recentrer »).
- **« Une lueur au bord du chemin » recentre toujours** : dans le tube, rien n'est à montrer (`looks` est faux) ; ouvrir le paysage fait donc apparaître l'objet et rend la vue. Vaut aussi pour « Vision », et au retour d'un rejeu.
- **Attrapable pendant toute la fenêtre** : `#find` revient avec la vue. Si le joueur tourne encore, « Recentrer », vrai bouton nommé, ramène la lueur au doigt, au clavier et au lecteur d'écran. Je lis cela comme conforme à la décision : l'objet demande alors deux gestes au lieu d'un.
- **Le bandeau ne ment plus** : « Touche la lueur… » suit la zone à toucher (`game.ts:126`).
- **Test** : `camera.test.ts:100`, « an object that can now be touched takes the view back, once ». Il échoue sur `079a2e1` (la fonction n'existe pas), et d'après le rapport il échoue aussi sur son assertion quand `shows` est vidée. Il couvre le mouvement normal et réduit.
- **Le lien avec `scene.ts` et `game.ts`** n'est vérifié que par la capture `objet`, qui contrôle quatre états et échoue si l'un manque. Images conformes : `objet-1` (tournée, rien à portée), `objet-2` (revenue, lueur et bandeau), `objet-3` (tournée encore, ni lueur ni bandeau), `objet-5` (lueur après le bouton).

## La mesure et les deux notes : présentes et justes

- **`outils/budget-tour.mjs` compte ce qu'il dit.** Comparé ligne à ligne avec `wanted` de `build.test.ts` : mêmes constantes, carreaux, niveaux de détail, relief lointain, culling et carte d'ombre. La seule différence est la vue, tournée par le vrai `createOrbit`. La carte d'ombre suit la vue comme dans `sky.ts:90`.
- **Relançable** : lancé sur les kilomètres 0 et 1, un lieu tous les 500 m. Au kilomètre 0, la vue habituelle donne 415 k / 101 et 544 k / 141, comme le relevé de l'implémenteur.
- **Les tableaux** du rapport et de la passation correspondent à `tour-lyon.txt` et `tour-ligne.txt`. La ligne entière n'a pas été recalculée ici.
- **Ses limites sont dites** : carreaux posés seulement ; ni tenue, ni objet, ni chalet.
- **Les deux notes** sont dans `docs/passation.md`, « Tourner autour d'elle » : le mur du chalet, et l'absence de geste au clavier. La phrase fausse sur la Malle est corrigée aussi.

**À décider par le mainteneur, pas un défaut du tour** : tourner fait passer les lieux au-dessus du budget de 54 à 212 sur 1 272 (téléphone droit), et de 399 à 991 (ordinateur). Le pire bouge à peine sur la ligne entière. À Lyon, sur téléphone droit, il passe de 495 424 à 555 825 triangles.

## Nouveaux points

### Critical
Aucun.

### Important
Aucun.

### Minor
1. **Un glisser en cours annule le retour** — `camera.ts`, `shows` puis `drag`. Si le doigt glisse au moment où l'objet devient touchable, le mouvement suivant reprend la vue, et `shows` ne la rendra plus. Comme le bandeau est caché avec la lueur, rien ne dit au joueur qu'un objet est là. Le cas est bref et « Recentrer » le règle. Correction possible : ne marquer l'objet comme montré qu'une fois le doigt levé.
2. **Une des 48 vues « tournées » est la vue habituelle** — `outils/budget-tour.mjs`, direction 0 à la hauteur 0 (`drag(0, 0)`). Il y a donc 47 vues tournées. Les lieux « au-dessus, tournée » contiennent toujours ceux de la vue habituelle. Les conclusions ne changent pas.

## Hors périmètre

- Malle ouverte pendant qu'une lueur est à portée, dans le paysage : la vue montre l'objet, pas le visage de l'abeille (ordre déjà là avant ce tour).
- Les points Minor 3, 5, 6, 7 et 9 de la première relecture restent ouverts, comme décidé.

## Contrôles

Lu : le diff du tour, `find.ts`, le reste de `game.ts` et `build.test.ts` pour les risques nommés, quatre images. Lancé : `budget-tour.mjs` sur deux kilomètres. Pas relancé : `npm test`, `check.mjs`, les captures. Pas essayé : un vrai téléphone, un lecteur d'écran.
