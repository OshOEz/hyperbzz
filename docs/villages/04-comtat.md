# L'Enclos du Mistral (04-comtat) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites, plan de l'Architecte fait le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, champ de melons de Bédarrides (853 463 ; 6 327 912), km 200,2, façade 217°, regard 37° ; **choix de l'agent**, d'après [lieux.md](lieux.md). Voir « Le lieu »
- **Bâtiments** (pièce, modèle, crédits) : Auberge de l'Enclos, d'après la pièce ; trois maisons, la Tour de la Porte et le tronçon de rempart faits d'après la photo ; `village-comtat-{auberge,maison-basse,maison-haute,maison-rose,tour,rempart}.glb`, vus sur leurs quatre côtés. 208 crédits dépensés ; `maison-pignon` attend sa 3D
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes de jour et de nuit, bords mesurés au pixel (images de 1 024 px). Aucune n'est coupée : les bords droits sont de vrais angles de mur.

| Pièce | Bord droit, à gauche et à droite | Face à la photo | Image retenue | Crédits |
|---|---|---|---|---|
| 01 Auberge de l'Enclos | 8 %, 17 % | la même : trois arches, trois volets, deux jours, contreforts, cour | la pièce | 30 |
| 02 Tour de la Porte | 46 %, 43 % : les arêtes du fût | porte absente, une seule meurtrière, fût deux fois trop mince, ni base évasée ni plateforme | refaite deux fois, `tour-opaque.png` | 8 + 30 |
| 03 Maison maraîchère | 54 %, 56 % : les angles des murs | un seul étage et un toit à quatre pans ; la maison rose de la photo a deux étages et un pignon | refaite, `maison-rose-opaque.png` | 4 + 30 |
| 04 Tronçon de rempart | 75 %, 55 % : le bout du mur, voulu | tour presque droite et crénelée, deux niches carrées ; sur la photo la tour est un cône tronqué sans créneaux et le mur est nu | refaite, `rempart-opaque.png` | 4 + 30 |
| Maison haute, en pierre, deux étages | — | la photo en montre quatre | faite, `maison-haute-opaque.png` | 4 + 30 |
| Maison basse, en pierre, un étage | — | la photo en montre sept ou huit | faite, `maison-basse-opaque.png` | 4 + 30 |
| Maison basse à pignon | — | six des sept maisons basses en ont un ; une seule cheminée, comme sur la plupart | faite, `maison-pignon-opaque.png` ; pas encore de modèle | 4, et 30 à venir |
| **Total** | | | | **208 dépensés**, 30 à venir |

Les images sont refaites avec `image_to_image`, modèle `nano-banana-3` (4 crédits au lieu de 12), depuis la photo recadrée. La première tour sortait trop trapue (1,6 fois sa largeur au lieu de 2). Le détourage avait rendu un mur et un volet de la maison rose
à moitié transparents ; leur couleur a été remise par calcul.

### Les modèles

| Modèle | Largeur × hauteur × profondeur | Triangles (limite) | Poids | Porte |
|---|---|---|---|---|
| `village-comtat-auberge.glb` | 13,59 × 6,00 × 11,90 m | 8 000 (8 000) | 877 Ko | arches de 2,1 m |
| `village-comtat-maison-basse.glb` | 8,30 × 4,00 × 4,52 m | 2 000 (2 000) | 590 Ko | 1,75 m |
| `village-comtat-maison-haute.glb` | 10,28 × 7,00 × 5,88 m | 1 992 (2 000) | 467 Ko | 1,6 m |
| `village-comtat-maison-rose.glb` | 8,54 × 6,90 × 9,64 m | 1 998 (2 000) | 467 Ko | 1,6 m |
| `village-comtat-tour.glb` | 3,43 × 9,70 × 3,47 m, plateforme comprise | 4 000 (4 000) | 658 Ko | 1,9 m |
| `village-comtat-rempart.glb` | 12,25 × 4,60 × 3,20 m | 3 000 (3 000) | 495 Ko | aucune |

Les façades regardent +Z : les arches de l'auberge, le long mur à porte des deux maisons de pierre, le pignon à porte de la maison rose, la porte de la tour, la face extérieure du rempart (tour ronde à gauche). Les hauteurs comptent les cheminées. Ce qui s'écarte encore de la photo :

- **Auberge** : rien de visible. Fond des arches à z 3,6 à 4,1, façade à z 5,4. Le dos et le côté gauche, que la photo ne montre pas, ont des volets.
- **Maison basse** : pierres plus grosses et plus rondes que sur la photo. Dos et côté droit sans ouverture. Faible.
- **Maison haute** : les tuiles ocre et mêlées de l'image sont devenues brunes et régulières ; la seconde cheminée est un pan de mur mal formé ; le chapeau de la première flotte de quelques centimètres. Dos et pignon droit : des fenêtres peintes, sans relief,
  à tourner vers le rempart. Moyen.
- **Maison rose** : même toit trop brun, chapeau de cheminée à peine décollé. Faible.
- **Tour** : les quatre faces sont bonnes, une meurtrière en haut de chacune, la porte sur une seule. Pierre plus brune que sur la photo. Le bord de la plateforme est à 9,7 m : le mât du n° 3 part de là. Faible.
- **Rempart** : la tour ronde va de x −6,1 à −3 et avance jusqu'à z 1,6 ; la face du mur est à z −0,3, son bout droit, plat, à x 6,1. Assises plus grosses et plus brunes que sur la photo. Le dos a un chemin de ronde, et la moitié de la tour ronde y dépasse. Faible.
- Les maisons sont creuses : une porte ou une fenêtre ouverte laisse voir le mur du fond (maison haute, porte à x 2,4 et fenêtre à x −1). Un `lit` derrière chacune les ferme.

## Le lieu

**Retenu, choix de l'agent : un champ de melons à Bédarrides**, (853 463 ; 6 327 912) en Lambert-93, km 200,2 de `lyon-valensole`, façade au sud-ouest (217°), regard au nord-est (37°). La halte d'Entraigues recule de 203,6 à 200,2. Mesuré dans [lieux.md](lieux.md) : vrai champ de
melons de 6,4 ha qui couvre les 45 m et 39 % du champ de la photo ; dénivelé de 0,1 m dans 45 m ; aucun bâtiment à moins de 169 m ; le Ventoux à droite, à 33 km et 3° de haut (sur la photo, la barre claire monte à 2,5°).

**Ce que la photo exige et que ce lieu n'a pas**, à faire en code puisque la photo gagne :

- **la grande eau** du fond à gauche : au-delà de 1 km, de 27° à 33° à gauche de l'axe de la vue, et plus loin encore vers la gauche ;
- **la butte isolée** devant cette eau, à 25° à gauche, à 900 m ou plus ;
- **le piton de rochers blancs**, de 28° à 34° à droite, à 450 m au moins ; à cette distance il n'a que 20 m de haut, pas les 60 à 100 m de la ligne 40 ;
- **les neuf pins couchés** et la route de terre ; le mistral vient du nord-nord-ouest, il pousse donc bien vers la droite de cette vue ;
- **la place** : la photo demande un sol plat de 82 m de large et 112 m de profondeur, plus les rangs de devant, au-delà des 45 m mesurés ; à vérifier sur les carreaux. La voie passe à 545 m : la ligne est à courber.

### Ce que la photo exige

1. **Une plaine agricole plate et ouverte**, sans ville au pied, sur 70 m au moins autour du centre et des champs jusqu'à l'horizon. Le village est au sol : aucun dénivelé visible entre la porte et le rempart du fond.
2. **Une vue en plongée**, d'une quinzaine de mètres de haut, depuis l'avant.
3. **Au fond, une barre de montagnes** claires et ravinées à droite du centre, une longue croupe bleue et douce à gauche.
4. **À droite, à mi-distance, un piton de rochers blancs.**
5. **À gauche, très loin, une grande eau plate** derrière une butte isolée.
6. **Le vent** : les arbres penchent tous vers la droite. Le mistral vient du nord-nord-ouest : si l'on veut qu'il souffle dans le bon sens, la photo regarde vers l'**est** et la façade du village vers l'ouest. Depuis Orange ou Avignon, l'est est aussi le côté du
   Ventoux et des Dentelles de Montmirail (de mémoire, pas mesuré).

## L'organisation

**Ce que la photo montre**

- L'enceinte commande tout : un ovale fermé, vu de haut. Devant, une grande courbe claire de huit tours rondes, d'un bord à l'autre ; rien du village n'en dépasse, sauf les toits et deux tours.
- La Tour de la Porte, au premier plan à droite, est le point le plus haut de l'image de près ; elle est **dans** le mur et cache la moitié de l'angle droit du village.
- L'auberge est le plus gros volume, au milieu, un angle vers nous : arches vers l'avant gauche, façade de fenêtres vers l'avant droit.
- La cour dallée est le seul grand vide : en éventail devant les arches, du pied de l'auberge au rempart. Quatre étals la bordent en arc.
- Les maisons suivent la courbe du rempart : six à gauche, trois au fond, deux à droite, et deux contre le rempart de devant, dont une près de la porte.
- La seconde tour est seule au milieu des maisons de gauche ; elle répond à la première, plus loin et plus fine.
- Les rangs de melons fuient vers la droite et s'arrêtent au chemin qui suit le pied du mur ; la route, elle, file de la porte vers l'avant droit. Les deux se croisent en coin.

**Les liaisons**

- Le mur touche la Tour de la Porte au milieu de son flanc gauche et au ras de son angle droit : la porte avance de 2 m devant lui.
- L'auberge et la maison basse de la cour laissent entre elles une ruelle vers la seconde tour ; l'auberge et la maison de la porte, un passage vers la droite.
- La maison de devant cache le bout gauche de la cour ; la tour ronde T5 cache son mur.
- Le chemin du pied du mur fait le tour, rejoint la route au pied de la porte, à droite, et envoie une branche entre les rangs et le mur de lierre.

**Ce que la photo cache, et qui est supposé** : le pied du rempart sur tout le fond et les côtés (seule sa crête se voit) ; le pied de huit maisons sur treize et de la seconde tour ; le dos de l'auberge ; ce qui est entre l'auberge et le rempart du fond ;
le bout des rangs de gauche, derrière les feuilles floues.

## Le plan

- **Relevé** : `docs/villages/releves/04-comtat.json`. Depuis `explorations/e6-atelier` :
  `node plan.mjs ../../docs/villages/releves/04-comtat.json ../../fabrique/bruts/plans/04-comtat`
- **Erreur** : repères 4,6 px ; contrôles 10,2 px, médiane 5,9. Trois points dépassent 15 px, bien lus et laissés : le bout droit du toit de la maison du fond (28,9, son pan droit descend plus bas que celui du modèle), l'arête du toit de
  l'auberge (15,7), l'angle du haut de la Tour de la Porte (15,5 : la photo garde ses murs verticaux).
- **Cadrage de la photo** (`--place`) : `2.3,76.8,15.5,1.7,13.7`, champ 41,8°, celui du jeu.
- **Horizon, choix de l'Architecte.** Il se lit à 155 px (l'eau du fond finit à 163). Avec cette valeur, l'outil le retrouve à 203 : repères à 4,2 px, mais œil à 12 m, montagnes du jeu 48 px trop bas, et un rempart du fond à plus de 200 m de l'appareil. Le relevé porte donc
  `"horizon": 20`, **une consigne et non une lecture** : l'outil retrouve alors 156,7, au bon endroit, pour 0,4 px d'erreur de plus. L'autre issue, `fov` 30, donne 155,7 et 3,4 px, mais étire le village de 25 m et la photo n'y couvre que 70 % de la largeur du jeu.
- **`[0 ; 0]`** est au milieu du mur gauche de l'auberge, à son pied ; l'ovale, lui, est centré sur [−2 ; −12]. Tailles en largeur × hauteur × profondeur, en mètres.

| Bâtiment | Place [droite ; devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|
| Auberge | [6,8 ; 5,3] | −34° | 13,6 × 6 × 11,9 | 19,8 × 7,3 × 14,7 | 7,7 (`scale` 1,28) | angle avant droit sûr ; un quart plus large que le modèle |
| Tour de la Porte | [14,5 ; 39,7] | 26° | 3,4 × 9,7 × 3,4 | 4 × 11,4 × 3,9 | 11,2 (`scale` 1,15) | porte vers la route ; porte de 2,2 m |
| Seconde tour (`tour`) | [−16 ; −18,8] | 49° | 3,4 × 9,7 × 3,4 | 4 × 15,1 × 4,2 | 12,5 (`scale` 1,29) | un modèle de plus de la première, 12 % plus haute ; pied caché : distance peu sûre |
| Maison rose | [−16,7 ; 20,2] | 49° | 8,5 × 6,9 × 9,6 | 6 × 5,8 × 8,4 | 5,5 (`scale` 0,81) | pignon à porte vers la cour ; petite : porte de 1,3 m |
| Maison basse de la cour (`maison-basse`) | [−11,7 ; 2,1] | 49° | 8,3 × 4 × 4,5 | 9,1 × 4,5 × 5,3 | 4,5 (`scale` 1,13) | la seule qui ait tous ses repères ; ressemble |
| Maison haute à l’auvent (`maison-haute`) | [−22,3 ; −8,9] | 50° | 10,3 × 7 × 5,9 | 9,8 × 6,5 × 5,8 | 6,7 (`scale` 0,96) | ressemble : auvent à gauche, deux portes à droite |
| Maison haute au toit vert (`maison-haute`) | [−32,7 ; −8,2] | −45° | 10,3 × 7 × 5,9 | 8,7 × 6 × 5,2 | 6,1 (`scale` 0,87) | pied caché : distance peu sûre ; pignon vers nous à droite |
| Maison haute près de la seconde tour (`maison-haute`) | [−9,8 ; −21] | 46° | 10,3 × 7 × 5,9 | 8 × 5,9 × 5,3 | 5,9 (`scale` 0,85) | pied caché : distance peu sûre |
| Maison haute du fond (`maison-haute`) | [−7,1 ; −39,7] | −57° | 10,3 × 7 × 5,9 | 10,7 × 7,3 × 6,3 | 7,3 (`scale` 1,05) | pied caché : distance peu sûre ; pan droit plus long que le gauche |
| Maison derrière l’auberge (`maison-haute`) | [8,7 ; −23,5] | −64° | 10,3 × 7 × 5,9 | 9,9 × 7 × 6,7 | 7,2 (`scale` 1,04) | pied caché : distance peu sûre ; la fiche la comptait basse : en `maison-basse` il fallait 1,4 fois sa taille |
| Maison basse de gauche (`maison-basse`) | [−31,7 ; 9,2] | 55° | 8,3 × 4 × 4,5 | 6,4 × 4,3 × 5 | 3,9 (`scale` 0,98) | pignon à petite fenêtre sur la photo, quatre pans sur le modèle |
| Maison de devant, contre le rempart (`maison-basse`) | [−3,2 ; 30,9] | 62° | 8,3 × 4 × 4,5 | 5,5 × 3,5 × 5,3 | 3,5 (`scale` 0,89) | pied caché : distance peu sûre ; pignon sur la photo |
| Maison basse de l’est (`maison-basse`) | [24,7 ; −30,7] | −74° | 8,3 × 4 × 4,5 | 7,8 × 3,9 × 4,3 | 3,8 (`scale` 0,96) | pied caché : distance peu sûre |
| Maison de la porte (`maison-basse`) | [16,6 ; 21,5] | 54° | 8,3 × 4 × 4,5 | 8,6 × 3,9 × 5,1 | 4,2 (`scale` 1,04) | pied vu près de la remise ; pignon sur la photo |
| Maison basse de droite, devant (`maison-basse`) | [28,5 ; 17,7] | −75° | 8,3 × 4 × 4,5 | 6,1 × 3,3 × 4,4 | 3,4 (`scale` 0,85) | pied caché : distance peu sûre |
| Maison basse de droite, au toit vert (`maison-basse`) | [32,7 ; 4,9] | −70° | 8,3 × 4 × 4,5 | 8,3 × 4 × 4,5 | 4 (`scale` 1,01) | pied caché : distance peu sûre |

Treize maisons, donc : cinq hautes, sept basses, la rose ; plus l'annexe de la maison de gauche et les petits toits du n° 64.

### L'enceinte

**Un ovale fermé de 82 m de large et 112 m de profondeur, 298 m de tour, une seule porte.** Les 90 m de devant sont vus en entier ; du reste, on ne voit que la crête. Hauteur mesurée en onze endroits du mur de devant, à 0,3 m près : **5 m au sommet des merlons, 4,45 m dans les créneaux** ; les
tours rondes, **5,35 m**. Épaisseur supposée : 1,2 m, celle du modèle à cette échelle.

| Partie | Sûr ? | Tracé [droite ; devant], dans le sens de la photo |
|---|---|---|
| Devant, de T1 à la porte, 63 m | **vu**, pied et crête | T1 [−38,9 ; 12] · T2 [−33,4 ; 19,9] · T3 [−24,8 ; 28,3] · T4 [−12,6 ; 37,8] · T5 [−3,1 ; 41,9] · T6 [9,2 ; 41,3] · Tour de la Porte, flanc gauche [13 ; 41,4] |
| Droite, de la porte à T8, 26 m | **vu** | flanc droit [17,8 ; 38,8] · décrochement de 0,3 m [21,2 ; 37] · T7 [30,4 ; 30,7] · T8 [37,1 ; 21,7] |
| Côté droit, de T8 à T12, 50 m | crête vue, pied **supposé** | T13 [36,7 ; 11,4] · [37,7 ; −3,9] · [35,1 ; −16,5] · T12 [29,4 ; −26,6] |
| Fond, de T12 à T10, 98 m | crête vue, pied **supposé** ; 25 m cachés par la seconde tour, les toits et les arbres | [25,9 ; −33,7] · [18,4 ; −54,1] · T11 [5,8 ; −68,2] · [−16,2 ; −66,6] · [−27,6 ; −55,6] · T10 [−33,9 ; −46,1] |
| Côté gauche, de T10 à T1, 60 m | crête et haut du dos vus, pied **supposé** | [−40,3 ; −28,9] · T9 [−41,1 ; −13,7] · [−41,1 ; −1,5] · T1 |

- **Tours rondes T1 à T8**, devant : cône tronqué de 3,4 m au pied et 2,4 m en haut, sans créneaux, bord lisse de 0,3 m, creuses ; elles dépassent le mur de 0,4 m et avancent de 1,8 m. T6 est plus mince (2,3 m au pied). Il y en a **huit** et non sept.
- **Tours du fond** : T9, T10, T11, T12 carrées, 3 m de côté, 5,3 à 5,9 m ; T13 ronde, 6,1 m. Quatre ressauts étroits, au ras des merlons : [−41,1 ; −1,5], [−7,6 ; −68,2], [22,3 ; −44,9], [37,2 ; −6,1].
- **Merlons**, comptés devant : 0,9 m de large, 0,55 de haut, un tous les 1,4 m : six entre T2 et T3, sept entre T3 et T4, six entre T4 et T5, sept entre T5 et T6, deux de T6 à la porte, huit de la porte à T7. Au fond, la photo les dessine presque deux fois plus grands.
- **Du dedans** (côtés gauche et droit) : une corniche claire de 0,3 m sous les créneaux ; aucun escalier visible.
- **Porte** : une seule, sous la Tour de la Porte, 1,2 × 2,2 m, un battant de bois, tournée vers l'avant droit (26°). Si une seconde existe, la photo la cache.

**Le modèle `rempart` pour ce qui est vu**, à 1,17 en hauteur et en profondeur (tour de 5,36 m) ; la largeur suit la travée. Son angle est celui d'une pièce ; la tour est à gauche. Le reste, de T8 à T1 par le fond, en code.

| Travée | Place | Angle | `scale` |
|---|---|---|---|
| T1 à T2 | [−36,7 ; 15,1] | −55° | [0,83 ; 1,17 ; 1,17] |
| T2 à T3 | [−30 ; 23,2] | −45° | [1,06 ; 1,17 ; 1,17] |
| T3 à T4 | [−19,9 ; 32,1] | −38° | [1,38 ; 1,17 ; 1,17] : la tour s'élargit ; ou 1,1 et 3 m de mur en code |
| T4 à T5 | [−8,9 ; 39,4] | −23° | [0,91 ; 1,17 ; 1,17] |
| T5 à T6 | [1,8 ; 41,7] | 3° | [1,08 ; 1,17 ; 1,17] |
| T7 à T8 | [33 ; 27,1] | 54° | [0,98 ; 1,17 ; 1,17] |
| T6 à la porte (3,8 m), porte à T7 (15 m) | en code : le modèle a toujours sa tour | | |

### Le relief

Aucun étage : ni terrasse, ni marche, ni mur de soutènement dans l'enceinte ; toutes les pièces sont à 0, et la plaine aussi. Un seul écart : **le mur couvert de lierre qui borde la route à gauche a son pied 0,7 m plus bas qu'elle**. La route part de la porte à 0 et reste
plate. À faire : un fossé en pente douce, de 0 au bord du chemin (n° 29) à −0,7 au pied du mur, sur 3 m de large, de [14,5 ; 42,8] à [22,3 ; 50,5] et au-delà. Aucun remblai : c'est le terrain de gauche qui descend. À droite, la route et l'herbe sont au même niveau.

**Le couloir de lumière** (n° 4). L'ampoule est à 12,5 m du sol, au-dessus du milieu de la Tour de la Porte, donc un mât de 1,1 m sur la plateforme. Les points se serrent vers le coin haut droit : la file fuit dans cette direction, 31° à droite de l'axe de la vue, en montant
de 6° au moins. Sa longueur ne se mesure pas.

### Ce qui ne passe pas

Propositions de l'Architecte, choix de l'agent ; les chiffres du plan ne sont pas changés.

| Constat | Arrangement proposé |
|---|---|
| **Hors du cercle de 17 m** : les bâtiments vont à 46 m, le rempart à 69 m | Pas de `shrink` : 0,37 donnerait des portes de 0,5 m. Le sol modelé doit être un ovale de 95 × 125 m centré sur [−2 ; −12], puis le champ de melons jusqu'à l'appareil photo, à [2,3 ; 76,8], et au-delà. La photo gagne |
| **Le rempart du fond est loin** : à hauteur égale, sa crête le met à [5,8 ; −68,2], 15 m derrière la dernière maison ; ses merlons, eux, sont dessinés deux fois trop grands pour cette distance | Le rapprocher en le montant peu à peu jusqu'à 6 m, sur les mêmes lignes de vue : [25,9 ; −33,7 ; 4,97] [22,1 ; −43,4 ; 5,1] [17,6 ; −47,5 ; 5,5] [12,4 ; −48 ; 6] [5,4 ; −54 ; 6] [−0,3 ; −54 ; 6] [−6,6 ; −54 ; 6] [−14,4 ; −52,5 ; 6] [−17,3 ; −49,4 ; 5,9] [−26,1 ; −48,9 ; 5,5] [−29,3 ; −48,6 ; 5,2] [−33,9 ; −46,1 ; 4,97]. 14 m de profondeur et 18 m de mur en moins, image inchangée. Merlons de 1,2 m là-bas |
| **Portes sous 1,6 m** : maison rose 1,3 m ; hautes 1,36 (près de la tour), 1,39 (verte), 1,54 (auvent) ; basses 1,49 (droite), 1,56 (devant) | Garder l'angle vu et agrandir : rose à 1 en [−17,8 ; 20,2] ; verte à 1 en [−32,9 ; −8,9] ; auvent à 1 en [−22,3 ; −9,1] ; droite à 0,92 en [28,6 ; 17,4] ; devant à 0,92 en [−3,3 ; 31]. La rose paraîtra 23 % plus grande : le plus gros écart. La maison près de la tour : ligne suivante. La verte serait à 0,3 m de celle à l'auvent : la mettre 1 m plus à gauche |
| **Portes au-dessus de 1,9 m** : Tour de la Porte 2,2 m ; maison basse de la cour 2 m | Laisser : c'est la porte du village, et le mur est à la même échelle |
| **Seconde tour et maison voisine se traversent** de 0,1 m | Avancer la tour sur sa ligne de vue, image inchangée : [−15,1 ; −14], `scale` 1,23, 11,9 m. La maison voisine passe alors à 1, porte de 1,6 m, en [−9,6 ; −21,8] : 2,8 m entre elles, et 1,4 m avec la maison à l'auvent |
| **La maison de l'est touche le rempart**, supposé, à [24,7 ; −30,7] | L'avancer sur sa ligne de vue : [23,6 ; −25,3], `scale` 0,91, porte de 1,6 m |
| **Le pignon droit de `maison-haute` a des fenêtres peintes**, à tourner vers le rempart selon la fiche ; trois maisons sur cinq (verte, fond, derrière l'auberge) le montrent à l'appareil | Le garder : elles sont à 92 m et plus. Si l'abeille s'en approche, deux genres `window` à volets par pignon |
| **`maison-basse` a un toit à quatre pans** ; six maisons sur sept ont un pignon sur la photo | Celles de devant, de gauche et de la porte se voient de près : c'est la pièce à refaire en premier (« Plus tard, par Meshy »). Les autres : laisser |
| **Le toit bas ocre du n° 21 n'est pas une treille** : on y voit des rangs de tuiles, avec des plantes au bord | Un `annex` de tuiles ocre de 4,5 × 2,5 m, à 1,8 m de haut |
| **Décision écrite** : `sites.json` place à Entraigues une auberge et sept maisons, 18 m sous le tube, avec un mât (`ride`) ; la photo a une enceinte, deux tours, une auberge et treize maisons, et aucun engin | La photo gagne. Le pied de l'engin et sa table peuvent se cacher dans l'enceinte, derrière l'auberge, autour de [10 ; −40] ; le mât dépassera des toits. À trancher à l'étape du lieu |

Aucun modèle n'est en miroir de la photo.

## Les matières

Couleurs lues sur la photo de jour ; elles contiennent sa lumière, un soleil bas venu de la gauche. Tailles tirées du plan, à 20 % près. La fiche PDF donne de son côté : calcaire clair `#D7C9AD`, enduit rosé `#CCAB97`, tuile vieillie `#A7674D`, vert melon `#677249`, ambre des
niches `#E3A454`.

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|
| Rempart | soleil `#e9d0b2`, `#d9ba97`, `#f2ddc1` ; ombre `#9f886d`, `#876e52`, `#ad9a82` | calcaire équarri en assises droites de 0,2 à 0,35 m, blocs de 0,3 à 0,7 m, joints fins à peine plus sombres ; merlons coiffés d'une dalle claire arrondie de 0,1 m | assises plus grosses, joints creux et bruns |
| Tours rondes | au soleil `#d4ba9c`, `#8f7960`, `#f3dec3` | mêmes assises, qui grandissent vers le pied : 0,2 m en haut, 0,4 en bas ; bord lisse | plus brun |
| Tour de la Porte | soleil `#f0d8ba`, `#daba97`, `#f7e5ce` ; ombre `#96826a`, `#7d674e`, `#a79682` | blocs taillés de 0,3 à 0,6 m ; consoles arrondies ; arc de porte en claveaux | plus brun, joints plus creux |
| Auberge, murs | soleil `#e2c6a4`, `#d1ad87`, `#ebd4b9` ; côté droit `#8f755a`, `#7b6148`, `#9f8668` | moellons de 0,2 à 0,5 m presque noyés dans l'enduit ; arcs, appuis et contreforts en pierre lisse | plus gris, moellons plus marqués |
| Auberge, toit | `#ad6d4a`, `#743419`, `#e4ad83` | tuiles canal en rangs de 0,3 m, mêlées de rouge, d'orange et de rose ; génoise de bouts de chevrons clairs sous la rive | rouge plus uni |
| Maison rose | mur soleil `#eec09d`, `#d49d72`, `#f1c6a3` ; ombre `#8e6850`, `#815f46`, `#9b765c` ; toit `#b68c65`, `#8c6041`, `#d7b589` | enduit lisse et taché, chaînes d'angle et encadrements de pierre blanche ; volets vert sombre ; tuiles ocre et vert-de-gris | toit brun d'une seule teinte |
| Maisons de pierre, murs | basse `#a68260`, `#8f6d4e`, `#b4906e` ; haute `#896a4d`, `#5a4229`, `#a6886b` (face à l'ombre) | petits moellons de 0,1 à 0,3 m dans un enduit beige | basse : pierres plus grosses et rondes |
| Toits rouges | maison de la cour `#a17054`, `#6e3e2d`, `#d4ae8b` ; de gauche `#a67456`, `#64331f`, `#e5b995` | tuiles canal, un creux sombre tous les 0,25 à 0,3 m | proche |
| Toits ocre et verts | auvent `#b88f67`, `#895b3e`, `#e0c08e` ; mousse `#ad966a`, `#7f6a48`, `#d1bf96` | tuiles canal pâlies, mousse jaune-vert par plaques | brun régulier : à teinter |
| Dalles de la cour | `#e4c8ac`, `#d8b99a`, `#ead1b8` | grandes dalles de 0,5 à 1,2 m, presque planes, joints fins et rares ; aucune herbe | pas de modèle ; genre `yard` |
| Route | soleil `#e2c7ae`, `#d8b797`, `#e7d1ba` ; ombre `#6b6661`, `#585047`, `#7b7875` | terre pâle tassée, deux ornières peu marquées, bord droit en pierres plates de 0,3 à 0,5 m | pas de modèle ; `path` et `ruts` |
| Chemins | `#d9b38c`, `#b8916c`, `#e6c29c` | terre beige, 1 à 1,4 m, bords mangés d'herbe sèche | pas de modèle |
| Terre des rangs | `#ba9060`, `#6c5531`, `#ddb78a` | terre peignée dans le sens des rangs, mottes de moins de 0,1 m ; ourlet d'ombre au pied des feuilles | pas de modèle |
| Melons | feuilles `#3b441a`, `#111806`, `#9c9d63` ; fruits `#938453`, `#55502b`, `#e6d3a2` | feuilles rondes et dentées de 0,2 à 0,3 m, dessus luisant, nervures pâles ; fruits de 0,4 à 0,6 m, vert pâle à côtes | pas de modèle |
| Toiles, bois | toile `#eed9c3`, `#e4cab0`, `#f2dfca` ; porte `#3d2b19`, `#261a0f`, `#503922` | coton écru, creusé entre les poteaux ; planches verticales | pas de modèle |
| Arbres | cyprès `#1e220e`, `#090c02`, `#35391e` ; pin `#3b3821`, `#19180c`, `#afa478` | cyprès larges à pointes échevelées ; pins à houppes longues et effilées, côté gauche plus clair | pas de modèle |
| Mur sous la route | `#886c44`, `#46341d`, `#af9364` | lierre sec et brun-vert, pendant en franges ; pierres rondes claires là où il est nu | pas de modèle |
| Lointain | champ vert `#918346`, `#716633`, `#ccb897` ; montagnes `#879bb6`, `#7491b2`, `#aaaebf` ; croupe `#829ab5`, `#7a94b1`, `#8da2bb` ; eau `#c0cad6`, `#bac3d0`, `#c9d1db` ; piton `#847e7c`, `#45535f`, `#d8c0b0` | la distance bleuit tout ; arêtes rosées sur la barre, blocs clairs et broussailles sur le piton | — |

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les positions entre parenthèses sont en pixels sur la photo de 1 536 px. Les tailles viennent de la photo, à l'œil, la porte de la tour comptée pour 1,9 m ; **« Le plan » et « Les places » les remplacent**.

### Les bâtiments et l'enceinte

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge carrée à cour, trois arches, contreforts d'angle, toit de tuiles rouges | centre (650–1 020, 285–445) | jour | absent | fort | réutiliser | modèle `auberge`, une fois, l'angle droit vers la vue | non | à faire |
| 2 | Tour de la Porte : carrée, base évasée, mâchicoulis, créneaux, deux meurtrières, porte cintrée | premier plan, à droite (1 050–1 215, 265–635) | jour | absent | fort | réutiliser | modèle `tour`, refait d'après la photo, une fois, la porte sur la route | non | à faire |
| 3 | Plateforme de bois au sommet, mât et boule de lumière | sur le n° 2 (1 135, 250–300) | jour et nuit | absent | fort | code | la plateforme est dans l'image de la tour ; un mât de 0,9 m en `rod` et une ampoule `bulbs`, qui devient de nuit une lanterne à toit pointu | oui | à faire |
| 4 | Couloir aérien : file de points de lumière sur un fil, de la tour au ciel | du n° 3 au coin haut droit | jour et nuit | absent | fort | code | une vingtaine d'ampoules sur une corde droite, de plus en plus serrées et petites ; c'est la voie d'envol des abeilles, à raccorder à la voie du jeu si l'étape 2 le permet | non | à faire |
| 5 | Seconde tour, plus haute et plus mince, même couronne, quatre rangs de meurtrières, porte cintrée au pied, sur le ciel | milieu gauche, au fond (512–580, 162–335) | jour | absent | fort | réutiliser | modèle `tour` avec `scale` étiré d'environ 1,2 en hauteur, sa plateforme cachée par la distance ; pas de modèle de plus | oui | à faire |
| 6 | Enceinte fermée, crénelée, en ovale d'environ 60 × 45 m | tout autour | jour | absent | fort | réutiliser | modèle `rempart`, refait d'après la photo : une tour et 9 m de mur, onze fois au moins, soit 33 000 triangles. Trop cher : garder le modèle pour les cinq tronçons de devant, genre `rampart` (code) derrière, un mur de 0,8 m d'épaisseur et ses merlons | oui | à faire |
| 7 | Tours rondes en cône tronqué, sans créneaux, plus larges au pied, un rien plus hautes que le mur | sept, devant et sur les côtés (75, 170, 365, 605, 970, 1 420, 1 440) | jour | absent | fort | réutiliser | dans le modèle du n° 6 | non | à faire |
| 8 | Tours du fond : quatre carrées, une ronde | fond (230, 430, 795, 1 065, 1 355) | jour | absent | moyen | code | blocs évasés de 2 × 2 × 4,5 m et leur rebord ; un tronc de cône pour la ronde | non | à faire |
| 9 | Chemin de ronde et corniche claire, vus du dedans | dos du mur du fond, à gauche surtout | jour | absent | moyen | code | dans le genre `rampart` : une saillie de 0,5 m sous les merlons, côté cour | non | à faire |
| 10 | Maison rose, pignon vers la droite, volets verts, chaînes d'angle | gauche (302–488, 350–468) | jour | absent | fort | réutiliser | modèle `maison-rose`, une fois | non | à faire |
| 11 | Quatre maisons de pierre à deux étages | (255–360), (370–520), (580–683), (630–745) | jour | absent | fort | réutiliser | modèle `maison-haute`, quatre fois, tailles de 0,8 à 1 ; toit plus vert, brun ou rouge selon la maison | non | à faire |
| 12 | Maison basse à toit rouge à quatre pans, porte sur la cour | devant la seconde tour (480–633, 325–410) | jour | absent | fort | réutiliser | modèle `maison-basse` | non | à faire |
| 13 | Six ou sept autres maisons basses, à pignon | (135–285 et son annexe), (545–720), (780–905), (965–1 085), (975–1 040), (1 195–1 330), (1 200–1 290) | jour | absent | fort | réutiliser | modèle `maison-basse`, tailles de 0,7 à 1, tournées différemment ; le toit à quatre pans tient lieu de pignon | oui | à faire |
| 14 | Toits de couleurs mêlées : rouges au centre, ocre et vert mousse sur les bords | partout | jour | absent | moyen | code | teinte par pièce dans la fiche de style | non | à faire |
| 15 | Petit auvent de tuiles, en arc, sur une porte | maison haute du centre gauche | jour | absent | faible | réutiliser | déjà dans le modèle `maison-haute` | non | à faire |
| 64 | **Vu par l'Architecte, absent de l'inventaire** : un toit brun rouge derrière la seconde tour ; un appentis de tuiles entre l'auberge et la maison de l'est, un autre au pied de la Tour de la Porte ; deux bouts de toit rouge entre la maison rose et le rempart | (580–626, 263–281) ; (1 015–1 050, 325–346) ; (1 197–1 226, 436–462) ; (318–384, 440–466) | jour | absent | faible | réutiliser | genre `annex`, bords de toit dans « Les places » | non | à faire |

### La cour et le marché

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 16 | Grande cour dallée claire, en éventail devant l'auberge, qui file entre les maisons | centre | jour | absent | fort | réutiliser | genre `yard`, 25 × 12 m environ, dalles larges et joints fins | non | à faire |
| 17 | Quatre étals : toile écrue tendue sur quatre poteaux, bord ondulé | cour (590, 710, 805, 910) | jour | absent | fort | code | genre `stall` : toile de 4 × 2,5 m à 2 m de haut, creusée au milieu, quatre `rod` ; près du genre `awning` | non | à faire |
| 18 | Tables, caisses, bancs et cageots sous les toiles, une vingtaine par étal | sous le n° 17 | jour | absent | fort | code | dans `stall` : deux files de `block` bruns de 0,3 à 0,6 m, `bench` autour, quelques melons dessus | oui | à faire |
| 19 | Caisses et ballots empilés à l'écart | cour, contre le rempart de devant (815, 497) | jour | absent | faible | code | six à huit `block` | non | à faire |
| 20 | Remise couverte de feuillage, contre la maison du n° 13 | derrière la tour de la porte (1 000, 465) | jour | absent | moyen | code | auvent de bois de 3 × 1,5 m, dessus en `vine` | non | à faire |
| 21 | Buissons et massifs au pied des murs, dont une treille basse à fleurs ocre | pied de l'auberge et des maisons ; (450–520, 470) | jour | absent | moyen | réutiliser | `bush` de 0,3 à 0,8 m, une trentaine ; `bed` pour le massif ocre | non | à faire |
| 22 | Petits arbres ronds dans l'enceinte, une dizaine | (530, 450), (770, 265), (1 035, 365), (930, 283), (1 345, 400)… | jour | absent | fort | réutiliser | forme `olive`, vert plus franc, 2 à 3,5 m | non | à faire |
| 23 | Cyprès dans l'enceinte : cinq hauts, trois petits | (328, 335), (497, 255), (825, 230), (1 228, 350), (1 290, 385)… | jour | absent | fort | réutiliser | genre `cypress`, 3 à 6 m | non | à faire |
| 24 | Tonneau, couronne et objets contre la maison basse | (500, 410), (585, 375) | jour | absent | faible | réutiliser | genre `pot`, une couronne en `bush` plat | non | à faire |

### Autour de l'enceinte

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 25 | Champ de melons en rangs obliques, sur toute la largeur : feuilles vert sombre, fruits ronds et pâles au bord des rangs | tout l'avant, puis les deux côtés | jour | absent | fort | code | genre `melonField` : rangs de 0,8 m de large tous les 2 m, touffes de feuilles larges de 0,3 à 0,5 m, un melon de 0,3 m tous les 0,5 à 1 m ; rangs parallèles qui fuient vers la droite. C'est ce que la fiche PDF nomme en premier après l'enceinte | oui | à faire |
| 26 | Terre claire entre les rangs, sillons peignés | entre les rangs | jour | absent | moyen | réutiliser | genre `ruts` ou le fond d'un champ, teinte beige rosé | non | à faire |
| 27 | Autres carrés de melons, en désordre, au pied des côtés | gauche (0–350, 380–690) ; droite (1 460–1 536, 400–620) | jour | absent | moyen | réutiliser | genre du n° 25, rangs plus courts et troués | non | à faire |
| 28 | Chemin de terre au pied du rempart, tout le tour | de (40, 460) à (1 490, 520) | jour | absent | fort | réutiliser | genre `path`, 1 à 1,5 m | non | à faire |
| 29 | Embranchement qui descend à droite, entre les rangs et le talus | (950–1 350, 660–790) | jour | absent | moyen | réutiliser | `path` | non | à faire |
| 30 | Route d'accès large et claire, de la porte au coin avant droit, plus haute que les champs | (1 150–1 536, 620–760) | jour | absent | fort | réutiliser | `path` de 3 à 3,5 m, sur un remblai de 0,5 m | non | à faire |
| 31 | Bordure de pierres plates le long de la route | bord droit du n° 30 | jour | absent | moyen | réutiliser | genre `wall`, 0,2 m de haut | non | à faire |
| 32 | Talus de la route, muret couvert de lierre | bord gauche du n° 30 (1 150–1 400, 640–750) | jour | absent | moyen | réutiliser | `wall` de 0,6 m, `bush` serrés dessus, un bout nu en bas à droite | non | à faire |
| 33 | Cyprès le long de la route : deux à gauche de la porte, quatre à droite | (1 012, 1 068), (1 285, 1 365, 1 470, 1 437) | jour | absent | fort | réutiliser | `cypress`, 3 à 5 m, larges et un peu échevelés | non | à faire |
| 34 | Arbustes et petits arbres au pied du mur et dans les champs | (290, 565), (410, 600), (35, 440), (1 325, 610), (1 360, 780)… | jour | absent | moyen | réutiliser | `bush` et `olive` de 0,8 à 2 m, une quinzaine | non | à faire |
| 35 | Herbes sèches au pied du rempart et au bord des chemins | partout | jour | absent | moyen | réutiliser | `tuft` et `straw`, petites touffes serrées contre le mur | non | à faire |
| 36 | Grands pins couchés par le mistral, tous vers la droite, houppe effilée | neuf, derrière l'enceinte : (100), (205, le plus gros), (300), (400), (965), (1 045), (1 200), (1 315, gros), (1 460, gros) | jour | absent | fort | code | genre `windswept` : tronc courbe et houppes allongées dans le sens du vent, 5 à 10 m ; le sens est celui du mistral | oui | à faire |
| 37 | Cyprès et arbres droits à gauche, hors les murs | (33, 350), (60, 330) | jour | absent | faible | réutiliser | `cypress`, `olive` | non | à faire |
| 38 | Plaine : champs verts et blonds, haies d'arbres sombres sur plusieurs rangs | tout l'arrière-plan | jour | partiel : la vraie plaine, à vérifier | fort | réutiliser | champs, haies et arbres du carreau ; compléter avec `land.crops` | non | à faire |
| 39 | Hameaux clairs, dispersés au loin | plaine, surtout à droite | jour | partiel : le vrai bâti | faible | réutiliser | les maisons du moteur | non | à faire |
| 40 | Piton de rochers blancs, village à son pied | droite, à mi-distance (1 390–1 536, 145–210) | jour | absent | moyen | code | un relief de 60 à 100 m et ses rochers clairs, si le vrai lieu n'en a pas ; genre `rock` prévu pour Lyon | oui | à faire |
| 41 | Barre de montagnes claires et ravinées | fond, à droite (840–1 536, 100–180) | jour | partiel : le vrai relief, à vérifier | fort | réutiliser | le lointain du moteur ; ses crêtes éclaircies en gris rosé | non | à faire |
| 42 | Longue croupe bleue et petite butte isolée | fond, à gauche | jour | partiel | moyen | réutiliser | le lointain du moteur | non | à faire |
| 43 | Grande eau plate à l'horizon | tout à gauche (0–170, 160–178) | jour | absent | faible | réutiliser | matériau `water`, si le Rhône ne se voit pas de là | non | à faire |
| 44 | Ciel bleu franc, petits nuages blancs à gauche | haut | jour | présent selon l'heure et le temps réels | faible | réutiliser | le ciel du moteur | non | à faire |
| 45 | Melons et feuilles flous en très gros plan | coins avant gauche et droit | jour et nuit | absent | faible | écarté | effet de l'appareil photo, collé à l'objectif ; les rangs du n° 25 viennent jusqu'au bord | non | écarté |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 46 | Trois arches dorées, meubles et pots à l'intérieur | auberge | nuit | absent | fort | réutiliser | `lit` au fond (z 3,6 à 4,1), une lampe par arche, deux `block` | non | à faire |
| 47 | Six fenêtres du côté droit de l'auberge allumées ; les trois volets de la façade restent sombres | auberge | nuit | absent | fort | réutiliser | genre `pane` | non | à faire |
| 48 | Appliques entre les arches, lampes au pied des murs de l'auberge, lumière qui monte sur la pierre | auberge | nuit | absent | fort | réutiliser | trois `bulbs` à 1,7 m, quatre `lamp` au sol | non | à faire |
| 49 | Nappe dorée sur les dalles devant les arches | cour | nuit | absent | fort | réutiliser | genre `spill` | non | à faire |
| 50 | Bougies et petites lampes sur les tables des étals | n° 17 | nuit | absent | moyen | réutiliser | deux ou trois `bulbs` par étal | non | à faire |
| 51 | Niche au pied de chaque tour ronde, lanterne posée devant, halo qui monte dans la pierre | les sept tours du n° 7 | nuit | absent | fort | code | fente de 0,2 × 0,7 m en `pane`, une `lamp` devant ; le mur entre les tours reste gris. C'est le rythme de l'image, et la fiche PDF le nomme | non | à faire |
| 52 | Veilleuses dans les merlons, une sur deux ou trois | rempart de devant et de droite | nuit | absent | fort | code | `bulbs` sur la face des merlons, sept à gauche de la porte, sept à droite | non | à faire |
| 53 | Meurtrières de la Tour de la Porte allumées, lueur sous les mâchicoulis | n° 2 | nuit | absent | fort | réutiliser | `pane` dans les trois fentes, trois `bulbs` sous les consoles | non | à faire |
| 54 | Deux lanternes de fer de part et d'autre de la porte | n° 2 | nuit | absent | fort | réutiliser | deux `bulbs` à 1,6 m et leur cage, une lampe | non | à faire |
| 55 | Lanterne et chapelet du couloir aérien | n° 3 et 4 | nuit | absent | fort | réutiliser | les mêmes ampoules que de jour, halo plus large | non | à faire |
| 56 | Seconde tour : meurtrières et dessous de la couronne allumés | n° 5 | nuit | absent | fort | réutiliser | `pane` et trois `bulbs` | non | à faire |
| 57 | Fenêtres et appliques des maisons, porte éclairée d'en haut | toutes les maisons | nuit | absent | fort | réutiliser | `pane` sur une fenêtre sur deux, une ampoule par porte, une lampe pour les plus proches | non | à faire |
| 58 | Remise de feuillage éclairée du dedans | n° 20 | nuit | absent | moyen | réutiliser | une lampe, `lit` | non | à faire |
| 59 | Trois ou quatre lanternes sur pied au bord droit de la route, lumière en travers du chemin | n° 30 (1 215, 1 317 et 1 435) | nuit | absent | fort | réutiliser | `lamp` et `spill` | non | à faire |
| 60 | Lueurs au dos du rempart du fond | fond gauche et droit | nuit | absent | faible | réutiliser | quatre `bulbs` | non | à faire |
| 61 | Hameaux allumés dans la plaine | arrière-plan | nuit | partiel : les vraies fenêtres | faible | réutiliser | matériau `building`, en place | non | à faire |
| 62 | Ciel bleu nuit sans étoiles | haut | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |
| 63 | Cultures qui bougent, cimes qui plient au vent (fiche PDF) | n° 25 et 36 | jour et nuit | présent pour les arbres du jeu | moyen | réutiliser | le vent du moteur, plus fort sur le genre `windswept` et sur les feuilles de melon | non | à faire |

## Les places

Tirées du plan (relevé du 2026-12-29), en mètres : [droite, devant] depuis `[0 ; 0]`, les axes de `decor.json` ; dans `spots`, le troisième nombre est la hauteur. Le premier mot de chaque nom est le numéro de l'élément. « Supposé » : le pied est caché, ou le tracé complète ce que
la photo montre. Les bâtiments et les tronçons du modèle `rempart` sont dans « Le plan ». Rien n'est comparé aux vrais arbres du lieu.

- Genres nouveaux : `rampart` (tracé, hauteur des merlons), `roundTower`, `squareTower`, `stall`, `crates`, `arbour`, `melonField`, `windswept`. Un `annex` porte ici le contour de son **toit** et son `up`, la hauteur de ce toit : pas ce que le genre existant attend.
- Le tracé des `rampart` passe par le centre des tours ; la face extérieure du mur est 0,3 m en retrait.
- À plus de 45 m du centre : le rempart du fond, les pins, la route et presque tous les champs. C'est voulu, voir « Ce qui ne passe pas ».
- **Rangs de melons** : 67° devant (ils fuient vers la droite et vers le fond), 63° à gauche, 70° à droite, soit parallèles à 4° près ; 2 à 3 m d'un rang à l'autre, feuillage de 1 m de large et 0,4 m de haut, sept rangs vus devant, six à gauche.
- **Pins** : la photo ne montre pas leur pied. À 8 m derrière le mur ils ont 9 à 13 m ; collés au mur, un mètre de moins. Ceux de gauche et de droite encadrent l'image : les garder les premiers.
- **Lointain, sans mètres** : devant la plaine, des champs verts et blonds en bandes couchées, trois ou quatre haies d'arbres sombres, des hameaux surtout à droite. Barre claire de 4° à 33° à droite de l'axe, crête à 2,5° ; croupe bleue de 12° à 33° à gauche, crête à 1,3°.

```json
{
"6 enceinte, face de devant, vue (vu)": {"kind":"rampart","size":4.97,"line":[[-38.9,12],[-33.4,19.9],[-24.8,28.3],[-12.6,37.8],[-3.1,41.9],[9.2,41.3],[13,41.4]]},
"6 enceinte, à droite de la porte (vu)": {"kind":"rampart","size":4.97,"line":[[17.8,38.8],[21.2,37],[30.4,30.7],[37.1,21.7]]},
"6 enceinte, côté droit, de T8 à T12 (supposé)": {"kind":"rampart","size":4.97,"line":[[37.1,21.7],[36.5,12.8],[37.7,4.5],[37.7,-3.9],[37.1,-9.1],[35.1,-16.5],[31.7,-23.6],[29.4,-26.6]]},
"6 enceinte, fond, de T12 à T10 (supposé)": {"kind":"rampart","size":4.97,"line":[[29.4,-26.6],[25.9,-33.7],[22.3,-44.9],[18.4,-54.1],[13.5,-61.6],[5.8,-68.2],[-0.6,-68.2],[-7.6,-68.2],[-16.2,-66.6],[-19.2,-61.6],[-27.6,-55.6],[-30,-51.4],[-33.9,-46.1]]},
"6 enceinte, côté gauche, de T10 à T1 (supposé)": {"kind":"rampart","size":4.97,"line":[[-33.9,-46.1],[-35.7,-42.5],[-38.4,-36.9],[-40.3,-28.9],[-40.7,-19.5],[-41.1,-13.7],[-41,-7.9],[-41.1,-1.5],[-39.1,6.7],[-38.9,12]]},
"7 tours rondes T1 à T6, de gauche à droite, centre du pied (vu)": {"kind":"roundTower","size":5.36,"spots":[[-38.9,12,5.36],[-33.4,19.9,5.36],[-24.8,28.3,5.36],[-12.6,37.8,5.36],[-3.1,41.9,5.36],[9.2,41.3,5.36]]},
"7 tours rondes T7 et T8, à droite de la porte (vu)": {"kind":"roundTower","size":5.36,"spots":[[30.4,30.7,5.36],[37.1,21.7,5.36]]},
"8 tours carrées du fond T9, T10, T11, T12 (supposé)": {"kind":"squareTower","spots":[[-41.1,-13.7,5.6],[-33.9,-46.1,5.3],[5.8,-68.2,5.7],[29.4,-26.6,5.9]]},
"8 tour ronde T13, tête vue (supposé)": {"kind":"roundTower","spots":[[36.7,11.4,6.1]]},
"8 petits ressauts au ras des merlons (supposé)": {"kind":"squareTower","size":4.97,"spots":[[-41.1,-1.5,4.97],[-7.6,-68.2,4.97],[22.3,-44.9,4.97],[37.2,-6.1,4.97]]},
"16 grande cour dallée (vu)": {"kind":"yard","line":[[-11.6,21.8],[-13.8,11.5],[-12.6,7.7],[-6.7,3.1],[-5.9,-0.6],[-5.2,5.6],[1.9,12],[8.7,14.9],[10.8,17.3],[18.4,5.9],[18.8,8.8],[13,18.4],[12.5,22.9],[10.7,26.9],[10.5,38],[1.5,39.6],[1.2,34],[0.2,28.4],[-2.5,22.3],[-5.7,21.4],[-9,22.5]]},
"16 ruelle dallée entre la maison basse et l’auberge, vers la seconde tour (supposé)": {"kind":"path","size":2,"line":[[-6,1.1],[-7,-6.4],[-6.3,-12.9]]},
"16 passage à droite de l’auberge (vu)": {"kind":"path","size":2.5,"line":[[12.1,16.3],[16.3,10.7],[20.7,4.4]]},
"16 ruelle entre la maison rose et la maison basse (vu)": {"kind":"path","size":2,"line":[[-13.2,15.1],[-13.9,8.8],[-15.9,3.7],[-18.2,0.4]]},
"17 étal 1, pieds des quatre poteaux (vu)": {"kind":"stall","size":1.6,"line":[[-9.7,15.3],[-7.1,12.7],[-4.7,16],[-7.6,18.8]]},
"17 étal 2 (vu)": {"kind":"stall","size":1.6,"line":[[-3.3,15.3],[-2,12.7],[1,14.7],[-0.2,17.3]]},
"17 étal 3 (vu)": {"kind":"stall","size":1.7,"line":[[2,19.6],[3.4,16.3],[6.8,19.4],[5.2,21.8]]},
"17 étal 4, pieds de devant cachés (supposé)": {"kind":"stall","size":1.7,"line":[[6.8,26.6],[8.9,24.3],[11.3,26.9],[8.9,29]]},
"19 caisses et ballots (vu)": {"kind":"crates","spots":[[4.3,27.5,0.8],[4.8,28.4,0.7],[5.8,26.2,0.4]]},
"20 remise de feuillage contre la maison de la porte (supposé)": {"kind":"arbour","size":1.8,"line":[[11.9,23.6],[13.3,21.8],[15.3,23.6],[13.7,25.9]]},
"13 annexe de la maison basse de gauche, bord du toit (supposé)": {"kind":"annex","up":2.2,"line":[[-29.5,7.5],[-27.2,4.4],[-30.6,-1.4],[-32.8,1]]},
"64 maison au toit brun rouge derrière la seconde tour, bord du toit (supposé)": {"kind":"annex","up":4.3,"line":[[-15,-29.1],[-11,-30],[-13.9,-43],[-17,-43]]},
"64 appentis de tuiles rouges entre l’auberge et la maison de l’est, bord du toit (supposé)": {"kind":"annex","up":2.2,"line":[[20.3,-4],[22.9,-4.9],[25,-13.4],[22.1,-10.7]]},
"64 appentis de tuiles rouges au pied de la Tour de la Porte, à droite, bord du toit (supposé)": {"kind":"annex","up":2.2,"line":[[21.6,27.9],[23,27.6],[23.7,24.1],[23.3,23.1]]},
"21 toit bas de tuiles ocre devant le pignon rose (et non une treille) (supposé)": {"kind":"annex","up":1.8,"line":[[-12.5,28],[-12.1,27],[-9.5,28.6],[-8,29.6],[-8.6,32],[-11.4,30.4]]},
"64 deux petits toits rouges au pied de la maison rose, côté rempart (supposé)": {"kind":"annex","up":1.5,"line":[[-20,22.5],[-19.1,21.1],[-16,24.6],[-16.1,26.1]]},
"22 arbres ronds, pied vu (vu)": {"kind":"olive","spots":[[-9.5,23.2,2.6],[20,4.4,3.8],[35.9,12.7,3.1]]},
"22 arbres ronds du fond (supposé)": {"kind":"olive","spots":[[-34.4,-24.3,4.6],[-28.6,-41.7,5.2],[2.3,-56.2,5.3],[15.8,-46.7,4.4],[18.2,-34.9,4.9]]},
"22 massif au pied du mur de gauche (supposé)": {"kind":"bush","spots":[[-38.3,-4,4.1],[-37.5,-5.6,3.3],[-38.3,-9.7,1.9]]},
"23 cyprès dans l’enceinte (supposé)": {"kind":"cypress","spots":[[-29.6,-4,6.6],[-25.6,-40.5,9.2],[9.5,-65.2,10.5],[32.7,3.7,6.6],[36,5.6,3.4],[30.5,17.8,2],[-38.8,-10.6,3.8],[-23.5,-3.2,2.5]]},
"21 buissons au pied des murs (vu)": {"kind":"bush","spots":[[-12.1,17.8,2.3],[-8.3,19.8,0.9],[-4.7,7.9,0.5],[-2.4,10.1,0.5],[0.7,11.5,0.5],[5.7,11.2,0.7],[9.5,17.8,0.7],[11.1,17.3,0.4],[13,14.2,0.5],[15.3,11.2,0.5],[17.3,7.9,0.6],[-11.7,6.2,0.5],[-9.7,4.4,0.4],[-7.6,2.1,0.7],[0.9,28.8,1.3],[-16,20.6,1.2]]},
"24 tonneau contre le petit côté de la maison basse (vu)": {"kind":"pot","spots":[[-14,5.9,0.9]]},
"25 grand champ de devant, bord droit et bas de l’image (vu)": {"kind":"melonField","rows":67,"line":[[-13.4,45.8],[-7.3,43.1],[-4.1,44.7],[0.2,44.7],[5.1,45],[7.3,45.9],[8.5,47.8],[10.8,49],[13.6,50.2],[15.9,51.5],[16,53],[16.4,54.3],[-5.1,54.3],[-10,49.8]]},
"27 carrés de gauche (vu)": {"kind":"melonField","rows":63,"line":[[-36.4,21.8],[-33,22.9],[-28,28.1],[-25,31.2],[-20.7,34.1],[-17.5,37.6],[-14.2,40.4],[-9.8,42.2],[-7.3,43.1],[-13.4,45.8],[-19.4,42.2],[-27.9,34.6]]},
"27 carrés de droite, troués (supposé)": {"kind":"melonField","rows":70,"line":[[24.9,38.5],[28.5,36.2],[34.3,29.8],[38.9,22.9],[42.6,19.4],[28,41.5],[25.1,41.2]]},
"28 chemin au pied du rempart, devant et à gauche (vu)": {"kind":"path","size":1,"line":[[-44.8,3.7],[-42.8,10.1],[-39.5,16],[-35.2,20.2],[-31.6,23.2],[-28.5,26.6],[-25.6,29.8],[-23.1,31.5],[-20.5,33.7],[-18.5,35.9],[-16.6,38],[-14.3,39.3],[-11.8,40.3],[-9.3,41.5],[-7.1,42.4],[-5.6,43.3],[-3.5,44.3],[-0.4,44.2],[2.7,43.9],[5.8,44.1],[7.7,44],[11.1,43.1],[13.2,42.6]]},
"28 chemin au pied du rempart, à droite (vu)": {"kind":"path","size":1.4,"line":[[17.7,40.4],[20,39],[22.3,37.8],[24.4,36.4],[27.2,34.8],[30.1,32.9],[32.4,30.9],[33.8,28.8],[34.7,26.2],[37.1,23.6],[39.1,21],[39.8,18.6],[39.5,17.8]]},
"29 embranchement entre les rangs et le mur de lierre (vu)": {"kind":"path","size":1.1,"line":[[7.4,44.4],[8.6,46.1],[10.1,47.3],[11.6,48.2],[13.5,49.1],[14.8,49.8],[16.1,50.4],[17.1,51.1],[18.2,51.7]]},
"30 route d’accès, de la porte au bord droit de l’image (vu)": {"kind":"path","size":2.2,"line":[[15.6,41.6],[16.5,43],[18,45],[19.3,46.3],[20.4,47.3],[21.5,48.2],[23,49.2]]},
"30 suite de la route hors de l’image (supposé)": {"kind":"path","size":2.2,"line":[[23,49.2],[26,53.5],[29.5,57]]},
"31 bordure de pierres plates, bord droit de la route (vu)": {"kind":"wall","size":0.15,"line":[[16.6,40.7],[18.2,43.3],[19.6,44.9],[21,46.2],[22.3,47.4],[23.5,48.4]]},
"32 mur sous la route, couvert de lierre ; nu de 1 385 à 1 400 et au-delà de 1 465 px. Pied à 0,7 m sous la route (vu)": {"kind":"wall","up":-0.7,"size":0.7,"line":[[14.5,42.8],[15.3,43.7],[16.4,45.3],[17.7,46.6],[18.9,47.7],[19.9,48.4],[21.1,49.5],[22.3,50.5]]},
"33 cyprès de la route et de la porte (vu)": {"kind":"cypress","spots":[[9.7,45.6,3.3],[11.2,46.2,3.5],[19.4,42.2,4.9],[20.9,44.3,4.2],[23,46.2,3.4],[18.1,53.1,3.5]]},
"34 petits arbres au pied du mur et dans les champs (vu)": {"kind":"olive","spots":[[-14.3,39.9,2.7],[-14.9,36.5,2.1],[-34.7,21.8,2.7],[20.5,42.7,2.1],[22.6,43,1.9],[16.5,52.8,2.1],[41.6,16.9,3.5]]},
"34 arbustes (vu)": {"kind":"bush","spots":[[-9.9,40.7,1.4],[-31.3,22.1,1.2],[-8.6,43,1],[29.6,37.3,2.1],[13.1,44.6,1.1],[16.5,49.6,0.9],[18.5,49.4,0.9]]},
"36 pins couchés (supposé)": {"kind":"windswept","spots":[[-43.5,-0.2,9.1],[-44.2,-14.4,13.1],[-42.6,-32.7,9.1],[-38.4,-46.7,11.2],[23.3,-55.3,13.1],[28.8,-38.6,11],[38.2,-20.5,10.1],[41.2,-7,12.6],[39.2,14,10.8]]},
"37 cyprès et arbre à gauche, hors les murs (vu)": {"kind":"cypress","spots":[[-47.4,1.8,5.7],[-50.1,-5.5,4.4]]},
"51 lanternes au pied des tours rondes T2 à T7 (vu)": {"kind":"lamp","size":0.3,"spots":[[-34.9,17.3,0.3],[-24.3,28.4,0.3],[-12.3,38.2,0.3],[-3.4,43,0.3],[9,42.2,0.3],[30.2,31.4,0.3]]},
"59 lanternes au bord droit de la route (vu)": {"kind":"lamp","spots":[[17.6,40.7,0.4],[19.7,43.9,0.7],[22,46.2,0.7]]}
}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Taille | L'enceinte fait 82 × 112 m (98 si l'on rapproche le fond), le cercle du village 17 m | La photo a le droit de dépasser ; la plaine doit être plate sur toute l'emprise |
| Échelle | Sur la photo, les portes des maisons sont un peu plus petites que celle de la tour | Mesuré : voir « Ce qui ne passe pas », ligne des portes |
| Pierre | L'auberge est plus claire et plus grise que les maisons, la tour et le rempart, trop bruns | Teinter vers `#D7C9AD` |
| Budget | Auberge, deux tours, treize maisons et six tronçons à 3 000 : environ 60 000 triangles avant l'habillage, sans les 227 m de mur en code | Rempart du fond en code (n° 6) ; maisons lointaines d'un seul modèle |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 13 | Maison basse à pignon | **prête** : `maison-pignon-opaque.png`, faite et regardée (4 crédits) ; reste la 3D, refusée par le contrôle automatique le 2026-12-29 | 30 | la plupart des villages du Sud |
| 36 | Pin couché par le vent | recadrage du pin (205) | 34 | villages de bord de mer |

## Ce qui n'est pas vérifié

- Le lieu n'est mesuré que dans 45 m ; l'emprise du plan en demande 75. Le sens du mistral vient de la culture générale, pas des carreaux.
- Les distances de huit maisons, de la seconde tour et de tout le rempart du fond : leur pied est caché, elles tiennent à la taille supposée de chaque pièce. Si l'horizon était à 185 au lieu de 157, la maison du fond reculerait de 4 m et la Tour de la Porte avancerait d'autant.
- Le cadrage n'a pas été essayé dans le jeu.
- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et six modèles, le 2026-12-29 | | | |
