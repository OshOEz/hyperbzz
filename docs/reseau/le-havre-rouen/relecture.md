# Relecture de `le-havre-rouen`

**Approuvée.** Aucun défaut critique, aucun important que la route puisse corriger. Une question reste à l'agent principal, la marche d'eau du km 25,93 : elle vient d'une règle
commune de la fabrique. Le tracé est beau, et les mesures du rapport se retrouvent, sauf les virages.

## Les défauts

**Critiques** : aucun.

**Importants** : aucun qui tienne à la route.

**À trancher par l'agent principal** : **la marche d'eau, km 25,93.** Mesure refaite : l'eau est à 0,00 m au km 25,925, à − 1,67 m au km 25,930, à − 3,30 m au km 25,935, donc
3,3 m de chute en une dizaine de mètres. Sur l'image du km 25,8, prise dans le sens du voyage, elle ne se voit pas ; la vue en arrière n'a été regardée ni par le traceur ni ici.
La mer à 0 m est une décision du 2026-12-28, et la correction toucherait `fabrique/line.py`, interdit à une route. Elle ne bloque pas celle-ci, mais reviendra à chaque estuaire.

**Mineurs** :

1. **Le passage le plus faible, km 20,6 à 31,7.** Onze kilomètres d'eau, et aucun emplacement d'objet sur 9 786 m à partir du km 21,7 (mesure retrouvée), soit 23 minutes. Les ondulations du tracé
   n'y suivent rien de visible : le fleuve est presque droit. Le rapport le dit.
2. **Un long vol égal, km 38,9 à 58,6** : 19,7 km d'une traite sur l'eau, à moins de 10 m de haut. En tout, 58 % de la route est au-dessus de l'eau. Les rives (Quillebeuf, Vieux-Port, Aizier)
   le sauvent.
3. **Dans les cimes.** L'axe entre dans un houppier du km 17,860 au km 17,869 (1,5 m sous la cime) et du km 17,937 au km 17,944 (0,4 m). Sur 18 m de large, une cime dépasse le vol de 1,9 m
   au km 17,9, de 4 m au km 36,14, de 5,6 m au km 102,59, de 0,6 à 0,7 m aux km 72,7 et 111,2. L'image du km 17,8 montre l'abeille à hauteur des arbres. Une seconde environ à chaque fois.
4. **Les virages sont plus nombreux que dans le rapport.** Il en donne deux de plus de 30°. D'un segment de 100 m au suivant, il y en a quatre : 31,5° au km 21,2 ; 32,4° et 33,6° aux km 32,5
   et 32,6, qui se suivent, soit 66° en 200 m ; **41,9° au km 69,6**, suivi de 25,2°, soit 67° en 200 m. À regarder en vol, à la Roque et à Saint-Wandrille.
5. **« Hêtraie-de-Cire », km 60,2.** Le village est dans un bosquet de rive de 21 à 34 m de haut, au bord du marais de Vatteville, à environ 2 km des premiers bois de Brotonne. Rien ne dit que ce
   sont des hêtres ; ce sont plutôt des arbres de marais. Le nom vaut pour la forêt voisine, pas pour ce qu'on a sous les yeux. À garder ou à changer avant la production.
6. **« Cargo-au-Nectar », km 17,3** : premier village où l'on dort après le départ, au milieu du Grand Canal du Havre. L'image du km 17,25 montre une rive boisée, moins triste que les
   « entrepôts » du rapport.
7. **Deux nombres ne s'accordent pas** : la feuille de route finit à 43,2 m, soit 3,6 m sous `rouen-paris` ; le rapport et `ligne.json` disent 43,05 m et 3,8 m. Le rapport a raison.
8. **`referentiel/reseau.json`** : la ligne du tronçon n'est pas mise à jour. À écrire avec la PR : 114,5 km.

Défauts du moteur, communs au réseau et déjà dits par le rapport : les rubans clairs au milieu de l'eau (revus aux km 25,8, 67,7, 112 et 113,2), les grands ponts réduits à un tablier plat
(revu à Brotonne, km 67,7), les monuments dessinés en immeubles.

## Le tracé, sur la carte de l'IGN

Regardé en entier, par morceaux de 25 km. Ce n'est pas une règle posée sur la carte : la Seine est suivie dans ses boucles, et chaque coupe a un but.

| Km | Avis |
|---|---|
| 0 à 15 | Le Havre d'église en église, Graville, Harfleur, puis le canal au pied des falaises et du château d'Orcher. Bien |
| 15 à 21 | La plaine du port, entre l'usine et les cuves : le morceau le moins beau, court et nécessaire pour gagner le pont de Normandie |
| 21 à 32 | L'estuaire : grand et vide (mineur 1) |
| 32 à 39 | La Roque, puis la falaise de Tancarville : le premier vrai relief, très bien |
| 39 à 68 | La Seine, Quillebeuf, Vieux-Port, Villequier, Caudebec. Belles rives, vol égal (mineur 2) |
| 68 à 87 | Saint-Wandrille, la Mailleraye, Jumièges : le cœur de la route |
| 87 à 102 | Les falaises et Duclair. Très bien |
| 102 à 114,5 | Boscherville, la forêt de Roumare, la descente de Canteleu, l'arrivée dans Rouen par l'eau. Très bien |

**Les beaux lieux manqués à moins de 5 km** :

- **Honfleur**, à 3 km du pont de Normandie : le seul vrai regret. Le rapport de longueur est à 1,59 ; il reste 0,85 km avant la limite, pour un détour de 6 km. Il faudrait rendre
  Saint-Wandrille ou la Roque et changer l'idée de la route. Le choix du traceur se tient, et il est écrit.
- **Lillebonne**, son théâtre romain et son château, avec l'abbaye du Valasse derrière : à 4 km et plus de la Seine, derrière la zone industrielle. Le choix se tient.
- **L'abbatiale Saint-Ouen de Rouen** : passé le nœud, elle revient à `rouen-paris`.

## Dix lieux tirés au hasard

Redemandés à l'IGN par leur clé : les dix existent, avec le nom et la nature annoncés. Le côté dit dans la feuille de route est juste chaque fois qu'elle en donne un.

| Km | Lieu | Nature à l'IGN | Milieu, bord | Côté |
|---|---|---|---|---|
| 3,9 | Église Saint-Léon | Église | 102 m, 94 m | gauche |
| 11,8 | Château d'Orcher | Château | 168 m, 165 m | gauche |
| 32,5 | Phare de la Roque | Phare | 278 m | droite |
| 36,8 | Pont de Tancarville | Pont | 227 m par `make.py trace`, 61 m au plus près | droite |
| 37,7 | Château de Tancarville | Château fort | 219 m, 215 m | gauche |
| 62,3 | Maison Vacquerie, à Villequier | Musée | 125 m, 94 m | gauche |
| 69,6 | Abbaye de Saint-Wandrille (« Abbaye de Fontenelle ») | Abbaye | 229 m, 87 m | gauche |
| 89,4 | Manoir de la Cheminée tournante | Château | 253 m, 249 m | droite, l'autre rive |
| 104,1 | Abbaye Saint-Georges | Abbaye | 156 m, 140 m | gauche |
| 112,1 | Pont Flaubert | Pont | 115 m, 34 m | droite |

En plus, Jumièges : « Ancienne Abbaye Saint-Pierre », nature « Ruines », à 139 m à droite au km 82,6. La ligne passe bien entre elle et le château de l'enclos, comme il est écrit.

## Le vol et les images

- **Le profil**, relu tous les 5 m avec les toits et les arbres du moteur : hauteur médiane 12,6 m, 5,45 m au plus bas (km 27,68), 95 m au plus haut (falaise de Tancarville), pente de 15 % au
  plus. Aucun trou, aucune marche dans le vol. Les quatre montées suivent un vrai relief.
- **Les toits**, mètre par mètre sur 3 m de large : aucun traversé. Les plus proches sont à 3,9 m (km 1,35) et 3,6 m (km 15,78).
- **Les images** : dix-huit du traceur revues, dont les six du dossier, et quatre nouvelles, aux km 17,25, 33, 59,9 et 97,4. Ni trou, ni bâtiment flottant, ni erreur de console. L'image des arbres
  de la rive au km 59,9 explique la montée à 45 m du village de Vatteville.
- **L'arrivée ne peut pas être prise en image** : la page de mesure s'arrête 1 km avant le bout (demander le km 114,3 donne le km 113,5). Elle est mesurée : 43 m d'altitude, une dizaine de mètres au moins
  au-dessus des toits, du km 114,2 au bout.

## Le budget

Refait au pas de 100 m du km 0 au km 10, autour du maximum de triangles, et du km 104 au km 109, autour du maximum d'appels. **0 vue au-dessus**, mêmes nombres que le rapport : 395 757 triangles au km 2,9
(`492_6936`), 137 appels au km 106,2 (`554_6928`), et 372 518 triangles au km 3 pendant un changement de niveau.

## Les gares, les villages et le nœud

- `villages.mjs --controle` : « 6 villages, every check holds ». `--options` propose encore aujourd'hui les six mêmes sortes, dans la fourchette. Jamais deux fois la même de suite.
- **Les communes** : chaque gare est à l'intérieur de la commune citée, vérifié dans ADMIN EXPRESS.
- **Les noms** : uniques, comparés à toutes les routes présentes sur la machine, faites ou en cours. Ni personne, ni marque. « Cent-Clochers-de-Miel » est bien celui du nœud de Rouen.

| Village | La vue de dessus |
|---|---|
| Estuaire-des-Essaims | Sur l'esplanade nue. Un chemin passe entre les maisons 3 et 4 ; aucun plancher dessus |
| Cargo-au-Nectar | Tout sur l'eau, libre |
| Craie-au-Pollen | Plus de 45 m de vide sous les planchers : bien en l'air |
| Hêtraie-de-Cire | Dans le bosquet, l'auberge au milieu ; deux maisons au bord des arbres |
| Tours-Blanches-de-Cire | Sur un seul long toit ; les maisons 6 et 7 débordent sous le tube, ce que l'outil accepte |
| Mascaret-de-Miel | Tout sur l'eau, libre |

- **Le nœud de Rouen** : on arrive au cap 29°, `rouen-paris` repart au cap 32°, soit **3°**, sous les 30° voulus. Aucune route n'arrive au Havre.

## Le rapport et le diff

- **Nombres retrouvés** : `make.py trace` sans reproche, 114,5 km, 1,59, 1 950 m tout droit, 74 % sur les fils, 39 lieux en 37 endroits, 251 emplacements, 363 carreaux dont 354 neufs, 75 carrés
  lointains dont 33, 23,7 Mo, 1 381 m de montée.
- **Le diff avec `origin/dev`** ne fait qu'ajouter, 406 fichiers : le dossier de la route, ses documents (1,1 Mo), des carreaux, des carrés lointains. Aucun fichier commun, aucun nom de
  personne vivante, aucun chemin personnel. Les sources, leurs dates et les taches sans LiDAR HD sont dites ; les dates par département sont celles des carreaux.
- **`node outils/check.mjs`** : vert, 17 256 fichiers.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Les villages n'ont pas été vus dans le jeu.
- Le budget n'a pas été recompté hors de ces quinze kilomètres.
- La marche d'eau vue en arrière ; la nature des « arbres » des km 98 et 111 ; l'essence des arbres du km 60.
- Les onze places essayées pour une corniche à Tancarville, et les distances aux pylônes, sont reprises du traceur.
- Les noms des villages n'ont pas été comparés aux vrais lieux-dits.

**Approuvée.**
