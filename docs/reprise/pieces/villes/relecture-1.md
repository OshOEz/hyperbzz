# Relecture 1 — « alléger les villes » (`e7cea16` → `8684713`)

## Conformité à la demande

**❌ Écarts.** Le téléphone tient partout où j'ai compté. L'ordinateur et le téléphone couché non : la vue habituelle passe encore 150 appels, la vue tournée aussi, et le compte suppose un soleil de midi.
Le reste de la demande est là : une seule commande, un seul calcul, la fuite de mémoire, le vol entier, les dix-sept carreaux, et les points 1 à 6 du lot « images longues ».

Tenu, vérifié dans le code :

- `BUDGET`, `referentiel/`, le format des carreaux, la fabrique et les dépendances ne changent pas ; aucun workflow ajouté.
- **Le compte suit bien la scène à midi.** Mêmes fonctions des deux côtés : `meshShown`, `detailOf`, `inView`, `meshCasts`, `plantCasts`, `strideOf`, `squareIndex`. J'ai comparé le calcul (le plus haut sur 40 m) aux 8 arrêts mesurés dans le
  navigateur sur ordinateur : 1 à 3 appels de plus, comme attendu avec la pluie. Au km 45, un carreau change de niveau dans les 40 m ; avant lui, le calcul donne 70 à 72 appels pour 71 mesurés.
- Rendu réaliste : `uv` des toits en mètres, de près comme de loin (`buildings.ts:90`) ; un mur lointain donne `longueur / 3,4` avec v = 0, et `surfaces.ts:87` le remultiplie par 3,4. `realiste-93.png` le confirme.
- Rejeu : tous les niveaux de détail dépendent de la position de l'œil seule ; aucun fondu temporel ajouté. L'ombre d'un arbre ne change plus à 40 m, puisque c'est toujours celle de la forme lointaine.
- Le toucher d'un arbre marche encore : la forme gardée pour l'ombre est sur la couche 1, que le `Raycaster` ignore.

## Points forts

- Un seul calcul (`build/views.ts`) remplace trois copies ; les tests et les trois outils s'en servent.
- La fuite est trouvée par la mesure, corrigée à sa racine (`scene/tile.ts:53`), et tenue par un test qui observe l'événement `dispose` de chaque objet.
- Les tests portent sur les vrais carreaux lourds : relief joint sans fente, grands bâtiments toujours là, tronc dans la cime, box culling contre chaque sommet.
- Les carreaux de ville sont plus légers à préparer et à garder : Valence complet 10,8 Mo au lieu de 14,9, niveau 1 1,5 Mo au lieu de 3,8 (mesuré sous Node).

## Constats

### Critique

Aucun.

### Important

**I1. Le budget n'est pas tenu sur toutes les vues, alors que le rapport et la passation disent « aucune au-dessus ».**
`docs/passation.md:104`, `:137`, `:141` ; `moteur/src/build/build.test.ts:204` ; `outils/budget-tour.mjs:3`.
Calculé avec `views.ts` tel quel, sans rien y changer :

| Vue, 1280 × 800 | Où | Appels |
|---|---|---|
| Habituelle, posée | km 232,756 (aussi à 844 × 390) | **151** |
| Habituelle, un niveau en remplace un autre | km 234,211 à 234,214, soit 11 à 14 m (environ 2 s) après le changement | **151** |
| Tournée, posée | km 169,25 (dit par le rapport) | **153** |
| Tournée, un niveau en remplace un autre | km 234,2 | **152** |

- Scénario : sur un ordinateur, sous la pluie, elle passe au km 232,756. Le dépassement est petit (un appel, un demi-mètre à quelques mètres), mais « tenu partout » est faux.
- Pourquoi personne ne le voit : le pas de 20 m saute ces endroits ; le test regarde 232,8 et 234,2, pas 232,756 ni 234,212 ; `budget-tour.mjs` ne compte jamais les changements de niveau et n'échoue sur rien.
- Correction : regagner une dizaine d'appels en large autour des km 232 à 235 et 169 (regrouper encore les cellules d'arbres, par exemple), ajouter ces lieux à `HEAVIEST`, et resserrer le pas là où il reste moins de 5 appels.

**I2. Le compte suppose le soleil de midi en juillet : le matin et le soir, le moteur dessine plus d'ombres que l'outil n'en compte.**
`moteur/src/build/views.ts:43-44`.
La shadow map est un carré perpendiculaire au soleil. Plus il est bas, plus elle couvre de sol, donc de bâtiments et d'arbres. Le calcul prend toujours un carré vu presque d'en haut (69°).
J'ai recompté les ombres avec le vrai volume de la shadow map (`sky.ts:38`, soleil de `sunAt`), sur les vues habituelles posées. À midi, je retrouve l'outil à 2 ou 3 appels près.

| Lieu, ordinateur | L'outil dit | Soleil bas |
|---|---|---|
| km 232,76 | 387 181 et 149 | 396 805 et **162** (18°) |
| km 185,3 (Orange) | 427 578 et 111 | **461 740** et 125 (2°, équinoxe) ; **450 317** et 123 (8°, juin) |
| km 231,4 | 403 038 et 121 | 440 476 et 139 (3°) |

- Scénario : un soir d'équinoxe à Orange, sur un ordinateur, la vue habituelle passe 450 000 triangles. L'outil et le test disent qu'il reste 5 % de marge.
- Étendue : un lieu tous les 250 m, soleil entre 3° et 40° : 1 lieu sur 1 274 au-dessus, le km 232,75. Orange n'y dépasse pas entre deux pas. Le téléphone droit tient (138 appels et 398 744 triangles au plus).
- L'approximation existait avant ce lot. Il l'a gardée en bâtissant dessus « tenu partout », et la contrainte veut le compte de ce qui est vraiment dessiné.
- Correction : passer le soleil à `drawnFrom`, tester les casters contre la caméra orthographique de `sky.ts`, et prendre le pire de deux ou trois hauteurs.

**I3. Tube, objet, terrasse et tenue ne sont comptés par aucun outil, et la commande conclut « every view holds ».**
`moteur/src/build/views.ts:18` et `:39` ; `outils/budget.mjs:37`.
Le rapport et la passation le disent honnêtement ; la sortie de la commande, non. Or `vision-tube` est une vue normale du jeu (`ui/buttons.ts:40`), et une tenue est portée tout le long du vol.

- Scénario : sur un ordinateur, au km 232,76 ou au changement de niveau du km 234,2, le tube au-dessus du paysage donne 151 à 153 appels. Avec une tenue complète, le rapport compte 75 vues sur 15 894 au-dessus, jusqu'à 170 appels et 452 378 triangles.
- Correction : une option de `drawnFrom` pour ces ajouts, et une ligne par cas dans la sortie. Au minimum, que la commande dise ce qu'elle ne compte pas. Accepter ou non le dépassement en tenue complète revient au mainteneur.

**I4. La ligne des toits change dans les villes, et le rapport dit le contraire.**
`moteur/src/build/buildings.ts:51` (`plain && ring.length !== 4 ? 0 : style.pitch`).
Tout bâtiment de plus de quatre coins prend un toit plat dès 400 m. Vu de la hauteur de l'abeille, un toit plat ne se voit pas : il reste un mur gris.

- `avant-93.png` / `apres-93.png` : au tiers du fond, les toits orange de plusieurs grands bâtiments ont disparu, et leurs pignons sont devenus des dalles grises (à gauche, et au centre au-dessus de l'antenne). Le rapport écrit « Skyline, roofs and colours are the same ».
- `avant-0.png` / `ombre-0.png` : l'horizon de Lyon passe d'une bande de toits rouges à des blocs gris.
- La demande voulait que la ville garde sa ligne des toits, et que ce qui est perdu soit dit.
- Correction : garder un toit à deux pentes sur le contour simplifié des grands bâtiments, ou une bande couleur de tuile en haut des murs lointains. Sinon, l'écrire et montrer la paire au mainteneur.

### Mineur

**M1. L'ombre de la forme lointaine salit les couronnes proches.** `scene/tile.ts:47`, `build/index.ts:92`. La forme proche est en partie dans le volume de la forme lointaine. Calculé par lancer de rayons : 5 à 17 % de la surface de feuilles au soleil est
assombrie à tort à 45°, 5 à 22 % à 20°. `ombre-185.3.png` montre deux traînées floues sur l'arbre sous l'abeille, alors que le rapport dit « no wrong dark patch ». Piste : une forme d'ombre un peu plus petite, ou un `normalBias` plus grand.

**M2. « À partir de 400 m » est faux pour un carreau de niveau 1.** `build/trees.ts:212`, `docs/passation.md`, lexique 7.1. Au coin de quatre carreaux, le quatrième est au niveau 1 à quelques mètres : 6 m au km 170,86, moins de 100 m sur 3,2 % de la ligne. Ses arbres
sont des pyramides sans dessous ni tronc, qui commencent à 20 % de leur hauteur ; ses cabanons manquent. C'est rare devant elle : 14 lieux sur 3 179 ont un bâtiment à moins de 150 m, 6 un arbre à moins de 100 m. Le pire est le km 194 (46 bâtiments, 30 cabanons perdus). À regarder là, vue tournée comprise.

**M3. L'ombre d'un arbuste apparaît d'un coup à 40 m.** `build/index.ts:92`. Avant, il en portait une dans toute la shadow map. Une haie prend donc ses ombres cellule par cellule, sur 62 ou 125 m. Le rejeu le reproduit ; le rapport ne le montre pas.

**M4. La règle « qui porte l'ombre à quel niveau » est écrite deux fois.** `build/views.ts:50` (`detail <= shape && plantCasts`) et `scene/tile.ts:45-48` (`show`). Changer l'une laisse les tests de l'autre verts, et le compte devient faux sans bruit. Une fonction commune suffit.

**M5. Aucun contrôle ne compare le compte au moteur.** `--tous-les` lit déjà les vrais nombres : il peut les comparer à `drawn()` et échouer au-delà d'un petit écart. Cela aurait montré I2 avec un parcours le soir.

**M6. Le village se prépare peut-être moins vite.** `build/index.ts` construit deux fois bâtiments et routes d'un carreau complet, puis recoupe. Sous Node, machine chargée, meilleur de 4 : `939_6308` passe de 383 à 585 ms, quand Valence et Orange gagnent 15 à 20 %. Une seule série : à remesurer.

## Les trois réserves du rapport

1. **Pas un appel de marge au km 234,2** : exact, et en dessous de la vérité. C'est déjà 151 à onze mètres de là, et 151 posé au km 232,756 (I1), avant même le tube ou une tenue.
2. **Arbres proches plus anguleux** : exact et dit honnêtement. `rendu-foret-realiste.png` contre la même image du tronc : couronnes à grands pans, pins sans fourche. Acceptable en facettes ; en réaliste, la perte se voit au premier regard. C'est un choix à montrer au mainteneur.
3. **`budget-tour.mjs` récrit** : la réécriture est bonne. Mêmes 48 vues, même `follow`, une copie du calcul en moins. Restent ses limites : pas de changement de niveau, et jamais d'échec (I1).

## Ce que les images montrent et que le rapport ne dit pas

- Les toits orange du fond remplacés par des murs gris, à Valence et à Lyon (I4).
- Les traînées sombres sur la couronne à Orange (M1).
- Entre 280 et 400 m, les fenêtres s'effacent en fantômes gris : bonne transition, sans saut visible sur une image fixe.
- `realiste-93.png` : tuiles et enduit suivent bien les bâtiments simplifiés. Rien de faux.

## ⚠️ Impossible à vérifier d'après le diff

- `--webgpu`, `--perte-gpu`, `--veille` sur la tête : jamais lancés depuis la fusion du mode réaliste (le rapport le dit). À faire avant de livrer.
- `budget-tour.mjs` et `budget-plateau.mjs` en entier sur la tête ; non relancés, sur consigne.
- La nuit, avec les façades lointaines (`cd05782`) : seul un test sur `uv` existe, aucune image.
- La neige et la saison sur les pyramides du niveau 1 : le code leur donne la même teinte de saison (`habit`), mais les tests de matériaux ne passent que `plain = false`. « La lavande de Valensole est toujours violette » : son test est dans le passage annoncé vert, non relancé.
- Un vrai téléphone : fluidité, allure, mémoire.
- La seconde ligne, sur une autre branche.
- Les défauts relevés sur les dix-sept carreaux : photos non réexaminées.

## Ce que j'ai lancé

Ni suite de tests, ni Chromium, ni capture, ni `budget-tour.mjs`. De petits calculs jetables qui importent `views.ts` en lecture seule : pas de 0,5 à 10 m autour des lieux lourds, 48 vues tournées sur dix lieux, ombres avec le vrai soleil, distance aux carreaux de niveau 1, temps de préparation.
Lus hors du diff, chacun pour un risque nommé : `scene.ts` (ordre caméra puis frustum, préparation des ombres), `sky.ts` (volume et couche de la shadow map), `surfaces.ts` (sens de `uv`), `camera.ts` (cadrages), `ShadowNode.js` (couches).

## Verdict

**Qualité : corrections nécessaires.** L'architecture est saine, le code testé et l'allègement réel : le pire passe de 1 040 917 à environ 460 000 triangles. Mais ce que le lot promet, un budget tenu partout et une commande qui le prouve, n'est pas encore vrai sur ordinateur.
