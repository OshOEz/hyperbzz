# Rapport de `brest-rennes`

**La ligne, les 1 047 carreaux et les seize villages sont faits. Aucune vue ne dépasse le budget du moteur, aucun toit ni aucun arbre n'est traversé.** Onze passages ont été écartés des arbres.

**À savoir avant tout** : l'IGN n'a pas de LiDAR HD du km 64,6 au km 274,8, soit 210 km sur 330. Le modèle de surface corrélé, tiré des photos aériennes, le remplace.

L'idée : remonter l'eau de la mer jusqu'aux landes des monts d'Arrée, puis redescendre avec le canal de Nantes à Brest jusqu'à Brocéliande.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 329,8 km (329 796,4 m), 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 77 % (canal de Nantes à Brest 41 %, Élorn 16 %, Blavet 11 %, Meu 6 %, Aulne 5 %, Yvel 4 %, Fao, Comper et Vilaine 2 % chacun) | 60 % au moins |
| Traversées de ville | 1,9 km, soit 0,6 % : Rennes, km 327,7 à 329,6 | 20 % |
| Lieux remarquables | 77, en 66 endroits : un tous les 5 km | un tous les 15 km |
| Plus long passage sans lieu | 17,7 km, sur l'Oust, avant Josselin | 30 km |

**Le raccord** (`raccords.py`) : cette route arrive à Rennes au cap 130°, `rennes-angers` repart au cap 127° : **3°**. On veut 30° au plus, 60° est la limite. Aucune route n'arrive à Brest ; celle-ci en part au cap 241°.

## Les tronçons

| De | À | Le fil |
|---|---|---|
| 0 | 12,2 | Brest, puis la rade, jusqu'aux ponts de Plougastel |
| 12,2 | 51,6 | L'Élorn : l'estuaire, Landerneau, la Roche-Maurice |
| 51,6 | 59,9 | Sizun et le lac du Drennec |
| 59,9 | 81,7 | Les monts d'Arrée |
| 81,7 | 87,5 | Huelgoat, puis le Fao |
| 87,5 | 107 | L'Aulne et Cléden-Poher |
| 107 | 155,8 | Le canal de Nantes à Brest, par Glomel et Gouarec |
| 155,8 | 165,4 | Le lac de Guerlédan |
| 165,4 | 185,6 | Le Blavet, jusqu'à Pontivy |
| 185,6 | 240,1 | Le canal, puis l'Oust, par Rohan et Josselin |
| 240,1 | 258 | Les champs de Guillac, l'Yvel et l'étang au Duc |
| 258 | 296,9 | Brocéliande et le pays des pierres rouges |
| 296,9 | 315,2 | Le Meu |
| 315,2 | 329,8 | Les étangs d'Apigné, la Vilaine et Rennes |

Le détail est dans la feuille de route.

## La correction du tracé

Faite le 2026-12-30, avant les villages, puis reprise du km 83,8 au km 88,9. La ligne passait dans des cimes, ou sa caméra les touchait, en huit endroits ; trois autres étaient à moins de 1 m. Aucun carreau refait ni ajouté.

| Km | Le défaut : jusqu'où dans la cime | Écart, au plus |
|---|---|---|
| 42,3 | 0,9 m | 20 m à droite |
| 85,7 | 0,7 m | 15 m à gauche |
| 88,5 | cime 0,7 m sous elle | 9 m à droite |
| 124,6 | 4,3 m, vue bouchée | 30 m à droite |
| 149,8 | 4,1 m, vue bouchée | 22 m à gauche |
| 153,7 | 4,5 m, vue bouchée | 25 m à gauche |
| 155,6 | cime 0,8 m sous elle | 9 m à gauche |
| 156,9 | 1 m | 16 m à gauche |
| 170,1 | 0,1 m | 17 m à gauche |
| 235,6 | cime 0,6 m sous elle | 15 m à droite |
| 290 | 1,4 m | 14 m à gauche |

Trois autres écarts, au km 40,4 (7 m à droite), au km 84,1 (9 m à gauche) et au km 87,6 (3 m à droite), reprennent la longueur ajoutée par les premiers. La ligne entière ne gagne que 2,3 m : les kilomètres de la feuille de route restent justes à 100 m près. La reprise vient de l'écart du km 85,7 : à 25 m, il faisait tourner le tracé de 30,2°, et le moteur n'en veut pas plus de 30. Le plus fort virage est maintenant de 27,9°.

**La recherche des arbres gênants** a été faite tous les 2 m sur toute la ligne, avec les arbres que le moteur plante : sous l'abeille et ses ailes, sur le trajet de la caméra à l'abeille, et autour de la caméra. Après : aucun
passage. `toits.mjs` : 0 toit traversé. **Il reste dix-neuf endroits, en forêt, où une cime est à moins de 3 m sous elle** ; les plus serrés, dans l'axe, sont au km 113,4 (1,4 m ; 0,5 m en cherchant jusqu'à 2 m de côté), au km 27,2 (1,5 m) et au km 236,9 (1,6 m).

## Le profil du vol

Le vol va de 5,5 m d'altitude (km 1,7, sur la rade) à 380,6 m (km 63,4, Tuchenn Kador) ; 3 688 m de montée en tout. Au-dessus du sol : 29 m au milieu ; 5,5 m au plus bas, sur l'eau ; 71 m au plus haut, au km 263,2, au-dessus du
Val sans Retour.

- **Les deux grands pics sont vrais** : Tuchenn Kador (km 63,4) et le Mont-Saint-Michel (km 65,8, 347 m). Celui du km 7,4 (86 m) est la pointe de Plougastel, celui du km 10,9 (45 m) les deux ponts, celui du km 105 le bourg de Cléden-Poher, celui du
  km 269 le haut de la forêt de Paimpont.
- **Une bosse, au km 241,5** : le vol monte de 54 à 100 m, puis revient à 48 m. Elle est vraie : entre l'Oust et l'Yvel, le sol monte de 29 à 73 m.
- **Une marche**, au barrage de Guerlédan (km 165) : le vol monte de 20 m, puis descend de 50 m. Elle est voulue ; mais la bosse vient en partie des 200 m sans aucun relevé, où la fabrique suppose 20 m d'arbres. À l'image, rien ne choque.
- **Quinze pentes à 15 %**, la limite du vol, toutes sur des reliefs vrais : la pointe de Plougastel (km 6,6 et 7,7 à 7,9), le bord du Drennec (58,5), Tuchenn Kador (62,5 à 62,9 et 64 à 64,1), le Mont-Saint-Michel (65,3 et 65,4), Tréhorenteuc (262,3).
- **Très bas sur l'eau**, à 5,5 m, sur la rade et l'estuaire, du km 1 au km 20 hors des deux pics.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 419 passages de commune, 330 reliefs, 197 bâtiments, 205 eaux |
| Emplacements d'objets | 1 158 (609 berges, 60 toits, 489 arbres) ; plus grand écart 7 095 m, à partir du km 7,7, sur la rade et l'estuaire |
| Carreaux | 1 047 : 1 040 faits, 7 partagés, tous à Rennes |
| Carrés lointains | 149 : 108 faits, 41 partagés |
| Poids | 58,7 Mo ajoutés (57,6 de carreaux, 1,1 de lointain), soit 0,18 Mo par km. Avec les partagés : 60,4 Mo |
| Carreau le plus lourd | `147_6836`, 260 Ko |

- **LiDAR HD absent du km 64,6 au km 274,8** : 269 carrés le long de la ligne, 661 carreaux entiers. Le MNS corrélé donne la hauteur des arbres et des toits.
- **Deux carrés sans aucun relevé** : km 1,2 à 1,3, au-dessus de l'eau de la rade, et km 165 à 165,2, au bout du lac de Guerlédan.
- Pendant la fabrication, le service de l'IGN a répondu « 400 » plusieurs fois ; relancer a suffi. Aucun carreau n'a été retouché à la main. Le détail est dans `referentiel/lignes/brest-rennes/sources.md`.

## Le budget du moteur

Mesuré le 2026-12-30 par `budget-ligne.mjs` sur toute la ligne, villages posés, au pas de 100 m : 3 298 lieux sur cinq tailles d'écran, puis 795 lieux pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000
triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 389 886 | km 167,8, carreau `253_6802`, ordinateur et téléphone couché : les bois du Blavet, après Guerlédan |
| Appels de dessin | 138 | km 53,2, carreau `177_6834`, ordinateur et téléphone couché : le bois après Sizun |
| Triangles, pendant un changement de niveau | 370 855 | km 328,1, carreau `351_6789` : l'entrée de Rennes |
| Appels, pendant un changement de niveau | 135 | km 83,2, carreau `201_6828` : le Fao, après Huelgoat |

## Les gares

Seize villages pour 329,8 km, tous les 16,2 à 24,7 km ; le tableau est dans la feuille de route. `node outils/villages.mjs brest-rennes --controle` : « 16 villages, every check holds », sans aucune note. `planchers.mjs` : « free » partout ; de
155 à 287 boîtes.

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 7 (44 %) | 7 (44 %) | 2 (13 %) | 19 % | 7 |
| Fourchette, 8 villages et plus | 35 à 50 % | 35 à 55 % | 5 à 15 % | 30 % au plus | cinq au moins |

- **Dans l'ordre** : dans les arbres, clairière, dans les arbres, en corniche, barge, sur les toits, clairière, en l'air, sur pilotis, sur les toits, sur pilotis, sur les toits, barge, dans les arbres, en l'air, sur pilotis. Aucun grand mât.
- **Au nœud de Rennes** : le dernier village est sur pilotis, et `rennes-angers` commence en clairière. La règle tient.
- **Ce qui n'a pas tenu, à Brest** : l'outil propose une corniche, mais ses planchers entreraient jusqu'à 13 m dans les arbres et les bâtiments. C'est le seul écart à ses propositions. Une clairière y tient aussi, mais la vue au repos serait dans un
  arbre ou un toit. Dans les arbres, le village fait **287 boîtes**, sept de plus que les 280 voulues ; le moteur en accepte 320. Cléden-Poher en fait 282.
- **Des lieux sans village** : Sizun, Bon-Repos et la Chambre au Loup, faute d'écart possible.
- **Deux gares déplacées** le 2026-12-30, après les avoir vues dans le jeu. À Mordelles, la tour était à 20 m du quai, et le moteur ne dessine pas de passerelle pour un village sur pilotis : l'abeille arrivait à une tour seule dans la rivière. La gare
  avance de 78 m, du km 310,96 au km 311,04, et la tour touche le quai. À Rohan, la tour était décalée de 2 m, et aucune passerelle ne reliait les maisons : la gare recule de 10 m, au km 208,45 ; la tour touche le quai, et les maisons les plus proches y sont reliées.
- **Les petits villages** : trois maisons seulement à Mellionnec et à Iffendic, comme toujours en l'air ; sept places ailleurs. Le moteur n'en dessine pas toujours autant : six sur pilotis, cinq dans les arbres et sur les toits, quatre en
  corniche, trois en clairière et sur une barge.
- **Les noms** : aucun n'est déjà pris dans les arbres des autres routes ni dans le fichier des nœuds. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Les passerelles** : 21 m à Cléden-Poher, 14 m à Landerneau, 12 m à Pontivy ; le moteur les dessine pour ces sortes. À Paimpont, l'abeille descend par un câble en biais, sur 6 m. 2 m au plus ailleurs.
- **Les barges** : le pont est à 0,5 m au-dessus de l'eau à Huelgoat, à 0,4 m à Ploërmel.
- **Les grandes routes** : aucune gare à moins de 100 m d'une route à deux chaussées ou d'une voie rapide. Les plus proches sont à 410 m, à Paule et à Brest.
- **Vues de dessus, toutes regardées** : rien de mal posé.
- **Vus dans le jeu** le 2026-12-30, à l'arrivée, à deux moments de la descente, à l'arrêt et de dehors : les seize villages. Partout l'abeille est visible, des maisons aussi à l'arrêt, et aucun plancher n'est dans un arbre, un toit ou l'eau. Aucun pont ni aucune route
  ne traverse un village. Les deux gares déplacées ont été revues. La gare d'arrivée, à Rennes, a été regardée aussi : libre de tout toit.
- **Autour des deux gares déplacées**, tous les 20 m sur 1 km, 0 vue au-dessus du budget : au plus 135 appels à Rohan et 327 780 triangles à Mordelles.
- **La ligne pour `SOURCES.md`** : « `brest-rennes/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Aucune sorte neuve** proposée, aucun emblème.

## Ce qui se voit dans le jeu

Soixante-quatorze images de la route prises au moteur le 2026-12-30 et regardées, sans compter celles des villages : quarante-deux avant la correction, vingt-six après, six après la reprise du km 83,8 au km 88,9. Aucun trou dans le sol sous l'abeille, aucun bâtiment flottant, l'abeille entière partout. Six sont ici.

| Image | Ce qu'on voit |
|---|---|
| `km-025.jpg` (km 24,7) | Landerneau et l'Élorn, là où se pose le village, juste avant le pont de Rohan |
| `km-065.jpg` (km 65,5) | La pente nue du Mont-Saint-Michel, dans les monts d'Arrée |
| `km-161.jpg` (km 161,5) | Le lac de Guerlédan entre ses versants boisés |
| `km-167.jpg` (km 167,8) | L'endroit le plus lourd : les bois au-dessus du Blavet |
| `km-231.jpg` (km 231,3) | Josselin, son château au bord de l'Oust |
| `km-272.jpg` (km 272,6) | L'étang de Paimpont, vu depuis les arbres du village |

La carte entière est dans `carte.jpg`, le profil dans `controle.jpg`.

**Les endroits signalés, regardés de près** :

- **La rade, km 0,5 à 2,3** : de l'eau libre, sans trou ni arbre. Entre Brest et Plougastel, la vue est vide : la mer et l'horizon.
- **Le pont de l'Iroise, km 10,96** : l'abeille passe au-dessus des tabliers, sans rien toucher. **Le moteur ne dessine ni les pylônes ni les haubans** ; il ne reste que deux rubans de route.
- **Le barrage de Guerlédan, km 165** : le lac, puis la vallée en contrebas ; rien ne manque à l'image.
- **Paimpont, km 267 à 279** : de la forêt serrée, l'abeille bien au-dessus.

## Les défauts, et ce qu'il faudrait

| Défaut | Proposition |
|---|---|
| **Des éclats blancs en ligne sur l'eau** : la Penfeld, le pont de l'Iroise, Landerneau, le canal, Josselin, Rennes | Déjà signalés sur d'autres routes. C'est la berge des ruisseaux, que le moteur dessine aussi au milieu des lacs et des rivières larges (`waters`, dans `moteur/src/build/ground.ts`). À régler là, pour tout le réseau |
| **L'eau qui monte sur la berge, en dents**, à l'embouchure de la Penfeld (km 0,3) et à Landerneau (km 24,7) | Là où le contour de l'eau et le relief ne coïncident pas. Le tracé n'y est pour rien |
| **Les châteaux ressemblent à des immeubles** : Brest, Josselin | Défaut connu du moteur |
| **Aucun rocher au chaos de Huelgoat** (km 82,4) : à l'image, une forêt | Le moteur n'a pas de rochers. Le tracé n'y est pour rien |
| **Le pont de l'Iroise sans pylônes** | Un modèle à part, si le jeu en veut un : c'est le plus grand monument du départ |
| **Une nappe verte lisse à la place des arbres**, près de l'abeille, à Huelgoat (km 82,2) | Le carreau simplifié trop proche, déjà signalé sur `rennes-angers` |
| **Un arbre très haut au km 42,25** : sa cime dépasse l'abeille de 13 m, à 10 ou 20 m sur sa gauche. Il remplit un coin de l'image sur ordinateur, sans la cacher | Rien à faire, ou un écart plus large |
| **Du ciel à travers les bois lointains**, à gauche, au km 88,7 : la nappe qui remplace les arbres finit en dents au-dessus du sol | Défaut du moteur, déjà signalé sur `le-mans-tours` et `limoges-clermont` |
| **Le pont des barges paraît sous l'eau**, vu de 60 m avant la gare, à Huelgoat et à Ploërmel ; il est sec à l'arrêt | Le moteur rapproche l'eau de l'œil (`polygonOffset`, dans `moteur/src/scene/materials.ts`) et elle passe devant le pont. Vérifié : sans ce décalage, le pont est sec de loin aussi. Changer la place n'y fait rien |
| **Neuf hauteurs de bâtiments douteuses** à moins de 300 m | La liste est dans `sources.md`. À trancher avec les autres routes |

## Choix de l'agent

- Tout le tracé, les places des seize villages et les noms des quinze qui ne sont pas à un nœud.
- Les écarts de la ligne, leur côté et leur largeur ; les dix-neuf cimes proches laissées telles quelles.
- Le village de Brest dans les arbres plutôt qu'en l'air : sept maisons au lieu de trois, pour un départ de route.
- Le Mont-Saint-Michel plutôt que Sizun, Guerlédan plutôt que Bon-Repos.
- Les six images : cinq beaux lieux, et l'endroit le plus lourd.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- **La hauteur des arbres entre les km 64,6 et 274,8** ne vient que des photos aériennes. Elle n'a été comparée à rien. Quand l'IGN publiera le LiDAR HD, il faudra refaire la ligne et ses carreaux.
- **Le dernier kilomètre n'a aucune image** : la page de mesure ne sait pas partir plus loin. Seuls les toits, les arbres et le budget y ont été calculés.
- La recherche des arbres gênants ne vaut que pour la vue habituelle, pas pour une vue tournée ou éloignée par le joueur.
- Le budget est compté tous les 100 m : une pointe entre deux points peut échapper. Les vues tournées n'ont pas été comptées.
- Les villages sont vus dans le jeu, mais sur des images fixes, sur un écran d'ordinateur : pas sur un téléphone, ni pendant toute la descente.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie.
- La durée de fabrication complète n'a pas été relevée.
- Les faits cités de mémoire sont listés à la fin de la feuille de route.

## À reporter dans les fichiers communs

- `referentiel/reseau.json` : Brest → Rennes, fabriquée, 329,8 km.
- `referentiel/SOURCES.md` : le paragraphe de `sources.md`, avec l'absence de LiDAR HD, et la ligne des villages donnée plus haut.
- `docs/passation.md` : la route est faite ; restent la relecture et les défauts du moteur ci-dessus.
