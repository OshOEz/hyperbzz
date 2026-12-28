# Rapport de `grenoble-sisteron`

**La route est livrée, sans faute de vol connue.** `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, elle ne traverse aucun toit, et ses huit villages d'abeilles
passent tous les contrôles.

L'idée : entrer dans la montagne par l'eau et en ressortir de l'autre côté. On remonte le Drac de lac en lac, on passe le Dévoluy par les Étroits et
le col du Festre, puis le Buëch descend jusqu'à la cluse de Sisteron.

## Ce qui a changé depuis la relecture

- **Le barrage du Sautet** (km 58,3 à 59,1), seul défaut important. Un faux sommet de 876 m, dans les données, faisait monter l'abeille à 881 m. La ligne passe maintenant jusqu'à 57 m au nord du barrage :
  le vol culmine à 791 m. Il reste un passage à 94 m au-dessus du décor au plus (km 58,4), parce que le vrai mur est plus raide que les 15 % du vol. La gorge se voit (`km-058.jpg`).
- **Un bâtiment traversé à Saint-Disdier** (km 70,56). Cinq points du tracé, du km 70,2 au km 70,8, sont écartés de 17 m au plus.
- **Les toits.** Le moteur plafonne maintenant le faîte d'un toit à 5 m au-dessus des murs. Avec cette règle, le compte fait mètre par mètre sous la ligne donne **zéro toit traversé**.
- **Six lieux de plus** : quatre églises (Saint-Pierre-de-Mésage, Saint-Disdier et La Cluse, sans nom à l'IGN, et Saint-Martin de Laragne), les Petites Gillardes et le Haut Étroit.
- **Huit villages d'abeilles**, voir « Les gares ». Les carreaux n'ont pas changé.

Les défauts mineurs de la relecture restent, et sont dits plus bas : les passages hauts de Laffrey et de Ponsonnas, les deux quasi-demi-tours, l'arrivée jamais vue dans le moteur, ce qui est écrit de mémoire
dans la feuille de route, et les défauts du moteur.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 164,1 km, 1,47 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil | 84 %, 83 % avec la ville | 60 % au moins |
| Traversées de ville | Grenoble, km 0 à 5,5 : 3,4 % | 20 % |
| Lieux remarquables | 61, en 54 endroits : un tous les 3 km | un tous les 15 km |
| Plus long passage sans lieu | 13,9 km, d'Antonaves (km 148,3) au château de Sainte-Euphémie (km 162,2) | 30 km |

Les fils : le Buëch 24 %, le Drac 18 %, la Souloise 11 %, le Petit Buëch 11 %, la Jonche 6 %, le Béoux 5 %, la Romanche 3 %, le Grand Lac de Laffrey 2 %,
la Ribière 2 %, la Méouge 2 %, le lac de Pétichet 1 %. L'Isère et le lac de Pierre-Châtel sont longés moins de 2 km : ils ne comptent pas.

La route couvre un seul tronçon de `reseau.json`, Grenoble → Sisteron : du km 0 au km 164,1. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Les nœuds

| Nœud | On arrive | On repart | Virage |
|---|---|---|---|
| `grenoble` | `annecy-grenoble`, cap 226° | cette route, cap 253° | 27° |
| `sisteron` | cette route, cap 148° | `sisteron-valensole`, cap 152° | 4° |

Les deux tiennent dans les 30° voulus. Les caps se mesurent entre le nœud et le point à 100 m. `sisteron-valensole` est lue dans sa branche : si son tracé change, il faut remesurer.

## Les virages, adoucis

Les virages de plus de 30° du premier tracé ont été adoucis par programme ; la ligne s'en écarte de 91 m au plus. Elle a perdu 1,1 km, et tous les
kilomètres de la feuille de route ont été refaits : les lieux viennent de `make.py trace`, les bornes des tronçons sont déduites de celles des lieux voisins. D'un
point de la ligne au suivant, à 100 m, le cap tourne encore de 104° aux Étroits (km 76,2), de 88° et 84° dans les lacets de Laffrey (km 23,9 et 24,9) et de
77° dans la Méouge (km 146,4).

Deux de ces passages sont de quasi-demi-tours, à regarder en mouvement : aux Étroits, le cap de corde en corde tourne de 90° puis de 79° en 200 m ; au pont roman de la Méouge, le cap de la ligne tourne de 70° puis
de 77° en 200 m.

## Le profil du vol

Regardé sur `controle.jpg` et recalculé tous les 5 m, contre le plus haut du décor sur 20 m de large. Le vol va de 219 à 1 457 m, 3 084 m de montée en tout. La hauteur médiane au-dessus du décor est de
17 m, la plus petite de 5,5 m (km 62,1) ; la pente ne dépasse jamais 15 %.

- **Aucun faux pic, aucune marche, aucune plongée**, y compris aux deux passages refaits.
- **Des arbres dessinés sur la ligne** : elle passe sous une cime sur 336 m en tout, au pire 13,5 m trop bas au km 12,95, et surtout du km 12,75 au km 13,06. Seize des dix-sept endroits
  sont dans l'eau : ce sont les faux arbres du moteur, pas le tracé, qui reste à 5,5 m au moins du LiDAR HD. Le filtre des arbres dans l'eau, prévu pour tout le réseau, doit les ôter.
- **Des passages hauts**, là où le sol tombe ou monte plus vite que 15 % : 123 m au-dessus du décor au km 45,7, dans la descente du pont de Ponsonnas ; 110 m au km 23, au pied de la rampe de Laffrey ;
  94 m au km 58,4, avant le barrage du Sautet ; 91 m au km 120,6, contre le rocher de Serres ; 85 m au km 146,5, dans la Méouge ; 73 m au km 68,9, dans le défilé de la Souloise ; 70 m au km 76,1, aux Étroits ; 51 m au
  km 163,7, avant la cluse.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 642 points ; 246 communes, 165 reliefs, 159 bâtiments, 112 eaux |
| Emplacements d'objets | 631 (230 berges, 40 toits, 361 arbres), au moins 101 demandés ; plus grand écart 1 868 m, à partir du km 72,1 |
| Villages | 8, et le bout ; `villages.json` et `sites.json` |
| Carreaux | 514 : 493 nouveaux, 21 déjà dans `dev`, 13 avec `gap-sisteron` et 8 avec `annecy-grenoble` |
| Carrés lointains | 100 : 1 nouveau, 99 déjà dans `dev` |
| Poids ajouté | 36 Mo, soit **0,22 Mo par km**. Les 514 carreaux pèsent 38,9 Mo |
| Carreau le plus lourd | `914_6458`, à Grenoble : 220 Ko |
| Durées | ligne : 2 min 22 s, les données déjà téléchargées ; carreaux : faits en plusieurs fois, durée totale non relevée |

- **LiDAR HD** : il manque par taches autour du lac du Sautet, du km 59 au km 62,1, dans huit carreaux, sur 3,8 % du plus touché. Le MNS corrélé
  y répond partout : aucun arbre inconnu.
- `sisteron-valensole`, encore hors de `dev`, a pu faire les mêmes carreaux à Sisteron : non comparé.

## Les gares

Huit villages pour 164,1 km, tous les 15,2 à 25 km ; le tableau est dans la feuille de route. `node outils/villages.mjs grenoble-sisteron --controle` : « every check holds ».

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 50 % | 38 % | 13 % | 13 % | 8 |
| Fourchette | 35 à 50 % | 35 à 55 % | 5 à 15 % | 30 % au plus | 5 au moins |

- **Les sortes** sont toutes celles que l'outil propose. Le premier village est sur pilotis ; le dernier d'`annecy-grenoble` est en corniche : pas deux fois la même de suite. Le dernier, à la Méouge, est **dans les
  arbres** (`canopy`) : le premier de `sisteron-valensole`, qui n'a pas encore de villages, ne doit donc pas l'être.
- **Les communes** : la gare du Sautet est à Ambel, pas à Pellafol comme écrit d'abord.
- **Signalé, non refusé** : à Grenoble, le bord des carreaux est à 743 m du village, pour 900 voulus. C'est le nœud, il ne bouge pas.
- **Ce qui n'a pas tenu** : une gare au pont roman de la Méouge (km 146,4) et une au col du Festre (km 84,8). Aucun nom de commune ne se trouve à moins de 3 km le long de la ligne ; la première a reculé de 1,8 km, à Châteauneuf-de-Chabre.
- **Les huit vues de dessus sont regardées.** La seconde relecture a trouvé deux maisons de Serres dans des arbres : la gare a avancé de 30 m, au km 120,77, et plus aucun plancher n'y touche une cime. Quatre sont au plus serré : à Vizille et à la Méouge, trois ou quatre maisons seulement, entre toits et arbres ; aux Étroits, en l'air, trois
  maisons à 39 m du sol au moins ; à Ponsonnas, une maison sous la ligne même et une cabine de 82 m de trajet.
- **Aucune sorte neuve** proposée, aucun emblème.
- **La ligne pour `SOURCES.md`** : « `grenoble-sisteron/villages.json`, `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- **Pour `reseau.json`** : Grenoble → Sisteron, état fait, 164,1 km.

## Le budget du moteur

Refait sur la ligne d'aujourd'hui par `budget-ligne.mjs`, au pas de 100 m, sur `dev` repris : 1 641 lieux, sur cinq tailles d'écran, puis 404 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 384 662 | km 56,1, carreau `927_6417`, ordinateur : la forêt des gorges du Drac |
| Appels de dessin | 139 | km 93,6, carreau `926_6392`, ordinateur : la descente du Béoux |

## Ce qui se voit dans le jeu

Vingt-quatre lieux photographiés, toutes les images regardées ; sept sont ici. Refaites sur la ligne d'aujourd'hui : les km 0,3, 19,2, 53,4, 58,1, 58,5, 58,8, 70,4, 70,6, 104, 120,7 et 163. Les autres datent d'avant la
correction : à ces kilomètres, ni la ligne ni la vue n'ont bougé, sauf au km 155, où elle passe 2,5 m plus haut.

| Image | Ce qu'on voit |
|---|---|
| `km-028.jpg` (km 28,4) | Le Grand Lac de Laffrey, au ras de l'eau, entre ses deux rives |
| `km-056.jpg` (km 56,1) | L'endroit le plus lourd : la forêt des gorges du Drac |
| `km-058.jpg` (km 58,1) | La fin des gorges, juste sous le Sautet : le Drac tout en bas, les versants à hauteur d'abeille |
| `km-069.jpg` (km 69) | Le défilé de la Souloise : la rivière, la route et les deux versants |
| `km-070.jpg` (km 70,6) | Saint-Disdier, juste après le bâtiment qu'elle ne traverse plus |
| `km-120.jpg` (km 120,7) | Serres et ses toits, vus du rocher |
| `km-146.jpg` (km 146,2) | La bouche des gorges de la Méouge |

Les autres : Grenoble (km 0,3), Vizille (19,2), le barrage de Saint-Pierre-Cognet (46,4), sa retenue (53,4), le pied du versant du Sautet (58,5 et 58,8), son lac (59,6
et 61), Saint-Disdier (70,4), les Étroits (76), le col du Festre (84,6), Potrachon (91,6), Veynes (104), le Petit Buëch (109,1), des lavandes près d'Antonaves (148,4), le Buëch (155) et l'entrée de
Sisteron (163).

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **De l'eau qui monte sur les pentes** : au barrage de Saint-Pierre-Cognet (km 46,4), dans le défilé de Potrachon (km 91,6). L'eau est posée sur le relief, et le contour de la
   BD TOPO mord sur la rive : jusqu'à 20 m de dénivelé dans la surface d'un même lac.
2. **Des arbres dans l'eau** : 13 452 arbres isolés sur 259 167 (5,2 %) sont dans une surface d'eau de la BD TOPO, dont 9 295 dans une eau intermittente, des
   graviers et des îles que le moteur remplit d'eau. Bien visibles à Grenoble (km 0,3), à Potrachon (km 91,6) et sur les tresses du Buëch (km 155), où la rivière a l'air d'un lac ; un alignement
   d'arbres flotte sur le lac du Sautet (km 59,6), et un grand conifère y sort de l'eau, contre la ligne (km 61). Le Grand Lac de Laffrey est propre.
3. **De fausses tours** (km 53,3 à 53,7) : six maisons au bord de la retenue, 23 à 31 m écrits dans la BD TOPO pour 12 à 15 m vus par le LiDAR HD. En tout, 24
   bâtiments à moins de 600 m de la ligne ont au moins 10 m de trop. À Saint-Disdier, un immeuble haut comme une tour se dresse à droite (km 70,4).
4. **Les barrages n'ont pas de forme** : celui de Saint-Pierre-Cognet est un talus d'herbe (km 46,4) ; celui du Sautet ne se reconnaît pas (km 58,8), la ligne passe à côté, le long du versant.
5. **Des rubans clairs sur l'eau** (km 0,3, 46,4, 56,1, 61, 109,1 et 155), déjà signalés par `sisteron-valensole`.
6. **Des arbres trop hauts dans le défilé de la Souloise** : 63 arbres de 45 à 60 m, presque tous au bord des falaises du km 66 au km 69, où le LiDAR
   prend sans doute le rocher pour un arbre.

Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

## Choix de l'agent

- Tout le tracé, et d'abord le Drac, le Dévoluy et le Buëch au lieu du Trièves et du col de la Croix-Haute.
- L'écart de 2 km pour Veynes, l'aller et retour dans la Méouge.
- L'adoucissement des virages, plutôt qu'un nouveau dessin.
- Grenoble, seule traversée de ville déclarée.
- Le détour de 57 m au nord du barrage du Sautet, et celui de 17 m à Saint-Disdier.
- Les places, les sortes et les noms des villages, sauf le premier et le bout, fixés pour tout le réseau.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main pour cacher les défauts ci-dessus. Deux altitudes seulement sont corrigées, au bord de
  `913_6446` et de `928_6409`, pour que ces carreaux se joignent à leurs voisins : voir `sources.md`.

## Doutes

- Le barrage du Sautet : la gorge se voit de nouveau, mais pas le mur, que des arbres cachent et que le moteur ne dessine pas.
- 164 km pour 117 inscrits dans `reseau.json` : à 25 km/h, 6 h 34 de vol.
- Des lavandes en fleur dès le km 148,4, près d'Antonaves, donc avant Valensole : c'est ce que dit le RPG ; à juger, puisque la lavande est la fin du voyage.
- Le virage de 104° aux Étroits est serré ; il suit le vallon, mais n'a pas été regardé en mouvement.
- Aux km 23 et 45,7, elle vole à plus de 100 m du décor : c'est l'effet de la limite de pente de la fabrique.
- Vizille : le village est au bout du parc, à 900 m du château. Plus près, le grand mât de Ponsonnas serait à plus de 25 km.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les villages n'ont été vus que de dessus, pas dans le jeu.
- Le compte des arbres dans l'eau, des arbres trop hauts et des bâtiments trop hauts date d'avant la correction ; les carreaux sont les mêmes.
- Le confluent, la citadelle et l'arrivée à Sisteron n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 163.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- La colonne « Ce qu'on voit » de la feuille de route est en partie écrite de mémoire : seuls les lieux des images ci-dessus ont été regardés.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `grenoble-sisteron/`, depuis `referentiel/lignes/grenoble-sisteron/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 493 et + 1, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Grenoble → Sisteron, à passer à l'état fait ; 164,1 km tracés pour 117 inscrits.
- `docs/passation.md` : l'état de la route, le barrage compté deux fois, l'eau qui monte sur les rives.
- Les traductions : les noms des lieux, si le jeu les affiche.
