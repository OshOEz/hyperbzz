# Rapport de `tours-bourges`

La route est faite : ligne, 676 carreaux, 114 carrés lointains, douze villages, documents. `make.py trace` ne reproche rien et les deux nœuds sont bien pris. Ce que l'agent principal doit savoir :

1. **L'abeille ne traverse plus aucun arbre ni aucun toit.** La ligne d'avant passait 152 m sous des cimes, en sept endroits. Elle a été écartée à neuf endroits, 170 m au plus.
2. **Le budget tient partout** : 147 appels de dessin au plus pour 150, 420 007 triangles au plus pour 450 000. Avant la correction, le km 82,9 demandait 152 appels.
3. **Une marche de 18 m à Tours** : `angers-tours` et `le-mans-tours` y arrivent à 61,7 m, cette route en part à 80,1 m. À Bourges, 1,5 m seulement.
4. **Sept croisements de câbles sont bas**, un au km 76,7 et six du km 195,8 au km 197,2 : l'abeille y vole de 6 à 15 m du sol. Le jeu ne dessine pas les câbles.

L'idée : le chemin des rois, de château en château, en changeant de rivière à chaque fois. La Loire, le Cher, l'Indre, l'Indrois, le Nahon, l'Yèvre.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 208,5 km (208 455,2 m), 1,55 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 850 m | 2 000 m |
| Part qui suit un fil | 76 % | 60 % au moins |
| Traversées de ville | 2,8 km, soit 1,4 % : Tours (km 0,7 à 2,7) et Bourges (km 207,6 à 208,4) | 20 % |
| Lieux remarquables | 60, en 57 endroits : un tous les 3,7 km | un tous les 15 km |
| Plus long passage sans lieu | 10,6 km | 30 km |

Les fils : le Cher 22 %, la Loire 12 %, l'Yèvre 10 %, le Nahon 8 %, l'Indrois 6 %, l'Indre 6 %, le Pilette 4 %, le ruisseau d'Orfeuil 3 %, le ruisseau de Boutineau 3 %, la Tourmente 2 %. Aucune droite
n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Tours → Bourges : **du km 0 au km 208,5**. Les kilomètres de chaque morceau :

| Km | Morceau | Km | Morceau |
|---|---|---|---|
| 0 à 1,8 | Tours | 81 à 87,7 | La forêt de Loches, le Liget |
| 1,8 à 24,5 | La Loire | 87,7 à 95 | L'Indrois, Chemillé, Montrésor |
| 24,5 à 28,5 | Amboise, Chanteloup | 95 à 99,9 | La Tourmente |
| 28,5 à 32,4 | La forêt d'Amboise | 99,9 à 121 | Le plateau, d'étang en étang, Luçay, Veuil |
| 32,4 à 38,5 | Les vignes, Civray | 121 à 137,1 | Le Nahon, Valençay |
| 38,5 à 40,4 | Le Cher, Chenonceau | 137,1 à 140,5 | Chabris |
| 40,4 à 47,3 | Le Pilette | 140,5 à 182,6 | Le Cher, Mennetou, Vierzon |
| 47,3 à 51 | Luzillé | 182,6 à 187,7 | Brinay, Foëcy |
| 51 à 56,7 | Le ruisseau d'Orfeuil | 187,7 à 207,1 | L'Yèvre, Mehun, Marmagne |
| 56,7 à 61 | L'Indrois | 207,1 à 208,5 | Bourges |
| 61 à 74,3 | L'Indre, Loches, Beaulieu | 74,3 à 81 | Le ruisseau de Boutineau |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage | Marche en hauteur |
|---|---|---|---|---|
| `tours` | `angers-tours`, cap 105 | cette route, cap 110 | **5 degrés** | 18,4 m vers le haut |
| `tours` | `le-mans-tours`, cap 109 | cette route, cap 110 | **1 degré** | 18,4 m vers le haut |
| `bourges` | cette route, cap 123 | `bourges-moulins`, cap 134 | **11 degrés** | 1,5 m vers le haut |

La marche de Tours vient des arbres et des toits de la rive, dès le km 0,16 : la hauteur de vol les voit venir 160 m avant. La route n'y peut rien sans changer la fabrique.

**Les virages** les plus forts, sur 100 m : 40 degrés au km 73,5, entre Loches et Beaulieu ; 34 au km 46,7 ; 33 aux km 73,4 et 90,8 ; 31 aux km 68,5 et 94,4.

## La correction du tracé

Faite le 2026-12-30, avant de poser les villages. Un arbre dessiné par le moteur est souvent plus large, et dans un bois plus haut, que ce que le LiDAR voit sur 20 m de large : c'est ainsi que la ligne en
traversait. Chaque écart est choisi parmi des dizaines, parfois des centaines d'essais calculés, hauteur de vol comprise. La marge est ce qui reste sous
l'abeille, 4 m de chaque côté compris, mesurée sur la ligne finale.

| Passage | Écart au plus | Avant | Après |
|---|---|---|---|
| km 75,3 à 76,1 | 26 m vers la droite, puis 6 | 44 m sous une cime, 3,7 m au plus | 5,5 m de marge |
| km 82 à 85,3 | 170 m vers la droite, puis 35 vers la gauche au retour | 62 m sous des cimes, 2 m au plus, et 152 appels au km 82,9 | On survole l'étang du Pas aux Ânes : 4 m de marge, 147 appels |
| km 88,9 à 89,7 | 16 m vers la droite, puis 25 | Une cime 4,7 m plus haute qu'elle, 4 m à gauche | 5,7 m de marge |
| km 91,1 à 91,7 | 8 m vers la gauche | Une cime 1,9 m plus haute, 4 m à droite | 13 m de marge |
| km 93,2 à 94,1 | 16 m vers la droite | Un arbre touché de 0,2 m une fois la ligne refaite | 5 m de marge |
| km 125,6 à 127,1 | 55 m vers la droite | 30 m sous des cimes, 0,8 m au plus | **2,3 m de marge** : c'est le seul sous 3 m. Aucun des 258 essais ne donne plus de 2,8 m |
| km 132,8 à 133,8 | 14 m vers la droite, puis 18 | 12 m sous une cime, 4,5 m au plus | 21 m de marge |
| km 179,6 à 180,3 | 8 m vers la droite, puis 12 | Une cime 1 m plus haute, 4 m à gauche | 6,9 m de marge |
| km 183,8 à 184,7 | 14 m vers la droite, puis 6 | 4 m sous une cime, 6,3 m au plus | 6,8 m de marge |

- **Contrôles refaits** : `cimes.mjs`, 0 m ; `toits.mjs`, aucun toit ; caps aux nœuds inchangés ; 1,55 fois le vol d'oiseau, comme avant. La route gagne 96 m, presque tous à l'étang et près de Valençay.
- **Un carreau de plus**, `557_6670` (29 Ko), au bord de la bande, à cause de l'écart de 170 m.
- **Deuxième passage** : après les premières images, cinq arbres restaient très présents à gauche. La ligne s'en écarte de 6 à 25 m de plus.
- **Regardés à l'image après correction** : km 75,6, 83,6, 89,3, 126,4, 133,1, 179,8, 184,2 et 184,3. L'abeille est entière et la vue ouverte partout. Le km 91,3 et le km 93,7 n'ont été vus qu'avant le deuxième
  passage, qui ne les touche pas.
- **Là où une cime reste à moins de 2 m sous elle**, sans la toucher : km 2,4, 33,7, 78,1, 86,8, 122, 122,3, 123,9, 129,9, 135,5, 153,4, 192,9 à 193, 205,9 et 207. Le plus serré : 0,2 m au km 33,7, à 4 m sur le côté.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux. Le vol va de 58 m, au km 23,7 sur la Loire, à 189 m, à l'arrivée, avec 2 457 m de montée en tout. La hauteur médiane au-dessus du sol est de
30 m, la plus petite de 5,5 m, la plus grande de 52 m.

- **Trois hauts pays** : la forêt d'Amboise (km 27 à 33, 155 m), le plateau de Nouans à Veuil (km 102 à 120, 186 m), l'arrivée à Bourges.
- **La plus forte marche** : l'éperon d'Amboise, au km 24,3. L'abeille quitte le fleuve et monte de 15 m pour 100 m, le maximum permis. C'est voulu : on passe au-dessus du château.
- **La plus longue plongée** : du km 120 au km 122, de Veuil au Nahon, avec 13,6 m pour 100 m au plus raide (km 120,6). Pentes du même ordre : 14,9 m au km 194,5, 14,5 m au km 25,2, 14 m aux km 60,8 et 114,5, pour 15 m permis.
- **Aucun pic étroit** qui ferait penser à une grue ou une antenne.
- **Des dents de scie** de bosquet en bosquet, presque partout, surtout le long du Cher et de l'Yèvre. À juger en volant : elles peuvent lasser.
- **7 km à moins de 8 m du sol**, en tout, sur des champs nus : km 34 à 36,6, 49,8 à 53,1, 81,1 à 81,7, 107,8 à 109,5, 114,6 à 117,9 surtout. Le plus bas est à 5,5 m, au km 34,6.

**Les endroits que l'agent principal avait demandé de regarder** :

| Km | Ce qu'il y a | Constat |
|---|---|---|
| 74,1 et 74,8 | Des serres, quatre petits réservoirs, près de Beaulieu | À 7 et 9 m sous l'abeille au moins. À l'image, une bande claire au loin et un étang : rien ne gêne |
| 186 à 188 | L'autoroute A71 | Coupée une fois, vers le km 186,9 ; à moins de 150 m du km 186,7 au km 187,35, à plus de 340 m dès le km 188. À l'image, une large bande claire, puis l'Yèvre |
| 195,6 à 197,4 | Le poste de Marmagne | Voir les câbles. À l'image, des champs et des haies |
| 207,4 à 207,6 | L'immeuble de 19 m | 8 m sous l'abeille au moins |
| 207,8 à 208,1 | Le palais Jacques-Cœur | 6 m au moins au-dessus des toits |
| 208,1 à 208,5 | L'arrivée | 5,5 m au moins au-dessus de tout, à 15 m de chaque côté ; la cathédrale est à 35 m. Pas vue à l'image : la page de mesure s'arrête au km 207,4, et vole jusqu'au km 207,7 |

**Les câbles.** L'abeille en croise vingt-sept (lignes électriques et pylônes de la BD TOPO, relus sur la ligne d'aujourd'hui). Sa hauteur, à 60 m près de chaque croisement :

| Km | Tension | Hauteur au-dessus du sol | Pylône le plus proche |
|---|---|---|---|
| 9,9 | 400 000 V | 20 à 27 m | 90 m, haut de 50 m |
| 10,2 et 10,3 | 90 000 V | 17 à 18 m | 114 m, haut de 20 m |
| 43,1 et 44 | 90 000 V | 30 à 37 m | 137 m, haut de 23 m |
| 58,5 | 90 000 V | 31 à 36 m | 145 m, haut de 33 m |
| 68 et 68,3 | 90 000 V | 38 à 42 m | 102 m, haut de 31 m |
| 76,7 | 90 000 V | **9 à 13 m** | 118 m, hauteur inconnue |
| 128,3 | 90 000 V | 26 à 30 m | 65 m, haut de 25 m |
| 129,5 (deux) | 225 000 et 90 000 V | 28 à 29 m | 129 m, haut de 31 m |
| 145,7 (deux) | 225 000 et 400 000 V | 23 à 25 m | 116 m, haut de 31 m |
| 172,6 (deux) | 90 000 V | 37 à 41 m | 62 m, haut de 23 m |
| 188,2 | 90 000 V | 25 à 27 m | 124 m, haut de 22 m |
| 189,6 | 90 000 V | 39 à 43 m | 66 m, haut de 17 m |
| 195,8 à 195,9 (trois) | 90 000 V | **6 à 15 m** | 120 m, haut de 32 m |
| 196,1 | 225 000 V | 22 à 25 m | 198 m, haut de 22 m |
| 196,5 | 400 000 V | 20 à 22 m | 104 m, hauteur inconnue |
| 196,9 | 400 000 V | **8 à 13 m** | 173 m, haut de 45 m |
| 197,1 et 197,2 | 90 000 V | 12 à 15 m | 92 m, haut de 28 m |
| 205,6 | 90 000 V | 31 à 36 m | 100 m, haut de 26 m |

La hauteur des câbles n'est pas dans les données : on ne sait pas si elle passe dessous, au-dessus ou à travers. Partout, elle passe entre deux pylônes, à 62 m du plus proche au moins.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 168 communes, 209 reliefs, 221 bâtiments, 121 eaux |
| Emplacements d'objets | 737 (300 berges, 43 toits, 394 arbres). Plus grand écart : 3 408 m, à partir du km 30, dans la forêt d'Amboise |
| Carreaux | 676, 39,3 Mo : 653 nouveaux, 23 partagés avec `dev`, à Tours et à Bourges |
| Carrés lointains | 114, 1,2 Mo : 15 nouveaux, 99 partagés avec `dev` |
| Poids ajouté à `dev` | 35,7 Mo (35,5 de carreaux, 0,2 de lointain), soit **0,17 Mo par km** |
| Carreau le plus lourd | `654_6664`, à Bourges, déjà dans `dev` : 265 Ko |
| Durées | La ligne puis les carreaux, de 7 h à 10 h 30, relances comprises, après huit erreurs 400 et un délai dépassé, tous passagers. La ligne refaite deux fois ensuite, 3 minutes chaque fois |

Le LiDAR HD couvre toute la route, sauf un trou dans un carreau, `633_6678`, à 337 m de la ligne au km 180,7, comblé par le MNS corrélé. Aucune correction à la main.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs`, sur la ligne corrigée, villages posés, avec le moteur de `dev` du jour : toute la route au pas de 100 m, 2 085 lieux sur cinq tailles d'écran, puis 504 lieux
pendant qu'un niveau de détail en remplace un autre ; au pas de 4 m, les km 0,3 à 1,2, 82 à 83,4 et 206 à 208,4 ; au pas de 1 m, autour des deux pires. **Aucune vue au-dessus.**

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 420 007 pour 450 000 | km 206,49, carreau `652_6665`, ordinateur : les bois de l'Yèvre, Bourges au fond |
| Appels de dessin | **147 pour 150** | km 82,529, carreau `556_6671`, ordinateur et téléphone couché : la forêt de Loches |
| Appels, téléphone debout | 129 | km 82,56, au même endroit |
| Triangles, pendant un changement de niveau | 397 578 | km 0,716, carreau `526_6702`, à Tours |
| Appels, pendant un changement de niveau | 140 | km 82,529 |

La mesure regarde vers l'avant : les vues tournées par le joueur n'ont pas été comptées.

## Les gares

Douze villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs tours-bourges --controle` : « 12 villages, every check holds », sans aucune note.

| Km | Village | Sorte | Maisons | Pièces | Autoroute ou route à deux chaussées la plus proche |
|---|---|---|---|---|---|
| 0 | Tuffeau-au-Miel, à Tours | `barge` | 7 | 235 | 246 m |
| 24,2 | Tour-Royale-au-Nectar, à Amboise | `stilts` | 7 | 269 | 178 m |
| 39,3 | Château-Pont-au-Miel, à Chenonceaux | `barge` | 7 | 241 | aucune |
| 56,6 | Rosiers-de-Miel, à Chédigny | `roofs` | 7 | 260 | aucune |
| 71,6 | Logis-de-Cire, à Loches | `air` | 3 | 170 | 1,4 km |
| 91,9 | Trésor-de-Miel, à Montrésor | `clearing` | 7 | 202 | aucune |
| 107,1 | Étang-aux-Butineuses, à Villentrois-Faverolles-en-Berry | `canopy` | 7 | 266 | aucune |
| 125,5 | Dômes-de-Cire, à Valençay | `clearing` | 7 | 166 | 530 m |
| 141 | Cher-Essaim, à Chabris | `stilts` | 7 | 284 | aucune |
| 157,5 | Porte-de-Propolis, à Mennetou-sur-Cher | `roofs` | 7 | 219 | aucune |
| 176 | Porcelaine-de-Miel, à Vierzon | `ledge` | 7 | 252 | aucune |
| 191,4 | Conte-de-Miel, à Mehun-sur-Yèvre | `roofs` | 7 | 247 | 490 m |
| 208,5 | Vitrail-de-Miel, à Bourges | arrivée | | | |

« Aucune » veut dire : dans les neuf carreaux autour du village.

**Répartition** : six villages en bas (50 %), cinq entre deux (42 %), un en l'air (8 %), sept sortes différentes, la même trois fois au plus. Dans la fourchette. La proposition de l'outil est suivie partout.
`planchers.mjs`, un outil d'atelier hors du dépôt : « free » aux douze lignes.

**Ce qui n'a pas tenu, ou se paie :**

- **Cher-Essaim a 284 pièces**, un peu au-dessus des 280 souhaitées, sous la limite de 320. À 60 m autour, aucun endroit ne fait mieux.
- **La clairière de Valençay est à 350 m après le château** : on le laisse derrière soi. Une clairière existe 450 m
  avant, mais un bois y cache le château, d'après l'image du km 124,8.
- **Vierzon est sensible** : à 9 m près, l'auberge entre de 3,6 m dans ce qui l'entoure. La ligne ou le carreau ne peuvent plus bouger là sans relancer l'outil.
- **La vue de trois villages ne fait pas le tour** : Tours, Montrésor et Vierzon. L'outil l'écrit dans `sites.json`.
- Aucun `mast`, aucune sorte neuve proposée, aucun emblème.

Les douze vues de dessus (`--image`) ont été regardées : rien de mal posé. Aucun village n'a été vu dans le jeu.

## Ce qui se voit dans le jeu

Une cinquantaine d'images prises au moteur le 2026-12-30, regardées une à une. Aucun trou dans le sol, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-024.jpg` (km 24,35) | La Loire quittée pour Amboise : l'éperon et ses tours à droite |
| `km-039.jpg` (km 39,15) | Le Cher, et la galerie de Chenonceau posée en travers |
| `km-071.jpg` (km 71,45) | Loches : les toits au pied du rocher, le logis royal à droite |
| `km-083.jpg` (km 83,6) | L'étang du Pas aux Ânes, au cœur de la forêt de Loches, sur la ligne corrigée |
| `km-175.jpg` (km 175,9) | La pointe de l'île du Saint-Esprit, à Vierzon, où se pose le village |
| `km-206.jpg` (km 206,49) | L'endroit le plus lourd : les bois de l'Yèvre, Bourges au fond |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`, tous deux d'après la correction.

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs et bruns sur l'eau**, l'axe du cours d'eau dessiné à la surface : le lac de Chemillé d'un bout à l'autre (km 88,4), le Cher à Chenonceau et à Vierzon (km 39,2, 173,9, 175,9), l'étang du
   km 74,9. Au lac de Chemillé, il fait la largeur d'un chemin. D'autres routes signalent le même défaut.
2. **Un arbre semble avoir le pied dans le Cher**, au km 39,2, à droite, tout contre la rive (`km-039.jpg`) : le moteur garde exprès les arbres jusqu'à 4 m de la rive.
3. **Les monuments sont des immeubles à fenêtres** : Chenonceau, Montrésor, Valençay et Loches ont des murs beiges et des volets, rien ne dit un château.
4. **Le relief d'Amboise** est en triangles bruns très raides sous le château.

## Choix de l'agent

- Tout le tracé.
- L'écart de 170 m vers l'étang du Pas aux Ânes : 40 m de plus de route contre un vrai lieu, plus un arbre dans la figure, et cinq appels de moins. Un petit écart ne suffisait pas : dans ce bois, 736 essais ont
  tous laissé l'abeille au ras des cimes.
- Corriger aussi quatre endroits qui n'étaient pas demandés, aux km 89,3, 91,3, 93,7 et 179,8, puisque la ligne était refaite.
- Douze villages au lieu de neuf, pour être près d'Amboise, de Chenonceau, de Loches, de Montrésor, de Valençay et de Mehun à la fois.
- Les places et les noms des onze villages du milieu. Ceux des deux bouts sont fixés pour tout le réseau.
- Les six images.

## Doutes

- **Le km 82,53** : 147 appels, donc trois de marge. Un moteur plus lourd le ferait passer au-dessus.
- **La marche de Tours**, 18 m : à juger en jeu, au passage d'une route à l'autre.
- **Deux écarts de 15 km tout juste** entre villages, Chédigny à Loches (15 000 m) et Amboise à Chenonceau (15 100 m) : la ligne ne peut plus raccourcir là.
- **Les kilomètres 99,9 à 121** : le plateau, d'étang en étang, est le passage le moins riche.
- **La longueur** : 208 km, plus que chacune des quatre routes voisines. À 25 km/h, plus de huit heures de vol.
- **Un nom peut exister** : qu'aucun lieu réel ne s'appelle déjà comme un des villages n'a pas été cherché.

## Les contrôles

`make.py trace` ne reproche rien ; `villages.mjs --controle` : « 12 villages, every check holds » ; `planchers.mjs` : « free » partout ; aucun arbre ni toit traversé ; les virages aux nœuds sont de 5, 1 et 11 degrés ;
`node outils/check.mjs` est vert, après reprise de `dev`.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone, ni de nuit, ni sous la pluie. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée, du km 207,7 au km 208,5, n'a été contrôlée que par les chiffres.
- Les villages, dans le jeu : vus de dessus seulement.
- Les arbres dans l'eau : cherchés à l'œil sur les images, pas comptés.
- Les faits que la feuille de route dit de mémoire. Rien n'a été cherché sur le web pour cette route.

## À reporter dans les fichiers communs

- **`referentiel/reseau.json`**, tronçon Tours → Bourges : l'état « fabriqué » et **208,5 km**.
- **`referentiel/SOURCES.md`** : « `tours-bourges` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ». Et le renvoi vers `referentiel/lignes/tours-bourges/sources.md`, avec un
  carreau de plus dans la liste de ceux qui citent le MNS corrélé, `633_6678`.
- **`docs/passation.md`** : la route est faite, avec ses douze villages.
