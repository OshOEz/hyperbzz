# Les Terrasses du Parfum (19-calanque) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `nice-valensole`, rive du **lac de Sainte-Croix, presqu'île du Galetas, (959 812 ; 6 305 928)**, façade 23°, regard 203°. Halte `aiguines`, avancée au km 135 ; `roumoules` avance au km 150,3. Ni ligne, ni raccord, ni `version` ne changent
- **Bâtiments** (pièce, modèle, crédits) : auberge, deux maisons et distillerie refaites d'après la photo, tour et atelier d'après les pièces ; `village-calanque-{auberge,tour,maison-carree,maison-longue,distillerie,atelier}.glb`, vus sur leurs quatre côtés. **200 crédits dépensés**
- **Reste à faire** : la pose (étape 5) d'après « Le relief » et « Les places » ; deux genres à écrire, `oleander` et `borne`. Aucune 3D ne manque
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | la pièce avait 3 fenêtres et un parapet ; la photo a 3 arches, 4 fenêtres et un toit à quatre pans | 4 + 30 |
| Tour | servie telle quelle | entière, et fidèle à la photo de jour | 30 |
| Maisons abricot, carrée et longue | refaites, les deux sur une seule image | la pièce n'avait qu'un niveau, sans porte ; la photo montre deux maisons différentes | 4 + 30 + 30 |
| Distillerie et son alambic | image nouvelle | absente des pièces ; bâtiment en L, alambic de cuivre et trois cuves | 4 + 30 |
| Atelier | pièce gardée, pierre dorée et fenêtre bleue reprises à la main | deux essais d'image non retenus : trame de points, puis cheminée déplacée | 4 + 4 + 30 |
| **Total** | | | **200** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-calanque-auberge.glb` | 13,31 × 7,00 × 7,81 m | 8 000 | 1 009 Ko | trois arches ouvertes ; fond de la galerie à z −0,4, façade à z 3,6 |
| `village-calanque-tour.glb` | 4,79 × 13,30 × 4,75 m | 4 000 | 560 Ko | sur +Z ; plateforme de y 9,3 à 10,3 |
| `village-calanque-maison-carree.glb` | 6,91 × 6,00 × 5,55 m | 2 984 | 667 Ko | sur +Z, au milieu ; une autre, plus petite, sur +X et −X, sous une fenêtre à volets ouverts |
| `village-calanque-maison-longue.glb` | 4,73 × 5,20 × 5,57 m | 3 000 | 609 Ko | sur +Z, sous le pignon, 1,8 m environ |
| `village-calanque-distillerie.glb` | 15,48 × 6,40 × 9,97 m | 4 980 | 796 Ko | dans l'angle du L, derrière l'alambic (x 0,3, z 2,1) |
| `village-calanque-atelier.glb` | 7,33 × 5,50 × 7,28 m | 2 998 | 783 Ko | sur +Z, au milieu, en arc, 2,5 m ; fenêtre bleue et cheminée sur +X |

**Où l'abeille se pose** : sur le sommet de pierre de la tour, pas sur la plateforme (section « Le replat »).

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Deux maisons | enduit plus orange que la photo (235-182-130 au soleil, 193-123-82 à l'ombre) ; à corriger à la pose avec `tint`, sans toucher aux volets | moyen |
| Auberge | volets vert très sombre ; gris-bleu sur la photo | moyen |
| Maison longue | une file de tuiles faîtières en biais sur le pan droit, cheminée percée ; tourner ce pan vers le fond | faible |
| Maison carrée | les ouvertures sont répétées en miroir de l'autre côté | faible |
| Atelier | tuiles ramenées de 157-99-53 à 212-146-98, comme l'auberge ; faîtage plus court que sur la photo | faible |
| Tour | la photo de nuit lui donne une lanterne vitrée, celle de jour un sommet de pierre : le jour gagne, la lampe se fera par le code | faible |
| Distillerie | le bec de l'alambic part vers l'arrière, comme sur la photo, mais plus court | faible |

## Le lieu

La photo exige : 1. la mer libre à droite et au fond ; 2. une pointe de calcaire blanc, avec une anse turquoise devant ; 3. un versant de roche blanche à gauche ; 4. des terrasses juste au-dessus de l'eau.

**Pourquoi pas la vraie côte** : les lignes ne longent la mer que sur leurs premiers kilomètres (Marseille et Nice, 0 à 12 ; Toulon, 0 à 1). Une ligne a sa première halte au km 0 et la suivante 15 km plus loin au moins : aucun quai ne peut donc desservir un point de la côte qui ressemble à la photo.

Balayé sur les carreaux le long de `marseille-manosque`, `toulon-valensole` et `nice-valensole`, noté sur 7 d'après l'eau, le relief et les maisons :

| | **Sainte-Croix, Galetas : retenu** | Esparron | Bimont | Marseille | Nice |
|---|---|---|---|---|---|
| Point | **(959 812 ; 6 305 928)** | (938 090 ; 6 297 170) | (906 150 ; 6 275 470) | (891 770 ; 6 246 990) | (1 044 870 ; 6 297 630) |
| Note | 5,6, à 200 m de là | 5,5 | 5,2 | 6,8 | 6,7 |
| Eau | lac, 8 km d'eau libre à droite | lac, l'autre rive à 1 ou 2,5 km ferme la vue | lac | mer | mer |
| Voie | 267 m | 234 m | non relevé | 259 m, km 2,6 | 97 m, km 1 |
| Quai possible | oui, au km 135 | oui | oui, mais quatre haltes à déplacer et plus de 25 km entre deux | **non** : halte à 1 003 m, fixée au km 0 | **non** : halte à 756 m, fixée au km 0 |

- **Pourquoi Sainte-Croix** : l'horizon d'eau tombe au bon endroit, la colline est à gauche et la pointe au milieu. Le quai est droit devant la façade : ce qu'on voit du quai est presque la photo, et la voie reste derrière l'appareil.
- **Ce qu'il perd** : un lac et non la mer, avec des collines basses au fond. La vraie presqu'île est boisée et douce, 13° environ : le versant blanc, la pointe et les terrasses sont modelés.
- **Maisons** : quatre sont dans `line`, donc retirées. Les plus proches qui restent sont à 310 à 376 m, derrière l'appareil ; dans le champ, aucune à moins de 870 m.

**Le détour, à trancher par OshOEz** (non étudié plus loin). Il apporterait la vraie mer ; la blancheur de la roche à ces deux points n'est pas vérifiée.

| Voie | Ce que ça coûte |
|---|---|
| Faire partir la ligne de Nice ou de Marseille à côté du village | la halte de la ville bouge de 0,8 à 1 km, avec le début de la ligne et tous ses raccords ; nouvelle `version` des trajets |
| Poser le village à Nice sans halte, vu de la voie à 97 m, comme Tuffeau et Zinc | rien ne bouge, mais aucun quai n'y mène ; la ville est tout autour |

### Les haltes déplacées

| Halte | Avant | Après | Sorte |
|---|---|---|---|
| `aiguines` | 133 420 | **135 000** | `barge` devient **`stilts`** |
| `roumoules` | 148 440 | **150 300** | `clearing`, inchangée |

- **Pourquoi deux** : 15 km au moins entre deux haltes. Écarts obtenus : Rougon 21,8 km ; Aiguines 15,3 ; Roumoules 16,3 ; Valensole. Le trajet `nice` suit la ligne depuis le km 0 : ses mètres sont les mêmes.
- **Pourquoi `stilts`** : le radeau ne tient pas à cet endroit, et la clairière, les arbres ou l'air sortent chacun de l'équilibre des sortes. `stilts` ne tient qu'**au mètre 135 000 juste**, pas 20 m avant ni après. Avec lui, `node outils/villages.mjs nice-valensole --controle` passe, village posé à l'essai.
- **À faire à la pose** : ces deux `s` et la sorte dans `villages.json` ; `node outils/villages.mjs nice-valensole` pour refaire `sites.json` ; les deux lignes et les écarts de `feuille-de-route.md`.
- **Nom** : la halte s'appelle « Turquoise-au-Miel ». Pour porter celui du village, écrire « Terrasses-du-Parfum » : l'outil refuse un nom qui commence par un article. Sans réponse d'OshOEz, garder le nom actuel.

## L'organisation

**Ce que la photo montre**

- Tout s'ordonne autour de la **cour dallée** de l'auberge, au ras de la crique. Les bâtiments montent derrière elle en arc : maison longue, maison carrée, distillerie, atelier. La tour est seule sur son cap blanc, à droite.
- L'eau ferme le bas et la droite ; le versant blanc ferme la gauche. **Vides à garder** : le milieu de la cour, la crique, la mer entre l'atelier et la tour, et tout ce qui est à droite de la tour.
- **Devant** : les grandes marches descendent de la cour vers l'eau, le quai bas à leur gauche, l'escalier du contrefort à leur droite.
- **À gauche** : un escalier mène de la cour à la maison longue, un palier puis deux volées à la maison carrée.
- **Au centre** : un escalier monte vers l'atelier ; un autre, court, vers la cour de l'alambic.
- **À droite** : deux volées et un sentier mènent de la cour au sommet du cap ; un sentier du haut relie aussi l'atelier à la tour.

**Qui cache quoi** : l'auberge cache le sol derrière elle et le pied de l'escalier du centre ; la maison longue cache la restanque du milieu ; la distillerie cache la côte ; le cap cache le pied de ses propres bornes du fond.

**Supposé** : l'arrière de tout, la forme du cap côté large, les blocs du versant (vus, mais à distance peu sûre).

## Le plan

- **Relevé** : `docs/villages/releves/19-calanque.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/19-calanque.json ../../fabrique/bruts/plans/19-calanque`
- **Erreur** : 7,2 px sur les repères, 12,9 px en médiane sur les contrôles. Un seul contrôle passe 20 px : le haut droit de l'atelier (44 px), dont la cheminée est sur la droite dans le modèle et cache ce coin
- **Cadrage de la photo** (`--place`) : `2.1,47,17.4,2.6,17.9`, champ 41,8°
- **Horizon** : retrouvé à 66 px. La photo ne montre aucun ciel ; **dans le jeu, une bande de ciel et de collines se verra en haut**
- **Niveau 0** : la cour, à 477,8 m. L'eau est à −2,6, le niveau du lac dessiné (475,2 m)
- **Hauteurs corrigées le 2026-12-30** : avec les anciennes (tour et atelier 7, maisons 6,8 et 3,1, distillerie 10,7), les escaliers dépassaient 45°. L'erreur du plan a baissé avec les nouvelles

| Bâtiment | Place [droite ; devant] | `up` | Angle | Échelle | Écart mesuré avec la photo, au pied puis au toit |
|---|---|---|---|---|---|
| auberge | [−4 ; 0,1] | 0 | 39° | 1,04 | 25 et 13 px ; 21 px |
| maison longue | [−14,1 ; −7,4] | 2,9 | −37° | 1 | 5 px ; 9 px |
| maison carrée | [−22,5 ; −16,1] | 6 | −36° | 0,97 | 12 px |
| distillerie | [−4,9 ; −22,6] | 9,7 | 53° | 1,05 | 18 px ; 20 px |
| atelier | [8,4 ; −14,4] | 6,5 | −50° | 1,08 | 8 px |
| tour | [24 ; −15,9] | 5,8 | −65° | 0,88 en largeur, 1 en hauteur | 23 px ; 17 px à la plateforme |

**Contrôlé par une image** : le plan (relief modelé par `build/land.ts`, modèles, murs, escaliers, plantes, vrai lointain) dessiné au cadrage de la photo, puis fondu avec elle : `overlay-relief.png`, dans `fabrique/bruts/plans/19-calanque`, non versionné, avec `plan-dessus.png`. Les six bâtiments, la cour, les murs, les escaliers, la rive et le cap tombent sur ceux de la photo à 25 px au plus.

## Le relief

Hauteurs au-dessus de `z` = 477,8 m. `line` a une forme sans creux ; `drained` retire le vrai lac à l'intérieur, et `water` le remet au même niveau.

| Niveau | Hauteur | Bord | Remarque |
|---|---|---|---|
| Fond de la crique | −6 | 2,5 m | 3,4 m d'eau |
| Versant blanc, à gauche | 21, crête à 26 | 15 et 11 m | la paroi de la photo, au-dessus du vrai bois |
| Pied des roches, tout le tour | −1,2 | 1,1 m | la rive de la photo |
| Rocher de devant, à gauche | 0,4 | 1,6 m | sépare le bras étroit de la crique |
| Cap : bas, puis sommet | 2,2, puis 5,8 | 1,8 et 2 m | falaise de 8,4 m |
| Restanques derrière l'auberge | 2,9 ; 5,4 ; 7,5 ; 9,6 | 0,3 à 0,8 m | un mur devant chacune |
| Quai | −0,8 | 0,3 m | mur de 2,6 m, pied dans l'eau |
| Cour | 0 | 0,3 m | |

**Terrassement** : c'est surtout du remblai, le vrai sol étant presque plat. Au centre de chaque bâtiment, il manque 1 m sous l'auberge, 2 m sous la maison longue, 3,8 m sous la maison carrée, 8,6 m sous la tour, 9,3 m sous l'atelier et 11,5 m sous la distillerie ; la tour et l'atelier sont sur ce qui est aujourd'hui le bord du lac.

**Escaliers** (hauteurs dans les tracés) : 30 à 41°, une largeur de 1,4 à 1,7 m ; grandes marches, 7 m de large en haut et 4 m en bas.

```json
"land": {
  "z": 477.8, "drained": true, "thin": 0.5, "crops": [],
  "line": [[-50, 10], [-38, 30], [-9, 40], [26, 37], [44, 24], [48, -10], [40, -30], [10, -54], [-26, -54], [-50, -36]],
  "water": [{"up": -2.6, "line": [[-28, 12], [-14, 24], [-9, 40], [26, 37], [44, 24], [48, -10], [40, -30], [10, -54], [2, -54], [4, -40], [14, -30], [30, -18], [24, 0], [8, 4], [-4, 8], [-18, 4], [-28, 4]]}],
  "levels": [
    {"up": -6, "fade": 2.5, "line": [[-24, 8], [-13, 15], [-6, 22], [-4, 33], [4, 37], [24, 34], [40, 22], [45, 2], [45, -14], [38, -28], [26, -36], [16, -44], [8, -52], [0, -40], [-14, -10]]},
    {"up": 21, "fade": 15, "line": [[-62, 16], [-45, 14], [-41, 2], [-39, -14], [-36, -30], [-24, -44], [-15, -50], [-20, -64], [-62, -60]]},
    {"up": 26, "fade": 11, "line": [[-58, -4], [-52, -26], [-38, -44], [-32, -56], [-54, -50]]},
    {"up": -1.2, "fade": 1.1, "line": [[-18.5, 10.4], [-15.9, 11.8], [-12.5, 13.5], [-10.6, 17.6], [-7.4, 18.6], [-4.7, 20.4], [-2.6, 19.9], [0.1, 18.8], [1.9, 15.3], [1, 11.2], [2.6, 7.8], [6.8, 5.6], [8, 6.6], [10.7, 7], [13.7, 8.8], [16.4, 11.8], [20, 12.2], [24.1, 9], [28.5, 5.5], [35, -1], [37.5, -10], [37, -21], [31, -26], [22, -28], [14, -34], [6, -42], [-4, -46], [-18, -30], [-24, -4]]},
    {"up": 0.4, "fade": 1.6, "line": [[-30, 14.5], [-23.5, 13.2], [-17, 16], [-12.6, 20.2], [-8, 25.5], [-6.5, 36], [-22, 38], [-32, 28]]},
    {"up": 1.2, "fade": 3, "line": [[-33, 8], [-25.5, 6], [-22.5, -2], [-18, -6], [-20, -20], [-40, -20]]},
    {"up": 3.6, "fade": 3, "line": [[-30, -3], [-23, -7], [-14, -4], [-9, -6], [4, -13], [13, -7.5], [19, -10], [22, -24], [16, -33], [7, -40], [-4, -44], [-20, -36], [-36, -24]]},
    {"up": 6, "fade": 2.5, "line": [[-32, -10], [-25, -11], [-17, -13], [-9, -12.5], [1, -17], [8, -20], [13.5, -24], [13, -32], [7, -37.5], [-4, -40], [-14, -40], [-32, -30]]},
    {"up": 2.2, "fade": 1.8, "line": [[13, -5.5], [13, 2.6], [15.5, 6.4], [20.5, 7], [26.5, 3], [32, -1.5], [34, -9], [24, -12], [16, -9]]},
    {"up": 5.8, "fade": 2, "line": [[20.5, -13], [21, -8.7], [25, -5.6], [30, -5], [34.4, -7], [35.8, -13], [35.6, -20.8], [29, -23.5], [21, -22], [18.6, -17]]},
    {"way": [[5.2, -8.4, 6.5], [11.6, -9.6, 6.5], [15.5, -13.2, 6.2], [19.5, -14.4, 5.8]], "size": 2.6, "fade": 1.8},
    {"up": 2, "fade": 0.3, "line": [[6.6, -6.8], [6.3, -3.7], [10.3, -0.4], [12.8, -3.7], [11.5, -6.5], [7.8, -9.1]]},
    {"way": [[5.6, -5.7, 4.4], [8.8, -6.3, 3.6], [13.1, -3.7, 2.2], [16.2, -5.4, 2.5], [18.2, -6.9, 2.8]], "size": 2.2, "fade": 1},
    {"up": 2.9, "fade": 0.8, "line": [[-18.8, -8.4], [-17.6, -4.6], [-13.4, -1.6], [-9.4, -4.2], [-3, -9.6], [-4, -11.6], [-11, -12]]},
    {"up": 5.4, "fade": 0.3, "line": [[-10.5, -9.3], [-8, -7.6], [-2, -12.4], [3.4, -11.6], [4.4, -14.4], [-2, -18], [-9, -15]]},
    {"up": 7.5, "fade": 0.3, "line": [[-14, -14], [-10, -11.3], [-7, -10.6], [-1.4, -14.2], [2.6, -18.6], [0, -22], [-12, -20]]},
    {"up": 6, "fade": 0.8, "line": [[-27.5, -15.7], [-21.3, -11.2], [-17.5, -16.5], [-23.7, -21]]},
    {"up": 6.5, "fade": 0.5, "line": [[2.3, -15], [8.1, -8.1], [14.6, -13.6], [8.8, -20.5]]},
    {"up": 9.7, "fade": 0.6, "line": [[-5.5, -12.2], [4.9, -26], [-4.4, -33.1], [-14.9, -19.2]]},
    {"up": 9.6, "fade": 0.3, "line": [[-9.3, -15.4], [-12.4, -13.9], [-8.8, -12.6], [-4.6, -12.2], [0.2, -16.6], [3.6, -20.6], [4.7, -25.9]]},
    {"up": 5.7, "fade": 0.4, "line": [[-29, -15], [-23.6, -10.6], [-21.2, -11.4], [-17.2, -14.6], [-18, -17]]},
    {"up": 6, "fade": 0.4, "line": [[-27, -15.8], [-21.4, -11.7], [-18, -16.4], [-23.6, -20.5]]},
    {"up": 4.4, "fade": 0.5, "line": [[-23, -10], [-24.8, -12.6], [-23.3, -13], [-21.9, -11]]},
    {"way": [[-18.9, -4.2, 1.7], [-21.6, -8, 2.4]], "size": 2.4, "fade": 0.6},
    {"up": 2.9, "fade": 0.4, "line": [[-18.2, -6.4], [-13.9, -3.2], [-10, -8.4], [-14.3, -11.7]]},
    {"up": -0.8, "fade": 0.3, "line": [[-6.3, 12.5], [-3.7, 9.3], [-0.4, 7.4], [1.6, 6.4], [2.6, 8], [1.4, 10.5], [-2.3, 13.4], [-5.2, 14.9]]},
    {"up": 0, "fade": 0.3, "line": [[-21.3, -1.3], [-18.1, -3.3], [-12.4, 0.8], [-1.2, -8.2], [6.6, -5.6], [10.9, -3.3], [11.4, 0.6], [9, 3.4], [6.7, 4.8], [2.8, 5.1], [1.9, 4.6], [-3.3, 8.8], [-5.5, 9.3], [-9.5, 8.7], [-14.8, 4.7]]},
    {"up": 0, "fade": 0.3, "line": [[-6.9, 8.1], [4.4, -1], [-1.1, -7.8], [-12.4, 1.3]]},
    {"way": [[-17.8, -2.6, 0], [-18.9, -4.2, 1.7]], "size": 1.8, "fade": 0.4},
    {"way": [[-21.6, -8, 2.4], [-23, -10, 4.4]], "size": 1.8, "fade": 0.4},
    {"way": [[-21.9, -11, 4.6], [-21.6, -12.2, 5.7]], "size": 1.8, "fade": 0.4},
    {"way": [[5.8, -5.5, 4.4], [5.2, -8.1, 6.3]], "size": 1.8, "fade": 0.4},
    {"way": [[-5, -15, 7.6], [-4.6, -12.4, 9.6]], "size": 1.8, "fade": 0.4},
    {"way": [[11.3, -1.9, 0], [13.2, -3.9, 2.2]], "size": 1.8, "fade": 0.4},
    {"way": [[18.1, -6.4, 2.8], [21.2, -9.7, 5.7]], "size": 1.8, "fade": 0.4},
    {"way": [[8.5, 7.9, -2.8], [6.4, 3.6, 0]], "size": 1.8, "fade": 0.4},
    {"way": [[0.4, 7.8, -0.8], [-0.4, 6.8, 0]], "size": 7, "fade": 0.3},
    {"way": [[3, 8.6, -2.8], [1.5, 6.6, -0.8]], "size": 4, "fade": 0.3}
  ]
}
```

L'ordre compte, le dernier niveau gagne : fond, versant, rives, étages du plus grand au plus petit, socles, cour, escaliers.

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#e99557`, `#a44f24`, `#fac689` | tuiles canal orange clair, rangs nets | ramené de 166-84-38 à 212-146-98 ; proche |
| Mur de l'auberge, soleil et ombre | `#f0dbc6` et `#a58c76` | pierre de taille blanche, joints fins | proche |
| Enduit, soleil et ombre | `#fbc18a` et `#cf8153` | enduit abricot lisse, usé par endroits, chaînes d'angle blanches | plus orange : `tint` |
| Volets | `#1390dc`, `#1a6ba8`, `#6ab4e3` | bois peint bleu vif | plus sombre, bon ton |
| Tour, soleil | `#f6e4d3`, `#b59b85`, `#fcf2e4` | pierre blanche appareillée | proche, un peu plus grise |
| Cuivre | `#7d3e17`, `#3a1907`, `#cb825a` | cuivre brun poli, un reflet vertical | proche |
| Dalles de la cour | `#f9e3ce`, `#9c795a`, `#fdf5e7` | grandes dalles irrégulières, joints fins | — |
| Roche | `#bda591`, `#42371a`, `#f8f1e8` | calcaire blanc en gros blocs verticaux fissurés, pied brun au ras de l'eau | — |
| Crique et mer | `#02a3d0` et `#377abf` | turquoise transparent sur fond clair, bleu dense au large | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à trois arches et toit à quatre pans | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour blanche à plateforme, seule sur le cap | droite | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Distillerie en L, alambic de cuivre et cuves | haut, au centre | jour | absent | fort | réutiliser | modèle `distillerie` | non | à faire |
| 4 | Atelier voûté de pierre dorée, porte en arc, haute cheminée carrée | haut, à droite du centre | jour | absent | fort | réutiliser | modèle `atelier` | non | à faire |
| 5 | Maison abricot carrée, à étage | haut gauche | jour | absent | fort | réutiliser | modèle `maison-carree` | non | à faire |
| 6 | Maison abricot longue, à pignon | gauche | jour | absent | fort | réutiliser | modèle `maison-longue` | non | à faire |
| 7 | Tables et chaises sous les arches, une table à droite | auberge | jour et nuit | absent | moyen | réutiliser | genre `table`, une par arche, une dehors | non | à faire |
| 8 | Grande cour dallée claire | centre | jour | absent | fort | réutiliser | genre `yard`, contour ci-dessous | non | à faire |
| 9 | Quai bas dallé, au-dessus des rochers | devant la cour | jour | absent | fort | réutiliser | `yard`, 0,8 m plus bas que la cour | non | à faire |
| 10 | Parapets et murs de pierre blanche de la cour et du quai | bords | jour | absent | fort | réutiliser | genre `wall`, 1,2 à 3,2 m ; parapet de 0,8 m à ajouter au tour de comparaison | non | à faire |
| 11 | Six escaliers de pierre : grandes marches vers l'eau, contrefort, gauche (deux volées), centre, cap (deux volées) | partout | jour | absent | fort | réutiliser | genre `stairs`, dix volées, places ci-dessous | oui | à faire |
| 12 | Sentiers dallés entre les étages | partout | jour | absent | moyen | réutiliser | genre `path`, pierre claire, 1,5 à 2,5 m | non | à faire |
| 13 | Restanques de pierre sèche | derrière l'auberge, sous la distillerie, à droite de la cour | jour | absent | fort | réutiliser | genre `wall`, 1 à 2 m, sur les bords des plateaux | non | à faire |
| 14 | Crique turquoise transparente, fond de rochers visible ; mer bleu dense, écume au pied des roches | bas et droite | jour | partiel : l'eau du moteur | fort | code | `shore` de `land.water`, déjà écrit sur `feat/villages-3d-alpes` : eau claire sur 7 m ; liseré d'écume à écrire | oui | à faire |
| 15 | Falaises et blocs de calcaire blanc, pied brun mouillé | cap, quai, tout le bord gauche | jour | absent | fort | réutiliser | genre `rock`, blocs de 2 à 6 m plus hauts que larges, teinte blanche ; bande brune au ras de l'eau | oui | à faire |
| 16 | Une dizaine de bornes blanches percées, comme de petits phares | cap et son chemin | jour et nuit | absent | fort | code | genre `borne` à écrire, sept places | non | à faire |
| 17 | Bornes basses de la cour | devant l'auberge | jour | absent | faible | réutiliser | genre `pillar`, 0,65 m, trois | non | à faire |
| 18 | Oliviers gris, isolés ou en pot | cour, quai, talus du cap | jour | absent | fort | réutiliser | genres `olive` et `silverOlive`, douze places | non | à faire |
| 19 | Huit cyprès, fins et hauts | haut et gauche | jour | absent | fort | réutiliser | genre `cypress`, 4 à 9 m, huit places | non | à faire |
| 20 | Lauriers-roses en fleur | quatre, près des maisons et de la cour | jour | absent | moyen | code | genre `oleander` à écrire, cinq places | non | à faire |
| 21 | Lavande et massifs mauves | autour des maisons, au-dessus de la cour | jour | absent | moyen | réutiliser | genre `lavenderBed`, trois massifs | non | à faire |
| 22 | Pots de terre cuite plantés | pied de l'auberge | jour | absent | faible | réutiliser | genre `pot`, six | non | à faire |
| 23 | Pins maritimes et garrigue sur la roche | gauche et arrière | jour | partiel : la vraie végétation | moyen | réutiliser | arbres du moteur et `bush`, par touffes entre les blocs | non | à faire |
| 24 | Vigne vierge et arbuste jaune contre l'auberge | mur gauche | jour | absent | faible | réutiliser | genre `vine` et un `bush` jaune | non | à faire |
| 25 | Bras de mer étroit et sombre | bas gauche | jour | partiel : la vraie mer | moyen | code | entaille du relief, 5 à 8 m de large, entre deux parois de `rock` | non | à faire |
| 26 | Côte et rochers bas au loin | haut, derrière la distillerie | jour | partiel : le vrai relief | faible | réutiliser | le lointain du moteur | non | à faire |
| 27 | Pins et rocher flous du premier plan | bas gauche | jour | absent | faible | écarté | effet de l'appareil photo | non | écarté |
| 28 | Arches dorées, lampe suspendue sous chacune, lumière sur la cour | auberge | nuit | absent | fort | réutiliser | `lit` au fond (z −0,4), `bulbs`, `spill` par arche | non | à faire |
| 29 | Appliques de l'auberge, six environ, et fenêtres allumées ; un volet reste fermé | auberge | nuit | absent | fort | réutiliser | `sconces` entre les arches et aux angles, `pane` (y 4,5) | non | à faire |
| 30 | Phare de la tour : lanterne vitrée, faisceau doré vers la droite, plateforme éclairée | tour | nuit | absent | fort | code | genre `searchlight`, déjà écrit sur `feat/villages-3d-alpes` | non | à faire |
| 31 | Bornes du cap allumées | cap | nuit | absent | fort | réutiliser | `lit` dans le n° 16 | non | à faire |
| 32 | Lanternes posées : cour, quai, marches, murets, une vingtaine | partout | nuit | absent | fort | réutiliser | genre `lamp` ; quatre places dans le relevé | non | à faire |
| 33 | Appliques et fenêtres de la distillerie, de l'atelier et des maisons ; reflets sur le cuivre | haut | nuit | absent | fort | réutiliser | `sconces` et `pane` | non | à faire |
| 34 | Trois balises en mer, deux vertes et une rouge, avec leur reflet | large, au fond | nuit | absent | moyen | code | trois points de couleur, à 100 à 200 m | non | à faire |
| 35 | Longs reflets dorés sur la crique | bas | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |

## Les places

```json
"halt": "aiguines", "style": "calanque", "x": 959812, "y": 6305928, "heading": 23
```

Noms des modèles : `auberge`, `tour`, `distillerie`, `atelier`, `maisonCarree`, `maisonLongue`. La clé dit le numéro de l'élément, puis « vu » ou « supposé ». Une `line` d'escalier porte ses hauteurs ; le reste se pose sur le relief.

```json
{
 "pieces": {
  "1 auberge": {"name": "auberge", "at": [-4, 0.1], "turn": 39, "scale": 1.04, "up": 0},
  "2 tour": {"name": "tour", "at": [24, -15.9], "turn": -65, "scale": [0.88, 1, 0.88], "up": 5.8},
  "3 distillerie": {"name": "distillerie", "at": [-4.9, -22.6], "turn": 53, "scale": 1.05, "up": 9.7},
  "4 atelier": {"name": "atelier", "at": [8.4, -14.4], "turn": -50, "scale": 1.08, "up": 6.5},
  "5 maison carrée": {"name": "maisonCarree", "at": [-22.5, -16.1], "turn": -36, "scale": 0.97, "up": 6},
  "6 maison longue": {"name": "maisonLongue", "at": [-14.1, -7.4], "turn": -37, "scale": 1, "up": 2.9}
 },
 "dressing": {
  "8 cour — vu": {"kind": "yard", "line": [[-21.3, -1.3], [-18.1, -3.3], [-12.4, 0.8], [-1.2, -8.2], [6.6, -5.6], [10.9, -3.3], [11.4, 0.6], [9, 3.4], [6.7, 4.8], [2.8, 5.1], [1.9, 4.6], [-3.3, 8.8], [-5.5, 9.3], [-9.5, 8.7], [-14.8, 4.7]]},
  "9 quai — vu": {"kind": "yard", "up": -0.8, "line": [[-6.3, 12.5], [-3.7, 9.3], [-0.4, 7.4], [1.6, 6.4], [2.6, 8], [1.4, 10.5], [-2.3, 13.4], [-5.2, 14.9]]},
  "10 mur gauche de la cour — vu": {"kind": "wall", "size": 3, "up": -2.2, "line": [[-20.8, -0.2], [-14.5, 5.5], [-9.2, 9.6]]},
  "10 mur entre la cour et le quai — vu": {"kind": "wall", "size": 1.2, "up": -0.8, "line": [[-9.2, 9.6], [-5.4, 9.8], [-3.5, 8.9]]},
  "10 mur du quai — vu": {"kind": "wall", "size": 2.6, "up": -2.6, "line": [[-6.3, 12.6], [-5.2, 15.1], [-2.3, 13.6], [1.5, 10.7], [2.7, 8.2]]},
  "10 mur de la crique — vu": {"kind": "wall", "size": 3.2, "up": -3.2, "line": [[2.9, 5.3], [6.6, 5]]},
  "11 gauche, cour vers maison longue — vu": {"kind": "stairs", "size": 1.7, "line": [[-17.8, -2.6, 0], [-18.9, -4.2, 1.7]]},
  "11 gauche, vers la maison carrée — vu": {"kind": "stairs", "size": 1.7, "line": [[-21.6, -8, 2.4], [-23, -10, 4.4]]},
  "11 gauche, dernières marches — vu": {"kind": "stairs", "size": 1.6, "line": [[-21.9, -11, 4.6], [-21.6, -12.2, 5.7]]},
  "11 du centre, vers l’atelier — vu": {"kind": "stairs", "size": 1.6, "line": [[5.8, -5.5, 4.4], [5.2, -8.1, 6.3]]},
  "11 de la distillerie — vu": {"kind": "stairs", "size": 1.6, "line": [[-5, -15, 7.6], [-4.6, -12.4, 9.6]]},
  "11 du cap, première volée — vu": {"kind": "stairs", "size": 1.7, "line": [[11.3, -1.9, 0], [13.2, -3.9, 2.2]]},
  "11 du cap, seconde volée — vu": {"kind": "stairs", "size": 1.7, "line": [[18.1, -6.4, 2.8], [21.2, -9.7, 5.7]]},
  "11 du contrefort — vu": {"kind": "stairs", "size": 1.4, "line": [[8.5, 7.9, -2.8], [6.4, 3.6, 0]]},
  "11 grandes marches, haut — vu": {"kind": "stairs", "size": 7, "line": [[0.4, 7.8, -0.8], [-0.4, 6.8, 0]]},
  "11 grandes marches, bas — vu": {"kind": "stairs", "size": 4, "line": [[3, 8.6, -2.8], [1.5, 6.6, -0.8]]},
  "12 chemin du cap — vu": {"kind": "path", "size": 1.9, "line": [[5.6, -5.7], [8.8, -6.3], [13.1, -3.7], [16.2, -5.4], [18.2, -6.9]]},
  "12 chemin de l’atelier à la tour — vu": {"kind": "path", "size": 2, "line": [[5.2, -8.4], [11.6, -9.6], [15.5, -13.2], [19.5, -14.4], [21.6, -9.6]]},
  "12 palier de gauche — vu": {"kind": "path", "size": 2, "line": [[-18.9, -4.2], [-21.6, -8]]},
  "13 restanque de la lavande — vu": {"kind": "wall", "size": 2.1, "up": 0, "line": [[6.6, -6.6], [6.5, -5.6], [11, -3.1]]},
  "13 restanque du chemin du cap — vu": {"kind": "wall", "size": 1.3, "up": 2, "line": [[7.6, -7.9], [11.1, -3.7], [12.8, -2.8]]},
  "13 restanque haute — vu": {"kind": "wall", "size": 2.1, "up": 7.5, "line": [[-14, -15.6], [-12.4, -13.8], [-8.8, -12.5], [-5.6, -12.2]]},
  "13 restanque du milieu — vu": {"kind": "wall", "size": 2.1, "up": 5.4, "line": [[-10, -11.2], [-7, -10.5], [-1.4, -14.1], [2.4, -18.2]]},
  "13 mur de l’atelier — vu": {"kind": "wall", "size": 2, "up": 4.5, "line": [[3, -11.2], [4.2, -8]]},
  "13 mur de l’atelier, à droite — vu": {"kind": "wall", "size": 2, "up": 4.5, "line": [[6, -7], [10, -7.6]]},
  "19 cyprès — vu": {"kind": "cypress", "spots": [[-29.9, -14.8, 6.5], [-27.2, -6.9, 4.4], [-33, -26.9, 6.6], [-14.7, -19.1, 5.8], [-14.3, -41.4, 6.3], [-3.2, -34.5, 8.6], [5.9, -31, 8.4], [9.8, -31.5, 9.2]]},
  "18 oliviers — vu": {"kind": "olive", "spots": [[-8.1, 7.4, 2.7], [-4.6, 8.1, 2], [9.6, 2.6, 2.3], [-12.7, 2.2, 3.4], [16.2, -6.5, 3.5], [16.9, 1, 2.4], [12.8, 2.8, 2.3], [13.6, -20.4, 3.6]]},
  "18 oliviers bas et gris — vu": {"kind": "silverOlive", "spots": [[-8.7, 13.2, 2.8], [-6.6, 14.3, 1.4], [28.8, -4.1, 3.1], [-22.3, 1, 2.2]]},
  "20 lauriers-roses — vu": {"kind": "oleander", "spots": [[-27.2, -14.5, 3.4], [-16.9, -15.7, 3], [-19.4, -1.7, 2.9], [5.4, -3, 4.2], [-34.8, -20.1, 1.8]]},
  "23 pins — vu": {"kind": "tree", "spots": [[-40.7, -20.4, 5.3], [-32.6, -32, 5.3], [-22.3, -36.1, 4.4], [-27.3, -33.1, 4.8], [-30.1, -8.3, 3.2], [-40.1, -22.5, 2.9], [-9.5, -35.5, 7], [12.6, -28, 5.4]]},
  "23 buissons — vu": {"kind": "bush", "spots": [[-23.7, -5.5, 2.9], [-22.7, -0.1, 3.4], [-13.4, 9.4, 2.5], [-19.8, -10.4, 2], [-8.5, -7.9, 2.4], [-5.8, -9.3, 1.5], [-6.8, -10.7, 2.6], [0.9, -11.9, 2.7], [-1.3, -12.2, 2.8], [3.7, -7.4, 2.4], [10.1, -7.6, 3.4], [12.1, -5.6, 3.2], [21.7, -7.1, 2.3], [19, -12.5, 2], [29.8, -10.1, 1.8], [23.3, -19.9, 2.6], [29.2, -19.2, 2.7], [-3.5, 16.4, 1.4], [-2.5, 16.4, 1.5], [-1.3, 15.8, 1.3], [20.5, -20.4, 1.4], [-15.5, -2.6, 1.7], [-12.8, -1.9, 1.7], [-11.6, -1.9, 2.2], [24.7, -11.4, 0.9], [21.1, -11.6, 1.7], [23.4, 1, 1.8], [29.4, -11.4, 1.5], [-2.1, -14.2, 1.3], [2.2, -18.8, 2], [-28.3, -34.3, 2.3], [-37.8, -20.7, 2.3], [-38.5, -16.6, 2.8], [31.4, -4.7, 1.7]]},
  "24 arbuste jaune — vu": {"kind": "goldenBush", "spots": [[-11.1, 2.4, 2.6]]},
  "21 lavande au-dessus de la cour — vu": {"kind": "lavenderBed", "size": 0.8, "line": [[6.8, -4.8], [10.9, -3.4], [11, -3.5], [7.5, -5.4]]},
  "21 lavande de la maison carrée — vu": {"kind": "lavenderBed", "size": 0.7, "line": [[-26.1, -10.9], [-23.1, -10.8], [-23.6, -13], [-26.4, -14]]},
  "21 massif de la maison longue — vu": {"kind": "lavenderBed", "size": 0.6, "line": [[-19.2, -6.6], [-17, -4.2], [-17.3, -5.8], [-19.1, -7.1]]},
  "22 pots — vu": {"kind": "pot", "spots": [[-13.4, 2.4, 0.7], [-12.4, 2.2, 0.7], [-7.4, 6, 0.8], [-6.8, 5.5, 0.6], [3.2, -0.2, 0.7], [5, -2.7, 0.9], [6.8, -3.2, 0.8]]},
  "7 tables sous les arches — vu": {"kind": "table", "on": 0, "spots": [[-4, 1.9, 0.8], [0, 1.9, 0.8], [4, 1.9, 0.8]]},
  "7 table de droite — vu": {"kind": "table", "spots": [[4.5, -4.4, 0.8]]},
  "16 bornes du cap — vu": {"kind": "borne", "spots": [[19.5, -5.3, 1.8], [19, 1.7, 1.9], [19.9, 5.4, 1.5], [25.7, -9.4, 1.8], [32.9, -6.3, 1.8], [33.6, -18.6, 1.9], [29.6, -19.4, 1]]},
  "17 bornes basses — vu": {"kind": "pillar", "spots": [[-1.1, 7, 0.7], [2.3, 4.2, 0.5], [5.5, 4.8, 0.7]]},
  "32 lanternes — vu": {"kind": "lamp", "spots": [[-0.9, 7.2, 0.6], [5.7, 4.5, 0.6], [0, 10.4, 0.6], [-5.4, 12.8, 0.5], [-10.2, 8.1, 0.5], [-11.9, 5.5, 0.5], [-15, 3.3, 0.5], [13.2, -4.4, 0.6], [13.4, -3.6, 0.6], [-27, -10.7, 0.5], [-18.4, -4.7, 0.5], [4.7, -8.6, 0.6], [11.3, 2.7, 0.6], [-5.8, -10.9, 0.5], [-1.6, -14.1, 0.5], [8.2, -8.4, 0.6], [18, -6.9, 0.6], [22.5, -11.5, 0.6]]},
  "15 rochers de la rive — vu": {"kind": "rock", "spots": [[-9.2, 18, 2.6], [-7.5, 18.2, 2.2], [-5.4, 20, 2.4], [-3.6, 20.2, 2.6], [-2, 19.4, 2.2], [-0.2, 18.7, 2.2], [1.2, 16.9, 2.2], [2, 11.3, 1.6], [-6.7, 16.6, 2.8], [-4.3, 17.2, 3], [-1.7, 17.4, 2.6], [0, 15.7, 2.4], [-17, 10.4, 2.2], [-14.4, 11.9, 2.2], [-17.6, 7.3, 2.4], [-19.3, 7.4, 2], [-14.5, 9.4, 2.2], [-10.6, 14.6, 2.2]]},
  "15 rochers du cap — vu": {"kind": "rock", "spots": [[11.1, 6.8, 2.4], [12.1, 7.6, 2.6], [13.3, 8.5, 2.2], [14.6, 9.7, 3], [15.9, 11.2, 3.2], [17.5, 11.9, 2.8], [19.2, 12.1, 2.8], [21.2, 11.2, 2.4], [23.2, 9.7, 2], [25, 7.9, 2.4], [28.2, 5.6, 2.8], [32.1, 2.2, 2.4], [39.6, -6.6, 1.6], [15.8, 7.4, 3.2], [18.4, 7.8, 3.2], [20.6, 8, 3], [23.3, 6.1, 3], [23.4, -1.8, 3], [25.9, -0.4, 3.2], [28.8, -0.4, 3.2], [31.7, -0.8, 3], [28.9, 2.8, 3], [25, 5.6, 3], [13.1, 4.7, 2.6], [14.5, 5.5, 2.4]]},
  "15 blocs du versant — vu, places supposées": {"kind": "rock", "spots": [[-39.2, -21.4, 4], [-36.1, -22.3, 3.4], [-39.2, -19.3, 4], [-38.7, -13.6, 4], [-31.3, -10.5, 3], [-28.9, -2.6, 4], [-30.7, -0.8, 4], [-26.2, -0.4, 3.4], [-25, 7, 4], [-23.1, 4.7, 3.4], [-18.6, 14.9, 3], [-30.7, -36.9, 4], [-24.6, -39.4, 4], [-19.6, -43.1, 3.6], [-15.4, -44, 3], [-27.9, -35.9, 3.2], [-36.1, -33.2, 4], [-20.5, -39.5, 3], [-11.1, 23.9, 2.6], [-9.7, 24.3, 2.6], [-12.8, 21.9, 2.4]]},
  "27 buissons du premier plan — vu": {"kind": "bush", "spots": [[-17.9, 19, 2], [-15, 20.5, 1.8], [-15.9, 23.1, 2.2], [-13.7, 23.5, 2], [-13.6, 20.1, 1.2]]}
 }
}
```

**Genres à écrire** (dans `build/dressing.ts`) :

| Genre | Forme | Pour l'essai |
|---|---|---|
| `oleander` | celle d'`almond`, fleurs rose vif, plus large que haute | `almond` a tenu sa place |
| `borne` | tronc de pyramide blanc, 1 à 1,9 m, tête percée ; la nuit, `lit` dans le trou | `pillar` a tenu sa place |

- **Couleurs du style** : `rock` `['#bda591', '#f8f1e8']`, `stone` `['#cdb79a', '#f3e8d6']`, `tile` `#d98a4e`, `shutter` et `door` `#1390dc`. Les autres se règlent à la comparaison.
- **De nuit** (n° 28 à 35) : à poser au tour de nuit, d'après la photo de nuit. Les 18 lanternes sont déjà placées. Les trois balises (n° 34) vont sur le lac, à 100 à 200 m, à droite.
- **`DECORS`** : ajouter `nice-valensole` **à la fin** de la liste ; `scene/decor.test.ts` lit le premier.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Un lac, des collines basses et une bande de ciel en haut, au lieu de la mer jusqu'au bord | Garder le vrai fond. Seul le détour vers la côte le changerait |
| Le vrai bois de la presqu'île se voit derrière la distillerie, là où la photo a la côte basse | Les cyprès et le pin en cachent le bas ; `cleared` si la comparaison le demande |
| Falaise du cap de 8,4 m, un peu basse à côté de la photo | L'eau n'a qu'un niveau et les grandes marches comptent douze marches : garder. `rock` verticaux jusqu'à 3,2 m au pied |
| La distillerie est 20 % plus longue sur la photo | La garder : agrandie, l'alambic serait trop gros |
| La plateforme de la tour déborde de 5 px à droite et tombe 12 à 17 px trop bas | Largeur ramenée à 0,88 ; le sommet tombe juste |
| La cheminée de l'atelier est à gauche de celle de la photo | Rien, elle est dans le modèle |
| L'auberge est 25 px trop à gauche à son coin avant | Le modèle est moins profond que sur la photo |
| Le quai est à 285 m du village | Rien : le trajet est vérifié, il dure 22 à 29 s (section suivante) |

## Le replat

Mesuré sur `village-calanque-tour.glb`, tous les 20 cm.

```ts
ledge: { at: [0, 13.3, 0.5], way: 0 } // `tour`, dans build/styles.ts
```

- **C'est le sommet de pierre**, plat, 1,9 m de côté, sans rien au-dessus. Elle y regarde la crique, le village derrière elle.
- **La plateforme, proposée avant, ne convient pas** : 1,2 m de large, entre le sommet et un parapet de 1 m que son envol heurte sur les quatre faces.
- **Vérifié sur une copie du vol libre** (branche `feat/vol-libre-villages`), village posé à l'essai : dans `perch.test.ts`, sol plat, envol, retour, vue, et trajets du quai au replat passent, sans toit, mur ni arbre.
- **Durée du trajet**, 300 m : de 24 à 28,8 s à l'aller, de 21,8 à 24,5 s au retour, selon la façon. C'est plus long que pour les Alpes (18 à 23 s).
- **À faire** : `perch.test.ts` ne lit que la ligne `lyon-valensole` ; il doit lire aussi `nice-valensole`.
- **À régler avec le phare (n° 30)** : la lampe se met sous elle, dans les ouvertures du sommet, pas dessus.

## Le budget

Limite : 450 000 triangles et 150 appels de dessin, jamais relevée. Compté sur la copie d'essai, `thin` à 0,5, `almond` et `pillar` à la place des deux genres à écrire.

| Vue | Village posé | Sans lui |
|---|---|---|
| Depuis la voie, km 133,2 à 137 | 395 166 triangles, 123 appels | 330 709 et 123 |
| Depuis la voie, vue tournée | 399 452 triangles, 133 appels | 347 139 et 133 |
| Vol libre, 105 989 vues | **448 190 triangles, 147 appels** | voir dessous |
| Vol libre, tour seule sur le même relief, 92 165 vues | 443 266 triangles, 147 appels | |

- **Aucune vue ne dépasse.** Mais le lieu est déjà lourd : avec la tour seule, une vue à 2,7 km du village atteint 443 266 triangles et une autre 147 appels.
- **La part du village : 77 000 triangles**, ce que le plan pèse déjà (76 400 : modèles 26 000, sol 15 300, murs 8 600, rochers 8 200, le reste 18 300).
- **Marge : 1 800 triangles et 3 appels.** Ce qui s'ajoute (phare, balises, vigne, parapets) se paie en retirant autre chose : d'abord les 21 blocs du versant, puis les rochers du bas.
- **`thin` à 0,35** ne gagne que 900 triangles : garder 0,5.

## Ce qui n'est pas vérifié

- Rien n'a été vu dans le moteur du jeu : les images de contrôle viennent d'un dessin à part, sans textures, ni matériau d'eau, ni lumière.
- La photo de nuit n'a pas été mesurée.
- L'aspect des roches modelées : le versant blanc à gauche est le plus gros pari du plan.
- Le budget avec les vrais genres `oleander` et `borne`, le phare et les lumières ; l'essai sur téléphone.
- `node outils/check.mjs` en entier, village posé. Passent sur la copie d'essai : `land`, `decor`, `top`, `free/village`, `free/around`, et `perch` sauf le contrôle qui n'attend qu'une seule ligne.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 15 | Gros bloc de calcaire blanc, vertical | un bloc seul | 34 | Doubs, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 76 400 triangles prévus, voir « Le budget » |
