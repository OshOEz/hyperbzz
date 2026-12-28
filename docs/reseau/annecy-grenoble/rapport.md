# Rapport de `annecy-grenoble`

**La route est prête, corrigée après sa relecture** (`relecture.md`) : tracé, ligne, 412 carreaux, 53 carrés lointains et documents. `make.py trace` ne
reproche rien, et aucune vue ne dépasse le budget du moteur. À Chambéry, le tracé passe maintenant au sud du château des ducs : l'abeille ne traverse plus
aucun toit dessiné, sur toute la route. **Un point à regarder** : le château est à droite de l'abeille, et la caméra regarde à gauche de sa route ; sans
tourner la vue, on ne l'aperçoit qu'au bord de l'écran (voir « À Chambéry »).

L'idée : deux lacs, puis un désert de pierre. On descend du lac d'Annecy au lac du Bourget par la gorge du Chéran, puis on remonte les Guiers jusqu'au
monastère de la Grande Chartreuse, avant de tomber sur Grenoble par trois cols.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 129,2 km, 1,53 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m | 2 000 m |
| Part qui suit un fil, hors villes | 81 % (80 % avec les villes) | 60 % au moins |
| Traversées de ville | 6,1 km, 4,8 % : Chambéry et Cognin (km 66,8 à 70,8), La Tronche et Grenoble (km 127,1 à 129,2) | 20 % |
| Lieux remarquables | 67, en 55 endroits : un tous les 2,3 km | un tous les 15 km |
| Plus long passage sans lieu | 7,4 km | 30 km |

Les fils : Guiers 12 %, Hyères 11 %, Leysse 9 %, Laudon 8 %, Chéran 8 %, Sierroz 8 %, lac d'Annecy 7 %, lac du Bourget 6 %, ruisseau des Corbeillers 4 %,
ruisseau de Bellecombe, Guiers Vif, Vence et Charmeyran 3 % chacun. L'Isère, longée moins de 2 km, ne compte pas.

La route couvre deux tronçons de `reseau.json` (route 24) :

| Tronçon | De | À | Longueur |
|---|---|---|---|
| Annecy → Chambéry | 0 | 69,0 | 69,0 km, pour 42,4 inscrits |
| Chambéry → Grenoble | 69,0 | 129,2 | 60,2 km, pour 46,9 inscrits |

## Les virages et les raccords

Les virages du tracé ont été adoucis par programme : d'un point du tracé au suivant, aucun ne dépasse 28 degrés. **Mais ces points sont serrés, et l'abeille
tourne plus que cela en 100 m.** Sur la ligne, le cap change au plus de :

| En 100 m | Où |
|---|---|
| 56° | Km 17,4, sous le col de Leschaux |
| 53° | Km 69,0, l'étape de Chambéry (59° avant la correction) |
| 50°, puis 40° | Km 105,9 et 106,0, le retour devant le monastère |
| 46° | Km 0,4, la vieille ville d'Annecy |

Quatre virages dépassent 45° en 100 m. Sur 300 m, les plus forts sont le demi-tour du monastère (122°, km 105,8 à 106,1), le km 17,3 (111°) et la boucle
d'Annecy (110°, km 0,3 à 0,6). À 25 km/h, 100 m se font en 14 secondes : 4 degrés par seconde au plus. Ils restent à regarder en vol.

Règle des nœuds (moins de 30 degrés voulus, 60 au plus, caps pris entre le nœud et le point à 100 m, par `raccords.py`) :

| Nœud | Arrivée | Départ | Virage |
|---|---|---|---|
| `grenoble` | `annecy-grenoble`, cap 226° | `grenoble-sisteron`, cap 253° | **27°**, sous la limite voulue : aucun défaut |
| `annecy` | aucune route n'y arrive encore | `annecy-grenoble` | rien à mesurer |

## Le profil du vol

Regardé sur `controle.jpg` et relu point par point. Le vol va de 218 à 1 350 m, environ 2 790 m de montée en tout. Le point haut du sol est le col de Porte,
1 324 m (km 115,9). L'abeille est à 39 m du sol en hauteur médiane.

- **Aucun pic isolé**, donc ni grue ni antenne visible. **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Un creux** du km 33,2 au km 35,8 : le vol plonge dans la gorge du Chéran, puis remonte sur le plateau de Cusy. C'est le relief.
- **À Chambéry**, du km 69,1 au km 69,7, le vol monte à 326 m, 40 à 55 m au-dessus du sol, pour passer les toits de la vieille ville, puis redescend. Ni pic, ni marche.
- **Les cassures de pente les plus fortes**, d'un point de 100 m au suivant : km 32,7 (−9 m, puis +10 m, avant le pont de l'Abîme), km 4,5 (−12, puis +6) et
  km 113,8 (−4, puis +13, dans la montée au col de Porte). Elles tiennent la règle.
- **Des plongées**, où le sol tombe plus vite que l'abeille ne descend. Elle est à plus de 100 m du sol sur 6,6 % de la route :

| Où | Plus haut au-dessus du sol |
|---|---|
| Km 87,4 à 88,2, au sortir du Grand Goulet | 181 m |
| Km 107,2 à 108,2, après le monastère | 177 m |
| Km 112,1 à 114,1, dans la montée au col de Porte | 162 m |
| Km 124,3 à 127,3, du col de Vence à La Tronche | 213 m |

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 129,2 km ; 232 communes, 130 reliefs, 192 bâtiments, 35 eaux |
| Emplacements d'objets | 450 (73 berges, 46 toits, 331 arbres), au moins 101 demandés |
| Carreaux | 412, tous faits pour cette route, aucun partagé avec une ligne de `dev` |
| Carrés lointains | 83 : 53 nouveaux, 30 partagés avec les lignes de `dev`, `gap-sisteron` comprise |
| Poids ajouté | 40,3 Mo (39,6 de carreaux, 0,7 de lointain), soit **0,31 Mo par km** |
| Carreau le plus lourd | `927_6500`, à Chambéry : 223 Ko |

**Un point du relief corrigé à la main**, au bord des carreaux `919_6475` et `919_6476`, à 500 m de la ligne vers le km 108,4 : l'IGN en avait rendu deux
altitudes, 937,5 et 936,0 m. Le carreau du sud prend celle du nord, selon la règle de `SOURCES.md` ; c'est noté dans `sources.md`.

Les carreaux ont demandé cinq lancers, dont un arrêt sur une erreur 400 passagère de l'IGN ; leur durée nette n'a pas été relevée. Le nouveau
passage de Chambéry n'a demandé aucun carreau de plus, ni laissé aucun carreau de trop.

**Le plus grand écart sans emplacement d'objet** : 2 980 m, à partir du km 112,7. L'abeille y monte au col de Porte au-dessus d'une forêt continue, souvent à
plus de 100 m du sol. Ce n'est pas un trou des données.

**Le LiDAR HD a des trous sur les deux lacs** : la hauteur des arbres y vient du MNS corrélé, dans 14 carreaux, du km 2,2 au km 4,3 et du km 50,9 au
km 54,9. Aucun carreau n'est sans hauteur d'arbres. Sur les images des km 2,4 et 52,4, rien d'anormal : l'eau est nette et les arbres sont sur la rive.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, sur la ligne corrigée et le moteur de `dev` au 2026-12-28 : 1 293 lieux, sur cinq tailles d'écran, puis 309
lieux pendant qu'un niveau de détail en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 394 497 | km 72,5, carreau `925_6498`, téléphone couché (392 370 sur ordinateur) : les bords de l'Hyères après Cognin |
| Appels de dessin | 133 | km 103,6, carreau `917_6476`, ordinateur : la gorge du Guiers Mort |

Avant la correction, la pire vue était au km 24,4 (383 660 triangles). Au pas de 100 m, un décalage de 30 m suffit à changer le lieu mesuré.

## À Chambéry : les toits

La relecture avait raison : l'abeille entrait dans le toit dessiné du château des ducs et dans celui d'un grand bâtiment avant Cognin. Déplacer la route corrige
le défaut. Du km 69,1 au km 70,2, elle passe à 73 m du milieu du château, par le sud, et contourne le grand bâtiment. La suite est décalée d'environ 30 m.

La marge a été recalculée avec le code du moteur (`shapeOf`), tous les mètres, sur toute la route et sur 20 m de large :

| Où | Marge entre l'abeille et le toit dessiné |
|---|---|
| Km 69,1 à 70,2, le passage refait | 9,1 m au moins, au km 69,3 |
| Km 70,5 | 3,0 m, à 10 m de l'axe |
| Km 70,7 | 3,7 m ; 3,8 m sur l'axe |
| Km 0,1 | 4,0 m, à 10 m de l'axe |
| Partout ailleurs | plus de 5,5 m |

**Aucun toit n'est traversé.** Les km 70,5 et 70,7 ont été regardés : on y voit les immeubles, les arbres et l'Hyères, sans mur dans la caméra. Au km 70,5,
les toits d'en face arrivent à hauteur des yeux de l'abeille, et elle passe au-dessus.

**Le château se voit peu.** Le long d'une ligne, la caméra regarde environ 30 degrés à gauche du vol. Le château est à droite. Calculé avec le code de la caméra,
il n'entre que par le bord droit de l'écran, vers le km 69,2, et sort aussitôt ; pour le voir de côté, il faut tourner la vue. Les images ne permettent pas de le
désigner sûrement parmi les autres bâtiments. Un passage par le nord le mettrait du bon côté, mais la relecture y a calculé moins de marge au grand bâtiment.
Le choix du sud est gardé (choix de l'agent). La même remarque vaut pour tout lieu placé à droite d'une ligne, sur tout le réseau.

## Ce qui se voit dans le jeu

Une quarantaine d'images prises au moteur, toutes regardées ; sept sont ici. Quinze datent de la route corrigée (km 69,1 à 70,7, 72,5, 87,2, 103,6, 105,8 et 124,6).
Les autres datent d'avant : jusqu'au km 69 la route n'a pas bougé, après le km 70 elles sont à 30 m près. Aucun bâtiment flottant, aucun trou dans le sol,
aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-005.jpg` (km 5) | Le lac d'Annecy et la rive de Sevrier, les montagnes au fond |
| `km-058.jpg` (km 57,6) | Le bout du lac du Bourget, avec des arbres dans l'eau |
| `km-069.jpg` (km 69,4) | Chambéry, juste après le château : les immeubles, l'esplanade, les montagnes ; plus aucun mur dans la caméra |
| `km-072.jpg` (km 72,5) | L'endroit le plus lourd : l'Hyères entre ses arbres, et un atelier |
| `km-087.jpg` (km 87,2) | La sortie du Grand Goulet : la falaise, puis la plaine des Échelles, plus de 150 m plus bas |
| `km-106.jpg` (km 105,8) | Le monastère de la Grande Chartreuse sous sa falaise |
| `km-125.jpg` (km 124,6) | La descente sur Grenoble |

Les défauts, hors de ce qu'une route a le droit de modifier :

1. **Les toits des bâtiments larges montent trop haut.** Le moteur donne à chaque bâtiment un toit à deux pentes sur toute la largeur de son contour, cour
   comprise : plus il est large, plus le faîte monte. Cette route l'évite maintenant. `chartres-paris`, déjà dans `dev`, traverse encore trois toits par le même
   calcul : km 92,4 (un château, 14,7 m), km 93,6 (elle rase le toit) et km 110,4 (4,6 m). `paris-sens` n'en a aucun. Plafonner le faîte dans
   `moteur/src/build/buildings.ts` corrigerait tout le réseau sans refaire un carreau.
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
- Le passage au sud du château des ducs, proposé par la relecture.
- Sept images au lieu de six : celle de Chambéry s'ajoute, celle du nouvel endroit le plus lourd remplace le km 24.
- Ni un arbre ni un carreau corrigé à la main pour cacher les défauts ci-dessus ; la seule correction est le point du relief dit plus haut.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Les défauts mineurs de la relecture

| Défaut | Ce qui en est fait |
|---|---|
| Des passages très hauts : 6,6 % de la route à plus de 100 m du sol, le château d'Arvillers vu de très haut | Inchangé : c'est la limite de pente de la fabrique, voir « Le profil du vol » |
| Des virages serrés au pas de 100 m | Dits plus haut, avec leurs valeurs d'aujourd'hui |
| La Bastille de Grenoble à 520 m, vue d'en bas seulement | Inchangé : la route finit à son pied |
| Des lieux survolés, absents de la feuille de route | Ajoutés : porte Saint-Laurent, Musée dauphinois, cathédrale de Grenoble, musée Hébert |
| Les châteaux de Menthon et de Bourdeau laissés sur l'autre rive de leur lac | Inchangé : plus de 4 km de détour, la route est déjà à 1,53 pour 1,6 |
| La Leysse, du km 58 au km 67, le passage le moins beau : digues, aéroport, routes et ateliers | Inchangé : rien de mieux trouvé entre le lac et Chambéry |
| Des arbres dans l'eau, Grenoble qui s'arrête trop tôt, le ruban clair de l'Isère, le monastère en immeuble | Défauts du moteur ou de la fabrique, dans la liste ci-dessus |
| La feuille de route disait que rien ne venait du moteur | Corrigé, d'après les images |

## Les gares

Sept villages d'abeilles et l'arrivée à Grenoble, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/annecy-grenoble/feuille-de-route.md`. **`node outils/villages.mjs annecy-grenoble --controle` reste rouge, pour une seule faute, à
Annecy** : « annecy: 5.3 m of void under the station, 5.5 at least ».

- **Ce qui n'a pas tenu : la première gare.** Il manque 23 cm de vide. Sur les 494 points que l'outil regarde autour de la gare, un seul est en faute : la cime
  d'un arbre de 28,5 m, à 10,5 m à gauche et 5 m en avant (5,27 m de vide). La gare ne peut pas glisser, elle est au premier point de la route, et la sorte n'y
  change rien. Le tracé, les carreaux et le seuil n'ont pas été touchés. `outils/villages.test.mjs` demande la même chose à toute ligne qui a des villages :
  `node outils/check.mjs` est donc rouge aussi. **À trancher par l'agent principal** : que l'outil signale ce vide sans refuser à la première gare,
  comme il le fait déjà pour le virage et la zone de vol, ou que la ligne monte de 25 cm sur ses premiers mètres.
- **Signalé sans refus, à Annecy aussi** : 801 m jusqu'au bord des carreaux, au lieu de 900.
- **Répartition** : en bas trois, entre deux trois, en l'air un ; sept sortes différentes. Tout est dans la règle. Les sortes sont celles que l'outil propose, sans écart.
- **Écarts** : de 15,0 à 22,9 km. Six villages suffisaient, mais le lac du Bourget n'avait alors aucun village sur l'eau. De Leschaux à l'Abîme, l'écart
  ne dépasse le minimum que de 20 m.
- **Les sept vues de dessus ont été regardées.** À Annecy, les maisons 1 et 2 sont au-dessus du chemin de la rive, et l'auberge déborde un peu sur l'eau. À
  Chambéry, les maisons 5 et 7 sont sous le tube, sur le même toit que l'auberge. Aux Échelles, il n'y a que quatre maisons, entre des arbres, et le trajet
  jusqu'au sol fait 109 m. Au monastère, les planchers sont au ras de la pente, là où les carreaux dessinent des arbres serrés. Ailleurs, rien à dire.
- **Pour la route voisine** : le premier village de `grenoble-sisteron` ne doit pas être accroché à une pente (`ledge`), puisque celui du monastère l'est.
  Aucune route n'arrive à Annecy.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu. La commune citée est celle dont l'IGN donne un point à moins de 3 km le long de la ligne ;
  que la gare soit dans ses limites exactes n'a pas été contrôlé. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Doutes

- **Des cimes dans le vol.** Au km 116,0, après le col de Porte, l'abeille traverse sur 16 m la cime d'un ou deux sapins dessinés, jusqu'à 3,2 m au-dessus
  du vol, et elle en frôle un au km 85,4 : le moteur place au hasard les arbres des bois.
- Le château des ducs, étape de la route, passe hors de la vue ordinaire : voir « À Chambéry ».
- Au km 70,7, l'abeille n'est qu'à 3,8 m au-dessus d'un toit dessiné. Rien n'est touché, mais c'est moins que les 5,5 m que la fabrique garde sur les toits mesurés.
- Les gorges du Sierroz (km 46,9) et la gorge du Chéran (km 33) se devinent plus qu'elles ne se voient : la forêt couvre la fente, l'abeille passe au-dessus.
- Du col de Vence à La Tronche, l'abeille reste 3 km à plus de 100 m du sol. La vue est belle, mais les premiers quartiers sont loin sous elle.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les marges au-dessus des toits sont un calcul sur 10 m de part et d'autre du vol : la caméra, derrière l'abeille, peut passer plus près d'un toit voisin.
- La place du château à l'écran est calculée au cap du vol, sans le retard de la caméra dans les virages.
- La cause du ruban clair n'a pas été cherchée.
- La plupart des lieux remarquables n'ont été vus que sur la carte et dans les données de l'IGN.
- Les images sont en rendu logiciel, de jour : ni nuit, ni pluie. Leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `annecy-grenoble/`, depuis `referentiel/lignes/annecy-grenoble/sources.md` ; les totaux de `carreaux/` et de
  `lointain/` (+ 412 et + 53).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` de `annecy-grenoble/` : « villages inventés pour Hyperbzz ; places calculées depuis les
  carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Annecy → Chambéry et Chambéry → Grenoble, à passer à l'état fait ; 69,0 et 60,2 km tracés.
- `docs/passation.md` : l'état de la route, et les défauts du moteur, d'abord les toits des bâtiments larges ; et ce que la caméra ne montre pas à droite d'une ligne.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `grenoble-sisteron`, en cours, part du même nœud : si les deux routes demandent les mêmes carreaux autour de Grenoble, la seconde à fusionner doit garder
  ceux de la première.
