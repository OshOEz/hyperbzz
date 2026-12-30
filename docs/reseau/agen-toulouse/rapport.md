# Rapport de `agen-toulouse`

La route est faite : ligne, 484 carreaux, 92 carrés lointains, neuf villages, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris et aucun toit n'est
traversé. Ce que l'agent principal doit savoir :

1. **Le budget est tenu partout**, mais tout juste : 150 appels de dessin pour 150 au km 107,24. Les deux dépassements d'avant la relecture (153 et 152) ont disparu.
2. **L'abeille traverse encore des arbres** sur 32 m en tout, au lieu de 162 : 3,2 m sous une cime au km 47,9, 1,4 m au plus au km 106,8. L'arbre du km 105,2, le seul qui se voyait, est évité.
3. **À Toulouse, 14,1 m de marche en hauteur** : on arrive à 160,3 m, `toulouse-carcassonne` repart à 174,4 m.
4. **Le premier village d'Agen manque dans le fichier des nœuds** : son nom est proposé ici, et `bordeaux-agen` devra le recopier.

La ligne a été corrigée après la relecture, en trois endroits, sans changer de longueur : voir « La correction du tracé ».

L'idée : deux fleuves et trois villes de brique. La Garonne jusqu'au confluent, le Tarn par Moissac jusqu'à Montauban, un canal, puis la Garonne jusqu'à Toulouse.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 148,1 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil | 76 % ; 75 % avec les villes | 60 % au moins |
| Traversées de ville | 12,3 km, soit 8,3 % : Agen (km 0 à 1,6), Moissac (km 50,8 à 53,5), Montauban (km 79,3 à 82,8), Toulouse (km 143,4 à 147,9) | 20 % |
| Lieux remarquables | 52, en 47 endroits : un tous les 3,2 km | un tous les 15 km |
| Plus long passage sans lieu | 16,2 km | 30 km |

Les fils : la Garonne 45 %, le Tarn 22 %, le canal de Montech 8 %, le canal latéral à la Garonne 6 %. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

La route couvre un seul tronçon de `reseau.json`, Agen → Toulouse : **du km 0 au km 148,1**. Les kilomètres de chaque morceau :

| Km | Morceau | Km | Morceau |
|---|---|---|---|
| 0 à 5,5 | Agen et le lac de Passeligne | 84 à 94 | Le canal de Montech |
| 5,5 à 22,8 | La Garonne, par la boucle de Boé | 94 à 100 | La pente d'eau de Montech, puis la plaine |
| 22,8 à 30,4 | Le coteau : Donzac, Agre | 100 à 118 | La Garonne, par Mas-Grenier et Verdun |
| 30,4 à 41 | La Garonne, par Auvillar | 118 à 124,3 | La Save et Grenade |
| 41 à 48,5 | Saint-Nicolas-de-la-Grave et le confluent | 124,3 à 146,2 | La Garonne jusque dans Toulouse |
| 48,5 à 81,8 | Le Tarn, par Moissac | 146,2 à 148,1 | Saint-Cyprien et le pont Neuf |
| 81,8 à 84 | Montauban | | |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `agen` | `bordeaux-agen`, cap 141 | cette route, cap 134 | **7 degrés** |
| `toulouse` | cette route, cap 77 | `toulouse-carcassonne`, cap 71 | **6 degrés** |

À Agen, la marche en hauteur est de 4,3 m, d'après la ligne de `bordeaux-agen` du 2026-12-29, qui n'est pas encore dans `dev`.

**Les virages.** Le plus fort : 33 degrés en 100 m au km 40,4, dans les îles boisées avant Saint-Nicolas-de-la-Grave, puis 28 juste après.

## La correction du tracé

Faite le 2026-12-30, après `relecture.md`. Chaque écart est rattrapé sur place : la ligne garde sa longueur, 148 091,7 m, et aucun point ne bouge, ni en place ni en hauteur, hors de ces trois passages.

| Km | Écart au plus | Pourquoi | Avant | Après |
|---|---|---|---|---|
| 28,8 à 29,9 | 20 m vers la gauche | la descente d'Agre, au-dessus du même bois | 152 appels de dessin | 145 |
| 74,6 à 76,3 | 14 m vers la gauche | les grands arbres au bord du Tarn | 84 m dans les arbres, 3,3 m au plus | aucun |
| 104,5 à 107,7 | 53 m vers la droite au km 105,2, 21 m vers la gauche au km 107,2 | le bois au nord de Mas-Grenier, puis celui d'après | 58 m dans les arbres, 7,5 m au plus ; 153 appels | 12 m, 1,4 m au plus ; 150 appels |

Le survol du château d'Agre (km 28,8, 37 m) et celui d'Auvillar n'ont pas changé. L'église de Mas-Grenier passe de 117 à 129 m, l'abbaye de 275 à 289 m. Aucun carreau n'est ajouté ni modifié ; les
neuf villages et leurs places sont les mêmes.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu sur les carreaux. Le vol va de 45 à 171 m, le plus haut au km 28,8, sur le plateau d'Agre, avec 1 555 m de montée en tout. La hauteur médiane au-dessus du sol
est de 24 m, la plus petite de 5,6 m.

- **Un seul grand sommet**, le coteau d'Agre (km 28,8) : du vrai relief. La descente qui suit est la plus haute de la route, 360 m à plus de 60 m du sol, **90 m au plus**, vers le km 29,2.
- **Des dents de scie presque partout** : l'abeille monte par-dessus chaque bois et redescend sur l'eau. Les pointes de 16 à 24 m sont aux km 12, 13, 16,5, 30,4, 52,3, 53,4, 111,5, 114,5 et 143,7.
- **Ces pointes suivent des arbres**, relues une à une dans le LiDAR : des groupes de 26 à 46 m de haut. Au km 111,4, à Verdun, le plus haut porte le vol à 52 m du sol. Aucune grue reconnue.
- **Une seule reste sans explication sûre** : au km 143,7, au-dessus de la Garonne à Blagnac, le LiDAR voit quelque chose à 20 m au-dessus de l'eau sur 30 m de long, sans arbre dans les carreaux.
  Sans doute le pont de la voie rapide. Le vol y monte de 19 m, sans marche.
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m. Elle les atteint au km 29,2.
- **Au-dessus des toits** : aucun toit traversé.
- **Dans les arbres**, comptés au pas de 2 m, 32 m en tout. Au km 47,9, la ligne n'a pas été reprise ; au km 106,8, une bande d'arbres barre le passage, à la même hauteur partout.

| Km | Longueur | Sous la cime, au plus |
|---|---|---|
| 47,91 | 20 m | 3,2 m |
| 106,79 | 8 m | 1,4 m |
| 106,83 | 4 m | 0,2 m |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 125 communes, 149 reliefs, 210 bâtiments, 82 eaux |
| Emplacements d'objets | 464 (166 berges, 38 toits, 260 arbres). Plus grand écart : 3 182 m, à partir du km 8,3 |
| Carreaux | 484, 31,8 Mo : 476 nouveaux, 8 partagés avec `toulouse-carcassonne`, déjà dans `dev` |
| Carrés lointains | 92, 1,0 Mo : 51 nouveaux, 41 partagés avec `dev` |
| Poids ajouté à `dev` | 30,9 Mo (30,3 de carreaux, 0,6 de lointain), soit **0,21 Mo par km** |
| Carreau le plus lourd | `574_6279`, à Toulouse : 277 Ko ; il était déjà dans `dev` |
| Durées | 9 min pour la ligne, 2 h environ pour les carreaux, relances comprises |

- **Trois erreurs 400 de l'IGN**, passagères : la fabrique s'est relancée. Vérifié ensuite : les 484 carreaux et les 92 carrés lointains demandés sont tous là.
- **LiDAR HD absent au confluent**, du km 45,5 au km 48,4 : 10 carreaux comblés par le MNS corrélé. Le détail est dans `sources.md`.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs` au pas de 100 m, resserré autour des pires vues, avec le moteur de `dev` du jour : 2 075 lieux, sur cinq tailles d'écran, puis 456 lieux pendant
qu'un niveau de détail en remplace un autre. La mesure de la veille, avec le moteur d'avant, donnait les mêmes pires vues. Après la correction du tracé, seuls les passages touchés ont été recomptés, au pas de 10 m puis de 1 m : km 28,7 à 29,8, 74,4 à 77 et 104,4 à 107,9.
**Aucune vue au-dessus** de 150 appels ni de 450 000 triangles.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 387 536 | km 145,8, carreau `572_6279`, téléphone couché : la Garonne à l'entrée de Toulouse |
| Appels de dessin | **150** pour 150 | km 107,24, carreau `555_6310`, ordinateur et téléphone couché : le bois au bord de la Garonne, après Mas-Grenier |
| Triangles, pendant un changement de niveau | 353 705 | km 145,8, téléphone couché |
| Appels, pendant un changement de niveau | 143 au plus | c'était au km 29,24, qui n'en demande plus que 136 ; la nouvelle pire vue n'a pas été cherchée |

**Ce qui fait ces appels.** Un bois se dessine par cases de 250 m, en plusieurs appels chacune, et d'autres pour les ombres. Les arbres d'une case apparaissent tous ensemble, à une distance fixe
de l'abeille : l'image gagne alors 20 à 40 appels en un mètre, avant que les arbres qu'elle quitte n'en sortent. Au km 107,24, les 150 appels sont : 58 pour les arbres (25 du carreau `555_6310` qu'on quitte, 33 de `556_6310` où l'on entre), 25 pour les
reliefs, les routes, les eaux et les toits, 19 pour les ombres, 11 pour le lointain, et 37 toujours comptés (l'abeille, sa tenue, le ciel, le tube). Au km 29,24, c'est le bois du vallon d'Agre : 50 appels d'arbres sur 152 avant, 47 sur 145 maintenant.

Sur un téléphone debout, rien ne dépasse : 137 appels au plus, au km 66,3. Au même endroit, sur ordinateur, 149 appels : l'autre passage tout près de la limite.

## Les gares

Neuf villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs agen-toulouse --controle` : « 9 villages, every check holds ».

| Km | Village | Sorte | Maisons | Pièces | Autoroute ou route à deux chaussées la plus proche |
|---|---|---|---|---|---|
| 0 | Pruneau-au-Miel, à Agen | `barge` | 7 | 235 | 668 m |
| 18,4 | Garonne-en-Essaim, à Saint-Nicolas-de-la-Balerme | `stilts` | 7 | 263 | 878 m |
| 34,1 | À-Pic-au-Miel, à Auvillar | `air` | 3 | 155 | 1 302 m |
| 51,2 | Chasselas-au-Nectar, à Moissac | `roofs` | 7 | 273 | aucune à moins de 7 km |
| 66,7 | Tarn-en-Propolis, à Lafrançaise | `barge` | 7 | 244 | 2 530 m |
| 82,2 | Pont-Vieux-au-Pollen, à Montauban | `canopy` | 7 | 270 | 715 m |
| 97,5 | Pente-d’Eau-au-Miel, à Montech | `roofs` | 7 | 262 | 3 668 m |
| 112,5 | Ramier-aux-Butineuses, à Verdun-sur-Garonne | `stilts` | 7 | 273 | aucune à moins de 7 km |
| 127,9 | Labyrinthe-au-Nectar, à Saint-Jory, en face de Merville | `canopy` | 7 | 282 | 3 895 m |
| 148,1 | Violette-Nectar, à Toulouse | arrivée | | | |

Ces distances ne comptent que les routes présentes dans les carreaux de la ligne : au-delà d'un kilomètre environ, une route plus proche peut exister hors des carreaux.

**Répartition** : 44 % en bas, 44 % entre deux, 11 % en l'air, cinq sortes différentes, la même deux fois au plus. Dans la fourchette partout.

`planchers.mjs`, un outil d'atelier hors du dépôt : aucun plancher dans un arbre ni dans un toit, la vue au repos est toujours à 1,2 m ou plus du premier obstacle, et aucun village ne dépasse
282 pièces pour 320 permises.

**Ce qui n'a pas tenu, ou se paie :**

- **Deux écarts à la proposition de l'outil**, un de plus que le cahier ne le permet : `roofs` à Montech et `canopy` à Merville, au lieu de `clearing`, pour rester dans la fourchette.
- **Pont-Vieux-au-Pollen déborde sur la rue** : son auberge et sa première maison sont en partie au-dessus d'une chaussée, à la lisière des arbres. L'auberge est à 2,4 m du sol au point le plus bas.
- **Labyrinthe-au-Nectar a une longue passerelle**, 30 m, au-dessus de l'eau et de la berge.
- **À-Pic-au-Miel n'a que trois maisons** : un village en l'air en a toujours peu.
- **La vue ne fait pas le tour partout** : à Agen et à Montech, un obstacle la borne.
- **La pente d'eau de Montech est à 2 km** du village qui porte son nom.

Les neuf vues de dessus (`--image`) ont été regardées : hors la rue de Montauban, rien de mal posé. Aucune sorte neuve proposée, aucun emblème.

**Vus dans le jeu** le 2026-12-30, les neuf et l'arrivée : à la descente, à l'arrêt et du dehors. À Lafrançaise, la potence de la barge tenait seule, à 6 m du quai, sans passerelle : le village a avancé de 354 m, du mètre 66 320 au mètre
66 674, où elle touche le quai. À Agen, une passerelle passe à environ 8 m au-dessus de la barge, entre elle et le tube, et l'abeille la frôle en descendant ; la vue à l'arrêt est dégagée. C'est le nœud : il ne bouge pas.

## Ce qui se voit dans le jeu

Treize images prises au moteur le 2026-12-29 (km 0,4, 28,6, 34, 46,9, 51,2, 81,6, 95,3, 105,2, 107,25, 111,2, 121,8, 145,8 et 147), toutes regardées. Six ont été reprises le 2026-12-30
avec le moteur du jour, et regardées aussi : ce sont celles d'ici. Après la correction du tracé, `km-107.jpg` a été refaite, et trois autres prises aux km 29,24, 75,8 et 105,22 : au km 105,2, l'abeille longe maintenant le bois, au-dessus d'un champ ; aux trois autres, elle passe au-dessus des cimes. Aucun arbre dans l'eau, aucun trou dans le sol, aucun bâtiment flottant, aucune erreur de console sur les six dernières.

| Image | Ce qu'on voit |
|---|---|
| `km-034.jpg` (km 34) | La Garonne au pied d'Auvillar, les bois de l'à-pic à droite |
| `km-047.jpg` (km 46,9) | Le grand lac du confluent et le coteau de Moissac au fond |
| `km-051.jpg` (km 51,2) | Les toits de Moissac au pied de la colline |
| `km-082.jpg` (km 81,6) | Montauban : la vieille ville sur sa hauteur, le Tarn et le pont Vieux à droite, une langue de terre plantée d'arbres au milieu |
| `km-107.jpg` (km 107,25) | L'endroit qui demande le plus d'appels : le bois après Mas-Grenier, sur la ligne corrigée |
| `km-146.jpg` (km 145,8) | L'endroit le plus lourd en triangles : la Garonne, à l'entrée de Toulouse |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

Les défauts qui se voient, hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs sur l'eau** de la Garonne et du Tarn (`km-034.jpg`, fins ; coin bas droit de `km-082.jpg`) : l'axe du cours d'eau, dessiné à la surface. D'autres routes signalent le même défaut.
2. **Les monuments sont des immeubles à fenêtres** : ni l'abbatiale de Moissac, ni les arches du pont Vieux ne se reconnaissent.
3. **Les villes de brique ne sont pas en brique** : les murs sont gris ou beiges.
4. **Les bois lointains sont des blocs** à bords droits, tant qu'on n'est pas près (`km-047.jpg`, de l'autre côté du lac).

## Choix de l'agent

- Tout le tracé, et d'abord le détour par le Tarn, Moissac et Montauban, plutôt que la Garonne par Belleperche et Castelsarrasin.
- L'arrivée à Toulouse par Saint-Cyprien, au cap dont part la route suivante.
- Les neuf villages, leurs places, et les noms ; neuf plutôt que six, pour en donner un à chaque ville et au bord du fleuve.
- Décaler la ligne en trois endroits, à longueur égale, pour les arbres et pour le budget ; laisser les 32 m qui restent sous les cimes, aux km 47,9 et 106,8.
- Nommer le temple du km 72,5 d'après sa commune, Barry-d'Islemade : l'IGN ne lui donne pas de nom.
- Les six images.

## Doutes

- **Le budget au km 107,24** : 150 appels pour 150, sans aucune marge. Un ajout au moteur le ferait dépasser.
- **La marche de 14,1 m à Toulouse** : à juger au passage d'une route à l'autre.
- **Les dents de scie du vol**, de bois en rivière : à juger en volant, elles peuvent lasser.
- **Les arbres de 45 à 46 m à Verdun** (km 111,4) sont grands pour des arbres de rivière. Sur l'image du km 111,2, ce sont des arbres ; la photo aérienne n'a pas été regardée.
- **Le Tarn du km 56,3 au km 72,5** : 16,2 km sans lieu remarquable, le passage le plus vide.

## Les contrôles

Relancés après la correction et la reprise de `dev` : `make.py trace` ne reproche rien ; `villages.mjs --controle` : « 9 villages, every check holds » ; les caps aux deux nœuds sont les mêmes, 7 et
6 degrés ; `node outils/check.mjs` est vert.

## Ce qui n'est pas vérifié

- Le budget des kilomètres que la correction n'a pas touchés n'a pas été recompté : ni la ligne ni les carreaux n'y ont changé.
- La carte entière, `carte.jpg`, n'a pas été refaite : à son échelle, 53 m ne se voient pas.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- L'arrivée elle-même : la dernière image est au km 147. Le pont Neuf n'a pas été vu.
- Les données brutes ont encore 18 628 arbres dans l'eau, sur 384 955. Le moteur les filtre ; ce qu'il en reste n'a été cherché que sur les images.
- Les ponts coupés par le bord d'un carreau, qui se dessinent en V, n'ont pas été cherchés.
- Les distances aux pylônes, aux immeubles et aux clochers, dans la feuille de route, datent du dessin du tracé : elles n'ont pas été remesurées, sauf le long des trois passages corrigés : un seul pylône y est à moins de 150 m, à plus de 60 m de la ligne (km 76,3).
- Les faits dits de mémoire, listés à la fin de la feuille de route.
- Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite. Ils sont uniques dans le réseau, routes voisines comprises.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `agen-toulouse/`, depuis `referentiel/lignes/agen-toulouse/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 476 et + 51, moins ce que les
  routes voisines auront apporté d'ici là) ; et la ligne « `agen-toulouse/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par
  `outils/villages.mjs` ». Aucune ligne au tableau des corrections du relief.
- `referentiel/reseau.json` : Agen → Toulouse, à passer à l'état fait ; 148,1 km tracés pour 98,6 inscrits.
- Le fichier des villages aux nœuds : ajouter `agen`, « Pruneau-au-Miel », Agen. C'est le bout de `bordeaux-agen`, dont le dernier village ne doit pas être une barge.
- `docs/passation.md` : l'état de la route, les 150 appels sans marge, les 32 m sous les cimes et le ruban clair sur l'eau.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
