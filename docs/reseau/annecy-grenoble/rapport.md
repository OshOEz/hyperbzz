# Rapport de `annecy-grenoble`

**La route est prête à relire** : tracé, ligne, 412 carreaux, 53 carrés lointains et documents. `make.py trace` ne reproche rien, aucun virage ne dépasse
28 degrés, et aucune vue ne dépasse le budget du moteur. Un défaut est à regarder d'abord : **à Chambéry, l'abeille traverse le toit du château des ducs
(km 69,36 à 69,48), puis celui d'un grand bâtiment (km 69,90 à 69,97)**. Il vient des toits que le moteur dessine, pas du tracé : voir « Ce qui se voit ».

L'idée : deux lacs, puis un désert de pierre. On descend du lac d'Annecy au lac du Bourget par la gorge du Chéran, puis on remonte les Guiers jusqu'au
monastère de la Grande Chartreuse, avant de tomber sur Grenoble par trois cols.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 129,2 km, 1,53 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil, hors villes | 81 % (80 % avec les villes) | 60 % au moins |
| Traversées de ville | 6,1 km, 4,7 % : Chambéry et Cognin (km 66,8 à 70,8), La Tronche et Grenoble (km 127,1 à 129,2) | 20 % |
| Lieux remarquables | 63, en 55 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 7,4 km | 30 km |

Les fils : Guiers 12 %, Hyères 11 %, Leysse 9 %, Laudon 8 %, Chéran 8 %, Sierroz 8 %, lac d'Annecy 7 %, lac du Bourget 6 %, ruisseau des Corbeillers 4 %,
ruisseau de Bellecombe, Guiers Vif, Vence et Charmeyran 3 % chacun. L'Isère, longée moins de 2 km, ne compte pas.

La route couvre deux tronçons de `reseau.json` (route 24) :

| Tronçon | De | À | Longueur |
|---|---|---|---|
| Annecy → Chambéry | 0 | 69,0 | 69,0 km, pour 42,4 inscrits |
| Chambéry → Grenoble | 69,0 | 129,2 | 60,2 km, pour 46,9 inscrits |

## Les virages et les raccords

Les virages de plus de 30 degrés ont été adoucis par programme, sans redessiner la route : le plus fort est maintenant de 28 degrés, le tracé a bougé de 27 m
au plus et perdu 0,5 km. La ligne, les carreaux, les images et les kilomètres de ce rapport sont ceux du nouveau tracé.

Règle des nœuds (30 degrés voulus, 60 au plus, caps pris à 100 m du nœud) :

| Nœud | Arrivée | Départ | Virage |
|---|---|---|---|
| `grenoble` | `annecy-grenoble`, cap 226° | `grenoble-sisteron`, cap 253° | **27°**, sous la limite voulue |
| `annecy` | aucune route n'y arrive encore | `annecy-grenoble` | rien à mesurer |

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 217 à 1 350 m, environ 2 780 m de montée en tout. Le point haut du sol est le col de Porte,
1 324 m (km 115,9). L'abeille est à 39 m du sol en hauteur médiane.

- **Aucun pic isolé**, donc ni grue ni antenne visible. **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Un creux** du km 33,2 au km 35,8 : le vol plonge dans la gorge du Chéran, puis remonte sur le plateau de Cusy. C'est le relief.
- **Les cassures de pente les plus fortes** : km 117,7 (−12 m, puis +8 m d'un point de 100 m au suivant, avant le col de Palaquit) et km 32,7 (−9 m, puis +10 m,
  avant le pont de l'Abîme). Elles tiennent la règle.
- **Des plongées**, où le sol tombe plus vite que l'abeille ne descend. Elle est à plus de 100 m du sol sur 6,6 % de la route :

| Où | Plus haut au-dessus du sol |
|---|---|
| Km 87,2 à 88,1, au sortir du Grand Goulet | 187 m |
| Km 107,2 à 108,1, après le monastère | 184 m |
| Km 112,1 à 114,1, dans la montée au col de Porte | 162 m |
| Km 124,2 à 127,3, du col de Vence à La Tronche | 217 m |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 129,2 km ; 232 communes, 130 reliefs, 191 bâtiments, 36 eaux |
| Emplacements d'objets | 448 (80 berges, 45 toits, 323 arbres), au moins 101 demandés |
| Carreaux | 412, tous faits pour cette route, aucun partagé avec une ligne de `dev` |
| Carrés lointains | 83 : 53 nouveaux, 30 partagés avec les lignes de `dev`, `gap-sisteron` comprise |
| Poids ajouté | 40,3 Mo (39,6 de carreaux, 0,7 de lointain), soit **0,31 Mo par km** |
| Carreau le plus lourd | `927_6500`, à Chambéry : 223 Ko |

**Un point du relief corrigé à la main**, au bord des carreaux `919_6475` et `919_6476`, à 500 m de la ligne vers le km 108,4 : l'IGN en avait rendu deux
altitudes, 937,5 et 936,0 m. Le carreau du sud prend celle du nord, selon la règle de `SOURCES.md` ; c'est noté dans `sources.md`.

Les carreaux ont demandé cinq lancers, dont un arrêt sur une erreur 400 passagère de l'IGN ; leur durée nette n'a pas été relevée.

**Le plus grand écart sans emplacement d'objet** : 2 980 m, à partir du km 112,6. L'abeille y monte au col de Porte au-dessus d'une forêt continue, souvent à
plus de 100 m du sol. Neuf arbres seulement y conviennent, tous au km 113,8. Ce n'est pas un trou des données.

**Le LiDAR HD a des trous sur les deux lacs** : la hauteur des arbres y vient du MNS corrélé, dans 14 carreaux, du km 2,2 au km 4,3 et du km 50,9 au
km 54,9. Aucun carreau n'est sans hauteur d'arbres. Sur les images des km 2,4 et 52,4, rien d'anormal : l'eau est nette et les arbres sont sur la rive.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 1 293 lieux, sur cinq tailles d'écran, puis 305 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 383 660 | km 24,4, carreau `941_6519`, ordinateur et téléphone couché : les bois du ruisseau de Bellecombe |
| Appels de dessin | 132 | km 103,8, carreau `917_6476`, ordinateur : la gorge du Guiers Mort |

Remesuré après la dernière reprise de `dev`, avec le moteur des villages : les mêmes nombres. Les images, elles, datent d'avant cette reprise.

## Ce qui se voit dans le jeu

Vingt-cinq images prises au moteur, toutes regardées ; six sont ici. Aucun bâtiment flottant, aucun trou dans le sol, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-005.jpg` (km 5) | Le lac d'Annecy et la rive de Sevrier, les montagnes au fond |
| `km-024.jpg` (km 24,4) | L'endroit le plus lourd : les bois et les prés des Bauges |
| `km-058.jpg` (km 57,6) | Le bout du lac du Bourget, avec des arbres dans l'eau |
| `km-087.jpg` (km 87,2) | La sortie du Grand Goulet : la falaise, puis la plaine des Échelles, 187 m plus bas |
| `km-106.jpg` (km 105,8) | Le monastère de la Grande Chartreuse sous sa falaise |
| `km-125.jpg` (km 124,6) | La descente sur Grenoble |

Les défauts, hors de ce qu'une route a le droit de modifier :

1. **L'abeille traverse deux toits à Chambéry.** Au km 69,3, le toit du château des ducs la domine ; au km 69,4, la caméra est dans un mur et l'image est
   toute brune. Le vol passe pourtant au-dessus du vrai château, mesuré au LiDAR. Le moteur donne à chaque bâtiment un toit à deux pentes sur toute la
   largeur de son contour, cour comprise : plus il est large, plus le faîte monte. Le toit dessiné, recalculé d'après le code du moteur, dépasse le vol de :

   | Où | Bâtiment | Largeur | Dépassement |
   |---|---|---|---|
   | Km 69,36 à 69,38, puis 69,44 à 69,48 | Le château des ducs | 76 m | 2,4 m, puis 4,6 m |
   | Km 69,90 à 69,97 | Un grand bâtiment avant Cognin | 119 m | 8,3 m |

   Le même calcul trouve trois passages sur `chartres-paris`, déjà dans `dev` : km 92,4 (un château, 14,7 m), km 93,6 (elle rase le toit) et km 110,4
   (4,6 m). `paris-sens` n'en a aucun. Déplacer cette route ne corrigerait donc pas le défaut. Proposition : plafonner la hauteur du faîte dans
   `moteur/src/build/buildings.ts`. Aucun carreau ne serait à refaire.
2. **Des arbres dans l'eau**, surtout au bout du lac du Bourget (km 56 à 58), et un peu le long du Guiers (km 89 à 97). 4 577 arbres isolés sur 304 539 sont
   dans une surface d'eau. Au bout du lac, presque tous sont dans une surface que l'IGN dit intermittente, une rive basse que le moteur remplit d'eau.
   C'est le défaut déjà vu sur `gap-sisteron`.
3. **Un ruban clair au milieu de l'Isère**, au km 128, comme sur les rivières de `gap-sisteron`.
4. **Des forêts lointaines en falaise** : vu de loin, un bois devient un bloc aux bords verticaux (km 33, 52,4 et 87,2).
5. **Grenoble s'arrête trop tôt** : au km 124,6, la ville s'arrête au bord des carreaux, et le reste de la cuvette est une plaine nue, couleur de sable.
6. **Le monastère et le château ont les fenêtres et les étages d'immeubles** : on les prend pour des résidences. Cela vaut pour tout le réseau.

## Choix de l'agent

- Tout le tracé, et d'abord trois détours : la gorge du Chéran, les deux Guiers jusqu'au monastère, les trois cols au-dessus de Grenoble.
- Annecy et Aix-les-Bains ne sont pas déclarées comme traversées de ville : on est sur l'eau.
- Les virages adoucis par programme, au lieu d'un nouveau dessin.
- La route laissée au-dessus du château des ducs malgré le toit traversé, parce que la faute est dans le toit dessiné.
- Ni un arbre ni un carreau corrigé à la main pour cacher les défauts ci-dessus ; la seule correction est le point du relief dit plus haut.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- Si le toit n'est pas corrigé dans le moteur avant la mise en jeu, le château des ducs est le point à reprendre en premier.
- Les gorges du Sierroz (km 46,9) et la gorge du Chéran (km 33) se devinent plus qu'elles ne se voient : la forêt couvre la fente, l'abeille passe au-dessus.
- Du col de Vence à La Tronche, l'abeille reste 3 km à plus de 100 m du sol. La vue est belle, mais les premiers quartiers sont loin sous elle.
- La Leysse, du km 58 au km 67, est le passage le moins beau : digues, routes et ateliers.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les toits traversés sont calculés d'après le code du moteur. Seul le château des ducs a été vu en image ; ni le bâtiment du km 69,9, ni les passages
  de `chartres-paris`. Le calcul suit l'axe du vol : la caméra, derrière l'abeille, peut toucher d'autres toits.
- La cause du ruban clair n'a pas été cherchée.
- La plupart des lieux remarquables n'ont été vus que sur la carte et dans les données de l'IGN.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `annecy-grenoble/`, depuis `referentiel/lignes/annecy-grenoble/sources.md` ; les totaux de `carreaux/` et de
  `lointain/` (+ 412 et + 53).
- `referentiel/reseau.json` : Annecy → Chambéry et Chambéry → Grenoble, à passer à l'état fait ; 69,0 et 60,2 km tracés.
- `docs/passation.md` : l'état de la route, et les défauts du moteur, d'abord les toits des bâtiments larges.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `grenoble-sisteron`, en cours, part du même nœud : si les deux routes demandent les mêmes carreaux autour de Grenoble, la seconde à fusionner doit garder
  ceux de la première.
