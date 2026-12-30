# Le Départ des Cimes (17-alpes) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) le 2026-12-30 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `grenoble-sisteron`, rive est du **lac du Sautet, (931 252 ; 6 416 386)**, façade 332°, regard 152°. Halte `sautet`, km 60,6, **qui ne bouge pas** ; ni ligne, ni raccord, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et deux chalets refaits d'après la photo, tour et hangar d'après les pièces ; `village-alpes-{auberge,tour,hangar,chalet-bas,chalet-long}.glb`, vus sur leurs quatre côtés. **158 crédits dépensés**
- **Reste à faire** : la pose (étape 5) d'après « Le relief » et « Les places » ; un genre `fir` à écrire ; trois lignes dans le trajet du quai à la tour (section « Le replat »). Aucune 3D ne manque
- **Dernière comparaison** : aucune

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| 01 Auberge | refaite depuis la photo recadrée | coupée net au bord droit de l'image | 4 + 30 |
| 02 Tour et sa plateforme | servie telle quelle | entière, et proche de la photo | 30 |
| 03 Chalet | non servie | ne ressemble à aucune maison de la photo | 0 |
| 04 Hangar et sa rampe | servi tel quel | entier, et proche de la photo | 30 |
| Chalet bas, chalet long | refaits depuis la photo, les deux sur une seule image | la photo montre deux sortes de chalets : porte sous le pignon, porte sous la gouttière | 4 + 30 + 30 |
| **Total** | | | **158** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-alpes-auberge.glb` | 11,86 × 8,90 × 11,55 m | 7 998 | 1 012 Ko | sur +Z, au milieu, 1,8 m environ |
| `village-alpes-tour.glb` | 7,19 × 12,00 × 5,81 m, plateforme comprise | 5 996 | 782 Ko | sur +Z, 1,9 m environ ; plateforme vers +X |
| `village-alpes-hangar.glb` | 4,93 × 5,60 × 10,35 m, rampe comprise | 4 000 | 733 Ko | sur +Z ; la rampe descend jusqu'à z 4,8 |
| `village-alpes-chalet-bas.glb` | 7,94 × 5,80 × 6,97 m | 2 996 | 716 Ko | sous le pignon, 0,85 à 0,9 m : une porte de cave, comme sur la photo |
| `village-alpes-chalet-long.glb` | 9,66 × 6,30 × 6,81 m | 3 000 | 663 Ko | sous la gouttière, 1,5 m environ |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Tous | bois plus sombre que les faces au soleil de la photo ; à éclaircir à la pose avec `tint` | moyen |
| Auberge, hangar | `tuiles.mjs --slate` a aussi éclairci la pierre, grise comme les lauzes : joints presque blancs ; plus proche de la photo au soleil, un peu dure de près | faible |
| Tour | la photo a un pied qui s'élargit et une pierre plus claire ; sa porte n'y est pas visible, celle du modèle est sur la face de gauche | faible |
| Hangar | la photo a un petit second pan de toit du côté haut ; sa rampe est plus longue de 2 m environ | moyen |
| Hangar | la photo montre le bâtiment plus court que le modèle (8,3 m contre 10,3) | faible |

## Le lieu

La photo exige : 1. un lac au pied des rochers, devant et à droite ; 2. un versant raide de sapins à gauche, 21° et plus au-dessus de l'horizon ; 3. de hauts sommets au fond à droite, vers 20° ; 4. l'autre rive loin à droite, au ras de l'eau ; 5. aucune maison étrangère. Contrainte d'OshOEz, transmise le 2026-12-30 : toutes les lignes sont en service, aucun tracé ne change, et on bouge le moins de haltes possible.

Mesuré sur les carreaux, tous les 20 m autour des lacs de `annecy-grenoble` et `grenoble-sisteron`, puis au mètre près :

| | **Sautet, sous Ambel : retenu** | Sautet, km 62,8 | Bourget, km 55,6 | Roc de Chère, Annecy |
|---|---|---|---|---|
| Point | **(931 252 ; 6 416 386)** | (931 130 ; 6 414 405) | (925 330 ; 6 510 330) | (947 800 ; 6 531 885) |
| Regard | 152° | 155° | 195° | 85 à 105° |
| Distance à la voie | 193 m, km 60,7 | 51 m | 186 m | 1 447 m au moins |
| Halte | `sautet`, km 60,6, **inchangée** | `sautet` +2,2 km, donc `etroits` +1,3 km au moins | `bon-port` +1,7 km | aucune possible : moins de 10 km d'Annecy |
| Ligne à courber | non | non | non | oui, 5 km : **écarté** |
| Versant à gauche | 21 à 24° | 23 à 24° | falaise basse | raide |
| Sommets au fond à droite | 9 à 15°, l'Obiou et le Dévoluy, 1 700 à 2 180 m à 5 km | 14 à 17°, à 3,5 km | 6,7° | 10,6 à 14,3° |
| Lac | large, l'autre rive au ras de l'eau, comme sur la photo | un bras de 100 m | large | large |
| Bois réel | feuillus | conifères | — | non vérifié |
| Maisons | la première à 323 m, sur le plateau, hors du champ | aucune à 650 m | dans le champ | 1 097 m |
| Voie sur la photo | un trait de 2 à 4 px, à 980 m et plus, au bord droit | hors du champ | — | hors du champ |

- **Pourquoi le premier** : c'est lui qui rend le mieux la photo dans son ensemble (pente, crête qui descend derrière la tour, lac large), et il ne coûte aucun recalage d'abeille. Ce qu'il perd : des sommets plus bas de moitié que sur la photo, et des feuillus autour.
- **Le second, en réserve** : sommets plus hauts, vrais sapins, tour à 51 m du quai ; mais deux haltes bougent.

**L'écart de 15 km entre deux haltes est un essai qui bloque**, pas un usage : `LEAST_GAP` dans `outils/villages.mjs`, vérifié pour toutes les lignes par `outils/villages.test.mjs`, que lance `check.mjs`. `commun/villages.test.ts` le redit pour Lyon–Valensole. `etroits` ne peut donc rester au km 76,5 que si `sautet` est au km 61,5 au plus : c'est le cas du lieu retenu.

### Les haltes déplacées

**Aucune.** `ligne.json`, `trajets.json`, les raccords, les `version` et les mètres des haltes ne bougent pas. Mètres sur les deux trajets qui passent là, calculés par `journeyOf` :

| Trajet (`version` 2) | `sautet` avant, après | `etroits` avant, après | Pour mémoire, au lieu en réserve (62 800 et 78 740 sur la ligne) |
|---|---|---|---|
| `grenoble` | 60 600, 60 600 | 76 500, 76 500 | 62 800 et 78 740 |
| `annecy` | 189 846,1, 189 846,1 | 205 746,1, 205 746,1 | 192 046,1 et 207 986,1 |

- La sorte reste `barge`. `outils/villages.mjs grenoble-sisteron --controle` passe avec le village posé à l'essai.
- **Nom** : la halte s'appelle « Retenue-de-Nectar ». Pour porter celui du village, écrire « Départ-des-Cimes » : l'outil refuse un nom qui commence par un article. OshOEz tranche ; sans réponse, garder le nom actuel.
- **Le lac** : 754,2 m dans les données de l'IGN, une retenue un peu basse ce jour-là. Le plan prend ce niveau.

## L'organisation

**Ce que la photo montre**

- L'auberge commande, à gauche, au-dessus d'un grand mur de pierre sèche ; la tour, plus haute que tout, se détache sur le ciel au centre ; le hangar est au ras de l'eau, plus près que tout le reste.
- Le lac ferme le bas et tout le côté droit ; le versant de sapins ferme la gauche. **Vides à garder** : l'eau devant et à droite, le ciel à droite de la tour, le lointain au-dessus du chalet de droite.
- L'escalier 1 relie le quai à la terrasse de l'auberge ; à mi-hauteur, un palier part vers la droite.
- Le sentier du bas relie ce palier au chalet de devant, puis au pied de l'escalier 2, entre le chalet de droite et le chalet du haut.
- L'escalier 2 monte au chalet du haut ; de là, un sentier longe la tour et le chalet est, et revient derrière l'auberge.
- L'escalier 3, à gauche de l'auberge, relie la terrasse à ce sentier du haut ; un lacet monte ensuite au chalet de gauche.
- La file de rochers relie la rive de gauche au quai, puis le quai de droite à la pointe.
- La chaîne de balises relie la tour, par l'œil, au plus haut sommet.

**Qui cache quoi** : l'auberge cache le bas du chalet est et le sentier du haut ; le chalet est cache le petit toit de derrière ; le chalet de devant cache le pied du rocher de la tour ; le toit du hangar cache le quai de droite ; les sapins cachent le bas du chalet de gauche.

**Supposé** : l'arrière de tout, le sentier du haut derrière l'auberge, le lacet vers le chalet de gauche, le corps des deux petits toits (n° 14).

## Le plan

- **Relevé** : `docs/villages/releves/17-alpes.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/17-alpes.json ../../fabrique/bruts/plans/17-alpes`
- **Erreur** : 7 px sur les repères, 11,8 px en médiane sur les contrôles. Trois contrôles passent 30 px, tous sur le hangar : le bout de la rampe (71 et 40 px), plus longue sur la photo, et le bout arrière du faîtage
- **Cadrage de la photo** (`--place`) : `-0.1,45.8,0.8,-0.1,-0.2`, champ 41,8° ; superposition : `fabrique/bruts/plans/17-alpes/overlay.png`, non versionnée
- **Horizon** : retrouvé à 436 px. L'autre rive du lac touche l'eau vers 505 px, et les murs du hangar fuient vers 590 : la photo n'a pas une seule perspective. Le plan suit les bâtiments
- **Niveau 0** : le sol de l'auberge, à 760,2 m. L'œil n'est qu'à 0,8 m au-dessus. **Tout ce qui est entre −2 et +2 m se voit presque par la tranche : sa profondeur est peu sûre** (terrasse, sentier du haut, bancs). Le placer d'après les bâtiments, pas d'après ses pixels
- Les hauteurs (`up`) sont calculées en gardant à chaque modèle sa taille en mètres ; l'erreur sur elles n'est pas mesurée

- **Niveaux corrigés le 2026-12-30** : eau à −6 au lieu de −6,8, quai à −3,9 au lieu de −4,5, terrasse à −0,4. Avec les anciens, le quai tombait derrière le mur de la terrasse. L'erreur ne change pas ; le quai et sa clôture tombent 10 à 25 px plus bas que sur la photo

« Relevé » : ce que rend l'outil. « Retenu » : ce qu'il faut poser.

| Bâtiment | Relevé : place, `up`, échelle | **Retenu** : place, `up`, angle, échelle | Porte | Pourquoi l'écart |
|---|---|---|---|---|
| auberge | [−10,3 ; 8,7], 0, 1,09 | **[−10,3 ; 8,7], 0, 54°, 1,06** | 1,9 m | porte de 1,9 m au plus |
| tour | [2,8 ; −13,8], 7,3, 0,98 | **[2,9 ; −16,7], 7,6, −53°, 1,02** | 1,9 m | reculée sur sa ligne de vue |
| hangar | [6,2 ; 14,6], −6, 0,86 | **[6,2 ; 14,6], −6, −51°, 0,86** | — | — |
| chalet de devant | [3,6 ; −7,4], −2,1, 0,96 | **[3,6 ; −7,4], −2,1, 40°, 0,96** | 0,9 m, cave | — |
| chalet est | [−3,8 ; −14,9], 5,5, 1,02 | **[−3,8 ; −13,8], 5,4, 54°, 1** | 0,9 m, cave | avancé : 1,2 m de vide avec la tour |
| chalet du haut | [9,7 ; −22,7], 3,6, 1,09 | **[9,7 ; −22,7], 3,6, 43°, 1,09** | 1 m, cave | — |
| chalet de droite | [17,6 ; −14,5], −1,3, 0,92 | **[17,6 ; −14,5], −1,3, 51°, 0,92** | 1,4 m | — |
| chalet de gauche | [−45,7 ; −41,4], 17,8, 1,07 | **[−34,3 ; −19,6], 16,4, 60°, 0,8** | 1,2 m | avancé sur sa ligne de vue, remonté de 1,8 m vers la vraie pente : 50 px plus haut |
| toit de gauche (n° 14, `chalet-bas`) | non relevé | **[−26,5 ; −29,2], 16, 54°, 0,95** | cachée | supposé |
| toit du centre (n° 14, `chalet-bas`) | non relevé | **[−4,3 ; −24,3], 9,7, 50°, 0,85** | cachée | supposé |

Tout tient à 42 m du centre. Deux bâtiments sont à moins de 4 m l'un de l'autre : tour et chalet est, 1,2 m ; chalet est et toit du centre, 3,3 m. Aucun n'est en surplomb.

**Contrôlé par une image** : le plan (relief modelé par `build/land.ts`, modèles, murs, escaliers, vrai lointain) dessiné au cadrage de la photo. Auberge, tour, hangar, les chalets, les deux murs, les escaliers et la pointe tombent sur ceux de la photo à moins de 25 px, sauf le chalet de gauche, 50 px trop haut.

## Le relief

Hauteurs au-dessus de `z` = 760,2 m. `line` a une forme sans creux, et `drained` retire le vrai lac à l'intérieur : sans cela, le quai et la pointe seraient couverts par le lac de l'IGN, que le moteur pose sur le relief. L'eau du village, à −5,8, est au niveau du vrai lac dessiné : pas de marche visible.

| Niveau | Hauteur | Bord | Remarque |
|---|---|---|---|
| Lit du lac | −7,5 | 2,5 m | 1,7 m d'eau : le bord clair de la photo |
| Pointe rocheuse, à droite | −4,6 à −5,4 | 1,5 m | file de rochers dessus |
| Quai de gauche, quai de droite | −3,9 | 0,3 m, mur de 2,1 m | pied du mur dans l'eau |
| Talus sous le grand mur | −3 à −2,4 | 2,4 m | porte les gros blocs et les buissons |
| Devant du chalet de devant, et sentier du bas | −2,1 à −1,8 | 1 à 1,5 m | |
| Terrasse de l'auberge | −0,4 | 0,3 m, mur de 2,6 m | s'arrête à droite 1,7 : plus loin, elle cache le pied du chalet de devant |
| Sentier du haut | 2,2 à 5,4, puis 3,5 | 1,8 m | |
| Tour | 7,6 | 1,6 m | butte de rocher |
| Chalet de gauche | 16,4 | 4 m | |

**Terrassement** : sous les dix bâtiments, le vrai sol est en moyenne à 3 m du plan ; au plus 6 m, sous la tour (remblai). Le plan garde partout le sens de la vraie pente.

**Escaliers** (les hauteurs sont dans les tracés) : 1, quai à terrasse, 3,5 m, 32 puis 36° ; 2, vers le chalet du haut, 5,3 m, 39° ; 3, à gauche de l'auberge, 2,6 m, 34° ; 4, dernier bout vers le chalet de gauche, 4,4 m, 36° ; et six marches au coin gauche du grand mur. Sentiers : 27° au plus.

```json
"land": {
  "z": 760.2, "drained": true, "thin": 0.5, "crops": [],
  "line": [[-48, -34], [-46, 10], [-28, 31], [6, 34], [28, 27], [43, 8], [44, -16], [30, -35], [10, -43], [-30, -43]],
  "water": [{"up": -5.8, "line": [[-28, 31], [6, 34], [28, 27], [43, 8], [44, -16], [30, -34.8], [18, -30], [18, -22], [12, -2], [2, 10], [-8, 17], [-18, 20]]}],
  "levels": [
    {"up": -7.5, "fade": 2.5, "line": [[-15.5, 26.4], [-8, 29.5], [5, 30], [25.5, 24], [39.5, 7], [40.5, -15], [29, -24], [25, -12], [26, -1], [20, 6], [15.5, 8], [12, 15], [7, 20], [0, 20], [-6, 23.4]]},
    {"way": [[-19.8, 8.2, 2.2], [-24.5, 0.6, 6.4], [-28.4, -7, 10.6], [-30, -9.4, 11.8]], "size": 2, "fade": 3},
    {"way": [[-19.8, 8.2, 2.2], [-19, 2, 4], [-13.5, -4.6, 5], [-7.5, -8.2, 5.4], [-3.2, -8.6, 5.4], [1.4, -11.9, 5.4], [4.2, -13.7, 5], [7.2, -15.6, 4], [8.6, -17, 3.5]], "size": 1.8, "fade": 1.8},
    {"up": 16.4, "fade": 4, "line": [[-33.8, -14.4], [-29.5, -21.7], [-34.8, -24.8], [-39.0, -17.4]]},
    {"up": 16, "fade": 3, "line": [[-26.3, -24.3], [-21.8, -30.6], [-26.6, -34.1], [-31.2, -27.8]]},
    {"way": [[-30, -9.4, 11.8], [-31.6, -15.2, 16.2]], "size": 1.5, "fade": 1.5},
    {"up": 9.7, "fade": 1.2, "line": [[-4.5, -20.0], [-0.1, -25.2], [-4.1, -28.6], [-8.5, -23.4]]},
    {"up": 5.4, "fade": 0.6, "line": [[-3.6, -8.7], [1.1, -15.2], [-3.9, -18.9], [-8.7, -12.4]]},
    {"up": 7.6, "fade": 1.6, "line": [[-2.0, -18.0], [1.1, -13.9], [5.1, -17.0], [2.1, -21.0]]},
    {"up": 3.6, "fade": 0.8, "line": [[8.8, -17.3], [15.1, -23.2], [10.6, -28.0], [4.3, -22.2]]},
    {"up": -1.3, "fade": 1.2, "line": [[17.2, -8.8], [23.1, -16.0], [18.0, -20.2], [12.2, -12.9]]},
    {"up": -2.1, "fade": 1, "line": [[1.4, 9], [5, 7.6], [8.4, 1], [7.4, -3], [0.6, -3.4], [0.2, 3]]},
    {"way": [[1.9, 12.6, -1.9], [4.2, 7.5, -2], [7.4, 1.5, -2.1], [9.4, -5, -2], [12.4, -11.6, -1.8]], "size": 1.8, "fade": 1.5},
    {"up": -2.1, "fade": 0.5, "line": [[2.6, -2.6], [8.5, -7.6], [4.6, -12.2], [-1.3, -7.2]]},
    {"way": [[17, 2.5, -4.6], [22.5, -0.6, -4.8], [26, -2.6, -5.4]], "size": 4.5, "fade": 1.5},
    {"up": -3.9, "fade": 0.3, "line": [[10.6, 13.4], [14.7, 6.7], [13.4, 3.4], [9.4, 7.4], [8.6, 10.4]]},
    {"way": [[-13, 18.6, -3], [-9, 18.9, -3], [-3.2, 17.2, -2.5], [1, 14.4, -2.4]], "size": 1.4, "fade": 2.4},
    {"up": -3.9, "fade": 0.3, "line": [[-4.6, 20], [-2.2, 19.5], [-0.2, 18.1], [0.8, 16.9], [2.6, 15.2], [2.4, 13.6], [0.6, 14.4], [-0.8, 16], [-2.6, 17.3], [-5, 18]]},
    {"up": -0.4, "fade": 0.3, "line": [[-17.8, 12.6], [-16.6, 12], [-9.3, 16.8], [-3, 15.5], [1.1, 12.9], [1.7, 10.6], [0.9, 8], [-2, 3.4], [-5, 3], [-14, 10]]},
    {"way": [[1.5, 10.2, -0.4], [1.9, 12.6, -1.9], [0.8, 15.1, -3.9]], "size": 1.5, "fade": 0.4},
    {"way": [[12.4, -11.6, -1.8], [8.6, -17, 3.5]], "size": 1.5, "fade": 0.8},
    {"way": [[-17.7, 11.4, -0.4], [-19.8, 8.2, 2.2]], "size": 1.5, "fade": 0.6},
    {"up": 0, "fade": 0.4, "line": [[-9.6, 16.1], [-3.1, 7.2], [-12.2, 0.5], [-18.7, 9.4]]}
  ]
}
```

Ordre des niveaux, le dernier gagne : lit du lac ; lacet et sentier du haut ; socles du chalet de gauche, du toit de gauche, escalier 4, toit du centre, chalet est, tour, chalet du haut, chalet de droite ; devant du chalet de devant, sentier du bas, son socle ; pointe ; quai de droite ; talus ; quai de gauche ; terrasse ; escaliers 1, 2 et 3 ; socle de l'auberge.

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Toit de l'auberge | `#6a6664`, `#121215`, `#c8beb3` | lauzes grises épaisses, en rangs irréguliers | ramené de 72-74-77 à 104-102-100 ; rangs plus réguliers |
| Toit du hangar | `#8e8783`, `#463f3f`, `#cbc5c0` | les mêmes, au soleil | ramené de 63-63-63 à 118-113-109 |
| Bois de l'auberge, ombre | `#3c2819`, `#130b05`, `#724c30` | gros madriers bruns | proche |
| Bois du chalet de gauche, soleil | `#b4825a`, `#3c240f`, `#f0c092` | planches dorées | plus sombre : `tint` |
| Pierre de l'auberge, ombre | `#595551`, `#281d15`, `#9b9387` | moellons gris ronds, joints clairs | proche |
| Pierre du hangar, soleil | `#d1c0b1`, `#66584f`, `#f3ebde` | moellons presque blancs | proche, joints plus durs |
| Rampe | `#625045`, `#3f3129`, `#dcb595` | planches en travers, lattes sur les bords | proche |
| Roche | `#73685c`, `#29231d`, `#ddd1c7` | gros blocs gris arrondis, taches ocre | — |
| Eau de la rive, eau du large | `#415b53` et `#2c5579` | turquoise et claire au bord, bleu profond au large | — |
| Herbe | `#967f2c`, `#37310d`, `#d7c37a` | herbe jaune d'alpage, touffes hautes | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge en bois sur pierre, galerie couverte, grand pignon | gauche | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour carrée à chambre de bois et plateforme en surplomb | centre, en haut | jour | absent | fort | réutiliser | modèle `tour`, plateforme vers la droite | non | à faire |
| 3 | Lac : turquoise au bord, bleu au large, reflets des murs | bas et droite | jour | partiel : l'eau du moteur | fort | réutiliser | matériau `water`, eau peu profonde claire sur 5 à 8 m le long de la rive | oui | à faire |
| 4 | Gros blocs gris de la rive, 1 à 4 m, et galets entre eux | bas gauche, et toute la pointe droite | jour | absent | fort | réutiliser | genre `rock`, vingt environ, places du relevé, puis la file jusqu'à la pointe | oui | à faire |
| 5 | Hangar à bateaux et sa rampe, au ras de l'eau | centre droit, en bas | jour | absent | fort | réutiliser | modèle `hangar` ; le bout de la rampe est sous l'eau | non | à faire |
| 6 | Grand mur de pierre sèche qui porte la terrasse de l'auberge | sous l'auberge | jour | absent | fort | réutiliser | genre `wall`, 2,6 m de haut, retour vers le fond à gauche | non | à faire |
| 7 | Murs du quai, de part et d'autre du hangar | bas centre et droite | jour | absent | fort | réutiliser | `wall`, 2,1 m, pied dans l'eau | non | à faire |
| 8 | Deux escaliers de pierre : quai à terrasse, puis montée au chalet du haut ; bouts de marches à gauche de l'auberge | centre | jour | absent | fort | réutiliser | genre `stairs`, quatre volées | oui | à faire |
| 9 | Sentiers de terre claire | quai, et entre les chalets | jour | absent | moyen | réutiliser | genre `path`, 1,5 à 2 m | non | à faire |
| 10 | Clôtures de rondins à deux lisses : terrasse, sentier, escaliers, quai de droite | partout | jour | absent | fort | réutiliser | genre `fence`, 0,9 m | non | à faire |
| 11 | Deux bancs de bois | sentier du bas ; à droite du chalet de devant | jour | absent | faible | réutiliser | genre `bench` | non | à faire |
| 12 | Sapins : isolés entre les chalets, serrés à gauche et derrière | partout | jour | partiel : les vrais arbres du versant | fort | code | genre `fir` à écrire, sur la forme `conifer` du moteur ; 33 places, 1,6 à 12 m | oui | à faire |
| 13 | Cinq chalets, deux sortes | dispersés sur la pente | jour | absent | fort | réutiliser | `chalet-bas` trois fois, `chalet-long` deux fois | non | à faire |
| 14 | Deux petits toits derrière l'auberge, à moitié cachés | haut gauche, et contre la tour | jour | absent | faible | réutiliser | `chalet-bas`, reculé ; on n'en voit que le toit | non | à faire |
| 15 | Appentis bas contre le chalet de devant | centre | jour | absent | faible | réutiliser | genre `annex` et `awning`, bois sombre | non | à faire |
| 16 | Buissons, touffes d'herbe jaune, fleurs sauvages | talus, bord des murs | jour | absent | moyen | réutiliser | `bush` et `undergrowth`, teinte jaune à ajouter | non | à faire |
| 17 | Versant raide à barres de rocher gris | gauche et derrière | jour | partiel : le vrai relief | fort | réutiliser | le vrai versant de la rive, `rock` en plus près du village | oui | à faire |
| 18 | Cirque de sommets enneigés et glacier | fond droit | jour | partiel : le vrai relief, sans neige | fort | code | blanc sur les pentes douces au-dessus d'une altitude, dans le lointain | oui | à faire |
| 19 | Pointe rocheuse claire et versants bleus sur l'autre rive | droite | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | à faire |
| 20 | Chaîne de balises pendues à un fil, de la montagne au plus haut sommet, mât rouge | fond droit | jour et nuit | absent | moyen | code | un fil et une dizaine de points orange, un point rouge ; loin, donc sans volume | non | à faire |
| 21 | Phare de la tour : lampe au sommet, faisceau blanc vers la droite, chambre éclairée | tour | nuit | absent | fort | code | cône additif depuis y 12, `lit` dans les ouvertures (y 8 à 10) | non | à faire |
| 22 | Fenêtres de l'auberge allumées, galerie dorée, quatre appliques au rez-de-chaussée, porte claire | auberge | nuit | absent | fort | réutiliser | `pane`, `lit` au fond de la galerie (z 5,2, y 2,9 à 4,7), `sconces` autour des fenêtres (y 1,4, x ± 2,3), `spill` devant la porte | non | à faire |
| 23 | Hangar éclairé : deux appliques dedans, deux dehors entre les fenêtres, nappe sur la rampe | hangar | nuit | absent | fort | réutiliser | `sconces`, `lit` au fond (z 1,4), `spill` sur la rampe | non | à faire |
| 24 | Lanternes basses le long des sentiers, des escaliers et des clôtures, une quinzaine | partout | nuit | absent | fort | réutiliser | genre `lamp` ; les plus lisibles sont dans le relevé | non | à faire |
| 25 | Fenêtres des chalets allumées | cinq chalets et deux toits | nuit | absent | fort | réutiliser | `pane` ; deux ou trois par façade | non | à faire |
| 26 | Reflets dorés du hangar et du quai sur l'eau | bas droite | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | à faire |
| 27 | Petites lumières sur la pointe de l'autre rive | droite | nuit | absent | faible | réutiliser | `bulbs`, quatre ou cinq | non | à faire |
| 28 | Pleine lune | haut droit | nuit | absent | faible | écarté | le ciel de nuit du jeu reste commun à toute la ligne, décision d'OshOEz du 2026-12-28 | non | écarté |

## Les places

```json
"halt": "sautet", "style": "alpes", "x": 931252, "y": 6416386, "heading": 332
```

Noms des modèles : `auberge`, `tour`, `hangar`, `chaletBas`, `chaletLong`. La clé dit le numéro de l'élément, puis « vu » ou « supposé ». Une `line` d'escalier porte ses hauteurs ; le reste se pose sur le relief.

```json
{
 "pieces": {
  "1 auberge": {"name": "auberge", "at": [-10.3, 8.7], "turn": 54, "scale": 1.06, "up": 0},
  "2 tour": {"name": "tour", "at": [2.9, -16.7], "turn": -53, "scale": 1.02, "up": 7.6},
  "5 hangar": {"name": "hangar", "at": [6.2, 14.6], "turn": -51, "scale": 0.86, "up": -6},
  "13 chalet de devant": {"name": "chaletBas", "at": [3.6, -7.4], "turn": 40, "scale": 0.96, "up": -2.1},
  "13 chalet est": {"name": "chaletBas", "at": [-3.8, -13.8], "turn": 54, "scale": 1.0, "up": 5.4},
  "13 chalet du haut": {"name": "chaletBas", "at": [9.7, -22.7], "turn": 43, "scale": 1.09, "up": 3.6},
  "13 chalet de droite": {"name": "chaletLong", "at": [17.6, -14.5], "turn": 51, "scale": 0.92, "up": -1.3},
  "13 chalet de gauche": {"name": "chaletLong", "at": [-34.3, -19.6], "turn": 60, "scale": 0.8, "up": 16.4},
  "14 toit de gauche — supposé": {"name": "chaletBas", "at": [-26.5, -29.2], "turn": 54, "scale": 0.95, "up": 16},
  "14 toit du centre — supposé": {"name": "chaletBas", "at": [-4.3, -24.3], "turn": 50, "scale": 0.85, "up": 9.7}
 },
 "dressing": {
  "6 grand mur, côté gauche — vu": {"kind": "wall", "size": 2.6, "up": -3, "line": [[-17.2, 12.4], [-9.3, 16.9]]},
  "6 grand mur, façade — vu": {"kind": "wall", "size": 2.6, "up": -3, "line": [[-9.3, 16.9], [-3, 15.6], [1.1, 13]]},
  "7 mur du quai — vu": {"kind": "wall", "size": 2.1, "up": -6, "line": [[-4.6, 20.1], [-2.2, 19.6], [-0.2, 18.2], [0.8, 17], [2, 15.8]]},
  "7 mur du quai de droite — vu": {"kind": "wall", "size": 2.1, "up": -6, "line": [[10.7, 13.5], [14.8, 6.7]]},
  "8 escalier 1, quai à terrasse — vu": {"kind": "stairs", "size": 1.4, "line": [[1.5, 10.2, -0.4], [1.9, 12.6, -1.9], [0.8, 15.1, -3.9]]},
  "8 escalier 2, vers le chalet du haut — vu": {"kind": "stairs", "size": 1.4, "line": [[12.4, -11.6, -1.8], [8.6, -17, 3.5]]},
  "8 escalier 3, à gauche de l’auberge — vu, longueur supposée": {"kind": "stairs", "size": 1.3, "line": [[-17.7, 11.4, -0.4], [-19.8, 8.2, 2.2]]},
  "8 escalier 4, vers le chalet de gauche — supposé": {"kind": "stairs", "size": 1.3, "line": [[-30, -9.4, 11.8], [-31.6, -15.2, 16.2]]},
  "8 marches au coin du grand mur — vu": {"kind": "stairs", "size": 1.2, "line": [[-14.6, 14.9, -1.8], [-13.2, 14.3, -0.4]]},
  "1 seuil de l’auberge — vu": {"kind": "step", "size": 1.4, "on": 0, "at": [0, 4.5]},
  "9 quai — vu": {"kind": "path", "size": 1.6, "line": [[-4.2, 19], [-2.2, 18.5], [-0.2, 16.7], [0.8, 15.1]]},
  "9 sentier du bas — vu": {"kind": "path", "size": 1.6, "line": [[1.9, 12.6], [4.2, 7.5], [7.4, 1.5], [9.4, -5], [12.4, -11.6]]},
  "9 sentier du haut — supposé": {"kind": "path", "size": 1.6, "line": [[-19.8, 8.2], [-19, 2], [-13.5, -4.6], [-7.5, -8.2], [-3.2, -8.6], [1.4, -11.9], [4.2, -13.7], [7.2, -15.6], [8.6, -17]]},
  "9 lacet du chalet de gauche — supposé": {"kind": "path", "size": 1.4, "line": [[-19.8, 8.2], [-24.5, 0.6], [-28.4, -7], [-30, -9.4]]},
  "9 terrasse — vu": {"kind": "path", "size": 1.8, "line": [[-15.5, 12.4], [-9.4, 16], [-5, 14], [-1.5, 10.6], [1.4, 10.4]]},
  "9 quai de droite — supposé": {"kind": "path", "size": 1.4, "line": [[9.4, 8.4], [11.6, 9.6], [13, 6]]},
  "10 terrasse — vu": {"kind": "fence", "size": 0.95, "line": [[-9.6, 16.6], [-3, 15.2], [0.9, 12.7]]},
  "10 escalier 1 — vu": {"kind": "fence", "size": 0.9, "line": [[0.7, 10.2], [1.1, 12.7], [-0.1, 15]]},
  "10 quai — vu": {"kind": "fence", "size": 0.9, "line": [[-4, 19.6], [-2.2, 19.1], [-0.3, 17.7], [0.5, 16.8]]},
  "10 quai de droite — vu": {"kind": "fence", "size": 0.85, "line": [[10.9, 12.8], [14.3, 7.1]]},
  "10 escalier 2 — vu": {"kind": "fence", "size": 0.9, "line": [[13.2, -11.9], [9.5, -17.2]]},
  "10 sentier du haut — vu, suite supposée": {"kind": "fence", "size": 0.9, "line": [[-20.6, 8.6], [-19.9, 2], [-14.2, -3.8]]},
  "10 chalet de gauche — vu": {"kind": "fence", "size": 0.85, "line": [[-29.5, -16.5], [-30.4, -20]]},
  "10 sentier du bas — supposé": {"kind": "fence", "size": 0.85, "line": [[8.6, 2.4], [10.4, -4.6]]},
  "4 blocs de la rive — vu": {"kind": "rock", "spots": [[-13.2, 25.4, 1.4], [-11.4, 24.8, 1.5], [-12.2, 22.9, 1.2], [-10.2, 22.6, 3.1], [-8.4, 22.8, 2.7], [-8.2, 23.9, 0.8], [-6.2, 22, 1.4], [-6.8, 20.4, 1.6], [-5.4, 20.7, 1.5], [-4.6, 18.7, 3], [-6.6, 18.6, 2.2], [-3.4, 20.4, 1.5], [-1.4, 19.9, 0.9], [0.2, 18.8, 0.7]]},
  "4 pointe et quai de droite — vu, file supposée": {"kind": "rock", "spots": [[12.1, 12.3, 1.1], [13.9, 10, 0.7], [16, 5.4, 1.6], [17.9, 4.4, 1.3], [19.6, 2.8, 1.8], [21.6, 1.6, 1.4], [23.3, 0.6, 1.9], [25.4, -1.2, 1.8], [27.2, -2.6, 1.3], [24.4, -3.4, 2.2], [20.4, 0.2, 2], [17.6, 1.2, 2.2], [27.6, -5.4, 1.4]]},
  "17 rochers des talus — supposé": {"kind": "rock", "spots": [[-2.8, 16.6, 1.2], [0.2, 14.4, 1], [2.9, 11.6, 1.1], [-21.8, 12.6, 1.8], [-24.5, 8.6, 2.2], [-27, 3.6, 2], [-0.4, -9, 1.6], [6.2, -12.6, 1.5], [0.4, -13.6, 1.8], [5.4, -17.8, 1.5], [13.4, -3.4, 1.6], [15.6, -6.8, 1.8], [19.6, -6, 1.6]]},
  "12 sapins — vu, distances supposées": {"kind": "fir", "spots": [[-19.6, 18.4, 9], [-24, 13.6, 9], [-26, 10, 11], [-14.4, 20.4, 3.8], [-11.8, 18.9, 1.6], [-29, 4.6, 10], [-33, -1, 11], [-21.6, -6.4, 8], [-37.6, -9.6, 12], [-41, -20, 12], [-29.6, -23, 9], [-22, -22, 10], [-17.4, -15.6, 9], [-12.4, -20.6, 10], [-35, -29, 11], [-20, -34, 12], [-10.6, -31.6, 11], [-1, -31, 9], [6.4, -31.6, 10], [12.4, -32, 12], [17.4, -28, 11], [21, -22.4, 9], [24.2, -17.6, 8], [26.2, -12.4, 6.5], [22.6, -9.6, 5], [14.4, -20.4, 7], [11.4, 0.4, 5.8], [24.2, -3.7, 3.9], [25, -8.2, 4.8], [0.8, -9.4, 3.2], [-1.6, -1.4, 3.6], [-7.4, -13.4, 6], [1.6, -22, 7]]},
  "16 buissons — vu": {"kind": "bush", "spots": [[-19.5, 15.6, 1.1], [-16.6, 16.4, 1.2], [-14.6, 17.6, 1.3], [-12.8, 20.7, 1.2], [-9.4, 20.4, 1.3], [-7.6, 18.2, 0.9], [-1.6, 16.3, 1.2], [-0.2, 15.2, 1.1], [0.3, 13.9, 0.9], [3.4, 9.4, 1], [5.4, 3.6, 1.1], [10.4, 1.6, 1.3], [12.6, -1.8, 1.4], [14.6, -9, 1.1], [18.2, -1.2, 1.2], [20.4, -3.6, 1.3], [8.4, -13.6, 1], [4.6, -3, 1], [-1.4, -5.8, 1.2], [-4.4, -7, 1.1]]},
  "16 touffes jaunes — supposé": {"kind": "tuft", "spots": [[-18.6, 17.4, 0.6], [-15.6, 18.8, 0.7], [-13.4, 17.2, 0.6], [-11.4, 20.9, 0.7], [-8.8, 18.4, 0.6], [-7, 17.6, 0.5], [-5.6, 17.4, 0.5], [-20.8, 14.4, 0.6], [-23, 11.4, 0.7], [2.8, 13, 0.4], [6.2, 5.2, 0.5], [9.8, -1, 0.5], [15, -3, 0.6], [17, 0.4, 0.6], [21.8, -1.2, 0.6], [-13.2, 14, 0.4], [-17.2, 11.4, 0.5]]},
  "16 herbe des pentes — vu": {"kind": "heath", "line": [[-24, 16], [-13, 24], [-6, 20], [2.4, 11.6], [12, 2], [26, -2], [24, -20], [8, -32], [-28, -36], [-40, -20], [-32, 4]]},
  "11 banc du quai — vu": {"kind": "bench", "at": [-1.9, 17.4], "turn": 20},
  "11 banc du chalet de devant — vu": {"kind": "bench", "at": [8.2, -9.6], "turn": 25},
  "15 appentis du chalet de devant — vu": {"kind": "annex", "size": 2.6, "on": 3, "at": [-4.4, -0.6]},
  "24 lanternes — vu, douze supposées": {"kind": "lamp", "size": 0.65, "spots": [[-3.4, 19.3, 0.65], [-1.2, 18.2, 0.65], [0.9, 14, 0.6], [2.6, 12, 0.6], [1, 9.6, 0.6], [14.1, 7.4, 0.8], [5, 6.6, 0.6], [8.2, -1.6, 0.6], [11.4, -10.9, 0.6], [11.3, -14.9, 0.6], [8, -16.4, 0.6], [1, -12.6, 0.6], [-6, -7.4, 0.6], [-16.4, -1.6, 0.6], [-20.4, 7, 0.6], [-16, 13.2, 0.6], [24.6, -1.8, 0.6]]},
  "22 appliques de l’auberge — vu": {"kind": "sconces", "on": 0, "spots": [[-3, 4.2, 1.4], [-1.5, 4.2, 1.4], [1.5, 4.2, 1.4], [3, 4.2, 1.4]]},
  "22 lumière de la porte — vu": {"kind": "spill", "size": 2.2, "on": 0, "at": [0, 5]},
  "22 galerie dorée — vu": {"kind": "lit", "size": 2, "on": 0, "at": [0, 5.2], "up": 2.9},
  "23 rampe éclairée — vu": {"kind": "spill", "size": 2, "on": 2, "at": [0, 3.6]}
 }
}
```

- **`fir` n'existe pas encore** : un sapin seul, à la place que son `spots` dit. Pour l'essai, `cypress` a tenu son rôle, avec la même masse à peu près. La forme `conifer` du moteur ne sert qu'aux vrais bois, et `land.woods` ne plante que des feuillus.
- **Balises (n° 20)** : un fil et une dizaine de points orange, du versant derrière le chalet du haut jusqu'au plus haut sommet, soit de (985 ; 235) à (1275 ; 30) px sur la photo ; un mât et un point rouge au bout. Le vrai sommet est plus bas : viser (1235 ; 205). À coder, sans volume, dans un seul appel.
- **Fenêtres (n° 25)**, phare (n° 21) et lumières de l'autre rive (n° 27) : à poser au tour de nuit, d'après la photo de nuit.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Sommets à 9–15° au lieu de 20 | Garder le vrai fond (décision d'OshOEz). Le lieu en réserve donne 14 à 17° |
| Ni neige ni glacier | Blanc sur les pentes douces au-dessus de 1 900 m dans le lointain (n° 18), code commun à toute la ligne : à demander à OshOEz |
| Vrai bois de feuillus, la photo a des sapins | 33 `fir` dans `line`, serrés à gauche ; puis une trentaine de plus sur la pente derrière, dans un `cleared` de 60 m, si le budget le permet |
| Le sentier du haut passe 7,5 m au-dessus et 2,4 m derrière le chalet de devant | Paroi de rocher, cachée par le toit ; buissons et un sapin entre l'auberge et ce chalet, comme sur la photo. Garder 1,8 m de `fade` |
| La tour est sur 6 m de remblai | Butte de rocher, `rock` au pied ; le chalet de devant en cache le bas |
| Portes de 0,9 à 1,2 m (`chalet-bas`, chalet de gauche) | Portes de cave ; la vraie entrée est à l'étage, derrière. Le chalet de gauche est loin et haut |
| Tour et chalet est se touchaient | Écartés de 1,2 m sur leurs lignes de vue |
| Rampe du hangar plus courte que sur la photo | Rien : son bout est déjà 0,2 m sous l'eau |
| La photo n'a pas une seule perspective (horizon 436 px, autre rive 505 px) | Le plan suit les bâtiments ; le quai tombe 10 à 25 px trop bas |
| Le quai est à 193 m du village, plus loin que pour les autres | Rien à bouger : le trajet jusqu'à la tour est vérifié, il dure 18 à 23 s au lieu de 9 à 14 (section suivante) |

## Le replat

Mesuré sur `village-alpes-tour.glb`. La plateforme va de x 0,3 à 3,3 et de z −2,7 à 1,5 ; son plancher est à y 6,63, plat ; une rambarde de 1 m en fait tout le tour.

```ts
ledge: { at: [1.9, 6.63, -0.55], way: 90 } // `tour`, dans build/styles.ts
```

- **Dans le jeu** : (931 255,3 ; 6 416 370,2), plancher à 774,6 m, 1,3 m de libre au moins tout autour ; elle regarde le lac, cap 297°, et le village est derrière elle.
- **Vérifié sur une copie du vol libre** (branche `feat/vol-libre-villages`), village posé à l'essai : `perch.test.ts` passe pour ce replat (sol plat, envol et retour sans rien toucher, vue dégagée).
- **Du quai au replat** : les cinq façons de sortir et les quatre façons de rentrer passent, sans toit, ni mur, ni arbre, ni station, **avec trois lignes à ajouter**. Sans elles, elle traverse la rambarde : le dernier bout est tout droit. Le vol libre passe déjà au-dessus, les actes non. Ajouter un point au-dessus de la rambarde, 1,8 m devant elle et 1,3 m plus haut :

```ts
// moteur/src/acts/act.ts
export const over = ({ place: [right, up, ahead], yaw }: Ledge): Place => [right - 1.8 * Math.sin(yaw), up + 1.3, ahead + 1.8 * Math.cos(yaw)];
// exit.ts, toLedge : avant le dernier point, qui passe de there + 1.4 à there + 1.5
{ ...lands, at: there + 0.8, place: over(ledge), yaw: turned(yaw, way), posture: 'hover', say: undefined }
// join.ts, fromLedge : avant celui de stretches + 1
{ ...stands, at: stretches + 0.5, place: over(ledge), posture: 'hover', say: undefined }
```

  Les cinq tours de Lyon–Valensole restent vertes avec ces lignes, et `ledge.test.ts` aussi.

## Le budget

Limites : 450 000 triangles et 150 appels par vue, tenue la plus lourde comprise (21 094 triangles, 18 appels). Village posé à l'essai sur une copie, compté par `outils/budget-vues.mjs` et `outils/budget-villages.mjs` le 2026-12-30.

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 59 à 62,5, cinq écrans | 410 570 | 119 | 0 |
| Le même, vue tournée | 416 449 | 119 | 0 |
| Vol libre, toute la zone, 119 813 vues | 481 084 | 156 | 19 |
| Les mêmes 19 vues, **sans le village** | 458 292 | 156 | **11** |
| Les mêmes 19 vues, village de 78 661 triangles | 457 539 | 156 | 11 |

- Les trois premières lignes comptent un village de 108 875 triangles, plus lourd que les plus lourds déjà posés. Le plan nu en fait 68 143, dont 38 970 pour les dix bâtiments, en 10 appels.
- **À tenir : 78 000 triangles au plus pour tout le village**, soit 39 000 d'habillage. Alors il n'ajoute aucune vue de trop.
- **À enlever au paysage** : `thin` à 0,5, la moitié des vrais arbres des bois du carreau. Descendre plus bas ne sert à rien : les arbres qui restent gardent plus longtemps leur forme de près. Ni `crowd` ni `cleared` ne sont nécessaires.
- **Déjà trop lourd sans le village** : 11 vues du vol libre de la halte `sautet`, à 8 m du sol, de 1,8 à 3,1 km au sud du village, dont 10 pour les appels. C'est le paysage de la ligne, à régler avec le vol libre.
- Le compte ne contient ni les fenêtres, ni le phare, ni les balises : prévoir 2 ou 3 appels de plus. Les vues proches du village ont 20 appels de marge.

## Ce qui n'est pas vérifié

- Aucune capture dans le vrai moteur : l'image de contrôle vient d'un dessin simple du plan, sans ses matières ni sa lumière.
- `fir` compté avec `cypress` ; la vraie masse d'un sapin dépend de ce qui sera écrit.
- La photo de nuit : lampes et fenêtres placées d'après la fiche, pas mesurées.
- La vue depuis le quai vers le village, à 193 m, n'a pas été dessinée.
- L'effet d'un nouveau nom de halte sur les abeilles en base, si OshOEz en choisit un.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Sapin d'alpage | un sapin seul sur fond uni | 34 | Vosges, volcan, Corse |
| 4 | Gros bloc arrondi | un bloc seul | 34 | tous les villages au bord de l'eau |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 68 143 pour le plan nu, 78 000 au plus une fois habillé |
