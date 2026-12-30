# La Boucle des Tuiles (09-doubs) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; **posé dans le jeu le 2026-12-30**, de jour et de nuit, en onze tours. Reste la comparaison par un agent neuf et l'essai sur téléphone. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `mulhouse-besancon`, bord de la falaise qui domine le Doubs, face à Hyèvre, **(960 122 ; 6 701 444)**, façade 125°, regard 305°. Halte `baume-les-dames` **déplacée du km 134,56 au km 127,44**, sorte `mast` → `stilts` ; ni ligne, ni raccord, ni trajet, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et pont refaits d'après la photo, tour et maison d'après les pièces ; maison haute et terrasse en surplomb d'après deux images nouvelles ; `village-doubs-{auberge,tour,maison,pont,maison-haute,terrasse}.glb`, vus sur leurs quatre côtés. **196 crédits dépensés**
- **Reste à faire** : le replat, dont le réglage `above` est ajouté par la branche du vol libre (« Le replat »)
- **Dernière comparaison** : tour 11, le 2026-12-30, par l'agent qui l'a posé. `node outils/capture.mjs --page village --ligne mulhouse-besancon --style doubs --place=3.6,57.8,15.8,3.6,16.9,41.8 --ciel soleil --ciel nuit`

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
| `village-doubs-auberge.glb` | 16,19 × 10,00 × 10,26 m | 7 992 | 991 Ko | trois portes en arc sur +Z : x −4,8, −0,2 et 3,7 |
| `village-doubs-tour.glb` | 4,69 × 18,00 × 4,68 m | 4 996 | 735 Ko | sur +Z, 1,6 à 1,7 m ; galerie ouverte vers y 13 |
| `village-doubs-maison.glb` | 6,61 × 6,10 × 6,92 m | 3 000 | 752 Ko | sur +Z, sous la gouttière, 1,9 m environ |
| `village-doubs-pont.glb` | 11,51 × 5,00 × 4,10 m | 2 998 | 697 Ko | aucune ; arc de 7,4 m d'ouverture |
| `village-doubs-maison-haute.glb` | 10,61 × 8,50 × 8,31 m | 3 000 | 783 Ko | sur +Z, à gauche (x −2,8), 1,15 m environ |
| `village-doubs-terrasse.glb` | 10,19 × 5,00 × 6,12 m | 3 000 | 662 Ko | aucune ; sol à y 4,2 environ, ouvert vers −X, consoles vers +X |

**Le replat où l'abeille se pose** : la terrasse crénelée, pas la tour (section « Le replat »).

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Maison | tuiles vernissées en grandes taches ; la photo a un damier de petites tuiles | moyen |
| Maison | 25 à 35 % moins haute que celle de la photo, pour la même largeur | moyen |
| Maison haute | porte de 1,15 m, plus basse que la règle de 1,6 m : l'agrandir ferait une maison de 12 m ; à cacher par une marche ou un arbre, comme sur la photo | moyen |
| Maison haute | plus longue que celle de la photo (10,6 m contre 6 à 7) ; damier en taches | faible |
| Terrasse | pierre encore un peu plus brune que la photo, éclaircie par `tint`. Un jour qui traversait le parapet a été bouché | faible |
| Pont | chaussée plate ; sur la photo elle monte vers la cour | moyen |
| Auberge | toit un peu plus rouge et plus vif que la photo ; les tuiles jaunes, saumon au soleil du jeu, ont été ramenées à l'or de la photo (`tuiles.mjs --glazed`) sur les quatre toits | faible |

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
| La falaise d'en face, 90 m de long | un gradin de 20 à 24 m, à bord de 3 m, en ligne brisée ; culture `ROC` sur sa face | à 330 m du centre, hors du sol fin : ni `rock` ni `crag` n'y ont de matière de roche |
| Le talus de la vigne sous l'éperon | sept `way` côte à côte, de −19,7 à −41 | la vraie falaise tombait à pic dans l'eau ; la photo a une pente plantée |
| Le devant de l'éperon | deux entailles, `up` −7,2 et −15, à bord de 0,6 et 1 m, et des piliers `crag` devant | la photo a des piliers verticaux |
| Vallon, bras d'eau, jardin, rond planté, chemins, cour, socles | comme au plan | le sommet plat, et l'eau à −6,3 |

**Terrassement** : remblai de 1,6 à 2,7 m sous la cour, l'auberge et la tour ; 0 à 1 m sous le hameau, 2 m de déblai pour sa maison du bas ; 2,4 m de déblai pour le jardin, 6 m pour le lit du bras d'eau.

- `woods`, dans l'ordre : sol sombre sous les fourrés d'en face, sans arbre du moteur ; pied de la falaise ; dessus de la falaise ; versant de droite ; plateau derrière l'auberge, deux fois ; bord de la vigne ; derrière le hameau ; gauche.
- `cleared` ouvre la vue sur le Doubs derrière l'auberge et la tour.
- **Deux cultures ajoutées** dans `CROPS` (`moteur/src/build/crops.ts`), sans effet ailleurs : `VIG`, la terre sous nos vignes ; `ROC`, la face nue d'une falaise plus loin que le sol fin.

Les nombres exacts, dans `referentiel/lignes/mulhouse-besancon/decor.json` :

```json
"land": {
  "z": 311.4, "drained": true,
  "line": [[-185, -60], [-72, 40], [-40, 66], [44, 66], [190, 20], [275, -60], [300, -400], [240, -470], [60, -470], [-185, -330]],
  "water": [
    {"up": -6.3, "line": [[-27, 1.5], [-24, -0.5], [-20.5, 4], [-15.6, 8.8], [-13.6, 13.9], [-7.6, 18.4], [-4, 21.3], [-0.4, 24.5], [2.7, 26.1], [7.6, 28.4], [8.2, 31], [4, 32.4], [-3.8, 31], [-6, 27.7], [-9.4, 23.9], [-12.8, 19.1], [-16.7, 13.2], [-21, 8.2]]},
    {"up": -40.95, "line": [[66, 59.1], [54, 38], [52, 10], [52, -32], [47, -54], [37, -74], [18, -102], [14, -130], [12, -159], [5, -240], [-2, -328], [0, -405], [4, -470], [73, -470], [75, -338], [78, -269], [81, -214], [80, -154], [84, -109], [88, -77], [104, -29], [115, 0], [130, 38.9]]}
  ],
  "levels": [
    {"way": [[104, -285, -18], [230, -285, 2], [260, -285, 6]], "size": 50, "fade": 20},
    {"way": [[112, -230, -20.0], [215, -230, 11.0], [245, -230, 17.0]], "size": 60, "fade": 22},
    {"way": [[112, -180, -24.0], [215, -180, 7.0], [245, -180, 13.0]], "size": 60, "fade": 22},
    {"way": [[112, -130, -28.0], [215, -130, 3.0], [245, -130, 9.0]], "size": 60, "fade": 22},
    {"way": [[112, -80, -32.0], [215, -80, -1.0], [245, -80, 5.0]], "size": 60, "fade": 22},
    {"up": 20, "fade": 38, "line": [[205, -360], [290, -350], [296, -398], [238, -466], [130, -466], [125, -400]]},
    {"up": 18, "fade": 3, "line": [[86, -338], [92, -331], [97, -335], [104, -327], [109, -333], [118, -326], [124, -331], [124, -400], [92, -400]]},
    {"up": 24, "fade": 3, "line": [[118, -326], [124, -331], [133, -324], [141, -330], [149, -322], [156, -328], [166, -320], [172, -326], [185, -400], [120, -400]]},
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
    {"up": -7.4, "fade": 1.2, "line": [[-27, 1.5], [-24, -0.5], [-20.5, 4], [-15.6, 8.8], [-13.6, 13.9], [-7.6, 18.4], [-4, 21.3], [-0.4, 24.5], [2.7, 26.1], [7.6, 28.4], [8.2, 31], [4, 32.4], [-3.8, 31], [-6, 27.7], [-9.4, 23.9], [-12.8, 19.1], [-16.7, 13.2], [-21, 8.2]]},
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
    {"height": 8, "trees": 45, "line": [[108, -212], [103, -260], [98, -300], [86, -326], [72, -330], [76, -240], [77, -212]]},
    {"height": 11, "trees": 90, "line": [[98, -262], [200, -285], [240, -300], [170, -312], [90, -320]]},
    {"height": 12, "trees": 120, "line": [[92, -342], [170, -332], [255, -325], [290, -400], [235, -460], [130, -460], [95, -400]]},
    {"height": 10, "trees": 80, "line": [[222, -120], [262, -80], [285, -300], [215, -300]]},
    {"height": 10, "trees": 150, "line": [[-180, -75], [-75, -62], [-30, -60], [-12, -90], [-14, -150], [-60, -200], [-180, -200]]},
    {"height": 12, "trees": 160, "line": [[-180, -205], [-60, -205], [-16, -155], [-10, -230], [-14, -330], [-130, -330], [-184, -320]]},
    {"height": 4, "trees": 14, "line": [[53, -32], [57, -32], [58, 16], [53, 14]]},
    {"height": 9, "trees": 36, "line": [[-70, -48], [-52, -48], [-36, -46.5], [-14, -40], [-18, -50], [-40, -62], [-66, -58]]},
    {"height": 8, "trees": 22, "line": [[-70, -36], [-58, -30], [-46, -6], [-44, 14], [-60, 24], [-70, 20]]}
  ],
  "crops": [
    {"code": "VIG", "rows": 18, "line": [[25, 23], [42, 23], [43, -44], [38, -59], [29, -44]]},
    {"code": "VIG", "rows": 8, "line": [[46, 16], [52, 14], [53, -28], [47, -30]]},
    {"code": "VIG", "rows": 15, "line": [[115, -62], [163, -50], [161, -119], [115, -136]]},
    {"code": "VIG", "rows": 78, "line": [[115, -138], [161, -122], [165, -198], [115, -202]]},
    {"code": "VIG", "rows": 20, "line": [[115, -204], [169, -200], [177, -252], [122, -233]]},
    {"code": "VIG", "rows": 5, "line": [[166, -58], [211, -68], [215, -241], [179, -247], [169, -190]]},
    {"code": "ROC", "rows": 0, "line": [[86, -341], [92, -334], [97, -338], [104, -330], [109, -336], [118, -329], [124, -334], [133, -327], [141, -333], [149, -325], [156, -331], [166, -323], [172, -329], [173, -317], [167, -311], [157, -319], [150, -313], [142, -321], [134, -315], [125, -322], [119, -317], [110, -324], [105, -318], [98, -326], [93, -322], [87, -329]]},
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
| 3 | Maison du premier plan, porte de bois, deux marches | gauche, en bas | jour | absent | fort | réutiliser | modèle `maison`, 6,4 m de haut ; genre `step` | non | fait : 25 % moins haute, et ses tuiles sont plus grosses |
| 4 | Hameau : trois maisons basses et une maison haute, un bout de toit entre deux arbres | haut gauche | jour | absent | fort | réutiliser | modèles `maison` trois fois et `maison-haute` | non | fait : trois maisons basses et la haute ; un seul modèle pour les trois |
| 5 | Terrasse crénelée en surplomb, portée par un arc, au-dessus de la rivière | droite de la tour | jour | absent | fort | réutiliser | modèle `terrasse` | non | fait : un peu plus brune ; consoles moins marquées |
| 6 | Pont de pierre à une arche | gauche | jour | absent | fort | réutiliser | modèle `pont` | non | fait : chaussée plate |
| 7 | Éperon rocheux : sommet plat, flancs raides | centre | jour | absent | fort | code | le vrai plateau et sa vraie falaise ; relief modelé devant et à gauche | oui | fait : piliers `crag`, flancs taillés dans le relief |
| 8 | Cour de gravier clair | devant l'auberge | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | fait : plus lisse et plus chaude, sans cailloux |
| 9 | Parapets de pierre à créneaux, bas | bord avant et arrière de la cour | jour | absent | fort | réutiliser | genre `parapet`, 1 m | non | fait : crénelé irrégulier, plus bas que sur la photo |
| 10 | Murs courbes de soutènement, à gauche de la cour et au-dessus du bras d'eau | gauche et centre | jour | absent | fort | réutiliser | genre `wall`, 1,8 à 2,2 m, ligne arrondie | non | fait |
| 11 | Chemin de gravier en pente, du pont à la cour, deux bornes de pierre à l'entrée | gauche du centre | jour | absent | fort | réutiliser | genre `paving`, 2,6 m ; `pillar` deux fois | non | fait : `paving` de 2,6 m ; bornes petites |
| 12 | Jardin rond de la maison : muret courbe, deux massifs de fleurs roses | bas gauche | jour | absent | moyen | réutiliser | `wall` de 1,2 m et `roses` | non | fait : `roses` : fleurs plus vives et plus grosses que sur la photo |
| 13 | Falaises en piliers gris et ocre, touffes entre elles, éboulis au bord de l'eau | flanc de l'éperon, surtout à droite | jour | absent | fort | réutiliser | genre `crag`, écrit pour cela ; `rubble` en bas | oui | fait : genre `crag`, choix de l'agent, à la place de `rock` ; moins de buissons entre eux |
| 14 | Bras d'eau sombre sous le pont | bas, au centre | jour | absent : il n'existe pas | fort | code | entaille du relief, 5 à 12 m de large, matériau `water` | non | fait : eau plus bleue |
| 15 | Grand méandre, large et lisse | droite, puis fond au centre | jour | partiel : le vrai Doubs, plus bas et plus loin | fort | réutiliser | son tracé vrai, vidé puis reposé à plat à 41 m sous la cour ; `cleared` ouvre la vue | oui | fait : eau posée à plat, plus bleue ; sans le reflet des bois |
| 16 | Arbres ronds : deux dans la cour, une dizaine dans le hameau, rideau au bord de l'eau | partout | jour | partiel : les vrais bois | fort | réutiliser | `oak`, 3 à 11 m, et `copse` sur la rive | non | fait : `oak` et `copse` ; les bois plus loin sont les boules du moteur, plus claires |
| 17 | Deux cyprès sur le flanc, un troisième dans la vigne d'en face | centre, et droite | jour | absent | moyen | réutiliser | genre `cypress`, 8, 5 et 5 m | non | fait |
| 18 | Vigne en rangs dans la pente, sous l'éperon, avec son chemin | bas droit | jour | absent | fort | réutiliser | genre `vines` sur la culture `VIG` ; `path` de 1,8 m | non | fait : genre `vines`, choix de l'agent |
| 19 | Vignes en terrasses sur l'autre rive, murets, chemin blanc | droite | jour | absent | fort | réutiliser | quatre `vines`, deux `dyke`, `path` de 3,4 m | oui | fait : quatre parcelles en pente, deux murets, un chemin ; ni marches ni murets en travers |
| 20 | Longue barre de falaise claire sur l'autre rive, une seconde plus loin | haut, droite et centre | jour | partiel : le vrai relief | fort | réutiliser | relief et culture `ROC` | oui | fait : la première, en plis droits trop réguliers ; la seconde, plus loin, non faite |
| 21 | Collines boisées à perte de vue, prés clairs, route qui longe l'eau | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | réglé : vrai relief gardé ; versants en grandes facettes, sans route |
| 22 | Buissons et arbustes accrochés aux flancs | éperon | jour | absent | moyen | réutiliser | `copse` | non | fait : une centaine de `copse` |
| 23 | Feuilles de vigne floues au premier plan ; muret dessous | bas gauche | jour et nuit | absent | faible | écarté | effet de l'appareil photo ; garder le muret, en `wall` | non | réglé : muret fait ; feuilles floues écartées, effet de l'appareil photo |
| 24 | Appliques entre les trois portes, portes éclairées de rouge, fenêtres allumées | auberge | nuit | absent | fort | réutiliser | `sconces`, quatre ; `pane`, quatre (y 3,7 à 3,9) ; `spill`, trois | non | fait : portes à peine éclairées de l'intérieur |
| 25 | Galerie de la tour en feu, pied et porte éclairés | tour | nuit | absent | fort | réutiliser | `pane` dans la galerie (y 11,9), deux `sconces` au pied | non | fait : quatre faces |
| 26 | Dessous de l'arche du pont doré, reflet dans l'eau noire | pont | nuit | absent | fort | code | lampe de la fiche de style, `gleam` sur l'eau | non | fait : trois reflets de lampe ; le dessous de l'arche est moins doré |
| 27 | Dessous de la terrasse et roche dorés | droite | nuit | absent | fort | code | comme le n° 26, avec le n° 5 | non | fait |
| 28 | Fenêtres et portes des maisons, appliques de la maison du premier plan | gauche | nuit | absent | fort | réutiliser | `pane`, `sconces` | non | fait |
| 29 | Lampes au bord du grand méandre, une douzaine, avec leur long reflet | fond et droite | nuit | absent | fort | réutiliser | `bulbs` au ras de l'eau, neuf, chacune avec son `gleam` | non | fait : neuf lampes et leur reflet ; rien sur le fond du méandre |
| 30 | Lampes du chemin de la cour, des vignes et de la route lointaine | partout | nuit | absent | moyen | réutiliser | genre `lamp` près du village, `bulbs` au loin | non | fait : six près du village, douze sur le chemin et dans les vignes d'en face ; aucune sur la route du fond |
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
  "9 parapet crénelé de la cour — vu": {"kind": "parapet", "size": 0.9, "up": 0, "line": [[-1.3, 7.1], [0, 5.1], [3.3, 1.6], [7.4, 0.2]]},
  "9 mur sous ce parapet — vu": {"kind": "wall", "size": 2.4, "up": -2.5, "line": [[-1.2, 7.3], [0.1, 5.3], [3.4, 1.8], [7.5, 0.4]]},
  "9 parapet derrière la cour — vu": {"kind": "parapet", "size": 1.1, "up": 0, "line": [[4.6, -12.4], [9, -8.9]]},
  "10 mur courbe de gauche — vu": {"kind": "wall", "size": 2.6, "up": -2, "line": [[-10.9, 7], [-14.8, 3.7], [-18.9, -0.6], [-22, -5.4], [-22.8, -8.1], [-20.6, -10.8]]},
  "10 mur rond entre le pont et la cour — vu": {"kind": "wall", "size": 2.9, "up": -4.1, "line": [[-10.6, 8.6], [-9.4, 11.6], [-6.2, 12.2], [-3.1, 11.7], [-1.4, 8.2]]},
  "11 bornes — vu": {"kind": "pillar", "spots": [[-10.6, 6.9, 1.1], [-9.7, 6.3, 1.1]]},
  "12 muret du jardin — vu": {"kind": "wall", "size": 1.2, "up": -3.9, "line": [[-19.4, 27.4], [-17.2, 26.6], [-15.8, 25.8], [-14.4, 24.8], [-13.4, 23.4], [-13.3, 21.6], [-14.9, 18.6]]},
  "8 cour de gravier — vu": {"kind": "yard", "line": [[-15.2, -11], [-20.4, -10.4], [-22.4, -8], [-21.6, -5.4], [-18.5, -0.9], [-14.5, 3.2], [-10.9, 6.4], [-8.4, 7.4], [-5, 4.4], [-1.5, 6.8], [-0.2, 4.9], [3.2, 1.4], [7.6, 0], [11, 1.5], [14.6, -1.5], [12.6, -6.6], [9, -8.8], [5.4, -12.2], [-3, -20]]},
  "5 sol de la terrasse — vu": {"kind": "court", "on": 3, "up": 0.1, "line": [[-5, -2.2], [4.4, -2.2], [4.4, 2.2], [-5, 2.2]]},
  "11 chemin du pont à la cour — vu": {"kind": "paving", "size": 2.6, "line": [[-11.8, 8], [-10.2, 7.7], [-7.4, 5.8], [-4.4, 3]]},
  "12 massifs roses — vu": {"kind": "roses", "spots": [[-19.4, 24.2, 1], [-18.5, 23.5, 1.1], [-17.7, 24, 0.9], [-17.4, 23, 0.8]]},
  "12 second massif rose — vu": {"kind": "roses", "spots": [[-16.2, 22.4, 1], [-15.3, 21.8, 1.1], [-15.5, 20.8, 0.9]]},
  "16 arbres de la cour — vu": {"kind": "oak", "spots": [[-5.4, 8.5, 5.6], [-15.8, -1.6, 5.6]]},
  "16 arbres du vallon et du hameau — vu, distances supposées": {"kind": "oak", "spots": [[-22.2, 8.4, 6.7], [-28.7, -10.7, 4.6], [-29.5, -6.5, 4.8], [-24.2, -4.5, 4.1], [-37.7, -5.5, 7], [-36.8, 0.7, 7.4], [-45.1, -22.6, 5.9], [-48.4, -20.2, 7.6], [-55.6, -37.9, 11], [-31, -40, 6.5], [-25, -36, 6.5], [-19, -33, 7], [7.8, -24.7, 6.1], [14.2, -12, 2.8], [-42, -9, 6], [-47, -14, 7.5], [-40, -31, 5.5], [-27, -30, 5]]},
  "13 falaises, masse de gauche — vu": {"kind": "crag", "size": 2, "line": [[-3.6, 19.4, -3.8], [-1, 20.8, -3.2], [1.5, 21.2, -3.2], [4.4, 20.4, -3], [7.2, 19.4, -2.6]]},
  "13 son pied dans l’eau — vu": {"kind": "crag", "size": 1.6, "line": [[-1.5, 22.2, -5], [1.6, 23.8, -5], [4, 24.8, -5.2], [6.4, 24, -5.2]]},
  "13 falaises, masse du milieu — vu": {"kind": "crag", "size": 2.2, "line": [[8.2, 17.6, -2.6], [10.6, 16.6, -2.6], [12.8, 15.4, -2.8]]},
  "13 son pied — vu": {"kind": "crag", "size": 2.4, "line": [[13.4, 21.8, -9], [15.8, 20.4, -9], [18.6, 17.2, -10.4], [20.8, 13.4, -11.4]]},
  "13 falaises, le grand pilier de droite — vu": {"kind": "crag", "size": 2.6, "line": [[13.4, 17.6, -5], [15.6, 16.8, -6], [18.4, 13.9, -7]]},
  "13 falaises sous la terrasse — vu": {"kind": "crag", "size": 2.4, "line": [[17.2, 11, -5.5], [18.8, 7.4, -6], [20.4, 3.6, -6.5], [21, 0, -7]]},
  "22 buissons — vu": {"kind": "copse", "spots": [[-7.6, 15, 2.4], [-6.2, 13.6, 2], [-5.4, 15.6, 2.6], [-9, 14.4, 2], [-3.6, 16.6, 1.9], [-10.4, 15, 1.8], [0.4, 12.6, 1.5], [3, 10.6, 1.3], [6.6, 9, 1.4], [8, 5.4, 1.6], [10, 7.4, 1.5], [-1.4, 18, 1.5], [5.6, 16.6, 1.4], [9.4, 13, 1.6], [12, 11, 1.8], [7.4, 22.6, 2.4], [11.8, 19, 2.6], [12.4, 21.4, 3], [10, 23.4, 2.6], [6.4, 26.6, 2.4], [9, 26, 2.8], [19.6, 10.4, 2], [21.4, 6, 2.2], [-24, 7.6, 1.8], [-22.6, 10.4, 2], [-25.6, 5, 2.4], [-13.6, 20.2, 1.8], [-12, 22.4, 1.6], [-11.6, 25, 2], [-12.6, 27.4, 2.4], [-16.4, 29, 2], [-14.4, 28.4, 2.4], [-20, 30.4, 2.2], [-23.6, 29, 2.4], [-7, 30.6, 1.8], [-26.6, -13.8, 1.8], [-31.6, -14.4, 1.5], [-30.4, -3, 2.2], [-33, -1.6, 2.4], [-26.8, -1.6, 2], [-41, -17, 2.4], [-39, -22, 2], [-43.6, -29, 2.4], [-29, -27, 2], [-26, -24.6, 1.8], [-18, -26, 2.2], [-13.6, -27, 2.4], [-41, -3, 2.6], [-44, 3, 3], [-40, 6, 2.8], [-34, 6, 2.6], [-31, 10, 2.4], [-29, 4, 2.2]]},
  "18 vigne sous l’éperon — vu": {"kind": "vines", "size": 3, "rows": 2, "line": [[26, 22], [41, 22], [42.5, -44], [38, -58], [30, -44]]},
  "18 la même, sous son chemin — vu": {"kind": "vines", "size": 3, "rows": 2, "line": [[46, 16], [51, 14], [52, -28], [47, -30]]},
  "18 chemin de la vigne — vu": {"kind": "path", "size": 1.8, "line": [[41, 26], [43, 10], [44, -10], [44.7, -30], [45, -52]]},
  "19 vignes en terrasses d’en face, en bas à droite — vu, places supposées": {"kind": "vines", "size": 4, "rows": 15, "line": [[116, -64], [162, -52], [160, -118], [116, -134]]},
  "19 vignes en terrasses d’en face, au milieu — vu, places supposées": {"kind": "vines", "size": 4.2, "rows": 78, "line": [[116, -140], [160, -124], [164, -196], [116, -200]]},
  "19 vignes en terrasses d’en face, en haut — vu, places supposées": {"kind": "vines", "size": 4, "rows": 20, "line": [[116, -206], [168, -202], [176, -250], [124, -232]]},
  "19 vignes en terrasses d’en face, second rang — vu, places supposées": {"kind": "vines", "size": 4.6, "rows": 5, "line": [[167, -60], [210, -70], [214, -240], [180, -246], [170, -190]]},
  "19 chemin blanc de l’autre rive — vu, place supposée": {"kind": "path", "size": 3.4, "line": [[111, -52], [111, -94], [110, -150], [109, -223]]},
  "19 muret au bord du chemin d’en face — vu, place supposée": {"kind": "dyke", "size": 1.5, "line": [[114, -60], [114, -130], [113.6, -200]]},
  "19 muret entre les deux rangs de vignes d’en face — vu, place supposée": {"kind": "dyke", "size": 2.2, "line": [[164, -56], [164, -124], [167, -196], [176, -244]]},
  "17 cyprès de la vigne d’en face — vu": {"kind": "cypress", "spots": [[118, -137, 8]]},
  "10 mur entre la cour et le rond planté — vu": {"kind": "wall", "size": 1.4, "up": -1.35, "line": [[-6.6, 6.3], [-5, 4.7], [-1.7, 7]]},
  "16 fourrés de la berge d’en face — vu": {"kind": "copse", "spots": [[92.8, -205.2, 8.0], [102.2, -210.1, 3.9], [89.0, -198.9, 9.0], [98.4, -203.8, 7.5], [101.2, -202.4, 3.6], [85.1, -192.6, 6.5], [87.9, -191.2, 8.5], [97.3, -196.1, 7.0], [100.1, -194.7, 5.4], [84.1, -184.9, 6.0], [86.9, -189.8, 8.0], [96.3, -188.4, 6.5], [105.7, -187.0, 5.1], [83.0, -177.2, 9.0], [92.4, -182.1, 7.5], [95.2, -180.7, 6.0], [104.6, -179.3, 4.8], [81.9, -175.8, 8.5], [91.3, -174.4, 7.0], [94.1, -173.0, 9.0], [103.5, -171.6, 4.5], [80.9, -168.1, 8.0], [90.3, -166.7, 6.5], [99.7, -165.3, 8.5], [102.5, -163.9, 4.2], [79.8, -160.4, 7.5], [89.2, -159.0, 6.0], [98.6, -157.6, 8.0], [101.4, -156.2, 3.9], [85.4, -152.7, 7.0], [88.2, -151.3, 9.0], [97.6, -149.9, 7.5], [107.0, -154.8, 3.6], [84.3, -145.0, 6.5], [87.1, -143.6, 8.5], [96.5, -142.2, 7.0], [105.9, -147.1, 5.4], [83.2, -137.3, 6.0], [92.6, -135.9, 8.0], [95.4, -140.8, 6.5], [104.8, -139.4, 5.1], [82.2, -129.6, 9.0], [91.6, -128.2, 7.5], [94.4, -133.1, 6.0], [103.8, -131.7, 4.8], [81.1, -121.9, 8.5], [90.5, -126.8, 7.0], [99.9, -125.4, 9.0], [102.7, -124.0, 4.5], [86.7, -114.2, 8.0], [89.5, -119.1, 6.5], [98.9, -117.7, 8.5], [101.7, -116.3, 4.2], [88.8, -112.8, 7.5], [91.6, -111.4, 6.0], [101.0, -110.0, 8.0], [110.4, -108.6, 3.9], [89.5, -105.1, 7.0], [98.9, -103.7, 9.0], [101.7, -102.3, 7.5], [90.2, -97.4, 6.5], [99.6, -96.0, 8.5], [102.4, -94.6, 7.0], [90.9, -89.7, 6.0], [100.3, -88.3, 8.0], [109.7, -86.9, 6.5], [91.6, -82.0, 9.0], [101.0, -80.6, 7.5], [110.4, -79.2, 6.0], [98.9, -74.3, 8.5], [101.7, -72.9, 7.0], [99.5, -66.6, 8.0], [102.3, -65.2, 6.5], [100.2, -58.9, 7.5], [109.6, -63.8, 6.0], [100.9, -51.2, 7.0], [101.6, -49.8, 6.5]]},
  "22 buissons du sommet et des pentes — vu": {"kind": "copse", "spots": [[-2.4, 14.6, 1.4], [-0.8, 12.8, 1], [1.2, 15, 1.2], [4.6, 13.2, 1.3], [6.4, 14.8, 1.2], [7.6, 11.2, 1.1], [4.4, 8, 1], [2, 8.8, 0.9], [9, 8.8, 1.3], [3.4, 18.4, 1.1], [-9.4, 17, 2], [-8.2, 16.4, 2.4], [-5.6, 18, 1.6], [-26, 12, 2], [-21, 30, 1.8], [-28, 20, 2.4], [-30, 25, 2.6], [-28.6, 14, 2.2], [-11, 5.4, 0.8], [-1.6, 17, 1.6], [0.8, 17.8, 1.5], [5.2, 18.2, 1.7], [7.6, 17.4, 1.5], [9.8, 15.2, 1.6], [11, 13.6, 1.4], [13.2, 12.6, 1.7], [-3.2, 18.6, 1.8], [-6.8, 16.8, 2.2], [14.4, 9.4, 1.5], [15.8, 12, 1.7], [5, 12, 1.1], [1, 10.8, 1], [-3.6, 14, 1.5], [-5, 17, 1.7], [13.8, 19.4, 2.4], [17.6, 15.2, 2], [19.6, 13.8, 1.7]]},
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
  "26 reflet de l’arche — vu": {"kind": "gleam", "size": 0.17, "up": -6.24, "spots": [[-14, 13.4, 1.8], [-12.6, 15.4, 2.6], [-10.4, 17.8, 1.5]]},
  "26 reflets de la maison et de l’éperon dans le bras — vu": {"kind": "gleam", "size": 0.13, "up": -6.24, "spots": [[-7.4, 20.8, 1.4], [-3.8, 23.8, 2.3], [1.2, 27.4, 1.6]]},
  "28 fenêtres de la maison du premier plan — vu": {"kind": "pane", "size": 0.5, "on": 4, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 appliques de la maison du premier plan — vu": {"kind": "sconces", "on": 4, "spots": [[-0.9, 3.1, 1.7], [0.9, 3.1, 1.7]]},
  "28 lumière de sa porte — vu": {"kind": "spill", "size": 1.8, "on": 4, "at": [0, 3.6]},
  "28 fenêtres du hameau, milieu — vu": {"kind": "pane", "size": 0.5, "on": 5, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 fenêtres du hameau, droite — vu": {"kind": "pane", "size": 0.5, "on": 6, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 fenêtres du hameau, bas — vu": {"kind": "pane", "size": 0.5, "on": 7, "spots": [[-1.6, 2.85, 1.35], [1.6, 2.85, 1.35]]},
  "28 fenêtres de la maison haute — vu": {"kind": "pane", "size": 0.8, "on": 8, "spots": [[-2.6, 3.42, 1.85], [-0.6, 3.42, 1.85], [1.8, 3.42, 1.85]]},
  "30 lampes du chemin, du jardin et de la vigne — vu": {"kind": "lamp", "spots": [[-10, 9.4, 0.8], [-15.8, 24.4, 0.7], [-20.8, 15.2, 0.7], [28, 2, 0.9], [34.4, -8, 0.9], [38.2, -32, 0.9]]},
  "29 lampes de l’autre rive — vu, places supposées": {"kind": "bulbs", "size": 0.3, "up": 0, "spots": [[97.2, -50, -38.6], [93.4, -64, -39], [88.4, -79, -38.8], [85.3, -94, -39], [76.7, -113, -38.7], [76.4, -131, -39], [76.0, -151, -38.6], [75.6, -171, -39], [75.2, -192, -38.8]]},
  "29 leurs reflets — vu": {"kind": "gleam", "size": 0.42, "up": -40.9, "spots": [[94.2, -50, 2.3], [90.4, -64, 1.9], [85.4, -79, 2.1], [82.3, -94, 1.9], [73.7, -113, 2.2], [73.4, -131, 1.9], [73.0, -151, 2.3], [72.6, -171, 1.9], [72.2, -192, 2.1]]},
  "29 lampes du chemin et des vignes d’en face — vu, places supposées": {"kind": "bulbs", "size": 0.2, "up": 0, "spots": [[112, -66, -30.4], [112, -97, -30.6], [112, -120, -28.8], [112, -141, -26.4], [111, -186, -22.6], [110, -218, -21.4], [134, -88, -24], [150, -121, -17.2], [141, -171, -15.7], [164, -84, -13.9], [166, -150, -9.3], [190, -120, -5]]}
}
```

**Genres ajoutés à `dressing.ts`**, choix de l'agent : `crag` (piliers d'une falaise de calcaire, à cannelures, dans le maillage du sol fin), `vines` (vigne vue de loin, deux cartes de feuilles en croix par tronçon), `dyke` (muret vu de loin, en gros blocs), `copse` (fourrés de toute hauteur, sans ombre), `roses`. Aucun genre existant n'a changé.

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

Limites : 450 000 triangles et 150 appels par vue, vue tournée et vol libre compris. Compté le 2026-12-30, village posé, tour 9 (les tours 10 et 11 ne changent aucun triangle).

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 126 à 129, tous les 100 m, cinq écrans | 343 750 (km 127,2) | 128 | 0 sur 190 |
| Le même, vue tournée, trois écrans | 388 911 (km 127,3) | 134 | 0 sur 114 |
| Vol libre autour du village, 2 989 872 vues, à 3 et 8 m de haut | **440 017** | **135** | 0 |

- **Poids du village** : 84 817 triangles pour 85 000 permis, dont 33 986 pour les neuf bâtiments. Le reste : bois et vignes 10 826, petites pierres et buissons 17 982, sol fin et piliers 12 195, terre 4 608, arbres 3 734, lumières 1 486.
- **Marge** : 9 983 triangles en vol libre. Tout ajout remplace quelque chose.
- **Si la place manque** : `thin` à 0,5 d'abord ; puis les murets de l'autre rive et les fourrés de la berge d'en face, que personne ne voit de près.

## Ce qui n'est pas vérifié

- Un vrai téléphone : fluidité et mémoire.
- Une comparaison par un agent qui ne l'a pas construit.
- L'effet du nouveau nom et du nouveau lieu de la halte sur les messages du jeu.
- L'arrivée à la halte et la descente de la cabine : tenues par les essais, pas regardées image par image.
- Les images des onze tours viennent d'une page ouverte sur la carte graphique du Mac, pas du rendu logiciel de `outils/capture.mjs`.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 13 | Pilier de falaise calcaire | un bloc seul | 34 | Calanque, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1 et 2 | tout | halte, style, bâtiments, étages et bras d'eau aux places du plan | — |
| 3 et 4 | rive d'en face plate, pas de falaise, vignes absentes, piliers en boules | Doubs vidé et reposé à plat ; versant, falaise et talus modelés ; `crag`, `vines`, `dyke` | 405 996 et 133 en vue tournée |
| 5 et 6 | rangs de vigne illisibles, tuiles saumon, arbres d'en face en boules pâles, nuit : lampes et reflets mal placés | rangs tournés vers l'œil et écartés ; tuiles ramenées à l'or ; `copse` sur la rive ; lampes de la galerie et de la rive, reflets posés sur l'eau | — |
| 7 à 9 | reflets trop forts, lampes cachées par les fourrés, flanc trop nu | reflets divisés par deux, lampes au ras de l'eau, une vingtaine de fourrés de plus, murets d'en face allégés | voir « Le budget » |
| 10 et 11 | vus de la voie, sous le bras d'eau, ses reflets flottaient dans le ciel ; roche trop blanche | un reflet n'a plus de largeur vu de dessous l'eau (`scene/materials.ts`, tous les `gleam`) ; roche plus ocre | les mêmes |

### Ce qui reste, comparé à la photo, du plus visible au moins visible

1. **Le fond** : versants en grandes facettes vert pâle, au lieu de bois sombres et serrés ; ciel bleu visible, que la photo ne montre pas. Commun à la ligne.
2. **La nuit** : ciel violet, sans lune ni son reflet dans le méandre ; falaise d'en face presque noire, là où la photo la montre éclairée par la lune.
3. **La falaise d'en face** : une seule, en plis droits trop réguliers ; la seconde barre, plus loin, manque.
4. **L'éperon** : roche plus nue que sur la photo, avec moins de broussailles entre les piliers.
5. **La cour** : sol lisse et beige, sans gravier ; les créneaux du parapet sont irréguliers et bas.
