# Les Caves du Grès Rose (14-vosges) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 à 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `strasbourg-mulhouse`, coteau de vignes au sud de la Weiss, entre Kaysersberg et Ammerschwihr, **(1 018 220 ; 6 789 760)**, façade 70°, regard 250°. Halte `kaysersberg` **déplacée du km 77,86 au km 78,74**, sorte `canopy` gardée ; ni ligne, ni raccord, ni trajet, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : six images refaites d'après la photo ; `village-vosges-{auberge,manoir,maison-haute,maison,tour,cave}.glb`, vus sur leurs quatre côtés. **208 crédits dépensés**
- **Reste à faire** : la pose (étape 5) d'après « Le relief » et « Les places », **sur une base qui contient `feat/villages-3d-doubs`** : la culture `VIG` et le genre `vines` y sont écrits. Aucune 3D ne manque
- **À demander à la branche du vol libre** : deux réglages, section « Le replat »
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | refaite depuis la photo | beaucoup plus courte que sur la photo, où elle a deux longues galeries et des lucarnes en file | 4 + 30 |
| Tour | refaite depuis la photo, deux essais | la pièce portait une aile couverte absente de la photo ; le premier essai avait son replat trop bas | 4 + 4 + 30 |
| Maison | refaite depuis la photo | rez-de-chaussée enduit sur la pièce, de grès sur la photo | 4 + 30 |
| Cave | refaite depuis la photo | la pièce avait un fronton ; la photo, une arche nue dans un mur | 4 + 30 |
| Manoir à galerie, en haut à gauche | image nouvelle | absent des pièces | 4 + 30 |
| Maison haute, au centre | image nouvelle | absente des pièces | 4 + 30 |
| **Total** | | | **208** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-vosges-auberge.glb` | 19,66 × 9,50 × 6,92 m | 7 950 | 993 Ko | sur +Z (x 1,4), 1,9 m |
| `village-vosges-manoir.glb` | 8,49 × 10,00 × 11,17 m | 4 902 | 881 Ko | sur +Z (x 0), 1,6 m |
| `village-vosges-maison-haute.glb` | 7,25 × 10,00 × 7,27 m | 3 982 | 761 Ko | sur +Z, sous la gouttière, 1,8 m |
| `village-vosges-maison.glb` | 7,11 × 9,00 × 8,26 m | 3 982 | 797 Ko | sur +Z, sous le pignon, 1,5 m environ |
| `village-vosges-tour.glb` | 5,37 × 15,50 × 4,73 m | 6 000 | 721 Ko | sur +Z (x −0,3), 1,5 m environ |
| `village-vosges-cave.glb` | 10,25 × 3,20 × 4,89 m | 1 600 | 453 Ko | arche sur +Z, 2,4 m de large ; berceau derrière, à enterrer |

Le manoir dépasse la limite de 4 000 triangles d'une maison : il est compté comme un grand bâtiment (5 000).

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Auberge | le retour de gauche est un encorbellement au-dessus du vide ; sur la photo il pose sur la terrasse. Le mur de soutènement doit venir dessous | moyen |
| Auberge, manoir | tuiles un peu plus orange que la photo ; à revoir sous la lumière du jeu | faible |
| Maison haute | lucarne à toit de planches, plus claire que le reste du toit | faible |
| Maison | porte de 1,5 m, un peu sous la règle de 1,6 m ; base de grès plus beige que la photo | faible |
| Maison du fond | la photo lui donne un toit d'ardoise à demi-croupe ; le modèle `maison` a un toit de tuiles à pignon. À moitié cachée | faible |
| Tour | la petite tourelle à flèche, derrière le toit, est laissée de côté | moyen |

## Le lieu

La photo exige : 1. un coteau de vignes qui monte vers le fond ; 2. une forêt de sapins juste au-dessus, plus haute à droite ; 3. une vallée ouverte et des monts bleus à gauche ; 4. aucune maison étrangère de près.

Mesuré sur les vrais carreaux, un point tous les 60 m à 320 m au plus de la voie, du km 18 au km 100, puis au mètre près autour des meilleurs. « Écart de crête » : différence moyenne entre la ligne de crête de la photo et la vraie, vues par la même caméra, en tangente (0 = parfait ; 0,04 = 2,3°).

| | **Sud de la Weiss : retenu** | Nord de Kaysersberg | Itterswiller | Andlau | Orschwiller | Guebwiller, proposé avant |
|---|---|---|---|---|---|---|
| Point | **(1 018 220 ; 6 789 760)** | (1 017 540 ; 6 791 280) | (1 027 410 ; 6 816 690) | (1 026 420 ; 6 819 480) | (1 025 660 ; 6 807 840) | 7,205 E ; 47,915 N |
| Kilomètre, regard | 78,6 ; 250° | 76,4 ; 280° | 45,7 ; 280° | 42,7 ; 310° | 55,4 ; 335° | hors ligne |
| Écart de crête | **0,038** | 0,055 à 0,06 | 0,05 | 0,044 | 0,014 | non mesuré |
| Ce qui cloche | sommet boisé 3° trop haut | la pente monte trop à droite | la halte change de lieu | la halte change de lieu | vallée de gauche bouchée | — |
| Halte | `kaysersberg`, **+0,9 km** | `kaysersberg`, −1,5 km | `mont-sainte-odile`, +8,5 km | `mont-sainte-odile`, +5,5 km | `haut-koenigsbourg`, −6 km | aucune |

- **Pourquoi le premier** : de vraies vignes sur 94 % du champ, un sol qui monte de 12 m en 50 m, à peu près comme les trois niveaux de la photo, la forêt sur la colline, des monts bleus à gauche, aucune maison dans le champ, la voie hors du champ. Et la halte ne bouge que de 0,9 km.
- **Itterswiller et Andlau** se défendent, mais la halte quitterait le mont Sainte-Odile, qui lui donne son nom.
- **Guebwiller est écarté** : après Colmar, la ligne passe par la plaine et Neuf-Brisach. Y aller demande une autre ligne, donc de renoncer à Neuf-Brisach, et l'allongement du trajet est déjà à 1,58 pour 1,6 permis. Le coteau d'ici donne la même chose.
- **Aucun détour de ligne n'est utile.**

### La halte déplacée

```json
{ "id": "kaysersberg", "s": 78740, "name": "Caves-du-Grès-Rose", "place": "Ammerschwihr", "kind": "canopy" }
```

- **Dans** `referentiel/lignes/strasbourg-mulhouse/villages.json`, puis `node outils/villages.mjs strasbourg-mulhouse` récrit `sites.json`. Essayé sur une copie : `--controle` répond que tout tient.
- **Écarts entre haltes** : `haut-koenigsbourg` à 17,38 km, `colmar` à 18,16 km ; il en faut de 15 à 25.
- **Aucun trajet du jeu n'emprunte encore cette ligne** : rien à recalculer pour les joueurs, mais le village ne se verra que lorsqu'un trajet y passera.
- **Quai** : à 330 m du village, vide de 22,9 m sous la voie, virage de 1°. Le village entier se voit de là, de trois quarts, avec ses vignes et les monts derrière (dessiné, `depuis-le-quai.png`).
- **Commune** : à ce kilomètre, `lieux.json` place la voie sur Ammerschwihr ; `place` suit, comme pour les autres haltes.
- **Nom** : la halte s'appelle aujourd'hui « Vendange-au-Nectar ». « Caves-du-Grès-Rose » est proposé, pour que la halte porte le nom de son village ; OshOEz peut garder l'ancien. L'`id` ne change pas. La feuille de route de la ligne est à mettre à jour : kilomètre, nom, raison, écarts 17,4 et 18,2.

## L'organisation

Trois niveaux dans la pente, **un seul motif** : le grès rose, en murs, en arches et en socles.

- **En bas, à 0** : la longue auberge et sa cour pavée, tenue par un grand mur courbe au-dessus des vignes. À gauche, un petit jardin à 3 m et ses rangs de vigne.
- **Au milieu, de 3,2 à 7,6** : cinq arches de caves dans les murs de soutènement. Deux à gauche sur leur palier, sous le manoir ; deux au centre, de part et d'autre de l'escalier ; une à droite, plus bas et plus en avant.
- **En haut, de 7,8 à 8,9** : la place pavée, avec la maison haute au centre, trois maisons et la tour à droite, au bord du rocher. Le manoir domine, à gauche, sur sa terrasse à 11,3.
- **Les liaisons** : le grand escalier de droite monte de la cour à la cave de droite ; celui du centre, des caves à la place ; celui de gauche, de la vigne en terrasse aux caves hautes ; un chemin passe au-dessus de la cave de droite et finit en marches au pied de la tour.
- **Autour** : les vignes, à droite dans la pente tenue par un second mur courbe, à gauche en terrasses, derrière jusqu'à la forêt.

**Caché** : l'arrière de tout, le pied de la maison du fond, le jardin derrière l'auberge, l'intérieur des caves.

## Le plan

Axes : [droite ; devant] en mètres depuis le centre, `up` au-dessus de la cour. Façade : la cour regarde 70°.

- **Relevé** : `docs/villages/releves/14-vosges.json` ; erreur de 5,4 px sur les repères, 5,3 px en médiane sur les contrôles, 15,5 px au pire (toit arrière de la tour, porte de l'auberge)
- **Cadrage de la photo** (`--place`) : `0.4,53.7,13.8,0.4,8`, champ 41,8°
- **Contrôle** : plan et relief dessinés par cette caméra, puis posés sur la photo (`overlay-relief.png`). Les douze bâtiments, les murs, les escaliers et les rangs de vigne tombent à quelques pixels ; la maison de gauche est 10 px trop à droite, exprès

| Pièce | Place [droite ; devant] | Relevé | Angle | Échelle | Sol, relevé → retenu |
|---|---|---|---|---|---|
| auberge | [−5,4 ; 17,8] | la même | −33° | 1 × 0,9 × 0,85 | 0 |
| manoir | [−22,4 ; −10,1] | la même | −33° | 1,06 | 11,3 |
| maison haute | [0,5 ; 1] | la même | 65° | 1,02 | 9,1 → 8,8 |
| maison de droite | [17,3 ; −6,3] | la même | −43° | 0,99 | 8,2 |
| maison de gauche | [−13,1 ; −15,2] | [−13,2 ; −13,6] | 38° | 0,99 | 7,8 |
| maison du fond | [10,3 ; −17,1] | la même | −23° | 0,99 | 8,4 |
| tour | [23,7 ; 1,6] | la même | −71° | 0,99 | 8,9 |
| cave 1, sous le manoir | [−24,2 ; −3,8] | la même | −29° | 1 | 7,7 → 7,6 |
| cave 2, sous le manoir | [−15,3 ; −0,2] | [−15,7 ; −0,3] | −32° | 1 | 7,5 → 7,6 |
| cave 3, au milieu | [−3,1 ; −0,4] | la même | −44° | 0,98 | 4,9 → 4,7 |
| cave 4, au milieu | [6,5 ; 4,3] | la même | −39° | 0,97 | 4,4 → 4,5 |
| cave 5, à droite | [13,9 ; 8,3] | [15,4 ; 3,2] | −35° | 0,87 | 2 → 3,2 |

**La cave de droite avance de 5 m et monte de 1,2 m**, le long de sa ligne de vue : à l'image rien ne change, et le grand escalier garde une pente possible.

**Écarts entre bâtiments** : maison de droite et tour, 3,1 m ; manoir et maison de gauche se frôlent, à 3,5 m de hauteur d'écart. Les caves se touchent par leurs murs et passent sous le manoir et la maison haute : c'est voulu, la terre les couvre. D'où `joins: true` sur `cave`, dans la fiche de style, sans quoi l'essai « no building meets another » refuse.

### Ce qui ne passe pas

| Constat | Pourquoi | Effet |
|---|---|---|
| Le sommet boisé est 3° trop haut : à droite, la forêt sort par le haut de l'image au lieu de laisser une bande de ciel | vraie colline | moyen |
| Les monts de gauche n'ont pas la même ligne que sur la photo | vrai relief | faible |
| Au-delà de 220 m, la vraie vigne est un sol vert sans rangs | le moteur range la nature « Vigne » de l'IGN avec les bois sans arbres ; la dessiner toucherait toutes les lignes | moyen |
| Les rangs lointains sont à 5 ou 6 m l'un de l'autre, contre 2 m environ sur la photo | budget | faible |
| La forêt est deux fois moins dense que la vraie | budget (`thin`) | faible |
| La tourelle à flèche derrière la tour manque, et son feu avec | modèle ; le feu est mis à la lucarne du toit | moyen |
| Le toit de la maison du fond est à pignon et en tuiles | modèle `maison` | faible |

## Le relief

Hauteurs au-dessus de `z` = 241 m. Le vrai sol suit déjà la pente : 1 m sous l'auberge, 5 au centre, 9 au fond de la place.

| Niveau, dans l'ordre (le dernier gagne) | Hauteur | Bord |
|---|---|---|
| Colline de la place, large ; terrasse du manoir | 8,2 ; 11,3 | 16 m ; 8 m |
| Vignes d'en bas ; pente de vignes à droite | −1,6 ; de 0,6 à 4,6 | 9 m ; 4 m |
| Vignes à droite de la tour ; place ; socle de la tour | 7,4 ; 8,2 ; 8,9 | 3 m ; 3 m ; 2 m |
| Jardin à gauche de l'auberge ; vignes à côté des caves hautes ; vigne en terrasse | 3 ; 6,9 ; 5 | 7 m ; 4 m ; 1,5 m |
| Socle de la maison de gauche ; palier des caves hautes | 7,8 ; 7,6 | 0,5 m |
| Jardin derrière l'auberge ; paliers des caves du milieu, puis de droite | 2 ; 4,6 ; 3,2 | 0,4 à 0,8 m |
| Terre sur la voûte de la cave de droite | 6,1 | 0,5 m |
| Escaliers du centre, de gauche, de droite ; chemin de la tour | leurs hauteurs | 0,3 à 1,4 m |
| Bord de la terrasse de droite, pied du mur courbe, puis son bout qui remonte | 0,6 à 2,6 ; −1,4 ; −1,2 à 1 | 3 m ; 0,5 m ; 1,5 m |
| Cour et auberge | 0 | 0,3 m |

- **Terrassement** : déblai de 1 m sous l'auberge, remblai de 1 m au plus au bord de la cour ; remblai de 3 m au centre de la place, 4 m sous la tour, 5 m sous le manoir ; déblai de 1 m au fond de la place.
- **La terre passe derrière les arches** : le bord des paliers suit le mur, au ras de la façade des caves (z 0,3 dans leurs axes). Reculer ce bord découvre les voûtes ; l'avancer mure les portes.
- **`conifers`** met en sapins tous les bois du carreau ; **`thin` à 0,5** garde la moitié de leurs arbres, pour le budget.
- **`line`** a été choisie pour que ses bords ne coupent pas mal les vrais champs : un premier tracé faisait échouer `land.test.ts`. Ne la bouge pas sans relancer cet essai.

```json
"land": {
  "z": 241,
  "line": [[-80, 50], [70, 50], [112, 0], [180, -130], [182, -240], [130, -345], [-50, -400], [-134, -330], [-140, -200]],
  "conifers": true,
  "thin": 0.5,
  "levels": [
    {"up": 8.2, "fade": 16, "line": [[-10, -20], [2, -22], [16, -22], [25, -14], [29, -6], [28, 1], [24, 3], [16, 3], [8, 5], [0, 2], [-8, -4], [-10, -10]]},
    {"up": 11.3, "fade": 8, "line": [[-30, -7.4], [-31.6, -9], [-31, -15], [-24, -20], [-16.6, -14], [-12.4, -3.6], [-11.4, 2.1], [-20, -3], [-21.2, -2.2], [-28.6, -6.2]]},
    {"up": -1.6, "fade": 9, "line": [[-36, 24], [-20, 20], [-14, 21], [-4, 26], [3, 29.6], [8, 26.6], [12, 23.4], [20, 21.6], [27, 17], [33, 23], [36, 34], [-36, 34]]},
    {"way": [[15, 19.6, 0.6], [20, 9, 2.4], [24, 3.6, 4.6]], "size": 15, "fade": 4},
    {"up": 7.4, "fade": 3, "line": [[28, -9], [33, -9], [35, -2], [33, 2.6], [28, 2.6]]},
    {"up": 8.2, "fade": 3, "line": [[-9, -20], [2, -22], [16, -22], [24, -14], [28, -5], [27.4, 3], [24.4, 5], [19, 3.6], [14, 4.6], [8, 6], [0, 2], [-7, -3], [-10, -10]]},
    {"up": 8.9, "fade": 2, "line": [[20.4, 0.2], [21.4, -1.6], [24.4, -2.2], [27, -0.4], [27, 3.4], [25.4, 4.8], [22.4, 4.6]]},
    {"up": 3, "fade": 7, "line": [[-33, 2.6], [-30, 6.4], [-20.4, 14.6], [-17, 17], [-14.4, 16.8], [-12.4, 13.4], [-10.6, 9], [-14, 6], [-24, 3]]},
    {"up": 6.9, "fade": 4, "line": [[-41, -15], [-35.4, -15], [-32, -8], [-30.4, -5.6], [-28.6, -3], [-30, -1], [-38, -5]]},
    {"up": 5, "fade": 1.5, "line": [[-42, -4], [-31, 3.6], [-28, 6.6], [-22, 6.4], [-19.6, 3.4], [-20.6, 1.4], [-25, 1.4], [-30, -1], [-40, -9]]},
    {"up": 7.8, "fade": 0.5, "line": [[-11.6, -2.6], [-15.4, -10], [-18.6, -14.6], [-17, -20], [-9, -20], [-7, -8], [-8.6, -3]]},
    {"up": 7.6, "fade": 0.4, "line": [[-29.6, -4.4], [-27.8, -1.7], [-19.4, 4.1], [-16.9, 7.4], [-15.2, 8.3], [-11.5, 7.6], [-8.8, 5.4], [-9, 1], [-10.8, 2.4], [-19.9, -2.6], [-21.3, -1.7], [-28.9, -5.8]]},
    {"up": 2, "fade": 0.8, "line": [[-8, 6.4], [-10.4, 9.4], [-4, 13.4], [3.9, 17], [9, 16.2], [11, 12], [9.6, 8], [2, 4]]},
    {"up": 4.6, "fade": 0.4, "line": [[-8.6, -3.8], [-8.4, 2], [-5, 5.6], [1, 9.8], [5.7, 13], [9.4, 11.4], [10.2, 8], [6.2, 4.8], [3.4, 2.6], [0.4, 3.4], [-0.9, 2.4], [-3.4, 0], [-7, -3.5]]},
    {"up": 3.2, "fade": 0.4, "line": [[9.5, 7.2], [11.5, 10.2], [14.1, 12], [18, 10.2], [19.8, 7.2], [15.6, 8.8], [11, 5.8]]},
    {"up": 6.1, "fade": 0.5, "line": [[11.8, 6.6], [16.1, 9.5], [17.8, 8], [18.6, 5.6], [13.4, 4.4]]},
    {"way": [[-0.6, 5.6, 4.6], [2.6, 2.4, 8.2]], "size": 2, "fade": 0.3},
    {"way": [[-20.2, 3.4, 5], [-17, 6.8, 7.6]], "size": 1.6, "fade": 0.4},
    {"way": [[5.2, 24.2, 0], [7, 20.8, 1], [10, 15.4, 2], [12.4, 12.6, 3.2]], "size": 2.2, "fade": 0.8},
    {"way": [[14.6, 5.4, 6.2], [18.6, 5.2, 7.2], [21.4, 4.6, 8.4]], "size": 1.8, "fade": 1.4},
    {"way": [[12, 19.4, 0.6], [18.4, 16.6, 0.6], [23, 13, 0.8], [26.4, 10.8, 1.3], [28.8, 8.4, 2.6]], "size": 2.6, "fade": 3},
    {"up": -1.4, "fade": 0.5, "line": [[9.5, 22.6], [10.2, 21.1], [13.7, 21.5], [19.3, 19.1], [24.3, 15.3], [26, 17], [31, 23], [24, 30], [10, 31]]},
    {"way": [[24.8, 16, -1.2], [27.3, 14.4, -0.8], [29.6, 12.9, 0], [31.6, 10, 1]], "size": 2, "fade": 1.5},
    {"up": 0, "fade": 0.3, "line": [[-14, 17.6], [-13.2, 20], [-4.2, 25], [2.1, 28.2], [3.5, 26.6], [5.1, 23.3], [6.2, 21], [4.6, 17.6], [3.6, 19.4], [-3, 15.4], [-11.6, 9.8], [-14.4, 14.4]]}
  ],
  "woods": [
    {"height": 13, "trees": 330, "line": [[-130, -215], [-78, -235], [-40, -150], [-10, -124], [16, -88], [40, -80], [62, -70], [60, -44], [96, -56], [140, -130], [172, -225], [172, -240], [60, -240], [-60, -290], [-130, -300]]},
    {"height": 14, "trees": 260, "line": [[-130, -303], [-60, -293], [60, -243], [172, -243], [128, -338], [-50, -392]]}
  ],
  "crops": [
    {"code": "VIG", "rows": 62, "line": [[-130, -203], [-78, -222], [-44, -140], [-40, -44], [-44, -14], [-78, 6]]},
    {"code": "VIG", "rows": 80, "line": [[-40, -138], [-10, -115], [16, -79], [40, -71], [55, -60], [53, -40], [38, -27], [-36, -27], [-38, -44]]},
    {"code": "VIG", "rows": 150, "line": [[34, -24], [54, -37], [62, -40], [96, -50], [108, -2], [72, 44], [46, 44], [44, 14], [35, 2]]},
    {"code": "VIG", "rows": 62, "line": [[-78, 9], [-46, -10], [-44, -3], [-22, 18.6], [-16, 20.6], [-8, 25.4], [2, 31], [4, 46], [-78, 46]]},
    {"code": "VIG", "rows": 118, "line": [[7, 46], [6.6, 30], [12, 25.4], [21, 23.4], [31, 17.4], [37, 8], [42, 14], [43.6, 46]]}
  ]
}
```

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#a65a35`, `#5b2717`, `#f19e60` | tuiles plates orange brun | un peu plus orange |
| Toit du manoir | `#78472e`, `#2a1811`, `#e1945c` | tuiles plates brunes | plus orange |
| Toit de la maison haute | `#5f4628`, `#362616`, `#b38341` | tuiles moussues, brun olive | proche |
| Toit des maisons | `#533429`, `#301c17`, `#805644` | tuiles plates brun rouge | plus rouge |
| Ardoise de la tour, soleil et ombre | `#6d5444` et `#3e3b3a` | ardoise chaude au soleil | proche |
| Grès de l'auberge | `#d17f56`, `#573318`, `#f4b78a` | blocs de grès rose | un peu plus froid |
| Grès de la tour, soleil et ombre | `#f6aa79` et `#a56d53` | gros blocs à bossage | un peu plus froid |
| Bois de la galerie | `#854e2d`, `#120702`, `#cd895c` | bois brun | plus sombre |
| Pavés de la cour | `#d59873`, `#91573a`, `#f4c6a0` | pavés ronds de grès | — |
| Muret de la cour | `#d9885e`, `#5a2e1b`, `#faccaa` | blocs de grès, couronnement plat | — |
| Vigne | `#5f411d`, `#1a1906`, `#dcac68` | feuilles vert jaune, terre entre les rangs | — |
| Sapins | `#333320`, `#0a1314`, `#8d722e` | aiguilles sombres, pointes dorées | — |
| Roche | `#624d2e`, `#2a2314`, `#c49b7e` | grès en touffes | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Longue auberge à deux galeries de bois, lucarnes en file | bas, au centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Manoir à galerie et toit à croupe | haut gauche | jour | absent | fort | réutiliser | modèle `manoir` | non | à faire |
| 3 | Maison haute à colombages | haut, au centre | jour | absent | fort | réutiliser | modèle `maison-haute` | non | à faire |
| 4 | Trois maisons à colombages | haut | jour | absent | fort | réutiliser | modèle `maison` trois fois | non | à faire |
| 5 | Tour de grès, étage à colombages, toit d'ardoise | haut droit | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 6 | Cinq arches de caves dans les murs | milieu | jour | absent | fort | réutiliser | modèle `cave` cinq fois, enterré derrière l'arche | non | à faire |
| 7 | Coteau en trois niveaux | partout | jour | absent | fort | code | « Le relief » | oui | à faire |
| 8 | Cour pavée de l'auberge | bas | jour | absent | fort | réutiliser | genre `yard` | non | à faire |
| 9 | Grand muret de la cour | bas | jour | absent | fort | réutiliser | genre `wall`, 2,7 m, qui dépasse la cour de 0,9 m | non | à faire |
| 10 | Escaliers de grès : droite, centre, gauche, bout de l'auberge | partout | jour | absent | fort | réutiliser | genre `stairs`, 1,2 à 2,2 m, sept volées ; le chemin de la tour finit en marches | non | à faire |
| 11 | Place haute et paliers des caves, pavés | milieu et haut | jour | absent | fort | réutiliser | genre `yard`, quatre fois, et un `path` au-dessus de la cave de droite | non | à faire |
| 12 | Murs de soutènement de grès rose | milieu | jour | absent | fort | réutiliser | genre `wall`, 1,6 à 3,6 m ; ceux des caves passent juste derrière les arches | non | à faire |
| 13 | Murs courbes des vignes | bas droit et gauche | jour | absent | moyen | réutiliser | genre `wall`, 1,5 à 2,6 m ; rochers sous la tour en `rock` | non | à faire |
| 14 | Huit cyprès étroits | devant les murs | jour | absent | moyen | réutiliser | genre `cypress` | non | à faire |
| 15 | Arbres ronds, dont un doré et un pourpre | place et bords | jour | absent | moyen | réutiliser | genres `tree`, `goldenTree`, `bush` et `bed` ; l'arbre pourpre est rendu en vert | non | à faire |
| 16 | Table et bancs | cour de l'auberge | jour | absent | faible | réutiliser | genre `table` | non | à faire |
| 17 | Bacs de fleurs | angles, caves | jour | absent | faible | réutiliser | genre `pot` | non | à faire |
| 18 | Rangs de vigne, à droite et à gauche | bas | jour | absent | fort | réutiliser | genre `vineyard`, un par rang, près des murs ; genre `vines` et culture `VIG` au-delà | non | à faire |
| 19 | Forêt de sapins au-dessus du village | haut | jour | partiel : les vrais bois | fort | réutiliser | `conifers` : tous les bois du carreau en sapins ; deux bois ajoutés | non | à faire |
| 20 | Vallée et monts bleus | haut gauche | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 21 | Galeries, fenêtres et lucarnes allumées | tous les bâtiments | nuit | absent | fort | réutiliser | `pane` aux fenêtres, `bulbs` sous les galeries, `spill` aux portes | non | à faire |
| 22 | Arches des caves éclairées de l'intérieur | milieu | nuit | absent | fort | réutiliser | `lit` et `spill` sur le palier | non | à faire |
| 23 | Lanternes des murs, des escaliers et des rangs de vigne | partout | nuit | absent | fort | réutiliser | genres `lantern` et `lamp` | non | à faire |
| 24 | Feu en haut de la tour | haut droit | nuit | absent : la tourelle manque | moyen | réutiliser | `pane` à la lucarne du toit | non | à faire |

## Les places

À recopier dans `referentiel/lignes/strasbourg-mulhouse/decor.json` (à créer, et à importer dans `build/decor.ts`) : `"halt": "kaysersberg", "style": "vosges", "x": 1018220, "y": 6789760, "heading": 70`. Le texte de gauche dit le numéro de l'élément et d'où vient la place ; il ne va pas dans le fichier. Les places au sol viennent des pixels de la photo, descendus sur ce relief.

```json
"pieces": {
  "1 auberge — vu": {"name": "auberge", "at": [-5.4, 17.8], "turn": -33, "scale": [1, 0.9, 0.85], "up": 0},
  "2 manoir — vu": {"name": "manoir", "at": [-22.4, -10.1], "turn": -33, "scale": 1.06, "up": 11.3},
  "3 maison haute — vu": {"name": "maisonHaute", "at": [0.5, 1], "turn": 65, "scale": 1.02, "up": 8.8},
  "4 maison de droite — vu": {"name": "maison", "at": [17.3, -6.3], "turn": -43, "scale": 0.99, "up": 8.2},
  "4 maison de gauche — vu": {"name": "maison", "at": [-13.1, -15.2], "turn": 38, "scale": 0.99, "up": 7.8},
  "4 maison du fond — vu, pied caché": {"name": "maison", "at": [10.3, -17.1], "turn": -23, "scale": 0.99, "up": 8.4},
  "5 tour — vu": {"name": "tour", "at": [23.7, 1.6], "turn": -71, "scale": 0.99, "up": 8.9},
  "6 cave 1, sous le manoir — vu": {"name": "cave", "at": [-24.2, -3.8], "turn": -29, "scale": 1, "up": 7.6},
  "6 cave 2, sous le manoir — vu": {"name": "cave", "at": [-15.3, -0.2], "turn": -32, "scale": 1, "up": 7.6},
  "6 cave 3, au milieu — vu": {"name": "cave", "at": [-3.1, -0.4], "turn": -44, "scale": 0.98, "up": 4.7},
  "6 cave 4, au milieu — vu": {"name": "cave", "at": [6.5, 4.3], "turn": -39, "scale": 0.97, "up": 4.5},
  "6 cave 5, à droite — vu": {"name": "cave", "at": [13.9, 8.3], "turn": -35, "scale": 0.87, "up": 3.2}
}
```

```json
"dressing": {
  "18 parcelle de vigne 1, au loin à gauche — vu": {"kind": "vines", "size": 6, "rows": 62, "line": [[-97, -120], [-44, -120], [-40, -44], [-44, -14], [-78, 6]]},
  "18 parcelle de vigne 2, derrière le village — vu": {"kind": "vines", "size": 5, "rows": 80, "line": [[-40, -138], [-10, -115], [16, -79], [40, -71], [55, -60], [53, -40], [38, -27], [-36, -27], [-38, -44]]},
  "18 parcelle de vigne 3, à droite — vu": {"kind": "vines", "size": 5, "rows": 150, "line": [[34, -24], [54, -37], [62, -40], [96, -50], [108, -2], [72, 44], [46, 44], [44, 14], [35, 2]]},
  "18 parcelle de vigne 4, devant, à gauche — vu": {"kind": "vines", "size": 3.5, "rows": 62, "line": [[-78, 9], [-46, -10], [-44, -3], [-34, 10], [-26, 19.5], [-16, 27], [-8, 29], [1, 33], [4, 46], [-78, 46]]},
  "18 parcelle de vigne 5, devant, à droite — vu": {"kind": "vines", "size": 3.5, "rows": 118, "line": [[7, 46], [8.5, 33], [15, 32], [26, 27], [34, 20], [39, 12], [42, 14], [43.6, 46]]},
  "8 cour pavée de l’auberge — vu": {"kind": "yard", "line": [[-14.2, 17.4], [-13.2, 20], [-4.2, 25], [2.1, 28.2], [4.4, 25.4], [5.1, 24], [6.2, 21], [4.6, 17.6], [2.1, 22.7], [-13, 12.9]]},
  "9 grand muret de la cour — vu": {"kind": "wall", "size": 2.7, "up": -1.8, "line": [[-14.4, 17.6], [-13.4, 20.2], [-8, 23], [-4.2, 25.3], [2.1, 28.5], [4, 26.4], [4.6, 25.2]]},
  "11 place haute — vu": {"kind": "yard", "line": [[-6, -1.4], [1.9, 2.4], [8, 5.6], [14, 4.6], [21, 4.8], [24.4, 4], [21.6, -1.4], [20, -14], [9, -13], [6, -15], [4, -8], [-4, -8]]},
  "11 palier des caves du milieu — vu": {"kind": "yard", "line": [[-7.8, -2], [-5, 5.2], [1, 9.4], [5.7, 12.6], [9, 11.2], [10, 8.4], [4.6, 7], [-1, 5]]},
  "11 palier de la cave de droite — vu": {"kind": "yard", "line": [[9.6, 7.6], [11.5, 10.2], [14.1, 12], [12.2, 15.7], [10.3, 13.7]]},
  "11 palier des caves hautes — vu": {"kind": "yard", "line": [[-29, -2.6], [-26, 0.2], [-19.6, 3.7], [-15.4, 7.8], [-10, 6], [-13, 2.6], [-21, -1]]},
  "10 grand escalier de droite, bas — vu": {"kind": "stairs", "size": 2.2, "line": [[5.2, 24.2, 0], [7, 20.8, 1]]},
  "10 grand escalier de droite, haut — vu": {"kind": "stairs", "size": 2.2, "line": [[7.6, 19.8, 1], [10, 15.4, 2], [12.4, 12.6, 3.2]]},
  "10 escalier de la cour aux vignes — vu": {"kind": "stairs", "size": 2.2, "line": [[3.9, 28.4, -1.6], [5.1, 25.4, 0]]},
  "10 escalier du centre — vu": {"kind": "stairs", "size": 2, "line": [[-0.6, 5.6, 4.6], [2.6, 2.4, 8.2]]},
  "10 escalier de gauche — vu": {"kind": "stairs", "size": 1.6, "line": [[-20.2, 3.4, 5], [-17, 6.8, 7.6]]},
  "10 escalier au bout de l’auberge — vu": {"kind": "stairs", "size": 1.2, "line": [[-13.6, 17.6, 0], [-14.6, 14.6, 3]]},
  "10 marches du chemin de la tour — vu": {"kind": "stairs", "size": 1.8, "line": [[18.4, 5.2, 7.2], [21.4, 4.6, 8.4]]},
  "10 chemin au-dessus de la cave de droite — vu": {"kind": "path", "size": 1.8, "line": [[13.4, 4.6], [14.6, 5.4], [18.6, 5.2]]},
  "12 soutènement de la place, à gauche de l’escalier — vu": {"kind": "wall", "size": 3.6, "up": 4.6, "line": [[-9.2, -7], [-7, -3.7], [-3.4, -0.2], [-0.9, 2.2], [0.3, 3.2]]},
  "12 soutènement de la place, à droite de l’escalier — vu": {"kind": "wall", "size": 3.6, "up": 4.6, "line": [[3.4, 2.3], [6.3, 4.5], [10.3, 7.7], [11.4, 5.2]]},
  "12 soutènement sous le manoir — vu": {"kind": "wall", "size": 3.6, "up": 7.6, "line": [[-29.8, -7.6], [-28.8, -6], [-21.2, -1.9], [-20, -2.7], [-11.4, 2.4], [-11.6, -2.6], [-15.4, -10]]},
  "12 muret du palier des caves hautes — vu": {"kind": "wall", "size": 1.6, "up": 6.2, "line": [[-28.2, -1.6], [-24, 1.2], [-20.6, 3.2]]},
  "12 mur du palier haut, derrière l’auberge — vu": {"kind": "wall", "size": 3.2, "line": [[-20.8, 4.4, 2.2], [-17.7, 7.5, 4.6], [-15.2, 8.6, 4.6], [-11.4, 7.9, 4.6], [-8.5, 5.6, 4.6]]},
  "12 mur du palier du milieu — vu": {"kind": "wall", "size": 2.6, "up": 2.1, "line": [[1, 10.1], [5.7, 13.3], [9.6, 11.7], [10.3, 9.6]]},
  "12 mur du palier de la cave de droite — vu": {"kind": "wall", "size": 1.8, "up": 1.6, "line": [[12.1, 15.9], [13.6, 14.6], [17.9, 10.4]]},
  "12 mur du jardin, à droite de l’auberge — vu": {"kind": "wall", "size": 2.2, "up": 0, "line": [[4.7, 16.2], [7, 16.9], [9, 16.6]]},
  "12 rampe du grand escalier — vu": {"kind": "wall", "size": 1, "line": [[4.8, 18.4, 0.2], [6.2, 20.4, 0.3], [5.6, 22.6, 0.3]]},
  "13 grand mur courbe des vignes, à droite — vu": {"kind": "wall", "size": 2, "line": [[9.6, 22.2, -1.3], [10.2, 20.8, -1.3], [13.7, 21.2, -1.3], [19.2, 18.8, -1.3], [24.1, 15, -1.2], [26.5, 13.4, -0.8], [28.6, 12, 0], [30.6, 9.3, 1]]},
  "13 mur courbe des vignes, à gauche — vu": {"kind": "wall", "size": 2.2, "up": 2.9, "line": [[-42, -3.6], [-35, 0.8], [-31.2, 3.8], [-28, 6.9], [-22, 6.7], [-20.2, 4.4]]},
  "13 mur bas, à gauche — vu": {"kind": "wall", "size": 1.5, "up": 1.6, "line": [[-33.4, 2.8], [-30.2, 6.8], [-25, 11], [-20.6, 14.9]]},
  "13 mur du bout de l’auberge — vu": {"kind": "wall", "size": 2.6, "up": 0.4, "line": [[-19.6, 15.4], [-17, 17.4], [-15.2, 17.4], [-14.8, 16.4]]},
  "18 rang de vigne 1 — vu": {"kind": "vineyard", "size": 1.4, "line": [[12.5, 15.3], [17.9, 12.2], [24.5, 7.4]]},
  "18 rang de vigne 2 — vu": {"kind": "vineyard", "size": 1.4, "line": [[13.2, 17.4], [20.7, 11.9], [26.7, 7.3]]},
  "18 rang de vigne 3 — vu": {"kind": "vineyard", "size": 1.4, "line": [[14.4, 19.5], [20.4, 14.9], [27.5, 8.5]]},
  "18 rang de vigne 4 — vu": {"kind": "vineyard", "size": 1.4, "line": [[16.1, 19.9], [22.2, 16.1], [27.8, 10.8]]},
  "18 rang de vigne 5 — vu": {"kind": "vineyard", "size": 1.4, "line": [[10.9, 20], [12.9, 20.2]]},
  "18 rang de vigne 6 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-36.9, -1.3], [-28.4, 5.3], [-23, 6.7]]},
  "18 rang de vigne 7 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-39.4, -9.3], [-30.1, -1.6], [-22.5, 3.2]]},
  "18 rang de vigne 8 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-50.2, -33.4], [-34, -7.4], [-25.5, -0.2]]},
  "18 rang de vigne 9 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-17.5, 16.9], [-15.8, 13.9]]},
  "18 rang de vigne 10 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-32.6, 6.2], [-22.4, 14.6], [-14.6, 18.7]]},
  "18 rang de vigne 11 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-29.5, 11], [-20.5, 17], [-14.7, 20.1]]},
  "18 rang de vigne 12 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-27.1, 14.7], [-21.7, 17.4], [-15.2, 21.5]]},
  "18 rang de vigne 13 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-24, 18.5], [-15.9, 24.2]]},
  "18 rang de vigne 14 — vu": {"kind": "vineyard", "size": 1.4, "line": [[-13.4, 22], [-8.4, 25], [-3.7, 27.3]]},
  "18 rang de vigne 15 — vu": {"kind": "vineyard", "size": 1.4, "line": [[10.6, 27.3], [16.5, 24], [24.1, 20.2], [30.4, 16]]},
  "18 rang de vigne 16 — vu": {"kind": "vineyard", "size": 1.4, "line": [[12.9, 28.2], [16.8, 25.9], [22.4, 22.9], [29, 19]]},
  "18 rang de vigne 17 — vu": {"kind": "vineyard", "size": 1.4, "line": [[15.5, 29.2], [19.4, 27.3], [25, 24.4]]},
  "18 rang de vigne 18 — vu": {"kind": "vineyard", "size": 1.4, "line": [[26, 7.6], [26.2, 10], [27, 11.8]]},
  "18 rang de vigne 19 — vu": {"kind": "vineyard", "size": 1.4, "line": [[31.8, -3.2], [30.6, 3], [29.6, 8.6]]},
  "14 cyprès — vu": {"kind": "cypress", "spots": [[-13.8, 16.4, 2.8], [5.7, 13.3, 3.3], [-7.1, 5.3, 2.5], [11.3, 5.6, 3.7], [13.9, 5.7, 2.5], [-19.9, 2.3, 3.1], [-13.4, 1, 2.8], [-39.8, -22.7, 5.3]]},
  "15 arbre doré de la place — vu": {"kind": "goldenTree", "spots": [[8.8, 0, 3.2]]},
  "15 arbres ronds — vu": {"kind": "tree", "spots": [[-52.4, -54.1, 5.5], [-7.7, -19.3, 9.5], [15.9, 5.8, 3], [21.8, 6.7, 4.5], [8.8, 12.3, 2.5], [6.7, 24.9, 1.8]]},
  "15 buissons — vu": {"kind": "bush", "spots": [[-17.7, 18.5, 2.6], [-20, 7.5, 2.3], [10.6, 22.6, 2.1], [8.2, 22.9, 1.5], [-17.5, -2.2, 1.8], [6.3, 18.7, 1.3], [-4.4, -10.9, 2.1], [5.4, -10.9, 2.4], [24.8, 5.9, 1.3], [24.9, 15.3, 1.5], [6.1, 25.7, 1.9], [-13.9, 8, 1.4]]},
  "15 vigne vierge des murs, massifs — vu": {"kind": "bed", "spots": [[-10.5, 18.7, 1.3], [-8.8, 19.8, 1.3], [-7.4, 20.5, 1.2], [-3.3, -7.1, 1.2], [3.2, 3.1, 1], [17.3, 9.3, 1]]},
  "19 sapins isolés devant la forêt — vu, places supposées": {"kind": "fir", "spots": [[46.2, -33.6, 8.4], [49.7, -31.1, 10.1], [52.6, -25.5, 8.5], [-29.9, -114.3, 9.9], [-59.2, -166.1, 12.1]]},
  "16 table et bancs — vu": {"kind": "table", "spots": [[-2.4, 23.5, 1.6]]},
  "16 table de la place — vu": {"kind": "table", "spots": [[7.3, 4.6, 1.6]]},
  "17 bacs — vu": {"kind": "pot", "spots": [[4.2, 22, 0.8], [0, 24.1, 0.6], [-4.2, 23.6, 0.5], [-7.6, 20.4, 0.6], [-1.7, 2, 0.8], [2.7, 5.5, 0.8], [7.6, 8.8, 0.9], [-29.4, -5.9, 0.8], [-22.7, -1.9, 0.8], [-13.8, 3.7, 0.9], [10.9, 9.4, 0.7], [15.1, 10.6, 0.8], [2.8, -5, 0.7]]},
  "13 rochers sous la tour — vu": {"kind": "rock", "spots": [[25, 5.9, 1.8], [26.7, 5.3, 1.8], [28.5, 4.9, 1.7], [29.8, 5.4, 1.7], [30.5, 6.9, 1.6], [24.2, 6.5, 1.4], [19.9, 6.6, 1.2]]},
  "21 fenêtres de l’auberge, rez-de-chaussée — vu": {"kind": "pane", "size": 0.5, "spots": [[-6.6, 2.75, 1.5], [-4.6, 2.75, 1.5], [-2.8, 2.75, 1.5], [-1.1, 2.75, 1.5], [3.4, 2.75, 1.5], [4.6, 2.75, 1.5], [6, 2.75, 1.5], [7.7, 2.75, 1.5]], "on": 0},
  "21 galerie basse de l’auberge — vu": {"kind": "bulbs", "size": 0.09, "spots": [[-6, 2.9, 4], [-4, 2.9, 4], [-2, 2.9, 4], [0, 2.9, 4], [2, 2.9, 4], [4, 2.9, 4], [6, 2.9, 4], [8, 2.9, 4]], "on": 0},
  "21 galerie haute de l’auberge — vu": {"kind": "bulbs", "size": 0.09, "spots": [[-6, 2.9, 5.2], [-4, 2.9, 5.2], [-2, 2.9, 5.2], [0, 2.9, 5.2], [2, 2.9, 5.2], [4, 2.9, 5.2], [6, 2.9, 5.2], [8, 2.9, 5.2]], "on": 0},
  "21 lucarnes de l’auberge — vu": {"kind": "pane", "size": 0.45, "spots": [[-3.4, 2.5, 6.5], [2, 2.5, 6.5], [3.8, 2.5, 6.5], [5.5, 2.5, 6.5], [7.1, 2.5, 6.5]], "on": 0},
  "21 lumière de la porte de l’auberge — vu": {"kind": "spill", "size": 2.8, "at": [1.3, 3.4], "on": 0},
  "21 galerie du manoir — vu": {"kind": "bulbs", "size": 0.09, "spots": [[-3, 4.4, 4.6], [-1, 4.4, 4.6], [1, 4.4, 4.6], [3, 4.4, 4.6]], "on": 1},
  "21 fenêtres du manoir — vu": {"kind": "pane", "size": 0.5, "spots": [[-2, 4.75, 1.7], [1.7, 4.75, 1.7]], "on": 1},
  "21 fenêtres de la maison haute, côté porte — vu": {"kind": "pane", "size": 0.6, "spots": [[-1.8, 3.05, 4.5], [-0.2, 3.05, 4.5], [1.3, 3.05, 4.5]], "on": 2},
  "21 fenêtres de la maison haute, pignon — vu": {"kind": "pane", "size": 0.6, "turn": -90, "spots": [[-1.8, 3.7, 4.5], [0, 3.7, 4.5], [1.8, 3.7, 4.5], [-0.8, 3.7, 6.8], [0.8, 3.7, 6.8]], "on": 2},
  "21 fenêtres de la maison de droite — vu": {"kind": "pane", "size": 0.55, "spots": [[-1.45, 3.95, 3.4], [-0.2, 3.95, 3.4], [1, 3.95, 3.4], [-0.7, 3.95, 5.4], [0.35, 3.95, 5.4], [-1.4, 3.75, 1.25], [1, 3.75, 1.25]], "on": 3},
  "21 fenêtres de la maison de gauche — vu": {"kind": "pane", "size": 0.55, "spots": [[-1.45, 3.95, 3.4], [-0.2, 3.95, 3.4], [1, 3.95, 3.4], [-0.7, 3.95, 5.4], [0.35, 3.95, 5.4], [-1.4, 3.75, 1.25], [1, 3.75, 1.25]], "on": 4},
  "21 fenêtres de la maison du fond — vu": {"kind": "pane", "size": 0.55, "spots": [[-1.45, 3.95, 3.4], [-0.2, 3.95, 3.4], [1, 3.95, 3.4], [-0.7, 3.95, 5.4], [0.35, 3.95, 5.4], [-1.4, 3.75, 1.25], [1, 3.75, 1.25]], "on": 5},
  "21 étage de la tour — vu": {"kind": "pane", "size": 0.6, "spots": [[-1.2, 1.95, 8.8], [-0.4, 1.95, 8.8], [0.5, 1.95, 8.8], [1.2, 1.95, 8.8]], "on": 6},
  "21 étage de la tour, côté cour — vu": {"kind": "pane", "size": 0.6, "turn": -90, "spots": [[-1, 2.1, 8.8], [0, 2.1, 8.8], [1, 2.1, 8.8]], "on": 6},
  "24 feu en haut de la tour — vu": {"kind": "pane", "size": 0.4, "spots": [[-0.6, 1.3, 11]], "on": 6},
  "21 lumière de la porte de la tour — vu": {"kind": "spill", "size": 2.2, "at": [-0.4, 2.6], "on": 6},
  "22 lumière de la cave 1 — vu": {"kind": "lit", "size": 1.6, "at": [0, 1.25], "on": 7},
  "22 lueur au sol de la cave 1 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 7},
  "22 lumière de la cave 2 — vu": {"kind": "lit", "size": 1.6, "at": [0, 1.25], "on": 8},
  "22 lueur au sol de la cave 2 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 8},
  "22 lumière de la cave 3 — vu": {"kind": "lit", "size": 1.6, "at": [0, 1.25], "on": 9},
  "22 lueur au sol de la cave 3 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 9},
  "22 lumière de la cave 4 — vu": {"kind": "lit", "size": 1.6, "at": [0, 1.25], "on": 10},
  "22 lueur au sol de la cave 4 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 10},
  "22 lumière de la cave 5 — vu": {"kind": "lit", "size": 1.6, "at": [0, 1.25], "on": 11},
  "22 lueur au sol de la cave 5 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 11},
  "23 lanternes des murs et des escaliers — vu": {"kind": "lantern", "spots": [[1.7, 26.1, 0.8], [4.8, 24.8, 0.7], [5.7, 22.3, 0.7], [6.3, 20.4, 0.7], [8.9, 15.6, 0.7], [9.9, 17, 0.7], [12.5, 13.9, 0.8], [1.6, 1.8, 0.8], [19, 3, 0.8], [18.8, 5.9, 0.7], [-15, 17.7, 0.7], [-20.8, 4.9, 0.7], [-16.9, 7.2, 0.7], [10.8, 5.8, 0.7], [27.2, 4, 0.7]]},
  "23 lampes des rangs de vigne — vu": {"kind": "lamp", "spots": [[-23.9, 9.2, 0.7], [-11, 23.1, 0.7], [-45.1, -24.3, 0.7], [-55.9, -36.3, 0.7], [16.3, 19.8, 0.7], [23.5, 14.4, 0.7], [29, 10.9, 0.7], [12.4, 22.5, 0.7], [-8.1, 24.7, 0.7], [39.4, -22.2, 0.7], [32.2, 0.6, 0.7], [21.5, 9.1, 0.7]]}
}
```

**Genres d'habillage** : aucun à écrire. `vines` et la culture `VIG` viennent de `feat/villages-3d-doubs` ; tous les autres existent ici. Les cinq parcelles `vines` s'arrêtent là où commencent les rangs `vineyard`, plus fins.

**Fiche de style proposée**, essayée telle quelle dans `build/styles.ts` (les essais des modèles et des lampes passent). Couleurs prises sur la photo, à régler sur les captures du jeu ; lampes placées d'après la photo de nuit.

```ts
  vosges: {
    palette: { earth: '#d59873', track: '#b08a62', stone: ['#8a4a34', '#eab08c'], tile: '#a65a35', shutter: '#6a4028', door: '#5f3c24', planks: '#854e2d', rock: ['#6b4534', '#c49b7e'], leaf: ['#4a5524', '#b3b25a'], grass: '#74733a', verge: '#7f7c36', sheer: 1.4 },
    light: { ...LIGHT, moon: { pieces: [2.6, 3.2, 5], plants: [2.2, 2.7, 3.8], soil: [2.4, 2.9, 4.4] }, walls: 0.55, grey: 0.4, lamp: '#ff9f3a', woods: [0.75, 0.66, 0.42], reach: [400, 1000] },
    few: true,
    pieces: {
      auberge: { file: 'village-vosges-auberge.glb', most: 8000, rubble: 0, lamps: [[-6, 2.9, 4, 1.8], [-2, 2.9, 4, 1.8], [2, 2.9, 4, 1.8], [6, 2.9, 4, 1.8], [-4, 5, 3.8, 1.6], [0, 5, 3.8, 1.6], [4, 5, 3.8, 1.6], [1.4, 1.2, 3.6, 1.8]] },
      manoir: { file: 'village-vosges-manoir.glb', most: 5000, rubble: 0, lamps: [[-2, 4.6, 4.6, 1.8], [2, 4.6, 4.6, 1.8], [0, 1.6, 4.9, 1.6], [4, 4.6, 0, 1.6]] },
      maisonHaute: { file: 'village-vosges-maison-haute.glb', most: 4000, rubble: 0, lamps: [[-1.8, 4.5, 3.2, 1.4], [1.3, 4.5, 3.2, 1.4], [-3.8, 4.5, 0, 1.6], [0, 1.4, 3.4, 1.6]] },
      maison: { file: 'village-vosges-maison.glb', most: 4000, rubble: 0, lamps: [[-1.4, 3.4, 4, 1.4], [1, 3.4, 4, 1.4], [0, 5.4, 4, 1.1], [0, 1.2, 4, 1.4]] },
      tour: { file: 'village-vosges-tour.glb', ledge: { at: [2.2, 6.83, 0], way: 90, rise: 0.6 }, most: 6000, rubble: 0, lamps: [[0, 8.8, 2, 1.8], [-2.1, 8.8, 0, 1.6], [2.1, 8.8, 0, 1.6], [-0.4, 1.4, 2.6, 1.8], [-0.6, 11, 1.3, 1.1]] },
      cave: { file: 'village-vosges-cave.glb', most: 1700, joins: true, rubble: 0, lamps: [[0, 1.4, 1.4, 2], [0, 0.6, 3, 2]] },
    },
  },
```

## Le replat

Mesuré sur le modèle, puis avec `perch.test.ts`, dans une copie où le vol libre, Le Doubs et ce plan sont réunis.

```ts
ledge: { at: [2.2, 6.83, 0], way: 90, rise: 0.6 } // `tour`, dans build/styles.ts
```

- **Dégagé** : dalle plate à y 6,83, 15,7 m au-dessus de la cour, tournée vers l'avant, au-dessus des vignes. Envol, retour, tenues et vue d'arrivée : rien ne la touche, rien ne la cache, le village est dans l'image.
- **`rise` est à ajouter par la branche du vol libre** (à ôter de la fiche de style tant que le champ n'existe pas) : avant de se poser, elle passe 1,4 m au-dessus du replat (`over`, dans `acts/act.ts`), pour franchir un garde-corps. Ici, pas de garde-corps, mais un avant-toit 2,4 m plus haut : à 1,4 m elle le traverse. De 0,3 à 0,7, tout passe. Il faut un champ facultatif, 1,4 par défaut. Tant qu'il manque, l'essai « over its railing » échoue pour ce village.
- **Une gare `canopy` dont le village est à droite de la voie** : au retour, elle descend à travers un câble et un poteau du quai. Vrai aux cinq endroits essayés, du km 78,60 au km 78,80 : c'est le chemin du retour (`stops`) qui ne connaît pas ce cas, pas le lieu. À corriger dans la branche du vol libre.
- **Repli, si elle ne le corrige pas** : `"kind": "clearing"` au même endroit, où tout passe. Mais la ligne aurait alors trois `clearing` sur huit (deux au plus, 30 % au plus) : il faudrait l'écrire dans sa feuille de route, « Écart clearing : ».
- L'essai de `scene/village.test.ts` sur la chaise de l'auberge lit une liste de lignes : y ajouter `strasbourg-mulhouse`. Il passe alors.

## Le budget

Limites : 450 000 triangles et 150 appels par vue, vue tournée comprise. Village posé à l'essai sur la même copie, compté par `outils/budget-vues.mjs` et `outils/budget-villages.mjs` le 2026-12-30.

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 77,4 à 80, cinq écrans | 335 862 | 123 | 0 |
| Le même, vue tournée | 378 450 | 133 | 0 |
| Le même, vue tournée, sans le village | 345 179 | 133 | 0 |
| Vol libre, toute la zone, 79 877 vues | **445 788** | **146** | 0 |

- **La vue la plus lourde** est prise à 700 m, au-dessus du bourg de Kaysersberg : sans le village elle coûte déjà 395 500 triangles environ ; le village en ajoute 48 000.
- **Poids du plan** : 97 293 triangles en 12 appels. Les bâtiments en font 42 780 en 6 appels : les trois maisons et les cinq caves sont des pièces répétées, un appel chacune. L'habillage en fait 54 513, dont 19 000 environ de murs, 7 000 de rangs `vineyard`, 5 000 de pavés, 3 500 de `vines`.
- **À tenir : 97 000 triangles et 12 appels pour tout le village.** Il reste 4 200 triangles dans la vue la plus lourde : bâtiments, bois et `vines` ne peuvent presque plus grossir. Les murs et les rangs `vineyard` ne comptent pas dans cette vue (mesuré en les ôtant) : ils ont un peu plus de place.
- **Réglé pour tenir** : le premier compte donnait 462 412 triangles et 153 appels. `thin` à 0,5 et des rangs `vines` à 5 et 6 m ont suffi.
- **Si la place manque** : `thin` à 0,4 d'abord, puis des rangs `vines` plus espacés (tous ensemble, ils n'y font que 3 500 triangles).

## Ce qui n'est pas vérifié

- Aucune capture dans le vrai moteur : les images de contrôle viennent d'un dessin simple du plan, sans ses matières ni sa lumière.
- La nuit : fenêtres et lampes placées et vérifiées sur les façades dessinées, jamais vues allumées.
- La forêt à demi-densité (`thin`) : jugée sur les comptes, pas à l'œil.
- La commune exacte sous le village lui-même : Ammerschwihr sans doute, comme sous le quai.
- Le budget est compté avec la branche du Doubs au commit `e83aade2`, sur une fusion d'essai ; cette branche a avancé depuis : à recompter après la pose.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 5 | Tourelle à flèche derrière la tour | la tourelle seule | 34 | aucun |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | plan de l'Architecte | 97 293 triangles, 12 appels, à l'essai |
