# Rapport de `nantes-angers`

**La ligne, les 407 carreaux et les six villages sont faits. Aucune vue ne dépasse le budget du moteur. Deux défauts se voient dans le jeu** : l'abeille s'enfonce dans le toit d'une
grande serre au km 21,96, et le château de Goulaine a l'air posé au milieu d'un lac (km 16,9). Le premier se corrige en décalant quatre points du tracé ; le second demande un choix sur le moteur.

L'idée : la Loire des îles et ses quatre détours, le marais de Goulaine, les gorges de l'Èvre, les boucles du Layon, puis la Maine jusqu'à Angers.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 127,0 km (126 962,4 m), 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 700 m | 2 000 m |
| Part qui suit un fil | 65 % (Loire 25 %, Èvre 9 %, Layon 5 %, Maine 5 %, Goulaine 3 %, Haie d'Allot 3 %, Louet 3 %, lac de Maine 2 %, étang Saint-Nicolas 2 %) | 60 % au moins |
| Traversées de ville | 13,1 km, soit 10,4 % : Nantes, km 0 à 10,1 ; Angers, km 123,9 à 126,9 | 20 % |
| Lieux remarquables | 67, en 62 endroits : un tous les 2,0 km | un tous les 15 km |
| Plus long passage sans lieu | 8,1 km | 30 km |

**Le raccord d'Angers** (`raccords.py`) : la route arrive au cap 96°, `angers-tours` repart au cap 103° dans son dessin du moment. Le virage est de **7°**, pour 30° voulus et 60° permis.
Aucune route n'arrive à Nantes.

## Les tronçons

| De | À | Le fil |
|---|---|---|
| 0 | 2 | Nantes |
| 2 | 10 | La Loire, par le bras de Pirmil |
| 10 | 18,3 | La Goulaine et son marais |
| 18,3 | 33 | La butte de la Roche, les vignes, la Divatte |
| 33 | 42,4 | La Loire : Oudon, Champtoceaux |
| 42,4 | 54 | Le coteau du sud : Drain, Liré, Bouzillé |
| 54 | 60 | La Haie d'Allot, puis le plateau des Mauges |
| 60 | 70,6 | L'Èvre et le cirque de Courossé |
| 70,6 | 75,9 | Saint-Florent-le-Vieil et Varades |
| 75,9 | 97,2 | La Loire et l'île de Chalonnes |
| 97,2 | 103,8 | Le Layon, puis la corniche angevine |
| 103,8 | 115,7 | Le Louet, Béhuard, Savennières, la Loire |
| 115,7 | 121,7 | La Maine et le lac de Maine |
| 121,7 | 127 | Belle-Beille, l'étang Saint-Nicolas, Angers |

Le détail est dans la feuille de route. La fabrication n'a décalé aucun kilomètre.

## Le profil du vol

Le vol va de 5 m (km 3,7, sur la Loire) à 118 m (km 57,8, sur le plateau des Mauges) ; environ 1 590 m de montée en tout.

- **Aucun pic parasite.** Deux bosses étroites, et ce sont de vrais coteaux boisés au bord de la Loire : les folies Siffait (km 35,1, 72 m) et l'éperon de Champtoceaux (km 38,7, 95 m).
- **Aucune marche, aucune plongée raide** : la pente ne passe jamais 15 %. Elle les atteint autour des deux bosses, à la montée comme à la descente.
- **Aucun mètre de la ligne sous les cimes.**

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 69 communes, 127 reliefs, 288 bâtiments, 76 eaux |
| Emplacements d'objets | 482 (190 berges, 45 toits, 247 arbres) ; plus grand écart 1 189 m, à partir du km 84,2 |
| Carreaux | 407 faits, 0 partagé |
| Carrés lointains | 81 faits, 0 partagé |
| Poids | 32,0 Mo (31,1 de carreaux, 0,8 de lointain), soit 0,25 Mo par km |
| Carreau le plus lourd | `432_6713`, à Angers : 287 Ko |

LiDAR HD : quelques trous, comblés par le MNS corrélé dans 36 carreaux. Un point du relief est corrigé à la main au bord du
carreau `369_6692`, de 4,2 à 4,5 m, pour joindre son voisin. Le détail est dans `referentiel/lignes/nantes-angers/sources.md`.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs` sur toute la ligne, au pas de 100 m : 1 270 lieux, sur cinq tailles d'écran, puis 315 lieux pendant qu'un niveau de détail en remplace un
autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 390 924 | km 126,1, carreau `431_6714`, ordinateur : Angers, vers la Doutre |
| Appels de dessin | 134 | km 0, carreau `355_6689`, ordinateur et téléphone couché : le départ, avec le village de Nantes. Ensuite 126, au km 26,4 |
| Triangles, pendant un changement de niveau | 364 306 | km 125,9, carreau `431_6714`, téléphone couché |

## Les gares

Six villages pour 127 km, tous les 17,0 à 24,9 km ; le tableau est dans la feuille de route. `node outils/villages.mjs nantes-angers --controle` : « 6 villages, every check holds », sans aucune
note. `planchers.mjs` : « free » partout ; de 158 à 271 boîtes, sous les 280 voulues.

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 3 (50 %) | 2 (33 %) | 1 (17 %) | deux fois | 5 |
| Fourchette, 4 à 7 villages | un au moins | un au moins | un au plus | deux fois au plus | trois au moins |

- **Dans l'ordre** : clairière, barge, dans les arbres, en l'air, sur pilotis, dans les arbres. Jamais de grand mât.
- **Un seul écart** à la proposition de l'outil : dans les arbres au lieu d'une clairière, à la corniche angevine.
- **Ce qui n'a pas tenu** : un village en corniche sur la corniche angevine. Dix-sept places essayées, du km 102,58 au km 103,76 : à chacune, l'auberge ou des maisons entrent dans les arbres. Le contrôle du
  dépôt ne le voit pas, `planchers.mjs` si. Même résultat au cirque de Courossé, à sept places.
- **Les nœuds de Nantes et d'Angers n'étaient pas dans `noeuds-villages.json`** le 2026-12-30. Leurs `id`, noms et communes sont donc inventés ici, comme le cahier le demande (7.4) : `nantes`,
  « Hermine-de-Cire », Nantes ; `angers`, « Ardoise-au-Miel », Angers. **`angers-tours` pour son premier village et `rennes-angers` pour son bout doivent recopier ceux d'Angers.** Le premier village
  d'`angers-tours` ne sera pas dans les arbres.
- **Les grandes routes** : aucune gare à moins de 300 m d'une route à deux chaussées, sauf le bout, à Angers. Le nœud d'Angers est à 83 m d'une voie « de type autoroutier », sur la berge de la Maine.
  On n'y dort pas ici, mais `angers-tours` y aura sa première gare, contre la règle des 100 m : à trancher par l'agent principal.
- **Les noms** : aucun n'est déjà pris dans les arbres des routes voisines ni dans le fichier des nœuds. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Vues de dessus, toutes regardées** : rien de mal posé. À Nantes, les maisons tiennent entre la rue et les douves, et l'emplacement de l'emblème touche le bord de la rue. À la corniche, la
  passerelle fait 16 m et deux maisons sont à l'écart.
- **La ligne pour `SOURCES.md`** : « `nantes-angers/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Aucune sorte neuve** proposée, aucun emblème.

## Ce qui se voit dans le jeu

Vingt-sept points de départ essayés au moteur le 2026-12-30, et leurs images regardées. Six sont ici. Aucun trou dans le sol, aucun arbre dans une rivière.

| Image | Ce qu'on voit |
|---|---|
| `km-039.jpg` (km 38,6) | L'éperon de Champtoceaux : la Loire en bas à gauche, entre ses deux coteaux |
| `km-061.jpg` (km 61,2) | L'Èvre au pied du cirque de Courossé. Le « cirque » est ici une pente boisée, sans rochers |
| `km-087.jpg` (km 87,2) | Les toits de Montjean, au bord de la Loire |
| `km-112.jpg` (km 111,9) | La Loire vue des vignes de la Roche aux Moines, à Savennières |
| `km-124.jpg` (km 124,4) | L'étang Saint-Nicolas entre ses pentes. À droite, de fins éclats blancs sur l'eau |
| `km-126.jpg` (km 126,1) | L'endroit le plus lourd : les toits d'Angers |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

### Les trois points à regarder

- **La serre du km 21,96 : cela se voit.** Vers le km 21,9, l'abeille est à moitié enfoncée dans un grand toit blanc qui remplit l'écran. `toits.mjs` : 63 m de toit traversés, 2,2 m sous le faîte.
- **La tour de la Bourgonnière, km 54,1 : rien à reprendre.** L'abeille passe au-dessus des toits du domaine ; la tour, à 30 m sur la droite, n'est pas traversée et ne se voit pas dans l'image.
- **Le km 107,38 : rien à reprendre.** L'abeille passe au-dessus des arbres du rocher de Saint-Offange, puis survole un pré. Rien n'est traversé.

## Les défauts, et ce qu'il faudrait

| Défaut | Proposition |
|---|---|
| **La serre traversée**, km 21,96 | Dans `trace.json`, décaler vers l'ouest les points d'indice 149 à 152 (comptés depuis 0), latitudes inchangées : longitudes -1.38315 → **-1.38364**, -1.38323 → **-1.38422**, -1.3833 → **-1.38429**, -1.38338 → **-1.38387**. Soit 37, 75, 75 et 37 m. La ligne passe alors à 23 m du mur, et à 17 m de la serre suivante (8 m aujourd'hui). Calculé sur le dessin des bâtiments, **pas fabriqué**. Il faudrait refaire la ligne, puis les carreaux, et reprendre le `s` de tous les villages après Goulaine. Non fait : la consigne était de ne pas redessiner. Autre remède : un toit plat ou plus bas, dans le moteur, pour les bâtiments très larges |
| **Le marais de Goulaine peint en lac**, km 13,5 à 18,3 et 19,7 à 20,6 | Le contour de l'IGN contient le château et 40 bâtiments, et des haies sortent de l'eau. Le tracé n'y est pour rien. Ne pas peindre en eau pleine les surfaces « Marais » intermittentes, dans le moteur ou la fabrique : à décider pour tout le réseau. Le village du km 17,4 est une barge sur cette eau : il serait à revoir |
| **Une maison dans la Loire**, à Nantes, 250 m après le km 1,5 | Un objet de 51 m sur 38 que la BD TOPO range parmi les bâtiments ; sans doute un bateau ou un ponton. Mineur |
| **Des éclats blancs sur l'eau**, km 117 et 124,4 | Peut-être le ruban du cours d'eau qui perce la surface de l'étang ou de la rivière ; cause non cherchée. Défaut du moteur, mineur |

## Choix de l'agent

- Tout le tracé, les places et les noms des six villages, et les deux noms des nœuds.
- La serre laissée telle quelle, avec sa correction prête.
- Le cirque de Courossé rattaché à Montrevault-sur-Èvre : la rivière y sépare deux communes, et Montjean porte déjà Mauges-sur-Loire.
- Les six images : cinq beaux lieux et l'endroit le plus lourd. Ni la serre ni le marais n'y sont.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le budget ne compte que la vue habituelle, tous les 100 m : une pointe entre deux points peut échapper, et les vues tournées n'ont pas été comptées.
- Les villages n'ont été vus que de dessus, pas dans le jeu.
- Deux séries d'images de recherche ont signalé un problème dont le message n'a pas été relu ; une image incomplète a été reprise. Les six images gardées sont sans erreur de console.
- Le rocher de Saint-Offange, la tour d'Oudon et l'abbatiale de Saint-Florent ne se reconnaissent pas à coup sûr dans les images.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie.
- La durée de fabrication complète n'est pas connue : le dernier passage a repris 381 carreaux déjà faits.
- Les faits cités de mémoire sont listés à la fin de la feuille de route.

## À reporter dans les fichiers communs

- `referentiel/reseau.json` : Nantes → Angers, fabriquée, 127,0 km.
- `referentiel/SOURCES.md` : le paragraphe de `sources.md`, et la ligne des villages donnée plus haut.
- Le fichier des nœuds du réseau : `nantes` et `angers`, avec les noms ci-dessus.
- `docs/passation.md` : la route est faite, pas relue.
