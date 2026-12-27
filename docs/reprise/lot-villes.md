# Lot « villes » : tenir le budget du moteur dans toutes les vues de la ligne

Branche `feat/villes`, tête `8684713`, poussée. Elle contient `main` jusqu'à `e7cea16` ; `main` est depuis à `47509b4`
(mini-carte et objets) : **reprendre le tronc d'abord** (`git merge origin/main`, conflits probables dans `outils/capture.mjs` et
`docs/passation.md`). **Code fini, tests verts, relecture rendue le
2026-12-27 : non approuvé, 4 points importants** (`pieces/villes/relecture-1.md`). Aucune correction n'a été lancée sur le serveur.

## Pourquoi ce lot

Le budget du moteur (`BUDGET` : 450 000 triangles, 150 appels de dessin) était dépassé en ville dans la vue par défaut, et bien
plus depuis qu'on peut tourner autour de l'abeille. Le lot allège ce qui est dessiné, à la lecture des carreaux, sans refabriquer
les 1 028 carreaux.

## Ce qui est mesuré (par l'agent du lot, pas encore recoupé par un relecteur)

| Pire vue de la ligne | Avant | Après |
|---|---|---|
| Téléphone droit | 745 639 triangles / 150 appels | 364 460 / 118 |
| Téléphone couché et ordinateur | 1 040 917 / 202 | 427 578 / 150 |

Vue tournée, lieux au-dessus du budget sur 1 272 : téléphone droit 212 → 0, couché 990 → 1, ordinateur 991 → 1 (km 169,25,
153 appels). `npm test` 574 sur 574.

## Ce que la relecture a trouvé (4 importants, 6 mineurs)

1. **Le budget ne tient pas partout sur ordinateur**, alors que le rapport et `docs/passation.md` (lignes 104, 137, 141) disent
   le contraire : 151 appels au km 232,756 en vue posée, 151 au km 234,211–234,214 pendant un changement de niveau de détail,
   153 en vue tournée au km 169,25, 152 au km 234,2. Le pas de 20 m et les lieux de `build.test.ts:204` passent à côté ;
   `budget-tour.mjs` ne compte pas les changements de niveau et n'échoue jamais.
2. **Le compte suppose un soleil de midi** (`build/views.ts:43-44`) : avec le vrai volume d'ombre du matin et du soir, le
   km 232,76 passe de 149 à 162 appels et le km 185,3 de 427 578 à 461 740 triangles (1 lieu sur 1 274 au pas de 250 m). Cette
   approximation date d'avant le lot.
3. **Aucun outil ne compte le tube, l'objet, la terrasse ni une tenue**, et `outils/budget.mjs:37` affiche pourtant « every view
   holds ». Le tube seul fait dépasser les km 232,76 et 234,2 sur ordinateur.
4. **La silhouette des villes change**, contrairement au rapport : `build/buildings.ts:51` donne un toit plat dès 400 m aux
   bâtiments de plus de quatre coins ; à Valence (km 93) et Lyon (km 0), les toits orange du fond deviennent des dalles grises.

À midi, le compte colle au moteur (1 à 3 appels d'écart sur les 8 arrêts relevés au navigateur).

## Réserves de l'agent du lot

- Plus un seul appel de marge sur ordinateur au km 234,2 : le tube, l'objet sur la feuille, la terrasse ou une tenue y dépassent 150.
- Les arbres proches sont plus anguleux, surtout en mode réaliste.
- `outils/budget-tour.mjs` est récrit sur `build/views.ts` : conflit probable avec `--recul` du lot « réglages ».

## Pour reprendre

1. Lire `pieces/villes/consigne.md`, puis la section « État à l'arrêt » de `pieces/villes/rapport.md` : commits un par un, ce qui a
   été arrêté avant sa fin, les cinq étapes de la suite avec leurs commandes, les pièges (mémoire, `uv` des bâtiments à trois
   sens, `dispose()` de three.js), et le script `shot.mjs` des images avant/après, recopié en entier.
2. Refaire sur la tête ce qui a été arrêté : `--webgpu` dans les deux rendus, `--perte-gpu`, `--veille`, `outils/budget-plateau.mjs`,
   `outils/budget-tour.mjs`.
3. Corriger les quatre points de la relecture (reprendre l'implémenteur avec `pieces/villes/relecture-1.md`), puis une
   re-relecture ciblée sur `git diff 8684713..HEAD`, puis livrer par `dev` puis `main`. Choix de l'agent pour l'ordre : d'abord
   rendre le compte honnête (points 2 et 3 : vrai volume d'ombre, tube compris, la commande échoue quand ça dépasse), ensuite
   regagner la marge qu'il révèle (point 1), enfin le point 4.
4. Décision à présenter à OshOEz avec des images : les arbres proches plus anguleux, et les toits plats au loin (point 4).

## Les images

Elles sont restées sur le serveur (dossier ignoré par git). Les commandes qui les refont sont dans le rapport ; les regarder de
nouveau avant de juger les arbres.

## Pas vérifié

Aucun vrai téléphone. Aucune image de nuit avec les façades lointaines. Les parcours `matin`, `soir`, `objet`, `plateau`, `vue`
avec ce lot. La mémoire en mode réaliste au-delà de 8 arrêts sur ordinateur.
