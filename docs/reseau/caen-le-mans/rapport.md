# Rapport de `caen-le-mans`

**La ligne, les 636 carreaux et les onze villages sont faits. Aucune vue comptée ne dépasse le budget du moteur, aucun toit ni aucun arbre n'est traversé, aucun arbre ne cache l'abeille dans la vue habituelle.** La ligne a été écartée des arbres en onze
endroits avant de poser les villages.

L'idée : d'une fausse montagne à l'autre. On remonte l'Orne à travers la Suisse normande, on passe la crête à Carrouges, puis on redescend par le Sarthon et la Sarthe à travers les Alpes mancelles.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 211,7 km (211 663,6 m), 1,54 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m, à l'approche des sources du Sarthon (km 112) | 2 000 m |
| Part qui suit un fil | 95 % (Orne 39 %, Sarthe 30 %, Sarthon 14 %, Udon 11 %, Rosay Nord 3 %, Rouvre 2 %) | 60 % au moins |
| Traversées de ville | 2,4 km, soit 1,1 % : Caen, km 0 à 2,4 | 20 % |
| Lieux remarquables | 58, en 54 endroits : un tous les 3,9 km | un tous les 15 km |
| Plus long passage sans lieu | 14,8 km | 30 km |

**Les raccords** (`raccords.py`) : cette route arrive au Mans au cap 150°, `le-mans-tours` repart au cap 160° : **10°**. On veut 30° au plus, 60° est la limite. Aucune route n'arrive à Caen : le réseau y commence, au cap 167°.
En hauteur, il y a **une marche de 19,7 m au Mans** : cette route y arrive à 71,2 m d'altitude, `le-mans-tours` en repart à 90,9 m. Le réseau en a de semblables, 33,7 m à Sens et 18,4 m à Tours.

## Les tronçons

| De | À | Le fil |
|---|---|---|
| 0 | 2,4 | Caen |
| 2,4 | 55,5 | L'Orne, vers l'amont, puis la Suisse normande à partir du km 29 |
| 55,5 | 59,6 | La Rouvre, jusqu'à la roche d'Oëtre |
| 59,6 | 62,4 | Le plateau d'Oëtre |
| 62,4 | 87,6 | L'Orne : les gorges de Saint-Aubert, le lac de Rabodanges, les derniers méandres |
| 87,6 | 90,3 | Écouché |
| 90,3 | 108,4 | L'Udon, vers l'amont |
| 108,4 | 113,8 | Carrouges et la crête |
| 113,8 | 134,5 | Le Sarthon, vers l'aval |
| 134,5 | 162 | Saint-Céneri, puis la Sarthe dans les Alpes mancelles et ses grandes boucles |
| 162 | 170,3 | Fresnay, puis la Hutte |
| 170,3 | 176 | Le Rosay Nord |
| 176 | 210 | La Sarthe, sauf une boucle coupée au km 188 |
| 210 | 211,7 | Le Mans |

Le détail est dans la feuille de route.

## La correction du tracé

Faite avant les villages, le 2026-12-30, avec l'outil d'atelier `bosse.py`, en une seule fois. 41 points de `trace.json` bougent ; aucun carreau ajouté ni refait. La ligne gagne 20 m.

| Km (avant) | Le défaut | L'écart, au plus |
|---|---|---|
| 2,26 | Une cime à 0,2 m sous elle, comptée avec ses ailes | 12 m à gauche |
| 3,0 à 3,25 | Une rangée de cinq très grands arbres au bord de l'Orne, à la sortie de Caen : elle en traversait quatre, jusqu'à 9,8 m sous la cime, et la caméra entrait dans le cinquième | 20 m à gauche |
| 47,86 | Une cime à 0,3 m | 8 m à gauche |
| 52,53 | Une cime touchée, de 0,8 m | 8 m à droite |
| 60,1 | L'orée du bois d'Oëtre, 3,8 m dans une cime | 80 m à droite |
| 69,07 | 4,6 m dans une cime, au-dessus du barrage de Rabodanges | 25 m à gauche |
| 119,5 | 1,0 m dans une cime du Sarthon | 16 m à droite |
| 137,26 | 0,2 m | 16 m à gauche |
| 177,7 | Une cime à 0,3 m | 12 m à gauche |
| 187,0 | 3,3 m dans une cime | 16 m à gauche |
| 201,53 | La caméra dans un arbre isolé, de 2,6 m | 8 m à gauche |

**80 m au km 60** au lieu des 60 voulus : sur ce bord de plateau, aucun écart de 60 m ou moins, sur plus de 500 essayés, ne laissait plus de 1 m.

**La recherche** a été faite tous les 2 m sur toute la ligne, avec les arbres que le moteur plante : sous l'abeille et ses ailes, entre la caméra et elle, et autour de la caméra. Avant : douze passages. Après : aucun. `cimes.mjs` : 0 m sous les cimes, contre 76.
`toits.mjs` : 0 toit traversé. Aux endroits repris, il reste 3 m au moins, sauf aux km 69,1 (2,1 m) et 137,3 (2,3 m). **Trois autres passages, non repris, gardent un mètre ou moins** : km 46,4 et 185,9 (0,8 m), km 103,0 (1,0 m). Au km 46,4 et au km 185,9, les écarts essayés, jusqu'à 20 m, ne donnaient pas 3 m.

**Les points signalés à la relecture du dessin** :

- **km 9,1**, le pylône de 400 kV : le moteur ne dessine ni pylône ni câble. La ligne passe au-dessus d'un bois du bord de l'Orne, la vue est libre.
- **km 59 à 60** : la montée sous la roche d'Oëtre est propre, au-dessus d'un bois épais ; l'orée, au km 60,1, est corrigée.
- **km 210,9** : la tribune du stade reste à 39 m et l'antenne-relais à 96 m. Rien ne gêne.
- **L'arrivée au Mans** : la cathédrale, avec ses hauteurs retrouvées (36 et 51 m), est à 292 m du bout de la ligne et se voit de loin, en face, dès le km 210,4. La ligne ne la survole pas. Le carreau `491_6771` est celui de `dev`, intact.

## Le profil du vol

Le vol va de 11 m d'altitude (km 4,6, sur l'Orne) à 328 m (km 112,3, la crête) ; 2 700 m de montée en tout.

- **Aucun pic parasite.** Les sommets étroits du profil sont de vrais reliefs : km 29 (le coteau de Thury-Harcourt), 60 (Oëtre), 80,5 (le Haut du Château, à la Courbe), 82,5 (le Ménil-Glaise), 136 (la butte au-dessus de Saint-Céneri) et 159.
- **Une marche** : Oëtre, 100 m de montée en un kilomètre (km 59 à 60), puis presque autant de descente jusqu'à l'Orne.
- **Près du sol et loin de lui** : 2,6 km de vol en tout à moins de 8 m du sol, 5,5 m au plus bas (km 154,76) ; 113 m au plus haut, au bord du plateau d'Oëtre (km 59,73).
- **Un passage serré entre des arbres**, au km 159,1 : 3,9 m au-dessus des cimes, mais une cime dépasse la ligne de 5,3 m, à 12 m à droite. Aucun contact.
- **Aucune plongée plus raide que la règle** : 15 %, la pente maximale, aux km 59,3 à 59,7, 135,3, 136,8 et 158,8.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 368 passages de commune, 212 reliefs, 151 bâtiments, 113 eaux |
| Emplacements d'objets | 874 (411 berges, 43 toits, 420 arbres) ; plus grand écart 1 320 m, à partir du km 58,9 |
| Carreaux | 636 : 628 faits, 8 partagés avec `le-mans-tours`, tous au Mans et déjà dans `dev` |
| Carrés lointains | 113 : 41 faits, 72 partagés |
| Poids | 37,4 Mo ajoutés (37,0 de carreaux, 0,4 de lointain), soit 0,18 Mo par km. Avec les partagés : 39,9 Mo |
| Carreau le plus lourd | `490_6771`, au Mans : 293 Ko, partagé. Le plus lourd fait ici : `454_6903`, à Caen, 249 Ko |

LiDAR HD : complet, aucun trou. Un point du relief est corrigé à la main, au bord nord du carreau `473_6806`, de 119,4 à 119,3 m, pour joindre son voisin. Le détail est dans `referentiel/lignes/caen-le-mans/sources.md`. Pendant la fabrication, le service de l'IGN a répondu « 400 » deux fois au moins ; relancer a suffi.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs` sur toute la ligne corrigée, au pas de 100 m : 2 117 lieux sur cinq tailles d'écran, puis 519 lieux pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 391 323 | km 210,82, carreau `490_6772`, ordinateur et téléphone couché, au pas de 20 m : l'entrée du Mans ; 391 257 au pas de 100 m |
| Appels de dessin | 134 | km 75,9, carreau `462_6855`, ordinateur et téléphone couché : les méandres et les haies après Putanges. Même valeur au pas de 20 m, du km 75 au km 77 |
| Triangles, pendant un changement de niveau | 330 310 | km 209,4, carreau `490_6773` |
| Appels, pendant un changement de niveau | 133 | km 26,2, carreau `445_6884` : la forêt de Grimbosq |

## Les gares

Onze villages pour 211,7 km, tous les 15,0 à 24,8 km ; le tableau est dans la feuille de route. `node outils/villages.mjs caen-le-mans --controle` : « 11 villages, every check holds », sans aucune note. `planchers.mjs` : « free » partout ; de 135 à 278 boîtes, sous les
280 voulues.

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 5 (45 %) | 5 (45 %) | 1 (9 %) | 27 % | 6 |
| Fourchette, 8 villages et plus | 35 à 50 % | 35 à 55 % | 5 à 15 % | 30 % au plus | cinq au moins |

- **Dans l'ordre** : clairière, dans les arbres, en l'air, dans les arbres, barge, sur les toits, clairière, dans les arbres, sur les toits, sur pilotis, clairière. Aucun grand mât.
- **Un écart à la proposition de l'outil** : sur les toits à Saint-Léonard au lieu d'une corniche. Vu dans le jeu, le long rail de la corniche traversait un toit et cachait la moitié de l'abeille pendant la descente ; sur le toit, elle se voit entière. Revu dans le jeu.
- **Aux nœuds** : `le-mans-tours` commence en l'air depuis la reprise de `dev` du 2026-12-30, sur pilotis avant ; le dernier village d'ici est une clairière. Aucune route n'arrive à Caen.
- **Ce qui n'a pas tenu** : une corniche au pied de la roche d'Oëtre (km 57,56) et sur l'autre talus de Saint-Léonard (km 141,7) : l'auberge et des maisons y entraient dans les arbres. Rouvrou est donc dans les arbres, et Saint-Léonard à
  l'entrée du village. À Écouché, la première place demandait 339 boîtes, plus que les 320 du moteur : la gare a avancé de 200 m. Beaumont-sur-Sarthe n'a pas de village, pour tenir les écarts.
- **Trois gares déplacées**, pour des défauts que le contrôle ne voit pas, mesurés avant de les poser : au km 72,9, l'eau du lac est en pente dans les carreaux et montait de 0,6 m au-dessus du pont de la barge, qui est maintenant au km 73,6, 0,3 m au moins au-dessus de l'eau ;
  à Fresnay (km 162,5), la tour était à 26 m du quai, et le moteur ne dessine pas de passerelle pour un village sur pilotis : à 162,41, elle le touche ; à Saint-Marceau (km 187,1), le village était à cheval sur deux carreaux : à 187,18, il tient sur un seul.
- **Peu de jeu** : les deux derniers écarts font 24,8 et 24,5 km, et celui de Carrouges au Fault 15,02 km.
- **Les passerelles** : 12 m à Écouché, 8 m à Saint-Léonard, 4 m au plus ailleurs.
- **Les petits villages** : trois maisons à Clécy, comme souvent en l'air ; sept ailleurs.
- **Les grandes routes** : aucune gare à moins de 100 m d'une route à deux chaussées. La plus proche est à 173 m, à Caen, puis 254 m, à Écouché. Le bout, au Mans, est à 32 m d'une route à deux chaussées : le nœud est imposé, et on n'y dort pas ici.
- **Les noms** : aucun n'est déjà pris dans les arbres des autres routes ni dans le fichier des nœuds. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Vues de dessus, toutes regardées** : rien de mal posé.
- **Vus dans le jeu** le 2026-12-30, à la descente, à l'arrêt et de dehors : les onze villages et la gare d'arrivée, au Mans. Aucun plancher dans un arbre, un toit ou l'eau. À Fresnay, un poteau de la tour passe devant l'abeille pendant la descente, un défaut de dessin du moteur.
  À Carrouges et à Fresnay, des arbres cachent la vue de dehors, pas celle du jeu.
- **La ligne pour `SOURCES.md`** : « `caen-le-mans/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Aucune sorte neuve** proposée, aucun emblème.

## Ce qui se voit dans le jeu

Cinquante-cinq images prises au moteur le 2026-12-30 et toutes regardées, dont quatorze avant la correction. Aucun trou dans le sol, aucun bâtiment flottant, l'abeille entière partout après la correction. Six sont ici.

| Image | Ce qu'on voit |
|---|---|
| `km-043.jpg` (km 42,9) | L'Orne au pied des rochers des Parcs, à Clécy |
| `km-067.jpg` (km 67,4) | Les gorges de Saint-Aubert |
| `km-109.jpg` (km 109) | Le château de Carrouges, à gauche, et l'eau de ses douves |
| `km-137.jpg` (km 137,2) | La Sarthe au fond des Alpes mancelles |
| `km-162.jpg` (km 162,4) | Fresnay sur son rocher, dans le tournant de la Sarthe |
| `km-211.jpg` (km 210,6) | L'entrée du Mans, à 200 m de l'endroit le plus lourd ; la cathédrale sur l'horizon |

## Les défauts, et ce qu'il faudrait

| Défaut | Proposition |
|---|---|
| **Des bandes blanches en ligne sur l'eau**, sur l'Orne (km 8, 42,9, 52,5), le lac de Rabodanges (km 71,4, la plus visible) et la Sarthe (km 186,7) | Déjà signalées sur d'autres routes : sans doute le ruban du cours d'eau qui perce la surface. À régler dans le moteur, pour tout le réseau |
| **Un tronc ou deux au ras de l'eau**, au moulin de Chadenière (km 186,7) | Là où le contour de l'eau et le relief ne coïncident pas. Mineur |
| **Une nappe verte lisse à la place des arbres**, sur les pentes lointaines de Clécy, d'Oëtre et de Saint-Léonard | Le niveau de détail simplifié du moteur, déjà connu ; il se voit plus ici, où les versants boisés font face |
| **Les châteaux et les abbayes ressemblent à des immeubles** : Carrouges, Caen | Défaut connu du moteur |
| **Huit petites hauteurs douteuses** de bâtiments à moins de 300 m, sur 19 887 | La liste est dans `sources.md`. Rien n'a été corrigé |

## Choix de l'agent

- Tout le tracé, les places des onze villages et les noms des dix qui ne sont pas à un nœud.
- Les onze écarts de la ligne, leur côté et leur largeur, dont les 80 m du km 60.
- Saint-Léonard sur les toits plutôt qu'en corniche.
- Saint-Denis-sur-Sarthon placé près du château du Fault plutôt qu'au bourg ; Écouché plutôt que Vieux-Pont ; Fresnay plutôt que Beaumont.
- Les six images : cinq beaux lieux, et le plus près possible de l'endroit le plus lourd.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- **Le dernier kilomètre n'a aucune image de vol**, sauf la gare d'arrivée : la page de mesure ne part pas de si près du bout. Ni l'approche du pont, ni la muraille n'ont été vues. Seuls les toits, les arbres et le budget y ont été calculés.
- La recherche des arbres gênants ne vaut que pour la vue habituelle, pas pour une vue tournée ou éloignée par le joueur.
- Le budget est compté tous les 100 m, et tous les 20 m du km 75 au km 77 et du km 209 au bout. Les vues tournées n'ont pas été comptées.
- Les deux flèches de l'Abbaye aux Hommes, le Pain de Sucre et l'église de Saint-Céneri ne se reconnaissent pas à coup sûr dans les images.
- Une image, au km 3,2, a signalé que le curseur de la page ne bougeait pas ; elle est nette, et prise un peu plus loin.
- Ce que sont les très grands arbres du km 3, 35 m de haut et à une cinquantaine de mètres les uns des autres : de vrais peupliers, ou des mâts pris pour des arbres.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. La durée de fabrication complète n'a pas été relevée.
- Les faits cités de mémoire sont listés à la fin de la feuille de route. S'y ajoutent le transept de l'église d'Écouché et les hêtres de la forêt de Grimbosq, dans deux noms de villages.

## À reporter dans les fichiers communs

- `referentiel/reseau.json` : Caen → Le Mans, fabriquée, 211,7 km (il porte encore 143,9 et `todo`).
- `referentiel/SOURCES.md` : le paragraphe de `sources.md`, et la ligne des villages donnée plus haut.
- `referentiel/SOURCES.md`, tableau des bords : la ligne du carreau `473_6806`.
- `docs/passation.md` : la route est faite ; restent la relecture et les défauts du moteur ci-dessus.
