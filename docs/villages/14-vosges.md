# Les Caves du Grès Rose (14-vosges) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 à 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; **posé dans le jeu le 2026-12-30**, de jour et de nuit, en sept tours, puis **repris le même jour par un œil neuf** : vignes, crête, forêt, ardoise, murs. Reste l'essai sur téléphone. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `strasbourg-mulhouse`, coteau de vignes au sud de la Weiss, entre Kaysersberg et Ammerschwihr, **(1 018 220 ; 6 789 760)**, façade 70°, regard 250°. Halte `kaysersberg` **déplacée du km 77,86 au km 78,74**, sorte `canopy` gardée ; ni ligne, ni raccord, ni trajet, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : six images refaites d'après la photo ; `village-vosges-{auberge,manoir,maison-haute,maison,tour,cave}.glb`, vus sur leurs quatre côtés. **208 crédits dépensés**
- **Reste à faire** : le replat, par la branche du vol libre
- **À demander à la branche du vol libre** : deux réglages, section « Le replat »
- **Dernière comparaison** : tour 8, le 2026-12-30, par un agent neuf, à 6 h du matin (`soleil@6` : ciel pâle, pierre chaude) et de nuit. `node outils/capture.mjs --page village --ligne strasbourg-mulhouse --style vosges --place=0.4,53.7,13.8,0.4,8,41.8 --ciel soleil@6 --ciel nuit`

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
| `village-vosges-tour.glb` | 5,37 × 15,50 × 4,73 m | 6 000 | 766 Ko | sur +Z (x −0,3), 1,5 m environ |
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
{ "id": "kaysersberg", "s": 78740, "name": "Vendange-au-Nectar", "place": "Ammerschwihr", "kind": "canopy" }
```

- **Dans** `referentiel/lignes/strasbourg-mulhouse/villages.json`, puis `node outils/villages.mjs strasbourg-mulhouse` récrit `sites.json`. Essayé sur une copie : `--controle` répond que tout tient.
- **Écarts entre haltes** : `haut-koenigsbourg` à 17,38 km, `colmar` à 18,16 km ; il en faut de 15 à 25.
- **Aucun trajet du jeu n'emprunte encore cette ligne** : rien à recalculer pour les joueurs, mais le village ne se verra que lorsqu'un trajet y passera.
- **Quai** : à 330 m du village, vide de 22,9 m sous la voie, virage de 1°. Le village entier se voit de là, de trois quarts, avec ses vignes et les monts derrière (dessiné, `depuis-le-quai.png`).
- **Commune** : à ce kilomètre, `lieux.json` place la voie sur Ammerschwihr ; `place` suit, comme pour les autres haltes.
- **Nom** : la halte garde « Vendange-au-Nectar ». « Caves-du-Grès-Rose » reste possible, si OshOEz veut que la halte porte le nom de son village.
- **Fait** : `villages.json`, `sites.json` et la feuille de route de la ligne sont à jour.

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
| Les monts de gauche n'ont pas la même ligne que sur la photo | vrai relief | faible |
| Au-delà de 220 m, la vraie vigne est un sol vert sans rangs | le moteur range la nature « Vigne » de l'IGN avec les bois sans arbres ; la dessiner toucherait toutes les lignes | moyen |
| Les rangs lointains sont à 2,8 m l'un de l'autre, contre 2 m environ sur la photo | budget | faible |
| La tourelle à flèche derrière la tour manque, et son feu avec | modèle | moyen |
| Le toit de la maison du fond est à pignon et en tuiles | modèle `maison` | faible |

## Le relief

**La crête est abaissée, choix de l'agent** : la vraie colline montait 3° trop haut et sortait par le haut de l'image, à droite. Quinze côtes (`way`, les premiers `levels`) la rabotent entre 260 et 980 m, juste sous la ligne de vue de la crête de la photo : de 12 m à gauche à 38 m au sommet, et 64 m au bord droit de l'image. Devant et derrière, le vrai relief reste, et les monts de gauche ne bougent pas. Vu de très loin, le relief simplifié garde la vraie hauteur. **Effet sur la halte** : `node outils/villages.mjs strasbourg-mulhouse`, à relancer dès que le relief change, y replace les maisons suspendues, d'un mètre au plus, et en garde six au lieu de sept ; le sol n'y bouge pas (mesuré), la cause n'est pas cherchée, et `--controle` dit que tout tient. Pour revenir au vrai sommet : retirer ces quinze côtes, puis relancer cette commande.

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
- **`conifers`** met en sapins tous les bois du carreau ; **`thin` à 0,5** garde la moitié de leurs arbres, pour le budget. Pour que la forêt reste serrée au cadrage de la photo, deux bois serrés sont ajoutés là où elle les montre.
- **`line`** a été choisie pour que ses bords ne coupent pas mal les vrais champs : un premier tracé faisait échouer `land.test.ts`. Ne la bouge pas sans relancer cet essai.

```json
"land": {
  "z": 241,
  "line": [[-80, 50], [70, 50], [112, 0], [180, -130], [182, -240], [130, -345], [-50, -400], [-134, -330], [-140, -200]],
  "conifers": true,
  "thin": 0.5,
  "levels": [
    {"way": [[-88.8, -206.3, 23.2], [-129.9, -326.3, 40.7], [-143.6, -366.3, 46.5], [-171.1, -446.3, 53.3], [-212.2, -566.3, 62.4]], "size": 46, "fade": 34},
    {"way": [[-72.7, -206.3, 26.9], [-106.4, -326.3, 46.7], [-140.1, -446.3, 65], [-173.9, -566.3, 76.3]], "size": 46, "fade": 34},
    {"way": [[-52, -206.3, 32.2], [-76.2, -326.3, 54.8], [-100.4, -446.3, 77.4], [-108.4, -486.3, 84.2], [-124.6, -566.3, 93.7]], "size": 46, "fade": 34},
    {"way": [[-31.3, -206.3, 34.4], [-46, -326.3, 58.2], [-60.6, -446.3, 82], [-65.5, -486.3, 89.9], [-75.2, -566.3, 100.9], [-80.1, -606.3, 106]], "size": 46, "fade": 34},
    {"way": [[-10.6, -206.3, 36.7], [-15.7, -326.3, 61.7], [-20.8, -446.3, 86.7], [-25.9, -566.3, 107.5], [-29.3, -646.3, 118.5]], "size": 46, "fade": 34},
    {"way": [[10.1, -206.3, 38.9], [14.5, -326.3, 65.2], [19, -446.3, 91.4], [21.9, -526.3, 108.9], [23.4, -566.3, 115.6], [27.9, -686.3, 133.5]], "size": 46, "fade": 34},
    {"way": [[30.7, -206.3, 39.8], [44.7, -326.3, 66.7], [58.7, -446.3, 93.7], [72.7, -566.3, 120.6], [86.7, -686.3, 139.2], [91.4, -726.3, 145.4]], "size": 46, "fade": 34},
    {"way": [[90.7, -406.3, 86.8], [114.2, -526.3, 114.3], [122.1, -566.3, 123.5], [137.8, -646.3, 136.9], [161.3, -766.3, 156.1]], "size": 46, "fade": 34},
    {"way": [[138.3, -446.3, 98.6], [171.4, -566.3, 126.8], [204.5, -686.3, 148], [237.6, -806.3, 167.9], [270.7, -926.3, 187.7]], "size": 46, "fade": 34},
    {"way": [[163.9, -406.3, 88.7], [206.5, -526.3, 116.6], [220.7, -566.3, 125.2], [249.1, -646.3, 138.2], [291.8, -766.3, 157.8], [334.4, -886.3, 177.3], [348.6, -926.3, 183.8]], "size": 46, "fade": 34},
    {"way": [[165.7, -326.3, 65.7], [217.8, -446.3, 92], [252.6, -526.3, 109.6], [270, -566.3, 115.6], [304.8, -646.3, 127.6]], "size": 46, "fade": 34},
    {"way": [[175.3, -286.3, 50.8], [237, -406.3, 74.8], [278.2, -486.3, 90.8], [298.8, -526.3, 96.7], [339.9, -606.3, 107.1]], "size": 46, "fade": 34},
    {"way": [[178.6, -246.3, 36], [249.9, -366.3, 57], [321.2, -486.3, 76.6], [392.4, -606.3, 89.2]], "size": 46, "fade": 34},
    {"way": [[175.5, -206.3, 22.2], [256.4, -326.3, 39.7], [337.2, -446.3, 55.8], [418, -566.3, 64.9], [445, -606.3, 68]], "size": 46, "fade": 34},
    {"way": [[196.2, -206.3, 20.6], [286.6, -326.3, 37.1], [346.8, -406.3, 47.4], [377, -446.3, 50.1], [467.3, -566.3, 58.2]], "size": 46, "fade": 34},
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
    {"height": 10, "trees": 110, "line": [[-140, -150], [-130, -130], [-94, -102], [-76, -99], [-66, -103], [-72, -118], [-100, -160], [-112, -170]]},
    {"height": 13, "trees": 320, "line": [[-104, -205], [-66, -212], [-40, -150], [-10, -124], [16, -88], [40, -80], [62, -70], [60, -44], [96, -56], [140, -130], [166, -205], [120, -222], [40, -222], [-40, -238], [-100, -240]]}
  ],
  "crops": [
    {"code": "VIT", "rows": 1, "line": [[-88, -88], [-68, -82], [-56, -110], [-44, -140], [-40, -44], [-44, -14], [-78, 6]]},
    {"code": "VIT", "rows": 28, "line": [[-40, -138], [-10, -115], [16, -79], [40, -71], [55, -60], [53, -40], [38, -27], [-36, -27], [-38, -44]]},
    {"code": "VIT", "rows": 150, "line": [[34, -24], [54, -37], [62, -40], [96, -50], [108, -2], [72, 44], [46, 44], [44, 14], [35, 2]]},
    {"code": "VIT", "rows": 62, "line": [[-78, 9], [-46, -10], [-44, -3], [-22, 18.6], [-16, 20.6], [-8, 25.4], [2, 31], [4, 46], [-78, 46]]},
    {"code": "VIT", "rows": 118, "line": [[7, 46], [6.6, 30], [12, 25.4], [21, 23.4], [31, 17.4], [37, 8], [42, 14], [43.6, 46]]}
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
| 1 | Longue auberge à deux galeries de bois, lucarnes en file | bas, au centre | jour | absent | fort | réutiliser | modèle `auberge` | non | fait : mêmes galeries, mêmes lucarnes ; murs enduits entre les galeries plus clairs |
| 2 | Manoir à galerie et toit à croupe | haut gauche | jour | absent | fort | réutiliser | modèle `manoir` | non | fait |
| 3 | Maison haute à colombages | haut, au centre | jour | absent | fort | réutiliser | modèle `maison-haute` | non | fait |
| 4 | Trois maisons à colombages | haut | jour | absent | fort | réutiliser | modèle `maison` trois fois | non | fait : un seul modèle pour les trois ; celle du fond n'a pas son toit d'ardoise à demi-croupe |
| 5 | Tour de grès, étage à colombages, toit d'ardoise | haut droit | jour | absent | fort | réutiliser | modèle `tour` | non | fait : ardoise gris-bleu ; la tourelle à flèche manque |
| 6 | Cinq arches de caves dans les murs | milieu | jour | absent | fort | réutiliser | modèle `cave` cinq fois, enterré derrière l'arche | non | fait |
| 7 | Coteau en trois niveaux | partout | jour | absent | fort | code | « Le relief » | oui | fait |
| 8 | Cour pavée de l'auberge | bas | jour | absent | fort | réutiliser | genre `yard` | non | fait : genre `setts` sur `yard`, pavés de grès |
| 9 | Grand muret de la cour | bas | jour | absent | fort | réutiliser | genre `sandstone`, 2,7 m, qui dépasse la cour de 0,9 m | non | fait : genre `sandstone` |
| 10 | Escaliers de grès : droite, centre, gauche, bout de l'auberge | partout | jour | absent | fort | réutiliser | genre `steps`, 1,2 à 2,2 m, sept volées ; le chemin de la tour finit en marches | non | fait : genre `steps`, sept volées ; pierres un peu bosselées |
| 11 | Place haute et paliers des caves, pavés | milieu et haut | jour | absent | fort | réutiliser | genre `yard`, quatre fois, et un `path` au-dessus de la cave de droite | non | fait : `setts` sur `yard` |
| 12 | Murs de soutènement de grès rose | milieu | jour | absent | fort | réutiliser | genre `sandstone`, 1,6 à 3,6 m ; ceux des caves passent juste derrière les arches | non | fait : genre `sandstone` |
| 13 | Murs courbes des vignes | bas droit et gauche | jour | absent | moyen | réutiliser | genre `sandstone`, 1,5 à 2,6 m ; rochers sous la tour en `rock` | non | fait : genre `sandstone` ; sept rochers sous la tour |
| 14 | Huit cyprès étroits | devant les murs | jour | absent | moyen | réutiliser | genre `yew` | non | fait : genre `yew`, douze, plus larges et plus sombres que `cypress` |
| 15 | Arbres ronds, dont un doré et un pourpre | place et bords | jour | absent | moyen | réutiliser | genres `oak`, `goldenTree`, `copperTree`, `copse` et `vine` | non | fait : `oak`, `amberTree` (deux arbres dorés), `copperTree`, une cinquantaine de `copse`, `vine` sur les murs |
| 16 | Table et bancs | cour de l'auberge | jour | absent | faible | réutiliser | genre `trestle` | non | fait : genre `trestle`, deux tables |
| 17 | Bacs de fleurs | angles, caves | jour | absent | faible | réutiliser | genre `tub` | non | fait : genre `tub`, vingt-cinq, dont une file au pied de l'auberge |
| 18 | Rangs de vigne, à droite et à gauche | bas | jour | absent | fort | réutiliser | genre `vinerow`, un par rang, près des murs ; genre `vineslope` et culture `VIG` au-delà | non | fait : `vinerow` en pieds séparés, terre nue dessous (`dug` et culture `VIT`), `vineslope` au-delà ; ni piquets ni grappes |
| 19 | Forêt de sapins au-dessus du village | haut | jour | partiel : les vrais bois | fort | réutiliser | `conifers` : tous les bois du carreau en sapins ; deux bois ajoutés ; genre `firs` au loin | non | fait : deux bois de sapins, sept rangs de `firs` sur la pente et trois sur la crête, feuillus dorés mêlés, lisière en `clump` |
| 20 | Vallée et monts bleus | haut gauche | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | réglé : vrai relief gardé ; ciel bleu pâle au lieu du couchant |
| 21 | Galeries, fenêtres et lucarnes allumées | tous les bâtiments | nuit | absent | fort | réutiliser | `pane` aux fenêtres, `bulbs` sous les galeries, `spill` aux portes | non | fait |
| 22 | Arches des caves éclairées de l'intérieur | milieu | nuit | absent | fort | réutiliser | lampes du modèle, `bulbs` et `spill` sur le palier | non | fait : lampes de la fiche de style sur la porte de bois, une ampoule, `spill` au sol |
| 23 | Lanternes des murs, des escaliers et des rangs de vigne | partout | nuit | absent | fort | réutiliser | genres `lantern` et `lamp` | non | fait : quinze lanternes et vingt lampes, chacune poussée vers le sol plat le plus proche |
| 24 | Feu en haut de la tour | haut droit | nuit | absent : la tourelle manque | moyen | réutiliser | `pane` à la lucarne du toit | non | fait en partie : une lucarne du toit et l'étage de la tour sont éclairés ; la tourelle à flèche, qui porte le feu, manque |

## Les places

Recopié dans `referentiel/lignes/strasbourg-mulhouse/decor.json`, importé par `build/decor.ts` : `"halt": "kaysersberg", "style": "vosges", "x": 1018220, "y": 6789760, "heading": 70`. Le texte de gauche dit le numéro de l'élément et d'où vient la place ; il ne va pas dans le fichier. Les places au sol viennent des pixels de la photo, descendus sur ce relief.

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
  "18 parcelle de vigne 1, au loin à gauche — vu": {"kind": "vineslope", "size": 2.8, "rows": 1, "line": [[-86, -84], [-66, -78], [-54, -108], [-44, -120], [-40, -50], [-52, -36], [-60, -20], [-78, -6]]},
  "18 parcelle de vigne 2, derrière le village — vu": {"kind": "vineslope", "size": 3.2, "rows": 28, "line": [[-40, -138], [-10, -115], [16, -79], [40, -71], [55, -60], [53, -40], [38, -27], [-36, -27], [-38, -44]]},
  "18 parcelle de vigne 3, à droite — vu": {"kind": "vineslope", "size": 2.8, "rows": 150, "line": [[35, -21], [54, -37], [62, -40], [96, -50], [108, -2], [72, 44], [48, 44], [45, 14], [38, -2], [36, -12]]},
  "18 parcelle de vigne 4, devant, à gauche — vu": {"kind": "vineslope", "size": 3.2, "rows": 62, "line": [[-78, 9], [-62, -4], [-46, 2], [-38, 12], [-30, 24], [-20, 33], [-8, 38], [0, 40], [4, 46], [-78, 46]]},
  "18 parcelle de vigne 5, devant, à droite — vu": {"kind": "vineslope", "size": 3.2, "rows": 118, "line": [[7, 46], [10, 40], [22, 37], [34, 30], [42, 20], [44, 14], [43.6, 46]]},
  "8 cour pavée de l’auberge — vu": {"kind": "yard", "line": [[-14.2, 17.4], [-13.2, 20], [-4.2, 25], [2.1, 28.2], [4.4, 25.4], [5.1, 24], [6.2, 21], [4.6, 17.6], [2.1, 22.7], [-13, 12.9]]},
  "8 pavés de la cour — vu": {"kind": "setts", "size": 0.42, "rows": 57, "line": [[-14.2, 17.4], [-13.2, 20], [-4.2, 25], [2.1, 28.2], [4.4, 25.4], [5.1, 24], [6.2, 21], [4.6, 17.6], [2.1, 22.7], [-13, 12.9]]},
  "9 grand muret de la cour — vu": {"kind": "sandstone", "size": 2.7, "up": -1.8, "line": [[-14.4, 17.6], [-13.4, 20.2], [-8, 23], [-4.2, 25.3], [2.1, 28.5], [4, 26.4], [4.6, 25.2]]},
  "11 place haute — vu": {"kind": "yard", "line": [[-6, -1.4], [1.9, 2.4], [8, 5.6], [14, 4.6], [21, 4.8], [24.4, 4], [21.6, -1.4], [20, -14], [9, -13], [6, -15], [4, -8], [-4, -8]]},
  "11 palier des caves du milieu — vu": {"kind": "yard", "line": [[-7.8, -2], [-5, 5.2], [1, 9.4], [5.7, 12.6], [9, 11.2], [10, 8.4], [4.6, 7], [-1, 5]]},
  "11 palier de la cave de droite — vu": {"kind": "yard", "line": [[9.6, 7.6], [11.5, 10.2], [14.1, 12], [12.2, 15.7], [10.3, 13.7]]},
  "11 palier des caves hautes — vu": {"kind": "yard", "line": [[-29, -2.6], [-26, 0.2], [-19.6, 3.7], [-15.4, 7.8], [-10, 6], [-13, 2.6], [-21, -1]]},
  "11 place haute, pavés — vu": {"kind": "setts", "size": 0.7, "rows": 65, "line": [[-6, -1.4], [1.9, 2.4], [8, 5.6], [14, 4.6], [21, 4.8], [24.4, 4], [21.6, -1.4], [20, -14], [9, -13], [6, -15], [4, -8], [-4, -8]]},
  "11 palier des caves du milieu, pavés — vu": {"kind": "setts", "size": 0.45, "rows": 46, "line": [[-7.8, -2], [-5, 5.2], [1, 9.4], [5.7, 12.6], [9, 11.2], [10, 8.4], [4.6, 7], [-1, 5]]},
  "11 palier de la cave de droite, pavés — vu": {"kind": "setts", "size": 0.45, "rows": 55, "line": [[9.6, 7.6], [11.5, 10.2], [14.1, 12], [12.2, 15.7], [10.3, 13.7]]},
  "11 palier des caves hautes, pavés — vu": {"kind": "setts", "size": 0.45, "rows": 58, "line": [[-29, -2.6], [-26, 0.2], [-19.6, 3.7], [-15.4, 7.8], [-10, 6], [-13, 2.6], [-21, -1]]},
  "10 grand escalier de droite, bas — vu": {"kind": "steps", "size": 2.2, "line": [[5.2, 24.2, 0], [7, 20.8, 1]]},
  "10 grand escalier de droite, haut — vu": {"kind": "steps", "size": 2.2, "line": [[7.6, 19.8, 1], [10, 15.4, 2], [12.4, 12.6, 3.2]]},
  "10 escalier de la cour aux vignes — vu": {"kind": "steps", "size": 2.2, "line": [[3.9, 28.4, -1.6], [5.1, 25.4, 0]]},
  "10 escalier du centre — vu": {"kind": "steps", "size": 2, "line": [[-0.6, 5.6, 4.6], [2.6, 2.4, 8.2]]},
  "10 escalier de gauche — vu": {"kind": "steps", "size": 1.6, "line": [[-20.2, 3.4, 5], [-17, 6.8, 7.6]]},
  "10 escalier au bout de l’auberge — vu": {"kind": "steps", "size": 1.2, "line": [[-13.6, 17.6, 0], [-14.6, 14.6, 3]]},
  "10 marches du chemin de la tour — vu": {"kind": "steps", "size": 1.8, "line": [[18.4, 5.2, 7.2], [21.4, 4.6, 8.4]]},
  "10 chemin au-dessus de la cave de droite — vu": {"kind": "path", "size": 1.8, "line": [[13.4, 4.6], [14.6, 5.4], [18.6, 5.2]]},
  "12 soutènement de la place, à gauche de l’escalier — vu": {"kind": "sandstone", "size": 3.6, "up": 4.6, "line": [[-9.2, -7], [-7, -3.7], [-3.4, -0.2], [-0.9, 2.2], [0.3, 3.2]]},
  "12 soutènement de la place, à droite de l’escalier — vu": {"kind": "sandstone", "size": 3.6, "up": 4.6, "line": [[3.4, 2.3], [6.3, 4.5], [10.3, 7.7], [11.4, 5.2]]},
  "12 soutènement sous le manoir — vu": {"kind": "sandstone", "size": 3.6, "up": 7.6, "line": [[-29.8, -7.6], [-28.8, -6], [-21.2, -1.9], [-20, -2.7], [-11.4, 2.4], [-11.6, -2.6], [-15.4, -10]]},
  "12 muret du palier des caves hautes — vu": {"kind": "sandstone", "size": 1.6, "up": 6.2, "line": [[-28.2, -1.6], [-24, 1.2], [-20.6, 3.2]]},
  "12 mur du palier haut, derrière l’auberge — vu": {"kind": "sandstone", "size": 3.2, "line": [[-20.8, 4.4, 2.2], [-17.7, 7.5, 4.6], [-15.2, 8.6, 4.6], [-11.4, 7.9, 4.6], [-8.5, 5.6, 4.6]]},
  "12 mur du palier du milieu — vu": {"kind": "sandstone", "size": 2.6, "up": 2.1, "line": [[1, 10.1], [5.7, 13.3], [9.6, 11.7], [10.3, 9.6]]},
  "12 mur du palier de la cave de droite — vu": {"kind": "sandstone", "size": 1.8, "up": 1.6, "line": [[12.1, 15.9], [13.6, 14.6], [17.9, 10.4]]},
  "12 mur du jardin, à droite de l’auberge — vu": {"kind": "sandstone", "size": 2.2, "up": 0, "line": [[4.7, 16.2], [7, 16.9], [9, 16.6]]},
  "12 rampe du grand escalier — vu": {"kind": "sandstone", "size": 1, "line": [[4.8, 18.4, 0.2], [6.2, 20.4, 0.3], [5.6, 22.6, 0.3]]},
  "13 grand mur courbe des vignes, à droite — vu": {"kind": "sandstone", "size": 2, "line": [[9.6, 22.2, -1.3], [10.2, 20.8, -1.3], [13.7, 21.2, -1.3], [19.2, 18.8, -1.3], [24.1, 15, -1.2], [26.5, 13.4, -0.8], [28.6, 12, 0], [30.6, 9.3, 1]]},
  "13 mur courbe des vignes, à gauche — vu": {"kind": "sandstone", "size": 2.2, "up": 2.9, "line": [[-42, -3.6], [-35, 0.8], [-31.2, 3.8], [-28, 6.9], [-22, 6.7], [-20.2, 4.4]]},
  "13 mur bas, à gauche — vu": {"kind": "sandstone", "size": 1.5, "up": 1.6, "line": [[-33.4, 2.8], [-30.2, 6.8], [-25, 11], [-20.6, 14.9]]},
  "13 mur du bout de l’auberge — vu": {"kind": "sandstone", "size": 2.6, "up": 0.4, "line": [[-19.6, 15.4], [-17, 17.4], [-15.2, 17.4], [-14.8, 16.4]]},
  "18 rang de vigne 1 — vu": {"kind": "vinerow", "size": 1.45, "line": [[12.5, 15.3], [17.9, 12.2], [24.5, 7.4]]},
  "18 rang de vigne 2 — vu": {"kind": "vinerow", "size": 1.45, "line": [[13.2, 17.4], [20.7, 11.9], [26.7, 7.3]]},
  "18 rang de vigne 3 — vu": {"kind": "vinerow", "size": 1.45, "line": [[14.4, 19.5], [20.4, 14.9], [27.5, 8.5]]},
  "18 rang de vigne 4 — vu": {"kind": "vinerow", "size": 1.45, "line": [[16.1, 19.9], [22.2, 16.1], [27.8, 10.8]]},
  "18 rang de vigne 5 — vu": {"kind": "vinerow", "size": 1.45, "line": [[10.9, 20], [12.9, 20.2]]},
  "18 rang de vigne 6 — vu": {"kind": "vinerow", "size": 1.45, "line": [[-36.9, -1.3], [-28.4, 5.3], [-23, 6.7]]},
  "18 rang de vigne 7 — vu": {"kind": "vinerow", "size": 1.45, "line": [[-39.4, -9.3], [-30.1, -1.6], [-22.5, 3.2]]},
  "18 rang de vigne 8 — vu": {"kind": "vinerow", "size": 1.45, "line": [[-50.2, -33.4], [-34, -7.4], [-25.5, -0.2]]},
  "18 rang de vigne 18 — vu": {"kind": "vinerow", "size": 1.45, "line": [[26, 7.6], [26.2, 10], [27, 11.8]]},
  "18 rang de vigne 19 — vu": {"kind": "vinerow", "size": 1.45, "line": [[31.8, -3.2], [30.6, 3], [29.6, 8.6]]},
  "18 rang du bas, à gauche, 1 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-46, -4], [-38, 0.5], [-33.6, 7], [-28, 11.8], [-22.6, 16], [-17.6, 20.4], [-13.2, 22.9], [-8.4, 25.8], [-3, 28.8], [1.2, 31]]},
  "18 rang du bas, à gauche, 2 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-46.9, -2.3], [-39.3, 1.9], [-35, 8.3], [-29.2, 13.3], [-23.8, 17.5], [-18.7, 21.9], [-14.2, 24.5], [-9.4, 27.4], [-3.9, 30.5], [0.3, 32.7]]},
  "18 rang du bas, à gauche, 3 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-47.9, -0.7], [-40.5, 3.3], [-36.4, 9.5], [-30.4, 14.7], [-25, 18.9], [-19.8, 23.5], [-15.1, 26.2], [-10.3, 29.1], [-4.8, 32.1]]},
  "18 rang du bas, à gauche, 4 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-49.4, 2.1], [-42.6, 5.7], [-38.8, 11.6], [-32.4, 17.2], [-27.1, 21.4], [-21.7, 26], [-16.7, 28.9], [-11.9, 31.9]]},
  "18 rang du bas, à gauche, 5 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-50.4, 3.8], [-43.9, 7.2], [-40.3, 12.9], [-33.6, 18.7], [-28.3, 22.9], [-22.9, 27.6], [-17.7, 30.6]]},
  "18 rang du bas, à gauche, 6 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-51.3, 5.4], [-45.2, 8.6], [-41.7, 14.2], [-34.8, 20.2], [-29.5, 24.3], [-24, 29.1], [-18.7, 32.2]]},
  "18 rang du bas, à gauche, 7 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-52.2, 7.1], [-46.4, 10], [-43.1, 15.4], [-36, 21.6], [-30.7, 25.8], [-25.1, 30.6]]},
  "18 terre nue sous les vignes, en bas à gauche — vu": {"kind": "dug", "size": 1.5, "line": [[-46, -3], [-38, 1.2], [-33.6, 7.2], [-28, 11.4], [-22.6, 15.6], [-17.6, 19.8], [-13.2, 22.4], [-8.4, 25.4], [-3, 28.4], [4, 31], [4, 46], [-46, 46]]},
  "18 terre nue sous les vignes, sur la terrasse — vu": {"kind": "dug", "size": 0.8, "line": [[-42, -4], [-31, 3.6], [-28, 6.4], [-22, 6.2], [-20, 3.4], [-25, 1], [-30, -1.4], [-32, -8], [-36, -15], [-44, -15]]},
  "18 terre nue sous les vignes, à droite de l’escalier — vu": {"kind": "dug", "size": 1, "line": [[10, 20.4], [13.7, 20.7], [19.2, 18.3], [24.1, 14.5], [28, 11.4], [30, 8.6], [27.4, 8.4], [21.6, 11], [14.5, 14], [10.5, 16.5]]},
  "18 terre nue sous les vignes, en bas à droite — vu": {"kind": "dug", "size": 1.5, "line": [[9, 26], [13.7, 23.4], [19.6, 21], [25, 17.4], [30.6, 12], [34, 4], [46, 4], [46, 46], [9, 46]]},
  "18 terre nue sous les vignes, à droite de la tour — vu": {"kind": "dug", "size": 1.5, "line": [[27, -10], [34, -22], [46, -22], [46, 4], [34, 4], [29.6, 8], [28.4, 3]]},
  "18 rang du bas, à droite, 1 — vu": {"kind": "vinerow", "size": 1.5, "line": [[10.2, 27.2], [16.5, 24], [24.1, 20.2], [30.4, 16], [34, 11], [36, 5]]},
  "18 rang du bas, à droite, 2 — vu": {"kind": "vinerow", "size": 1.5, "line": [[11.1, 29], [17.4, 25.8], [25.1, 21.9], [31.8, 17.5], [35.8, 11.9], [37.9, 5.6]]},
  "18 rang du bas, à droite, 3 — vu": {"kind": "vinerow", "size": 1.5, "line": [[12, 30.8], [18.3, 27.6], [26.1, 23.7], [33.1, 18.9], [37.6, 12.8], [39.8, 6.3]]},
  "18 rang du bas, à droite, 4 — vu": {"kind": "vinerow", "size": 1.5, "line": [[12.9, 32.5], [19.2, 29.4], [27.1, 25.4], [34.5, 20.4], [39.3, 13.7], [41.7, 6.9]]},
  "18 rang du bas, à droite, 5 — vu": {"kind": "vinerow", "size": 1.5, "line": [[13.8, 34.3], [20.1, 31.1], [28.1, 27.1], [35.8, 21.9], [41.1, 14.6], [43.6, 7.5]]},
  "18 rang de la terrasse, à gauche, 1 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-68.3, -91.9], [-67.5, -69.5], [-53.7, -37.8], [-43.4, -20.2], [-30.9, -3], [-24.8, 0.8]]},
  "18 rang de la terrasse, à gauche, 2 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-74.6, -94.2], [-70.3, -65], [-57, -36.3], [-43.6, -15], [-33.1, -2], [-24.9, 5.8]]},
  "18 rang de la terrasse, à gauche, 3 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-80.2, -95.3], [-71.3, -60.3], [-59.3, -34.8], [-46.1, -14.3]]},
  "18 rang de la terrasse, à gauche, 4 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-83.3, -90.5], [-73.9, -59.3]]},
  "18 rang de la terrasse, à gauche, 5 — vu": {"kind": "vinerow", "size": 1.5, "line": [[-57.1, -67.1], [-54.5, -51.1], [-47.9, -33.1], [-38.2, -15.9], [-28.8, -2.5], [-24, 0.9]]},
  "18 rang de la pente, à droite, 1 — vu": {"kind": "vinerow", "size": 1.5, "line": [[44.8, -33.2], [45.9, -23], [45.1, -11.9]]},
  "18 rang de la pente, à droite, 2 — vu": {"kind": "vinerow", "size": 1.5, "line": [[39.1, -21.9], [37.4, -9.3], [34.6, 3.9]]},
  "18 rang de la pente, à droite, 3 — vu": {"kind": "vinerow", "size": 1.5, "line": [[34.9, -10.6], [31.1, 3.2], [32.5, 7.2]]},
  "18 rang de la pente, à droite, 4 — vu": {"kind": "vinerow", "size": 1.5, "line": [[50.9, -43.8], [52.5, -33.2], [54.1, -25.5]]},
  "14 cyprès — vu": {"kind": "yew", "spots": [[-13.8, 16.4, 2.8], [5.7, 13.3, 3.3], [-7.1, 5.3, 2.5], [11.3, 5.6, 3.7], [13.9, 5.7, 2.5], [-19.9, 2.3, 3.1], [-13.4, 1, 2.8], [-39.8, -22.7, 5.3], [13.2, 4.4, 1.9], [7.8, 12.3, 2.3], [-8.6, 5.4, 1.6], [-45.4, -24.6, 3.7]]},
  "15 arbre doré de la place — vu": {"kind": "amberTree", "spots": [[8.8, 0, 3.2], [15.9, 5.8, 3]]},
  "15 arbre pourpre — vu": {"kind": "copperTree", "spots": [[-8.2, -24.2, 7.4]]},
  "15 arbres ronds — vu": {"kind": "oak", "spots": [[-52.4, -54.1, 5.5], [21.8, 6.7, 4.5], [8.8, 12.3, 2.5], [6.7, 24.9, 1.8]]},
  "15 buissons — vu": {"kind": "copse", "spots": [[-17.7, 18.5, 2.6], [-20, 7.5, 2.3], [10.6, 22.6, 2.1], [8.2, 22.9, 1.5], [-17.5, -2.2, 1.8], [6.3, 18.7, 1.3], [-4.4, -10.9, 2.1], [5.4, -10.9, 2.4], [24.8, 5.9, 1.3], [24.9, 15.3, 1.5], [6.1, 25.7, 1.9], [-13.9, 8, 1.4], [24.9, 6.2, 1.5], [28, 5, 1.5], [29.6, 5.4, 1.3], [27, 6.7, 1.2], [29.1, 8.9, 1.1]]},
  "15 fleurs au pied de l’auberge — vu": {"kind": "copse", "spots": [[-12.3, 16.7, 0.8], [-10.8, 17.8, 0.8], [-9.2, 18.8, 0.7], [-8, 19.7, 0.8]]},
  "15 massifs au pied des murs et des maisons — vu": {"kind": "copse", "spots": [[9.5, 6.7, 1.5], [10.3, 6.2, 1.2], [-0.7, 2, 1.4], [18.5, 7.1, 1.1], [19.2, 7.2, 1.2], [-13, 16.1, 1.1], [-11.5, 17.3, 1.2], [-10, 18.2, 1], [-8.6, 19.3, 1.2], [-7.5, 20.1, 1], [-3.8, -7.1, 1.2], [-2.4, -5.9, 1], [-1.3, -5, 0.9], [-9.3, 0.9, 0.9], [-9.7, -13.8, 1], [7, -19.9, 1.4], [8.8, -24.2, 1.2], [12.7, -8.9, 0.9], [25.9, -14.4, 1], [28.2, -20, 1.2], [4.1, 2.6, 1], [10.1, 3.6, 0.9], [7.6, 12.7, 1.4], [8.3, 13.8, 1.6], [9.6, 11.8, 1.3], [6.5, 13.7, 1.2], [7.6, 12.3, 1.3], [5.5, 18.7, 1.4], [6.4, 18.1, 1.1], [-15.4, 8.4, 1.3], [-14.4, 8.2, 1.1], [-13.4, 7.9, 1], [-11, 2.2, 1], [-9.9, 1.5, 1.2], [-20.2, 8.4, 1.4], [-19.2, 7.5, 1.2], [-20, 11.1, 1.1], [19.9, 6.9, 1.2], [20.7, 7, 1], [21.6, 6.5, 1.3], [16, 9.5, 1], [22.4, 6.9, 1.2], [23.3, 6.5, 1.2], [10.3, 21.8, 1.2], [13.5, 21.2, 1.1], [8.3, 24.9, 1], [17.1, 19.8, 1], [21.9, 17, 1.1], [6.4, 23.9, 1.6], [7.4, 22.6, 1.4], [5.5, 25.3, 1.3], [7.6, 23.6, 1.2], [-17.3, 17.5, 1.2], [-20.2, 15.2, 1.5], [-17.1, 11.7, 1]]},
  "15 vigne vierge des murs 1 — vu": {"kind": "vine", "size": 2.8, "turn": -46, "at": [-0.1, 2.8]},
  "15 vigne vierge des murs 2 — vu": {"kind": "vine", "size": 2, "turn": -46, "at": [-1.5, 1]},
  "15 vigne vierge des murs 3 — vu": {"kind": "vine", "size": 2, "turn": -39, "at": [10.9, 5.8]},
  "15 vigne vierge des murs 4 — vu": {"kind": "vine", "size": 1.9, "turn": -32, "at": [-15.9, -0.8]},
  "19 sapins isolés devant la forêt — vu, places supposées": {"kind": "fir", "spots": [[46.2, -33.6, 8.4], [49.7, -31.1, 10.1], [52.6, -25.5, 8.5], [-29.9, -114.3, 9.9], [-56.7, -156.7, 11.6]]},
  "16 table et bancs — vu": {"kind": "trestle", "turn": -33, "at": [-2.4, 23.4], "spots": [[0, 0, 2.4]]},
  "16 table de la place — vu": {"kind": "trestle", "turn": -30, "at": [7.3, 4.6], "spots": [[0, 0, 2.2]]},
  "17 bacs — vu": {"kind": "tub", "spots": [[4.2, 22, 0.9], [0, 24.1, 0.6], [-4.2, 23.6, 0.5], [-7.6, 20.4, 0.6], [-1.7, 2, 0.8], [2.7, 5.5, 0.8], [7.6, 8.8, 0.9], [-29.4, -5.9, 0.8], [-22.7, -1.9, 0.8], [-13.8, 3.7, 0.9], [10.9, 9.4, 0.7], [15.1, 10.6, 0.8], [2.8, -5, 0.7], [-12.5, 17.2, 0.8], [-11.2, 18.1, 0.7], [-9.6, 19.1, 0.8], [-8.3, 19.8, 0.8], [-6.9, 20.7, 0.8], [-3.3, -7.1, 0.6], [22.9, -10.9, 0.6], [23.8, -9.7, 0.7], [-4.7, 1, 0.6], [4.6, 6.5, 0.6]]},
  "13 rochers sous la tour — vu": {"kind": "rock", "spots": [[25.1, 6, 1], [26.6, 5.2, 1], [28, 4.8, 1.05], [29.2, 4.9, 1], [30, 5.6, 1], [30.3, 7.3, 0.8], [24.4, 6.5, 0.8]]},
  "19 forêt du coteau, rang 1 — vu": {"kind": "firs", "size": 18, "line": [[-46.7, -202.3, 36.1], [-21.3, -202.3, 38.6], [4.1, -202.3, 39.7], [29.5, -202.3, 39.8], [54.9, -202.3, 39.8], [80.3, -202.3, 34.4], [105.7, -202.3, 29.4], [131.1, -202.3, 24.4], [156.5, -202.3, 21.4], [181.9, -202.3, 20.6]]},
  "19 forêt du coteau, rang 2 — vu": {"kind": "firs", "size": 18, "line": [[-66.4, -228.3, 39.1], [-39.7, -228.3, 41.5], [-13.1, -228.3, 43.5], [13.6, -228.3, 44.2], [40.3, -228.3, 44.9], [67, -228.3, 44.4], [93.6, -228.3, 36.2], [120.3, -228.3, 31.7], [147, -228.3, 26.4], [173.6, -228.3, 21.6], [200.3, -228.3, 22.8]]},
  "19 forêt du coteau, rang 3 — vu": {"kind": "firs", "size": 18, "line": [[-84.5, -258.3, 46.8], [-53.9, -258.3, 49.1], [-23.3, -258.3, 52], [7.3, -258.3, 53.4], [37.9, -258.3, 54.2], [68.5, -258.3, 61.3], [99.1, -258.3, 40.7], [129.7, -258.3, 48.8], [160.4, -258.3, 42.3], [191, -258.3, 30.8], [221.6, -258.3, 31.6]]},
  "19 forêt du coteau, rang 4 — vu": {"kind": "firs", "size": 18, "line": [[-102.7, -291.3, 50.3], [-67.9, -291.3, 51.9], [-33.1, -291.3, 57.9], [1.6, -291.3, 60.4], [36.4, -291.3, 68.9], [71.2, -291.3, 69], [105.9, -291.3, 51.9], [140.7, -291.3, 62.5], [175.4, -291.3, 50], [210.2, -291.3, 41.2], [245, -291.3, 41.5]]},
  "19 forêt du coteau, rang 5 — vu": {"kind": "firs", "size": 18, "line": [[-127.9, -330.3, 49.6], [-91.5, -330.3, 60], [-55.1, -330.3, 63.9], [-18.7, -330.3, 67.8], [17.7, -330.3, 77], [54.2, -330.3, 78], [90.6, -330.3, 73.6], [127, -330.3, 74.2], [163.4, -330.3, 68.2], [199.8, -330.3, 57.2], [236.2, -330.3, 47.2], [272.6, -330.3, 46.7]]},
  "19 forêt du coteau, rang 6 — vu": {"kind": "firs", "size": 18, "line": [[-149.5, -372.3, 56.7], [-108.4, -372.3, 67.1], [-67.3, -372.3, 70.9], [-26.2, -372.3, 75.5], [14.8, -372.3, 86.1], [55.9, -372.3, 89], [97, -372.3, 94.5], [138.1, -372.3, 88.2], [179.2, -372.3, 78.4], [220.2, -372.3, 66.5], [261.3, -372.3, 53.1], [302.4, -372.3, 52.1]]},
  "19 forêt du coteau, rang 7 — vu": {"kind": "firs", "size": 18, "line": [[-169.1, -416.3, 60.9], [-123.8, -416.3, 74.3], [-78.5, -416.3, 79.3], [-33.1, -416.3, 83.7], [12.2, -416.3, 87.9], [57.5, -416.3, 97.6], [102.8, -416.3, 101.9], [148.2, -416.3, 99], [193.5, -416.3, 90.5], [238.8, -416.3, 76.7], [284.1, -416.3, 60.5], [329.4, -416.3, 57.3]]},
  "19 forêt de la crête, rang 1 — vu": {"kind": "firs", "size": 19, "line": [[-92.3, -406.3, 75.9], [-58.2, -426.3, 83.5], [-20.4, -436.3, 89.6], [19.7, -466.3, 106.6], [64.6, -496.3, 115.3], [110.3, -506.3, 120], [157.6, -516.3, 123.1], [192.3, -486.3, 112.3], [222.2, -456.3, 96], [247.3, -426.3, 77.5], [267.7, -396.3, 58.3]]},
  "19 forêt de la crête, rang 2 — vu": {"kind": "firs", "size": 19, "line": [[-126.1, -396.3, 68.4], [-100.4, -446.3, 83], [-63, -466.3, 90.6], [-22.1, -476.3, 97], [21.2, -506.3, 115.2], [69.2, -536.3, 124.3], [118.1, -546.3, 129.2], [168.6, -556.3, 132.8], [206.5, -526.3, 122.4], [239.6, -496.3, 105.7], [267.9, -466.3, 85.3], [291.5, -436.3, 65.1], [303.5, -396.3, 54.5]]},
  "19 forêt de la crête, rang 3 — vu": {"kind": "firs", "size": 19, "line": [[-147.1, -376.3, 57.8], [-134.5, -426.3, 72.6], [-106.4, -476.3, 88], [-66.7, -496.3, 95.6], [-23.4, -506.3, 102.1], [22.3, -536.3, 121.3], [72.7, -566.3, 130.9], [124, -576.3, 135.5], [176.9, -586.3, 139], [217.2, -556.3, 128.9], [252.6, -526.3, 111.9], [283.3, -496.3, 91.6], [309.3, -466.3, 70.1], [323.7, -426.3, 58.5], [331.3, -396.3, 55.8]]},
  "19 feuillus à la lisière — vu": {"kind": "clump", "spots": [[-92.9, -252, 13.4], [-52.8, -155.9, 11.6], [-44.3, -154.3, 8.8], [-28.7, -135.5, 10.4], [-19.6, -127.2, 8.5], [-9.5, -115.3, 9.9], [-2.9, -113.7, 8.4], [9.6, -84.9, 8.8], [17.1, -87.6, 7.2], [23.3, -84, 7.8], [29.8, -75.9, 7.3], [36.8, -76.6, 7.7], [43.8, -77.3, 7.9]]},
  "19 rochers à la lisière — vu": {"kind": "rock", "spots": [[-39.2, -154.4, 2.2], [1.5, -129, 2.6], [6.2, -123.2, 1.8]]},
  "21 fenêtres de l’auberge, rez-de-chaussée — vu": {"kind": "pane", "size": 0.6, "spots": [[-6.37, 2.6, 1.03], [-4.37, 2.55, 0.99], [-2.55, 2.57, 1.03], [-0.86, 2.56, 1.07], [3.35, 2.58, 1.06], [4.73, 2.57, 1.05], [6.09, 2.56, 1.02], [7.92, 2.62, 1.08]], "on": 0},
  "21 lucarnes de l’auberge — vu": {"kind": "pane", "size": 0.6, "spots": [[-3.26, 2.33, 5.91], [2.1, 2.33, 5.92], [3.94, 2.32, 5.94], [5.65, 2.31, 5.9], [7.29, 2.3, 5.92]], "on": 0},
  "21 fenêtres du pignon de l’auberge — vu": {"kind": "pane", "size": 0.8, "turn": 90, "spots": [[-0.26, 9.6, 5.8], [0.62, 9.61, 5.75], [-0.8, 9.59, 4.05], [1.36, 9.63, 4.06], [-0.81, 9.58, 2.72], [1.4, 9.62, 2.74], [-0.82, 9.35, 0.89], [1.45, 9.36, 0.77]], "on": 0},
  "21 fenêtres du manoir, côté porte — vu": {"kind": "pane", "size": 0.8, "spots": [[-2.1, 4.5, 1.04], [1.49, 4.43, 1.07]], "on": 1},
  "21 fenêtres du manoir, côté place — vu": {"kind": "pane", "size": 0.85, "turn": 90, "spots": [[-2.7, 3.12, 1.03], [-0.41, 3.13, 1.07], [3.07, 3.18, 0.96], [2.77, 3.65, 3.35], [3.81, 3.71, 3.37]], "on": 1},
  "21 fenêtres de la maison haute, côté porte — vu": {"kind": "pane", "size": 0.9, "spots": [[-1.18, 2.91, 3.83], [0.37, 2.89, 3.81], [1.92, 2.93, 3.86], [-0.67, 2.68, 5.83], [1.09, 2.73, 5.92]], "on": 2},
  "21 fenêtres de la maison haute, pignon — vu": {"kind": "pane", "size": 0.8, "turn": -90, "spots": [[-1.6, 3.15, 3.92], [-1.22, 3.15, 3.92], [-0.25, 3.14, 3.93], [0.13, 3.14, 3.93], [1.14, 3.14, 3.94], [1.52, 3.14, 3.94], [-0.9, 3.13, 5.95], [-0.51, 3.13, 5.95], [0.38, 3.11, 5.93], [0.76, 3.11, 5.93], [-0.28, 3.1, 7.36], [0.1, 3.1, 7.36], [-1.7, 2.82, 1.19], [-1.32, 2.82, 1.19], [1.11, 2.87, 1.27], [1.5, 2.87, 1.27]], "on": 2},
  "21 fenêtres de la maison de droite — vu": {"kind": "pane", "size": 0.85, "spots": [[-1.51, 3.71, 2.82], [-1.1, 3.71, 2.82], [-0.22, 3.81, 2.81], [0.19, 3.81, 2.81], [0.96, 3.72, 2.84], [1.37, 3.72, 2.84], [-0.72, 3.85, 4.8], [-0.32, 3.85, 4.8], [0.26, 3.85, 4.81], [0.67, 3.85, 4.81], [-1.38, 3.59, 0.62], [-0.97, 3.59, 0.62], [0.91, 3.58, 0.74], [1.32, 3.58, 0.74], [-0.21, 3.77, 6.31], [0.2, 3.77, 6.31]], "on": 3},
  "21 fenêtres de la maison de gauche — vu": {"kind": "pane", "size": 0.85, "spots": [[-1.51, 3.71, 2.82], [-1.1, 3.71, 2.82], [-0.22, 3.81, 2.81], [0.19, 3.81, 2.81], [0.96, 3.72, 2.84], [1.37, 3.72, 2.84], [-0.72, 3.85, 4.8], [-0.32, 3.85, 4.8], [0.26, 3.85, 4.81], [0.67, 3.85, 4.81], [-1.38, 3.59, 0.62], [-0.97, 3.59, 0.62], [0.91, 3.58, 0.74], [1.32, 3.58, 0.74], [-0.21, 3.77, 6.31], [0.2, 3.77, 6.31]], "on": 4},
  "21 fenêtres de la maison du fond — vu": {"kind": "pane", "size": 0.85, "spots": [[-1.51, 3.71, 2.82], [-1.1, 3.71, 2.82], [-0.22, 3.81, 2.81], [0.19, 3.81, 2.81], [0.96, 3.72, 2.84], [1.37, 3.72, 2.84], [-0.72, 3.85, 4.8], [-0.32, 3.85, 4.8], [0.26, 3.85, 4.81], [0.67, 3.85, 4.81], [-1.38, 3.59, 0.62], [-0.97, 3.59, 0.62], [0.91, 3.58, 0.74], [1.32, 3.58, 0.74], [-0.21, 3.77, 6.31], [0.2, 3.77, 6.31]], "on": 5},
  "21 fenêtres de la maison de droite, côté tour — vu": {"kind": "pane", "size": 0.85, "turn": 90, "spots": [[-1.57, 2.84, 2.87], [0.43, 2.81, 2.81], [2.21, 2.77, 2.76]], "on": 3},
  "21 étage de la tour — vu": {"kind": "pane", "size": 0.95, "spots": [[-0.5, 1.86, 8.31], [-0.04, 1.86, 8.31]], "on": 6},
  "21 étage de la tour, côté vignes — vu": {"kind": "pane", "size": 0.95, "turn": 90, "spots": [[-0.12, 1.65, 8.29], [0.33, 1.65, 8.29]], "on": 6},
  "21 galerie basse de l’auberge — vu": {"kind": "bulbs", "size": 0.055, "spots": [[-7.4, 3.75, 4.15], [-5.8, 3.75, 4.15], [-4.2, 3.75, 4.15], [-2.6, 3.75, 4.15], [-1, 3.75, 4.15], [0.6, 3.75, 4.15], [2.2, 3.75, 4.15], [3.8, 3.75, 4.15], [5.4, 3.75, 4.15], [7, 3.75, 4.15], [8.6, 3.75, 4.15]], "on": 0},
  "21 appliques du mur de l’auberge — vu": {"kind": "bulbs", "size": 0.05, "spots": [[-5.6, 3.05, 2], [-3.7, 3.05, 2], [-0.2, 3.05, 2], [2.6, 3.05, 2], [5.3, 3.05, 2]], "on": 0},
  "21 lumière de la porte de l’auberge — vu": {"kind": "spill", "size": 2.8, "at": [1.3, 3.4], "on": 0},
  "21 galerie du manoir — vu": {"kind": "bulbs", "size": 0.06, "spots": [[-3.6, 5, 4.15], [-1.8, 5, 4.15], [0, 5, 4.15], [1.8, 5, 4.15], [3.6, 5, 4.15], [4.6, 3.4, 4.15], [4.6, 1.7, 4.15], [4.6, 0, 4.15]], "on": 1},
  "24 feu en haut de la tour — vu": {"kind": "pane", "size": 0.4, "spots": [[-0.6, 1.3, 11]], "on": 6},
  "21 lumière de la porte de la tour — vu": {"kind": "spill", "size": 2.2, "at": [-0.4, 2.6], "on": 6},
  "22 lampe de la cave 1 — vu": {"kind": "bulbs", "size": 0.07, "spots": [[0, 1.5, 1.7]], "on": 7},
  "22 lueur au sol de la cave 1 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 7},
  "22 lampe de la cave 2 — vu": {"kind": "bulbs", "size": 0.07, "spots": [[0, 1.5, 1.7]], "on": 8},
  "22 lueur au sol de la cave 2 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 8},
  "22 lampe de la cave 3 — vu": {"kind": "bulbs", "size": 0.07, "spots": [[0, 1.5, 1.7]], "on": 9},
  "22 lueur au sol de la cave 3 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 9},
  "22 lampe de la cave 4 — vu": {"kind": "bulbs", "size": 0.07, "spots": [[0, 1.5, 1.7]], "on": 10},
  "22 lueur au sol de la cave 4 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 10},
  "22 lampe de la cave 5 — vu": {"kind": "bulbs", "size": 0.07, "spots": [[0, 1.5, 1.7]], "on": 11},
  "22 lueur au sol de la cave 5 — vu": {"kind": "spill", "size": 2.6, "at": [0, 3], "on": 11},
  "23 lanternes des murs et des escaliers — vu": {"kind": "lantern", "spots": [[1.4, 25.9, 0.8], [2.7, 23.6, 0.7], [3.6, 21.1, 0.7], [4.3, 20.4, 0.7], [8.1, 14.2, 0.7], [11.1, 19.1, 0.7], [10.9, 13.9, 0.8], [2.4, 0.4, 0.8], [17.8, 0.9, 0.8], [17.8, 5.3, 0.7], [-12.2, 17.7, 0.7], [-22.8, 4.9, 0.7], [-18.1, 9.3, 0.7], [9.8, 4.1, 0.7], [25.1, 2.8, 0.7]]},
  "23 lampes des rangs de vigne — vu": {"kind": "lamp", "spots": [[-23.9, 9.6, 0.7], [-10.6, 23.8, 0.7], [-45.1, -24.3, 0.7], [-55.9, -36.3, 0.7], [15.5, 18.4, 0.7], [24.7, 16.5, 0.7], [30.4, 11.7, 0.7], [13, 23.5, 0.7], [-8.3, 25, 0.7], [39.4, -22.2, 0.7], [32.2, 0.6, 0.7], [20.5, 9.7, 0.7], [-26.1, 10.2, 0.6], [-13.6, 24.3, 0.6], [-21.7, 23.5, 0.6], [17.8, 16.7, 0.6], [22.3, 13, 0.6], [23.5, 18.7, 0.6], [15.6, 22.5, 0.6], [41, -8.7, 0.6]]}
}
```

**Genres d'habillage** écrits pour ce village (choix de l'agent), à côté de ceux qui existent, dans `build/dressing.ts` ; leurs formes sont dans `build/shapes.ts` :

| Genre | Ce que c'est | Pourquoi pas un genre existant | Triangles |
|---|---|---|---|
| `sandstone` | mur de grès en blocs taillés inégaux, un sur cinq haut de deux assises, joints rompus, sous un couronnement épais ; il retient ce qui est à gauche de sa ligne | `wall` fait de gros moellons de toutes les couleurs, sans assises | 2 par bloc |
| `steps` | volée de marches égales entre deux murets rampants, aux hauteurs dites par sa ligne | `stairs` suit le sol au hasard et mêle ses pierres | 12 par marche |
| `vinerow` | rang de vieux pieds séparés : tronc nu, petite tête ronde de cinq cartes, un vide avant le suivant (foliage cards) | `vineyard` plante des touffes sans tronc visible | 16 par pied |
| `dug` | terre nue entre les rangs : recolore le sol fin dans son contour, avec la couleur `track` | `yard` et `path` ajoutent des triangles | 0 |
| `amberTree` | petit arbre doré | `goldenTree` reste vert à l'ombre | 208 |
| `vineslope` | les mêmes rangs sur tout un coteau, en bandes de deux cartes adossées ; un rang sur deux n'est dessiné que de près (level of detail) | `vines` coûte plus et se lit moins | 4 par 3 m |
| `firs` | rangs de sapins sur un versant lointain, deux cartes croisées qui se resserrent vers la cime et un cœur ; un arbre sur six est un feuillu doré ; dessinés à moins de 200 m du village | le moteur ne dessine plus les arbres un à un à 250 m de l'œil | 7 par sapin, 12 par feuillu |
| `trestle`, `tub`, `copperTree` | longue table et ses deux bancs ; bac de chêne fleuri ; arbre au feuillage de cuivre | `table` est ronde, `pot` en terre cuite, aucun arbre pourpre | 132, 76, 192 |

La culture `VIT` (`build/crops.ts`) est `VIG` sur terre nue ; aucun autre village ne s'en sert.

Deux réglages facultatifs, sans effet sur les autres villages : `palette.setts` (les deux tons des pavés) et `light.embers` (à quel point ce qui est sombre et tout près d'une lampe luit : à 0,75, le bois des galeries devenait une bande jaune).

**Fiche de style**, telle que posée dans `build/styles.ts`. Couleurs réglées sur les captures du jeu. Le replat n'y est pas : voir plus bas.

```ts
  vosges: {
    palette: { earth: '#8a6448', track: '#ac8e6e', stone: ['#80564a', '#ceaa96'], tile: '#a65a35', shutter: '#6a4028', door: '#5f3c24', planks: '#854e2d', rock: ['#5a4840', '#a68c7e'], leaf: ['#3c491c', '#a6a644'], grass: '#6f7a36', verge: '#6c7a34', sheer: 6, setts: ['#80594a', '#c09a80'] },
    light: { ...LIGHT, moon: { pieces: [1.6, 3.3, 6.2], plants: [1.9, 2.5, 4], soil: [3, 4, 6] }, walls: 0.75, grey: 0.5, embers: 0.12, lamp: '#ff9436', woods: [1.06, 0.76, 0.47], reach: [700, 1800] },
    few: true,
    pieces: {
      auberge: { file: 'village-vosges-auberge.glb', most: 8000, rubble: 0, lamps: [[-7.2, 4.2, 3.8, 2.4], [-2.4, 4.2, 3.8, 2.4], [2.4, 4.2, 3.8, 2.4], [7.2, 4.2, 3.8, 2.4], [-6.4, 1.9, 3.8, 1.7], [-2.2, 1.9, 3.8, 1.7], [1.4, 1.7, 3.8, 1.7], [5.4, 1.9, 3.8, 1.7]] },
      manoir: { file: 'village-vosges-manoir.glb', most: 5000, rubble: 0, lamps: [[-2.6, 4.7, 4.8, 1.9], [0.4, 4.7, 4.8, 1.9], [3.2, 4.7, 4.6, 1.8], [4, 4.6, 0, 1.6], [0, 1.6, 4.9, 1.6]] },
      maisonHaute: { file: 'village-vosges-maison-haute.glb', most: 4000, rubble: 0, lamps: [[-1.8, 4.5, 3.2, 1], [1.3, 4.5, 3.2, 1], [-3.8, 4.5, 0, 1.4], [0, 1.4, 3.4, 1.6]] },
      maison: { file: 'village-vosges-maison.glb', most: 4000, rubble: 0, lamps: [[-1.4, 3.4, 4, 1], [1, 3.4, 4, 1], [0, 1.2, 4, 1.5]] },
      tour: { file: 'village-vosges-tour.glb', most: 6000, rubble: 0, lamps: [[0, 8.8, 2, 1.3], [-2.1, 8.8, 0, 1.2], [2.1, 8.8, 0, 1.2], [-0.4, 1.4, 2.6, 1.8]] },
      cave: { file: 'village-vosges-cave.glb', most: 1700, joins: true, rubble: 0, lamps: [[0, 1.9, 1.4, 1.8], [0, 0.6, 3, 2]] },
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

Limites : 450 000 triangles et 150 appels par vue, vue tournée et vol libre compris. Compté le 2026-12-30, après la reprise par un œil neuf (`outils/budget-vues.mjs`, `outils/budget-villages.mjs`).

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 77,4 à 80, tous les 100 m, cinq écrans | 303 121 (km 77,8) | 123 | 0 |
| Le même, vue tournée, trois écrans | 361 457 (km 78,4) | 132 | 0 |
| Vol libre autour du village, 2 989 872 vues, à 3 et 8 m de haut | **444 717** | **135** | 0 |

- **Poids du village** : 115 168 triangles : bâtiments 42 780, petites pierres, vignes proches et sapins lointains 39 756, terre et pavés 9 080, sol fin 8 359, vignes au loin et fourrés 7 024, lumières 4 755, arbres 3 414.
- **Marge** : 5 283 triangles en vol libre. Tout ajout remplace quelque chose.
- **La vue la plus lourde** est prise à 190 m derrière le village, au-dessus des vignes, vers la place et la plaine.
- **Ce qui a payé la reprise** : 16 triangles par pied de vigne au lieu de 18, des pierres de mur plus grandes, dix rangs de sapins au lieu de douze, une terre nue qui ne coûte rien. Le long de la voie, la colline rabotée allège aussi la vue.
- **Si la place manque** : `thin` à 0,4 d'abord, puis moins d'arbres dans le bois du haut, puis des `vineslope` plus espacés.

## Ce qui n'est pas vérifié

- Un vrai téléphone : fluidité et mémoire.
- La colline rabotée, vue de très loin (plus de 2 km) : la hauteur peut changer d'un coup quand le vrai carreau remplace le relief simplifié. Pas regardé en mouvement.
- L'arrivée à la halte et la descente de la cabine : tenues par les essais, pas regardées image par image. Aucun trajet du jeu n'emprunte encore cette ligne.
- Le replat de la tour : le vol libre n'est pas dans cette branche.
- En vol libre, les sapins lointains (`firs`) et les rangs proches apparaissent d'un coup à 200 m du village : pas regardé en mouvement.
- Les images des tours viennent d'une page ouverte sur la carte graphique du Mac, pas du rendu logiciel de `outils/capture.mjs`.
- La commune exacte sous le village lui-même : Ammerschwihr sans doute, comme sous le quai.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles en vol libre |
|---|---|---|---|
| 1 | — | halte, style, bâtiments, relief, murs, rangs et lampes aux places du plan ; le calque tombe juste | non compté |
| 2 | forêt clairsemée, vigne en tirets, murs en gros blocs de toutes les couleurs, talus de terre nue, toits orange vif | genres `sandstone`, `steps`, `vinerow`, `vineslope`, `firs` ; talus en herbe ; tuiles ramenées au brun | non compté |
| 3 | escaliers en l'air, table égarée, sapins du fond sous la surface du bois ; nuit : galeries et caves en bandes jaunes | hauteurs des marches corrigées, sapins montés à la cime du vrai bois, `light.embers`, lampes poussées vers le sol plat | 474 522, 903 vues de trop |
| 4 et 5 | sapins du fond bleu nuit, vigne terne, pierre trop orange, nuit trop violette | couleurs des sapins, de la vigne, du grès et de la lune ; bouts de murs fermés ; bois réduit | de 448 594 à 455 897 |
| 6 et 7 | fenêtres allumées à côté des fenêtres ; budget dépassé dans 17 vues | chaque fenêtre posée par lancer de rayon depuis son pixel sur le modèle ; murs, vignes et sapins allégés | 446 672 |
| 8, œil neuf | vignes en haies sombres sur l'herbe, champ du fond en nappe, crête qui sort de l'image, sapins bleu-noir, toit de tour brun, talus sombres ; nuit : talus presque noirs, vigne grise | pieds séparés sur terre nue, rangs du fond tournés pour se lire, crête rabotée, forêt claire et feuillus, lisière, ardoise, herbe et terre plus claires, pierres inégales, rochers, arbres dorés, bacs et ifs ; verdure des talus prise dans le clair de lune, huit lampes de plus dans les vignes | 444 717 |

### Ce qui reste, comparé à la photo, du plus visible au moins visible

1. **Le ciel** : bleu pâle au lieu du couchant et de ses nuages ; de nuit, violet et sans lune. Il est le même pour tout le jeu : un village ne peut pas le changer.
2. **La lumière du jour** : l'ombre des feuillages reste plus dure que sur la photo ; les tuiles de l'auberge sont un peu plus orange.
3. **La forêt** : les sapins de la crête sont des silhouettes simples, un peu bleues ; l'affleurement de roche au milieu du bois est réduit à trois rochers, presque cachés.
4. **La vigne** : ni piquets ni grappes, faute de triangles ; pieds un peu plus gros et plus réguliers.
5. **La tour** : la tourelle à flèche et son feu manquent (modèle) ; de nuit l'ardoise tire vers le bleu-vert.
6. **Les murs** : pierres inégales, mais plus plates que les blocs bombés de la photo ; le mur qui coiffe la cave de droite est resté en herbe.
7. **Le sol des vignes, de nuit** : brun orangé, car le clair de lune du moteur ne prend que ce qui est vert.

### Leçons pour les autres villages

- **Dans le moteur, un sol n'est « de l'herbe » que si son vert dépasse nettement son rouge** : une couleur `verge` trop jaune ne reçoit ni la teinte `woods` ni la lune, et le talus reste noir la nuit.
- **Des rangs vus en rasant se lisent s'ils fuient à 20 ou 30° de la ligne de vue** ; en travers, ils font une nappe.
- **Une crête trop haute se rabote sous la ligne de vue** : chaque colonne de l'image donne la hauteur à ne pas dépasser. Devant et derrière, le vrai terrain est déjà dessous.
- **La terre nue sous les plantes compte autant que les plantes** : c'est elle qui sépare les rangs.
