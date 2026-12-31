# Rapport de `bordeaux-agen`

La route est faite : ligne, 597 carreaux, 102 carrés lointains, neuf villages d'abeilles, documents. `make.py trace` ne reproche rien, aucune vue mesurée ne dépasse le budget du
moteur, aucun toit n'est traversé. Aucune faute de tracé n'a été vue.

À savoir d'abord :

- **Du km 0,6 au km 12,5, rien n'est posé** : ni auberge ni objet. La ligne suit le milieu de la Garonne, trop large pour qu'une berge ou un arbre soit à portée.
- **Le nombre d'appels de dessin est à 147 pour 150 permis**, au km 98, dans les peupleraies de Marmande.
- **Le nom du village de Bordeaux est inventé ici**, et reste à confirmer : voir « Doutes ».

L'idée : remonter la Garonne depuis le grand port, comme le faisaient les bateaux, et la quitter trois fois pour aller voir ce qu'elle nourrit : les vignes d'or du Sauternais, la
hauteur où le Lot la rejoint, et l'Albret, ses moulins et son musée de l'Abeille.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 184,6 km, 1,58 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m, sur la Garonne, au pont d'Arcins | 2 000 m |
| Part qui suit un fil | 71 % | 60 % au moins |
| Traversées de ville | aucune déclarée : à Bordeaux comme à Marmande, on suit le fleuve | 20 % |
| Lieux remarquables | 67, en 57 endroits : un tous les 3,2 km | un tous les 15 km |
| Plus long passage sans lieu | 11,9 km, de Marmande au Mas-d'Agenais | 30 km |

Les fils : la Garonne 52 %, le canal latéral 11 %, la Baïse 6 %, le Ciron 3 %, l'Auvignon 3 %. La somme dépasse 71 % là où deux fils se longent.

**Les kilomètres des tronçons**

| De | À | Fil |
|---|---|---|
| 0 | 5,3 | La Garonne, dans Bordeaux |
| 5,3 | 22,7 | La Garonne et ses îles, jusqu'à Langoiran |
| 22,7 | 26 | Le pied du coteau de Langoiran |
| 26 | 32 | La Garonne : Rions, Podensac |
| 32 | 34,8 | Cadillac |
| 34,8 | 37,5 | La Garonne, jusqu'à Barsac |
| 37,5 | 43,1 | Le Ciron |
| 43,1 | 51,5 | Le Sauternais |
| 51,5 | 59,5 | Les hauteurs de la rive droite, jusqu'à Saint-Macaire |
| 59,5 | 66,2 | La Garonne, jusqu'à Castets |
| 66,2 | 67,7 | La boucle de Caudrot, coupée |
| 67,7 | 77 | La Garonne, jusqu'à La Réole |
| 77 | 90,5 | Le canal latéral, par Meilhan |
| 90,5 | 91,7 | La plaine de Marcellus |
| 91,7 | 97,7 | La Garonne |
| 97,7 | 98,8 | Le bord de Marmande |
| 98,8 | 113,3 | La Garonne, par le Mas-d'Agenais |
| 113,3 | 114,8 | La plaine, au lieu de la boucle de Fauillet |
| 114,8 | 127 | La Garonne, par Tonneins |
| 127 | 133,8 | Le pech de Berre, le Lot, Aiguillon |
| 133,8 | 137,4 | La Baïse, jusqu'à Buzet |
| 137,4 | 149,2 | Les collines de l'Albret, jusqu'à Barbaste |
| 149,2 | 155,9 | La Baïse, jusqu'à Nérac |
| 155,9 | 163,7 | Les collines d'Espiens |
| 163,7 | 168,6 | L'Auvignon |
| 168,6 | 176,2 | Le canal latéral, par Sérignac |
| 176,2 | 184,6 | La Garonne, jusqu'au pont-canal d'Agen |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; moins de 30 degrés visés, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `agen` | cette route, cap 141 | `agen-toulouse`, cap 134 | **7 degrés** : tenu |

Aucune route n'arrive encore à Bordeaux ; cette route en repart au cap 140, et la suite devra y arriver entre 110 et 170. À Agen, la ligne finit 4,3 m plus bas que la suivante ne part
(59,2 m pour 63,4) ; aucune règle ne le limite.

**Les virages.** Sur la ligne, entre deux segments de 100 m, aucun ne dépasse 45 degrés. Les plus forts : 42 degrés au km 134,2, à l'entrée de la Baïse, et 37 au km 164,9, sur l'Auvignon. L'image
penche nettement dans les deux.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m sur le relief des carreaux. Le vol va de 4 à 210 m, le plus haut au km 144,1, au-dessus de Xaintrailles ; 2 316 m de montée en tout.

- **Aucun pic de grue, d'antenne ni de pylône.** Trois hauteurs isolées ont été comparées à la photo aérienne et au LiDAR : les grands arbres de la rive au km 14,3 à 15,1, ceux de la
  peupleraie de Castets au km 65,8 à 66,3, celle de Marmande au km 97,9 à 98,7. Ce sont de vrais bois.
- **Aucune marche** : la pente ne dépasse jamais 15 %, la limite de la fabrique.
- **Une plongée**, à cette pente : du km 128,2 au km 129,1, du pech de Berre vers le Lot. Voulue : c'est le plus grand point de vue de la route. La montée d'avant, du km 126,6 au
  km 127,4, est presque aussi raide. L'Albret (km 138 à 164) monte et descend sans cesse, par le relief et par les bois.
- **Deux longs plats au ras de l'eau** : du km 3,6 au km 14 et du km 16,7 au km 22,9, à 5,5 m au-dessus de la Garonne.
- La hauteur médiane au-dessus du sol est de 23,7 m ; la plus grande, 82 m, juste après le pech de Berre.
- **Aucun toit traversé** (`toits.mjs`). **26 m sous des cimes**, en trois endroits : km 56,9 (0,3 m), km 85,0 (1,6 m au pire), km 170,7 (1,1 m).

**Les passages à juger à l'image**

| Km | Ce qui était en doute | Ce que montre l'image |
|---|---|---|
| 89,4 à 90,4 | Bois disparu, contourné | Des champs ouverts après les arbres du canal ; la ligne ne passe dans aucun bois. Bon |
| 102,5 à 104,2 | Bois disparu, contourné de 367 m au plus | La lisière d'une peupleraie, survolée, puis des champs. Bon |
| 145,3 à 146,0 | Bois disparu, longé | Un petit bois à droite de la ligne, puis des champs. Bon |
| 58,85 | Voie ferrée franchie entre deux poteaux | Le jeu ne dessine ni la voie ni les poteaux ; rien ne gêne |
| 48,7 | Pylône de 31 m, à 39 m de la ligne | Le jeu ne dessine pas les pylônes ; on survole un bois, sans pic |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 848 points ; 153 passages de commune, 185 reliefs, 234 bâtiments, 79 eaux |
| Emplacements d'objets | 434 (92 berges, 42 toits, 300 arbres) ; plus grand écart 11 849 m, à partir du km 0,6 ; le deuxième, 8 007 m, à partir du km 14,9 : la Garonne aussi |
| Carreaux | 597 : 588 nouveaux, 9 partagés avec `agen-toulouse` |
| Carrés lointains | 102 : 61 nouveaux, 41 partagés avec `dev` |
| Poids ajouté | 36,3 Mo, soit **0,20 Mo par km** |
| Carreau le plus lourd | `417_6420`, à Bordeaux : 282 Ko |

- **En commun avec `agen-toulouse`**, entrée dans `dev` pendant ce travail : 9 carreaux et 41 carrés lointains, de même empreinte.
- **LiDAR HD** : quelques points comblés par le MNS corrélé dans quatre carreaux. Aucun carreau sans arbre connu. Le détail est dans `referentiel/lignes/bordeaux-agen/sources.md`.
- **Une correction à la main** : un point du bord nord de `488_6340`, 80,9 m porté à 80,6 m, l'altitude de son voisin, pour que les deux carreaux se joignent.
- **La ligne a été refaite une fois**, pour s'écarter des trois bois disparus et des cimes : 26 m sous des cimes au lieu de 280.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, une fois `dev` repris : 2 045 lieux, sur cinq tailles d'écran, puis 551 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 363 240, soit 81 % de la limite | km 66,3, carreau `450_6389`, ordinateur : la peupleraie de Castets |
| Appels de dessin | **147, soit 98 % de la limite** | km 97,98, carreau `474_6381`, ordinateur et téléphone couché : les peupleraies de Marmande |
| Triangles, pendant un changement de niveau | 318 280 | km 96,7, ordinateur |
| Appels, pendant un changement de niveau | 136 | km 98,8, ordinateur et téléphone couché |

La marge au km 98 est de trois appels. Le pas de 100 m laisse passer des pointes, et les vues tournées ne sont pas comptées : c'est là qu'un dépassement est le plus probable.

## Ce qui se voit dans le jeu

Trente et une images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucun arbre dans l'eau, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,3) | Bordeaux : la Garonne et le pont de pierre, réduit à un tablier plat, sans ses arches |
| `km-033.jpg` (km 33,3) | Les toits de Cadillac |
| `km-076.jpg` (km 75,6) | La Réole au-dessus de la Garonne |
| `km-098.jpg` (km 98) | L'endroit le plus lourd en appels de dessin : les peupleraies au bord de Marmande |
| `km-117.jpg` (km 117,3) | Tonneins au bord du fleuve, et son pont |
| `km-128.jpg` (km 128,2) | Du haut du pech de Berre, la plaine et ses serres |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs, en éclats, au milieu de la Garonne et du canal** : sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface. D'autres routes le signalent. Il
   pèse beaucoup ici : on suit l'eau plus de la moitié du temps, souvent à 5,5 m.
2. **Les ponts sont des tabliers plats**, sans arches ni piles : le pont de pierre de Bordeaux et celui de Tonneins ne se reconnaissent pas.
3. **Les monuments ressemblent à des immeubles** : toit de tuiles et rangées de fenêtres. Vu à Langoiran, à Cadillac, à La Réole.
4. **La Garonne est bleue** ; la vraie est brune et boueuse.

## Les gares

Neuf villages d'abeilles et l'arrivée à Agen, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/bordeaux-agen/feuille-de-route.md`. `node outils/villages.mjs bordeaux-agen --controle` : « 9 villages, every check holds », sans aucune note.

- **Répartition** : quatre villages en bas (44 %), quatre entre deux (44 %), un en l'air (11 %) ; six sortes différentes, aucune plus de deux fois (22 %). Tout est dans la
  fourchette, sans phrase d'écart. Aucun `mast`. Avec cette ligne, le réseau de cet arbre est à 47 %, 40 % et 13 %.
- **Écarts** : 23,8 ; 21,2 ; 20,5 ; 20,1 ; 23,9 ; 18,9 ; 17,0 ; 18,9 ; 20,4 km.
- **Un écart à la proposition de l'outil** : `roofs` à Meilhan au lieu de `clearing`. L'outil arrivait à trois `clearing` sur neuf, au-delà de la règle, et Meilhan est un bourg serré.
- **Les planchers** (`planchers.mjs`) : « free » partout, aucun dans un arbre ni dans un toit. De 158 à 278 boîtes par village, toujours sous 280 ; le plus chargé est
  Mas-des-Alvéoles. Pech-du-Dard, en l'air, n'a que trois maisons, et Auvignon-en-Cire six ; les autres en ont sept.
- **Les neuf vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Vieux-Fort-aux-Essaims, la route du fleuve passe à 5 m du quai, et le tube la croise.
- **Vus dans le jeu** le 2026-12-30, les neuf et l'arrivée : à la descente, à l'arrêt et du dehors. À Écluse-au-Nectar, l'eau des carreaux montait de 2,4 m sous la barge : la moitié du pont était noyée, et la potence tenait seule, à 18 m du quai. Le
  village a reculé de 80 m, du mètre 65 560 au mètre 65 480 : l'eau y est plate, le pont est sec et la potence touche le quai.
- **Les grandes routes** : aucune gare à moins de 100 m d'une autoroute. Une seule est à moins de 100 m d'une route à deux chaussées : **Bordeaux**, à 48 m du quai. C'est le nœud, qui ne bouge
  pas. L'arrivée à Agen est à plus de 600 m.
- **Pour les routes voisines** : le dernier village est un `canopy` et `agen-toulouse` commence par un `barge` : jamais deux fois la même sorte. Une route qui arrivera à Bordeaux ne devra
  pas finir par un `clearing`, et devra recopier `bordeaux`, « Cannelé-de-Cire », Bordeaux.
- **Ce qui n'a pas tenu** : pas de gare à Cadillac, à La Réole, à Marmande, à Tonneins ni à Nérac : chacune aurait cassé un écart ou en aurait remplacé une autre.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé, et d'abord les trois détours : le Sauternais, le pech de Berre et l'Albret.
- Les gares et leurs noms, sauf celui d'Agen, fixé pour tout le réseau.
- Le milieu de la Garonne gardé du km 1 au km 12, sans objet à ramasser, plutôt qu'une berge : la vue y est plus large, et la ligne ne bouge pas pour des objets.
- Les six images : cinq beaux lieux et l'endroit le plus lourd en appels. Le plus lourd en triangles (km 66,3) montre un champ : il est décrit, pas montré.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **L'`id` `bordeaux` et le nom « Cannelé-de-Cire »** : le fichier des nœuds n'a pas Bordeaux. Ils sont inventés ici, uniques aujourd'hui sur toutes les routes, et à y ajouter. Le cannelé
  est un gâteau, pas une marque ; la cire d'abeille dont on graisse ses moules est du savoir commun, pas vérifié.
- **La Garonne n'est pas annoncée avant le km 23,3**, alors que la ligne la suit dès le km 0,5. `WIDTHS`, dans `fabrique/line.py`, ne lit que deux classes de largeur et ignore « Entre 50 et 250 m » et
  « Entre 250 et 1250 m ». Trouvé par la relecture ; c'est la fabrique, pas la route.
- **Le pont de Camélat, km 182** : le vol passe à 3,2 m au-dessus du tablier, la plus petite marge de la route. Rien n'est traversé.
- **Les 23 premiers kilomètres** : près d'une heure à 25 km/h, presque toute sur le fleuve, dont deux longs plats à 5,5 m de l'eau et 11,8 km sans objet. Grand ou monotone, à juger en volant.
- **Le km 98**, à trois appels de la limite : tout ajout au décor l'y fera passer. À remesurer si le moteur change.
- **La longueur**, à 2,5 km de la limite : aucun autre lieu ne tient sans en abandonner un.
- **`Mas-des-Alvéoles` et `Pech-du-Dard`** gardent un mot du vrai lieu, « mas » et « pech ». L'absence d'un lieu réel du même nom n'a pas été cherchée.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le pont-canal d'Agen n'a pas été vu : la dernière image part du km 183,6.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Les détails de monuments dits de mémoire sont listés à la fin de la feuille de route.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `bordeaux-agen/`, depuis `referentiel/lignes/bordeaux-agen/sources.md` ; les totaux de `carreaux/` (+ 588) et de `lointain/` (+ 61) ; la ligne de `488_6340` dans le tableau des corrections.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Bordeaux → Agen, à passer à l'état fait ; 184,6 km tracés pour 124,1 inscrits.
- Le fichier des nœuds du réseau : `bordeaux`, « Cannelé-de-Cire », Bordeaux.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
