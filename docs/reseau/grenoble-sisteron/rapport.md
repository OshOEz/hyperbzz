# Rapport de `grenoble-sisteron`

**La route est livrée, avec une faute de vol à trancher au km 58,7** : au barrage du Sautet, un faux sommet de 876 m fait monter l'abeille jusqu'à 106 m
trop haut, du km 57,2 au km 59,5. Elle passe donc loin au-dessus des gorges du Drac et du barrage, deux des plus beaux lieux de la route. Le tracé n'a pas été touché ;
la correction proposée est plus bas. Tout le reste tient : `make.py trace` ne reproche rien et aucune vue ne dépasse le budget du moteur.

L'idée : entrer dans la montagne par l'eau et en ressortir de l'autre côté. On remonte le Drac de lac en lac, on passe le Dévoluy par les Étroits et
le col du Festre, puis le Buëch descend jusqu'à la cluse de Sisteron.

## La faute du Sautet (km 58,7)

- **Ce qui se passe.** Au barrage, le RGE ALTI donne le haut de l'ouvrage comme sol (758 m), et le MNH LiDAR HD donne 118 m de hauteur au-dessus du fond de
  la gorge. La fabrique ajoute les deux et trouve 876 m, au lieu de 767 m environ. La tache fait 20 m sur 27.
- **L'effet.** Le vol monte à 881 m au lieu de 776. Au km 58,3, elle est à 157 m au-dessus du décor, le plus grand écart de la route. Sur
  `km-058.jpg`, la gorge ne se voit pas.
- **La correction proposée.** Décaler la ligne de 50 m vers le nord, du km 58,6 au km 58,9 : le plus haut point relevé y tombe de 876 à 785 m. C'est
  mesuré sur la surface, non essayé en vol. Il faut ensuite refaire la ligne (3 min), vérifier les carreaux, et reprendre le budget et les images de
  ce passage. L'autre voie est de corriger la fabrique, pour tous les grands barrages.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 164,1 km, 1,47 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil | 84 %, 83 % avec la ville | 60 % au moins |
| Traversées de ville | Grenoble, km 0 à 5,5 : 3,4 % | 20 % |
| Lieux remarquables | 55, en 52 endroits : un tous les 3,2 km | un tous les 15 km |
| Plus long passage sans lieu | 13,9 km, d'Antonaves (km 148,3) au château de Sainte-Euphémie (km 162,2) | 30 km |

Les fils : le Buëch 24 %, le Drac 18 %, la Souloise 11 %, le Petit Buëch 11 %, la Jonche 6 %, le Béoux 5 %, la Romanche 3 %, le Grand Lac de Laffrey 2 %,
la Ribière 2 %, la Méouge 2 %, le lac de Pétichet 1 %. L'Isère et le lac de Pierre-Châtel sont longés moins de 2 km : ils ne comptent pas.

La route couvre un seul tronçon de `reseau.json`, Grenoble → Sisteron : du km 0 au km 164,1. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Les nœuds

| Nœud | On arrive | On repart | Virage |
|---|---|---|---|
| `grenoble` | `annecy-grenoble`, cap 226° | cette route, cap 253° | 27° |
| `sisteron` | cette route, cap 148° | `sisteron-valensole`, cap 152° | 4° |

Les deux tiennent dans les 30° voulus. `annecy-grenoble` et `sisteron-valensole` sont lues dans leurs branches : si leur tracé change, il faut remesurer.

## Les virages, adoucis

Les virages de plus de 30° du premier tracé ont été adoucis par programme ; la ligne s'en écarte de 91 m au plus. Elle a perdu 1,1 km, et tous les
kilomètres de la feuille de route ont été refaits : les lieux viennent de `make.py trace`, les bornes des tronçons sont déduites de celles des lieux voisins. D'un
point de la ligne au suivant, à 100 m, le cap tourne encore de 104° aux Étroits (km 76,2), de 88° et 84° dans les lacets de Laffrey (km 23,9 et 24,9) et de
77° dans la Méouge (km 146,4).

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 219 à 1 457 m, 3 156 m de montée en tout. La hauteur médiane au-dessus du décor est de
16 m, la plus petite de 5,3 m (km 26,6) ; la pente ne dépasse jamais 15 %.

- **Un faux pic** : le barrage du Sautet, ci-dessus. Aucun autre pic isolé de plus de 32 m.
- **Aucune marche, aucune plongée dans le décor.**
- **Des passages hauts**, là où le sol tombe ou monte plus vite que 15 % : 107 m au-dessus du décor au km 23, au pied de la rampe de Laffrey ; 107 m au
  km 45,7, dans la descente du pont de Ponsonnas ; 79 m au km 121, après le rocher de Serres ; 76 m au km 146,5, dans la Méouge ; 63 m au km 69, dans le
  défilé de la Souloise ; 51 m au km 163,7, avant la cluse.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 642 points ; 250 communes, 165 reliefs, 159 bâtiments, 111 eaux |
| Emplacements d'objets | 631 (230 berges, 40 toits, 361 arbres), au moins 101 demandés ; plus grand écart 1 868 m, à partir du km 72,1 |
| Carreaux | 514 : 501 nouveaux, 13 partagés avec `gap-sisteron`, arrivée dans `dev` entre-temps, autour de Sisteron |
| Carrés lointains | 100 : 19 nouveaux, 81 partagés avec `dev` |
| Poids ajouté | 37,6 Mo (37,3 de carreaux, 0,2 de lointain, arrondis), soit **0,23 Mo par km**. Les 514 carreaux pèsent 38,9 Mo |
| Carreau le plus lourd | `914_6458`, à Grenoble : 220 Ko |
| Durées | ligne : 2 min 22 s, les données déjà téléchargées ; carreaux : faits en plusieurs fois, durée totale non relevée |

- **LiDAR HD** : il manque par taches autour du lac du Sautet, du km 59 au km 62,1, dans huit carreaux, sur 3,8 % du plus touché. Le MNS corrélé
  y répond partout : aucun arbre inconnu.
- `annecy-grenoble` et `sisteron-valensole`, encore hors de `dev`, ont pu faire les mêmes carreaux à Grenoble et à Sisteron : non comparé.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, sur `dev` repris : 1 641 lieux, sur cinq tailles d'écran, puis 404 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 384 662 | km 56,1, carreau `927_6417`, ordinateur : la forêt des gorges du Drac |
| Appels de dessin | 139 | km 93,6, carreau `926_6392`, ordinateur : la descente du Béoux |

## Ce qui se voit dans le jeu

Vingt images prises, toutes regardées ; six sont ici.

| Image | Ce qu'on voit |
|---|---|
| `km-028.jpg` (km 28,4) | Le Grand Lac de Laffrey, au ras de l'eau, entre ses deux rives |
| `km-056.jpg` (km 56,1) | L'endroit le plus lourd : la forêt des gorges du Drac |
| `km-058.jpg` (km 58,4) | La faute du Sautet : elle est si haut que la gorge ne se voit pas |
| `km-069.jpg` (km 69) | Le défilé de la Souloise : la rivière, la route et les deux versants |
| `km-120.jpg` (km 120,7) | Serres, ses toits et son rocher |
| `km-146.jpg` (km 146,2) | La bouche des gorges de la Méouge |

Les quatorze autres : Grenoble (km 0,3), Vizille (19,2), le barrage de Saint-Pierre-Cognet (46,4), sa retenue (53,4), le barrage du Sautet (58,8), son lac (59,6
et 61), les Étroits (76), le col du Festre (84,6), Potrachon (91,6), le Petit Buëch (109,1), des lavandes près d'Antonaves (148,4), le Buëch (155) et l'entrée de
Sisteron (163).

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **De l'eau qui monte sur les pentes** : à la retenue de Saint-Pierre-Cognet (km 46,4), dans le défilé de Potrachon (km 91,6). L'eau est posée sur le relief, et le contour de la
   BD TOPO mord sur la rive : jusqu'à 20 m de dénivelé dans la surface d'un même lac.
2. **Des arbres dans l'eau** : 13 452 arbres isolés sur 259 167 (5,2 %) sont dans une surface d'eau de la BD TOPO, dont 9 295 dans une eau intermittente, des
   graviers et des îles que le moteur remplit d'eau. Bien visibles à Grenoble (km 0,3), à Potrachon (km 91,6) et sur les tresses du Buëch (km 155), où la rivière a l'air d'un lac ; un alignement
   d'arbres flotte sur le lac du Sautet (km 59,6), et un grand conifère y sort de l'eau, contre la ligne (km 61). Le Grand Lac de Laffrey est propre.
3. **De fausses tours** (km 53,3 à 53,7) : six maisons au bord de la retenue, 23 à 31 m écrits dans la BD TOPO pour 12 à 15 m vus par le LiDAR HD. En tout, 24
   bâtiments à moins de 600 m de la ligne ont au moins 10 m de trop.
4. **Les barrages n'ont pas de forme** : celui de Saint-Pierre-Cognet est un talus d'herbe (km 46,4).
5. **Des rubans clairs sur l'eau** (km 0,3, 46,4, 56,1, 61, 109,1 et 155), déjà signalés par `sisteron-valensole`.
6. **Des arbres trop hauts dans le défilé de la Souloise** : 63 arbres de 45 à 60 m, presque tous au bord des falaises du km 66 au km 69, où le LiDAR
   prend sans doute le rocher pour un arbre.

Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

## Choix de l'agent

- Tout le tracé, et d'abord le Drac, le Dévoluy et le Buëch au lieu du Trièves et du col de la Croix-Haute.
- L'écart de 2 km pour Veynes, l'aller et retour dans la Méouge.
- L'adoucissement des virages, plutôt qu'un nouveau dessin.
- Grenoble, seule traversée de ville déclarée.
- Laisser le tracé tel quel au Sautet et dire la faute, au lieu de refaire la ligne sans accord.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main pour cacher les défauts ci-dessus. Deux altitudes seulement sont corrigées, au bord de
  `913_6446` et de `928_6409`, pour que ces carreaux se joignent à leurs voisins : voir `sources.md`.

## Doutes

- Le Sautet, d'abord : la route perd là son plus grand décor de gorge.
- 164 km pour 117 inscrits dans `reseau.json` : à 25 km/h, 6 h 34 de vol.
- Des lavandes en fleur dès le km 148,4, près d'Antonaves, donc avant Valensole : c'est ce que dit le RPG ; à juger, puisque la lavande est la fin du voyage.
- Le virage de 104° aux Étroits est serré ; il suit le vallon, mais n'a pas été regardé en mouvement.
- Aux km 23 et 45,7, elle vole à plus de 100 m du décor : c'est l'effet de la limite de pente de la fabrique.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le confluent, la citadelle et l'arrivée à Sisteron n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 163.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- La colonne « Ce qu'on voit » de la feuille de route est en partie écrite de mémoire : seuls les lieux des images ci-dessus ont été regardés.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `grenoble-sisteron/`, depuis `referentiel/lignes/grenoble-sisteron/sources.md` ; les totaux de `carreaux/` et
  `lointain/` (+ 501 et + 19, moins ce que les routes voisines auront déjà apporté).
- `referentiel/reseau.json` : Grenoble → Sisteron, à passer à l'état fait ; 164,1 km tracés pour 117 inscrits.
- `docs/passation.md` : l'état de la route, le barrage compté deux fois, l'eau qui monte sur les rives.
- Les traductions : les noms des lieux, si le jeu les affiche.
