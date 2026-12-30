# Le Départ des Cimes (17-alpes) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, étape 4 (lieu, plan, relief) et pose dans le jeu, de jour et de nuit, le 2026-12-30, en cinq tours ; comparaison et corrections par un œil neuf le même jour, tour 6. Sauf mention contraire, les sorts et les choix sont des **choix de l'agent**.

- **Ligne et lieu** : `grenoble-sisteron`, rive est du **lac du Sautet, (931 252 ; 6 416 386)**, façade 332°, regard 152°. Halte `sautet`, km 60,6, **qui ne bouge pas** ; ni ligne, ni raccord, ni `version` ne changent (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge et deux chalets refaits d'après la photo, tour et hangar d'après les pièces ; `village-alpes-{auberge,tour,hangar,chalet-bas,chalet-long}.glb`, vus sur leurs quatre côtés. **158 crédits dépensés**
- **Posé** : `referentiel/lignes/grenoble-sisteron/decor.json` fait foi pour le relief et les places ; style `alpes` dans `moteur/src/build/styles.ts`
- **Dernière comparaison** : 2026-12-30, tour 6, par un agent neuf, `--place=-0.1,45.8,0.8,-0.1,-0.2,41.8`, ciels `soleil@16` et `nuit`. `build/decor.test.ts` tient les coins des bâtiments à moins de 22 px en moyenne et 75 au pire sur 1 536
- **Reste à faire** : le choix d'OshOEz sur la neige des sommets (n° 18), l'essai sur téléphone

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

**Le relief posé est dans `decor.json`.** Ce qui a changé par rapport au plan, au moment de la pose (choix de l'agent) :

- **`line`** : `[[-49, 10.5], [-28.5, 31.5], [6.5, 38], [29.5, 28], [46.5, 8.5], [47, -17], [34.5, -40], [10, -44], [-31, -44], [-53.5, -38]]`. L'ancien contour coupait mal les trous des vrais bois : 15 500 m² de trop.
- **Chalet de gauche à 13,2 m** au lieu de 16,4 : il tombe à sa place sur la photo. Le vrai sol y est 7 m plus haut ; le talus devant lui descend avec le regard, sur 6 m de large, et l'escalier 4 finit à 13 m. Derrière, une paroi de rocher : la photo en a une.
- **`conifers`** : les bois du carreau et ses arbres isolés sont des sapins. **`shore`** : l'eau est peu profonde le long de la rive.
- **Quai de gauche** : le mur va jusqu'au hangar ([3,4 ; 14,5]) ; il laissait un trou, tout orange la nuit.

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
| 1 | Auberge en bois sur pierre, galerie couverte, grand pignon | gauche | jour | absent | fort | réutiliser | modèle `auberge` | non | fait |
| 2 | Tour carrée à chambre de bois et plateforme en surplomb | centre, en haut | jour | absent | fort | réutiliser | modèle `tour`, plateforme vers la droite | non | fait |
| 3 | Lac : turquoise au bord, bleu au large, reflets des murs | bas et droite | jour | partiel : l'eau du moteur | fort | réutiliser | matériau `water`, eau peu profonde claire sur 5 à 8 m le long de la rive | oui | fait ; pas de reflet des murs |
| 4 | Gros blocs gris de la rive, 1 à 4 m, et galets entre eux | bas gauche, et toute la pointe droite | jour | absent | fort | réutiliser | genre `rock`, vingt environ, places du relevé, puis la file jusqu'à la pointe | oui | fait |
| 5 | Hangar à bateaux et sa rampe, au ras de l'eau | centre droit, en bas | jour | absent | fort | réutiliser | modèle `hangar` ; le bout de la rampe est sous l'eau | non | fait |
| 6 | Grand mur de pierre sèche qui porte la terrasse de l'auberge | sous l'auberge | jour | absent | fort | réutiliser | genre `wall`, 2,6 m de haut, retour vers le fond à gauche | non | fait : `rubble` du style, pierres de 36 cm |
| 7 | Murs du quai, de part et d'autre du hangar | bas centre et droite | jour | absent | fort | réutiliser | `wall`, 2,1 m, pied dans l'eau | non | fait |
| 8 | Deux escaliers de pierre : quai à terrasse, puis montée au chalet du haut ; bouts de marches à gauche de l'auberge | centre | jour | absent | fort | réutiliser | genre `stairs`, quatre volées | oui | fait |
| 9 | Sentiers de terre claire | quai, et entre les chalets | jour | absent | moyen | réutiliser | genre `path`, 1,5 à 2 m | non | fait ; lacet de gauche non dessiné |
| 10 | Clôtures de rondins à deux lisses : terrasse, sentier, escaliers, quai de droite | partout | jour | absent | fort | réutiliser | genre `fence`, 0,9 m | non | fait |
| 11 | Deux bancs de bois | sentier du bas ; à droite du chalet de devant | jour | absent | faible | réutiliser | genre `bench` | non | fait |
| 12 | Sapins : isolés entre les chalets, serrés à gauche et derrière | partout | jour | partiel : les vrais arbres du versant | fort | code | genre `fir` à écrire, sur la forme `conifer` du moteur ; 33 places, 1,6 à 12 m | oui | fait : 32 `fir`, et les vrais bois en sapins |
| 13 | Cinq chalets, deux sortes | dispersés sur la pente | jour | absent | fort | réutiliser | `chalet-bas` trois fois, `chalet-long` deux fois | non | fait |
| 14 | Deux petits toits derrière l'auberge, à moitié cachés | haut gauche, et contre la tour | jour | absent | faible | réutiliser | `chalet-bas`, reculé ; on n'en voit que le toit | non | fait |
| 15 | Appentis bas contre le chalet de devant | centre | jour | absent | faible | réutiliser | genre `annex` et `awning`, bois sombre | non | fait : `annex`, sans auvent |
| 16 | Buissons, touffes d'herbe jaune, fleurs sauvages | talus, bord des murs | jour | absent | moyen | réutiliser | `bush` et `undergrowth`, teinte jaune à ajouter | non | fait : `scrub` et `hay` ; sans fleurs |
| 17 | Versant raide à barres de rocher gris | gauche et derrière | jour | partiel : le vrai relief | fort | réutiliser | le vrai versant de la rive, `rock` en plus près du village | oui | fait près du village ; pas de barres sur le vrai versant |
| 18 | Cirque de sommets enneigés et glacier | fond droit | jour | partiel : le vrai relief, sans neige | fort | code | blanc sur les pentes douces au-dessus d'une altitude, dans le lointain | oui | à trancher par OshOEz, sur l’image ; rien n’est ajouté |
| 19 | Pointe rocheuse claire et versants bleus sur l'autre rive | droite | jour | partiel : le vrai relief | moyen | réutiliser | le lointain du moteur | non | fait : le vrai fond, plus bas et plus pâle |
| 20 | Chaîne de balises pendues à un fil, de la montagne au plus haut sommet, mât rouge | fond droit | jour et nuit | absent | moyen | code | un fil et une dizaine de points orange, un point rouge ; loin, donc sans volume | non | fait en court : `ropeway`, onze lanternes sur un câble qui pend, entre deux `mast` à feu rouge ; il s’arrête à la pointe, pas au sommet |
| 21 | Phare de la tour : lampe au sommet, faisceau blanc vers la droite, chambre éclairée | tour | nuit | absent | fort | code | cône additif depuis y 12, `lit` dans les ouvertures (y 8 à 10) | non | fait : `searchlight` |
| 22 | Fenêtres de l'auberge allumées, galerie dorée, quatre appliques au rez-de-chaussée, porte claire | auberge | nuit | absent | fort | réutiliser | `pane`, `lit` au fond de la galerie (z 5,2, y 2,9 à 4,7), `sconces` autour des fenêtres (y 1,4, x ± 2,3), `spill` devant la porte | non | fait |
| 23 | Hangar éclairé : deux appliques dedans, deux dehors entre les fenêtres, nappe sur la rampe | hangar | nuit | absent | fort | réutiliser | `sconces`, `lit` au fond (z 1,4), `spill` sur la rampe | non | fait |
| 24 | Lanternes basses le long des sentiers, des escaliers et des clôtures, une quinzaine | partout | nuit | absent | fort | réutiliser | genre `lamp` ; les plus lisibles sont dans le relevé | non | fait : 20 `lamp` |
| 25 | Fenêtres des chalets allumées | cinq chalets et deux toits | nuit | absent | fort | réutiliser | `pane` ; deux ou trois par façade | non | fait |
| 26 | Reflets dorés du hangar et du quai sur l'eau | bas droite | nuit | partiel : à vérifier dans le matériau `water` | moyen | réutiliser | le reflet de nuit du moteur | non | fait : `gleam` avec `rows`, chaque lampe en trois traînées inégales |
| 27 | Petites lumières sur la pointe de l'autre rive | droite | nuit | absent | faible | réutiliser | `bulbs`, quatre ou cinq | non | plus tard : l’autre rive est hors de `line`, où l’habillage doit tenir |
| 28 | Pleine lune | haut droit | nuit | absent | faible | écarté | le ciel de nuit du jeu reste commun à toute la ligne, décision d'OshOEz du 2026-12-28 | non | écarté |

## Les places

```json
"halt": "sautet", "style": "alpes", "x": 931252, "y": 6416386, "heading": 332
```

Noms des modèles : `auberge`, `tour`, `hangar`, `chaletBas`, `chaletLong`. **Les places sont dans `decor.json`**, un élément par ligne ; les bâtiments suivent la colonne « Retenu » du plan, sauf le chalet de gauche, à 13,2 m. Le lacet du chalet de gauche n'est pas dessiné : d'en bas, c'était une bande claire sur l'herbe (choix de l'agent).

- **`fir`** (genre d'habillage) : un sapin seul, onze étages de cartes de feuillage à aiguilles, 222 triangles. Il servira aux Vosges.
- **`fir`** (forme d'arbre de `build/trees.ts`) : les vrais bois, par `conifers`. Six cônes fermés au bord déchiqueté par l'alpha test, deux de loin, qui se recouvrent, 87 triangles de près contre 200 pour `conifer`, dont la couronne ronde ne ressemblait pas à la photo. Les autres lignes gardent `conifer`.
- **`rock` avec `size` et `spots`** : des blocs `size` fois plus larges, enfoncés dans le sol. Sans cela, leur pied dépassait des talus.
- **`rubble`** (palette du style) : la largeur, en mètres, des pierres de ses grands murs, ceux de 1,4 m et plus. Leurs faces portent une image de moellons (Voronoi et normal mapping) et seul le couronnement est fait de vraies pierres : 1 456 triangles au lieu de 2 980. Un style sans `rubble` garde ses murs.
- **`scrub`** et **`hay`** : des broussailles à trois ou quatre tiges écartées, jamais rondes, dans trois verts, et des touffes d'herbe jaune.
- **`ropeway`** et **`mast`** : le câble et ses lanternes, `rows` de nombre ; les mâts de bois et leur feu rouge.
- **`searchlight`** : le faisceau du phare. **`gleam`** : les reflets étirés des lampes, ceux du Beffroi ; `rows` les brise en plusieurs traînées sur une eau qui bouge.
- **`meadows`** (lumière du style) : les prés autour prennent la teinte des bois ; sans cela, ils brillaient entre les sapins.
- **Eau** : `Light.water` du style donne la couleur du lit et la hauteur des vagues autour du village.

## Ce qui ne passe pas

| Constat | Solution |
|---|---|
| Sommets à 9–15° au lieu de 20 | Garder le vrai fond (décision d'OshOEz). Le lieu en réserve donne 14 à 17° |
| Ni neige ni glacier | Essai fait le 2026-12-30, non gardé : du blanc dans le lointain, au-dessus de 1 850 m environ et sur les pentes douces (n° 18). La règle vaudrait pour toutes les lignes, voir « L'essai de neige » : à OshOEz de trancher |
| Un reste du vrai lac, coupé par le contour du village, montait sur la rive à droite de la pointe | Un premier niveau, à −6, aplanit cette rive |
| Vrai bois de feuillus, la photo a des sapins | `conifers` : tous les arbres du carreau deviennent des sapins, au même endroit ; 32 `fir` plus fins dans `line` |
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
- **Du quai au replat** : les cinq façons de sortir et les quatre façons de rentrer passent, sans toit, ni mur, ni arbre, ni station, à la rambarde près : le vol libre règle ce point pour tous les villages.

## Le budget

Limites : 450 000 triangles et 150 appels par vue, tenue la plus lourde comprise (21 094 triangles, 18 appels). Village posé à l'essai sur une copie, compté par `outils/budget-vues.mjs` et `outils/budget-villages.mjs` le 2026-12-30.

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le long de la voie, km 59 à 62,5, cinq écrans | 410 570 | 119 | 0 |
| Le même, vue tournée | 416 449 | 119 | 0 |
| Vol libre, toute la zone, 119 813 vues | 481 084 | 156 | 19 |
| Les mêmes 19 vues, **sans le village** | 458 292 | 156 | **11** |
| Les mêmes 19 vues, village de 78 661 triangles | 457 539 | 156 | 11 |

**Mesuré village posé, tour 6**, par `countLine` de `outils/budget-vues.mjs`, tous les 100 m, cinq écrans :

| Compte | Triangles au plus | Appels au plus | Vues de trop |
|---|---|---|---|
| Le village seul : 38 974 de bâtiments, 38 399 d'habillage et de sol | 77 373 | – | – |
| Le long de la voie, km 59 à 62,5 | 351 736 | 118 | 0 |
| Le même, vue tournée | 360 047 | 118 | 0 |
| Autour du village, `countVillages`, 2 989 872 vues | 435 000 (seuil de l'outil, jamais dépassé) | 135 | 0 |

La zone entière du vol libre n'a pas été recomptée à ce tour.

- Avant la pose : les trois premières lignes du premier tableau comptent un village de 108 875 triangles, plus lourd que les plus lourds déjà posés. Le plan nu en fait 68 143, dont 38 970 pour les dix bâtiments, en 10 appels.
- **À tenir : 78 000 triangles au plus pour tout le village**, soit 39 000 d'habillage. Alors il n'ajoute aucune vue de trop.
- **À enlever au paysage** : `thin` à 0,5, la moitié des vrais arbres des bois du carreau. Descendre plus bas ne sert à rien : les arbres qui restent gardent plus longtemps leur forme de près. Ni `crowd` ni `cleared` ne sont nécessaires.
- **Déjà trop lourd sans le village** : 11 vues du vol libre de la halte `sautet`, à 8 m du sol, de 1,8 à 3,1 km au sud du village, dont 10 pour les appels. C'est le paysage de la ligne, à régler avec le vol libre.

## Ce qui n'est pas vérifié

- Le vol libre loin du village : le compte de toute la zone, 119 813 vues, n'a pas été refait ; près du village, le compte ci-dessus tient. Le village pèse 1 037 triangles de moins que celui de l'essai, et les vrais arbres sont plus légers de près.
- La vue depuis le quai de la halte, à 193 m ; la neige sur les sapins et sur les toits ; les autres heures du jour.
- Aucun téléphone.
- Au loin, à la limite du carreau 931_6416, les bois du carreau voisin gardent leurs vraies essences : la couture n'a pas été regardée.
- Entre les bois coupés, quelques facettes de terre claire se voient encore : une derrière le chalet de droite, deux depuis le lac.

## Ce que l'œil neuf laisse

Du plus au moins visible, aucun n'est repris à ce tour :

1. L'eau ne reflète pas les murs, et son bord est moins vert et moins clair que sur la photo.
2. Les sommets du fond sont bas, pâles et à grandes facettes (vrai relief, un point tous les 250 m).
3. La pierre de l'auberge a des joints plus noirs que celle de la photo : c'est l'image du modèle.
4. Les rochers sont plus lisses que sur la photo, sans lichen ni bas mouillé.
5. Le versant de gauche a moins d'arbustes et de sapins proches que la photo : le budget du village est presque plein.

## L'essai de neige

Essayé le 2026-12-30, **non gardé dans le code** : OshOEz décide. Règle générale, sur le seul relief lointain : blanc selon l'altitude et la pente (masque de neige par altitude et pente, bord brisé par un bruit).

| Neige à partir de | Au cadrage de la photo | Lignes qui verraient de la neige |
|---|---|---|
| 1 850 m environ | un liseré sur les plus hautes crêtes : ces sommets n'ont que 1 700 à 2 180 m | 11 |
| 1 600 m environ | crêtes blanches à gauche et à droite, bien visibles, sans le glacier de la photo | 14 |

- **À 1 600 m**, hors Grenoble-Sisteron : surtout Annecy-Grenoble, Gap-Sisteron, Sisteron-Valensole, Nice-Valensole, Toulouse-Carcassonne et Perpignan-Narbonne ; de plus loin, Lyon-Valensole, Toulon-Valensole, Marseille-Manosque, Carcassonne-Narbonne, Montpellier-Avignon, Clermont-Saint-Étienne et Limoges-Clermont.
- Compte fait sur le relief, un point tous les 2 km, neige large de 10° au moins, brume ignorée : aucune image de ces lignes n'a été prise.
- Limite : les carreaux proches de la voie ne blanchissent pas ; un sommet qui passe du lointain au proche perdrait sa neige.
- **Recommandé** (choix de l'agent) : 1 600 m, si OshOEz veut de la neige ; elle serait là en toute saison.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 12 | Sapin d'alpage | un sapin seul sur fond uni | 34 | Vosges, volcan, Corse |
| 4 | Gros bloc arrondi | un bloc seul | 34 | tous les villages au bord de l'eau |

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| 1, 2026-12-30 | première pose : vrais arbres en feuillus, eau trop claire, roche brune, bois tout doré la nuit | relief, dix bâtiments, murs, escaliers, `fir`, premières lumières | non noté |
| 2 | vrais arbres à couronne ronde, champ vert vif derrière, blocs trop hauts, chalet de gauche dans un trou, reflets de nuit épais | `conifers`, `shore`, phare, vitres, buissons et touffes, chalet de gauche à 13,2 m | village 76 972 ; 378 745 et 121 ; vue tournée : 384 639 et 121 |
| 3 | blocs en piliers au pied visible, vagues hachées, pierre crème, herbe nue à gauche | forme `fir` des vrais bois, roche grise, talus du chalet de gauche ouvert, reflets plus fins | village 75 633 |
| 4 | eau encore claire, vitres basses de l'auberge faibles | blocs larges et enfoncés, eau calmée, bois et pierre plus gris, buissons du premier plan, mur du quai prolongé | village 77 422 |
| 5 | sommets sans neige (n° 18) ; pas de reflet des murs dans l'eau | eau plus sombre, vitres basses plus grandes, trois lanternes | village 77 624 ; 377 051 et 119 ; vue tournée : 383 037 et 119 |
| 6, œil neuf | murs en gros blocs réguliers ; sapins lointains en deux morceaux, dont le haut flottait ; rocher tranché ; buissons en boules ; balises sans support ; reflets identiques ; bosse d'eau à droite | `rubble`, forme lointaine de `fir`, rochers plus larges au pied, `scrub` et `hay`, `ropeway` et `mast`, `gleam` brisé, `meadows` | village 77 373 ; 351 736 et 118 ; vue tournée : 360 047 et 118 |
