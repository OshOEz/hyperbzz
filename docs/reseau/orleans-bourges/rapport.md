# Rapport de `orleans-bourges`

La route est faite : ligne, 488 carreaux, 100 carrés lointains, huit villages d'abeilles, documents. `make.py trace` ne reproche rien, aucune vue mesurée ne dépasse le budget du moteur,
aucun toit n'est traversé. Ce qu'il faut savoir d'abord :

1. **Un arbre frôlé au km 149,13**, à l'entrée de Bourges : l'abeille passe au bord droit d'une cime, 4,4 m sous son sommet, sur moins de 10 m. À l'image, juste avant et juste après, elle reste entière.
   Le décalage qui l'efface est donné plus bas : 6 m à gauche.
2. **Le nœud d'Orléans est sur le pont Royal**, à 4 m de l'axe d'une route à deux chaussées : il est imposé, la gare aussi.
3. **Des rubans clairs flottent sur la Loire et le Loiret** : c'est le moteur, pas la route. D'autres routes signalent le même défaut.

L'idée : remonter l'eau jusqu'à l'endroit où elle se cache. Le Loiret jusqu'à sa source, la Loire jusqu'à Sully, les étangs de Sologne avec le château de l'Abeille, puis les petites rivières du Berry
jusqu'à la cathédrale de Bourges.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 151,4 km, 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 850 m | 2 000 m |
| Part qui suit un fil | 83 % hors des villes, 81 % avec | 60 % au moins |
| Traversées de ville | 7 km, 4,6 % : km 0 à 3,3, km 147,7 à 151,4 | 20 % |
| Lieux remarquables | 44, en 40 endroits : un tous les 3,8 km | un tous les 15 km |
| Plus long passage sans lieu | 11,7 km, entre l'étang de Farges et l'église de Fussy | 30 km |

Les fils : la Loire 18 %, le Moulon 14 %, la Petite Sauldre 8 %, la Nère 7 %, l'Oizenotte 5 %, la Sange et l'ancien canal de la Sauldre 4 % chacun, puis onze autres de 1 à 3 %. Aucune droite n'a eu besoin
d'une ligne dans `ALLOWED`.

**Les kilomètres des tronçons** ; le détail est dans la feuille de route, aucun kilomètre n'a bougé depuis le tracé.

| Km | Morceau | Km | Morceau |
|---|---|---|---|
| 0 à 3,5 | Orléans et Olivet | 71,3 à 77,8 | Le Surget, l'Abeille, l'étang du Puits |
| 3,5 à 7,1 | Le Loiret, jusqu'à sa source | 77,8 à 84 | L'ancien canal de la Sauldre, Argent |
| 7,1 à 14,8 | La Dhuy, le Val, le Bras de Bou | 84 à 93,8 | L'Oizenotte, Aubigny |
| 14,8 à 29,4 | Sandillon, puis la Loire et Jargeau | 93,8 à 102,2 | La Nère, jusqu'à la Verrerie |
| 29,4 à 37,5 | Châteauneuf, la Bonnée, Germigny | 102,2 à 111 | Le plateau, sans fil |
| 37,5 à 51 | La Loire, Saint-Benoît, Sully | 111 à 113,3 | Les Courioux, La Chapelle-d'Angillon |
| 51 à 56,8 | Le Panama et ses étangs | 113,3 à 127,2 | La Petite Sauldre, la forêt de Menetou |
| 56,8 à 71,3 | La Sange, la Gravotte, Cerdon | 127,2 à 149,2 | Menetou-Salon, le Moulon |
| | | 149,2 à 151,4 | Bourges |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; moins de 30 degrés visés, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `bourges` | cette route, cap 126 | `bourges-moulins`, cap 134 | **8 degrés** : tenu |
| `orleans` | aucune route n'est encore dessinée | cette route, cap 176 | la suivante devra finir entre 146 et 206 |

À Bourges, cette route finit à 188,8 m d'altitude et `bourges-moulins` repart à 190,4 m : une marche de 1,6 m. Sur la ligne, entre deux segments de 100 m, les plus forts virages font 40 degrés au km 14,8 et 37 au km 57,6.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m sur les carreaux. Le vol va de 102 à 326 m, avec 1 486 m de montée en tout. La hauteur médiane au-dessus du sol est de 28 m, la plus petite de 5,5 m, sur la Loire
au km 39,3, la plus grande de 47 m, au km 101,7.

- **Deux vrais sommets**, aux km 104 (le haut du plateau, 326 m) et 109 : le relief du Pays-Fort. Aucun pic étroit, **aucune marche** : la pente ne dépasse jamais 14,5 % (km 31,2).
- **Une plongée** : au km 128,2, on descend du bois vers Menetou-Salon, à 14 %, avant de remonter aussitôt.
- **Des dents de 20 à 40 m dans le Val**, du km 0 au km 50 : l'abeille monte au-dessus des bois et des bourgs, puis redescend sur l'eau. Les plus marquées sont aux km 31 à 32 (Châteauneuf), 40,8 et 42,8.
- **Des plats à moins de 7 m du sol ou de l'eau** : km 10,2 à 11,2, 26,9 à 28,4, 39 à 39,7, 41,2 à 42,5, 45 à 45,7 et 46 à 47,3, et quatre plus courts. Tous dans le Val de Loire.
- **Aucun toit traversé** (`toits.mjs`). Au plus près, l'abeille est à 4,6 m au-dessus d'un toit, vers le km 150,5, au bord d'un immeuble de 25 m : à l'image, son toit et sa façade remplissent un instant le bas de
  l'écran, à droite, et l'abeille reste devant.

**Les immeubles d'Orléans**, km 0,4 à 0,55, de 26 à 29 m : l'abeille passe 7,3 m au-dessus du plus haut. Vu à l'image des km 0,44 et 0,53 : l'avenue, puis les toits, rien ne coupe l'écran.

**L'arbre du km 149,13** (`cimes.mjs` : 2 m en tout, 4,4 m sous le sommet). Mesuré à côté de la ligne : la cime est à droite, du km 149,106 au km 149,138, et l'aile droite la touche. Regardé sur cinq images,
du km 149,1 au km 149,3 : avant, de grandes cimes couvrent le tiers droit de l'écran ; après, la vue est libre sur Bourges. L'instant exact n'a pas été saisi.
De 4 à 8 m à gauche, il reste 2,7 m au-dessus de toutes les cimes, du km 149,05 au km 149,2. Le décalage exact, avec l'outil d'atelier : `python3 ../bosse.py orleans-bourges 148900 149350 6`, soit 6 m à gauche au km 149,13. **Il n'est pas
fait** : l'abeille reste visible, et il faudrait refaire la ligne. Il ne touche aucune gare, mais change un peu la longueur, à recopier dans la dernière entrée de `villages.json`.
Trois autres cimes passent juste dessous, à 0,6 m (km 34,9) et à 1,8 m (km 1,56 et 101,16). Au km 32,17, l'axe est libre, mais à 1 m à gauche une cime dépasse l'abeille de 0,9 m, sur 2 à 4 m.

**Les câbles.** Neuf croisements de lignes électriques. Le jeu ne dessine ni pylône ni câble, et la donnée ne dit pas la hauteur des câbles.

| Km | 7,7 | 10,9 | 27,9 | 54,1 | 58,5 | 85,6 | 94,3 | 98,4 | 144,7 |
|---|---|---|---|---|---|---|---|---|---|
| Tension, en milliers de volts | 90 | 90 | 90 | 400 | 90 | 63 | 63 | 400 | 90 |
| Hauteur de l'abeille au-dessus du sol | 24 à 32 m | 6 m | 6 m | 27 m | 29 m | 28 à 31 m | 33 à 35 m | 32 à 33 m | 29 à 30 m |

Aux km 7,7 et 27,9 il y a deux lignes de suite. Aux km 10,9 et 27,9, elle passe sans doute dessous. Ailleurs, un vrai câble pourrait être à sa hauteur.

**Les pylônes et les antennes.** Aux km 8, 14,5, 94,3, 104,2 et 147,6, regardés à l'image : ni mât, ni arbre bizarre à leur place, rien sur le passage. Au km 147,6, deux arbres de 36 m sont dans la donnée, à 85 m de la
ligne et à peu près là où est l'antenne : le LiDAR l'a peut-être prise pour un arbre. Cela ne gêne pas.

**L'eau.** Regardée sur la Loire (km 0,1, 17,9, 23, 27,8 et 45,5), le Loiret (km 3,9), les douves de Sully, la Sange (km 61,5), le Surget (km 73,8), et les étangs du Puits, de la Verrerie, de La Chapelle-d'Angillon et de Farges. Aucun arbre
dans l'eau, aucun trou, aucun bâtiment flottant. Deux choses y ressemblent sans l'être : deux arbres au milieu de l'étang de La Chapelle, sur un îlot, et une petite tour ronde les pieds dans les douves de Sully.

**Le plateau, km 103 à 111**, le long passage sans fil : aux km 104,2 et 107, on voit un verger, un étang, des haies, la lisière de la forêt et des chaumes. Ce n'est pas vide, mais aucun monument ne s'y voit de face.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 515 points ; 135 passages de commune, 152 reliefs, 120 bâtiments, 86 eaux |
| Emplacements d'objets | 448 (127 berges, 45 toits, 276 arbres) ; plus grand écart 2 983 m, à partir du km 23,5, sur la Loire |
| Carreaux | 488, 26,6 Mo : 479 nouveaux, 9 partagés avec `bourges-moulins` |
| Carrés lointains | 100, 1,0 Mo : 20 nouveaux, 80 partagés avec `dev` |
| Poids ajouté à `dev` | 25,3 Mo (25,1 de carreaux, 0,2 de lointain), soit **0,17 Mo par km** |
| Carreau le plus lourd | `654_6664`, à Bourges : 265 Ko, déjà dans `dev` ; le plus lourd des nouveaux est `618_6756`, à Orléans : 214 Ko |
| Durées | 2 min pour la ligne, 1 h 19 pour les carreaux, sans relance |

LiDAR HD : des points comblés par le MNS corrélé dans deux carreaux, `628_6751` et `629_6752`, du km 16,7 au km 16,9 et du km 17,9 au km 18,4, sur la Loire. Aucun carreau sans arbre connu. Un point du relief corrigé à la main, de 0,1 m, au bord du carreau `658_6737`, à 850 m de la ligne, pour joindre son voisin : le détail est dans `sources.md`.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs`, villages posés, au pas de 100 m, avec le moteur de `dev` du jour : 1 514 lieux sur cinq tailles d'écran, puis 368 lieux pendant qu'un niveau de détail en remplace un autre. Au pas de 20 m, du km 78 au km 79 et du
km 149 au km 151,3. **0 vue au-dessus** de 450 000 triangles ou de 150 appels : aucun écart de ligne à chercher.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles, pas de 100 m | 399 030, soit 89 % de la limite | km 149,9, carreau `653_6665`, ordinateur |
| Triangles, pas de 20 m | **410 360, soit 91 %** | km 150,16, même carreau, ordinateur et téléphone couché |
| Appels de dessin, pas de 100 m | 137, soit 91 % | km 78,5, carreau `654_6720`, ordinateur et téléphone couché |
| Appels de dessin, pas de 20 m | **138, soit 92 % de la limite** | km 78,54, carreau `654_6719`, ordinateur |
| Triangles, pendant un changement de niveau | 382 354 | km 149,9, ordinateur |
| Appels, pendant un changement de niveau | 131 | km 78,5, ordinateur et téléphone couché |

L'entrée de Bourges est lourde parce que toute la ville est devant soi. Une vue tournée par le joueur n'est pas comptée.

## Les gares

Huit villages d'abeilles et l'arrivée à Bourges, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau et les raisons sont dans la feuille de route.
`node outils/villages.mjs orleans-bourges --controle` : « 8 villages, every check holds », sans aucune note.

| Km | Village | Sorte | Maisons | Pièces | Autoroute ou route à deux chaussées la plus proche |
|---|---|---|---|---|---|
| 0 | Vinaigre-au-Miel, à Orléans | `barge` | 7 | 228 | **4 m** : le pont Royal, nœud imposé |
| 16,4 | Levée-des-Butineuses, à Sandillon | `clearing` | 7 | 187 | 300 m |
| 31,4 | Mariniers-de-Propolis, à Châteauneuf-sur-Loire | `roofs` | 7 | 255 | 2,6 km |
| 49,5 | Charpente-de-Cire, à Sully-sur-Loire | `stilts` | 7 | 274 | aucune dans les carreaux |
| 73,8 | Abeille-en-Sologne, à Cerdon | `canopy` | 7 | 262 | aucune dans les carreaux |
| 92,8 | Chardon-au-Nectar, à Aubigny-sur-Nère | `roofs` | 7 | 262 | aucune dans les carreaux |
| 113,3 | Angillon-sur-Nectar, à La Chapelle-d'Angillon | `barge` | 7 | 232 | 487 m |
| 129,2 | Salon-des-Essaims, à Menetou-Salon | `air` | 3 | 158 | aucune dans les carreaux |
| 151,4 | Vitrail-de-Miel, à Bourges | arrivée | | | 205 m |

- **Répartition** : quatre villages en bas (50 %), trois entre deux (38 %), un en l'air (13 %) ; six sortes différentes, aucune plus de deux fois (25 %). Tout est dans la fourchette, sans phrase d'écart. En bas, c'est la limite haute.
  Avec cette ligne, le réseau de cet arbre est à 47 %, 40 % et 13 %.
- **Toutes les sortes sont celles que l'outil propose.** Aucun `mast`, aucun emblème.
- **Écarts** : 16,4 ; 15,0 ; 18,1 ; 24,3 ; 19,0 ; 20,5 ; 15,9 ; 22,2 km. Celui de Sandillon à Châteauneuf ne tient qu'à 20 m près : 15 020 m.
- **Les planchers** (`planchers.mjs`, un outil d'atelier) : « free » partout, moins de 280 pièces partout.
- **Les huit vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Châteauneuf, la passerelle fait 18 m et mène de la plateforme aux toits. À Châteauneuf, à Sully, à Cerdon et à Aubigny, des maisons sont sous le tube.
- **Vus dans le jeu** le 2026-12-30, les huit et l'arrivée : à la descente, à l'arrêt et du dehors. À Sully, une passerelle pour piétons, au-dessus des douves, traversait l'auberge et le pied de la tour, et se voyait derrière l'abeille assise ; aucun
  contrôle ne connaît les ponts. Le village a reculé de 160 m, du mètre 49 640 au mètre 49 480, sur la Loire : plus rien ne le traverse. À Orléans, la tour est à 2 m du quai, sans passerelle dessinée, et le pont Royal passe à droite : le nœud ne bouge pas.
- **La vue ne fait pas le tour** à Châteauneuf, à Cerdon et à Aubigny : un obstacle la borne.
- **Ce qui n'a pas tenu** : une pente raide (`ledge`) à Châteauneuf, essayée en huit points, met à chaque fois des planchers dans les arbres ; le village est donc sur les toits. Le village en l'air n'a que trois maisons, comme toujours. Pas de gare à
  Saint-Benoît, à la source du Loiret ni à la Verrerie : chacune aurait pris la place d'un voisin.
- **Pour les routes voisines** : `bourges-moulins` commence par un `clearing`, celle-ci finit par un `air`. Une route qui arrivera à Orléans ne devra pas finir par un `barge`.
- **Sorte neuve proposée** : aucune.

## Ce qui se voit dans le jeu

Quarante-huit images prises au moteur, toutes regardées ; six sont ici. Aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,4) | L'avenue Dauphine et ses arbres, entre les immeubles d'Orléans |
| `km-023.jpg` (km 23,1) | La Loire devant Jargeau, et le pont |
| `km-074.jpg` (km 73,8) | Le Surget dans les bois, là où est le village de l'Abeille |
| `km-083.jpg` (km 82,9) | Le château d'Argent, au bord de la Sauldre |
| `km-102.jpg` (km 102,5) | L'étang de la Verrerie et la forêt |
| `km-150.jpg` (km 149,9) | L'endroit le plus lourd en triangles : Bourges, et les deux tours de la cathédrale |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs, en éclats, au milieu de la Loire, du Loiret et de l'étang de Farges** : sans doute l'axe du cours d'eau, dessiné à la hauteur de la surface.
2. **La Loire est pleine d'un bord à l'autre** : les bancs de sable dont parle la feuille de route ne se voient pas.
3. **Les châteaux ressemblent à des immeubles** : très visible à Argent (`km-083.jpg`) et à Menetou-Salon.
4. **Les deux tours de la cathédrale de Bourges sont deux barres grises sans détail** : on les voit pourtant de loin, dès le km 149.
5. **Des ponts de guingois** sur les douves de Sully : leurs planches suivent le bord de l'eau.

## Choix de l'agent

- Tout le tracé, les gares et leurs noms, sauf ceux d'Orléans et de Bourges, fixés pour tout le réseau.
- Huit villages plutôt que dix : avec dix, les écarts seraient de 15,1 km partout, et ni Sully ni l'Abeille n'auraient leur place.
- L'arbre du km 149,13 laissé tel quel, avec son décalage donné.
- Les six images.

## Doutes

- **Le km 149,13** et le toit du **km 150,5** : à juger en volant.
- **Sandillon à Châteauneuf, 15 020 m** : si la ligne est refaite, cet écart est le premier à recontrôler.
- **Le nom « Abeille-en-Sologne »** reprend celui d'un vrai château, l'Abeille, ajouté d'un mot. C'est voulu.
- **Le nom « Chardon-au-Nectar »** ne se comprend que si l'on connaît le passé écossais d'Aubigny.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, avec le palais Jacques-Cœur et l'arrivée au pied de la cathédrale : la page de mesure ne part pas plus loin que le km 150,3.
- Le château de Sully, à 77 m de la ligne : sur nos deux images, le panneau de mesure couvre le côté où il est.
- La hauteur des câbles, absente de la donnée.
- Le décalage du km 149,13 est un calcul sur les carreaux d'aujourd'hui ; il n'a pas été essayé.
- Aucun fait n'a été vérifié sur le web ; ceux dits de mémoire sont listés dans la feuille de route.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `orleans-bourges/`, depuis `referentiel/lignes/orleans-bourges/sources.md` ; les totaux de `carreaux/` (+ 479) et de `lointain/` (+ 20) ; au tableau des corrections du relief, la ligne de `sources.md`.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Orléans → Bourges, à passer à l’état fait ; 151,4 km tracés pour 103,5 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
