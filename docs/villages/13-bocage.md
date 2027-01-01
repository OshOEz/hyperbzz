# Le Pont des Haies (13-bocage) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29, photo mesurée le même jour ; plan du village entier composé le 2026-12-31, haltes posées le 2027-01-01 (`referentiel/haltes.json`). Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : aucune ligne construite. L'agent propose la **vallée de l'Argos, à Chazé-sur-Argos**, à 5 km au sud de Segré (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : auberge, tour et maison d'après les pièces ; maison longue, maison d'angle et pont refaits d'après la photo ; `village-bocage-{auberge,tour,maison,maison-longue,maison-angle,pont}.glb`, vus sur leurs quatre côtés. **188 crédits dépensés**
- **Reste à faire** : le regard d'OshOEz sur le plan
- **Dernière comparaison** : le 2027-01-01, par l'agent qui a composé le plan, à la halte `saint-vincent-du-lorouer` (`le-mans-tours`)

## Le village entier

Plan : `referentiel/villages/bocage.json`, facteur 1 (portes de 1,7 à 1,9 m). Choix de l'agent, à valider par OshOEz.

- **Terrain plat** : La rivière est une nappe d'eau plate entre deux rangs de buissons, sous le pont (`village-bocage-pont.glb`, à 0,8, enfoncé de 0,3 m) ; on y monte par des marches, et la rivière s'arrête contre un muret derrière lui. Pas de partie seule (`small`) : le village n'a que trois maisons, posées aux deux bouts. Les arbres plantés sur ses côtés sont partis, pour trois appels de moins.
- **Tour** : balcon allongé, garde-corps abaissé (`replat.mjs balcon`) ; la zone jaune y tient
- **Nuit** : murs dorés par la lumière renvoyée du sol (`light` du style), toits laissés sombres
- **Budget** à `saint-vincent-du-lorouer` (`le-mans-tours`), le 2027-01-01 : au plus 367 478 triangles et 148 appels, pour 450 000 et 150

## Les pièces

| Pièce | Sort | Pourquoi | Crédits |
|---|---|---|---|
| Auberge | servie telle quelle | entière : pignon à deux arches, deux lucarnes | 30 |
| Tour | servie, pied coupé droit | entière, avec son balcon ; le bas de l'image portait un bout de sol | 30 |
| Maison | servie telle quelle | entière, une lucarne et une cheminée | 30 |
| Maison longue et maison d'angle | refaites, les deux sur une seule image | absentes des pièces ; la photo en montre deux de plus, l'une à deux cheminées, l'autre en L | 4 + 30 + 30 |
| Pont | refait depuis la photo | la pièce se perdait dans les berges ; il fallait les deux bouts ouverts | 4 + 30 |
| **Total** | | | **188** |

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles | Poids | Porte |
|---|---|---|---|---|
| `village-bocage-auberge.glb` | 7,21 × 10,00 × 13,28 m | 8 000 | 858 Ko | deux arches ouvertes sur +Z ; fond du porche à z 2,6, façade à z 6,4 |
| `village-bocage-tour.glb` | 6,20 × 15,00 × 7,58 m | 4 998 | 731 Ko | aucune, comme sur la photo |
| `village-bocage-maison.glb` | 7,78 × 7,20 × 5,80 m | 4 000 | 644 Ko | sur +Z, au milieu, 1,9 m |
| `village-bocage-maison-longue.glb` | 8,79 × 6,20 × 5,98 m | 4 000 | 622 Ko | sur +Z, à x −0,3, 1,75 m, volets gris-bleu ouverts |
| `village-bocage-maison-angle.glb` | 8,90 × 6,80 × 8,33 m | 4 000 | 649 Ko | sur +Z, dans le retrait, à x 3,2, 1,9 m |
| `village-bocage-pont.glb` | 14,19 × 4,00 × 3,21 m | 3 000 | 596 Ko | tablier de y 2,6 aux bouts à 3,3 au milieu, passage de 2 m entre les parapets |

Aucun trou vu. Ce qui s'écarte encore de la photo :

| Modèle | Écart | Effet |
|---|---|---|
| Auberge | le mur droit et l'arrière n'ont aucune fenêtre, le fond du porche aucune porte : visibles en vol libre, acceptés par le coordinateur pour les murs arrière | moyen |
| Maison | trois murs sans fenêtre | faible |
| Auberge, tour et maisons | ardoises plus bleues que la photo, éclaircies depuis le presque noir de Meshy | faible |
| Maison longue et maison d'angle | pierre plus jaune que celle des trois autres : `tint` | moyen |
| Pont | un bout du parapet arrière est plus bas de 1 m, sur 1 m de long, côté +X : le cacher par un buisson ou un muret | faible |

**Le replat de la tour** (où l'abeille se pose en arrivant) : le **balcon de pierre**, plat et vide, à **y 8,9**. Il avance sur un seul côté, **+Z**, vers la droite de la façade.

- Place libre : **1,1 m de profondeur** (z 2,2 à 3,3) sur **3 m de large** (x −0,5 à 2,5), derrière un parapet qui monte à y 10,3. Le balcon a été étiré de 20 % vers l'avant pour l'obtenir (`replat.mjs`).
- Point proposé : **[1,0 ; 8,9 ; 2,8]** dans le repère du modèle. Le bord du toit passe au-dessus, à y 11,7, jusqu'à z 2,4 : arriver par l'avant.
- Si la tour prend l'échelle de la photo (1,2, voir « Le plan »), le balcon passe à y 10,7 et à 1,3 m de profondeur.

## Le lieu

Ce que la photo exige : une petite rivière lente dans une plaine presque plate ; des prés et des champs clos de haies jusqu'à l'horizon ; aucune montagne. Mesuré sur les altitudes, les rivières et les bâtiments de l'IGN :

| | **L'Argos, Chazé-sur-Argos** | Ruisseau d'Anthaise, Segré | L'Oudon, à l'est de Segré |
|---|---|---|---|
| Point (Lambert-93) | (409 627 ; 6 734 670), soit −0,8694 E ; 47,6484 N | (410 702 ; 6 737 747), soit −0,8571 E ; 47,6765 N | (414 791 ; 6 737 870), soit −0,8027 E ; 47,6794 N |
| Eau | la rivière passe au point même | un ruisseau de moins de 5 m | rivière de 15 à 50 m, trop large |
| Sol à 100 m | 26 à 30 m | 29 à 34 m | 20 à 23 m |
| Sol à 1 000 m | 29 à 55 m | 25 à 61 m | 21 à 65 m |
| Bâtiment le plus proche | 398 m | 399 m | 77 m |

- **L'Argos, recommandé** (choix de l'agent, à valider) : plat, une vraie rivière, personne à moins de 398 m. Le pays est celui de l'ardoise. Il est près de la ligne Rennes–Angers, à construire.
- **Ce qui gêne** : l'IGN classe l'Argos entre 15 et 50 m de large ; l'eau de la photo en fait 8 à 9 m. Il faudra resserrer les berges autour du pont.
- **Non mesuré** : les haies réelles autour du point. L'autre proposition, Asnières-sur-Vègre, est loin des lignes prévues et n'a pas été mesurée.

## L'organisation

Lu sur la photo, à compléter par l'Architecte. Quatre routes de terre claire se croisent au milieu, **juste derrière le pont**. L'auberge tient l'angle gauche, sa cour pavée devant ses arches ; la tour, l'angle du fond, dans son clos de pierre et de haies. La maison longue borde la route de droite, la maison d'angle est derrière elle, près de l'eau. La dernière
maison est seule au premier plan, à gauche, dans son jardin muré. La rivière vient du fond à droite, passe derrière les maisons, puis sous le pont et file vers l'appareil.

**Caché** : le trajet de la rivière entre le fond et le pont, le pied de la maison d'angle, l'arrière de tout.

## Le plan

- **Relevé** : `docs/villages/releves/13-bocage.json` ; depuis `explorations/e6-atelier` : `node plan.mjs ../../docs/villages/releves/13-bocage.json ../../fabrique/bruts/plans/13-bocage`
- **Erreur** : 8,4 px sur les repères, 11,8 px en médiane sur les contrôles ; cinq points entre 17 et 25 px : la cheminée arrière de l'auberge (25) et quatre sur la maison de devant
- **Cadrage de la photo** (`--place`) : `-2.2,45.9,16.4,-2.8,17.3`, champ 41,8°
- **Horizon** : celui de la plaine se voit, à 80 px ; le calcul le met à 81
- **Niveau 0** : le carrefour. **L'eau est à −2,6 m**, pour que le tablier du pont rejoigne la route
- Les bâtiments vont à 33 m du centre

| Bâtiment | Place [droite ; devant] | Sol (`up`) | Angle | Taille du modèle | Taille sur la photo | Hauteur du plan |
|---|---|---|---|---|---|---|
| auberge | [−20,4 ; −10,8] | 0 | 50° | 7,2 × 10 × 13,3 | 8,5 × 12,7 × 20,8 | 13,1 |
| tour | [5,3 ; −13,7] | 0 | 42° | 6,2 × 15 × 7,6 | 7,8 × 18 × 9,7 | 18,5 |
| maison | [−17 ; 16,9] | 0 | 48° | 7,8 × 7,2 × 5,8 | 6,2 × 6,7 × 6,1 | 6,7 |
| maison longue | [14,9 ; 7,4] | 0 | −56° | 8,8 × 6,2 × 6 | 6,8 × 5,9 × 5,9 | 5,6 |
| maison d'angle | [27,3 ; −3,1] | 0 | −51° | 8,9 × 6,8 × 8,3 | 5,3 × 6 × 6 | 5 |
| pont | [−1,9 ; 7,9] | −2,6 | 29° | 14,2 × 4 × 3,2 | 13,9 × 3,8 × 3,5 | 4 |

**Ce qui ne passe pas**, pour l'Architecte :

| Constat | Arrangement proposé |
|---|---|
| L'auberge est 1,3 fois plus grande sur la photo, surtout en longueur | `scale` à trois nombres, [1,2 ; 1,25 ; 1,45] ; vérifier l'étirement des fenêtres du côté |
| La tour est 1,2 fois plus grande sur la photo | `scale` 1,2 : elle n'a pas de porte, et son balcon y gagne |
| La maison d'angle tombe à 0,73 | `scale` 0,85 au moins, porte de 1,6 m, un peu plus loin vers la rivière |
| Le pont n'a que 2 m de passage | c'est la photo ; suffisant pour une abeille |

## Les matières

Relevées sur la photo de jour par `plan.mjs`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Ardoises de l'auberge | `#484e58`, `#2a2d35`, `#c4b49e` | petites ardoises gris-bleu, rangs nets, faîtage de terre cuite | un peu plus bleues |
| Ardoises de la maison de devant, soleil | `#707076`, `#47464c`, `#9c9996` | les mêmes, au soleil | un peu plus bleues |
| Toit de la tour | `#3f485a`, `#283142`, `#5c6676` | les mêmes | proche |
| Murs de la tour, gauche et droite | `#44484c` et `#807d7c` | grandes ardoises posées en assises, chaînes d'angle de pierre blonde | recolorés, proches |
| Pierre, façade au soleil | `#f6e3c8`, `#eacfac`, `#fcf0da` | calcaire crème en moellons équarris, joints clairs | proche sur l'auberge, la tour et la maison |
| Pierre, ombre | `#b7a586`, `#a28b66`, `#c4b499` | la même | plus jaune sur la maison longue et celle d'angle |
| Pont | `#dbc09a`, `#bc9869`, `#f3e2c4` | pierre plus rousse, claveaux larges, mousse au ras de l'eau | proche |
| Volets | `#707376`, `#504f4c`, `#85827a` | bois peint gris-bleu | proche |
| Route | `#c5ae94` à `#cab594` | terre blanche tassée, gravillon, deux traces | — |
| Pavés de la cour | `#dfcbb6`, `#cfb8a1`, `#e9d9c5` | petits pavés clairs, joints herbeux | — |
| Haies taillées | `#24300f`, `#050c02` | charmille dense, dessus plat et plus clair | — |
| Herbe, premier plan et prés | `#898e26` et `#a4a649` | herbe rase et drue, fleurs blanches éparses | — |
| Rivière | `#797661`, `#58594c`, `#989375` | eau peu profonde, fond brun-vert visible, rides | — |

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à deux arches et toit d'ardoise | gauche du centre | jour | absent | fort | réutiliser | modèle `auberge` | non | à faire |
| 2 | Tour d'ardoise à balcon | centre | jour | absent | fort | réutiliser | modèle `tour` | non | à faire |
| 3 | Pont de pierre à trois arches | bas, au centre | jour | absent | fort | réutiliser | modèle `pont`, posé dans l'eau | non | à faire |
| 4 | Maison à lucarne | premier plan, à gauche | jour | absent | fort | réutiliser | modèle `maison` | non | à faire |
| 5 | Maison longue à deux cheminées, volets gris-bleu | droite | jour | absent | fort | réutiliser | modèle `maison-longue` | non | à faire |
| 6 | Maison d'angle, en L | bord droit | jour | absent | moyen | réutiliser | modèle `maison-angle` | non | à faire |
| 7 | Quatre routes de terre claire et leur carrefour | partout | jour | absent | fort | réutiliser | genre `path`, 3 à 4 m, tracés dans le relevé | non | à faire |
| 8 | Cour pavée en éventail | devant les arches | jour | absent | fort | réutiliser | genre `yard`, contour dans le relevé | non | à faire |
| 9 | Rivière peu profonde, rides, galets au bord | bas, et haut droite | jour | partiel : l'eau du moteur | fort | code | relief creusé de 2,6 m, 8 à 9 m de large ; matériau `water`, fond brun-vert | oui | à faire |
| 10 | Haies taillées, hautes et denses, le long des routes | partout | jour | absent | fort | réutiliser | genre `hedge`, 1,1 à 1,9 m, six tracés dans le relevé | oui | à faire |
| 11 | Murets de pierre sèche : clos de la tour, jardin de l'auberge, jardin de devant | partout | jour | absent | fort | réutiliser | genre `wall`, 1 à 1,4 m, tracés dans le relevé | non | à faire |
| 12 | Buissons touffus sur les deux berges, herbes et fleurs blanches | le long de la rivière | jour | absent | fort | réutiliser | genre `bush`, 1,5 à 4 m, une trentaine, plus des touffes | oui | à faire |
| 13 | Aubépines en fleur, blanches | derrière l'auberge, au bord de l'eau | jour | absent | fort | réutiliser | genre `shrub`, 3 à 4 m, teinte blanche, sept | non | à faire |
| 14 | Grands arbres ronds | derrière l'auberge et la tour | jour | partiel : la vraie végétation | fort | réutiliser | arbres du moteur, 7 à 12 m, une dizaine | non | à faire |
| 15 | Peupliers fins et hauts | haut, au centre et à droite | jour | absent | moyen | réutiliser | genre `cypress` teinté vert clair, 15 à 20 m, quatre, à 100 m ou plus | non | à faire |
| 16 | Prés, champs dorés et labours clos de haies, jusqu'à l'horizon | tout le fond | jour | partiel : la vraie campagne | fort | code | parcelles du moteur, teintes alternées, haies sombres sur leurs bords | oui | à faire |
| 17 | Jardin fleuri de blanc de la maison de devant, plates-bandes de l'auberge | gauche | jour | absent | moyen | réutiliser | genre `bed` et `bush` à fleurs | non | à faire |
| 18 | Potager et fleurs de la maison longue | droite | jour | absent | moyen | réutiliser | genre `bed`, rangs | non | à faire |
| 19 | Barrières et portillons de bois | cinq, au bord des routes | jour | absent | moyen | réutiliser | genre `fence`, 1 à 1,2 m | non | à faire |
| 20 | Bacs plantés au pied des piliers | auberge | jour | absent | faible | réutiliser | genre `pot`, quatre | non | à faire |
| 21 | Rosiers grimpants | mur de la maison longue | jour | absent | faible | réutiliser | genre `vine` | non | à faire |
| 22 | Village aux toits pointus | loin, à droite | jour et nuit | absent | faible | réutiliser | modèle `maison`, cinq à 400 m ; quelques points dorés la nuit | non | à faire |
| 23 | Fenêtres allumées partout | tous les bâtiments | nuit | absent | fort | réutiliser | `pane` | non | à faire |
| 24 | Arches de l'auberge dorées, lumière sur les pavés | auberge | nuit | absent | fort | réutiliser | `lit` au fond du porche (z 2,6), deux `bulbs`, `spill` | non | à faire |
| 25 | Tour éclairée d'en bas, chaînes d'angle dorées | tour | nuit | absent | fort | réutiliser | quatre `lamp` au pied, halo `glow` ; balcon éclairé | non | à faire |
| 26 | Dessous des trois arches du pont éclairé, longs reflets dorés sur l'eau | pont | nuit | absent | fort | code | trois `bulbs` sous les arches, à y 1 ; le reflet de nuit du moteur | non | à faire |
| 27 | Une vingtaine de lampes basses au bord des routes | partout | nuit | absent | fort | réutiliser | genre `lamp`, 0,6 m ; huit places dans le relevé | non | à faire |
| 28 | Lampes au sol contre les façades | maisons, jardin de l'auberge | nuit | absent | moyen | réutiliser | genre `lamp` et `spill` vers le mur | non | à faire |

## Les places

À écrire par l'Architecte, avec le relief. Les places mesurables sont déjà dans le plan calculé depuis le relevé.

## Plus tard, par Meshy

Rien d'indispensable.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| — | rien n'est posé | — | 27 998 triangles prévus |
