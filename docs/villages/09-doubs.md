# La Boucle des Tuiles (09-doubs) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; **posé dans le jeu le 2026-12-30**, de jour et de nuit, en onze tours, puis **repris par un œil neuf** en cinq tours le même jour. Reste l'essai sur téléphone. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `mulhouse-besancon`, bord de la falaise qui domine le Doubs, face à Hyèvre, **(960 122 ; 6 701 444)**, façade 125°, regard 305°. Halte `baume-les-dames` **déplacée du km 134,56 au km 127,44**, sorte `mast` → `stilts` ; ni ligne, ni raccord, ni trajet, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et pont refaits d'après la photo, tour et maison d'après les pièces ; maison haute et terrasse en surplomb d'après deux images nouvelles ; `village-doubs-{auberge,tour,maison,pont,maison-haute,terrasse}.glb`, vus sur leurs quatre côtés. **196 crédits dépensés**
- **Reste à faire** : le replat, dont le réglage `above` est ajouté par la branche du vol libre (« Le replat »)
- **Dernière comparaison** : tour 16, le 2026-12-30, par un agent neuf. `node outils/capture.mjs --page village --ligne mulhouse-besancon --style doubs --place=3.6,57.8,15.8,3.6,16.9,41.8 --ciel soleil --ciel nuit`

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | coupée au bord droit | 4 + 30 |
| Tour | servie telle quelle | pied tranché bien à plat : elle se pose au sol | 30 |
| Maison | servie telle quelle | entière, et proche de la maison du premier plan | 30 |
| Pont | refait depuis la photo | sur la pièce, la chaussée est fermée aux deux bouts | 4 + 30 |
| Maison haute du hameau | image nouvelle | la photo montre une seconde sorte de maison, à deux étages | 4 + 30 |
| Terrasse crénelée en surplomb, sur son arc | image nouvelle | absente des pièces, et c'est elle qui fait la silhouette de droite | 4 + 30 |
| **Total** | | | **196** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-doubs-auberge.glb` | 16,19 × 10,00 × 10,26 m | 6 800 | 1015 Ko | trois portes en arc sur +Z : x −4,8, −0,2 et 3,7 |
| `village-doubs-tour.glb` | 4,69 × 18,00 × 4,68 m | 4 400 | 756 Ko | sur +Z, 1,6 à 1,7 m ; galerie ouverte vers y 13 |
| `village-doubs-maison.glb` | 6,61 × 6,10 × 6,92 m | 2 200 | 770 Ko | sur +Z, sous la gouttière, 1,9 m environ |
| `village-doubs-pont.glb` | 11,51 × 5,00 × 4,10 m | 2 998 | 697 Ko | aucune ; arc de 7,4 m d'ouverture |
| `village-doubs-maison-haute.glb` | 10,61 × 8,50 × 8,31 m | 1 800 | 767 Ko | sur +Z, à gauche (x −2,8), 1,15 m environ |
| `village-doubs-terrasse.glb` | 10,19 × 5,00 × 6,12 m | 3 000 | 662 Ko | aucune ; sol à y 4,2 environ, ouvert vers −X, consoles vers +X |

**Le replat où l'abeille se pose** : la terrasse crénelée, pas la tour (section « Le replat »).

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Maison | 25 à 35 % moins haute que celle de la photo, pour la même largeur | moyen |
| Maison haute | porte de 1,15 m, plus basse que la règle de 1,6 m : l'agrandir ferait une maison de 12 m ; à cacher par une marche ou un arbre, comme sur la photo | moyen |
| Maison haute | plus longue que celle de la photo (10,6 m contre 6 à 7) | faible |
| Terrasse | pierre encore un peu plus brune que la photo, éclaircie par `tint`. Un jour qui traversait le parapet a été bouché | faible |
| Pont | chaussée plate ; sur la photo elle monte vers la cour | moyen |
| Les quatre toits | tuiles redessinées une à une, au mètre, par `retuiler.mjs` (procedural texture baking) : 40 cm de large, 32 de pureau, rouge sombre, brique, brun noir, vert et or. Le losange se lit moins que sur la photo | faible |

**Outil ajouté** (choix de l'agent) : `explorations/e6-atelier/retuiler.mjs` redessine une à une, à la taille voulue, les tuiles vernissées d'un modèle fini, quand Meshy les sort trop grosses. Commandes dans `moteur/public/modeles/SOURCES.md`. Pas encore cité dans le skill `creer-village` : cet ajout attend l'accord d'OshOEz.

## Le lieu

La photo exige : 1. un grand méandre loin en bas à droite, qui passe derrière la tour et file au fond ; 2. un sommet plat au bord du vide ; 3. des vignes et une falaise claire sur l'autre rive ; 4. des collines boisées partout ; 5. aucune maison étrangère de près.

Mesuré sur les vrais carreaux, tous les 40 m des deux côtés du Doubs le long de `mulhouse-besancon` et `besancon-chalon`, puis au mètre près. « Accord » : part commune entre la rivière de la photo et la vraie, vues par la même caméra (1 = parfait).

| | **Face à Hyèvre : retenu** | Laissey, point proposé avant | Éperon de Laissey, regard vers le nord-est | km 124,9 | km 128,9 | `besancon-chalon`, km 10,4 à 11,1 |
|---|---|---|---|---|---|---|
| Point | **(960 122 ; 6 701 444)** | (942 650 ; 6 693 820) | (942 080 ; 6 693 680) | (961 600 ; 6 702 760) | (958 560 ; 6 702 040) | — |
| Regard | 305° | 235° | 40° | — | — | — |
| Accord | **0,75** | **0 : la rivière ne se voit pas**, cachée par la pente et le bois | 0,63 | 0,74 | 0,74 | 0,66 à 0,73 |
| Sol sous le village | plateau plat, 2 à 2,7 m sous la cour ; vide de 22 m sous la terrasse | herbe en pente | pente raide | langue basse, 3 m, de l'eau des deux côtés | plateau | — |
| Maisons | la première du champ à 440 m, 24 à effacer | 387 m | — | — | juste en face | — |
| Halte | `baume-les-dames`, −7,1 km | aucune | aucune | `baume-les-dames`, −9,6 km | `baume-les-dames`, −5,7 km | **impossible** : `thoraise` doit rester au km 15,0 au moins |

- **Pourquoi le premier** : le meilleur accord, et la seule vraie falaise au bon endroit, au ras de la terrasse. Le Doubs est 39 m sous la cour, à droite, et part vers le fond derrière la tour, comme sur la photo.
- **Autre candidat** : km 152,1, (942 080 ; 6 693 080), accord 0,80, mais un vrai village est dans le champ.
- **Ce qu'aucun lieu ne donne**, à modeler : le petit bras d'eau sous le pont, les rochers en piliers, les vignes.
- **Aucun détour de ligne n'est utile** : la voie passe à 101 m du centre du village, au km 127,3.

### La halte déplacée

| Trajet qui passe là | `baume-les-dames` avant, après | Halte d'avant, `l-isle-sur-le-doubs` | Halte d'après, `aigremont` |
|---|---|---|---|
| `mulhouse` (`version` 2), le seul, calculé par `journeyOf` | 134 560 → **127 440** | 109 600, à 17,84 km | 149 700, à 22,26 km |

```json
{ "id": "baume-les-dames", "s": 127440, "name": "Boucle-des-Tuiles", "place": "Hyèvre-Paroisse", "kind": "stilts" }
```

- **Dans** `referentiel/lignes/mulhouse-besancon/villages.json`, puis `node outils/villages.mjs mulhouse-besancon` récrit `sites.json`. Essayé sur une copie : `--controle` répond que tout tient.
- **Sorte** : `mast` ne tient pas ici, `barge` ferait deux fois la même de suite, `clearing` et `air` sont refusées. Vide de 18,5 m sous la voie, virage de 2,2°.
- **Quai** : à 217 m du village. Vu de la photo, il est derrière le fût de la tour. Au km 127,40 il serait à 179 m, mais visible juste à droite de la tour.
- **Nom et lieu** : la halte s'appelle aujourd'hui « Abbesses-de-Cire », à Baume-les-Dames, commune qui est maintenant à plus de 3 km : l'outil refuse de garder ce lieu. « Boucle-des-Tuiles », à Hyèvre-Paroisse, est proposé. C'est le choix retenu, qu'OshOEz peut corriger. L'`id` ne change pas.

## L'organisation

**Le sommet** est plat, à 0. L'auberge, large, ferme au fond une cour de gravier. La tour est au coin droit de la cour ; la terrasse crénelée part de son pied, au-dessus du vide, portée par son arc et des consoles. La vraie falaise tombe de 22 m juste dessous, puis jusqu'au Doubs.

**À gauche**, un chemin descend de la cour entre deux bornes, longe un petit rond planté d'un arbre, et prend le pont. Le pont franchit le bras d'eau et arrive à la maison du premier plan, avec son jardin rond, trois marches, deux massifs roses.

**Au fond à gauche**, trois maisons basses et une maison haute descendent la pente douce parmi les arbres, reliées par un sentier.

**Devant**, le flanc descend vers le bras d'eau ; à droite, il finit en rochers dressés. **En bas à droite**, la vigne et son chemin, puis le Doubs, puis l'autre rive : un rideau d'arbres, un chemin blanc, quatre parcelles de vigne avec leurs murets.

**Un seul motif relie tout** : les tuiles vernissées rouges, jaunes et vertes.

**Caché** : le pied des maisons du hameau, le bout gauche du pont, l'arrière de tout, le pied droit de l'arc de la terrasse.

## Le plan

Axes : [droite ; devant] en mètres depuis le centre, `up` au-dessus de la cour. Façade : la cour regarde 125°.

- **Relevé** : `docs/villages/releves/09-doubs.json` ; erreur de 5,8 px sur les repères, 17,2 px en médiane sur les contrôles. Il garde les hauteurs supposées au départ (eau à −10) : y mettre celles d'ici déplacerait la caméra de 3,5 m. Les hauteurs qui comptent sont celles du tableau
- **Cadrage de la photo** (`--place`) : `3.6,57.8,15.8,3.6,16.9`, champ 41,8°, horizon à 88 px. La caméra penche vraiment de 16,9° : un simple décalage vertical de l'image donne des places fausses
- **Contrôle** : plan et relief dessinés par cette caméra, puis posés sur la photo. Les neuf bâtiments tombent en place ; la terrasse est 10 px trop courte à droite, l'autre rive à 10 à 60 px

| Pièce | Place [droite ; devant] | Relevé | Angle | Échelle | Sol, relevé → retenu |
|---|---|---|---|---|---|
| auberge | [−4,8 ; −14,1] | la même | 32° | 1,11 | 0 |
| tour | [10,5 ; −3,8] | la même | 42° | 0,91 | 0 |
| pont | [−14,9 ; 10,8] | [−16,2 ; 7] | 46° | 0,9 | −10 → −6,25, chaussée à −2,4 |
| terrasse | [14,5 ; −0,2] | — | −40° | 0,98 × 1 × 1,45 | −4,17, son sol à 0 |
| maison du premier plan | [−20,9 ; 18,6] | [−24,3 ; 12,6] | 58° | 0,95 × 1,05 × 0,95 | −7 → −3,7 |
| hameau, milieu | [−33,8 ; −25,5] | la même | 71° | 0,98 | −2,1 |
| hameau, droite | [−20,6 ; −18,3] | [−20,1 ; −17,7] | 87° | 0,98 | −1,3 → −1,6 |
| hameau, bas | [−34,6 ; −10,5] | [−41,1 ; −18,1] | 64° | 0,76 | −6 → −3,5 |
| maison haute | [−48 ; −37,6] | vers [−46 ; −34] | 60° | 0,64 × 0,85 × 0,7 | −0,3 → −1,2 |

**L'eau remonte de −10 à −6,3.** À −10, le chemin du pont à la cour montait à 42°. À −6,3 il monte à 24°, et le pont et la maison se rapprochent le long de leurs lignes de vue : à l'image, rien ne change.

**Écarts entre bâtiments** : pont et maison 1,4 m, auberge et hameau de droite 3,3 m. La tour mord de 1,3 m sur la terrasse, exprès, comme sur la photo.

### Ce qui ne passe pas

| Constat | Pourquoi | Effet |
|---|---|---|
| Le bras gauche du méandre, derrière l'auberge, ne se voit pas | le vrai plateau le cache ; il faudrait l'abaisser sur 300 m | moyen |
| Des toits de Hyèvre au fond, à 440 m et plus | vraies maisons ; `line` ne va pas jusque-là | faible |
| Le tube de la ligne passe à droite, 9 à 15 m sous la cour, et franchit le Doubs | la voie passe à 101 m, et ne bouge pas ; la page des villages, où se fait la photo, ne le dessine pas | moyen |
| La chaussée du pont est plate | modèle ; le chemin monte juste après | faible |

## Le relief

Hauteurs au-dessus de `z` = 311,4 m. **Choix de l'agent** : garder le vrai fond lointain et modeler le proche, jusqu'à l'autre rive.

| Ce qui est modelé | Comment | Pourquoi |
|---|---|---|
| Le Doubs, sur 560 m | le vrai est vidé (`drained`), le nôtre est plat à −40,95, son lit à −43, au même endroit et à peine plus large | la vraie eau est drapée sur le relief : elle montait avec toute terre ajoutée sur ses rives |
| La pente de l'autre rive | quatre `way` larges de 60 m : −38 au bord, −7 cent mètres plus loin ; elle monte encore vers la falaise | la vraie rive est une plaine ; la photo a des terrasses |
| La falaise d'en face, 95 m de long | un replat du versant à +15, fondu sur 12 m, que cache la barre `scarp` ; ses deux bouts rentrent dans la pente, sous les arbres | un gradin du relief y faisait une boîte : à 330 m du centre, la maille du sol a 25 m |
| Le versant boisé de gauche | un `way` large de 70 m, de −10 à +54 | la photo est fermée à gauche par une colline ; la vraie descend |
| Le talus de la vigne sous l'éperon | sept `way` côte à côte, de −19,7 à −41 | la vraie falaise tombait à pic dans l'eau ; la photo a une pente plantée |
| Le devant de l'éperon | deux entailles, `up` −7,2 et −15, à bord de 0,6 et 1 m, et des piliers `bluff` devant | la photo a des piliers verticaux |
| Vallon, bras d'eau, jardin, rond planté, chemins, cour, socles | comme au plan | le sommet plat, et l'eau à −6,3 |

**Terrassement** : remblai de 1,6 à 2,7 m sous la cour, l'auberge et la tour ; 0 à 1 m sous le hameau, 2 m de déblai pour sa maison du bas ; 2,4 m de déblai pour le jardin, 6 m pour le lit du bras d'eau.

- `woods` : la plupart sont **sans arbre du moteur** (`trees` à 0), pour leur sol sombre seul ; leurs arbres sont les `clump` de l'habillage. Dans l'ordre : sol sous les fourrés d'en face ; pied de la falaise ; dessus de la falaise ; versant de droite ; plateau derrière l'auberge, deux fois ; bord de la vigne ; derrière le hameau ; gauche.
- `cleared` ouvre la vue sur le Doubs derrière l'auberge et la tour.
- **Une culture ajoutée** dans `CROPS` (`moteur/src/build/crops.ts`), sans effet ailleurs : `VIG`, la terre sous nos vignes. `ROC`, qui peignait la falaise d'en face, est retirée : `scarp` a la matière de la roche.

Les nombres exacts, dans `referentiel/lignes/mulhouse-besancon/decor.json` :

```json
"land": {
  "z": 311.4, "drained": true,
  "line": [[-205, -75], [-72, 40], [-40, 66], [44, 66], [190, 20], [275, -60], [300, -400], [240, -470], [60, -474], [-150, -470], [-290, -400], [-300, -180]],
  "water": [
    {"up": -6.3, "line": [[-27, 1.5], [-24, -0.5], [-20.5, 4], [-15.6, 8.8], [-13.6, 13.9], [-11.5, 14.9], [-10, 17], [-7.6, 18.1], [-6, 20.4], [-4, 21], [-2.6, 23.4], [-0.4, 24.2], [1, 26], [2.9, 25.8], [4.6, 27.8], [7.6, 28.4], [8.2, 31], [4, 32.4], [-3.8, 31], [-5, 29.4], [-7, 28.6], [-7.4, 26.2], [-9.8, 25], [-10, 22.8], [-12.6, 21.2], [-12.7, 18.4], [-15, 16.6], [-15.8, 13.8], [-18, 12], [-21, 8.2]]},
    {"up": -40.95, "line": [[66, 59.1], [54, 38], [52, 10], [52, -32], [47, -54], [37, -74], [18, -102], [14, -130], [12, -159], [5, -240], [-2, -328], [0, -405], [4, -470], [73, -470], [75, -338], [78, -269], [81, -214], [80, -154], [84, -109], [88, -77], [104, -29], [115, 0], [130, 38.9]]}
  ],
  "levels": [
    {"way": [[104, -285, -18], [230, -285, 2], [260, -285, 6]], "size": 50, "fade": 20},
    {"way": [[112, -230, -20.0], [215, -230, 11.0], [245, -230, 17.0]], "size": 60, "fade": 22},
    {"way": [[112, -180, -24.0], [215, -180, 7.0], [245, -180, 13.0]], "size": 60, "fade": 22},
    {"way": [[112, -130, -28.0], [215, -130, 3.0], [245, -130, 9.0]], "size": 60, "fade": 22},
    {"way": [[112, -80, -32.0], [215, -80, -1.0], [245, -80, 5.0]], "size": 60, "fade": 22},
    {"up": 46, "fade": 56, "line": [[200, -378], [290, -366], [296, -398], [240, -466], [165, -466], [146, -420]]},
    {"up": 15, "fade": 12, "line": [[100, -346], [122, -341], [160, -342], [182, -352], [185, -376], [150, -392], [108, -376]]},
    {"way": [[-34, -330, -10], [-80, -332, 11], [-130, -335, 32], [-190, -332, 48], [-250, -320, 54]], "size": 70, "fade": 70},
    {"up": -15, "fade": 1, "line": [[8.6, 18.4], [12, 16.8], [15.6, 16.6], [18.6, 12.8], [19.4, 6], [21, -2], [26, -2], [26, 27], [14, 27], [9.4, 26]]},
    {"way": [[25, 20, -19.7], [57, 20, -41]], "size": 14, "fade": 2.5},
    {"way": [[25, 8, -19.7], [57, 8, -41]], "size": 14, "fade": 2.5},
    {"way": [[25, -4, -19.7], [57, -4, -41]], "size": 14, "fade": 2.5},
    {"way": [[25, -16, -19.7], [57, -16, -41]], "size": 14, "fade": 2.5},
    {"way": [[25, -28, -19.7], [57, -28, -41]], "size": 14, "fade": 2.5},
    {"way": [[25, -40, -19.7], [57, -40, -41]], "size": 14, "fade": 2.5},
    {"way": [[25, -52, -19.7], [57, -52, -41]], "size": 14, "fade": 2.5},
    {"up": -43, "fade": 14, "line": [[70, -464], [72, -338], [75, -269], [78, -214], [77, -154], [81, -109], [85, -77], [101, -29], [112, 0], [126, 28], [95, 20], [80, -40], [60, -90], [50, -200], [45, -330], [50, -464]]},
    {"up": -43, "fade": 2, "line": [[57, 36], [55, 10], [55, -30], [50, -52], [40, -72], [21, -100], [17, -130], [15, -159], [8, -240], [1, -328], [3, -405], [6, -464], [60, -464], [50, -330], [55, -200], [65, -90], [85, -35], [105, 30]]},
    {"up": -5, "fade": 7, "line": [[-29, 10], [-29, 24], [-22, 29], [-10, 31], [4, 34], [8, 30], [4, 26], [-4, 20.6], [-9, 16.5], [-13, 11.5], [-17, 7], [-24, 1]]},
    {"up": -3.9, "fade": 5, "line": [[-9.6, 13], [-3, 13.6], [-1, 17], [-4.4, 20], [-8, 17]]},
    {"up": -7.4, "fade": 1.2, "line": [[-27, 1.5], [-24, -0.5], [-20.5, 4], [-15.6, 8.8], [-13.6, 13.9], [-11.5, 14.9], [-10, 17], [-7.6, 18.1], [-6, 20.4], [-4, 21], [-2.6, 23.4], [-0.4, 24.2], [1, 26], [2.9, 25.8], [4.6, 27.8], [7.6, 28.4], [8.2, 31], [4, 32.4], [-3.8, 31], [-5, 29.4], [-7, 28.6], [-7.4, 26.2], [-9.8, 25], [-10, 22.8], [-12.6, 21.2], [-12.7, 18.4], [-15, 16.6], [-15.8, 13.8], [-18, 12], [-21, 8.2]]},
    {"up": -3.7, "fade": 1.2, "line": [[-26.5, 17.5], [-25, 24], [-19, 27.2], [-15.6, 26], [-13.9, 24], [-13.7, 21.6], [-15.4, 18.4], [-18.4, 14.4], [-22, 12.6]]},
    {"up": -6.5, "fade": 2.5, "line": [[11.2, 5.2], [15.6, 8], [20.6, 1.4], [16, -1.4]]},
    {"up": -3.5, "fade": 3, "line": [[-33.2, -6.4], [-30.5, -12.0], [-36.0, -14.6], [-38.7, -9.0]]},
    {"up": -1.6, "fade": 1, "line": [[-17.1, -14.3], [-16.7, -21.9], [-24.1, -22.3], [-24.5, -14.7]]},
    {"way": [[-22, -17.4, -1.6], [-29, -20, -2.1], [-35, -16, -3], [-37.5, -13.2, -3.5]], "size": 2.4, "fade": 2},
    {"way": [[-18.4, 13.8, -2.4], [-19.4, 15.4, -3.7]], "size": 2.2, "fade": 0.5},
    {"up": -1.3, "fade": 0.3, "line": [[-10.4, 8.6], [-9.2, 11.4], [-6, 11.9], [-3.2, 11.4], [-1.6, 8], [-1.2, 6.6], [-5, 4.4], [-8.4, 7.4]]},
    {"up": 0, "fade": 0.4, "line": [[-15.2, -11], [-20.4, -10.4], [-22.4, -8], [-21.6, -5.4], [-18.5, -0.9], [-14.5, 3.2], [-10.9, 6.4], [-8.4, 7.4], [-5, 4.4], [-1.5, 6.8], [-0.2, 4.9], [3.2, 1.4], [7.6, 0], [11, 1.5], [14.6, -1.5], [12.6, -6.6], [9, -8.8], [5.4, -12.2], [-3, -20]]},
    {"up": 0, "fade": 0.4, "line": [[-9.6, -4.6], [5.9, -14.2], [0.0, -23.6], [-15.5, -14.0]]},
    {"way": [[-12.6, 8.2, -2.4], [-10.4, 7.8, -1.7], [-7.4, 5.8, -0.8], [-4, 2.8, 0]], "size": 2.6, "fade": 0.4},
    {"up": -7.2, "fade": 0.6, "line": [[-4.8, 19.2], [-1, 20.5], [3, 21.2], [7.6, 20], [8.8, 24], [8.6, 29], [2.7, 26.6], [-4, 21.8]]}
  ],
  "woods": [
    {"height": 8, "trees": 0, "line": [[112, -30], [109, -62], [109, -200], [72, -200], [74, -140], [78, -100], [86, -64], [100, -24]]},
    {"height": 8, "trees": 0, "line": [[108, -212], [103, -260], [98, -300], [86, -326], [72, -330], [76, -240], [77, -212]]},
    {"height": 8, "trees": 0, "line": [[98, -262], [200, -285], [240, -300], [170, -318], [90, -322]]},
    {"height": 8, "trees": 0, "line": [[92, -352], [170, -346], [255, -325], [290, -400], [235, -460], [130, -460], [95, -400]]},
    {"height": 8, "trees": 0, "line": [[222, -120], [262, -80], [285, -300], [215, -300]]},
    {"height": 8, "trees": 0, "line": [[-190, -75], [-75, -62], [-30, -60], [-12, -90], [-14, -150], [-60, -200], [-190, -200]]},
    {"height": 8, "trees": 0, "line": [[-280, -190], [-60, -200], [-16, -155], [-10, -230], [-14, -330], [-40, -450], [-150, -460], [-280, -395]]},
    {"height": 4, "trees": 0, "line": [[53, -32], [57, -32], [58, 16], [53, 14]]},
    {"height": 9, "trees": 0, "line": [[-70, -48], [-52, -48], [-36, -46.5], [-14, -40], [-18, -50], [-40, -62], [-66, -58]]},
    {"height": 8, "trees": 0, "line": [[-70, -36], [-58, -30], [-46, -6], [-44, 14], [-60, 24], [-70, 20]]}
  ],
  "crops": [
    {"code": "VIG", "rows": 18, "line": [[25, 23], [42, 23], [43, -44], [38, -59], [29, -44]]},
    {"code": "VIG", "rows": 8, "line": [[46, 16], [52, 14], [53, -28], [47, -30]]},
    {"code": "VIG", "rows": 15, "line": [[115, -62], [163, -50], [161, -119], [115, -136]]},
    {"code": "VIG", "rows": 78, "line": [[115, -138], [161, -122], [165, -198], [115, -202]]},
    {"code": "VIG", "rows": 20, "line": [[115, -204], [169, -200], [177, -252], [122, -233]]},
    {"code": "VIG", "rows": 5, "line": [[166, -58], [211, -68], [215, -241], [179, -247], [169, -190]]},
    {"code": "PTR", "rows": 0, "line": [[-66, -52], [-30, -44], [0, -38], [-4, -60], [-10, -150], [-30, -150]]}
  ],
  "cleared": [[[-13, -60], [26, -60], [100, -1150], [-270, -1150]], [[-10, -960], [60, -1000], [190, -735], [120, -700]]]
}
```

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#885243`, `#39232b`, `#f4c965` | tuiles vernissées en écaille, damier rouge sombre, jaune et vert noir | proche, plus vif |
| Mur de l'auberge, soleil et ombre | `#c6a074` et `#8d6f50` | moellons dorés, encadrements lisses | un peu plus clair |
| Tour, soleil et ombre | `#e3ba86` et `#9b7346` | pierre de taille dorée, assises fines | proche |
| Maison, façade | `#e0c29d`, `#966a3a`, `#f6e8ce` | moellons clairs, chaînes d'angle | un peu plus blanche |
| Gravier de la cour | `#e0cbb8`, `#958881`, `#f0e1ce` | gravier clair, usé au milieu | — |
| Falaise de l'éperon | `#95846e`, `#2f291c`, `#ebdfd0` | calcaire gris et ocre, en piliers verticaux | — |
| Falaise de l'autre rive | `#747473`, `#253531`, `#a19d9d` | longue barre claire, bleuie par la distance | — |
| Rivière | `#6e8da8`, `#5f7f98`, `#809fb8` | eau lisse bleu-gris, reflets sombres des bois | — |
| Feuillage et vigne | `#4a4c0d` et `#575315` | vert jaune au soleil | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à trois portes en arc, grand toit vernissé, deux épis de faîtage | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | fait : mêmes portes, même toit en damier d'or, rouge et vert |
| 2 | Tour carrée à galerie et toit vernissé | centre droit | jour | absent | fort | réutiliser | modèle `tour` | non | fait |
| 3 | Maison du premier plan, porte de bois, deux marches | gauche, en bas | jour | absent | fort | réutiliser | modèle `maison`, 6,4 m de haut ; genre `step` | non | fait : 25 % moins haute |
| 4 | Hameau : trois maisons basses et une maison haute, un bout de toit entre deux arbres | haut gauche | jour | absent | fort | réutiliser | modèles `maison` trois fois et `maison-haute` | non | fait : trois maisons basses et la haute ; un seul modèle pour les trois |
| 5 | Terrasse crénelée en surplomb, portée par un arc, au-dessus de la rivière | droite de la tour | jour | absent | fort | réutiliser | modèle `terrasse` | non | fait : un peu plus brune ; consoles moins marquées |
| 6 | Pont de pierre à une arche | gauche | jour | absent | fort | réutiliser | modèle `pont` | non | fait : chaussée plate |
| 7 | Éperon rocheux : sommet plat, flancs raides | centre | jour | absent | fort | code | le vrai plateau et sa vraie falaise ; relief modelé devant et à gauche | oui | fait : piliers `bluff`, flancs taillés dans le relief |
| 8 | Cour de gravier clair | devant l'auberge | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | fait : plus lisse, sans cailloux |
| 9 | Parapets de pierre à créneaux, bas | bord avant et arrière de la cour | jour | absent | fort | réutiliser | genre `battlement`, 1,05 à 1,15 m | non | fait : genre `battlement`, gros moellons sous un merlon tous les 2 m |
| 10 | Murs courbes de soutènement, à gauche de la cour et au-dessus du bras d'eau | gauche et centre | jour | absent | fort | réutiliser | genre `wall`, 1,8 à 2,2 m, ligne arrondie | non | fait : pierres de 36 cm |
| 11 | Chemin de gravier en pente, du pont à la cour, deux bornes de pierre à l'entrée | gauche du centre | jour | absent | fort | réutiliser | genre `paving`, 2,6 m ; `pillar` deux fois | non | fait : `paving` de 2,6 m ; bornes petites |
| 12 | Jardin rond de la maison : muret courbe, deux massifs de fleurs roses | bas gauche | jour | absent | moyen | réutiliser | `wall` de 1,2 m et `roses` | non | fait : muret de 1,45 m en gros moellons ; fleurs plus vives que sur la photo |
| 13 | Falaises en piliers gris et ocre, touffes entre elles, éboulis au bord de l'eau | flanc de l'éperon, surtout à droite | jour | absent | fort | réutiliser | genre `bluff`, écrit pour cela ; `rubble` en bas | oui | fait : `bluff`, roche grise à fissures verticales, une centaine de fourrés et de broussailles entre les piliers et au pied |
| 14 | Bras d'eau sombre sous le pont | bas, au centre | jour | absent : il n'existe pas | fort | code | entaille du relief, 5 à 12 m de large, matériau `water` | non | fait : eau plus claire et plus bleue que sur la photo ; rive cassée, pierres et broussailles au bord |
| 15 | Grand méandre, large et lisse | droite, puis fond au centre | jour | partiel : le vrai Doubs, plus bas et plus loin | fort | réutiliser | son tracé vrai, vidé puis reposé à plat à 41 m sous la cour ; `cleared` ouvre la vue | oui | fait : eau posée à plat, plus bleue ; sans le reflet des bois |
| 16 | Arbres ronds : deux dans la cour, une dizaine dans le hameau, rideau au bord de l'eau | partout | jour | partiel : les vrais bois | fort | réutiliser | `oak`, 3 à 11 m, et `copse` sur la rive | non | fait : `oak` et `copse` de près, `clump` au loin, près de 700 |
| 17 | Deux cyprès sur le flanc, un troisième dans la vigne d'en face | centre, et droite | jour | absent | moyen | réutiliser | genre `cypress`, 8, 5 et 5 m | non | fait |
| 18 | Vigne en rangs dans la pente, sous l'éperon, avec son chemin | bas droit | jour | absent | fort | réutiliser | genre `vines` sur la culture `VIG` ; `path` de 1,8 m | non | fait : genre `vines`, rangs continus |
| 19 | Vignes en terrasses sur l'autre rive, murets, chemin blanc | droite | jour | absent | fort | réutiliser | quatre `vines`, deux `dyke`, `path` de 3,4 m | oui | fait : rangs continus, quatre parcelles, deux murets, un chemin ; ni marches ni murets en travers |
| 20 | Longue barre de falaise claire sur l'autre rive, une seconde plus loin | haut, droite et centre | jour | partiel : le vrai relief | fort | réutiliser | genre `scarp` | oui | fait : genre `scarp`, et une seconde barre derrière, presque cachée |
| 21 | Collines boisées à perte de vue, prés clairs, route qui longe l'eau | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | réglé : vrai relief gardé, plus loin que nos bois ; grandes facettes, sans route |
| 22 | Buissons et arbustes accrochés aux flancs | éperon | jour | absent | moyen | réutiliser | `copse` | non | fait : `copse` et `scrub`, deux petits arbres gris |
| 23 | Feuilles de vigne floues au premier plan ; muret dessous | bas gauche | jour et nuit | absent | faible | écarté | effet de l'appareil photo ; garder le muret, en `wall` | non | réglé : muret fait ; feuilles floues écartées, effet de l'appareil photo |
| 24 | Appliques entre les trois portes, portes éclairées de rouge, fenêtres allumées | auberge | nuit | absent | fort | réutiliser | `sconces`, quatre ; `pane`, quatre (y 3,7 à 3,9) ; `spill`, trois | non | fait : portes à peine éclairées de l'intérieur |
| 25 | Galerie de la tour en feu, pied et porte éclairés | tour | nuit | absent | fort | réutiliser | `pane` dans la galerie (y 11,9), deux `sconces` au pied | non | fait : quatre faces |
| 26 | Dessous de l'arche du pont doré, reflet dans l'eau noire | pont | nuit | absent | fort | code | lampe de la fiche de style, `glints` sur l'eau | non | fait : `glints`, tirets irréguliers sur l’eau ; le dessous de l’arche est moins doré |
| 27 | Dessous de la terrasse et roche dorés | droite | nuit | absent | fort | code | comme le n° 26, avec le n° 5 | non | fait |
| 28 | Fenêtres et portes des maisons, appliques de la maison du premier plan | gauche | nuit | absent | fort | réutiliser | `pane`, `sconces` | non | fait |
| 29 | Lampes au bord du grand méandre, une douzaine, avec leur long reflet | fond et droite | nuit | absent | fort | réutiliser | `bulbs` au ras de l'eau, neuf, chacune avec son `glints` | non | fait : neuf lampes et leur `glints` ; rien sur le fond du méandre |
| 30 | Lampes du chemin de la cour, des vignes et de la route lointaine | partout | nuit | absent | moyen | réutiliser | genre `lamp` près du village, `bulbs` au loin | non | fait : six près du village, douze sur le chemin et dans les vignes d’en face, à demi cachées par les fourrés ; aucune sur la route du fond |
| 31 | Reflet de la lune dans le méandre | droite | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | écarté : le ciel de nuit du jeu n'a pas de lune à cet endroit ; commun à la ligne |

## Les places

Celles du jeu, dans `referentiel/lignes/mulhouse-besancon/decor.json`. Le texte de gauche dit le numéro de l'élément et s'il est vu ou supposé ; il n'est pas dans le fichier. `on` : le rang de la pièce, depuis 0.

```json
"pieces": {
  "1 auberge — vu": {"name": "auberge", "at": [-4.8, -14.1], "turn": 32, "scale": 1.11, "up": 0},
  "2 tour — vu": {"name": "tour", "at": [10.5, -3.8], "turn": 42, "scale": 0.91, "up": 0},
  "6 pont — vu": {"name": "pont", "at": [-14.9, 10.8], "turn": 46, "scale": 0.9, "up": -6.25},
  "5 terrasse en surplomb — vu": {"name": "terrasse", "at": [14.5, -0.2], "turn": -40, "scale": [0.98, 1, 1.45], "up": -4.17},
  "3 maison du premier plan — vu": {"name": "maison", "at": [-20.9, 18.6], "turn": 58, "scale": [0.95, 1.05, 0.95], "up": -3.7},
  "4 hameau, milieu — vu": {"name": "maison", "at": [-33.8, -25.5], "turn": 71, "scale": 0.98, "up": -2.1},
  "4 hameau, droite — vu, pied caché": {"name": "maison", "at": [-20.6, -18.3], "turn": 87, "scale": 0.98, "up": -1.6},
  "4 hameau, bas — vu": {"name": "maison", "at": [-34.6, -10.5], "turn": 64, "scale": 0.76, "up": -3.5},
  "4 maison haute — vu, distance supposée": {"name": "maisonHaute", "at": [-48, -37.6], "turn": 60, "scale": [0.64, 0.85, 0.7], "up": -1.2}
}
```

```json
"dressing": {
  "9 parapet crénelé de la cour — vu": {"kind": "battlement", "size": 1.05, "up": 0, "line": [[-1.3, 7.1], [0, 5.1], [3.3, 1.6], [7.4, 0.2]]},
  "9 mur sous ce parapet — vu": {"kind": "wall", "size": 2.4, "up": -2.5, "line": [[-1.2, 7.3], [0.1, 5.3], [3.4, 1.8], [7.5, 0.4]]},
  "9 parapet derrière la cour — vu": {"kind": "battlement", "size": 1.15, "up": 0, "line": [[4.6, -12.4], [9, -8.9]]},
  "10 mur courbe de gauche — vu": {"kind": "wall", "size": 2.6, "up": -2, "line": [[-10.9, 7], [-14.8, 3.7], [-18.9, -0.6], [-22, -5.4], [-22.8, -8.1], [-20.6, -10.8]]},
  "10 mur rond entre le pont et la cour — vu": {"kind": "wall", "size": 2.9, "up": -4.1, "line": [[-10.6, 8.6], [-9.4, 11.6], [-6.2, 12.2], [-3.1, 11.7], [-1.4, 8.2]]},
  "11 bornes — vu": {"kind": "pillar", "spots": [[-10.6, 6.9, 1.1], [-9.7, 6.3, 1.1]]},
  "12 muret du jardin — vu": {"kind": "wall", "size": 1.45, "up": -4.1, "line": [[-19.4, 27.4], [-17.2, 26.6], [-15.8, 25.8], [-14.4, 24.8], [-13.4, 23.4], [-13.3, 21.6], [-14.9, 18.6]]},
  "8 cour de gravier — vu": {"kind": "yard", "line": [[-15.2, -11], [-20.4, -10.4], [-22.4, -8], [-21.6, -5.4], [-18.5, -0.9], [-14.5, 3.2], [-10.9, 6.4], [-8.4, 7.4], [-5, 4.4], [-1.5, 6.8], [-0.2, 4.9], [3.2, 1.4], [7.6, 0], [11, 1.5], [14.6, -1.5], [12.6, -6.6], [9, -8.8], [5.4, -12.2], [-3, -20]]},
  "5 sol de la terrasse — vu": {"kind": "court", "on": 3, "up": 0.1, "line": [[-5, -2.2], [4.4, -2.2], [4.4, 2.2], [-5, 2.2]]},
  "11 chemin du pont à la cour — vu": {"kind": "paving", "size": 2.6, "line": [[-11.8, 8], [-10.2, 7.7], [-7.4, 5.8], [-4.4, 3]]},
  "12 massifs roses — vu": {"kind": "roses", "spots": [[-18.6, 23.7, 0.75], [-15.9, 21.9, 0.7]]},
  "12 verdure des massifs — vu": {"kind": "scrub", "spots": [[-19.5, 24.2, 1.1], [-17.6, 23.6, 0.9], [-16.6, 22.8, 0.8], [-15.4, 20.7, 1], [-14.9, 21.5, 0.7]]},
  "16 arbres de la cour — vu": {"kind": "oak", "spots": [[-5.4, 8.5, 5.6], [-15.8, -1.6, 5.6]]},
  "16 arbres du vallon et du hameau — vu, distances supposées": {"kind": "oak", "spots": [[-22.2, 8.4, 6.7], [-28.7, -10.7, 4.6], [-29.5, -6.5, 4.8], [-24.2, -4.5, 4.1], [-37.7, -5.5, 7], [-36.8, 0.7, 7.4], [-45.1, -22.6, 5.9], [-48.4, -20.2, 7.6], [-55.6, -37.9, 11], [-31, -40, 6.5], [-25, -36, 6.5], [-19, -33, 7], [7.8, -24.7, 6.1], [14.2, -12, 2.8], [-42, -9, 6], [-47, -14, 7.5], [-40, -31, 5.5], [-27, -30, 5]]},
  "13 falaises, masse de gauche — vu": {"kind": "bluff", "size": 2, "line": [[-3.6, 19.4, -3.8], [-1, 20.8, -3.2], [1.5, 21.2, -3.2], [4.4, 20.4, -3], [7.2, 19.4, -2.6]]},
  "13 son pied dans l’eau — vu": {"kind": "bluff", "size": 1.6, "line": [[-1.5, 22.2, -5], [1.6, 23.8, -5], [4, 24.8, -5.2], [6.4, 24, -5.2]]},
  "13 falaises, masse du milieu — vu": {"kind": "bluff", "size": 2.2, "line": [[8.2, 17.6, -2.6], [10.6, 16.6, -2.6], [12.8, 15.4, -2.8]]},
  "13 son pied — vu": {"kind": "bluff", "size": 2.4, "line": [[13.4, 21.8, -9], [15.8, 20.4, -9], [18.6, 17.2, -10.4], [20.8, 13.4, -11.4]]},
  "13 falaises, le grand pilier de droite — vu": {"kind": "bluff", "size": 2.6, "line": [[13.4, 17.6, -5], [15.6, 16.8, -6], [18.4, 13.9, -7]]},
  "13 falaises sous la terrasse — vu": {"kind": "bluff", "size": 2.4, "line": [[17.2, 11, -5.5], [18.8, 7.4, -6], [20.4, 3.6, -6.5], [21, 0, -7]]},
  "22 buissons — vu": {"kind": "copse", "spots": [[-7.6, 15, 2.4], [-6.2, 13.6, 2], [-5.4, 15.6, 2.6], [-9, 14.4, 2], [-3.6, 16.6, 1.9], [-10.4, 15, 1.8], [0.4, 12.6, 1.5], [3, 10.6, 1.3], [6.6, 9, 1.4], [8, 5.4, 1.6], [10, 7.4, 1.5], [-1.4, 18, 1.5], [5.6, 16.6, 1.4], [9.4, 13, 1.6], [12, 11, 1.8], [7.4, 22.6, 2.4], [11.8, 19, 2.6], [12.4, 21.4, 3], [10, 23.4, 2.6], [6.4, 26.6, 2.4], [9, 26, 2.8], [19.6, 10.4, 2], [21.4, 6, 2.2], [-24, 7.6, 1.8], [-22.6, 10.4, 2], [-25.6, 5, 2.4], [-13.6, 20.2, 1.8], [-12, 22.4, 1.6], [-11.6, 25, 2], [-12.6, 27.4, 2.4], [-16.4, 29, 2], [-14.4, 28.4, 2.4], [-20, 30.4, 2.2], [-23.6, 29, 2.4], [-7, 30.6, 1.8], [-26.6, -13.8, 1.8], [-31.6, -14.4, 1.5], [-30.4, -3, 2.2], [-33, -1.6, 2.4], [-26.8, -1.6, 2], [-41, -17, 2.4], [-39, -22, 2], [-43.6, -29, 2.4], [-29, -27, 2], [-26, -24.6, 1.8], [-18, -26, 2.2], [-13.6, -27, 2.4], [-41, -3, 2.6], [-44, 3, 3], [-40, 6, 2.8], [-34, 6, 2.6], [-31, 10, 2.4], [-29, 4, 2.2]]},
  "18 vigne sous l’éperon — vu": {"kind": "vines", "size": 2.6, "rows": 2, "line": [[26, 22], [41, 22], [42.5, -44], [38, -58], [30, -44]]},
  "18 la même, sous son chemin — vu": {"kind": "vines", "size": 2.6, "rows": 2, "line": [[46, 16], [51, 14], [52, -28], [47, -30]]},
  "18 chemin de la vigne — vu": {"kind": "path", "size": 1.8, "line": [[41, 26], [43, 10], [44, -10], [44.7, -30], [45, -52]]},
  "19 vignes en terrasses d’en face, en bas à droite — vu, places supposées": {"kind": "vines", "size": 3, "rows": 15, "line": [[116, -64], [162, -52], [160, -118], [116, -134]]},
  "19 vignes en terrasses d’en face, au milieu — vu, places supposées": {"kind": "vines", "size": 3.6, "rows": 78, "line": [[116, -140], [160, -124], [164, -196], [116, -200]]},
  "19 vignes en terrasses d’en face, en haut — vu, places supposées": {"kind": "vines", "size": 3, "rows": 20, "line": [[116, -206], [168, -202], [176, -250], [124, -232]]},
  "19 vignes en terrasses d’en face, second rang — vu, places supposées": {"kind": "vines", "size": 3.2, "rows": 5, "line": [[167, -60], [210, -70], [214, -240], [180, -246], [170, -190]]},
  "19 chemin blanc de l’autre rive — vu, place supposée": {"kind": "path", "size": 3.4, "line": [[111, -52], [111, -94], [110, -150], [109, -223]]},
  "19 muret au bord du chemin d’en face — vu, place supposée": {"kind": "dyke", "size": 1.5, "line": [[114, -60], [114, -130], [113.6, -200]]},
  "19 muret entre les deux rangs de vignes d’en face — vu, place supposée": {"kind": "dyke", "size": 2.2, "line": [[164, -56], [164, -124], [167, -196], [176, -244]]},
  "15 falaise claire de l’autre rive — vu, place supposée": {"kind": "scarp", "size": 29, "line": [[90, -356, 13], [97, -344, 20], [108, -336, 21.5], [120, -333, 19.5], [131, -334, 22], [144, -331, 23], [157, -332, 21], [168, -337, 18], [178, -346, 12], [186, -356, 5]]},
  "15 barre plus petite, derrière — vu, place supposée": {"kind": "scarp", "size": 14, "line": [[96, -430, -6], [108, -414, 8], [122, -404, 17], [136, -396, 20], [150, -394, 18], [162, -396, 12]]},
  "16 bois au pied de la falaise — vu": {"kind": "copse", "up": -16, "spots": [[92, -326, 9], [101, -321, 11], [111, -317, 8], [119, -319, 12], [129, -316, 9], [138, -319, 11], [148, -316, 8], [157, -320, 12], [168, -322, 10], [179, -329, 12]]},
  "16 bois sur la falaise — vu": {"kind": "copse", "up": 15, "spots": [[99, -352, 8], [107, -346, 6], [116, -349, 9], [127, -344, 7], [139, -347, 10], [151, -343, 6], [160, -348, 9], [172, -352, 10]]},
  "16 arbustes accrochés à la falaise, à 9 m — vu": {"kind": "copse", "up": 9, "spots": [[104, -333, 3.5], [151, -328, 4]]},
  "16 arbustes accrochés à la falaise, à 1 m — vu": {"kind": "copse", "up": 1, "spots": [[118, -327, 4.5], [133, -327, 3]]},
  "16 arbustes accrochés à la falaise, à -4 m — vu": {"kind": "copse", "up": -4, "spots": [[110, -329, 3.5], [158, -327, 5], [143, -325, 3], [179, -334, 9], [187, -338, 11], [88, -350, 10]]},
  "16 arbustes accrochés à la falaise, à 13 m — vu": {"kind": "copse", "up": 13, "spots": [[126, -331, 3.5], [167, -333, 5], [184, -346, 10], [95, -347, 7]]},
  "17 cyprès de la vigne d’en face — vu": {"kind": "cypress", "spots": [[118, -137, 8]]},
  "10 mur entre la cour et le rond planté — vu": {"kind": "wall", "size": 1.4, "up": -1.35, "line": [[-6.6, 6.3], [-5, 4.7], [-1.7, 7]]},
  "16 arbustes au bord de la vigne — vu": {"kind": "copse", "spots": [[54.6, -29, 2.6], [55.8, -24, 3.2], [54.2, -15, 2.2], [56.4, -7, 3.4], [55, 1, 2.4], [56.6, 8, 3]]},
  "16 fourrés de la berge d’en face, les plus proches — vu": {"kind": "copse", "spots": [[90.6, -91.8, 3.6], [90.9, -90.4, 8.0], [100.3, -89.0, 6.5], [109.7, -87.6, 8.5], [87.1, -82.7, 4.5], [94.0, -81.3, 6.0], [103.4, -79.9, 8.0], [106.2, -84.8, 6.5], [90.2, -73.6, 5.4], [97.0, -72.2, 7.5], [106.5, -77.1, 6.0], [93.2, -70.8, 4.2], [100.1, -69.4, 9.0], [102.9, -68.0, 7.5], [96.3, -61.7, 5.1], [103.2, -60.3, 7.0], [106.0, -58.9, 9.0], [99.4, -52.6, 5.2], [99.7, -51.2, 8.5], [102.5, -49.8, 6.4], [102.8, -48.4, 6.5], [112.2, -47.0, 8.5], [99.0, -40.7, 4.8], [105.9, -39.3, 8.0], [115.3, -37.9, 6.5], [102.1, -31.6, 6.0], [109.0, -30.2, 6.0], [111.8, -35.1, 8.0], [105.2, -28.8, 7.2], [112.1, -27.4, 7.5], [114.9, -26.0, 6.0], [108.3, -19.7, 5.6], [108.6, -18.3, 9.0], [118.0, -16.9, 7.5], [111.4, -10.6, 6.8], [111.7, -9.2, 7.0], [121.1, -14.1, 9.0]]},
  "16 fourrés de la berge d’en face, plus loin — vu": {"kind": "clump", "spots": [[101.0, -209.4, 4.1], [90.2, -203.1, 8.0], [93.0, -201.7, 10.3], [102.4, -200.3, 5.2], [82.1, -195.4, 7.5], [91.5, -194.0, 9.8], [94.3, -192.6, 8.0], [103.7, -191.2, 6.2], [76.6, -187.7, 4.1], [83.5, -186.3, 9.2], [86.3, -184.9, 7.5], [95.7, -189.8, 9.8], [105.1, -188.4, 4.8], [77.9, -178.6, 5.2], [84.8, -177.2, 6.9], [87.6, -182.1, 9.2], [97.0, -180.7, 7.5], [106.4, -179.3, 5.9], [79.2, -175.8, 6.2], [79.5, -174.4, 8.6], [88.9, -173.0, 6.9], [98.3, -171.6, 9.2], [101.1, -170.2, 4.5], [80.6, -166.7, 4.8], [80.9, -165.3, 10.3], [90.3, -163.9, 8.6], [99.7, -168.8, 6.9], [102.5, -167.4, 5.5], [75.3, -157.6, 5.9], [82.2, -156.2, 8.0], [91.6, -161.1, 10.3], [94.4, -159.7, 8.6], [103.8, -158.3, 4.1], [76.7, -154.8, 4.5], [83.6, -153.4, 9.8], [93.0, -152.0, 8.0], [95.8, -150.6, 10.3], [105.2, -149.2, 5.2], [78.0, -145.7, 5.5], [84.9, -144.3, 7.5], [87.7, -142.9, 9.8], [97.1, -147.8, 8.0], [106.5, -146.4, 6.2], [79.3, -136.6, 4.1], [86.2, -135.2, 9.2], [89.0, -140.1, 7.5], [98.4, -138.7, 9.8], [101.2, -137.3, 4.8], [80.7, -133.8, 5.2], [81.0, -132.4, 6.9], [90.4, -131.0, 9.2], [99.8, -129.6, 7.5], [102.6, -128.2, 5.9], [82.0, -124.7, 6.2], [82.3, -123.3, 8.6], [91.7, -121.9, 6.9], [94.5, -126.8, 9.2], [103.9, -125.4, 4.5], [76.8, -115.6, 4.8], [83.7, -114.2, 10.3], [93.1, -119.1, 8.6], [95.9, -117.7, 6.9], [105.3, -116.3, 5.5], [81.3, -112.8, 5.9], [88.2, -111.4, 8.0], [91.0, -110.0, 10.3], [100.4, -108.6, 8.6], [109.8, -107.2, 4.1], [84.4, -103.7, 4.5], [91.3, -102.3, 9.8], [94.1, -100.9, 8.0], [103.5, -105.8, 10.3], [87.5, -94.6, 5.5], [87.8, -93.2, 7.5], [97.2, -98.1, 9.8], [106.6, -96.7, 8.0]]},
  "22 buissons du sommet et des pentes — vu": {"kind": "copse", "spots": [[-2.4, 14.6, 1.4], [-0.8, 12.8, 1], [1.2, 15, 1.2], [4.6, 13.2, 1.3], [6.4, 14.8, 1.2], [7.6, 11.2, 1.1], [4.4, 8, 1], [2, 8.8, 0.9], [9, 8.8, 1.3], [3.4, 18.4, 1.1], [-9.4, 17, 2], [-8.2, 16.4, 2.4], [-5.6, 18, 1.6], [-26, 12, 2], [-21, 30, 1.8], [-28, 20, 2.4], [-30, 25, 2.6], [-28.6, 14, 2.2], [-11, 5.4, 0.8], [-1.6, 17, 1.6], [0.8, 17.8, 1.5], [5.2, 18.2, 1.7], [7.6, 17.4, 1.5], [9.8, 15.2, 1.6], [11, 13.6, 1.4], [13.2, 12.6, 1.7], [-3.2, 18.6, 1.8], [-6.8, 16.8, 2.2], [14.4, 9.4, 1.5], [15.8, 12, 1.7], [5, 12, 1.1], [1, 10.8, 1], [-3.6, 14, 1.5], [-5, 17, 1.7], [13.8, 19.4, 2.4], [17.6, 15.2, 2], [19.6, 13.8, 1.7]]},
  "22 fourrés dans les failles et au pied des piliers — vu": {"kind": "copse", "spots": [[7.9, 19.6, 2.2], [8.8, 18.9, 2.6], [12.2, 18.2, 2.4], [13, 19, 2.6], [14.9, 18.6, 2.2], [17, 19, 2.6], [17.4, 16.6, 2.2], [19.8, 15.4, 2.4], [20.4, 11.6, 2.2], [21.4, 8.6, 2.4], [22, 3.4, 2.4], [2.8, 21.9, 1.8], [5.2, 22.6, 2], [-0.4, 21.2, 1.6], [12.2, 24.6, 2.6], [16.2, 23.4, 2.4], [19.4, 20.2, 2.6], [22, 15.6, 2.6]]},
  "22 broussailles entre les piliers — vu": {"kind": "scrub", "spots": [[-4.9, 15.2, 1.6], [-3.1, 19, 1.5], [-0.8, 20.1, 1.3], [1.1, 20.8, 1.6], [2.6, 19.9, 1.2], [4.8, 17.3, 1.3], [5.4, 20.6, 1.8], [7, 19.2, 1.5], [7.6, 16.6, 1.2], [8.9, 17.5, 1.9], [9.6, 14.4, 1.3], [10.3, 14.8, 1.5], [11.6, 17.4, 2], [12.6, 14.6, 1.4], [14.8, 8.6, 1.7], [13.6, 10.4, 1.4], [16.4, 13.6, 1.6], [17.4, 9.6, 1.7], [18.4, 5.2, 1.8], [19.4, 8, 1.6], [20.9, 3.4, 1.9], [21.6, 0.6, 1.8], [14.6, 15.6, 1.7], [10.6, 20.2, 1.8], [-1.8, 16.4, 1.2], [0.2, 14.2, 1], [2.4, 12.8, 1.1], [3.8, 15.4, 1], [6.2, 12.4, 1.1], [8.4, 12.8, 1], [1.6, 17.4, 1.1], [-6.4, 17.4, 1.4]]},
  "22 broussailles au bord de l’eau — vu": {"kind": "scrub", "spots": [[-11.6, 14.2, 1.2], [-9.4, 16.6, 1.1], [-7.2, 17.7, 1.3], [-5.2, 20, 1.1], [-3.2, 21.2, 1.2], [-1.6, 22.8, 1.1], [0.6, 24, 1.3], [2.6, 24.8, 1.5], [4.4, 25.8, 1.7]]},
  "16 petits arbres gris de l’éperon — vu": {"kind": "silverOlive", "spots": [[-2.4, 15.4, 2.6], [5.6, 21.4, 3.4]]},
  "16 arbres clairs du pied de l’éperon — vu": {"kind": "oak", "spots": [[7.6, 24.8, 3.8], [11.4, 24.2, 4.2], [14.4, 22.6, 3.2]]},
  "13 pierres au bord de l’eau — vu": {"kind": "rock", "spots": [[-12.8, 14, 0.5], [-11.2, 15.4, 0.6], [-10.2, 16.6, 0.4], [-9.3, 17.7, 0.55], [-7.8, 18.4, 0.6], [-6.6, 19.8, 0.45], [-5.4, 20.8, 0.6], [-3.9, 21.4, 0.5], [-3, 22.8, 0.62], [-1.8, 23.8, 0.5], [-0.3, 24.5, 0.6], [0.7, 25.6, 0.55], [2.2, 26.1, 0.62], [3.4, 26.6, 0.5], [4.8, 27.9, 0.6]]},
  "23 pierres de la rive du jardin — vu": {"kind": "rock", "spots": [[-15.4, 14.6, 0.5], [-14.8, 16.6, 0.6], [-12.9, 18.2, 0.5], [-12.6, 20.4, 0.62], [-11.2, 22, 0.5], [-9.9, 23.6, 0.6], [-9.7, 25.3, 0.62], [-7.9, 25.9, 0.55], [-7.2, 27.6, 0.62], [-6.2, 29, 0.6], [-4.4, 30.2, 0.62]]},
  "23 broussailles de la rive du jardin — vu": {"kind": "scrub", "spots": [[-14, 18.4, 1.3], [-13.4, 21, 1.6], [-12.4, 23.4, 1.4], [-11.2, 24.4, 1.8], [-10, 26.4, 1.3], [-8.6, 27.6, 1.7], [-7.8, 30, 1.5], [-10.2, 29.2, 1.2], [-13.2, 25.8, 1.4], [-14.8, 26.6, 1.2], [-17.4, 28.2, 1.5], [-19.2, 29, 1.6], [-12.2, 30.2, 1.6], [-15.8, 30.4, 1.4], [-21.6, 28, 1.7]]},
  "16 jeunes arbres de la rive du jardin — vu": {"kind": "oak", "spots": [[-12.6, 25, 3.3], [-16.2, 28.2, 2.8], [-20.6, 29.6, 3.4]]},
  "17 cyprès — vu": {"kind": "cypress", "spots": [[2, 19.2, 7.3], [3.8, 17.6, 4.9]]},
  "23 muret du premier plan — vu": {"kind": "wall", "size": 0.8, "line": [[-11.2, 25.6], [-8, 29.4]]},
  "3 marches de la maison du premier plan — vu": {"kind": "step", "size": 1.6, "on": 4, "at": [0, 3.1]},
  "13 éboulis au bord du bras d’eau — vu": {"kind": "rubble", "size": 1.2, "line": [[-13, 12.9], [-7.4, 17.5], [-3.6, 20.5], [0, 23.8], [3.2, 25.4]]},
  "24 fenêtres de l’auberge — vu": {"kind": "pane", "size": 0.75, "on": 0, "spots": [[-4.8, 4.02, 3.7], [-0.2, 4.02, 3.9], [3.2, 4.16, 3.7], [6, 4.12, 3.7]]},
  "24 appliques de l’auberge — vu": {"kind": "sconces", "on": 0, "spots": [[-6.7, 4.5, 2.3], [-2.6, 4.5, 2.3], [1.8, 4.5, 2.3], [5.4, 4.5, 2.3]]},
  "24 lumière de la porte du milieu — vu": {"kind": "spill", "size": 5, "on": 0, "at": [-0.3, 5]},
  "24 lumière des appliques sur la cour — vu": {"kind": "spill", "size": 7, "at": [-3, 1.5]},
  "24 lumière de la porte de gauche — vu": {"kind": "spill", "size": 4.2, "on": 0, "at": [-4.8, 5]},
  "24 lumière de la porte de droite — vu": {"kind": "spill", "size": 4.2, "on": 0, "at": [3.7, 5]},
  "25 galerie de la tour, face avant — vu": {"kind": "pane", "size": 0.8, "on": 1, "turn": 0, "spots": [[-0.6, 1.75, 11.9], [0.6, 1.75, 11.9]]},
  "25 galerie de la tour, face de gauche — vu": {"kind": "pane", "size": 0.8, "on": 1, "turn": -90, "spots": [[-0.6, 1.75, 11.9], [0.6, 1.75, 11.9]]},
  "25 galerie de la tour, face de droite — caché": {"kind": "pane", "size": 0.8, "on": 1, "turn": 90, "spots": [[-0.6, 1.75, 11.9], [0.6, 1.75, 11.9]]},
  "25 galerie de la tour, face arrière — caché": {"kind": "pane", "size": 0.8, "on": 1, "turn": 180, "spots": [[-0.6, 1.75, 11.9], [0.6, 1.75, 11.9]]},
  "25 appliques du pied de la tour — vu": {"kind": "sconces", "on": 1, "spots": [[-1.1, 1.7, 2], [1.1, 1.7, 2]]},
  "26 reflet de l’arche — vu": {"kind": "glints", "size": 0.6, "rows": 9, "up": -6.24, "spots": [[-14.3, 13, 0.9], [-13.7, 13.6, 1.3], [-13, 14.6, 0.8], [-12.6, 15.4, 1.5], [-12, 15.6, 1.1], [-11.4, 16.8, 0.8], [-10.6, 17.6, 1.2]]},
  "26 reflets de la maison et de l’éperon dans le bras — vu": {"kind": "glints", "size": 0.5, "rows": 9, "up": -6.24, "spots": [[-7.8, 20.6, 1], [-7.2, 21.2, 1.4], [-6.7, 21.4, 0.8], [-4.2, 23.6, 1.5], [-3.6, 24.2, 1], [-3.1, 24.1, 1.3], [1, 27.2, 1.1], [1.6, 27.6, 1.4]]},
  "28 fenêtres de la maison du premier plan — vu": {"kind": "pane", "size": 0.5, "on": 4, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 appliques de la maison du premier plan — vu": {"kind": "sconces", "on": 4, "spots": [[-0.9, 3.1, 1.7], [0.9, 3.1, 1.7]]},
  "28 lumière de sa porte — vu": {"kind": "spill", "size": 1.8, "on": 4, "at": [0, 3.6]},
  "28 fenêtres du hameau, milieu — vu": {"kind": "pane", "size": 0.5, "on": 5, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 fenêtres du hameau, droite — vu": {"kind": "pane", "size": 0.5, "on": 6, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 fenêtres du hameau, bas — vu": {"kind": "pane", "size": 0.5, "on": 7, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 fenêtres de la maison haute — vu": {"kind": "pane", "size": 0.8, "on": 8, "spots": [[-2.6, 3.42, 1.85], [-0.6, 3.42, 1.85], [1.8, 3.42, 1.85]]},
  "30 lampes du chemin, du jardin et de la vigne — vu": {"kind": "lamp", "spots": [[-10, 9.4, 0.8], [-15.8, 24.4, 0.7], [-20.8, 15.2, 0.7], [28, 2, 0.9], [34.4, -8, 0.9], [38.2, -32, 0.9]]},
  "29 lampes de l’autre rive — vu, places supposées": {"kind": "bulbs", "size": 0.3, "up": 0, "spots": [[97.2, -50, -38.6], [93.4, -64, -39], [88.4, -79, -38.8], [85.3, -94, -39], [76.7, -113, -38.7], [76.4, -131, -39], [76.0, -151, -38.6], [75.6, -171, -39], [75.2, -192, -38.8]]},
  "29 leurs reflets — vu": {"kind": "glints", "size": 0.85, "rows": 20, "up": -40.9, "spots": [[94.2, -50, 3.7], [90.4, -64, 3.0], [85.4, -79, 3.4], [82.3, -94, 3.0], [73.7, -113, 3.5], [73.4, -131, 3.0], [73.0, -151, 3.7], [72.6, -171, 3.0], [72.2, -192, 3.4]]},
  "29 lampes du chemin et des vignes d’en face — vu, places supposées": {"kind": "bulbs", "size": 0.32, "up": 0, "spots": [[112, -66, -30.4], [112, -97, -30.6], [112, -120, -28.8], [112, -141, -26.4], [111, -186, -22.6], [110, -218, -21.4], [134, -88, -24], [150, -121, -17.2], [141, -171, -15.7], [164, -84, -13.9], [166, -150, -9.3], [190, -120, -5]]}
}
```

À quoi s'ajoutent, dans le fichier seulement, les 679 `clump` des versants, en 31 éléments, un par tranche de 3 m d'altitude (« 16 bois des versants ») : semés par un script, à 7,5 à 19 m l'un de l'autre, chacun à la hauteur du sol sous lui.

**Genres ajoutés à `dressing.ts`**, choix de l'agent :

- `bluff` : piliers d'une falaise de calcaire, à cannelures, dans le maillage du sol fin.
- `scarp` : barre de calcaire vue de loin, piles et failles de largeurs inégales, qui sort du versant et y rentre. 660 triangles.
- `vines` : une arête continue par rang, au pied sombre ; à moins de 90 m du village, des rameaux en cassent le bord.
- `clump` : arbre d'un versant lointain, six rameaux en cartes, 12 triangles.
- `copse` (fourrés de toute hauteur, sans ombre), `battlement` (muret à merlons), `dyke` (muret vu de loin, deux faces et un dessus inégal), `roses`.
- `glints` : le reflet d'une lampe sur de petites vagues, en tirets couchés, inégaux, plus serrés au pied de la lampe (additive glow decals). Il remplace ici `gleam`, dont les rides faisaient des barreaux d'échelle ; `gleam` ne change pas, et reste aux Alpes et à Lille.

Aucun genre d'un autre village n'a changé.

**Hors de sa dalle** (choix de l'agent) : la falaise, les bois du fond et la fin de la berge sont sur la dalle voisine, dont celle du village ne connaît pas la hauteur. L'essai l'accepte pour ce qui dit la sienne (`up`), et pour cela seul (`decor.test.ts`).

**Roche à fissures verticales** (`Rock`, troisième nombre, `build/styles.ts`) : l'image de la roche est resserrée en largeur et étirée en hauteur, 1,8 fois ici, 1 ailleurs. Le même programme pour tous les villages.

**Eau calme** (`scene/materials.ts`, choix de l'agent) : l'écume suit la hauteur des vagues que dit la fiche de style (quatrième nombre de `water`) ; au-dessus de 0,35, rien ne change, donc rien au lac des Alpes. Ici, 0,1. **Reflets** : un `gleam` ne se dessine plus quand l'œil est sous son eau, comme depuis la voie, 9 à 15 m sous la cour.

## Le replat

Les deux places ont été mesurées, sur les modèles puis avec `perch.test.ts`, dans une copie du vol libre (branche `feat/vol-libre-villages`).

| | Galerie de la tour | **Terrasse crénelée : retenue** |
|---|---|---|
| Sol | plat, y 12,63, 2,8 m de côté | plat, y 4,2, 9,3 × 4,6 m avant l'échelle |
| Au-dessus | toit | ciel |
| Sortie | **0,5 m** entre le sol et le bord du toit : elle ne passe pas, d'aucun des quatre côtés | libre, par-dessus un créneau de 0,75 m |

```ts
ledge: { at: [3.4, 4.2, 1.2], way: 90, above: 0.4 } // `terrasse`, dans build/styles.ts
```

- **`above` est à ajouter par la branche du vol libre**, pas par ce village : il n'existe pas encore. La vue d'arrivée regarde d'en haut (`ABOVE`, 0,65 rad, dans `scene/perch.ts`), réglée pour des replats en haut d'une tour. Celui-ci est au niveau de la cour : à 0,65 le village sort par le haut de l'image. De 0,3 à 0,5, tout passe. Changer la valeur pour tous casse trois autres villages (testé à 0,5, 0,45 et 0,4). Il faut donc un champ facultatif, 0,65 par défaut : `above?: number` dans `Ledge`, et `above` à la place de `ABOVE` dans `perchOf`. Tant qu'il manque, l'essai de la vue d'arrivée échoue pour ce village, et lui seul.
- **Vérifié avec `above` à 0,4** : sol plat, 1,9 m libre, envol et retour sans rien toucher, rien ne la cache, village dans l'image sur téléphone et ordinateur, aller et retour du quai à la terrasse sans toit, mur ni arbre.
- **À la pose, rien n'est écrit pour le replat** : la fiche de style n'a pas encore ce champ sur cette branche.
- `perch.test.ts` ne lit que les haltes de `lyon-valensole` : il faut lui ajouter `mulhouse-besancon`.

## Le budget

Limites : 450 000 triangles et 150 appels par vue, vue tournée et vol libre compris. Compté le 2026-12-30, village posé, tour 16.

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 126 à 129, tous les 100 m, cinq écrans | 334 516 (km 126,3) | 120 | 0 sur 190 |
| Le même, vue tournée, trois écrans | 384 009 (km 127,1) | 128 | 0 sur 114 |
| Vol libre autour du village, 2 989 872 vues, à 3 et 8 m de haut | **437 016** | **135** | 0 |

- **Poids du village** : 84 889 triangles pour 85 000 permis, dont 27 798 pour les neuf bâtiments. Le reste : bois, vignes et fourrés 20 946, sol fin, falaise et piliers 13 388, petites pierres et buissons 9 372, murs, arbres et ce qui porte ombre 6 870, terre 4 429, lumières 2 086.
- **Ce qui a payé les ajouts** : 6 188 triangles ôtés aux quatre modèles à toit (`reduire.mjs`), les murets d'en face en deux faces au lieu de blocs, les arbres du moteur retirés des bois du décor.
- **Marge** : 12 984 triangles en vol libre, 111 dans le village. Tout ajout remplace quelque chose.
- **Si la place manque** : `thin` à 0,5 d'abord ; puis les `clump` des versants, un sur deux.

## Ce qui n'est pas vérifié

- Un vrai téléphone : fluidité et mémoire.
- L'effet du nouveau nom et du nouveau lieu de la halte sur les messages du jeu.
- L'arrivée à la halte et la descente de la cabine : tenues par les essais, pas regardées image par image.
- La dalle voisine absente ou en retard : les bois et la falaise posés sur elle flotteraient un instant. Jamais vu, pas cherché.
- Les images des seize tours viennent d'une page ouverte sur la carte graphique du Mac, pas du rendu logiciel de `outils/capture.mjs`.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 13 | Pilier de falaise calcaire | un bloc seul | 34 | Calanque, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 et 2 | tout | halte, style, bâtiments, étages et bras d'eau aux places du plan | — |
| 3 et 4 | rive d'en face plate, pas de falaise, vignes absentes, piliers en boules | Doubs vidé et reposé à plat ; versant, falaise et talus modelés ; `bluff`, `vines`, `dyke` | 405 996 et 133 en vue tournée |
| 5 et 6 | rangs de vigne illisibles, tuiles saumon, arbres d'en face en boules pâles, nuit : lampes et reflets mal placés | rangs tournés vers l'œil et écartés ; tuiles ramenées à l'or ; `copse` sur la rive ; lampes de la galerie et de la rive, reflets posés sur l'eau | — |
| 7 à 9 | reflets trop forts, lampes cachées par les fourrés, flanc trop nu | reflets divisés par deux, lampes au ras de l'eau, une vingtaine de fourrés de plus, murets d'en face allégés | voir « Le budget » |
| 10 et 11 | vus de la voie, sous le bras d'eau, ses reflets flottaient dans le ciel ; roche trop blanche | un reflet n'a plus de largeur vu de dessous l'eau (`scene/materials.ts`, tous les `gleam`) ; roche plus ocre | les mêmes |
| 12 à 14, œil neuf | falaise d'en face en boîte ; fond en boules pâles ; roche beige, ronde et nue ; tuiles trop grosses et trop jaunes ; vigne en tirets ; rive lisse | `scarp` ; collines remodelées, bois en `clump` ; roche grise à fissures verticales, fourrés et broussailles ; `retuiler.mjs` ; `vines` en arêtes ; rive cassée, pierres | voir « Le budget » |
| 15 et 16, œil neuf | reflets en échelles ; toits trop sombres ; bout de falaise coupé net ; arbres ronds au bord de la vigne | `glints` ; couleurs des tuiles mesurées contre la photo ; arbres aux deux bouts de la barre ; `copse` | voir « Le budget » |

### Ce qui reste, comparé à la photo, du plus visible au moins visible

1. **Le fond, au-delà de 480 m** : grandes facettes vert d'eau et ciel bleu, là où la photo ferme l'image par des bois. C'est le lointain du moteur, commun à la ligne : laissé.
2. **La nuit** : ciel violet, sans lune ni son reflet dans le méandre ; sol et rangs de vigne tirent sur le brun ; les lampes du chemin d'en face sont à demi cachées.
3. **L'eau** : le bras d'eau est plus clair et plus bleu que sur la photo (62-87-92 contre 35-45-28), et le méandre ne reflète pas ses bois. Une seule teinte d'eau par village.
4. **La cour** : sol lisse et beige, sans gravier.
5. **L'éperon** : piliers à grandes facettes, sans l'ocre de la photo ; une couture sombre entre la cour et la terrasse.
6. **Hors du cadre de la photo** : l'herbe sèche du moteur, jaune pâle, borde nos terres de plaques aux bords en escalier, à gauche et au fond, vues en vol libre. Déjà là avant ce passage ; commun à la ligne.
