# La Porte des Étangs (18-occitanie) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 à 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `perpignan-narbonne`, étang de Bages-Sigean, anse sud de l'**île Sainte-Lucie, (703 345 ; 6 216 870)**, façade 105°, regard 285°. Halte `port-la-nouvelle`, avancée au km 64,9. Ni ligne, ni raccord, ni `version` ne changent
- **Bâtiments** (pièce, modèle, crédits) : tour, maison et porte d'après les pièces ; auberge et maison longue refaites d'après la photo ; `village-occitanie-{auberge,tour,maison-longue,maison,porte}.glb`, vus sur leurs quatre côtés. **158 crédits dépensés**
- **Reste à faire** : la pose (étape 5) d'après « Le relief » et « Les places » ; un genre à écrire, `rampart`. Aucune 3D ne manque
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | coupée au bord droit | 4 + 30 |
| Tour | servie telle quelle | entière, balcon compris | 30 |
| Maison | servie telle quelle | entière | 30 |
| Porte | servie telle quelle | entière | 30 |
| Maison longue, à porte sous la gouttière | image nouvelle | la plus fréquente sur la photo, absente des pièces | 4 + 30 |
| Rempart | par le code | un genre neuf, `rampart`, et `pier` pour les contreforts | 0 |
| **Total** | | | **158** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-occitanie-auberge.glb` | 20,73 × 10,00 × 10,71 m | 7 998 | 967 Ko | six arches sur +Z, une sur +X ; portes au fond de la galerie |
| `village-occitanie-tour.glb` | 8,28 × 29,30 × 9,06 m | 6 000 | 791 Ko | aucune |
| `village-occitanie-maison-longue.glb` | 7,81 × 4,50 × 6,97 m | 3 000 | 660 Ko | sur +Z (x 0) et sur −Z, sous les gouttières, 1,8 m |
| `village-occitanie-maison.glb` | 4,79 × 5,20 × 5,74 m | 2 984 | 751 Ko | sur +Z, à gauche (x −0,9), sous le pignon, 1,8 m |
| `village-occitanie-porte.glb` | 8,33 × 8,00 × 3,53 m | 4 000 | 664 Ko | passage selon Z, 3,4 m de large, 4,5 m de haut |

**Où l'abeille se pose** : section « Le replat ».

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Tour | balcon à 40 % de la hauteur ; à 50 % sur la photo, où la tour est aussi un peu plus grosse | moyen |
| Tour | pas de porte ; la photo n'en montre pas, mais le pied est visible en vol : une porte plaquée ou un buisson | faible |
| Auberge | mur arrière aveugle, sans fenêtre | moyen, en vol |
| Auberge, maison longue | traces sombres au pied des murs et sur les tuiles | faible |
| Toits | plus orange que la photo ; à revoir sous la lumière du jeu | faible |
| Grande maison à deux toits, maison basse en croix | formes uniques sur la photo, montées avec `maison` et `maison-longue` | moyen |

## Le lieu

La photo exige : 1. un étang avec des îlots, à gauche, au pied du rempart ; 2. une garrigue rocheuse qui monte à droite ; 3. une chaîne basse et bleue au loin ; 4. un terrain plat entre les deux.

Balayé sur les carreaux, tout le long de `perpignan-narbonne` et de `narbonne-montpellier`, noté sur 8 d'après l'eau, l'ouverture, la colline, le sol et la chaîne du fond. Puis les meilleurs points ont été comparés en image, car la note voit mal la hauteur de la colline.

| | **Île Sainte-Lucie : retenu** | Fitou | Leucate | La Palme | Frontignan | Peyriac-de-Mer |
|---|---|---|---|---|---|---|
| Point | **(703 345 ; 6 216 870)** | (697 690 ; 6 195 770) | (701 550 ; 6 200 990) | (699 950 ; 6 206 370) | (769 670 ; 6 267 990) | (696 330 ; 6 220 640) |
| Note | 7,1, à 140 m de là | 7,1 | 7,0 | 7,0 | 7,2 | non noté |
| À droite | cap et colline de 20 à 23 m | versant | falaise du cap | plat | plat | butte de 44 m |
| Voie | 187 m au quai, km 64,9 | 259 m, km 33,1 | 224 m, km 40,7 | 152 m, km 52,1 | 170 m, km 116,6 | **5,7 km** |
| Haltes à déplacer | **une** | trois, et Leucate quitterait son cap | non étudié | non étudié | non étudié | aucun quai possible |

- **Pourquoi Sainte-Lucie** : la digue du chemin de fer, mince et basse au milieu de l'étang, tombe là où la photo a ses îlots ; les Corbières ferment le fond ; le cap et la colline de l'île sont à droite. Le quai est devant la façade, derrière l'appareil : ce qu'on voit du quai est presque la photo.
- **Pourquoi pas Peyriac** : même étang, mais sur l'autre rive, à 5,7 km de la voie.
- **Ce qu'il perd** : la vraie colline est 40 à 60 m trop loin à droite et 7 à 9 m trop basse. Le bas du versant et la crête sont donc modelés ; le vrai sommet reste derrière.
- **Maisons** : aucune dans `line`, la plus proche est à 726 m. Quatre seulement sont dans le champ de la photo, à plus de 3,2 km.
- **Aucun détour n'est utile** : le lieu servi rend les quatre exigences.

### Les haltes déplacées

| Halte | Avant | Après | Sorte |
|---|---|---|---|
| `port-la-nouvelle` | 62 840 | **64 900** | `barge`, inchangée |

- **Écarts obtenus** : 19,8 km depuis Leucate, 17,2 km jusqu'à Narbonne (15 à 25 permis). Aucune autre halte ne bouge.
- **Le quai** est à [95 ; 161] du centre, au milieu de l'étang ; la voie y passe à 15 m d'altitude.
- **Vérifié sur la copie d'essai** : `node outils/villages.mjs perpignan-narbonne --controle` passe, village posé et halte à 64 900. Cet endroit permet aussi `stilts` et `air`.
- **À faire à la pose** : ce `s` dans `villages.json` ; `node outils/villages.mjs perpignan-narbonne` pour refaire `sites.json` ; la ligne 62,8 et les écarts de `feuille-de-route.md`.
- **Nom** : la halte s'appelle « Passerelle-de-Propolis », d'après une passerelle qui se trouve maintenant 3,2 km avant elle. Pour porter celui du village, écrire « Porte-des-Étangs » : l'outil refuse un nom qui commence par un article. Sans réponse d'OshOEz, garder le nom actuel.

## L'organisation

**Ce que la photo montre**

- Un hameau fermé, à plat entre l'eau et la garrigue. La **porte** est au milieu du mur de devant ; le chemin la traverse, longe la **cour** de l'auberge et va au pied de la tour.
- L'auberge et ses six arches regardent la cour. Trois maisons basses et une maisonnette se serrent à gauche, entre elle et le rempart ; les autres sont à droite du chemin.
- **Le rempart ne ferme pas l'arrière** : à gauche il finit contre la maisonnette et l'auberge, à droite contre `est 3`. La tour et les maisons du fond sont dehors.
- **Vides à garder** : la cour, le chemin, l'étang entre le rempart et les îlots, et le ciel à gauche de la tour.
- **À droite** : la garrigue commence au pied du mur, monte en croupes molles vers une crête de rochers.

**Qui cache quoi** : l'auberge cache le pied des maisons du fond ; la grande maison cache celui de `est 2` et `est 3` ; le rempart cache le bas de toutes les maisons de devant.

**Supposé** : la rive derrière la maisonnette et tout l'arrière, le chemin après le bas de l'image, celui qui mène aux maisons du fond, les touffes et les rochers de la pente (vus, mais à distance peu sûre).

## Le plan

- **Relevé** : `docs/villages/releves/18-occitanie.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/18-occitanie.json ../../fabrique/bruts/plans/18-occitanie`
- **Erreur** : 5,4 px sur les repères, 9,1 px en médiane sur les contrôles. Les deux coins du balcon sont à 42 et 44 px : c'est l'écart de hauteur noté plus haut
- **Cadrage de la photo** (`--place`) : `2.5,57.1,16.6,2.5,12.3`, champ 41,8°
- **Horizon** : vrai horizon de l'eau, lu à 185 px et retrouvé à 185,7. La photo se tient
- **Niveau 0** : tout le hameau, à plat, à 3 m d'altitude. L'eau est à −3 : le niveau de l'étang
- **Corrigé le 2026-12-30** : les murs de retour du relevé étaient lus trop hauts, leur sommet ayant été pris pour leur pied. Une maison manquait à l'inventaire, derrière celle de la porte : il y a **vingt bâtiments**, dont quatorze maisons longues

Tous ont `up` 0.

| Bâtiment | Modèle | Place [droite ; devant] | Angle | Échelle |
|---|---|---|---|---|
| auberge | `auberge` | [−3,3 ; −13,4] | −29° | 1,06 |
| tour | `tour` | [19,9 ; −39,1] | 29° | 0,88 ; 1,03 ; 0,88 |
| porte | `porte` | [4,3 ; 25,7] | −19° | 1,02 ; 0,97 ; 0,97 |
| maison près de la porte | `maison-longue` | [−6,2 ; 9,8] | −39° | 1,14 |
| maison derrière elle | `maison-longue` | [−12 ; 2] | −38° | 0,75 |
| maison ouest | `maison-longue` | [−20,2 ; −2,8] | −34° | 1,03 |
| maisonnette | `maison-longue` | [−21,1 ; −19,6] | 51° | 0,72 ; 0,86 ; 0,72 |
| maison de la cour | `maison-longue` | [12,1 ; −23,1] | 59° | 0,98 |
| maison de la tour | `maison-longue` | [16,9 ; −60,3] | 43° | 1,22 |
| fond 1 | `maison-longue` | [15,3 ; −103,1] | −35° | 1,04 |
| fond 2 | `maison-longue` | [3,5 ; −83,2] | 46° | 1,07 |
| fond 3 | `maison-longue` | [30,4 ; −61,9] | 51° | 1,29 |
| est 1 | `maison-longue` | [36,2 ; −47,8] | −45° | 1,11 |
| est 2 | `maison-longue` | [28,1 ; −32] | 30° | 0,9 |
| est 3 | `maison-longue` | [35,8 ; −28,4] | 30° | 0,87 |
| grande maison | `maison` | [19 ; −3,1] | −51° | 1,45 |
| son aile | `maison` | [27,6 ; −9,6] | 9° | 0,94 |
| maison basse | `maison` | [13,9 ; 3,3] | 16° | 0,76 ; 0,86 ; 0,76 |
| maison basse, son corps | `maison-longue` | [10,4 ; −1] | 41° | 0,66 ; 0,82 ; 0,66 |
| maison du rempart | `maison-longue` | [36,2 ; −9,1] | −54° | 1,12 |

**Contrôlé par une image** : le plan (relief modelé par `build/land.ts`, modèles, murs, plantes, vrai lointain) dessiné au cadrage de la photo, puis fondu avec elle : `overlay-relief.png`, dans `fabrique/bruts/plans/18-occitanie`, non versionné, avec `plan-dessus.png` et `vues.png`. Les vingt bâtiments, la porte, le rempart, la rive de gauche, la crête et le fond tombent sur ceux de la photo ; seul le balcon de la tour en est loin (45 px trop bas).

## Le relief

Hauteurs au-dessus de `z` = 3 m. `line` a une forme sans creux ; `drained` retire le vrai étang à l'intérieur, et `water` le remet au même niveau.

| Niveau | Hauteur | Bord | Remarque |
|---|---|---|---|
| Fond de l'étang | −5 | 5 m | 2 m d'eau, au lieu de 0,2 m |
| Pied de la rive, tout le tour | −2,6 | 1,6 m | la rive de la photo à gauche, supposée ailleurs |
| Talus | −1,8 | 1,6 m | où se posent les rochers de la rive |
| Le hameau et son plat | 0 | 2,4 m | jusqu'au vrai cap, 290 m derrière |
| Crête, de droite à gauche | 3 à 24,8 | 56 m | un `way` de 16 m ; 24,8 est le plus haut, au-dessus du fond de l'image |
| Trois croupes | 24, 20 et 17 à la crête, 3 à 5,5 au pied | 12 à 13 m | sans elles, le versant se lit comme une dune |

**Terrassement** : tout le hameau est un **remblai de 3,2 m** pris sur l'étang ; la crête est 40 à 60 m devant le haut du vrai versant, qu'elle rejoint par derrière.

**Bord de carreau** : le carreau 703_6216 finit à y = 6 217 000, soit à droite de `134 + 0,268 × devant`. Rien ne se pose au-delà : c'est pour cela que le centre est si au sud.

**Sol nu de la pente** : `cleared` retire les vrais arbres du versant modelé, trop hauts pour cette garrigue.

```json
"land": {
  "z": 3, "drained": true, "crops": [],
  "line": [[-78, -100], [-50, -220], [20, -306], [60, -312], [80, -280], [166, 60], [156, 100], [90, 112], [-30, 108], [-74, 60]],
  "cleared": [[[70, -250], [100, -235], [175, 60], [140, 80]]],
  "water": [{"up": -3, "shore": [[128, 88], [96, 92], [66, 96], [36, 92], [12, 84], [-8, 70], [-20, 54], [-24, 42], [-22, 32], [-19, 25.5], [-18.5, 21.5], [-17.5, 18.2], [-17.6, 16.2], [-20, 13.8], [-22.4, 10.6], [-24.5, 8.8], [-27, 7.6], [-29.9, 4.4], [-33, 1.5], [-36.5, -0.7], [-39.5, -3.5], [-41.2, -7.4], [-41.2, -12.4], [-42.5, -20], [-47, -32], [-47.1, -44], [-45, -52], [-40.2, -57], [-37.3, -62], [-34.9, -73], [-33.2, -83], [-31, -110], [-28.5, -150], [-20.8, -167], [-15.7, -184], [-8.6, -195], [-1, -227], [10, -255], [34, -276], [60, -292]], "line": [[60, -312], [20, -306], [-50, -220], [-78, -100], [-74, 60], [-30, 108], [90, 112], [156, 100], [127.4, 83], [95.4, 87], [66, 91], [37.1, 87.1], [14.2, 79.5], [-4.6, 66.4], [-15.7, 51.5], [-19, 41.5], [-17.1, 33], [-15, 26], [-14.6, 22.3], [-13.6, 18.9], [-14.1, 14.2], [-17, 11.2], [-19.4, 7.9], [-22.3, 5.4], [-24.5, 4.5], [-27, 1.6], [-30.6, -1.7], [-34.1, -3.9], [-36.2, -5.8], [-37.3, -8.2], [-37.2, -12.8], [-38.7, -21.1], [-43.1, -32.8], [-43.1, -43.6], [-41.5, -50.1], [-37, -54.6], [-33.5, -60.7], [-31, -72.2], [-29.2, -82.6], [-27, -109.7], [-24.6, -149.3], [-17.1, -165.6], [-12, -182.4], [-4.8, -193.7], [2.8, -225.8], [13.3, -252.7], [36.4, -272.8], [62.1, -288.6]]}],
  "levels": [
    {"up": -5, "fade": 5, "line": [[-60, 40], [-26, 74], [14, 100], [60, 108], [60, 60], [0, 20], [-10, -60], [0, -180], [-24, -200], [-48, -150], [-64, -80]]},
    {"up": -2.6, "fade": 1.6, "line": [[-19, 25.5], [-18.5, 21.5], [-17.5, 18.2], [-17.6, 16.2], [-20, 13.8], [-22.4, 10.6], [-24.5, 8.8], [-27, 7.6], [-29.9, 4.4], [-33, 1.5], [-36.5, -0.7], [-39.5, -3.5], [-41.2, -7.4], [-41.2, -12.4], [-42.5, -20], [-47, -32], [-47.1, -44], [-45, -52], [-40.2, -57], [-37.3, -62], [-34.9, -73], [-33.2, -83], [-31, -110], [-28.5, -150], [-20.8, -167], [-15.7, -184], [-8.6, -195], [-1, -227], [10, -255], [34, -276], [60, -292], [86, -300], [150, -60], [160, 55], [158, 85], [128, 88], [96, 92], [66, 96], [36, 92], [12, 84], [-8, 70], [-20, 54], [-24, 42], [-22, 32]]},
    {"up": -1.8, "fade": 1.6, "line": [[-17.3, 25.7], [-16.8, 21.8], [-15.8, 18.5], [-16.1, 15.4], [-18.7, 12.7], [-21.1, 9.5], [-23.6, 7.4], [-25.9, 6.3], [-28.7, 3.2], [-32, 0.2], [-35.5, -2], [-38.1, -4.5], [-39.6, -8.1], [-37.3, -13.1], [-38.7, -21.1], [-43.1, -32.8], [-43.1, -43.6], [-41.5, -50.1], [-37, -54.6], [-33.5, -60.7], [-31, -72.2], [-29.2, -82.6], [-27, -109.7], [-24.6, -149.3], [-17.1, -165.6], [-12, -182.4], [-4.8, -193.7], [2.8, -225.8], [13.3, -252.7], [36.4, -272.8], [62.1, -288.6], [86, -300], [150, -60], [158, 55], [150, 82], [96, 86], [60, 90], [36, 86], [14, 78], [-4, 64], [-15, 50], [-18, 40]]},
    {"up": 0, "fade": 2.4, "line": [[-15, 31], [-11.5, 25], [-10, 22.4], [-19.2, 12.5], [-28.3, 4.6], [-32, 1], [-35.6, -7.5], [-36.5, -16], [-40, -34], [-38, -52], [-30, -64], [-26, -84], [-24, -150], [-10, -172], [0, -195], [10, -226], [40, -262], [86, -290], [130, -60], [150, 50], [146, 74], [96, 80], [60, 83], [38, 80], [18, 72], [2, 60], [-9, 47]]},
    {"way": [[60, -246, 2], [70, -204, 9.7], [77, -177, 15.6], [81.7, -160.5, 20.4], [87.6, -138.5, 24.4], [90, -129, 24.8], [100, -88, 21.7], [113, -40, 20], [125, 0, 17], [136, 40, 10], [146, 66, 3]], "size": 16, "fade": 56},
    {"way": [[86, -128, 24], [72, -98, 13], [60, -76, 5]], "size": 7, "fade": 13},
    {"way": [[108, -62, 20], [90, -40, 13], [74, -24, 5.5]], "size": 6, "fade": 12},
    {"way": [[122, -6, 17], [100, 12, 9], [82, 26, 3]], "size": 6, "fade": 12}
  ]
}
```

L'ordre compte, le dernier niveau gagne : fond, rive, talus, plat, crête, croupes.

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#b05e2c`, `#672409`, `#f2a661` | tuiles canal, joints sombres | plus orange |
| Toit des maisons | `#c36932`, `#6c3218`, `#f4a965` | tuiles canal | proche, taches plus noires |
| Mur de l'auberge, soleil et ombre | `#ec9f70` et `#966050` | brique rose, enduit usé | un peu plus rouge |
| Brique de la tour, soleil et ombre | `#f59555` et `#85482d` | brique fine orange, bandeaux de pierre | proche |
| Brique et pierre de la porte | `#da824d` et `#915833` | brique, chaînes de gros blocs | pierre plus grise |
| Rempart, soleil et ombre | `#f4a56e` et `#7c544c` | brique rose, couronnement de blocs clairs | — |
| Chemin | `#f7c38d`, `#d29461`, `#fdd8a9` | terre blonde, deux ornières | — |
| Garrigue | `#8f6929`, `#392c12`, `#edbb81` | herbe sèche, touffes sombres, roche claire | — |
| Eau de l'étang | `#8faac4`, `#6e93b3`, `#a9bbcc` | petites rides, or vers le soleil | — |
| Collines du fond | `#98a8c5`, `#8ba0c0`, `#b8b7c5` | ligne basse bleuie | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à six arches | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour octogonale à balcon et clocher ouvert | centre droit | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Porte à créneaux | bas, au centre | jour | absent | fort | réutiliser | modèle `porte` | non | à faire |
| 4 | Quatorze maisons longues | partout | jour | absent | fort | réutiliser | modèle `maison-longue`, tailles du plan | non | à faire |
| 5 | Trois maisons à pignon | droite | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 6 | Terrain plat entre l'eau et la pente | partout | jour | absent | fort | code | niveau 0 du relief, à 3 m au-dessus de l'eau | oui | à faire |
| 7 | Pente rocheuse | haut droit | jour | partiel : le vrai relief | fort | code | crête et trois croupes du relief, `scrub`, `rock` | oui | à faire |
| 8 | Chemin de terre à deux ornières | de la porte à la tour | jour | absent | fort | réutiliser | genres `path`, 3 m, et `ruts` | non | à faire |
| 9 | Cour de terre de l'auberge | centre | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | à faire |
| 10 | Rempart de brique à couronnement de pierre | gauche, droite, fond | jour | absent | fort | code | genre neuf `rampart`, 1,8 à 3,8 m, six lignes | oui | à faire |
| 11 | Contreforts carrés du rempart | le long du mur | jour | absent | fort | réutiliser | genre `pier`, huit de 1,2 m ; `pillar` porte une boule | non | à faire |
| 12 | Murets, appentis et potager | derrière la porte, à droite | jour | absent | moyen | réutiliser | `rampart` de 1,8 m, `annex` deux fois ; pas de potager posé | non | à faire |
| 13 | Cyprès | coin gauche | jour | absent | moyen | réutiliser | genre `cypress`, 6,3 m | non | à faire |
| 14 | Arbres ronds, dont un grand à droite de la porte | dans les murs et sur la pente | jour | absent | fort | réutiliser | genre `tree` dans les murs, `oak` sur la pente et la rive, 2 à 6,4 m | non | à faire |
| 15 | Garrigue : touffes vertes, jaunes et grises | tout autour | jour | absent | fort | réutiliser | genre `scrub`, 57 lues et 120 semées sur la pente | non | à faire |
| 16 | Étang, rive et îlots plats | gauche et fond | jour | partiel : le vrai étang | fort | réutiliser | `water` du relief au niveau du vrai étang ; les îlots sont la vraie digue | oui | à faire |
| 17 | Rochers clairs de la rive et de la garrigue | gauche, droite | jour | absent | moyen | réutiliser | genre `rock`, 62 en tout | non | à faire |
| 18 | Chaîne basse et bleue | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 19 | Lumière sous chaque arche, fenêtres de l'étage | auberge | nuit | absent | fort | réutiliser | `bulbs`, `pane`, `spill` au pied de chaque arche ; `lamps` du modèle | non | à faire |
| 20 | Couronne de lampes au balcon, faisceaux en haut de la tour | tour | nuit | absent | fort | réutiliser | `bulbs` au balcon et au clocher, `searchlight` quatre fois | non | à faire |
| 21 | Appliques des maisons, de la porte et du rempart | partout | nuit | absent | fort | réutiliser | `pane`, `sconces`, `bulbs`, `spill` sous la porte | non | à faire |
| 22 | Lune et son reflet dans l'étang, feux de l'autre rive | gauche | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur ; les feux de l'autre rive ne sont pas posés | non | à faire |

## Les places

```json
"halt": "port-la-nouvelle", "style": "occitanie", "x": 703345, "y": 6216870, "heading": 105
```

La clé dit le numéro de l'élément, puis « vu » ou « supposé ». `on` est le rang de la pièce, dans l'ordre ci-dessous, à partir de 0. Tout se pose sur le relief. Les hauteurs des plantes, des rochers et des contreforts sont le troisième nombre de chaque `spot`.

```json
{
 "pieces": {
  "1 auberge": {"name": "auberge", "at": [-3.3, -13.4], "turn": -29, "scale": 1.06, "up": 0},
  "2 tour": {"name": "tour", "at": [19.9, -39.1], "turn": 29, "scale": [0.88, 1.03, 0.88], "up": 0},
  "3 porte": {"name": "porte", "at": [4.3, 25.7], "turn": -19, "scale": [1.02, 0.97, 0.97], "up": 0},
  "4 maison près de la porte": {"name": "maison-longue", "at": [-6.2, 9.8], "turn": -39, "scale": 1.14, "up": 0},
  "4 maison derrière elle": {"name": "maison-longue", "at": [-12, 2], "turn": -38, "scale": 0.75, "up": 0},
  "4 maison ouest": {"name": "maison-longue", "at": [-20.2, -2.8], "turn": -34, "scale": 1.03, "up": 0},
  "4 maisonnette": {"name": "maison-longue", "at": [-21.1, -19.6], "turn": 51, "scale": [0.72, 0.86, 0.72], "up": 0},
  "4 maison de la cour": {"name": "maison-longue", "at": [12.1, -23.1], "turn": 59, "scale": 0.98, "up": 0},
  "4 maison de la tour": {"name": "maison-longue", "at": [16.9, -60.3], "turn": 43, "scale": 1.22, "up": 0},
  "4 fond 1": {"name": "maison-longue", "at": [15.3, -103.1], "turn": -35, "scale": 1.04, "up": 0},
  "4 fond 2": {"name": "maison-longue", "at": [3.5, -83.2], "turn": 46, "scale": 1.07, "up": 0},
  "4 fond 3": {"name": "maison-longue", "at": [30.4, -61.9], "turn": 51, "scale": 1.29, "up": 0},
  "4 est 1": {"name": "maison-longue", "at": [36.2, -47.8], "turn": -45, "scale": 1.11, "up": 0},
  "4 est 2": {"name": "maison-longue", "at": [28.1, -32], "turn": 30, "scale": 0.9, "up": 0},
  "4 est 3": {"name": "maison-longue", "at": [35.8, -28.4], "turn": 30, "scale": 0.87, "up": 0},
  "5 grande maison": {"name": "maison", "at": [19, -3.1], "turn": -51, "scale": 1.45, "up": 0},
  "5 son aile": {"name": "maison", "at": [27.6, -9.6], "turn": 9, "scale": 0.94, "up": 0},
  "5 maison basse": {"name": "maison", "at": [13.9, 3.3], "turn": 16, "scale": [0.76, 0.86, 0.76], "up": 0},
  "4 maison basse, son corps": {"name": "maison-longue", "at": [10.4, -1], "turn": 41, "scale": [0.66, 0.82, 0.66], "up": 0},
  "4 maison du rempart": {"name": "maison-longue", "at": [36.2, -9.1], "turn": -54, "scale": 1.12, "up": 0}
 },
 "dressing": {
  "10 rempart de gauche — vu": {"kind": "rampart", "size": 3.8, "line": [[0.3, 24.3], [-8.3, 21], [-18.6, 11.5], [-27.6, 3.6], [-30.5, 0.5]]},
  "10 rempart de droite — vu": {"kind": "rampart", "size": 3.8, "line": [[8.3, 27.1], [18.5, 16.3], [26.1, 10.2], [39.4, -1.4], [42.7, -5.8]]},
  "10 retour de gauche, plus bas — vu, pied caché": {"kind": "rampart", "size": 2.2, "line": [[-30.5, 0.5], [-32.8, -8.2], [-29.6, -12.6], [-25.8, -15.7], [-23.5, -17.6]]},
  "10 retour de gauche, de la maisonnette à l’auberge — vu, pied caché": {"kind": "rampart", "size": 2.2, "line": [[-21.2, -23.3], [-10.1, -23.2]]},
  "10 retour de droite — vu, pied caché": {"kind": "rampart", "size": 3, "line": [[42.7, -5.8], [46.6, -13.4], [45, -15.7], [41.6, -18], [39.2, -20.4], [38.9, -24.6]]},
  "11 contreforts — vu": {"kind": "pier", "size": 1.2, "spots": [[-0.4, 23.9, 4.1], [-8.3, 21, 4.1], [-18.6, 11.5, 4.1], [-27.6, 3.6, 4.2], [8.9, 26.7, 4.1], [18.5, 16.3, 4.1], [26.1, 10.2, 4.1], [39.4, -1.4, 4.3]]},
  "8 chemin de terre — vu, supposé après le bas de l’image": {"kind": "path", "size": 3, "line": [[17.4, -32.5], [19, -26], [14.8, -15.5], [8.9, -8], [4.7, -0.5], [4.2, 9], [4.6, 20], [4.1, 27], [3.6, 34], [3.9, 45], [8, 57], [22, 68], [50, 76], [88, 78], [126, 74]]},
  "8 ornières — vu": {"kind": "ruts", "line": [[4.2, 9], [4.6, 20], [4.1, 27], [3.6, 34], [3.9, 45], [8, 57], [22, 68]]},
  "8 du chemin aux maisons du fond — supposé": {"kind": "path", "size": 2, "line": [[17.6, -31.5], [12.6, -37.5], [9.6, -47], [7.8, -60], [10.8, -72], [11.6, -83], [9, -96]]},
  "9 cour de l’auberge — vu": {"kind": "yard", "line": [[-14.4, -12.4], [-11.6, -11.5], [-4.2, -7.4], [3.5, -3.1], [8, -10.8], [12.8, -28.5], [17.4, -29.6], [17.6, -17], [14.4, -9.4], [8.6, -4.6], [7.6, 3.5], [1.1, 3.8], [-4, -2.4], [-10.4, -4.4], [-15.8, -8.4]]},
  "12 muret, derrière la porte à droite — vu": {"kind": "rampart", "size": 1.8, "line": [[12, 10.5], [14, 12.6], [19, 10.8], [24.8, 4.6], [33.8, -3.2]]},
  "13 cyprès du coin — vu, pied caché": {"kind": "cypress", "spots": [[-29.1, -5, 6.3]]},
  "14 arbres dans les murs — vu, pied caché": {"kind": "tree", "spots": [[-28.4, -7, 3.6], [-14.2, 8.5, 3.2], [20.2, 6.2, 5.7], [35.5, -54, 6.4], [43.1, -43, 4.4], [12.7, -46, 3.7]]},
  "14 arbres de la pente — vu": {"kind": "oak", "spots": [[43.4, -32.2, 4.4], [52, -31.5, 4.2], [53.8, -73.8, 4.2], [54.7, -60.9, 4], [58.5, -59.2, 2], [67.6, -52.7, 2.4], [42.4, -109.7, 3.9]]},
  "14 arbres de la rive, au fond — vu": {"kind": "oak", "spots": [[-11.9, -132.9, 2.5], [-4.5, -140.8, 2.9], [3.6, -154, 3.9], [10.9, -170.8, 4], [21.6, -164.6, 3.8], [29.4, -159, 3.7], [-19.3, -117.2, 2.3], [43.5, -118, 3.3]]},
  "15 garrigue de la rive gauche — vu": {"kind": "scrub", "spots": [[-31.7, 1.8, 1.6], [-28.4, 5, 1.9], [-25.8, 7.2, 0.8], [-22.2, 10.1, 1.3], [-19.9, 12.8, 1.4], [-16.5, 15.3, 1], [-14.7, 16.5, 0.9], [-18.4, 14.6, 0.8], [-14.2, 18.7, 1.1], [-17, 16.4, 1], [-9.3, 23.7, 1.7], [-14.8, 18.8, 0.5], [-13.5, 22.5, 1.4], [-15.5, 23.6, 1.4], [-17, 24.1, 0.8], [-10, 27.5, 1.7], [-8.7, 26.6, 1.1], [-7.7, 26, 0.8], [-6.1, 27.6, 1.3], [-17.1, 25.9, 1], [-19.8, 25.5, 1.3], [-6.6, 30.9, 2.4], [-4.3, 26.2, 1.7], [-12.2, 31.6, 1.4], [-29.1, -28.5, 1.2], [-38, -28.6, 1.6], [-36.6, -33.4, 1.6], [-29.1, -26.9, 1.5], [-30.6, -24.2, 1.3], [-27.1, -37.3, 2.2], [-22.6, -35.5, 3.3]]},
  "15 garrigue devant la porte et à droite — vu": {"kind": "scrub", "spots": [[-1.9, 28.4, 1.6], [-1, 27.4, 1], [0.5, 27.4, 0.5], [6.1, 29.9, 1], [10.6, 27.4, 1.5], [13.9, 27, 2.2], [15.7, 24.6, 1.7], [19.1, 20.1, 1.4], [21.9, 14.6, 1], [19, 24.9, 1], [24, 13.8, 1.1], [21.7, 22.4, 1], [31.1, 11.5, 2.5], [28.1, 19.7, 1.9], [23.1, 26.4, 1.7], [17.6, 30.4, 2], [20.8, 31, 2.2], [8.6, 31.6, 0.8], [17.8, 22.4, 1.2], [34.9, 9.5, 1.4], [40.2, 1.9, 1.6], [47.7, -8.5, 1.8], [25.8, 17.4, 1], [11.5, 31, 1], [24.5, 21.7, 0.8], [26.4, 23.9, 1]]},
  "17 rochers de la rive — vu": {"kind": "rock", "size": 1.4, "spots": [[-38.8, -4.4, 0.9], [-36.2, -0.5, 0.9], [-34.5, 0.1, 0.8], [-30.1, 4.6, 1.1], [-27.9, 7.1, 0.7], [-26.5, 7.9, 0.5], [-25.2, 9.4, 0.7], [-23.7, 10.1, 0.6], [-22.4, 11.5, 0.8], [-20.8, 13.9, 0.8], [-19.1, 15, 1], [-17.1, 17.4, 0.4], [-18.6, 16, 0.5], [-14, 20.2, 0.8], [-25.2, 8.1, 0.6], [-12.4, 28.8, 0.9], [-15.5, 25.7, 0.6], [-16.9, 29, 0.7]]},
  "17 rochers de la garrigue — vu": {"kind": "rock", "size": 1.4, "spots": [[-3.4, 30.6, 0.8], [16.7, 28.4, 1.5], [13.1, 29.9, 1], [29.7, 13.4, 0.6], [70.5, -48.7, 2.4], [63.7, -48.6, 3.2], [65.4, -45.3, 2.7], [67, -39.8, 2.2], [63, -81.1, 2], [53.1, -67.9, 1.2], [61.3, -50.9, 1.5]]},
  "15 garrigue de la pente — vu, places supposées": {"kind": "scrub", "spots": [[72.8, 0, 2], [45.8, -124.1, 2], [121, 14, 1.3], [42.6, -147.7, 1.4], [81, -95.5, 1.4], [86.3, -61.1, 1.4], [45.4, -133.1, 1.2], [54.7, -213.6, 1.7], [66.1, -198.2, 1.4], [112.8, 15.4, 1.2], [107.2, -0.4, 1.5], [65.8, -111.4, 1.2], [40, -96.5, 1.4], [61.6, -141.1, 1.4], [117.4, -6.4, 1.6], [43.3, -90.8, 1.2], [78.8, -31.6, 1.6], [46.6, -223.7, 1.2], [92.9, 44.7, 1.2], [79.3, -102.6, 1.8], [107.9, 33.5, 2.2], [114.4, -38.3, 1.4], [71, 20.5, 1.1], [124.5, 50.8, 1.2], [107.5, -70.1, 1.2], [40.8, -179.3, 1.8], [81.2, -133.7, 1.4], [63.2, -167.3, 1.5], [69.7, -160.9, 2], [65.2, -4.4, 1.5], [77.6, -12.3, 1.2], [49.1, -191.3, 1.5], [88.6, -123.1, 1.6], [128.9, 37.3, 1.6], [67.6, -151.6, 2.1], [71.2, -80.9, 1.8], [40.2, -199.4, 2.2], [109.8, -47, 2], [72.7, -96.7, 1.6], [52.8, -78.3, 1.5], [72.8, 9.5, 1.3], [73.1, -178, 2], [52.7, -17.2, 1.1], [53.2, -144.9, 1.2], [107.1, -57.2, 1.7], [119.6, -18.9, 1.1], [90.9, -74.1, 1.5], [78.2, -49.5, 1.1], [67.8, -144.3, 1.4], [51.2, -37.7, 1.2], [88.8, 63.4, 1.3], [41.4, -73.8, 1.4], [89.3, -141, 1.3], [77.7, 47.2, 1.9], [65.9, -106.5, 1.2], [76.2, -168.7, 1.1], [67.8, 0.2, 1.4], [97.4, 44.8, 1.5], [95.9, 51.1, 2.8], [133.7, 38.4, 1.9], [57.1, -202.5, 1.4], [75.2, -136.9, 1.3], [80, -61.5, 2], [50.8, -139.9, 1.2], [55.2, -96.2, 1.4], [42.3, -81.8, 1.8], [109.6, 19, 1.1], [44.2, -101.5, 1.6], [115.4, -15.3, 1.1], [69.4, -93.1, 1.3], [105.7, 11.7, 1.1], [115.3, -23.5, 1.6], [95.7, -66.6, 1.5], [101.6, -62.2, 2], [75.6, -144.6, 1.3], [102.3, 46.1, 2.1], [136.6, 57.7, 1.1], [76.9, -186.6, 1.9], [52.9, -178.9, 2], [84.3, 8.5, 1.6], [79.9, -140.7, 1.1], [42.5, -157, 1.2], [64.3, -160.3, 1.4], [69.4, 26, 1.5], [65.5, 16.4, 1.2], [52.3, -201.5, 1.2], [60.7, -148.1, 2.6], [49.6, -82, 1.1], [79.7, -22.1, 1.3], [47.6, -186.4, 1.1], [92.7, 23, 1.3], [109.3, -62, 2.5], [72.4, -109, 1.4], [77, 17.6, 1.2], [103, -10.9, 1.1], [105.6, -48.3, 1.4], [98.4, 18.5, 1.1], [48.1, -156.8, 1.4], [78.7, -151.2, 1.7], [76.2, -111.7, 1.5], [96.9, -119.2, 2.5], [88.7, -106.7, 2.3], [86.9, -3.4, 1.4], [132.9, 21, 1.5], [79, -70.7, 1.8], [72.3, -116.9, 1.2], [55.6, -24.6, 1.5], [59.7, -220.2, 1.2], [122.3, 22.7, 1.3], [109.8, -17.3, 1.4], [91.6, -92.8, 1.3], [45.3, -78.3, 1.2], [66.1, -207.2, 1.5], [74.3, -87.5, 1.3], [67.3, -220.5, 1.4], [67.7, -185.5, 1.4], [91.8, -7.8, 2.5], [92, -117, 2], [106.6, 28.3, 1.4], [62.1, -90.8, 1.4]]},
  "17 rochers de la crête — vu": {"kind": "rock", "size": 1.5, "spots": [[87, -131, 4.2], [84, -134.5, 3.4], [89, -126, 3], [79, -160, 3.2], [80.5, -156, 2.6], [92, -112, 2], [97, -96, 2.4]]},
  "17 rochers épars de la pente — vu, places supposées": {"kind": "rock", "size": 1.6, "spots": [[81.3, -170.4, 1.4], [69.7, -3.3, 0.6], [63.9, -93.4, 1.2], [104.5, 26.3, 0.8], [128.5, 42.9, 1.3], [85.6, 54.9, 1.5], [105.8, -32.3, 1.5], [103.1, 53.2, 1.6], [99.4, -19.9, 1.4], [81.5, 30.8, 1.1], [63.3, -53.7, 0.9], [58, -180.7, 1.3], [86.9, -71.5, 0.8], [111.1, -43.5, 1.3], [69.8, -101.5, 1], [68.7, -21.5, 1], [78.8, -37.3, 0.9], [87.6, 17.1, 1.6], [89.9, -128.6, 1.5], [66.9, -130.6, 0.8], [99, -67.7, 0.9], [77.1, -67.9, 1], [101.4, 8.8, 1.6], [75.3, 23.6, 0.9], [56.8, -106, 0.8], [91.1, -31.1, 1.5]]},
  "12 appentis de tuiles, contre le muret — vu": {"kind": "annex", "size": 3.2, "at": [17, 11.4], "turn": 15},
  "8 annexe de la maison de la cour — vu": {"kind": "annex", "size": 2.4, "at": [8.9, -20.9], "turn": -31},
  "19 lampe sous chaque arche — vu": {"kind": "bulbs", "on": 0, "size": 0.1, "spots": [[-8, 3.1, 2.5], [-4.8, 3.1, 2.5], [-1.6, 3.1, 2.5], [1.6, 3.1, 2.5], [4.8, 3.1, 2.5], [8, 3.1, 2.5], [9.2, 3.1, 2.5]]},
  "19 fenêtres de l’étage — vu": {"kind": "pane", "on": 0, "size": 1.2, "spots": [[-7.7, 4.6, 4.9], [-4.6, 4.6, 4.9], [-1.5, 4.6, 4.9], [1.6, 4.6, 4.9], [4.6, 4.6, 4.9], [7.7, 4.6, 4.9]]},
  "19 lumière au pied de l’arche 1 — vu": {"kind": "spill", "on": 0, "at": [-8, 5.6], "size": 2.6},
  "19 lumière au pied de l’arche 2 — vu": {"kind": "spill", "on": 0, "at": [-4.8, 5.6], "size": 2.6},
  "19 lumière au pied de l’arche 3 — vu": {"kind": "spill", "on": 0, "at": [-1.6, 5.6], "size": 2.6},
  "19 lumière au pied de l’arche 4 — vu": {"kind": "spill", "on": 0, "at": [1.6, 5.6], "size": 2.6},
  "19 lumière au pied de l’arche 5 — vu": {"kind": "spill", "on": 0, "at": [4.8, 5.6], "size": 2.6},
  "19 lumière au pied de l’arche 6 — vu": {"kind": "spill", "on": 0, "at": [8, 5.6], "size": 2.6},
  "20 couronne du balcon — vu": {"kind": "bulbs", "on": 1, "size": 0.12, "spots": [[-3.3, 1.4, 12.35], [-3.2, 2.6, 12.35], [-2.5, 3.7, 12.35], [-1.25, 4.3, 12.35], [0, 4.3, 12.35], [1.25, 4.3, 12.35], [2.5, 3.7, 12.35], [3.2, 2.6, 12.35], [3.3, 1.4, 12.35], [4.2, -0.4, 12.35], [-4.2, -0.4, 12.35], [0, -4.6, 12.35]]},
  "20 clocher allumé — vu": {"kind": "bulbs", "on": 1, "size": 0.3, "spots": [[0, -0.4, 21.2], [1.3, -0.4, 20.6], [-1.3, -0.4, 20.6]]},
  "20 faisceau, haut, gauche — vu": {"kind": "searchlight", "size": 0.9, "up": 25.2, "line": [[16.7, -39], [8.7, -39]]},
  "20 faisceau, haut, droite — vu": {"kind": "searchlight", "size": 0.9, "up": 25.2, "line": [[23.1, -39], [31.1, -39]]},
  "20 faisceau, corniche, gauche — vu": {"kind": "searchlight", "size": 0.9, "up": 20.4, "line": [[16.7, -39], [10.7, -39]]},
  "20 faisceau, corniche, droite — vu": {"kind": "searchlight", "size": 0.9, "up": 20.4, "line": [[23.1, -39], [29.1, -39]]},
  "21 lampes des deux tours de la porte — vu": {"kind": "bulbs", "on": 2, "size": 0.14, "spots": [[-2.7, -0.2, 7.3], [2.7, -0.2, 7.3]]},
  "21 lampe sous la voûte de la porte — vu, place supposée": {"kind": "bulbs", "on": 2, "size": 0.12, "spots": [[0, -0.4, 3.9]]},
  "21 lumière de la porte sur le chemin, devant — vu": {"kind": "spill", "on": 2, "at": [0, 1.8], "size": 4},
  "21 lumière de la porte sur le chemin, derrière — vu": {"kind": "spill", "on": 2, "at": [0, -1.8], "size": 2.6},
  "21 fenêtres, maison près de la porte — vu": {"kind": "pane", "on": 3, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, maison ouest — vu": {"kind": "pane", "on": 5, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, maisonnette — vu": {"kind": "pane", "on": 6, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, maison de la cour — vu": {"kind": "pane", "on": 7, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, maison du rempart — vu": {"kind": "pane", "on": 19, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, est 1 — vu": {"kind": "pane", "on": 12, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, est 3 — vu": {"kind": "pane", "on": 14, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 fenêtres, maison basse, son corps — vu": {"kind": "pane", "on": 18, "size": 0.8, "spots": [[-2.2, 3.12, 0.97], [2.2, 3.12, 0.97]]},
  "21 applique, maison ouest — vu, place supposée": {"kind": "sconces", "on": 5, "spots": [[1, 3.55, 2]]},
  "21 applique, maisonnette — vu, place supposée": {"kind": "sconces", "on": 6, "spots": [[1, 3.55, 2]]},
  "21 applique, maison de la cour — vu, place supposée": {"kind": "sconces", "on": 7, "spots": [[1, 3.55, 2]]},
  "21 applique, maison du rempart — vu, place supposée": {"kind": "sconces", "on": 19, "spots": [[1, 3.55, 2]]},
  "21 applique, est 1 — vu, place supposée": {"kind": "sconces", "on": 12, "spots": [[1, 3.55, 2]]},
  "21 fenêtre du pignon, maison près de la porte — vu": {"kind": "pane", "on": 3, "turn": 90, "size": 0.7, "spots": [[-1.8, 3.63, 0.97]]},
  "21 lampes du rempart — vu, places supposées": {"kind": "bulbs", "size": 0.12, "spots": [[-29.5, 0.3, 2.2], [-11, 18.6, 0.8], [42.3, -8.1, 3.4]]}
 }
}
```

**Genre à écrire** (dans `build/dressing.ts`), un seul :

- **`rampart`** : mur de `size` mètres de haut et 0,8 m d'épaisseur, qui suit sa ligne. En bas, deux assises de gros blocs clairs (0,6 m) ; au milieu, un parement de brique rose ; en haut, un couronnement de gros blocs clairs (0,4 m) qui déborde de 0,1 m. Partir de `masonry`, qui fait déjà les blocs et les joints.
- **Regardé avant de le proposer** : le rempart de l'Enclos du Mistral est un modèle Meshy de pierre, pas de brique ; `wall` donne un mur tout en pierre, `ashlar` des assises de pierre de taille. Aucun n'a de brique entre deux rangs de blocs.
- **Pour l'essai**, `wall` avec `rubble` 0,3 a tenu sa place : 7 500 triangles pour les six lignes. `rampart` ne doit pas peser plus. Un seul pan de brique par tronçon, dont le matériau dessine les joints, suffit.

**À régler à la pose**

- **Couleurs du style** : `earth` `#e6bd8a`, `track` `#d29461`, `stone` `['#b98a5e', '#ecd0a4']`, `tile` `#b8622f`, `rock` `['#a58d72', '#f0dcc0']`, `grass` `#a5813c`, `verge` `#9a7a38`, `shutter` `#3f5a5c`, `door` `#5d4632` ; brique du rempart `#ec9f70`. Tirées des matières ci-dessus, à revoir à la comparaison.
- **`lamps` des modèles**, huit au plus chacun : auberge, une par arche (x −8, −4,8, −1,6, 1,6, 4,8 et 8 ; y 2,5 ; z 3,1) et une sous l'arche de côté ; tour, six autour du balcon (y 12,4) et une au clocher (y 21) ; porte, une sous la voûte (y 3,9).
- **Mesures utiles** : auberge, fond de la galerie à z 1,35, façade à z 4,8, voûtes à y 3,5, vitres de l'étage à z 4,5 ; maison longue, fenêtres à x ±2,2, y 0,95 à 1,8, z 3,08.
- **Lampes** : appliques, lampes du rempart et de la voûte sont vues, mais leur place est supposée.
- **`DECORS`** : ajouter `perpignan-narbonne` **à la fin** de la liste ; `scene/decor.test.ts` lit le premier.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Le balcon de la tour est 45 px trop bas : à 40 % de la hauteur, 50 % sur la photo | Rien par le plan : il est dans le modèle. Le corriger demande de refaire la tour (34 crédits), ou de couper le fût du modèle et de le monter de 3 m |
| Les îlots de la photo sont ronds ; la vraie digue est droite et mince | La garder. Deux levées de sable de plus dans `levels` si la comparaison le demande |
| Les maisons du fond vont à 109 m du centre, hors du sol fin (46 m) | Rien : elles sont sur le plat |
| La maisonnette et la maison basse ont des portes de 1,2 m à l'échelle de la photo | Montées de 0,72 à 0,86 et de 0,66 à 0,82 en hauteur : portes de 1,5 m, et leur toit dépasse de quelques pixels |
| Fond 3 et maison de la tour, est 2 et est 3, les deux corps de la maison basse se touchaient | Écartées de 0,5 à 1 m, sauf la maison basse, dont les deux corps restent accolés |
| La grande maison à deux toits et la maison basse en croix n'ont pas de modèle | Montées avec `maison` et `maison-longue` ; silhouette proche, faîtages différents |
| Quatre touffes de garrigue tombaient sur un mur ou un toit | Retirées |
| Le modèle de l'auberge et celui de la tour ont leurs sommets entrelacés (`byteStride` 28), les autres non : `perch.test.ts` les lit de travers | Dans `shapeOf` du test, lire les positions selon `byteStride` (une ligne) ; ou réécrire les deux fichiers sans entrelacer. Le jeu, lui, passe par le chargeur de three.js, qui sait les lire (non essayé à l'écran) |

## Le replat

Mesuré sur `village-occitanie-porte.glb` et `village-occitanie-tour.glb`, tous les 20 à 40 cm.

```ts
ledge: { at: [0, 6.58, -1], way: 180 } // `porte`, dans build/styles.ts
```

- **C'est le dessus de la porte, pas la tour** : plat de 6,8 m sur 2,1 m, à ciel ouvert, sans parapet du côté du hameau. Elle y regarde la cour, l'auberge et la tour ; les créneaux sont derrière elle.
- **Le balcon de la tour, proposé avant, ne convient pas** : plat de 0,7 m seulement, elle y est cachée, et son envol heurte le parapet. Il échoue à quatre contrôles.
- **Le clocher non plus** : un toit au-dessus, un pilier au milieu de la baie.
- **Vérifié sur une copie du vol libre** (branche `feat/vol-libre-villages`), village posé à l'essai : dans `perch.test.ts`, sol plat, envol, retour, vue, et trajets du quai au replat passent, sans toit, mur ni arbre.
- **Durée du trajet** : de 15,9 à 20,7 s à l'aller, de 13,7 à 16,4 s au retour, selon la façon.
- **À savoir à la pose** : `perchOf` prend le `ledge` de la première pièce qui en a un ; n'en mettre un que sur `porte`. Le skill parle de la tour : ici c'est la porte.

## Le budget

Limite : 450 000 triangles et 150 appels de dessin, jamais relevée. Compté sur la copie d'essai, `wall` à la place de `rampart`, lampes de nuit comprises.

| Vue | Village posé | Sans lui |
|---|---|---|
| Depuis la voie, km 63 à 67 | 335 257 triangles, 112 appels | 237 385 et 110 |
| Depuis la voie, vue tournée, km 63,9 à 66 | 363 828 triangles, 124 appels | 244 446 et 116 |
| Vol libre, 29 957 vues | **406 103 triangles, 129 appels** | non compté |

- **Aucune vue ne dépasse**, et il reste **43 900 triangles et 21 appels** : le lieu est léger, tout autour c'est de l'eau.
- **Le plan pèse 99 300 triangles** : modèles 68 950, garrigue 7 700, rempart 7 500, sol 1 800, rochers 4 900, arbres 3 200, chemins et cour 2 950, annexes et contreforts 1 600, nuit 850.
- **La part du village : 115 000 triangles au plus.** Ce qui porte une ombre compte deux fois : 16 000 de plus peuvent en coûter 32 000, et la marge de 5 000 est gardée.
- **La `maison-longue` à 1 500 triangles n'est pas nécessaire**, `thin` non plus. Ce qui reste va d'abord à la garrigue et aux rochers de la pente.

## Ce qui n'est pas vérifié

- Rien n'a été vu dans le moteur du jeu : les images de contrôle viennent d'un dessin à part, sans textures, ni matériau d'eau, ni lumière.
- La nuit : les lampes sont placées d'après la photo de nuit et les axes des modèles, sans image de contrôle.
- L'aspect du versant : trois croupes et 146 rochers et touffes semés, pour une garrigue très détaillée sur la photo. C'est le plus gros pari du plan.
- Le budget avec le vrai genre `rampart` ; l'essai sur téléphone.
- `node outils/check.mjs` en entier, village posé. Passent sur la copie d'essai : `land`, `decor`, `top`, et `perch` pour ce seul village, avec la lecture corrigée.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 10 | Pan de rempart de brique et son contrefort, si le mur par le code se lit mal | un pan seul | 34 | aucun |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 99 300 triangles prévus, voir « Le budget » |
