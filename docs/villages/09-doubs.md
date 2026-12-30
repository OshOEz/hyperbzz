# La Boucle des Tuiles (09-doubs) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `mulhouse-besancon`, bord de la falaise qui domine le Doubs, face à Hyèvre, **(960 122 ; 6 701 444)**, façade 125°, regard 305°. Halte `baume-les-dames` **déplacée du km 134,56 au km 127,44**, sorte `mast` → `stilts` ; ni ligne, ni raccord, ni trajet, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et pont refaits d'après la photo, tour et maison d'après les pièces ; maison haute et terrasse en surplomb d'après deux images nouvelles ; `village-doubs-{auberge,tour,maison,pont,maison-haute,terrasse}.glb`, vus sur leurs quatre côtés. **196 crédits dépensés**
- **Reste à faire** : la pose (étape 5) d'après « Le relief » et « Les places » ; une culture `VIG` à écrire (une ligne) ; un réglage `above` pour le replat. Aucune 3D ne manque
- **Dernière comparaison** : aucune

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
| Terrasse | pierre plus brune que la photo ; à éclaircir à la pose avec `tint`. Un jour qui traversait le parapet a été bouché | faible |
| Pont | chaussée plate ; sur la photo elle monte vers la cour | moyen |
| Auberge | toit un peu plus rouge et plus vif que la photo (128-69-34 contre 147-100-69) ; laissé, les couleurs du damier sont justes | faible |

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
| L'autre rive est une plaine : vignes à plat, pas en terrasses | vrai relief, à 100 à 260 m, hors du sol fin (46 m autour du centre) | moyen |
| La grande barre de falaise claire en haut à droite manque | le vrai versant est boisé | moyen |
| Le tube de la ligne se voit à droite, 9 à 15 m sous la cour, et passe le Doubs | la voie passe à 101 m, et ne bouge pas | moyen |
| Des toits de Hyèvre au fond, à 440 m et plus | vraies maisons ; `line` ne va pas jusque-là | faible |
| La chaussée du pont est plate | modèle ; le chemin monte juste après | faible |
| Les rochers sont plus ronds que les piliers de la photo | genre `rock` | moyen |

## Le relief

Hauteurs au-dessus de `z` = 311,4 m ; le Doubs dessiné est à −39 environ. `line` a une forme sans creux : une forme creuse laisse les vrais bois en place. Il va loin à droite pour effacer 24 maisons et prés de l'autre rive, et y mettre les vignes.

| Niveau, dans l'ordre (le dernier gagne) | Hauteur | Bord | Remarque |
|---|---|---|---|
| Petit vallon | −5 | 7 m | |
| Flanc sous le mur rond | −3,9 | 5 m | |
| Lit du bras d'eau | −7,4 | 1,2 m | eau à −6,3 ; il finit dans le vrai ravin à droite, vers [8 ; 30] |
| Jardin de la maison du premier plan | −3,7 | 1,2 m | |
| Vide sous la terrasse | −6,5 | 2,5 m | pour voir l'arc |
| Socles des maisons du hameau, bas puis droite | −3,5, −1,6 | 3 m, 1 m | |
| Sentier du hameau, chemin de la maison | −1,6 à −3,5 ; −2,4 à −3,7 | 2 m, 0,5 m | |
| Rond planté | −1,3 | 0,3 m, mur de 2,9 m | |
| Chemin du pont à la cour | −2,4 à 0 | 0,3 m | 24° |
| Cour, puis socle de l'auberge | 0 | 0,4 m | |

**Terrassement** : remblai de 1,6 à 2,7 m sous la cour, l'auberge et la tour ; 0 à 1 m sous le hameau, 2 m de déblai pour sa maison du bas ; 2,4 m de déblai pour le jardin, 6 m pour le lit du bras d'eau. Le vrai bord de falaise est à droite 18.

```json
"land": {
  "z": 311.4,
  "line": [[-72, -50], [-72, 40], [-40, 66], [44, 66], [190, 20], [262, -60], [244, -330], [60, -330]],
  "water": [{"up": -6.3, "line": [[-27, 1.5], [-24, -0.5], [-20.5, 4], [-15.6, 8.8], [-13.6, 13.9], [-7.6, 18.4], [-4, 21.3], [-0.4, 24.5], [2.7, 26.1], [7.6, 28.4], [8.2, 31], [4, 32.4], [-3.8, 31], [-6, 27.7], [-9.4, 23.9], [-12.8, 19.1], [-16.7, 13.2], [-21, 8.2]]}],
  "levels": [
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
    {"way": [[-12, 8, -2.4], [-10.4, 8.7, -1.5], [-8.2, 7.4, 0]], "size": 2.6, "fade": 0.3},
    {"up": 0, "fade": 0.4, "line": [[-15.2, -11], [-20.4, -10.4], [-22.4, -8], [-21.6, -5.4], [-18.5, -0.9], [-14.5, 3.2], [-10.9, 6.4], [-8.4, 7.4], [-5, 4.4], [-1.5, 6.8], [-0.2, 4.9], [3.2, 1.4], [7.6, 0], [11, 1.5], [14.6, -1.5], [12.6, -6.6], [9, -8.8], [5.4, -12.2], [-3, -20]]},
    {"up": 0, "fade": 0.4, "line": [[-9.6, -4.6], [5.9, -14.2], [0.0, -23.6], [-15.5, -14.0]]}
  ],
  "woods": [
    {"height": 11, "trees": 80, "line": [[92, -64], [110, -62], [100, -140], [96, -240], [94, -328], [74, -328], [78, -240], [80, -140]]},
    {"height": 5, "trees": 12, "line": [[36, -50], [42, -20], [46, 4], [51, 4], [48, -20], [41, -52]]},
    {"height": 9, "trees": 36, "line": [[-70, -48], [-52, -46], [-34, -37], [-14, -31], [-18, -44], [-40, -58], [-66, -54]]},
    {"height": 8, "trees": 22, "line": [[-70, -36], [-58, -30], [-46, -6], [-44, 14], [-60, 24], [-70, 20]]}
  ],
  "crops": [
    {"code": "VIG", "rows": 18, "line": [[27, 2], [36, -4], [41, -34], [37, -54], [30, -56], [27, -30]]},
    {"code": "VIG", "rows": -34, "line": [[116, -72], [158, -62], [190, -108], [118, -140]]},
    {"code": "VIG", "rows": -20, "line": [[118, -146], [194, -113], [226, -160], [116, -210]]},
    {"code": "VIG", "rows": -34, "line": [[116, -216], [230, -165], [238, -226], [114, -282]]},
    {"code": "VIG", "rows": -20, "line": [[114, -288], [239, -232], [242, -326], [114, -326]]},
    {"code": "PTR", "rows": 0, "line": [[-66, -52], [-30, -44], [4, -38], [9, -60], [9, -200], [0, -200]]}
  ],
  "cleared": [[[-13, -60], [26, -60], [100, -1150], [-270, -1150]], [[-10, -960], [60, -1000], [190, -735], [120, -700]]]
}
```

- `woods`, dans l'ordre : rideau de l'autre rive ; rive proche ; derrière le hameau ; gauche.
- `cleared` ouvre la vue sur le Doubs derrière l'auberge et la tour, et découvre un pan de vraie falaise au fond.
- **Culture `VIG` à écrire** dans `CROPS`, `moteur/src/build/crops.ts`, avant `TRN` : la vigne de l'IGN y est rangée avec les prés, sans rangs. Un code à part ne change rien ailleurs.

```ts
{ codes: ['VIG'], floor: '#b39a63', contrast: 0.6, rows: { colour: '#7d9440', width: 1.1, height: 1.3 } },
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
| 1 | Auberge à trois portes en arc, grand toit vernissé, deux épis de faîtage | centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour carrée à galerie et toit vernissé | centre droit | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Maison du premier plan, porte de bois, deux marches | gauche, en bas | jour | absent | fort | réutiliser | modèle `maison`, 6,4 m de haut ; genre `step` | non | à faire |
| 4 | Hameau : trois maisons basses et une maison haute, un bout de toit entre deux arbres | haut gauche | jour | absent | fort | réutiliser | modèles `maison` trois fois et `maison-haute` | non | à faire |
| 5 | Terrasse crénelée en surplomb, portée par un arc, au-dessus de la rivière | droite de la tour | jour | absent | fort | réutiliser | modèle `terrasse` | non | à faire |
| 6 | Pont de pierre à une arche | gauche | jour | absent | fort | réutiliser | modèle `pont` | non | à faire |
| 7 | Éperon rocheux : sommet plat, flancs raides | centre | jour | absent | fort | code | le vrai plateau et sa vraie falaise ; relief modelé devant et à gauche | oui | à faire |
| 8 | Cour de gravier clair | devant l'auberge | jour | absent | fort | réutiliser | genre `yard`, contour du relevé | non | à faire |
| 9 | Parapets de pierre à créneaux, bas | bord avant et arrière de la cour | jour | absent | fort | réutiliser | genre `parapet`, 1 m | non | à faire |
| 10 | Murs courbes de soutènement, à gauche de la cour et au-dessus du bras d'eau | gauche et centre | jour | absent | fort | réutiliser | genre `wall`, 1,8 à 2,2 m, ligne arrondie | non | à faire |
| 11 | Chemin de gravier en pente, du pont à la cour, deux bornes de pierre à l'entrée | gauche du centre | jour | absent | fort | réutiliser | genre `path`, 3,5 m ; `pillar` deux fois | non | à faire |
| 12 | Jardin rond de la maison : muret courbe, deux massifs de fleurs roses | bas gauche | jour | absent | moyen | réutiliser | `wall` de 1,2 m et `bed` rose | non | à faire |
| 13 | Falaises en piliers gris et ocre, touffes entre elles, éboulis au bord de l'eau | flanc de l'éperon, surtout à droite | jour | absent | fort | réutiliser | genre `rock`, 2,6 à 6,5 m ; `rubble` en bas | oui | à faire |
| 14 | Bras d'eau sombre sous le pont | bas, au centre | jour | absent : il n'existe pas | fort | code | entaille du relief, 5 à 12 m de large, matériau `water` | non | à faire |
| 15 | Grand méandre, large et lisse | droite, puis fond au centre | jour | partiel : le vrai Doubs, plus bas et plus loin | fort | réutiliser | la vraie rivière, à 39 m sous la cour ; `cleared` ouvre la vue | oui | à faire |
| 16 | Arbres ronds : deux dans la cour, une dizaine dans le hameau, rideau au bord de l'eau | partout | jour | partiel : les vrais bois | fort | réutiliser | arbre `broadleaf` du moteur, 5 à 11 m | non | à faire |
| 17 | Deux cyprès sur le flanc, un troisième dans la vigne d'en face | centre, et droite | jour | absent | moyen | réutiliser | genre `cypress`, 8, 5 et 5 m | non | à faire |
| 18 | Vigne en rangs dans la pente, sous l'éperon, avec son chemin | bas droit | jour | absent | fort | réutiliser | culture `VIG`, à écrire (« Le relief ») ; `path` de 1,5 m | non | à faire |
| 19 | Vignes en terrasses sur l'autre rive, murets, chemin blanc | droite | jour | absent | fort | réutiliser | `VIG`, quatre parcelles à plat, deux `wall`, `path` de 3 m | oui | à faire |
| 20 | Longue barre de falaise claire sur l'autre rive, une seconde plus loin | haut, droite et centre | jour | partiel : le vrai relief | fort | réutiliser | un pan de vraie falaise découvert au fond ; `rock` en file sur le versant si cela manque trop | oui | à faire |
| 21 | Collines boisées à perte de vue, prés clairs, route qui longe l'eau | fond | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 22 | Buissons et arbustes accrochés aux flancs | éperon | jour | absent | moyen | réutiliser | `bush` et `shrub`, une trentaine | non | à faire |
| 23 | Feuilles de vigne floues au premier plan ; muret dessous | bas gauche | jour et nuit | absent | faible | écarté | effet de l'appareil photo ; garder le muret, en `wall` | non | écarté |
| 24 | Appliques entre les trois portes, portes éclairées de rouge, fenêtres allumées | auberge | nuit | absent | fort | réutiliser | `sconces`, quatre ; `pane`, quatre (y 4,2 à 4,4) ; `spill`, trois | non | à faire |
| 25 | Galerie de la tour en feu, pied et porte éclairés | tour | nuit | absent | fort | réutiliser | `pane` dans la galerie (y 12,8), deux `sconces` au pied | non | à faire |
| 26 | Dessous de l'arche du pont doré, reflet dans l'eau noire | pont | nuit | absent | fort | code | lampe de la fiche de style, `gleam` sur l'eau | non | à faire |
| 27 | Dessous de la terrasse et roche dorés | droite | nuit | absent | fort | code | comme le n° 26, avec le n° 5 | non | à faire |
| 28 | Fenêtres et portes des maisons, appliques de la maison du premier plan | gauche | nuit | absent | fort | réutiliser | `pane`, `sconces` | non | à faire |
| 29 | Lampes au bord du grand méandre, une douzaine, avec leur long reflet | fond et droite | nuit | absent | fort | réutiliser | `lamp`, dix sur l'autre rive ; `gleam` pour les reflets, à essayer si loin | non | à faire |
| 30 | Lampes du chemin de la cour, des vignes et de la route lointaine | partout | nuit | absent | moyen | réutiliser | genre `lamp` près du village, `bulbs` au loin | non | à faire |
| 31 | Reflet de la lune dans le méandre | droite | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |

## Les places

À recopier dans `referentiel/lignes/mulhouse-besancon/decor.json` (à créer, et à importer dans `build/decor.ts`) : `"halt": "baume-les-dames", "style": "doubs", "x": 960122, "y": 6701444, "heading": 125`. Le texte de gauche dit le numéro de l'élément et s'il est vu ou supposé ; il ne se recopie pas. `on` : le rang de la pièce, depuis 0.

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
  "8 cour de gravier — vu": {"kind": "yard", "line": [[-15.2, -11], [-20.4, -10.4], [-22.4, -8], [-21.6, -5.4], [-18.5, -0.9], [-14.5, 3.2], [-10.9, 6.4], [-8.4, 7.4], [-5, 4.4], [-1.5, 6.8], [-0.2, 4.9], [3.2, 1.4], [7.6, 0], [11, 1.5], [14.6, -1.5], [12.6, -6.6], [9, -8.8], [5.4, -12.2], [-3, -20]]},
  "9 parapet crénelé de la cour — vu": {"kind": "parapet", "size": 0.9, "up": 0, "line": [[-1.3, 7.1], [0, 5.1], [3.3, 1.6], [7.4, 0.2]]},
  "9 mur sous ce parapet — vu": {"kind": "wall", "size": 2.4, "up": -2.5, "line": [[-1.2, 7.3], [0.1, 5.3], [3.4, 1.8], [7.5, 0.4]]},
  "9 parapet derrière la cour — vu": {"kind": "parapet", "size": 1.1, "up": 0, "line": [[4.6, -12.4], [9, -8.9]]},
  "10 mur courbe de gauche — vu": {"kind": "wall", "size": 2.6, "up": -2, "line": [[-10.9, 7], [-14.8, 3.7], [-18.9, -0.6], [-22, -5.4], [-22.8, -8.1], [-20.6, -10.8]]},
  "10 mur rond entre le pont et la cour — vu": {"kind": "wall", "size": 2.9, "up": -4.1, "line": [[-10.6, 8.6], [-9.4, 11.6], [-6.2, 12.2], [-3.1, 11.7], [-1.4, 8.2]]},
  "11 chemin du pont à la cour — vu": {"kind": "path", "size": 2.4, "line": [[-11.6, 7.6], [-10.4, 8.7], [-8.2, 7.4], [-5.6, 2]]},
  "11 bornes — vu": {"kind": "pillar", "spots": [[-10.6, 6.9, 1.1], [-9.7, 6.3, 1.1]]},
  "12 muret du jardin — vu": {"kind": "wall", "size": 1.2, "up": -3.9, "line": [[-19.4, 27.4], [-17.2, 26.6], [-15.8, 25.8], [-14.4, 24.8], [-13.4, 23.4], [-13.3, 21.6], [-14.9, 18.6]]},
  "12 massifs roses — vu": {"kind": "bed", "spots": [[-18.3, 23.4, 1.2], [-15.5, 21.6, 1.3]]},
  "16 arbres de la cour — vu": {"kind": "tree", "spots": [[-5.4, 8.5, 5.6], [-15.8, -1.6, 6]]},
  "16 arbres du vallon et du hameau — vu, distances supposées": {"kind": "tree", "spots": [[-22.2, 8.4, 6.7], [-28.7, -10.7, 4.6], [-29.5, -6.5, 4.8], [-24.2, -4.5, 4.1], [-37.7, -5.5, 7], [-36.8, 0.7, 7.4], [-45.1, -22.6, 5.9], [-48.4, -20.2, 7.6], [-55.6, -37.9, 11], [-31, -40, 6.5], [-25, -36, 6.5], [-19, -33, 7], [7.8, -24.7, 6.1], [14.2, -12, 2.8]]},
  "17 cyprès — vu": {"kind": "cypress", "spots": [[2, 19.2, 7.3], [3.8, 17.6, 4.9]]},
  "13 falaises — vu": {"kind": "rock", "spots": [[-0.6, 21.6, 4], [2.4, 23.4, 5], [5.4, 24.6, 4.4], [7.6, 20.6, 4.5], [9.6, 17.4, 5], [11.6, 18.6, 5.5], [14, 17.4, 6], [16, 14.4, 6.5], [12.6, 12.6, 3.5], [17, 9.6, 5.5], [-3.4, 19.4, 2.6], [9.4, 23.4, 3.5]]},
  "22 buissons — vu": {"kind": "bush", "spots": [[-7.6, 15, 1.6], [-5.4, 14.4, 1.9], [-3.6, 16.4, 1.5], [0.4, 12.6, 1.5], [3, 10.6, 1.3], [6.6, 9, 1.4], [8, 5.4, 1.6], [-1.4, 18.4, 1.3], [5.6, 17.6, 1.4], [8.6, 13.6, 1.4], [-24, 7.6, 1.8], [-22.6, 10.4, 2], [-13.6, 20.2, 1.5], [-12, 22.4, 1.4], [-11.4, 26.6, 1.7], [-16.4, 29, 1.8], [-20, 30.4, 1.8], [-7, 30.6, 1.5]]},
  "23 muret du premier plan — vu": {"kind": "wall", "size": 0.8, "line": [[-11.2, 25.6], [-8, 29.4]]},
  "3 marches de la maison du premier plan — vu": {"kind": "step", "size": 1.6, "on": 4, "at": [0, 3.1]},
  "13 éboulis au bord du bras d’eau — vu": {"kind": "rubble", "size": 1.2, "line": [[-13, 12.9], [-7.4, 17.5], [-3.6, 20.5], [0, 23.8], [3.2, 25.4]]},
  "18 chemin de la vigne — vu": {"kind": "path", "size": 1.5, "line": [[29, 4], [34.5, -6], [38.6, -34], [34.5, -54]]},
  "19 chemin blanc de l’autre rive — vu, place supposée": {"kind": "path", "size": 3, "line": [[113, -68], [114, -142], [112, -213], [110, -326]]},
  "19 murets entre les vignes d’en face — vu, places supposées": {"kind": "wall", "size": 1.4, "line": [[117, -143], [156, -126], [193, -110.5]]},
  "19 second muret d’en face — vu, place supposée": {"kind": "wall", "size": 1.4, "line": [[115, -213], [170, -189], [228, -162.5]]},
  "17 cyprès de la vigne d’en face — vu": {"kind": "cypress", "spots": [[137, -104, 7]]},
  "24 fenêtres de l’auberge — vu": {"kind": "pane", "size": 0.8, "on": 0, "spots": [[-4.9, 4.1, 4.2], [-0.4, 4.1, 4.4], [3.1, 4.1, 4.2], [5.9, 4.1, 4.2]]},
  "24 appliques de l’auberge — vu": {"kind": "sconces", "on": 0, "spots": [[-6.7, 4.5, 2.3], [-2.6, 4.5, 2.3], [1.8, 4.5, 2.3], [5.4, 4.5, 2.3]]},
  "24 lumière de la porte du milieu — vu": {"kind": "spill", "size": 3.4, "on": 0, "at": [-0.3, 5]},
  "24 lumière de la porte de gauche — vu": {"kind": "spill", "size": 2.6, "on": 0, "at": [-4.8, 5]},
  "24 lumière de la porte de droite — vu": {"kind": "spill", "size": 2.6, "on": 0, "at": [3.7, 5]},
  "25 galerie de la tour, face avant — vu": {"kind": "pane", "size": 0.7, "on": 1, "spots": [[-0.7, 1.3, 12.8], [0.7, 1.3, 12.8]]},
  "25 galerie de la tour, face de gauche — vu": {"kind": "pane", "size": 0.7, "on": 1, "turn": -90, "spots": [[-0.7, 1.3, 12.8], [0.7, 1.3, 12.8]]},
  "25 appliques du pied de la tour — vu": {"kind": "sconces", "on": 1, "spots": [[-1.1, 1.7, 2], [1.1, 1.7, 2]]},
  "26 reflet de l’arche — vu": {"kind": "gleam", "size": 0.9, "spots": [[-18.4, 10.6, 2.4], [-14.6, 14.6, 2.4], [-10.4, 20, 2.4]]},
  "28 fenêtres de la maison du premier plan — vu": {"kind": "pane", "size": 0.5, "on": 4, "spots": [[-1.7, 2.9, 1.55], [1.4, 2.9, 1.55]]},
  "28 appliques de la maison du premier plan — vu": {"kind": "sconces", "on": 4, "spots": [[-0.9, 3.1, 1.7], [0.9, 3.1, 1.7]]},
  "28 lumière de sa porte — vu": {"kind": "spill", "size": 1.8, "on": 4, "at": [0, 3.6]},
  "28 fenêtres du hameau, milieu — vu": {"kind": "pane", "size": 0.5, "on": 5, "spots": [[-1.7, 2.9, 1.55], [1.4, 2.9, 1.55]]},
  "28 fenêtres du hameau, droite — vu": {"kind": "pane", "size": 0.5, "on": 6, "spots": [[-1.7, 2.9, 1.55], [1.4, 2.9, 1.55]]},
  "28 fenêtres du hameau, bas — vu": {"kind": "pane", "size": 0.5, "on": 7, "spots": [[-1.7, 2.9, 1.55], [1.4, 2.9, 1.55]]},
  "28 fenêtres de la maison haute — vu": {"kind": "pane", "size": 0.8, "on": 8, "spots": [[-2.75, 3.4, 2.4], [-0.8, 3.4, 2.4], [1.75, 3.3, 2.3]]},
  "30 lampes du chemin, du jardin et de la vigne — vu": {"kind": "lamp", "spots": [[-10, 9.4, 0.8], [-15.8, 24.4, 0.7], [-20.8, 15.2, 0.7], [28, 2, 0.9], [34.4, -8, 0.9], [38.2, -32, 0.9]]},
  "29 lampes de l’autre rive — vu, places supposées": {"kind": "lamp", "spots": [[93, -62, 1.6], [88, -100, 1.6], [84, -140, 1.6], [82, -185, 1.6], [80, -235, 1.6], [79, -290, 1.6], [77, -326, 1.6], [115, -105, 1.6], [114, -175, 1.6], [111, -265, 1.6]]}
}
```

**Genres d'habillage** : tous existent. Seule manque la culture `VIG`.

**Lampes de la fiche de style**, supposées d'après la photo de nuit, dans les axes de chaque modèle : auberge `[0, 1.6, 4.8, 2]` ; tour `[0, 13.4, 0, 1.8]` ; pont `[0, 2, 0, 2.4]`, sous la voûte ; terrasse `[0, 2.4, 0, 2.6]`, sous l'arc ; maison `[0, 1.6, 3.3, 1.4]` ; maison haute `[-2.8, 1.2, 3.9, 1.3]`. `tint` de la terrasse : `[1.2, 1.15, 1.05, 0.1]`, sa pierre étant trop brune.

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
- `perch.test.ts` ne lit que les haltes de `lyon-valensole` : il faut lui ajouter `mulhouse-besancon`.

## Le budget

Limites : 450 000 triangles et 150 appels par vue, vue tournée comprise. Village posé à l'essai sur une copie, compté par `outils/budget-vues.mjs` et `outils/budget-villages.mjs` le 2026-12-30.

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 126 à 129, cinq écrans | 335 100 | 128 | 0 |
| Le même, vue tournée | 385 847 | 138 | 0 |
| Vol libre, toute la zone, 56 069 vues | **423 350** | **144** | 0 |

- **Poids du plan nu** : 74 675 triangles en 12 appels, dont 33 986 pour les neuf bâtiments et 40 689 d'habillage (dont 17 000 environ de murs, 5 500 de parapets). Les vrais bois du carreau sont comptés entiers : ni `thin` ni `crowd` ne sont nécessaires.
- **À tenir : 85 000 triangles au plus pour tout le village**, soit 10 000 de plus que le plan nu, et **3 appels de plus au plus**. Ce qui projette une ombre peut compter deux fois : la marge de 26 000 triangles de la vue la plus lourde n'en vaut que 13 000.
- **Si la place manque** : `thin` à 0,5 d'abord ; puis les murets de l'autre rive, que personne ne voit de près.
- `gleam` n'est pas compté : il n'existe pas dans la copie qui a servi au vol libre. Ses reflets vont dans l'appel des lumières ; à recompter après la pose.

## Ce qui n'est pas vérifié

- Aucune capture dans le vrai moteur : l'image de contrôle vient d'un dessin simple du plan, sans ses matières ni sa lumière.
- La nuit : lampes et fenêtres placées d'après les modèles et la photo, pas dessinées. Les lampes et les reflets de l'autre rive, à 80 à 330 m, sont à essayer.
- `gleam` n'était pas dans la copie du vol libre : il n'est pas compté.
- L'effet du nouveau nom et du nouveau lieu de la halte sur les messages du jeu.
- La vue depuis le quai vers le village, à 217 m, n'a pas été dessinée.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 13 | Pilier de falaise calcaire | un bloc seul | 34 | Calanque, Durance |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 74 675 pour le plan nu |
