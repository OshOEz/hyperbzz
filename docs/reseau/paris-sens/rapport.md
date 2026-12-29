# Rapport de `paris-sens`

**Le tracé, la ligne et les 511 carreaux sont bons et restent tels quels** : la relecture du 2026-12-28 (`relecture.md`) n'y trouve aucun défaut critique et rien de périmé.
`make.py trace` ne reproche rien, et aucune vue habituelle ne dépasse le budget du moteur au pas de 100 m. **Deux défauts restent ouverts** : de faux arbres dans l'eau,
où le jeu accroche 84 de ses objets, et le raccord de Paris, trop serré. Le premier attend une décision d'OshOEz.

La route est dans `dev` depuis le 2026-12-27. Ce dossier est écrit après coup, le 2026-12-28 : rien n'a été refait pour lui.

L'idée : remonter l'eau qui passe à Paris jusqu'à découvrir que c'est l'Yonne, et quitter deux fois le fleuve pour un jardin, Vaux-le-Vicomte et Fontainebleau.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 156,5 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 3 850 m, le long de la dérivation de Courlon, un canal lui-même droit ; 2 000 m ailleurs | 4 000 m le long d'un fil droit, 2 000 m ailleurs |
| Part qui suit un fil | 68 % (Seine 36 %, Yonne 22 %, Loing 6 %, dérivation de Courlon 4 %, Almont 3 %) | 60 % au moins |
| Traversées de ville | 14,1 %, soit 22,1 km : Paris à Choisy, Melun, Fontainebleau, Montereau, Sens | 20 % |
| Lieux remarquables | 54, en 52 endroits : un tous les 3,0 km | un tous les 15 km |
| Plus long passage sans lieu | 9,7 km | 30 km |

Aucun virage ne dépasse 28 degrés en 100 m.

## Le profil du vol

Le vol va de 34 à 158 m d'altitude, le plus haut au km 92,8, en forêt de Fontainebleau ; environ 1 880 m de montée en tout. Recalculée le 2026-12-28 depuis l'IGN pour dessiner
`controle.jpg`, la ligne est identique à celle du dépôt, sur ses 1 566 points.

- **Un seul vrai pic, du km 20,8 au km 21,4**, à Vigneux : une tour de 66,5 m juste sous la ligne. L'abeille monte à 75 m du sol et redescend, à la pente maximale des deux côtés.
- **Une bosse au km 117,5** : le coteau de Surville, au-dessus de Montereau. C'est le vrai relief, voulu pour la vue.
- **Aucune plongée, aucune marche** : la pente ne passe jamais 15 %.
- La hauteur médiane au-dessus du sol est de 23,5 m. L'abeille passe 45 m en quinze endroits, 3,5 km en tout : de grands bois, ou un relief qui tombe.
- **De Moret à Sens, le dessus des arbres est en dents de scie** : c'est le modèle corrélé. La ligne les lisse : le vol n'y monte et n'y descend pas plus qu'avant Moret.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 566 points ; 134 communes, 157 reliefs, 538 bâtiments, 93 eaux |
| Emplacements d'objets | 577 (213 berges, 42 toits, 322 arbres) ; plus grand écart 4 683 m, à partir du km 90,7, en forêt |
| Carreaux | 511 : 503 faits pour cette route, 8 partagés avec `chartres-paris` |
| Carrés lointains | 93 : 47 faits, 46 partagés avec `chartres-paris` |
| Poids | 42,3 Mo (41,3 de carreaux, 1,0 de lointain), soit 0,27 Mo par km |
| Carreau le plus lourd | `655_6855` : 246 Ko |

LiDAR HD : absent de Moret à Sens, comblé par le MNS corrélé dans 175 carreaux. Le détail est dans `referentiel/lignes/paris-sens/sources.md`.

## Les gares

Huit villages pour 156,5 km, tous les 15,1 à 24,6 km ; le tableau est dans la feuille de route. `node outils/villages.mjs paris-sens --controle` : « 8 villages, every check holds ».

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 50 % (4) | 38 % (3) | 13 % (1) | deux fois, 25 % | 7 |
| Fourchette, 8 villages et plus | 35 à 50 % | 35 à 55 % | 5 à 15 % | 30 % au plus | 5 au moins |

- **Les sortes** sont toutes celles que l'outil propose.
- **Les voisins** : trois routes arrivent à Paris, `chartres-paris` par des pilotis, `rouen-paris` par des toits, `amiens-paris` par une corniche ; le premier village d'ici est une clairière. Le dernier est une
  barge ; le premier de `sens-auxerre` est sur les toits.
- **Signalé, non refusé** : à Paris, la ligne tourne de 5,5° à la gare, pour 5 voulus. C'est le nœud, il ne bouge pas.
- **Ce qui n'a pas tenu** : une gare au point de vue de Surville même (km 117,5), à moins de 15 km de Moret (km 103,02).
- **Moret avancé de 20 m après la relecture** : la passerelle fait 20 m au lieu de 34.
- **Vues de dessus, toutes regardées** : à Moret, la passerelle fait 34 m, au-dessus de l'eau et de la berge ; à Montereau, les maisons sont serrées entre des toits et des arbres, et la maison 5 est à l'écart ; à Seine-Port,
  trois maisons, la règle en l'air, à 35 m du sol ; la vue au repos passe 10,5 m au-dessus des cimes.
- **Les arbres** : un outil d'atelier, hors du dépôt, qui compare chaque plancher aux cimes et aux toits tels que le moteur les dessine, ne trouve aucun plancher dedans. L'outil du dépôt, seul, ne le voit pas pour une clairière ou une corniche.
- **Pas vérifié** : les villages n'ont été vus que de dessus, pas dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Aucune sorte neuve** proposée, aucun emblème.
- **La ligne pour `SOURCES.md`** : « `paris-sens/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Pour `reseau.json`** : Paris → Sens, état et kilomètres inchangés, 156,5 km.

## Le budget du moteur

Mesuré le 2026-12-28 par `budget-ligne.mjs` sur toute la ligne, au pas de 100 m, avec le moteur de `dev` du jour : 1 565 lieux, sur cinq tailles d'écran, puis 382 lieux
pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 378 284 | km 55,9, carreau `674_6825`, ordinateur et téléphone couché : l'entrée de Melun |
| Appels de dessin | 132 | km 41,1, carreau `665_6831`, ordinateur et téléphone couché : la forêt de Rougeau |
| Triangles, pendant un changement de niveau | 357 096 | km 0,3, carreau `652_6861` : Paris |

Cette mesure ne compte que la vue habituelle, et 100 m laissent passer des pointes : au pas de 20 m, `docs/passation.md` donne 400 698 triangles (km 94,6) et 133 appels.

**Un dépassement connu reste, hors de cette mesure** : 457 268 triangles, 1,6 % de trop, sur 10 m au km 2,03, carreau `653_6860`, quand la joueuse ou le joueur tourne la vue
pendant qu'un carreau change de niveau. Il est à régler avant que le jeu emprunte la route.

## Ce qui se voit dans le jeu

Quatorze images prises au moteur le 2026-12-28 (km 0,5, 26,7, 43, 55,9, 63,1, 78,7, 84,8, 102,5, 105, 117,5, 118,6, 140,3, 147,2 et 155,4), toutes regardées ; six sont ici. Aucun
trou dans le sol, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,5) | Paris : la Seine entre ses quais, un pont sous l'abeille ; quelques buissons posés sur l'eau |
| `km-056.jpg` (km 55,9) | L'endroit le plus lourd : les toits de Melun |
| `km-085.jpg` (km 84,8) | Le Grand Canal de Fontainebleau, pris dans sa longueur, entre deux rangs d'arbres |
| `km-103.jpg` (km 102,5) | Moret, au bord du Loing ; des arbres sur le pont, un autre dans l'eau |
| `km-119.jpg` (km 118,6) | Le confluent de la Seine et de l'Yonne, à Montereau, et le défaut le plus visible : des arbres sur le pont et des dizaines de buissons dans l'eau |
| `km-155.jpg` (km 155,4) | L'arrivée sur Sens par l'Yonne, l'île à droite ; des arbres dans l'eau |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

## Les défauts trouvés par la relecture, et leur suite

| Défaut | Suite |
|---|---|
| **De faux arbres** : 10 582 dans l'eau ou sur un pont, dans 300 carreaux sur 511. Ce sont des câbles, des ponts, des bateaux à quai et le bruit du modèle corrélé | **Attend une décision d'OshOEz** : un filtre dans le moteur et dans la fabrique. La relecture le recommande : aucun carreau à refaire, et tout le réseau en profite |
| **84 emplacements d'objets sur un arbre dans l'eau**, sur les 322 posés sur un arbre | **Attend la même décision** : le même filtre dans la fabrique, puis `emplacements.json` refait. Rien n'est changé d'ici là |
| **Des pylônes devenus des arbres géants**, km 109,6 à 111, jusqu'à 59,5 m | Même décision : il faut en plus un plafond de hauteur, car les pylônes ne sont pas dans les carreaux |
| **Le raccord de Paris** : `chartres-paris` arrive au cap 103, cette route repart au cap 167, soit 64 degrés pour 60 permis, et 13 m de marche | **Reste ainsi.** Aucun des 36 trajets de la collection ne passe par ce raccord (`docs/explorations/c3-jonctions.md`, qui mesure 66 degrés sur un autre pas). Si un trajet en a besoin un jour, c'est la fin de `chartres-paris` qu'il faut reprendre, pas ce départ |
| **Le dossier absent** | Écrit : ce rapport, ses images et `sources.md` |

Les mineurs sont laissés tels quels :

- la tour de Vigneux, km 21, que l'abeille survole au lieu de la contourner ;
- 60 m de vol dans les houppiers au bout du Grand Canal, km 85,34 à 85,40, et 20 m au km 72,2 ;
- un tracé pauvre de Vaux à la Seine, km 64 à 73 ;
- la tour Denecourt, belvédère de la forêt de Fontainebleau, laissée à 1,2 km de la ligne, au km 81,2 ;
- le dépassement du km 2,03, dit plus haut ;
- aucun arbre du km 119,5 au km 120,1, faute de donnée ;
- Vaux-le-Vicomte dessiné comme un immeuble, défaut du moteur ;
- pas de `relief.json`, les courbes de niveau de la carte du jeu : `make.py relief paris-sens` le fait sans téléchargement.

Reprendre la tour de Vigneux, le bois et la tour Denecourt demanderait de refaire toute la ligne : à grouper, seulement si OshOEz veut la tour Denecourt.

## Choix de l'agent

- Tout le tracé, et d'abord les deux détours par Vaux-le-Vicomte et Fontainebleau.
- La dérivation de Courlon suivie sur 3,85 km tout droit : la seule ligne de `ALLOWED` (`fabrique/tests/test_route.py`).
- Le départ de Paris vers l'est, par le petit bras, sous le flanc sud de Notre-Dame.
- Les six images : cinq beaux lieux et l'endroit le plus lourd en triangles. Le confluent est montré avec ses faux arbres.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le compte des faux arbres, les hauteurs au-dessus du sol et les causes viennent de la relecture : ils n'ont pas été recomptés ici.
- Les vues tournées n'ont pas été recomptées pour ce rapport.
- Les arcades de l'aqueduc de la Vanne (km 147,2) ne se voient pas dans l'image, et ni le donjon de Moret ni la cathédrale de Sens ne s'y reconnaissent à coup sûr.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Les durées de fabrication n'ont pas été notées à l'époque.

## À reporter dans les fichiers communs

- `docs/passation.md` dit encore que la route n'est pas relue.
- `referentiel/SOURCES.md` est déjà à jour pour cette route.
