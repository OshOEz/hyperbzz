# Rapport de `le-mans-tours`

La route est faite : ligne, 378 carreaux, 82 carrés lointains, six villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris et aucun toit n'est traversé. Ce que l'agent
principal doit savoir :

1. **Le budget tient partout** : 145 appels de dessin au plus pour 150, 421 098 triangles au plus pour 450 000. La ligne a été écartée de 45 m dans la forêt de Bercé pour cela : le km 36,45 en
   demandait 151.
2. **L'abeille traverse encore des cimes** sur 46 m en tout, en quatre endroits, de 1,9 m au plus. Les deux arbres qui gênaient le plus, aux km 91,67 et 110,75, sont maintenant contournés.
3. **Deux croisements de câbles sont bas**, aux km 115,1 et 115,3 : l'abeille y vole de 7 à 19 m du sol, entre des pylônes de 25 à 30 m. La hauteur des câbles n'est pas dans les données : on ne sait pas
   si elle passe dessous ou à travers.

L'idée : aller d'une vallée à l'autre par les petites rivières, de la ville des 24 Heures au jardin d'un poète. La muraille du Mans, Bercé, le Loir, l'Escotais, la Choisille, et Saint-Cosme au bord de la Loire.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 120,8 km, 1,57 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 750 m | 2 000 m |
| Part qui suit un fil | 64 % ; 65 % avec les villes | 60 % au moins |
| Traversées de ville | 2,5 km, soit 2 % : Le Mans (km 0,1 à 2,6) | 20 % |
| Lieux remarquables | 49, en 45 endroits : un tous les 2,7 km | un tous les 15 km |
| Plus long passage sans lieu | 9,1 km | 30 km |

Les fils : le Loir 11 %, la Petite Choisille 11 %, l'Escotais 10 %, le Rhonne 8 %, la Veuve 6 %, le Dinan 5 %, la Choisille 5 %, l'Huisne 4 %, la Loire 3 %, la Sarthe 2 %. Aucune droite n'a eu
besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Le Mans → Tours : **du km 0 au km 120,8**. Les kilomètres de chaque morceau :

| Km | Morceau | Km | Morceau |
|---|---|---|---|
| 0 à 2 | La Sarthe, au Mans | 57,9 à 62 | Lhomme, la Rougeraie, la Chartre-sur-le-Loir |
| 2 à 6,7 | L'Huisne, jusqu'à l'Épau | 62 à 74,6 | Le Loir, le lac des Varennes, Sainte-Cécile |
| 6,7 à 11 | Le bois de Changé et la rocade | 74,6 à 83,5 | L'Escotais, avec Courcillon |
| 11 à 18,6 | Le pays des 24 Heures | 83,5 à 86,7 | Le vallon de la Clarté-Dieu |
| 18,6 à 28,1 | Le Rhonne | 86,7 à 94 | L'Escotais, la Roche-Racan |
| 28,1 à 36,2 | Vers Marigné-Laillé et Bercé | 94 à 98,6 | Neuillé-Pont-Pierre, le plateau |
| 36,2 à 42,5 | Le Dinan | 98,6 à 112 | La Petite Choisille |
| 42,5 à 50,1 | L'Hermitière, sous les chênes de Bercé | 112 à 117,5 | La Choisille, le bas de Saint-Cyr |
| 50,1 à 57,9 | La Veuve | 117,5 à 120,8 | La Loire |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `le-mans` | `caen-le-mans`, cap 150 | cette route, cap 160 | **10 degrés** |
| `tours` | cette route, cap 109 | `tours-bourges`, cap 110 | **1 degré** |

Ces deux voisines ne sont que dessinées : la marche en hauteur aux nœuds ne se connaît pas encore. Cette route part à 90,9 m et arrive à 61,7 m.

**Les virages** les plus forts, sur 100 m : 40 degrés au km 117,9, 39 au km 70,6, 31 au km 102,6, 30 au km 68,3.

## La correction du tracé

Faite le 2026-12-30, après `relecture.md`. Trois écarts, chacun rattrapé par un plus petit, tout près : la ligne garde sa longueur, 120 796,3 m, et aucun point ne bouge hors des trois passages. Les six
villages, leurs kilomètres et leurs places sont les mêmes. Aucun carreau n'est ajouté ni modifié.

| Passage | Écart au plus | Rattrapé par | Pourquoi | Avant | Après |
|---|---|---|---|---|---|
| km 34,1 à 37 | 45 m vers la droite au km 36,55 | 15 m vers la droite au km 34,4 | la forêt de Bercé, avant le Dinan | 151 appels de dessin, au km 36,447 | 145, au km 36,483 |
| km 91,2 à 93,1 | 28 m vers la gauche au km 91,67 | 10 m vers la gauche au km 92,7 | deux arbres sur la ligne | 6 m dans les cimes, 0,9 m au plus | aucun ; 2,3 m au moins au-dessus des cimes, 3 m de chaque côté compris |
| km 110,4 à 114,1 | 20 m vers la droite au km 110,76 | 1,5 m vers la gauche au km 113,8 | deux gros arbres sur la ligne | 28 m dans les cimes, 1,9 m au plus | aucun ; 6,3 m au moins, de même |

- **Le choix du km 36,45** : 300 écarts calculés, de 10 à 60 m, des deux côtés, le milieu entre les km 36,25 et 36,75. Vers la gauche, aucun ne passe sous 150, et 60 m montent jusqu'à 157. Vers la
  droite, 10 à 35 m ne donnent jamais mieux que 147. Le palier est entre 40 et 55 m, le milieu vers le km 36,5 ou 36,6 : 142 à 147 selon la forme. Les 45 m retenus donnent 145, et 145 aussi à 5 m près
  de chaque côté ; l'abeille y reste à 8 m au moins au-dessus des cimes. Le minimum trouvé, 141, demande 60 m. L'écart finit au km 36,9, avant que la ligne n'entre dans la trouée du Dinan : là, rien ne bouge.
- **Les km 91,67 et 110,75** : les 24 et 16 m proposés d'abord supposaient la hauteur de vol d'avant. La ligne refaite vole jusqu'à 9 m plus bas, une fois sortie des arbres, et une cime la dépassait encore
  à 3 m sur le côté dans un cas, à 5 m dans l'autre. Quatre mètres de plus suffisent.
- **Les lieux** : le château du Ronceray passe de 297 à 298 m, le dolmen de Marcilly de 251 à 250 m. Tous les autres gardent leur distance.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux. Le vol va de 53 m, au km 120,4 sur la Loire, à 201 m, au km 30,7, avec 1 508 m de montée en tout. La hauteur médiane au-dessus du sol est de 31 m,
la plus petite de 5,9 m, la plus grande de 67 m.

- **Le haut pays**, du km 28 au km 50 : quatre sommets entre 172 et 201 m, tous du vrai relief boisé.
- **Une plongée** : du km 48 au km 51, l'abeille descend de 172 à 88 m, de Bercé à la Veuve. C'est là que la pente est la plus forte, 15 m pour 100 m.
- **Un pic étroit, voulu** : l'éperon de Sainte-Cécile. Du km 70,4 au km 70,6, le sol monte de 49 à 90 m. L'abeille commence à monter 200 m avant, de 89 à 124 m, passe à 14 m au moins au-dessus des
  arbres, et redescend à 90 m au km 71,2. À l'image, ni mur ni feuillage devant elle : la forêt de l'éperon, puis tout le Loir et le lac (`km-070.jpg`). Un vrai moment de la route, avec un virage serré.
- **Aucune marche** : la pente ne dépasse 15 m pour 100 m nulle part.
- **Des dents de scie** de bois en bois et de haie en haie, presque partout. Le vol passe 970 m à moins de 8 m du sol, sur des champs nus, aux km 67,4, 77,4 à 78,3, 97,7 à 97,9 et 115,3. Au km 78,1, à
  5,9 m, le blé passe juste sous l'abeille.
- **Aucun toit traversé** (`toits.mjs`), les toits du vieux Mans et de Saint-Cosme compris, qu'elle frôle.

**Dans les arbres**, au pas de 2 m, 46 m en tout. Les images sont celles d'avant la correction, qui ne déplace pas ces quatre endroits de plus de deux mètres :

| Km | Longueur | Sous la cime, au plus | À l'image |
|---|---|---|---|
| 37,36 | 10 m | 0,5 m | Deux cimes l'encadrent, le passage est ouvert devant |
| 37,56 | 14 m | 1,9 m | Un gros arbre à droite, qui prend un quart de l'écran |
| 106,45 | 8 m | 0,2 m | Un arbre couvre le bas à droite, l'horizon est libre |
| 112,93 | 14 m | 0,4 m | Des cimes tout autour, rien ne remplit l'écran |

Les endroits que l'agent principal avait demandé de regarder, là où la ligne a été écartée :

- **Km 16,6 à 17,2** : l'abeille passe au-dessus d'un tapis de cimes, à 3,5 m au moins. Rien ne remplit l'écran.
- **Km 47,3** : au-dessus de la forêt, vue ouverte.
- **Km 53,5** : une lisière à gauche, la Veuve dessous. Rien à redire.
- **Km 54,2** : un grand arbre passe à droite, plus haut qu'elle, au bord de l'écran. Il ne gêne pas.
- **Km 112** : un arbre en bas à droite, la vue est ouverte sur la Membrolle.

Les deux points du km 37,4 demandent chacun un côté différent, à 200 m l'un de l'autre : aucun décalage simple ne les règle ensemble. Ils restent, comme les deux autres, où rien ne gêne la vue.

**Les câbles.** L'abeille en croise douze (lignes électriques et pylônes de la BD TOPO, relus sur la ligne d'aujourd'hui). Sa hauteur, à 60 m près de chaque croisement :

| Km | Tension | Hauteur au-dessus du sol | Pylônes voisins |
|---|---|---|---|
| 17,85 | 90 000 V | 33 à 36 m | 24 à 26 m |
| 17,90 | 90 000 V | 32 à 34 m | 24 à 26 m |
| 21,4 | 225 000 V | 37 à 38 m | 46 à 52 m |
| 23,55 | 90 000 V | 34 à 35 m | 22 à 26 m |
| 24,9 | 225 000 V | 27 à 31 m | 53 m |
| 28,3 | 225 000 V | 36 à 42 m | 52 m |
| 71,3 | 90 000 V | 26 à 35 m | inconnus |
| 72,6 | 400 000 V | 31 à 32 m | 47 m |
| 99,9 | 90 000 V | 23 à 27 m | 18 à 20 m |
| 102,0 | 400 000 V | 38 à 43 m | 49 à 60 m |
| 115,1 | 90 000 V | 10 à 19 m | 25 à 30 m |
| 115,3 | 90 000 V | 7 à 16 m | 30 m |

Du km 16 au km 18, où la ligne a bougé, elle passe plus haut que les pylônes. Partout, elle passe entre deux pylônes, à 55 m du plus proche au moins. Le jeu ne dessine pas les câbles.

**La voie rapide M37.** La ligne la coupe une fois, au km 114,2. Ailleurs, elle en passe à 114 m au plus près du km 112,9 au km 113,5, et à 129 m du km 115,8 au km 116,5. Aux images des km 112,9, 113,1,
114,1, 115,3 et 116,2, elle ne se voit qu'au croisement : le reste est des bois, des prés et la Choisille. **À la Membrolle, c'est une autre route qui se voit** : la départementale D938, à deux chaussées, passe
sous la ligne du km 111,4 au km 112,5. La feuille de route le dit maintenant.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 91 communes, 121 reliefs, 184 bâtiments, 55 eaux |
| Emplacements d'objets | 423 (102 berges, 41 toits, 280 arbres). Plus grand écart : 2 647 m, à partir du km 34,8 |
| Carreaux | 378, 24,6 Mo : 360 nouveaux, 18 partagés avec `dev`, autour de Tours |
| Carrés lointains | 82, 0,9 Mo : 28 nouveaux, 54 partagés avec `dev` |
| Poids ajouté à `dev` | 22,3 Mo (22,0 de carreaux, 0,3 de lointain), soit **0,18 Mo par km** |
| Carreau le plus lourd | `490_6771`, au Mans : 300 Ko |
| Durées | 4 min pour la ligne, 1 h 26 pour les premiers carreaux, relances comprises après deux erreurs 400 passagères de l'IGN ; la ligne corrigée ensuite n'a pas été chronométrée |

Le LiDAR HD couvre toute la route. **Un point du relief a été corrigé à la main**, de 0,1 m, au bord du carreau `490_6764`, pour joindre `491_6764` : le tableau est dans `sources.md`.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs`, après la correction du tracé, villages posés, avec le moteur de `dev` du jour : toute la route au pas de 100 m, 1 208 lieux sur cinq tailles d'écran, puis 289
lieux pendant qu'un niveau de détail en remplace un autre ; au pas de 5 m, les trois passages corrigés ; au pas de 1 m, du km 36,2 au km 36,9 et autour des autres pires vues. Celles-ci ont été cherchées
sur toute la route au pas de 4 m, sur ordinateur. **Aucune vue au-dessus.**

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 421 098 pour 450 000 | km 118,098, carreau `523_6701`, ordinateur : Saint-Cosme et la levée, Tours au fond. La première mesure, au pas de 100 m, disait 409 448 |
| Appels de dessin | **145 pour 150** | km 36,483, carreau `503_6747`, ordinateur : la forêt de Bercé ; et km 56,004, carreau `515_6742`, ordinateur et téléphone couché : la Veuve |
| Appels, téléphone debout | 131 | km 35,865 et 36,482, la forêt de Bercé |
| Triangles, pendant un changement de niveau | 405 600 | km 0,879, carreau `490_6770`, au Mans |
| Appels, pendant un changement de niveau | 135 | km 36,483 |

Un bois se dessine par cases de 250 m, et les arbres d'une case arrivent tous ensemble : l'image gagne alors une quinzaine d'appels en un mètre. En passant 45 m plus à droite, la ligne change l'ordre
d'arrivée des cases. Rien n'a été enlevé pour passer. La page de mesure, au même endroit, compte 98 à 101 appels sur ordinateur ; la cause de l'écart entre les deux n'a pas été cherchée, et c'est le
chiffre le plus sévère qui est gardé ici. La mesure regarde vers l'avant : les vues tournées par le joueur n'ont pas été comptées.

## Les gares

Six villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs le-mans-tours --controle` : « 6 villages, every check holds ».

| Km | Village | Sorte | Maisons | Pièces | Autoroute ou route à deux chaussées la plus proche |
|---|---|---|---|---|---|
| 0 | Plantagenêt-de-Cire, au Mans | `air` | 3 | 164 | 39 m, en ville : le nœud est fixé |
| 23,6 | Rhonne-au-Miel, à Teloché | `clearing` | 7 | 180 | aucune dans les carreaux voisins |
| 44,9 | Chênes-au-Nectar, à Saint-Vincent-du-Lorouër | `canopy` | 7 | 263 | aucune |
| 69,5 | Varennes-aux-Essaims, à Marçon | `barge` | 7 | 235 | 1,5 km |
| 88,9 | Roche-aux-Alvéoles, à Saint-Paterne-Racan | `ledge` | 7 | 265 | aucune |
| 104,3 | Choisille-au-Pollen, à Semblançay | `clearing` | 7 | 212 | aucune |
| 120,8 | Tuffeau-au-Miel, à Tours | arrivée | | | |

Ces distances ne comptent que les routes des neuf carreaux autour du village.

**Répartition** : trois villages en bas, deux entre deux, un en l'air, cinq sortes différentes, la même deux fois au plus. Dans la fourchette des routes de 4 à 7 villages.

`planchers.mjs`, un outil d'atelier hors du dépôt : « free » aux six lignes.

**Ce qui n'a pas tenu, ou se paie :**

- **Au Mans, deux choses**, que le nœud impose : le bord des carreaux est à 888 m pour 900 (« note, not refused ») ; une rue à deux chaussées passe à 39 m.
- **Au Mans, le village est passé des pilotis à l'air.** Vu dans le jeu, un pont routier traversait le village : la tour et l'auberge d'un côté, cinq maisons de l'autre. Le nœud ne bouge pas. Une clairière en
  ferait deux de suite avec Teloché, et en corniche une maison entre dans un obstacle. En l'air, le village passe au-dessus du pont et montre la ville ; il n'a que trois maisons. Revu dans le jeu.
- **Deux écarts à la proposition de l'outil**, un de plus que le cahier ne le permet : `air` au Mans au lieu de `stilts`, et `ledge` à Saint-Paterne-Racan au lieu de `air`. Les raisons sont dans la feuille de route.
  À Saint-Paterne-Racan, les maisons serrent un bâtiment et la vue ne fait pas le tour.
- **Des maisons sont sous le tube** à Semblançay, plus de 40 m plus bas. Rien ne se touche.
- Aucun `mast`, aucune sorte neuve proposée, aucun emblème.

Les six vues de dessus (`--image`) ont été regardées. Les six villages et la gare d'arrivée ont aussi été vus dans le jeu, à la descente, à l'arrêt et de dehors.

## Ce qui se voit dans le jeu

Quarante-six images prises au moteur le 2026-12-30, regardées une à une, puis sept autres après la correction du tracé, aux km 34,4, 36,45, 91,67, 92,7 et 110,71 à 110,75 : l'abeille y est entière et visible,
et plus aucun arbre ne la touche. Aucun trou dans le sol sous l'abeille, aucun bâtiment flottant, aucune erreur de console sur les dernières. **Un arbre est planté dans la Loire**, au km 119,6, à 4,5 m de la rive et
à 16 m à gauche de la ligne (carreau `524_6702`) : le moteur garde exprès les arbres jusqu'à 4 m de la rive, au carré près.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,15) | Le départ : les toits serrés du vieux Mans |
| `km-036.jpg` (km 36,45, après la correction) | Un des deux endroits qui demandent le plus d'appels : la forêt de Bercé vue d'en haut |
| `km-061.jpg` (km 61,6) | La Chartre-sur-le-Loir, serrée contre son coteau |
| `km-070.jpg` (km 70,7) | L'éperon de Sainte-Cécile, le Loir et le lac des Varennes |
| `km-088.jpg` (km 88,6) | L'arrivée au château de la Roche-Racan, au-dessus de l'Escotais |
| `km-118.jpg` (km 118,1) | L'endroit le plus lourd en triangles : Saint-Cosme, la levée et la Loire |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`. La carte date d'avant la correction : à son échelle, 45 m font un point de l'image.

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Le ciel à travers les bois lointains** : au loin, la nappe des bois montre des triangles de ciel, ou s'avance dans le vide au bord d'un coteau. Vu aux km 16,6, 61,6 (`km-061.jpg`) et 112.
2. **Des rubans clairs sur l'eau**, l'axe du cours d'eau dessiné à la surface : la Sarthe, l'Huisne, le Loir et la Loire. D'autres routes signalent le même défaut.
3. **Les monuments sont des immeubles à fenêtres** : la Roche-Racan a six étages, rien ne dit un château.
4. **Le pont de la D938 à la Membrolle** (km 112) : ses deux tabliers se touchent mal, une fente se voit entre eux.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par Bercé et le Loir.
- Les quatre villages du milieu, leurs places, leurs sortes et leurs noms. Ceux des deux bouts sont fixés pour tout le réseau.
- Écarter la ligne de 45 m dans Bercé pour les appels de dessin, plutôt que d'alléger la forêt.
- Rattraper chaque écart sur place, pour que rien d'autre ne bouge.
- 28 et 20 m aux km 91,67 et 110,76, au lieu des 24 et 16 m calculés d'abord.
- Laisser les 46 m qui restent sous les cimes.
- Les six images.

## Doutes

- **Le km 37,56** : un gros arbre prend un quart de l'écran, à droite. À juger en volant : c'est le plus gros de ceux qui restent.
- **Les km 36,48 et 56,0** : 145 appels, donc cinq de marge. Un moteur plus lourd les ferait passer au-dessus, et la ligne n'a pas d'autre côté à offrir dans Bercé.
- **Le château du Ronceray** : à 298 m, pour 300 au plus. Un écart de plus au km 34 le ferait sortir des lieux comptés.
- **La longueur**, 1,57 fois le vol d'oiseau pour 1,6 : il reste 2,6 km de marge.
- **Les dents de scie du vol** : à juger en volant, elles peuvent lasser.
- **Semblançay** : le village est à 1,5 km du bourg et du château, qu'on a déjà passés. Plus près, l'écart tombe sous 15 km.

## Les contrôles

Tous refaits après la correction du tracé : `make.py trace` ne reproche rien ; `villages.mjs --controle` : « 6 villages, every check holds » ; `planchers.mjs` : « free » partout ; aucun toit traversé ; les virages aux
nœuds n'ont pas changé, 10 et 1 degrés ; `node outils/check.mjs` est vert. Cinq des six images gardées datent d'avant la correction, à des endroits qu'elle ne touche pas.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée en vol, du km 119,7 au km 120,8, n'a pas été vue, sauf la gare : la page de mesure ne va pas plus loin.
- La hauteur des câbles.
- La marche en hauteur aux deux nœuds.
- Les arbres dans l'eau n'ont pas été comptés sur toute la route. Le moteur les filtre ; ce qu'il en reste n'a été cherché que sur les images, et au km 119,6.
- Les faits dits de mémoire, listés dans la feuille de route : aucun n'a été cherché sur le web.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `le-mans-tours/`, depuis `referentiel/lignes/le-mans-tours/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 360 et + 28, moins ce que les routes voisines
  auront apporté d'ici là) ; la ligne « `le-mans-tours/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` » ; au tableau des
  corrections du relief, la ligne de `sources.md`.
- `referentiel/reseau.json` : Le Mans → Tours, à passer à l'état fait ; 120,8 km tracés pour 81,7 inscrits.
- `caen-le-mans` : son dernier village ne doit pas être en l'air. `tours-bourges` : son premier ne doit être ni une clairière, ni une pente.
- `docs/passation.md` : l'état de la route, les 145 appels aux km 36,48 et 56, les 46 m sous les cimes, le ciel à travers les bois lointains.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
