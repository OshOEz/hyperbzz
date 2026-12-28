# L'Enclos du Mistral (04-comtat) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Étapes 1 et 3 faites le 2026-12-29 ; rien n'est posé dans le jeu. Sauf mention contraire, les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de `lyon-valensole`, à choisir à l'étape 2 entre Orange, Avignon et Cavaillon. Ce que la photo exige est dans « Le lieu »
- **Bâtiments** (pièce, modèle, crédits) : Auberge de l'Enclos, d'après la pièce ; trois maisons, la Tour de la Porte et le tronçon de rempart faits d'après la photo ; `village-comtat-{auberge,maison-basse,maison-haute,maison-rose,tour,rempart}.glb`, vus sur leurs quatre côtés. 204 crédits dépensés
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
| **Total** | | | | **204** |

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

## Le lieu : ce que la photo exige

À vérifier à l'étape 2, sur les vrais carreaux, pour au moins trois lieux.

1. **Une plaine agricole plate et ouverte**, sans ville au pied, sur 70 m au moins autour du centre et des champs jusqu'à l'horizon. Le village est au sol : aucun dénivelé visible entre la porte et le rempart du fond.
2. **Une vue en plongée**, d'une quinzaine de mètres de haut, depuis l'avant.
3. **Au fond, une barre de montagnes** claires et ravinées à droite du centre, une longue croupe bleue et douce à gauche.
4. **À droite, à mi-distance, un piton de rochers blancs.**
5. **À gauche, très loin, une grande eau plate** derrière une butte isolée.
6. **Le vent** : les arbres penchent tous vers la droite. Le mistral vient du nord-nord-ouest : si l'on veut qu'il souffle dans le bon sens, la photo regarde vers l'**est** et la façade du village vers l'ouest. Depuis Orange ou Avignon, l'est est aussi le côté du
   Ventoux et des Dentelles de Montmirail (de mémoire, pas mesuré).

## L'organisation

*À écrire par l'Architecte (étape 4).*

## Le plan

*À écrire par l'Architecte (étape 4).*

## Les matières

*À mesurer par l'Architecte (étape 4).* La fiche PDF donne cette palette : calcaire clair `#D7C9AD`, enduit rosé `#CCAB97`, tuile vieillie `#A7674D`, vert melon `#677249`, ambre des niches `#E3A454`.

## Les éléments

OshOEz, le 2026-12-28 : quand la photo et le vrai terrain se contredisent, la photo gagne. Aucune ligne n'est donc écartée à cause du lieu.
`Genre` : une forme de `build/dressing.ts`, existante ou à écrire. Les positions entre parenthèses sont en pixels sur la photo de 1 536 px. Les tailles viennent de la photo, à l'œil, la porte de la tour comptée pour 1,9 m ; l'Architecte les remesure.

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

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose :

- l'enceinte est fermée et tout le village est dedans, sauf les champs, la route et les pins ;
- la Tour de la Porte est au premier plan à droite, plus haute que tout, et cache l'angle droit du village ;
- l'auberge est au centre, vue par son angle droit ; ses arches donnent sur la cour, la cour touche le rempart de devant ;
- les maisons sont serrées à gauche et au fond ; la rose est la plus proche, à gauche de la cour ;
- la seconde tour est derrière les maisons, seule avec la première à dépasser l'horizon des toits ;
- les rangs de melons fuient vers la droite, la route sort par le coin avant droit.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant le placement | Correction |
|---|---|---|
| Taille | L'enceinte fait environ 60 × 45 m, le cercle du village 17 m | La photo a le droit de dépasser ; la plaine doit être plate sur toute l'emprise |
| Échelle | Sur la photo, les portes des maisons sont un peu plus petites que celle de la tour | L'Architecte règle `scale` par pièce ; ne pas descendre sous 1,6 m pour une porte |
| Pierre | L'auberge est plus claire et plus grise que les maisons, la tour et le rempart, trop bruns | Teinter vers `#D7C9AD` |
| Budget | Auberge, deux tours, treize maisons et onze tronçons à 3 000 : environ 75 000 triangles avant l'habillage | Rempart du fond en code (n° 6) ; maisons lointaines d'un seul modèle |

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 13 | Maison basse à pignon | recadrage de la maison (135–285) | 34 | la plupart des villages du Sud |
| 36 | Pin couché par le vent | recadrage du pin (205) | 34 | villages de bord de mer |

## Ce qui n'est pas vérifié

- Aucun lieu n'a été mesuré. Le côté du Ventoux et le sens du mistral viennent de la culture générale, pas des carreaux.
- Les tailles, les nombres et les 60 × 45 m sont lus à l'œil.
- Les modèles n'ont été vus que dans `facades.mjs`, pas dans le jeu.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire et six modèles, le 2026-12-29 | | | |
