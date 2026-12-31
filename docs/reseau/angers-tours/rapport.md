# Rapport de `angers-tours`

La route est faite : ligne, 467 carreaux, 88 carrés lointains, neuf villages d'abeilles, documents. `make.py trace` ne reproche rien, aucune vue mesurée ne dépasse le budget du moteur,
aucun toit n'est traversé.

À savoir d'abord :

- **Deux passages dans les arbres ont été corrigés après la relecture** : au km 138,4, où l'abeille traversait un arbre et disparaissait de l'image, et au km 108,15, 42 m sous les cimes. La ligne y passe 20 m et 28 m
  plus loin. Il reste 26 m sous des cimes, en deux endroits sans gravité.
- **Au km 57,7, Turquant est hérissé de 29 fausses tours** de 15 à 23 m : la hauteur est fausse dans la donnée.
- **Le nœud d'Angers est au bord d'une voie de type autoroutier** : il est imposé, la gare aussi.

L'idée : du noir au blanc. On quitte Angers par les trous d'eau de ses ardoisières, puis on remonte la Loire et ses affluents dans le pays de la pierre blanche, de confluence en confluence, avec
presque toujours un château ou une abbaye au bord de l'eau.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 145,9 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 850 m | 2 000 m |
| Part qui suit un fil | 70 % hors des villes, 69 % avec | 60 % au moins |
| Traversées de ville | 10 km, 6,8 % : km 0 à 4,4, km 47,6 à 50,1, km 142,7 à 145,8 | 20 % |
| Lieux remarquables | 57, en 56 endroits : un tous les 2,6 km | un tous les 15 km |
| Plus long passage sans lieu | 11,2 km, d'Azay-le-Rideau à la pile de Cinq-Mars | 30 km |

Les fils : la Loire 26 %, son bras du sud 22 %, l'Indre 13 %, la Vienne 11 %, l'Arceau 4 %, le Cher 4 %, l'Authion 3 %. La somme dépasse 70 % là où deux fils se longent.

**Les kilomètres des tronçons**

| De | À | Fil |
|---|---|---|
| 0 | 4,4 | Angers |
| 4,4 | 8,3 | Les ardoisières de Trélazé |
| 8,3 | 13 | L'Authion |
| 13 | 20,8 | La Bohalle, la Loire traversée, l'île et le village de Blaison |
| 20,8 | 33 | La Loire |
| 33 | 38 | Le bras sud de la Loire : Gennes, Cunault, Trèves |
| 38 | 47,6 | La Loire |
| 47,6 | 50,1 | Saumur |
| 50,1 | 56,7 | La Loire et son bras sud, jusqu'à Parnay |
| 56,7 | 63 | Turquant et le plateau |
| 63 | 68,6 | Fontevraud, puis l'Arceau |
| 68,6 | 70 | La confluence, devant Montsoreau et Candes |
| 70 | 84,7 | La Vienne, jusqu'à Chinon |
| 84,7 | 93,8 | Le plateau et Huismes |
| 93,8 | 113 | L'Indre, d'Ussé à Azay-le-Rideau |
| 113 | 121,6 | Le plateau d'Azay |
| 121,6 | 125,4 | La Loire et le bec du Cher |
| 125,4 | 131 | Le Cher : Villandry, Savonnières |
| 131 | 137,7 | Luynes et le coteau de Fondettes |
| 137,7 | 142,7 | La Loire |
| 142,7 | 145,9 | Tours |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; moins de 30 degrés visés, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `angers` | `nantes-angers`, cap 96 | cette route, cap 103 | **7 degrés** : tenu |
| `angers` | `rennes-angers`, cap 101 | cette route, cap 103 | **2 degrés** : tenu |
| `tours` | cette route, cap 105 | `tours-bourges`, cap 110 | **5 degrés** : tenu |

`rennes-angers` et `tours-bourges` ne sont pas encore dans `dev` : leurs caps peuvent changer. Sur la ligne, entre deux segments de 100 m, le plus fort virage fait 28 degrés, au km 63,7.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m sur le relief des carreaux. Le vol va de 25 à 131 m d'altitude ; 1 857 m de montée en tout.

- **Aucun pic étroit, aucune marche** : la pente ne dépasse jamais 15 %, la limite de la fabrique. Les bosses des km 19,7, 60,8, 64,3, 85,7, 93,7 et 144,9 sont de vrais coteaux.
- **Quatre pentes à 15 %** : les plongées des km 65,1, 83,3 et 94,1, et la montée du km 84,8, à la sortie de Chinon.
- La hauteur médiane au-dessus du sol est de 24,5 m ; la plus grande, 58 m, au km 64, au-dessus du vallon de Fontevraud.
- **Des plats à moins de 7 m de l'eau** : km 21,4 à 22,6, km 23,2 à 24,5, km 25,2 à 25,9, km 46,4 à 47,1, et cinq autres de moins de 700 m. Tous sur la Loire. Un seul plat aussi bas sur la terre : 350 m, au km 88,8.
- **Le trou du km 6,5 est une carrière, pas un défaut.** À Trélazé, du km 6,5 au km 6,7, le relief tombe de 35 m à -2 m en 80 m ; `controle.jpg` y montre une fente blanche jusqu'en bas. C'est une ancienne carrière
  d'ardoise, avec 160 m d'eau sous la ligne. Le vol ne plonge pas : il reste vers 52 m d'altitude, à 54 m au-dessus de l'eau. À l'image, au km 6,35, on voit la falaise et le lac.
- **Aucun toit traversé** (`toits.mjs`).

**Les cimes : 26 m sous des arbres, en deux endroits** (`cimes.mjs`) ; c'était 88 m, en cinq endroits, avant la correction. Les deux qui restent ont été regardés à l'image :

| Km | Longueur | Profondeur | Ce que montre l'image |
|---|---|---|---|
| 101,30 | 16 m | 1,9 m | Une cime grossit juste devant, un tiers de l'écran, puis on est passé. Sans gravité |
| 119,11 | 10 m | 3,5 m | Un arbre isolé, un tiers de l'écran ; l'abeille reste visible. Sans gravité |

**Les décalages faits dans `trace.json`**, après la relecture (points comptés à partir de zéro) :

| Km | Point | Avant | Maintenant | Effet |
|---|---|---|---|---|
| 108,07 | 730 | 0,41382 ; 47,27269 | 0,41371 ; 47,27245 | 28 m à droite, vers l'Indre |
| 108,22 | 731 | 0,41566 ; 47,27222 | 0,41555 ; 47,27198 | 28 m à droite |
| 138,3 | 938 | 0,59947 ; 47,38241 | 0,59960 ; 47,38257 | 20 m à gauche, au-dessus de la Loire |
| 138,45 | 939 | 0,60114 ; 47,38177 | 0,60127 ; 47,38193 | 20 m à gauche |

Mesuré sur la ligne refaite, à l'abeille et à 4 m de chaque côté : 6 m au moins au-dessus des cimes du km 107,9 au km 108,4, et 8,9 m du km 138 au km 138,8. Le vol a été recalculé avec la ligne : il est 2 m plus bas au km 108,5, où
il ne reste que 0,9 m au-dessus d'une cime, contre 2,7 m avant. L'abeille y reste entière à l'image. Le plus fort virage fait 10 degrés au km 108,3, et 8 degrés au km 138,4, où il en faisait 15.
Vu dans le moteur, image arrêtée au mètre voulu, aux km 108,08 à 108,2, 108,48 à 108,52 et 138,36 à 138,48 : l'abeille est entière sur les quinze images. Au km 138,4, elle vole au-dessus de la Loire, sans rien devant elle ;
au km 108,16, elle passe au ras des arbres de la rive.

**L'eau.** Regardée sur la Loire (km 16,2, 26,2, 36, 48,7, 69,4, 71,5 et 143), la Vienne (km 83,5), l'Indre (km 96,9, 100,9, 108, 109,6 et 112,2) et le Cher (km 126,7, de loin). Aucun arbre dans
l'eau, aucun trou, aucun bâtiment flottant. La Loire est survolée à 5,5 m au plus bas, la Vienne à 11 m, l'Indre à 20 m, le Cher à 10 m.

**Les câbles.** Des lignes à haute tension croisent le tracé 22 fois : km 9,4 (deux), 10,2, 59,1, 59,2, 59,4, 59,5, 60,6, 66,6, 67,3, 67,4, 70,6, 70,8 (deux), 91,8 (deux), 105,9, 108,7, 117, 117,7, 140,1 et 140,2.
Les pylônes sont à 64 m ou plus. Le jeu ne dessine ni pylône ni câble : rien ne se voit, vérifié à l'image au km 59,2. Du km 59,1 au km 59,5, le vol
est à 8 m du sol : l'abeille passe sous quatre lignes de suite. Ailleurs, elle est à 12 à 43 m du sol, et un vrai câble pourrait être à sa hauteur ; la donnée ne la donne pas.

**Turquant, les fausses tours.** Du km 57,7 au km 57,9, à 12 à 82 m de la ligne, 29 constructions de 3 à 7 m² ont une hauteur de 15 à 23 m dans la BD TOPO. Ce sont sans doute les cheminées et les appentis
des maisons creusées dans le rocher, mesurés depuis le bas de la falaise. À l'image, aux km 57,5 et 57,6, un groupe de tours sans fenêtre dépasse du village, à droite. La ligne n'en touche aucune. C'est la donnée, pas la
route : à trancher pour tout le réseau, par exemple en plafonnant la hauteur des constructions de moins de 8 m².
Deux autres tours étroites, de 11 et 17 m² et de 23 et 25 m, sont au km 141,8, à 10 m de la ligne ; ce qu'elles sont n'est pas vérifié.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 460 points ; 98 passages de commune, 146 reliefs, 252 bâtiments, 93 eaux |
| Emplacements d'objets | 507 (190 berges, 40 toits, 277 arbres) ; plus grand écart 2 508 m, à partir du km 46 |
| Carreaux | 467 : 459 nouveaux, 8 partagés avec `nantes-angers` |
| Carrés lointains | 88 : 48 nouveaux, 40 partagés avec `dev` |
| Poids ajouté | 31,9 Mo, soit **0,22 Mo par km** |
| Carreau le plus lourd | `432_6713`, à Angers : 287 Ko |

- **LiDAR HD** : quelques points comblés par le MNS corrélé dans dix carreaux. Aucun carreau sans arbre connu. Le détail est dans `referentiel/lignes/angers-tours/sources.md`.
- **Aucun carreau refait pour les décalages** : la nouvelle ligne demande les mêmes 467 carreaux et les mêmes 88 carrés lointains.
- **Aucune correction à la main dans les carreaux.** Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.
- Le service de l'IGN a répondu une fois « 400 » pendant la fabrication ; relancée, elle est allée au bout.

## Le budget du moteur

Mesuré par `budget-ligne.mjs`, villages posés, au pas de 100 m : 1 459 lieux, sur cinq tailles d'écran, puis 352 lieux pendant qu'un niveau de détail en remplace un autre. Tout ce compte est
refait sur la ligne corrigée, avec les mêmes pires vues. Au pas de 20 m, seulement : du km 0 au km 3,6 (avant la correction, qui n'y change rien), du km 107 au
km 109,5, du km 137,5 au km 139,5, du km 143 au bout, et 600 m autour d'Azay-le-Rideau et de Villandry. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles, pas de 100 m | 367 143, soit 82 % de la limite | km 0,2, carreau `432_6714`, ordinateur |
| Triangles, pas de 20 m | **395 852, soit 88 %** | km 0,22, même carreau, ordinateur |
| Appels de dessin | **136, soit 91 % de la limite** | km 3, carreau `434_6712`, ordinateur ; 136 aussi au pas de 20 m |
| Triangles, pendant un changement de niveau | 358 055 | km 0,9, ordinateur et téléphone couché |
| Appels, pendant un changement de niveau | 129 | km 2,8, ordinateur et téléphone couché |

**La route est lourde ailleurs qu'à Angers.** Au pas de 100 m, sur ordinateur : 356 567 triangles au km 19,9 (la butte de Gohier), 361 780 au km 96,4 (Ussé) et 365 711 au km 145,2 (Tours, carreau `524_6702` ; la relecture y comptait
366 144 au km 145,1, avant la correction). Au pas de 20 m, Tours monte à 376 695, au km 145,14, sur téléphone couché. Saumur est plus légère : 299 759.

Là où la ligne a bougé, au pas de 20 m, avant puis après la correction :

| Passage | Triangles au pire | Appels au pire |
|---|---|---|
| Km 107 à 109,5 | 320 514, puis 320 514 (km 107,16) | 129, puis 129 |
| Km 137,5 à 139,5 | 295 513, puis 295 704 (km 139,04) | 110, puis 109 |
| Azay-le-Rideau, km 111,7 à 112,3 | 327 803, puis 327 803 (km 111,78) | 126, puis 126 |
| Villandry, km 126,9 à 127,5 | 271 045, puis 263 949 (km 126,94) | 113, puis 114 |

Une vue tournée par le joueur n'est pas comptée.

## Ce qui se voit dans le jeu

Cinquante-sept images prises au moteur, toutes regardées ; six sont ici. Quinze autres, aux deux endroits corrigés, ont été regardées après la relecture. Aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,2) | Les toits d'Angers : l'endroit le plus lourd en triangles |
| `km-036.jpg` (km 36) | Cunault, le bras sud et la Loire entre ses îles |
| `km-048.jpg` (km 48,7) | Saumur : le quai, et le château sur sa butte |
| `km-083.jpg` (km 83) | Chinon : la forteresse en long sur son éperon, la ville et la Vienne |
| `km-097.jpg` (km 96,9) | Ussé : le château à droite, au bord de l'Indre et de la forêt |
| `km-126.jpg` (km 126,7) | Au-dessus des jardins de Villandry, vers le Cher |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs, en éclats, au milieu de la Loire, de la Vienne et de l'Indre** : sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface. D'autres routes le signalent.
2. **Les châteaux ressemblent à des immeubles** : toit de tuiles et rangées de fenêtres. Très visible à Saumur, à Chinon et à Luynes, où le château se lit comme une barre de dix étages. C'est la route des
   châteaux : c'est ici que ce défaut coûte le plus.
3. **Les jardins de Villandry sont un pré** : leurs carrés ne sont pas dans la donnée du sol.
4. **Des marches et des éclats clairs** au bord de l'eau, là où la berge coupe le relief (km 5,8, 48,7 et 83,5).
5. **Montsoreau, Candes et Fontevraud** passent sur le côté : sans tourner la vue, on les manque.
6. **L'aqueduc de Luynes ne se voit pas à l'image** au km 135,1, qui ne montre qu'un champ : ses piles, à 167 m, passent elles aussi sur le côté.

## Les gares

Neuf villages d'abeilles et l'arrivée à Tours, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans `referentiel/lignes/angers-tours/feuille-de-route.md`.
`node outils/villages.mjs angers-tours --controle` : « 9 villages, every check holds », sans aucune note.

- **Répartition** : quatre villages en bas (44 %), quatre entre deux (44 %), un en l'air (11 %) ; six sortes différentes, aucune plus de deux fois (22 %). Tout est dans la fourchette, sans phrase d'écart. Aucun `mast`.
  Avec cette ligne, le réseau de cet arbre est à 47 %, 40 % et 13 %.
- **Écarts** : 18,4 ; 15,0 ; 15,1 ; 15,1 ; 18,3 ; 15,0 ; 15,1 ; 15,2 ; 18,7 km. Deux sont à 15 000 m tout juste, la limite (Blaison à Gennes, Chinon à Ussé) : c'est le prix de neuf villages, un par grand lieu.
- **Après les décalages** : Azay-le-Rideau passe de 112 000 à 112 004 m, Villandry de 127 180 à 127 184 m, l'arrivée de 145 855 à 145 851,6 m. Les villages sont restés au même endroit sur le terrain ; les deux
  écarts de 15 000 m sont avant les décalages et n'ont pas bougé.
- **Toutes les sortes sont celles que l'outil propose.**
- **Les planchers** (`planchers.mjs`) : « free » partout. De 162 à 273 boîtes par village, toujours sous 280 ; le plus chargé est Manège-au-Nectar. Dolmen-au-Miel, en l'air, et Écailles-de-Miel n'ont que trois
  maisons, Fuseau-de-Cire quatre ; les autres en ont sept.
- **Vus dans le jeu**, à la descente, à l'arrêt et de dehors : les neuf villages et la gare d'arrivée, à Tours : aucun à déplacer. À Azay-le-Rideau, l'herbe recouvre le palier de la tour ; à Écailles-de-Miel, une seule des
  trois maisons se voit à l'arrêt ; à Fuseau-de-Cire, le câble cache l'abeille pendant la descente, un défaut de dessin du moteur.
- **Les neuf vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Cabernet-au-Miel, la passerelle fait 22 m au-dessus de la Vienne ; à Fuseau-de-Cire, 28 m, et le tube passe au-dessus du village.
- **Les grandes routes** : une seule gare est à moins de 100 m d'une autoroute ou d'une route à deux chaussées, **Angers**. Le nœud est à 72 m de l'axe de la voie de type autoroutier des berges (D323), mesuré ici sur la
  BD TOPO ; `nantes-angers` dit 83 m. Il est imposé. Ensuite vient Saumur, à 348 m d'une route à deux chaussées. L'arrivée à Tours est à 246 m.
- **Pour les routes voisines** : `nantes-angers` finit par un `canopy`, cette route commence par un `barge`. `rennes-angers` ne devra pas finir par un `barge`, et `tours-bourges` ne devra pas commencer par un `ledge`.
- **Ce qui n'a pas tenu** : pas de gare à Montsoreau et Candes, la confluence, ni à Luynes : chacune aurait cassé un écart.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé, les gares et leurs noms, sauf ceux d'Angers et de Tours, fixés pour tout le réseau.
- Neuf villages, le plus que la règle permette, plutôt que huit : avec huit, il fallait laisser Ussé ou Fontevraud.
- Les deux passages dans les cimes laissés tels quels, aux km 101,3 et 119,11 : l'abeille y reste visible.
- Les six images : cinq beaux lieux et l'endroit le plus lourd en triangles.

## Doutes

- **Le km 108,5** : 0,9 m seulement au-dessus d'une cime. L'image est bonne, mais c'est le point le plus serré des passages corrigés.
- **La longueur**, à 4,7 km de la limite : elle interdit Saché et Langeais.
- **Le nom « Fuseau-de-Cire »** s'appuie sur la légende qui place la Belle au bois dormant à Ussé ; « Blason-de-Cire » n'est qu'un jeu sur le nom de Blaison.
- **Le nom « Écailles-de-Miel »** ne se comprend que si l'on connaît les cuisines de Fontevraud, que le jeu ne dessine pas.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les passages corrigés ont été vus en images arrêtées, sur ordinateur, pas en vol continu.
- `carte.jpg` n'a pas été refaite : un décalage de 28 m y fait moins d'un point.
- Le dernier kilomètre et l'arrivée en vol au pont Wilson : la page de mesure ne part pas plus loin que le km 144,8.
- Aucun fait n'a été vérifié sur le web ; ceux dits de mémoire sont listés à la fin de la feuille de route.
- Les noms des sept villages inventés ont été cherchés dans deux couches de la BD TOPO (les lieux-dits et les zones habitées) : aucun lieu de ce nom. Pas ailleurs.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `angers-tours/`, depuis `referentiel/lignes/angers-tours/sources.md` ; les totaux de `carreaux/` (+ 459) et de `lointain/` (+ 48).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Angers → Tours, à passer à l'état fait ; 145,9 km tracés pour 98,2 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
