# Sources du référentiel

À garder avec les fichiers de ce dossier.

```text
Référentiel Hyperbzz, CC BY 4.0. Données dérivées et simplifiées à partir de :
- RGE ALTI®, IGN — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RGE-ALTI
- MNH LiDAR HD, IGN — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNH-LIDAR-HD
- MNS corrélé, IGN, édition servie non datée par le service — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNS-CORREL
- BD TOPO®, IGN, édition du 2026-09-15 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO
- ADMIN EXPRESS COG, IGN, édition 2026 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ADMIN-EXPRESS
- RPG 2025, ASP et IGN, publié le 2026-09-29 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RPG
Licence Ouverte / Open Licence 2.0 (Etalab). L'IGN et l'ASP ne cautionnent pas ce projet.
```

## Le MNS corrélé, dans les trous du LiDAR HD seulement

Là où le MNH LiDAR HD est vide, et nulle part ailleurs, la hauteur des arbres et des toits vient du **MNS corrélé** de l'IGN : la
surface vue par les photos aériennes de la BD ORTHO, moins le sol du RGE ALTI au pas de 5 m.

- Fiche : <https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNS-CORREL>. Licence Ouverte 2.0.
- Couche du service (WMS raster) : `ELEVATION.ELEVATIONGRIDCOVERAGE.HIGHRES.MNS`, lue au pas de 1 m.
- **Édition servie non datée par le service.** L'IGN en publie plusieurs (2020, 2023 et 2026 pour l'Eure-et-Loir) et le service ne dit
  pas laquelle il donne ; les arbres peuvent donc dater de l'une ou l'autre.
- Il sert à l'altitude de vol (`ligne.json`), aux arbres des carreaux et aux emplacements d'objets. Un carreau qui s'en sert le cite
  dans ses `sources`. `make.py ligne` et `make.py carreaux` disent où, et où rien ne donne la hauteur.
- Une surface à plus de 10 m sous le sol n'est pas crue (choix de l'agent) : au bord de ses trous, le service mêle les altitudes à sa valeur vide.
- Il est moins fin que le LiDAR HD : sur cinq carreaux qui ont les deux, la hauteur médiane des bois diffère de 0 à 2 m. Il peut se
  tromper sur l'eau, les vignes et les labours.

## `reseau.json` et `france.json`

`reseau.json` est la **seule source** de l'avancement du réseau de France : les villes, les routes numérotées, leurs tronçons, et l'état
de chaque tronçon. Il se corrige à la main, dans la PR qui fait avancer un tronçon : `todo` (à faire), `traced` (tracé), `built`
(fabriqué), `reviewed` (relu), `online` (en ligne).

- **Routes** : numéros, noms, villes et kilomètres repris le 2026-12-27 de la page « Réseau des abeilles », dessinée pour Hyperbzz. Le
  script qui l'écrivait, `geo.py`, n'est pas dans le dépôt et n'a pas été retrouvé. L'état y était porté par route ; il l'est ici par
  tronçon.
- **Kilomètres** : mesurés pour Lyon – Valensole, Chartres – Paris et Paris – Sens. Ailleurs, une estimation : la distance droite plus
  5 %, l'écart mesuré sur Lyon – Valensole. À remplacer quand la ligne est tracée.
- **Chemin** : une ligne droite d'une ville à la suivante, pas la vraie ligne, qui est dans `lignes/`.
- **Villes** : chefs-lieux d'ADMIN EXPRESS COG, édition 2026, longitude et latitude au millième de degré.

`france.json` est le contour de la métropole, en anneaux fermés de longitudes et de latitudes : les régions d'ADMIN EXPRESS COG CARTO PE,
édition 2026, téléchargées le 2026-12-27 et réunies, tracé simplifié à 1,5 km, îles de moins de 60 km² écartées (choix de l'agent). Un
port peut donc tomber juste à côté du trait.

## `villes.json`

Les 36 villes de la collection. Seuils : plus de 150 000 habitants pour `main`, de 100 000 à 150 000 pour `rare` ; Ajaccio est dans `main` par choix. Population municipale lue
sur `geo.api.gouv.fr` le 2026-12-28, coordonnées reprises de `reseau.json`.

## `trajets.json`

Le trajet de chaque ville ouverte, de la ville à Valensole : ses lignes bout à bout, avec le mètre où l'on entre sur chacune et celui où on la quitte, et sa version. `commun/journey.ts` les
assemble, d'après la règle de [c3-jonctions.md](../docs/explorations/c3-jonctions.md). `from` se calcule : le point le plus proche de la fin de la ligne d'avant, ou le village à moins de 100 m. Un essai le vérifie.

## `villages-3d.json`

Les villages d'abeilles à faire en 3D : leurs lieux possibles et leur avancement, `done` étapes sur les neuf du skill `creer-village`.
Il se corrige à la main, à chaque étape finie ; le panneau du mainteneur le montre, le jeu ne le lit pas. Une ville citée a les
coordonnées de `reseau.json` ; `fixed` dit une place plus précise, une halte d'une ligne (`halt`) ou le lieu choisi (`site`).

## `lignes/lyon-valensole/`

Données téléchargées le 2026-12-26 par `python3 fabrique/make.py ligne lyon-valensole`.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : les villes, puis un point tous les 1,5 km environ, au plus bas des vallées | RGE ALTI ; chefs-lieux d'ADMIN EXPRESS |
| `ligne.json` | Un point tous les 100 m : position, cap, altitude de vol | RGE ALTI, MNH LiDAR HD |
| `lieux.json` | Communes, eau, dénivelé par kilomètre, bâtiments hauts ou remarquables | ADMIN EXPRESS, BD TOPO, RGE ALTI |
| `carreaux.json` | La liste des carreaux qui existent le long de la ligne et sur le plateau, avec l'empreinte de chaque fichier | Aucune |
| `plateau.json` | Le terrain du vol libre : son centre et sa taille, et la Sortie, au bout de la ligne, tournée vers la parcelle de lavande la plus proche. `heading` depuis le nord géographique. Fait par `make.py plateau` | `ligne.json` ; RPG |
| `emplacements.json` | Où un objet peut attendre l'abeille : un toit, un arbre isolé ou une berge, tiré des carreaux par `make.py carreaux`, ou sans rien télécharger par `make.py emplacements` | BD TOPO, MNH LiDAR HD, RGE ALTI |
| `relief.json` | Les courbes de niveau de la carte du jeu, à moins de 48 km de la ligne : l'altitude, un point en hectomètres Lambert-93, puis des écarts. Tiré de `lointain/` par `make.py relief`, sans téléchargement : une moyenne par kilomètre, sept altitudes de 200 à 2 400 m, les courbes de moins de 8 km écartées (choix de l'agent) | RGE ALTI |
| `villages.json` | Les villages abeilles, inventés pour Hyperbzz, posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places d'un village sous sa gare : l'auberge, l'engin qui descend, les maisons, l'emblème, en mètres depuis la gare. Calculées depuis les carreaux par `node outils/villages.mjs <ligne>`, jamais écrites à la main : à relancer quand un carreau ou la plantation des arbres change | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Éditions le long de la ligne :

- **RGE ALTI**, pas de 1 m, par département : 69, le 2023-07-28 ; 07, 26, 38 et 84, le 2024-01-15 ;
  13, le 2022-12-16 ; 04, le 2024-02-02. Ces dates sont celles des archives ; le service en ligne,
  utilisé ici, n'affiche pas la sienne.
- **MNH LiDAR HD**, par dalle de 1 km : du 2024-10-24 au 2026-03-27. Un seul trou sous la
  ligne, au kilomètre 286,9, sur une vingtaine de mètres : 20 m de hauteur y sont supposés, sans effet sur le vol.
- **ADMIN EXPRESS COG** : communes au 2026-01-01, population du recensement de 2023 (Insee).

Transformations :

- relief lu au pas de 5 m, hauteur des arbres et des toits au pas de 1 m ;
- altitude de vol : 5,5 m au moins au-dessus du point le plus haut sur 20 m de large, pente de 15 % au
  plus ;
- `heading` compté depuis le nord géographique, comme la direction du vent ;
- un cours d'eau est placé là où la ligne croise son axe, une fois par kilomètre au plus (choix de
  l'agent). Sa largeur est la classe donnée par la BD TOPO : elle range par endroits le Rhône « entre 15
  et 50 m », alors qu'il est plus large ;
- la largeur d'un plan d'eau est la longueur survolée ;
- un emplacement est entre 15 et 60 m de la ligne, un tous les 200 m au plus, visible au moment où l'abeille passe au plus
  près : ni un toit, ni un bois, ni le sol ne le cache (choix de l'agent : le premier visible est pris, et les arbres isolés
  ne cachent rien). `z` est l'égout du toit (la hauteur que donne la BD TOPO), la cime de l'arbre ou le sol de la berge. Une
  berge est à 2 m du bord, au sec, le long d'une surface d'eau permanente ;
- un arbre isolé dans l'eau, sur un pont ou de plus de 42 m n'est pas un emplacement : le moteur ne le plante pas non plus. Il reste dans le carreau.

## `lignes/noeuds.json` et `lignes/chartres-paris/`

`noeuds.json` : les points que les routes partagent. Chartres et Paris sont placés d'après les clochers des deux cathédrales
(BD TOPO) ; Lyon et Valensole sont les deux bouts de `lyon-valensole`.

`chartres-paris/` : données téléchargées les 2026-12-26 et 2026-12-27. Mêmes fichiers et mêmes transformations que ci-dessus, et :

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les rivières suivies et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |

- **RGE ALTI**, par département : 78, le 2019-12-09 ; 75 et 92, le 2020-07-30 ; 28, le 2021-01-13.
- **MNH LiDAR HD** : les 2025-06-05 et 2025-06-06. **Il manque de Chartres à Maintenon**, du km 0 au km 20,4 : la hauteur des arbres et
  des toits y vient du **MNS corrélé**, téléchargé le 2026-12-27.

`paris-sens/` : données téléchargées le 2026-12-27, mêmes fichiers et mêmes transformations. Le nœud de Sens est placé d'après le contour de la
cathédrale et la place de la République (BD TOPO).

- **RGE ALTI**, par département : 94, le 2020-03-05 ; 75, le 2020-07-30 ; 77 et 91, le 2021-03-03 ; 89, le 2022-12-08.
- **MNH LiDAR HD** : les 2025-01-21 et 2025-06-06. **Il manque de Moret à Sens**, du km 99,9 au km 103,9 et du km 105,4 au
  km 156,5 : la hauteur des arbres et des toits y vient du **MNS corrélé**, dans 175 carreaux. Lui-même manque sur 9,7 % du carreau `696_6808`,
  du km 119,5 au km 120,1 : aucun arbre n'y est connu.
- **Relief lointain** : les 93 carrés à moins de 48 km sont publiés. Cinq avaient des points sans donnée, lus depuis entre leurs voisins : voir
  « Les trous du relief lointain », plus bas.
- **Une fissure du relief**, large d'un point, au carreau `705_6806` : l'altitude y est lue entre ses voisines (`mend`, dans `fabrique/line.py`).
- **Une fissure de trois points, à cheval sur deux carreaux**, à Montpellier (`770_6279` et `771_6279`, 15 m de large sur 85 m de haut) : un carreau
  qui garde un point vide est relu avec 15 m de ses voisins, et la fissure y est comblée jusqu'à trois points de large (`mend_wide`). Les deux carreaux
  lisent les mêmes points : 0,0 m d'écart à leur bord. Plus large, c'est un trou, et la fabrique s'arrête.

## `carreaux/` et `lointain/`

Données téléchargées les 2026-12-26 et 2026-12-27 par `python3 fabrique/make.py carreaux <ligne>` : tous les carreaux à moins de
1 km d'une ligne, et les carrés lointains à moins de 48 km. Il y en a 1 028 et 179 pour `lyon-valensole`, 358 et 79 pour
`chartres-paris`, 511 et 93 pour `paris-sens`. Les deux premières lignes n'ont aucun carreau commun ; `paris-sens` partage 8 carreaux et
46 carrés lointains avec `chartres-paris`, autour de Paris. En tout : 1 902 carreaux et 305 carrés lointains.

Le plateau, où elle vole librement, fait 5 × 5 carreaux autour du bout de la ligne : 12 existaient, 13 ont été ajoutés le
2026-12-27 par `python3 fabrique/make.py plateau lyon-valensole` (0,6 Mo). Aucun trou de LiDAR dans les 25. Pour ces 13 :
RGE ALTI, 04, le 2024-02-02 ; MNH LiDAR HD, le 2025-04-02 ; BD TOPO et RPG, comme ci-dessous.

Chaque fichier porte ses sources et leurs dates : le RGE ALTI par département, le LiDAR HD par dalle de
1 km. Le format est décrit en tête de `fabrique/tile.py` et de `fabrique/far.py`.

Éditions, le long de `lyon-valensole` :

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29 ;
- **RGE ALTI**, par département. Carreaux et lointain : 13, le 2022-12-16 ; 69, le 2023-07-28 ; 07, 26, 38 et 84, le
  2024-01-15 ; 04 et 83, le 2024-02-02. Lointain seul : 43, le 2022-12-16 ; 01, le 2023-08-08 ; 71, le 2023-08-10 ; 05, 30
  et 42, le 2024-01-15 ;
- **MNH LiDAR HD**, par dalle : du 2024-10-24 au 2026-03-27.

Le long de `chartres-paris`, BD TOPO et RPG sont les mêmes ; les autres dates sont plus haut. RGE ALTI du lointain seul : 60, le 2019-07-22 ; 95, le
2019-12-09 ; 41, le 2019-12-16 ; 93, le 2020-02-24 ; 94, le 2020-03-05 ; 77 et 91, le 2021-03-03 ; 27, le 2022-12-21 ; 45, le
2023-01-03 ; 61 et 72, le 2023-01-12.

Le long de `paris-sens`, de même. RGE ALTI du lointain seul : 60, le 2019-07-22 ; 51, le 2019-10-14 ; 78 et 95, le 2019-12-09 ; 93, le
2020-02-24 ; 92, le 2020-07-30 ; 02, le 2020-09-04 ; 28, le 2021-01-13 ; 10, le 2021-11-04 ; 27, le 2022-12-21 ; 45, le 2023-01-03.

**Les trous du relief lointain.** Là où le relief de l'IGN n'a pas de donnée (une fissure entre deux levés), le service rend, au pas de 250 m,
une altitude très basse, de -84 à -695 m dans les carrés relevés, ou un mélange de ce vide et du sol voisin. Règle décidée le 2026-12-27, dans
`fabrique/far.py` :

- **un point sous -15 m est un point manquant** (`MISSING`). Le terrain le plus bas de la France métropolitaine est un étang près de Fos, vers
  -10 m : aucun n'est sous -15 m. Un point manquant est lu entre ses voisins connus, comme une fissure du relief proche (`mend`, dans
  `fabrique/line.py` : deux points manquants de suite au plus, un voisin connu de chaque côté). Sans cela il est à 0 m : c'est la pleine mer ;
- **un point mélangé au vide est manquant aussi** (`BLEND`) : un point qui touche un trou comblé, et qui est à plus de 40 m sous les deux bouts
  d'une ligne qui le traverse (rangée, colonne ou diagonale), est lu de même entre ses voisins, puis ses propres voisins sont regardés à leur
  tour. Un point qui ne touche aucun trou comblé n'est jamais changé, ni un point du bord du carré, que le carré voisin ne verrait pas de même.
  Les 40 m sont un choix de l'agent, à mi-chemin de deux mesures : les points mélangés relevés sont à 62 et 64 m sous leurs voisins, le vrai
  terrain à côté des mêmes trous à 22 m au plus ; dans le Bassin parisien, un point sur 4 000 dépasse 40 m.

Neuf carrés ont été refaits le 2026-12-27. Plus basse altitude avant, puis après : `528_6800`, 0 puis 95 m ; `688_6816`, 0 puis 81 m ;
`688_6864`, 0 puis 42 m ; `688_6880`, -24 puis 50 m ; `672_6768`, 0 puis 67 m ; `672_6800`, 0 puis 43 m ; `688_6800`, -40 puis 45 m ;
`704_6736`, 0 puis 12 m ; `704_6800`, -84 puis 42 m. Les quatre premiers sont des carrés de `chartres-paris`. Les 305 carrés des trois lignes ont
ensuite été fabriqués à part avec cette règle et comparés, octet par octet, à ceux du dépôt : tous sont identiques, les 179 de `lyon-valensole`
compris, avec l'étang du carré `848_6256` (54 points à -10 et -11 m) et les carrés qui touchent la mer.

Limites connues :

- **quatre points de `704_6736` restent faux**, à 12 et 51 m, 40 m et plus sous leurs voisins : aucun point manquant ne les touche, la règle
  ne les voit donc pas ;
- un point mélangé au vide de moins de 40 m n'est pas reconnu ; un bras de mer de 500 m au plus, entre deux terres, serait comblé comme une
  fissure (aucun cas dans les carrés publiés) ; là où un trou touche une gorge, son fond serait relevé jusqu'à ses parois (aucun cas non plus) ;
- les carrés du sud qui touchent la mer ne sont pas refaits : ils sortent identiques.

**La mer, dans les carreaux de 1 km.** Le RGE ALTI n'a pas de donnée au large : le service rend -99999, et au bord un mélange de ce vide et du sol
voisin (de -15 à -48 m à Dieppe, plus bas encore plus près du vide). **OshOEz a décidé le 2026-12-28 que la mer compte comme 0 m.** Règle, dans
`fabrique/line.py` (`drown`), pour un carreau dont une altitude au moins n'est pas au-dessus de 0 m :

- **est en mer un point hors de toute commune** (ADMIN EXPRESS), dans un carreau à moins de 5 km d'une `limite_terre_mer` de la BD TOPO. Une altitude
  négative y devient 0 m : le vide, les points mélangés, et l'eau du port du Havre, que l'IGN mesure à -3 m. Une altitude de 0 m tout rond y est déjà la
  mer : c'est ce que l'IGN envoie à Marseille et à Toulon. Une altitude positive reste ;
- **la règle vaut aussi pour les 35 premiers mètres de terre** le long de cette mer : le vide y entre de 15 m au plus à Dieppe, à Nice et au Havre, de
  30 m à La Rochelle ;
- **un trou plus loin dans les terres est dans une commune : il arrête toujours la fabrique**, sauf une fissure de trois points au plus.

Choix de l'agent : les communes, parce que leur contour dit de quel côté est la terre, ce qu'un trait de côte ne dit pas, et qu'un carreau de pleine mer
n'en a aucune ; le trait de côte, pour qu'un trou au-delà d'une frontière de terre ne passe pas pour la mer ; les 5 km et les 35 m. Coût : une
demande pour un carreau qui a une altitude négative ou nulle, deux s'il est près d'une côte, aucune pour les autres. Chaque point est jugé sur sa seule place : deux
carreaux voisins donnent la même altitude à leur bord commun. C'est aussi pourquoi un carreau sans vide, mais avec de l'eau de mer sous 0 m, est corrigé.
Là où le LiDAR HD est vide en mer, rien ne dépasse de l'eau, et le MNS corrélé n'y est pas cru : il y voit des vagues.

Aucun carreau publié ne change : le plus bas est à 21,4 m. Refaits le 2026-12-28, `851_6328`, `647_6861`, `852_6328` et `705_6806` (celui de la fissure)
sortent identiques, octet par octet.

**La mer est une surface d'eau, et rien n'y pousse.** La BD TOPO n'a aucune surface en mer : le moteur y peindrait un sol nu. **OshOEz a décidé le
2026-12-28 que la fabrique l'ajoute, et n'y plante aucun arbre.** Règle, dans `fabrique/tile.py` (`open_water`) :

- la surface `Mer`, `Permanent`, dans `water_areas`, est le contour des points du relief que `drown` met en mer, et d'eux seuls. Une île y est un trou.
  Le contour s'arrête à 1 m du dernier point en mer. Sur une côte basse, il est simplifié à 4 m près : les marches d'une côte droite, sur une grille de
  5 m, en ont 3,7 au plus. Le long d'un quai ou d'une falaise de plus de 1 m, il suit le pied du relief sans y monter. Une mer de moins de 100 m² est
  laissée de côté ;
- **un bassin que la BD TOPO donne déjà n'est pas doublé** : le contour s'arrête à son bord, 1 m à l'intérieur pour qu'aucun sol ne paraisse entre les deux ;
- sur le bord du carreau, le contour ne dépend que des points de ce bord : deux carreaux voisins se joignent ;
- un carreau qui porte une surface `Mer` passe au pas de 5 m dès que celui de 10 m se trompe de plus de 1 m : le moteur pose l'eau sur le relief, et la
  ferait monter sur les quais ;
- **aucun arbre dans la surface `Mer`, ni, près d'une côte, dans une `Retenue-bassin portuaire`** : ce qui dépasse de l'eau y est un bateau.

Les valeurs (1 m, 4 m, 100 m², pas de 5 m) sont des choix de l'agent. Un carreau sans altitude à 0 m ou au-dessous ne demande rien de plus à l'IGN et sort
identique, octet par octet ; la Seine à Rouen aussi (`563_6918`, `561_6928`) : le trait de côte y monte, mais elle est tout entière dans des communes.

Limites connues :

- **le moteur ne dessine l'eau que dans ses trois carreaux complets**, les plus proches de l'abeille (`BUDGET.fullTiles`). Plus loin, et dans les carrés
  lointains, dont le format n'a que le relief, la mer est encore un sol nu à 0 m. La fabrique n'y peut rien ;
- une jetée que le relief ne voit pas est sous l'eau (les digues du Havre et de Toulon) ;
- dans l'arsenal de Toulon (`938_6228`), le relief de l'IGN est flouté, jusqu'à -14,9 m : la mer y couvre aussi les quais entre les bassins de radoub ;
- les grues, les phares et les parapets sur les quais et les digues restent des arbres isolés, sauf au-dessus de 42 m ;
- au bord d'un bassin que la BD TOPO donne, l'eau suit le tracé de la BD TOPO et peut monter sur le quai, comme pour toute eau de l'intérieur ;
- les bassins des ports sont dans une commune et gardent l'altitude de l'IGN : vers -4 m à Dieppe, -3 m au Havre, à côté d'une mer à 0 m ;
- un trou à la fois à moins de 5 km de la côte et de l'autre côté d'une frontière (Menton, Hendaye) passerait pour la mer : aucun cas.

| Dossier | Contenu | Sources |
|---|---|---|
| `carreaux/<x>_<y>.json` | 1 km × 1 km : relief, bâti, eau, cultures, bois, haies, routes, arbres isolés | RGE ALTI, BD TOPO, RPG, MNH LiDAR HD, MNS corrélé |
| `lointain/<x>_<y>.json` | 16 km × 16 km : relief seul, une altitude tous les 250 m | RGE ALTI |

`x` et `y` sont les kilomètres Lambert-93 du coin sud-ouest.

Transformations :

- découpe au bord du carreau, sauf les bâtiments : chacun appartient au carreau qui contient son milieu ;
- positions arrondies à 0,5 m, tracés simplifiés ; altitudes à 0,1 m (1 m au lointain) ;
- relief au pas de 10 m, ou de 5 m là où le pas de 10 m se trompe de plus de 5 m, de plus de 1 m au bord de la mer ;
- `axis`, l'axe des rangs d'une parcelle : le sens de la bande la plus étroite qui contient la parcelle
  entière. Il vient de son contour, pas de la photo : les vrais rangs n'ont pas été mesurés ;
- arbres repérés dans le modèle de hauteur (plus de 3 m) : listés un par un hors des bois et des haies,
  comptés dedans ;
- la mer est à 0 m, de près comme au loin ; au lointain, un point sans donnée parmi les terres est lu entre ses voisins (plus haut).

**Trous du LiDAR HD.** Le modèle de hauteur est vide par endroits : aucun arbre n'y est connu, et les bois et les haies y ont
zéro arbre. Le carreau `837_6361` est vide en entier, `837_6360` presque, `837_6362` aux quatre cinquièmes. Il en manque de 3
à 27 % dans douze autres : `837_6359`, `838_6360` à `838_6362`, `838_6393`, `838_6394`, `839_6393`, `839_6394`, `847_6338`,
`920_6293`, `920_6294` et `921_6294`. Le MNS corrélé ne les comble pas encore : il est vide aux mêmes endroits dans onze de ces quinze carreaux.
Sur `chartres-paris`, le LiDAR HD est vide en entier dans 68 carreaux, tous ceux de Chartres à Maintenon : leurs arbres viennent du MNS corrélé.

**Une correction faite à la main est gardée** : `make.py` ne refait jamais un carreau présent, sauf avec
`--refaire`. Après une correction, relance-le : il contrôle les carreaux et met à jour `carreaux.json`.

Corrections faites à la main, les 2026-12-26 et 2026-12-27 : pour cinq points partagés par deux carreaux, le service de l'IGN donne une
altitude différente d'une requête à l'autre. Le carreau de l'ouest ou du sud prend celle de son voisin, pour que les bords se
joignent.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `861_6308` | bord nord, 960 m à l'est du coin | 61,1 m | 63,6 m |
| `896_6293` | bord est, 990 m au sud du coin nord-est | 206,9 m | 206,5 m |
| `905_6288` | bord est, 60 m au sud du coin nord-est | 206,0 m | 205,9 m |
| `924_6308` | bord est, 580 m au sud du coin nord-est | 447,7 m | 448,1 m |
| `595_6837` | bord est, 870 m au sud du coin nord-est | 126,1 m | 126,0 m |

Hauteurs corrigées à la main, le 2026-12-29 : à Auxerre, la BD TOPO donne 40 à 49,5 m à cinq bâtiments bas, qui dominaient la cathédrale à l'arrivée. Chacun prend la
hauteur médiane mesurée par le LiDAR HD sur son emprise, arrondie au demi-mètre.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `742_6744` | 742365, 6744231 | 40 m | 5,5 m |
| `742_6744` | 742383, 6744220 | 42,5 m | 6,5 m |
| `742_6744` | 742391, 6744214 | 49,5 m | 5 m |
| `742_6744` | 742373, 6744227 | 44,5 m | 8 m |
| `743_6743` | 743289, 6743603, l'entrepôt | 47,5 m | 10 m |

De même, le même jour, sur `lyon-valensole` : la BD TOPO donne à ces quatre bâtiments une hauteur que le LiDAR HD dément. Aux gradins d'Orange, l'abeille traversait un
toit qui n'existe pas ; le mur de scène, à côté, garde ses 36,5 m, qui sont justes.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `844_6339` | 844722, 6339066, les gradins du théâtre antique d'Orange | 36,5 m | 1,5 m |
| `839_6397` | 839800, 6397335, une usine | 75,5 m | 6 m |
| `846_6493` | 846421, 6493975, à Vienne, près de la ligne | 26 m | 12 m |
| `846_6493` | 846664, 6493447, le théâtre antique de Vienne | 33,5 m | 0,5 m |

De même, le 2026-12-30, sur les routes du sud et des Alpes : la BD TOPO donne à ces bâtiments au moins 8 m de trop. Chacun prend la hauteur médiane mesurée par le LiDAR HD
sur son emprise, arrondie au demi-mètre. Ne sont corrigés que les plus visibles depuis la ligne, là où rien dans le relevé n'approche la hauteur donnée.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `915_6447` | 915246, 6447013, un bâtiment d’activité, `grenoble-sisteron` km 15,9 | 23,5 m | 7 m |
| `915_6446` | 915940, 6446498, `grenoble-sisteron` km 16,8 | 23,5 m | 7 m |
| `944_6388` | 944220, 6388611, `gap-sisteron` km 0,6 | 13,5 m | 4,5 m |
| `943_6378` | 943073, 6378140, un château, `gap-sisteron` km 14,1 | 25 m | 14,5 m |
| `938_6330` | 938814, 6330023, `sisteron-valensole` km 28,1 | 19,5 m | 9 m |
| `1042_6297` | 1042967, 6297745, `nice-valensole` km 2,8 | 20,5 m | 6 m |
| `1040_6295` | 1040421, 6295415, `nice-valensole` km 6,3 | 31 m | 16 m |
| `1017_6292` | 1017017, 6292434, `nice-valensole` km 40,6 | 20,5 m | 11 m |
| `1016_6292` | 1016790, 6292464, `nice-valensole` km 40,8 | 25 m | 13,5 m |
| `1016_6292` | 1016698, 6292473, `nice-valensole` km 40,8 | 17 m | 6,5 m |
| `1016_6292` | 1016601, 6292515, `nice-valensole` km 40,8 | 21,5 m | 10 m |
| `1016_6292` | 1016677, 6292408, `nice-valensole` km 40,9 | 17,5 m | 6,5 m |
| `1016_6292` | 1016575, 6292427, `nice-valensole` km 40,9 | 25 m | 14,5 m |
| `1016_6292` | 1016584, 6292162, `nice-valensole` km 41,1 | 16,5 m | 6 m |
| `1016_6292` | 1016433, 6292093, `nice-valensole` km 41,2 | 26,5 m | 16 m |
| `1016_6291` | 1016278, 6291748, `nice-valensole` km 41,3 | 24 m | 12 m |
| `1016_6292` | 1016240, 6292295, une église, `nice-valensole` km 41,4 | 24 m | 12 m |
| `1016_6292` | 1016063, 6292125, `nice-valensole` km 41,5 | 21 m | 11,5 m |
| `1010_6290` | 1010752, 6290967, `nice-valensole` km 47,5 | 14 m | 4,5 m |
| `937_6230` | 937189, 6230415, `toulon-valensole` km 2,1 | 17 m | 7 m |
| `945_6238` | 945622, 6238577, `toulon-valensole` km 15,7 | 15,5 m | 5,5 m |
| `945_6239` | 945848, 6239571, `toulon-valensole` km 16,8 | 14,5 m | 4,5 m |
| `948_6260` | 948052, 6260916, un château, `toulon-valensole` km 49,1 | 24,5 m | 12,5 m |
| `948_6260` | 948073, 6260914, une chapelle, `toulon-valensole` km 49,1 | 26 m | 15,5 m |
| `893_6245` | 893197, 6245623, `marseille-manosque` km 1,2 | 22 m | 6,5 m |
| `892_6245` | 892554, 6245612, la terrasse au pied de Notre-Dame de la Garde, `marseille-manosque` km 1,2 | 23 m | 9 m |
| `892_6245` | 892370, 6245631, `marseille-manosque` km 1,3 | 16 m | 5,5 m |
| `892_6245` | 892308, 6245942, `marseille-manosque` km 1,6 | 14,5 m | 5 m |
| `891_6246` | 891813, 6246407, un fort en étoile, `marseille-manosque` km 2,2 | 25 m | 8,5 m |
| `892_6247` | 892529, 6247700, `marseille-manosque` km 3,4 | 32 m | 20 m |
| `891_6250` | 891415, 6250475, `marseille-manosque` km 6,3 | 22 m | 6,5 m |
| `891_6250` | 891394, 6250502, `marseille-manosque` km 6,3 | 21 m | 7,5 m |
| `890_6252` | 890933, 6252540, `marseille-manosque` km 8,3 | 27 m | 3,5 m |
| `902_6271` | 902006, 6271013, un bâtiment d’activité, `marseille-manosque` km 53,1 | 12,5 m | 4 m |
| `772_6280` | 772655, 6280422, `montpellier-avignon` km 2,5 | 23,5 m | 4,5 m |
| `772_6282` | 772101, 6282422, `montpellier-avignon` km 4,9 | 15 m | 5 m |
| `710_6245` | 710524, 6245568, `narbonne-montpellier` km 32 | 14,5 m | 3 m |
| `711_6246` | 711058, 6246195, `narbonne-montpellier` km 32,8 | 16 m | 3,5 m |
| `711_6246` | 711060, 6246202, `narbonne-montpellier` km 32,8 | 19,5 m | 6 m |
| `715_6247` | 715046, 6247576, `narbonne-montpellier` km 37,7 | 19,5 m | 1,5 m |
| `717_6249` | 717009, 6249297, `narbonne-montpellier` km 40,5 | 29,5 m | 12 m |
| `720_6247` | 720115, 6247166, `narbonne-montpellier` km 44,4 | 19,5 m | 5 m |
| `720_6247` | 720119, 6247165, `narbonne-montpellier` km 44,4 | 19,5 m | 5,5 m |
| `720_6247` | 720151, 6247154, `narbonne-montpellier` km 44,4 | 20 m | 2,5 m |
| `720_6247` | 720666, 6247213, `narbonne-montpellier` km 44,9 | 19,5 m | 3,5 m |
| `721_6247` | 721410, 6247130, `narbonne-montpellier` km 45,6 | 20 m | 5 m |
| `721_6247` | 721853, 6247002, `narbonne-montpellier` km 46,1 | 22,5 m | 2 m |
| `721_6246` | 721867, 6246996, `narbonne-montpellier` km 46,1 | 17,5 m | 2,5 m |
| `721_6246` | 721909, 6246975, `narbonne-montpellier` km 46,2 | 20 m | 3 m |
| `721_6246` | 721924, 6246972, `narbonne-montpellier` km 46,2 | 17 m | 2,5 m |
| `722_6246` | 722185, 6246840, `narbonne-montpellier` km 46,5 | 22,5 m | 2,5 m |
| `722_6246` | 722250, 6246810, `narbonne-montpellier` km 46,5 | 19,5 m | 2,5 m |
| `722_6246` | 722257, 6246807, `narbonne-montpellier` km 46,5 | 21 m | 2,5 m |
| `722_6246` | 722256, 6246805, `narbonne-montpellier` km 46,5 | 22,5 m | 2,5 m |
| `722_6246` | 722261, 6246805, `narbonne-montpellier` km 46,5 | 21,5 m | 2 m |
| `722_6246` | 722280, 6246796, `narbonne-montpellier` km 46,6 | 24,5 m | 2,5 m |
| `754_6256` | 754957, 6256655, `narbonne-montpellier` km 94,8 | 26,5 m | 16,5 m |
| `755_6256` | 755558, 6256103, `narbonne-montpellier` km 95,6 | 21 m | 3 m |

De même, le 2026-12-30, sur les routes du nord : la BD TOPO donne à ces bâtiments bien plus que ce que mesure le LiDAR HD, 8 m de trop au moins pour un bâtiment de chaque pâté. Chacun
prend la hauteur médiane sur son emprise, arrondie au demi-mètre. Les maisons mitoyennes trop hautes elles aussi sont corrigées avec lui, pour ne pas laisser de trou entre deux murs.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `702_7060` | 702538, 7060090, `lille-amiens` km 2 | 18 m | 3 m |
| `702_7060` | 702549, 7060068, `lille-amiens` km 2 | 20,5 m | 15 m |
| `702_7060` | 702525, 7060106, `lille-amiens` km 2,1 | 20,5 m | 16 m |
| `700_7058` | 700730, 7058506, un bâtiment d’activité, `lille-amiens` km 4,6 | 17,5 m | 6,5 m |
| `688_7037` | 688732, 7037043, un bâtiment d’activité, `lille-amiens` km 39,6 | 13 m | 2,5 m |
| `688_7037` | 688214, 7037112, `lille-amiens` km 40 | 15,5 m | 4 m |
| `684_7035` | 684585, 7035509, `lille-amiens` km 45,6 | 20 m | 7 m |
| `683_7034` | 683244, 7034957, `lille-amiens` km 47,1 | 24 m | 9 m |
| `684_7021` | 684047, 7021109, `lille-amiens` km 73,4 | 18 m | 4,5 m |
| `650_6977` | 650352, 6977043, les abris des quais de la gare d’Amiens, `lille-amiens` km 152,7 | 22 m | 4,5 m |
| `650_6976` | 650410, 6976967, `lille-amiens` km 152,7 | 20 m | 8 m |
| `633_6926` | 633300, 6926305, une église, au pied de la cathédrale de Beauvais, `amiens-paris` km 69,3 | 23 m | 10 m |
| `633_6926` | 633316, 6926312, la même église, `amiens-paris` km 69,3 | 25 m | 15 m |
| `633_6926` | 633354, 6926291, la cathédrale de Beauvais, sans hauteur dans la BD TOPO, `amiens-paris` km 69,3 | 0 m | 46 m |
| `659_6905` | 659677, 6905473, un bâtiment d’activité, `amiens-paris` km 107,7 | 41,5 m | 25,5 m |
| `660_6904` | 660400, 6904751, un bâtiment d’activité, `amiens-paris` km 108,6 | 24 m | 10 m |
| `654_6871` | 654941, 6871972, `amiens-paris` km 162,2 | 25,5 m | 14 m |
| `654_6871` | 654930, 6871950, `amiens-paris` km 162,3 | 25,5 m | 3,5 m |
| `654_6866` | 654625, 6866768, `amiens-paris` km 169,1 | 32 m | 16 m |
| `655_6866` | 655663, 6866523, `amiens-paris` km 169,8 | 19,5 m | 5,5 m |
| `655_6866` | 655669, 6866483, `amiens-paris` km 169,8 | 15,5 m | 5 m |
| `655_6866` | 655876, 6866487, `amiens-paris` km 169,8 | 41 m | 24 m |
| `655_6866` | 655842, 6866556, `amiens-paris` km 169,8 | 23,5 m | 16 m |
| `653_6865` | 653766, 6865012, l’anneau bas d’une rotonde, `amiens-paris` km 171,8 | 18 m | 7 m |
| `653_6863` | 653987, 6863518, `amiens-paris` km 173,4 | 20,5 m | 4,5 m |
| `562_6928` | 562577, 6928332, `rouen-paris` km 0,9 | 18 m | 4 m |
| `562_6928` | 562621, 6928307, `rouen-paris` km 1 | 28,5 m | 7 m |
| `562_6928` | 562825, 6928346, `rouen-paris` km 1 | 23,5 m | 4 m |
| `567_6913` | 567811, 6913855, un bâtiment d’activité, `rouen-paris` km 19,1 | 20 m | 9,5 m |
| `572_6914` | 572382, 6914506, `rouen-paris` km 23,8 | 15 m | 4 m |
| `608_6875` | 608493, 6875361, un bâtiment d’activité, `rouen-paris` km 111,2 | 20,5 m | 9,5 m |
| `613_6876` | 613729, 6876280, une cimenterie, sans ses deux cheminées, `rouen-paris` km 117,3 | 66,5 m | 20,5 m |
| `634_6863` | 634492, 6863700, un bâtiment d’activité, `rouen-paris` km 151,8 | 14,5 m | 7 m |
| `634_6863` | 634422, 6863686, un bâtiment d’activité, `rouen-paris` km 151,9 | 29,5 m | 14 m |
| `642_6863` | 642875, 6863697, `rouen-paris` km 162,3 | 18,5 m | 7 m |
| `643_6863` | 643126, 6863505, `rouen-paris` km 162,6 | 45,5 m | 37 m |
| `643_6863` | 643112, 6863571, `rouen-paris` km 162,6 | 28 m | 12,5 m |
| `643_6863` | 643161, 6863499, `rouen-paris` km 162,7 | 35 m | 11 m |
| `643_6863` | 643191, 6863472, `rouen-paris` km 162,7 | 41 m | 33,5 m |
| `643_6863` | 643138, 6863489, `rouen-paris` km 162,7 | 45 m | 23,5 m |
| `649_6864` | 649550, 6864446, `rouen-paris` km 170,2 | 19 m | 8 m |
| `649_6864` | 649654, 6864479, `rouen-paris` km 170,2 | 15,5 m | 7,5 m |
| `649_6864` | 649662, 6864482, `rouen-paris` km 170,3 | 18 m | 3 m |
| `649_6864` | 649694, 6864547, `rouen-paris` km 170,3 | 23,5 m | 7,5 m |
| `649_6864` | 649696, 6864535, `rouen-paris` km 170,3 | 23,5 m | 7,5 m |
| `650_6864` | 650314, 6864086, `rouen-paris` km 171 | 28 m | 18,5 m |
| `650_6864` | 650313, 6864094, `rouen-paris` km 171 | 27,5 m | 20 m |
| `650_6864` | 650298, 6864090, `rouen-paris` km 171 | 26 m | 21 m |
| `650_6864` | 650288, 6864093, `rouen-paris` km 171 | 25,5 m | 21 m |
| `650_6864` | 650275, 6864089, `rouen-paris` km 171 | 26,5 m | 22 m |
| `650_6864` | 650621, 6864306, `rouen-paris` km 171,2 | 35,5 m | 25 m |
| `651_6862` | 651514, 6862791, `rouen-paris` km 172,8 | 25 m | 10,5 m |
| `654_6859` | 654184, 6859468, le socle de la bibliothèque aux quatre tours, à Paris (les tours, à part, gardent leurs 90 m), `paris-sens` km 2,7 | 90,5 m | 10 m |
| `780_6799` | 780071, 6799267, `troyes-auxerre` km 1,5 | 15 m | 3 m |
| `780_6798` | 780430, 6798909, un bâtiment d’activité, `troyes-auxerre` km 2 | 15 m | 4 m |
| `742_6744` | 742493, 6744084, `troyes-auxerre` km 106,3 | 25 m | 7 m |
| `742_6744` | 742503, 6744074, `troyes-auxerre` km 106,3 | 18,5 m | 10 m |
| `742_6744` | 742510, 6744072, `troyes-auxerre` km 106,3 | 20 m | 15 m |
| `742_6744` | 742507, 6744087, `troyes-auxerre` km 106,3 | 18 m | 10,5 m |
| `742_6744` | 742483, 6744072, `troyes-auxerre` km 106,3 | 22 m | 7 m |
| `742_6744` | 742481, 6744077, `troyes-auxerre` km 106,3 | 22,5 m | 1,5 m |
| `742_6744` | 742513, 6744077, `troyes-auxerre` km 106,4 | 17,5 m | 11 m |

De même, le 2026-12-30, sur les routes de l'est et du centre : la BD TOPO donne à ces bâtiments bien plus que ce que mesure le LiDAR HD, 8 m de trop au moins pour un bâtiment de chaque
pâté. Chacun prend la hauteur médiane du toit sur son emprise, comptée depuis le sol moyen du bâtiment et arrondie au demi-mètre ; les maisons mitoyennes trop hautes sont corrigées avec lui.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `943_6841` | 943205, 6841766, `nancy-dijon` km 12,4 | 12 m | 3,5 m |
| `919_6812` | 919027, 6812875, `nancy-dijon` km 62,4 | 14,5 m | 5 m |
| `905_6812` | 905529, 6812929, `nancy-dijon` km 81,3 | 18 m | 5,5 m |
| `858_6694` | 858264, 6694804, un bâtiment d’activité, `nancy-dijon` km 271,5 | 25 m | 6 m |
| `856_6693` | 856131, 6693225, `nancy-dijon` km 274,3 | 24 m | 11 m |
| `852_6693` | 852988, 6693221, `dijon-chalon` km 1 | 26,5 m | 13,5 m |
| `851_6690` | 851491, 6690204, `dijon-chalon` km 4,8 | 20,5 m | 4,5 m |
| `840_6661` | 840353, 6661329, une halle de 6 m ; une aile, un dixième du contour, monte en vrai à 16 m, `dijon-chalon` km 42,5 | 17,5 m | 6 m |
| `840_6660` | 840626, 6660933, `dijon-chalon` km 42,7 | 16 m | 4 m |
| `1022_6742` | 1022238, 6742152, `mulhouse-besancon` km 6,8 | 18 m | 4 m |
| `1022_6742` | 1022282, 6742174, `mulhouse-besancon` km 6,8 | 19 m | 6 m |
| `1022_6742` | 1022215, 6742129, `mulhouse-besancon` km 6,9 | 17,5 m | 4 m |
| `1020_6735` | 1020084, 6735148, `mulhouse-besancon` km 15,8 | 22,5 m | 5,5 m |
| `1019_6733` | 1019317, 6733510, `mulhouse-besancon` km 17,9 | 15,5 m | 4,5 m |
| `1019_6733` | 1019329, 6733474, `mulhouse-besancon` km 17,9 | 14 m | 4 m |
| `1018_6733` | 1018583, 6733480, un bâtiment d’activité, `mulhouse-besancon` km 18,6 | 12,5 m | 3 m |
| `1002_6731` | 1002338, 6731126, `mulhouse-besancon` km 45,8 | 15,5 m | 3 m |
| `989_6734` | 989476, 6734083, un bâtiment d’activité, `mulhouse-besancon` km 64,7 | 15 m | 2,5 m |
| `986_6719` | 986151, 6719123, `mulhouse-besancon` km 82,9 | 11 m | 2,5 m |
| `986_6719` | 986101, 6719083, `mulhouse-besancon` km 83 | 20 m | 7,5 m |
| `986_6719` | 986116, 6719102, `mulhouse-besancon` km 83 | 22,5 m | 13 m |
| `986_6719` | 986095, 6719120, `mulhouse-besancon` km 83 | 17 m | 9 m |
| `985_6719` | 985456, 6719189, `mulhouse-besancon` km 84 | 17,5 m | 6 m |
| `984_6718` | 984798, 6718327, `mulhouse-besancon` km 84,8 | 15 m | 6 m |
| `936_6691` | 936847, 6691699, un bâtiment d’activité, `mulhouse-besancon` km 158 | 16 m | 5,5 m |
| `928_6686` | 928504, 6686041, `besancon-chalon` km 0,9 | 14,5 m | 5 m |
| `928_6686` | 928892, 6686086, `besancon-chalon` km 1,3 | 13,5 m | 5 m |
| `929_6685` | 929503, 6685527, `besancon-chalon` km 2,1 | 17 m | 5,5 m |
| `929_6685` | 929487, 6685510, `besancon-chalon` km 2,1 | 15 m | 6 m |
| `929_6685` | 929596, 6685359, `besancon-chalon` km 2,2 | 26 m | 11 m |
| `889_6669` | 889084, 6669176, `besancon-chalon` km 71,3 | 12 m | 3 m |
| `887_6667` | 887532, 6667688, `besancon-chalon` km 73 | 16,5 m | 4,5 m |
| `828_6600` | 828370, 6600222, une église, `chalon-lyon` km 58,5 | 20 m | 11 m |
| `835_6543` | 835144, 6543857, un bâtiment d’activité, `chalon-lyon` km 144,8 | 27,5 m | 10,5 m |
| `842_6530` | 842144, 6530775, `chalon-lyon` km 165,5 | 20 m | 9,5 m |
| `842_6523` | 842248, 6523745, `chalon-lyon` km 173,8 | 14 m | 3,5 m |
| `840_6522` | 840936, 6522770, `chalon-lyon` km 175,4 | 14 m | 4 m |
| `840_6522` | 840863, 6522645, `chalon-lyon` km 175,5 | 12,5 m | 3,5 m |
| `840_6520` | 840816, 6520550, `chalon-lyon` km 177,6 | 18 m | 6 m |
| `840_6520` | 840806, 6520548, `chalon-lyon` km 177,6 | 16,5 m | 6,5 m |
| `842_6518` | 842277, 6518999, `chalon-lyon` km 180,1 | 27 m | 6,5 m |
| `842_6519` | 842655, 6519164, `chalon-lyon` km 180,4 | 16,5 m | 6 m |
| `799_6651` | 799599, 6651097, les gradins du théâtre antique d’Autun, `auxerre-chalon` km 155,8 | 17,5 m | 3 m |
| `805_6533` | 805679, 6533506, `roanne-lyon` km 52 | 14 m | 2,5 m |
| `809_6533` | 809841, 6533446, `roanne-lyon` km 56,3 | 13 m | 3,5 m |
| `810_6533` | 810907, 6533742, `roanne-lyon` km 57,5 | 15,5 m | 5,5 m |
| `825_6527` | 825285, 6527318, `roanne-lyon` km 75 | 22,5 m | 9 m |
| `825_6527` | 825178, 6527015, `roanne-lyon` km 75,3 | 11,5 m | 2,5 m |
| `841_6519` | 841425, 6519426, les gradins du théâtre antique de Lyon, `roanne-lyon` km 101,7 | 19 m | 3,5 m |
| `707_6519` | 707202, 6519373, `clermont-saint-etienne` km 0,5 | 16 m | 7,5 m |
| `707_6519` | 707128, 6519147, `clermont-saint-etienne` km 0,8 | 16 m | 4 m |
| `798_6483` | 798537, 6483155, `clermont-saint-etienne` km 153,1 | 16,5 m | 7,5 m |
| `808_6483` | 808348, 6483472, `clermont-saint-etienne` km 165,3 | 18 m | 5,5 m |
| `585_6523` | 585731, 6523804, `limoges-clermont` km 27,6 | 17 m | 5,5 m |
| `585_6523` | 585743, 6523784, `limoges-clermont` km 27,6 | 14 m | 5,5 m |
| `585_6523` | 585740, 6523792, `limoges-clermont` km 27,6 | 13,5 m | 5,5 m |
| `585_6523` | 585751, 6523783, `limoges-clermont` km 27,6 | 9,5 m | 5 m |
| `585_6524` | 585651, 6524088, `limoges-clermont` km 27,8 | 17,5 m | 3,5 m |
| `704_6518` | 704342, 6518756, `limoges-clermont` km 215,4 | 18,5 m | 7,5 m |
| `706_6519` | 706266, 6519603, `limoges-clermont` km 218 | 27,5 m | 6,5 m |

À l'inverse, sur les mêmes routes, la BD TOPO publie ces grands bâtiments sans hauteur, ou à 3 m au plus ; le jeu dessinait à 3 m ceux qui n'en ont pas, les autres à leur hauteur publiée. Le LiDAR HD y voit un toit à 10 m ou plus, sauf sur un
petit voisin mitoyen, relevé avec eux. Ils prennent sa hauteur médiane, comptée de la même façon ; celle des bâtiments en 853082, 6692936 et en 934450, 6848096 mélange toit et cour.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `934_6847` | 934192, 6847499, `nancy-dijon` km 0,4 | 0 m | 22 m |
| `934_6848` | 934450, 6848096, `nancy-dijon` km 0,4 | 0 m | 11 m |
| `934_6847` | 934670, 6847565, `nancy-dijon` km 0,7 | 0 m | 13,5 m |
| `935_6847` | 935102, 6847956, `nancy-dijon` km 1,1 | 0 m | 17 m |
| `935_6848` | 935310, 6848763, `nancy-dijon` km 1,1 | 0 m | 11,5 m |
| `935_6847` | 935257, 6847887, `nancy-dijon` km 1,2 | 0 m | 14,5 m |
| `935_6848` | 935484, 6848009, `nancy-dijon` km 1,4 | 0 m | 17 m |
| `935_6847` | 935473, 6847706, `nancy-dijon` km 1,5 | 0 m | 14,5 m |
| `935_6847` | 935478, 6847675, `nancy-dijon` km 1,5 | 0 m | 11,5 m |
| `935_6846` | 935996, 6846042, `nancy-dijon` km 3,2 | 0 m | 13,5 m |
| `935_6846` | 935993, 6846067, `nancy-dijon` km 3,2 | 0 m | 15,5 m |
| `936_6846` | 936017, 6846012, `nancy-dijon` km 3,2 | 0 m | 10 m |
| `936_6845` | 936027, 6846000, `nancy-dijon` km 3,2 | 0 m | 12 m |
| `937_6844` | 937654, 6844927, `nancy-dijon` km 5,4 | 0 m | 14,5 m |
| `937_6844` | 937627, 6844944, `nancy-dijon` km 5,4 | 0 m | 16,5 m |
| `899_6809` | 899190, 6809554, `nancy-dijon` km 108,6 | 0 m | 12,5 m |
| `874_6752` | 874359, 6752441, `nancy-dijon` km 189,4 | 0 m | 10 m |
| `856_6693` | 856393, 6693666, `nancy-dijon` km 273,8 | 0 m | 17 m |
| `856_6693` | 856361, 6693614, `nancy-dijon` km 273,9 | 0 m | 17 m |
| `855_6693` | 855638, 6693706, `nancy-dijon` km 274,4 | 0 m | 12,5 m |
| `853_6692` | 853082, 6692936, `dijon-chalon` km 1,2 | 2 m | 12,5 m |
| `840_6660` | 840075, 6660625, `dijon-chalon` km 43,3 | 0 m | 14 m |
| `1023_6744` | 1023603, 6744394, `mulhouse-besancon` km 3,3 | 3 m | 10 m |
| `1018_6733` | 1018084, 6733404, `mulhouse-besancon` km 19 | 0 m | 17,5 m |
| `1018_6733` | 1018231, 6733094, `mulhouse-besancon` km 19,2 | 0 m | 11 m |
| `989_6732` | 989649, 6732786, `mulhouse-besancon` km 65,8 | 0 m | 14 m |
| `927_6686` | 927740, 6686995, `besancon-chalon` km 0 | 0 m | 11,5 m |
| `927_6686` | 927716, 6686965, `besancon-chalon` km 0 | 0 m | 11,5 m |
| `848_6618` | 848451, 6618856, un château, `chalon-lyon` km 18,7 | 0 m | 12 m |
| `782_6548` | 782699, 6548473, `roanne-lyon` km 0,5 | 2,5 m | 24,5 m |
| `828_6525` | 828984, 6525229, `roanne-lyon` km 80 | 0 m | 11 m |
| `839_6516` | 839620, 6516654, `roanne-lyon` km 98,4 | 0 m | 10,5 m |
| `840_6517` | 840099, 6517902, `roanne-lyon` km 99,9 | 0 m | 16 m |
| `707_6518` | 707203, 6518728, `clermont-saint-etienne` km 1,1 | 0 m | 14 m |
| `706_6518` | 706843, 6518103, `clermont-saint-etienne` km 1,8 | 0 m | 14 m |
| `706_6518` | 706850, 6518110, `clermont-saint-etienne` km 1,8 | 0 m | 8,5 m |
| `706_6517` | 706959, 6517599, `clermont-saint-etienne` km 2,3 | 2 m | 21 m |
| `796_6489` | 796981, 6489153, `clermont-saint-etienne` km 142,5 | 0 m | 12 m |
| `807_6483` | 807684, 6483632, `clermont-saint-etienne` km 164,8 | 0 m | 15 m |
| `807_6483` | 807664, 6483568, `clermont-saint-etienne` km 164,8 | 0 m | 15 m |
| `705_6519` | 705894, 6519525, `limoges-clermont` km 217,3 | 0 m | 19 m |
| `705_6520` | 705891, 6520105, `limoges-clermont` km 217,5 | 0 m | 19 m |
| `705_6520` | 705918, 6520091, `limoges-clermont` km 217,5 | 0 m | 19,5 m |
| `705_6520` | 705904, 6520103, `limoges-clermont` km 217,5 | 0 m | 18 m |
| `706_6520` | 706831, 6520572, `limoges-clermont` km 218,1 | 0 m | 11 m |

La relecture de ces tableaux y ajoute, sur les mêmes routes, de petits voisins mitoyens restés trop bas contre un immeuble corrigé, et une barre à qui la BD TOPO semble avoir donné la hauteur de sa
voisine, corrigée plus haut. Ils prennent la hauteur médiane du LiDAR HD, comptée de la même façon.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `840_6520` | 840822, 6520546, `chalon-lyon` km 177,7 | 0 m | 11,5 m |
| `706_6518` | 706849, 6518098, `clermont-saint-etienne` km 1,8 | 0 m | 10,5 m |
| `706_6518` | 706833, 6518099, `clermont-saint-etienne` km 1,8 | 0 m | 15 m |
| `796_6489` | 796988, 6489153, `clermont-saint-etienne` km 142,5 | 3 m | 8 m |
| `796_6489` | 796986, 6489164, `clermont-saint-etienne` km 142,5 | 3,5 m | 9 m |
| `852_6693` | 852980, 6693161, une barre, `dijon-chalon` km 1,1 | 13 m | 27,5 m |
| `935_6847` | 935110, 6847935, `nancy-dijon` km 1,1 | 4 m | 9 m |
| `935_6847` | 935488, 6847718, `nancy-dijon` km 1,6 | 0 m | 9 m |
| `936_6846` | 936012, 6846024, `nancy-dijon` km 3,3 | 0 m | 6 m |
| `856_6693` | 856389, 6693664, `nancy-dijon` km 273,9 | 0 m | 14,5 m |
| `840_6517` | 840107, 6517891, `roanne-lyon` km 100 | 0 m | 12 m |
| `840_6517` | 840082, 6517907, `roanne-lyon` km 100 | 0 m | 10,5 m |
| `840_6517` | 840112, 6517906, `roanne-lyon` km 100 | 0 m | 14 m |

Le 2026-12-30 aussi, sur les autres routes : la BD TOPO publie ces bâtiments sans hauteur, ou à 3 m au plus ; le jeu dessinait à 3 m ceux qui n'en ont pas, les autres à leur hauteur publiée. Le LiDAR HD
y voit un toit à 10 m ou plus, sauf sur des voisins plus bas, relevés avec eux. Ils prennent sa hauteur médiane, comptée de la même façon.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `567_6324` | 567844, 6324921, une tribune, `agen-toulouse` km 82,8 | 0 m | 13,5 m |
| `567_6324` | 567852, 6324916, une tribune, `agen-toulouse` km 82,9 | 0 m | 13,5 m |
| `654_6876` | 654440, 6876740, `amiens-paris` km 155,2 | 3 m | 12 m |
| `654_6871` | 654771, 6871444, `amiens-paris` km 162,6 | 0 m | 50 m |
| `653_6870` | 653962, 6870832, `amiens-paris` km 163,8 | 0 m | 16 m |
| `653_6871` | 653458, 6871361, `amiens-paris` km 163,8 | 0 m | 20 m |
| `652_6870` | 652924, 6870441, `amiens-paris` km 164,9 | 0 m | 16 m |
| `653_6869` | 653726, 6869832, `amiens-paris` km 166 | 0 m | 22 m |
| `653_6869` | 653765, 6869600, `amiens-paris` km 166,2 | 0 m | 22 m |
| `653_6868` | 653511, 6868779, `amiens-paris` km 166,8 | 0 m | 20 m |
| `653_6868` | 653434, 6868502, un bâtiment d’activité, `amiens-paris` km 167,3 | 0 m | 30 m |
| `653_6868` | 653388, 6868553, `amiens-paris` km 167,3 | 0,5 m | 16 m |
| `653_6868` | 653401, 6868557, `amiens-paris` km 167,3 | 2,5 m | 7,5 m |
| `653_6868` | 653382, 6868544, un bâtiment d’activité, `amiens-paris` km 167,3 | 0,5 m | 13,5 m |
| `653_6868` | 653544, 6868388, `amiens-paris` km 167,4 | 0 m | 30 m |
| `653_6868` | 653511, 6868397, `amiens-paris` km 167,4 | 0 m | 20,5 m |
| `653_6868` | 653515, 6868362, `amiens-paris` km 167,4 | 0 m | 30 m |
| `653_6868` | 653542, 6868345, `amiens-paris` km 167,4 | 0 m | 25 m |
| `653_6868` | 653495, 6868041, `amiens-paris` km 167,6 | 0 m | 21,5 m |
| `653_6867` | 653845, 6867893, `amiens-paris` km 167,8 | 0 m | 9 m |
| `653_6867` | 653767, 6867869, une tour, `amiens-paris` km 167,9 | 0 m | 52,5 m |
| `653_6867` | 653907, 6867914, `amiens-paris` km 167,9 | 0 m | 12,5 m |
| `653_6867` | 653637, 6867730, `amiens-paris` km 168 | 0 m | 21 m |
| `653_6867` | 653683, 6867693, `amiens-paris` km 168 | 0 m | 27,5 m |
| `654_6866` | 654928, 6866024, `amiens-paris` km 170,3 | 0 m | 22,5 m |
| `654_6865` | 654191, 6865762, `amiens-paris` km 171 | 0 m | 31 m |
| `654_6865` | 654227, 6865773, `amiens-paris` km 171 | 0 m | 12 m |
| `654_6864` | 654115, 6864875, `amiens-paris` km 171,7 | 0 m | 13,5 m |
| `654_6864` | 654105, 6864870, `amiens-paris` km 171,7 | 0 m | 20,5 m |
| `653_6864` | 653364, 6864700, `amiens-paris` km 172,2 | 0,5 m | 9,5 m |
| `653_6864` | 653243, 6864795, `amiens-paris` km 172,3 | 0 m | 21,5 m |
| `653_6864` | 653329, 6864695, `amiens-paris` km 172,3 | 2 m | 11 m |
| `653_6864` | 653336, 6864676, `amiens-paris` km 172,3 | 2 m | 20,5 m |
| `653_6864` | 653318, 6864632, `amiens-paris` km 172,4 | 2 m | 18,5 m |
| `651_6863` | 651970, 6863254, `amiens-paris` km 175,2 | 2,5 m | 21,5 m |
| `927_6517` | 927108, 6517188, `annecy-grenoble` km 47,2 | 0 m | 13,5 m |
| `924_6515` | 924787, 6515264, `annecy-grenoble` km 50,4 | 0 m | 11,5 m |
| `924_6515` | 924781, 6515264, `annecy-grenoble` km 50,4 | 0 m | 12,5 m |
| `924_6515` | 924751, 6515254, `annecy-grenoble` km 50,4 | 0 m | 9 m |
| `924_6515` | 924738, 6515253, `annecy-grenoble` km 50,4 | 0 m | 13 m |
| `925_6512` | 925254, 6512064, un château, `annecy-grenoble` km 53,9 | 0 m | 12,5 m |
| `662_6631` | 662197, 6631279, une église, `bourges-moulins` km 48,7 | 0 m | 11,5 m |
| `647_6861` | 647352, 6861893, `chartres-paris` km 107,7 | 0 m | 26,5 m |
| `491_6936` | 491171, 6936611, `le-havre-rouen` km 1,9 | 0 m | 16,5 m |
| `491_6936` | 491337, 6936588, `le-havre-rouen` km 2 | 0 m | 8,5 m |
| `491_6936` | 491358, 6936598, `le-havre-rouen` km 2 | 0 m | 8 m |
| `491_6936` | 491454, 6936507, `le-havre-rouen` km 2 | 0 m | 19,5 m |
| `491_6936` | 491362, 6936603, `le-havre-rouen` km 2 | 0 m | 10,5 m |
| `491_6936` | 491444, 6936553, `le-havre-rouen` km 2,1 | 0 m | 17 m |
| `491_6937` | 491846, 6937036, `le-havre-rouen` km 2,7 | 0 m | 14,5 m |
| `491_6937` | 491845, 6937036, `le-havre-rouen` km 2,7 | 0 m | 16,5 m |
| `491_6937` | 491849, 6937048, `le-havre-rouen` km 2,7 | 0 m | 15,5 m |
| `491_6937` | 491853, 6937033, `le-havre-rouen` km 2,7 | 0 m | 10,5 m |
| `491_6937` | 491853, 6937039, `le-havre-rouen` km 2,7 | 0 m | 6,5 m |
| `491_6937` | 491849, 6937061, `le-havre-rouen` km 2,7 | 0 m | 9,5 m |
| `491_6937` | 491856, 6937048, `le-havre-rouen` km 2,7 | 0 m | 6,5 m |
| `491_6937` | 491854, 6937070, `le-havre-rouen` km 2,7 | 0 m | 13 m |
| `491_6937` | 491861, 6937032, `le-havre-rouen` km 2,7 | 0 m | 8,5 m |
| `491_6937` | 491860, 6937038, `le-havre-rouen` km 2,7 | 0 m | 5 m |
| `491_6937` | 491852, 6937077, `le-havre-rouen` km 2,7 | 0 m | 14 m |
| `491_6937` | 491860, 6937042, `le-havre-rouen` km 2,7 | 0 m | 6 m |
| `491_6937` | 491861, 6937046, `le-havre-rouen` km 2,7 | 0 m | 6,5 m |
| `491_6937` | 491864, 6937040, `le-havre-rouen` km 2,7 | 0 m | 6 m |
| `491_6937` | 491848, 6937088, `le-havre-rouen` km 2,7 | 0 m | 14,5 m |
| `491_6937` | 491859, 6937062, `le-havre-rouen` km 2,7 | 0 m | 5,5 m |
| `491_6937` | 491850, 6937093, `le-havre-rouen` km 2,7 | 0 m | 14,5 m |
| `491_6937` | 491853, 6937068, `le-havre-rouen` km 2,7 | 0 m | 14 m |
| `491_6937` | 491864, 6937046, `le-havre-rouen` km 2,7 | 0 m | 5,5 m |
| `491_6937` | 491849, 6937102, `le-havre-rouen` km 2,7 | 0 m | 14,5 m |
| `491_6937` | 491851, 6937084, `le-havre-rouen` km 2,7 | 0 m | 13,5 m |
| `491_6937` | 491846, 6937110, `le-havre-rouen` km 2,7 | 0 m | 15 m |
| `491_6937` | 491845, 6937120, `le-havre-rouen` km 2,7 | 0 m | 11 m |
| `491_6937` | 491851, 6937111, `le-havre-rouen` km 2,7 | 0 m | 12,5 m |
| `491_6937` | 491869, 6937036, `le-havre-rouen` km 2,7 | 0 m | 10,5 m |
| `491_6937` | 491858, 6937086, `le-havre-rouen` km 2,7 | 0 m | 6,5 m |
| `491_6937` | 491860, 6937086, `le-havre-rouen` km 2,7 | 0 m | 6,5 m |
| `491_6937` | 491861, 6937079, `le-havre-rouen` km 2,7 | 0 m | 6 m |
| `491_6937` | 491861, 6937083, `le-havre-rouen` km 2,7 | 0 m | 8 m |
| `491_6937` | 491866, 6937058, `le-havre-rouen` km 2,7 | 0 m | 5,5 m |
| `491_6937` | 491863, 6937087, `le-havre-rouen` km 2,7 | 0 m | 6,5 m |
| `491_6937` | 491869, 6937083, `le-havre-rouen` km 2,7 | 0 m | 8 m |
| `491_6937` | 491884, 6937036, `le-havre-rouen` km 2,7 | 0 m | 18 m |
| `491_6937` | 491890, 6937049, `le-havre-rouen` km 2,7 | 0 m | 15 m |
| `491_6937` | 491884, 6937057, `le-havre-rouen` km 2,7 | 0 m | 9 m |
| `491_6937` | 491882, 6937092, `le-havre-rouen` km 2,7 | 0 m | 13,5 m |
| `502_6933` | 502981, 6933720, `le-havre-rouen` km 16,4 | 0 m | 6,5 m |
| `503_6933` | 503033, 6933696, un bâtiment d’activité, `le-havre-rouen` km 16,5 | 0 m | 18,5 m |
| `502_6933` | 502650, 6933423, un bâtiment d’activité, `le-havre-rouen` km 17 | 0 m | 13,5 m |
| `533_6938` | 533217, 6938180, un château, `le-havre-rouen` km 64,2 | 2 m | 11,5 m |
| `535_6938` | 535857, 6938471, `le-havre-rouen` km 66,9 | 0 m | 14 m |
| `535_6938` | 535905, 6938464, `le-havre-rouen` km 66,9 | 0 m | 15 m |
| `535_6938` | 535933, 6938460, `le-havre-rouen` km 66,9 | 0 m | 15 m |
| `558_6927` | 558724, 6927678, un bâtiment d’activité, `le-havre-rouen` km 110,5 | 0 m | 4,5 m |
| `558_6927` | 558726, 6927698, un bâtiment d’activité, `le-havre-rouen` km 110,5 | 0 m | 4,5 m |
| `558_6927` | 558726, 6927730, un bâtiment d’activité, `le-havre-rouen` km 110,5 | 0 m | 5 m |
| `558_6927` | 558734, 6927769, un bâtiment d’activité, `le-havre-rouen` km 110,5 | 0 m | 4,5 m |
| `558_6927` | 558717, 6927783, un bâtiment d’activité, `le-havre-rouen` km 110,5 | 0 m | 7,5 m |
| `558_6927` | 558779, 6927754, un bâtiment d’activité, `le-havre-rouen` km 110,6 | 0 m | 8 m |
| `558_6927` | 558795, 6927724, un bâtiment d’activité, `le-havre-rouen` km 110,6 | 0 m | 30 m |
| `491_6771` | 491170, 6771362, la cathédrale du Mans : la nef, le transept et le chœur, `le-mans-tours` km 0,1 | 0 m | 36 m |
| `491_6771` | 491134, 6771345, la tour de la cathédrale du Mans, `le-mans-tours` km 0,1 | 0 m | 51 m |
| `695_7050` | 695320, 7050668, `lille-amiens` km 15,6 | 0 m | 11 m |
| `691_7037` | 691123, 7037183, une église, `lille-amiens` km 37,1 | 0,5 m | 14 m |
| `688_7036` | 688169, 7036716, `lille-amiens` km 40,2 | 0 m | 17,5 m |
| `686_7035` | 686160, 7035410, un bâtiment d’activité, `lille-amiens` km 43,7 | 0 m | 12,5 m |
| `683_7035` | 683707, 7035524, `lille-amiens` km 46,4 | 0 m | 11 m |
| `683_7022` | 683429, 7022235, `lille-amiens` km 72,3 | 0 m | 13,5 m |
| `683_7022` | 683428, 7022252, `lille-amiens` km 72,3 | 0 m | 9 m |
| `683_7022` | 683437, 7022239, `lille-amiens` km 72,3 | 0 m | 11,5 m |
| `683_7022` | 683794, 7022117, `lille-amiens` km 72,6 | 0 m | 12,5 m |
| `649_6977` | 649852, 6977479, une chapelle, `lille-amiens` km 153,6 | 0 m | 10,5 m |
| `841_6517` | 841760, 6517310, `lyon-valensole` km 1,7 | 0 m | 33,5 m |
| `842_6515` | 842363, 6515966, `lyon-valensole` km 3,2 | 0 m | 25,5 m |
| `842_6515` | 842369, 6515921, `lyon-valensole` km 3,3 | 0 m | 9 m |
| `844_6442` | 844170, 6442682, un château, `lyon-valensole` km 79 | 2 m | 11,5 m |
| `891_6246` | 891898, 6246179, `marseille-manosque` km 1,9 | 3 m | 23,5 m |
| `892_6246` | 892050, 6246244, un bâtiment d’activité, `marseille-manosque` km 1,9 | 3 m | 14 m |
| `892_6246` | 892066, 6246253, un bâtiment d’activité, `marseille-manosque` km 1,9 | 1,5 m | 12,5 m |
| `892_6246` | 892056, 6246249, un bâtiment d’activité, `marseille-manosque` km 1,9 | 2,5 m | 12,5 m |
| `892_6246` | 892043, 6246247, un bâtiment d’activité, `marseille-manosque` km 1,9 | 3 m | 14 m |
| `932_6895` | 932059, 6895830, une chapelle, `metz-nancy` km 0,2 | 0 m | 16,5 m |
| `927_6894` | 927085, 6894113, `metz-nancy` km 6,2 | 0 m | 10 m |
| `772_6280` | 772571, 6280273, `montpellier-avignon` km 2,4 | 0 m | 17,5 m |
| `772_6280` | 772579, 6280264, `montpellier-avignon` km 2,4 | 0 m | 14 m |
| `772_6280` | 772560, 6280277, `montpellier-avignon` km 2,4 | 0 m | 16 m |
| `772_6280` | 772578, 6280280, `montpellier-avignon` km 2,4 | 0 m | 17 m |
| `772_6280` | 772589, 6280281, `montpellier-avignon` km 2,4 | 0 m | 15 m |
| `783_6554` | 783725, 6554442, un bâtiment d’activité, `moulins-roanne` km 124,7 | 0 m | 12 m |
| `354_6688` | 354668, 6688188, `nantes-angers` km 1,6 | 0 m | 15,5 m |
| `354_6688` | 354631, 6688172, `nantes-angers` km 1,6 | 0 m | 15,5 m |
| `354_6688` | 354379, 6688154, `nantes-angers` km 2,3 | 0 m | 17,5 m |
| `354_6688` | 354394, 6688152, `nantes-angers` km 2,4 | 0 m | 36,5 m |
| `354_6688` | 354372, 6688110, `nantes-angers` km 2,4 | 0 m | 20,5 m |
| `354_6688` | 354392, 6688113, `nantes-angers` km 2,4 | 0 m | 14,5 m |
| `354_6688` | 354630, 6688153, `nantes-angers` km 2,7 | 0 m | 18,5 m |
| `354_6688` | 354659, 6688139, `nantes-angers` km 2,8 | 0 m | 17,5 m |
| `354_6688` | 354680, 6688153, `nantes-angers` km 2,8 | 0 m | 38,5 m |
| `354_6688` | 354681, 6688140, `nantes-angers` km 2,8 | 0 m | 14,5 m |
| `754_6256` | 754659, 6256845, `narbonne-montpellier` km 94,4 | 0 m | 13,5 m |
| `772_6277` | 772345, 6277954, `narbonne-montpellier` km 129,4 | 0 m | 27 m |
| `655_6667` | 655890, 6667666, `orleans-bourges` km 146,8 | 0 m | 19,5 m |
| `654_6859` | 654058, 6859650, `paris-sens` km 2,7 | 2 m | 24 m |
| `654_6858` | 654724, 6858599, `paris-sens` km 4,2 | 0 m | 45,5 m |
| `656_6851` | 656829, 6851711, `paris-sens` km 12,6 | 0 m | 22 m |
| `659_6848` | 659344, 6848348, `paris-sens` km 16,9 | 0 m | 18,5 m |
| `656_6845` | 656942, 6845478, `paris-sens` km 21,3 | 0 m | 15 m |
| `661_6836` | 661001, 6836059, un bâtiment d’activité, `paris-sens` km 34,6 | 0 m | 18 m |
| `661_6836` | 661027, 6836051, `paris-sens` km 34,6 | 0 m | 8 m |
| `671_6823` | 671947, 6823769, `paris-sens` km 53 | 0 m | 6 m |
| `671_6823` | 671952, 6823784, `paris-sens` km 53 | 0 m | 6,5 m |
| `671_6823` | 671957, 6823808, `paris-sens` km 53 | 0 m | 7 m |
| `671_6823` | 671956, 6823841, `paris-sens` km 53 | 0 m | 12,5 m |
| `671_6823` | 671976, 6823769, `paris-sens` km 53 | 0 m | 6,5 m |
| `671_6823` | 671984, 6823794, `paris-sens` km 53 | 0 m | 6,5 m |
| `671_6823` | 671981, 6823860, `paris-sens` km 53 | 0 m | 15 m |
| `671_6823` | 671986, 6823810, `paris-sens` km 53 | 0 m | 6 m |
| `671_6823` | 671998, 6823827, `paris-sens` km 53,1 | 0 m | 6,5 m |
| `672_6823` | 672020, 6823848, `paris-sens` km 53,1 | 0 m | 6,5 m |
| `672_6823` | 672033, 6823873, `paris-sens` km 53,1 | 0 m | 6 m |
| `674_6825` | 674467, 6825584, `paris-sens` km 56,1 | 0 m | 14,5 m |
| `675_6826` | 675306, 6826736, `paris-sens` km 57,6 | 0 m | 11 m |
| `675_6827` | 675463, 6827099, `paris-sens` km 58 | 0 m | 14 m |
| `680_6813` | 680272, 6813277, `paris-sens` km 82,3 | 0 m | 13 m |
| `680_6813` | 680224, 6813256, `paris-sens` km 82,4 | 0 m | 15,5 m |
| `699_6208` | 699253, 6208483, une église, `perpignan-narbonne` km 54,2 | 2,5 m | 13 m |
| `775_6906` | 775544, 6906328, une chapelle, `reims-troyes` km 0,3 | 0 m | 15,5 m |
| `775_6906` | 775509, 6906134, une chapelle, `reims-troyes` km 0,5 | 0 m | 18 m |
| `775_6905` | 775746, 6905850, une chapelle, `reims-troyes` km 0,8 | 0 m | 14 m |
| `775_6905` | 775747, 6905838, `reims-troyes` km 0,8 | 0 m | 9 m |
| `775_6905` | 775758, 6905681, une chapelle, `reims-troyes` km 1 | 0 m | 12 m |
| `778_6903` | 778901, 6903763, un bâtiment d’activité, `reims-troyes` km 4,8 | 2,5 m | 13 m |
| `629_6870` | 629426, 6870481, `rouen-paris` km 140,4 | 0 m | 14 m |
| `629_6870` | 629720, 6870626, `rouen-paris` km 140,7 | 0 m | 14,5 m |
| `630_6870` | 630235, 6870405, `rouen-paris` km 141,2 | 0 m | 16,5 m |
| `630_6870` | 630301, 6870361, `rouen-paris` km 141,3 | 0 m | 9,5 m |
| `634_6863` | 634803, 6863756, `rouen-paris` km 151,8 | 0 m | 14 m |
| `634_6862` | 634814, 6862722, `rouen-paris` km 153,1 | 0 m | 11 m |
| `634_6862` | 634832, 6862754, `rouen-paris` km 153,1 | 0 m | 12 m |
| `639_6864` | 639493, 6864606, `rouen-paris` km 158,9 | 0 m | 17,5 m |
| `639_6864` | 639911, 6864002, `rouen-paris` km 159 | 3 m | 15 m |
| `639_6863` | 639942, 6863877, `rouen-paris` km 159 | 0 m | 7 m |
| `639_6864` | 639942, 6864846, `rouen-paris` km 159,2 | 0 m | 19,5 m |
| `640_6863` | 640007, 6863977, `rouen-paris` km 159,3 | 0 m | 18 m |
| `640_6863` | 640013, 6863930, `rouen-paris` km 159,4 | 0 m | 18 m |
| `640_6863` | 640016, 6863849, `rouen-paris` km 159,4 | 0 m | 19,5 m |
| `640_6863` | 640020, 6863903, `rouen-paris` km 159,4 | 0 m | 19 m |
| `640_6863` | 640051, 6863867, `rouen-paris` km 159,4 | 0 m | 18 m |
| `640_6863` | 640024, 6863808, `rouen-paris` km 159,4 | 0 m | 15,5 m |
| `640_6863` | 640070, 6863833, `rouen-paris` km 159,4 | 0 m | 19 m |
| `640_6864` | 640445, 6864260, `rouen-paris` km 159,6 | 0 m | 14 m |
| `641_6863` | 641022, 6863984, `rouen-paris` km 160,3 | 0 m | 11,5 m |
| `641_6863` | 641078, 6863942, `rouen-paris` km 160,4 | 0 m | 21 m |
| `641_6863` | 641114, 6863748, `rouen-paris` km 160,4 | 0 m | 19 m |
| `641_6863` | 641143, 6863725, `rouen-paris` km 160,4 | 0 m | 19,5 m |
| `641_6863` | 641130, 6863778, `rouen-paris` km 160,4 | 0 m | 19,5 m |
| `641_6863` | 641105, 6863930, `rouen-paris` km 160,4 | 0 m | 21,5 m |
| `641_6863` | 641174, 6863747, `rouen-paris` km 160,4 | 0 m | 19,5 m |
| `641_6863` | 641150, 6863817, `rouen-paris` km 160,4 | 0 m | 19,5 m |
| `641_6863` | 641137, 6863925, `rouen-paris` km 160,5 | 0 m | 21,5 m |
| `641_6863` | 641113, 6863989, `rouen-paris` km 160,5 | 0 m | 18,5 m |
| `641_6863` | 641178, 6863840, `rouen-paris` km 160,5 | 0 m | 21 m |
| `641_6863` | 641221, 6863721, `rouen-paris` km 160,5 | 0 m | 20 m |
| `641_6863` | 641167, 6863982, `rouen-paris` km 160,5 | 0 m | 20,5 m |
| `641_6863` | 641245, 6863684, `rouen-paris` km 160,5 | 0 m | 6,5 m |
| `641_6863` | 641188, 6863899, `rouen-paris` km 160,5 | 0 m | 22 m |
| `641_6863` | 641205, 6863816, `rouen-paris` km 160,5 | 0 m | 18,5 m |
| `641_6863` | 641193, 6863909, `rouen-paris` km 160,5 | 0 m | 6 m |
| `641_6864` | 641132, 6864039, `rouen-paris` km 160,5 | 0 m | 16 m |
| `641_6864` | 641149, 6864068, `rouen-paris` km 160,5 | 0 m | 15,5 m |
| `641_6863` | 641226, 6863878, `rouen-paris` km 160,5 | 0 m | 21,5 m |
| `641_6863` | 641272, 6863802, `rouen-paris` km 160,5 | 0 m | 17,5 m |
| `641_6864` | 641197, 6864031, `rouen-paris` km 160,5 | 0 m | 17,5 m |
| `641_6863` | 641219, 6863958, `rouen-paris` km 160,5 | 0 m | 19,5 m |
| `641_6863` | 641287, 6863732, `rouen-paris` km 160,5 | 0 m | 13,5 m |
| `641_6863` | 641241, 6863892, `rouen-paris` km 160,5 | 0 m | 5,5 m |
| `641_6863` | 641208, 6863928, `rouen-paris` km 160,6 | 0 m | 21,5 m |
| `641_6863` | 641246, 6863913, `rouen-paris` km 160,6 | 0 m | 21,5 m |
| `641_6863` | 641228, 6863939, `rouen-paris` km 160,6 | 0 m | 6 m |
| `641_6863` | 641241, 6863963, `rouen-paris` km 160,6 | 0 m | 6,5 m |
| `641_6863` | 641262, 6863944, `rouen-paris` km 160,6 | 0 m | 21 m |
| `641_6863` | 641322, 6863790, `rouen-paris` km 160,6 | 0 m | 17,5 m |
| `641_6864` | 641212, 6864087, `rouen-paris` km 160,6 | 0 m | 20 m |
| `641_6864` | 641221, 6864124, `rouen-paris` km 160,6 | 0 m | 20 m |
| `641_6864` | 641298, 6864074, `rouen-paris` km 160,7 | 0 m | 24 m |
| `641_6864` | 641356, 6864053, `rouen-paris` km 160,7 | 0 m | 22 m |
| `643_6863` | 643220, 6863800, `rouen-paris` km 162,7 | 0 m | 17,5 m |
| `643_6863` | 643248, 6863626, `rouen-paris` km 162,8 | 0 m | 15,5 m |
| `643_6863` | 643266, 6863623, `rouen-paris` km 162,8 | 0 m | 17 m |
| `643_6864` | 643506, 6864043, `rouen-paris` km 162,9 | 0 m | 16,5 m |
| `643_6864` | 643594, 6864019, `rouen-paris` km 163 | 0 m | 25 m |
| `643_6864` | 643627, 6864044, `rouen-paris` km 163 | 0 m | 22,5 m |
| `643_6863` | 643587, 6863842, `rouen-paris` km 163 | 0 m | 13,5 m |
| `643_6863` | 643694, 6863867, `rouen-paris` km 163,1 | 0 m | 23,5 m |
| `648_6864` | 648939, 6864197, `rouen-paris` km 169,5 | 0 m | 22 m |
| `648_6864` | 648990, 6864197, `rouen-paris` km 169,5 | 0 m | 18,5 m |
| `650_6863` | 650011, 6863982, `rouen-paris` km 170,8 | 0 m | 28 m |
| `650_6863` | 650033, 6863988, `rouen-paris` km 170,9 | 0 m | 23,5 m |
| `650_6863` | 650038, 6863998, `rouen-paris` km 170,9 | 0 m | 23 m |
| `650_6863` | 650048, 6863979, `rouen-paris` km 170,9 | 0 m | 19,5 m |
| `650_6863` | 650061, 6863975, `rouen-paris` km 170,9 | 0 m | 6,5 m |
| `650_6863` | 650142, 6863889, `rouen-paris` km 171 | 0 m | 25 m |
| `650_6863` | 650201, 6863806, `rouen-paris` km 171,1 | 0 m | 24,5 m |
| `650_6863` | 650659, 6863366, `rouen-paris` km 172 | 0 m | 16,5 m |
| `650_6863` | 650693, 6863365, `rouen-paris` km 172 | 0 m | 12 m |
| `650_6863` | 650721, 6863297, `rouen-paris` km 172,1 | 0 m | 15,5 m |
| `650_6863` | 650742, 6863283, `rouen-paris` km 172,1 | 0 m | 23,5 m |
| `1050_6841` | 1050673, 6841240, `strasbourg-mulhouse` km 0,2 | 0 m | 32,5 m |
| `1050_6841` | 1050682, 6841233, `strasbourg-mulhouse` km 0,2 | 0 m | 7 m |
| `1046_6840` | 1046961, 6840663, `strasbourg-mulhouse` km 4,1 | 0 m | 14 m |
| `1026_6749` | 1026093, 6749151, `strasbourg-mulhouse` km 152,6 | 0 m | 10,5 m |
| `779_6799` | 779950, 6799671, `troyes-auxerre` km 1,1 | 0 m | 11 m |
| `780_6799` | 780024, 6799640, `troyes-auxerre` km 1,2 | 0 m | 8,5 m |
| `782_6792` | 782098, 6792064, un bâtiment d’activité, `troyes-auxerre` km 9,5 | 2 m | 12,5 m |
| `769_6772` | 769767, 6772099, `troyes-auxerre` km 38,3 | 0 m | 10 m |

De même, le 2026-12-30, sur `rennes-angers` et `caen-le-mans` : la BD TOPO donne à ces bâtiments au moins 7 m de trop. Chacun prend la hauteur médiane du toit au LiDAR HD, comptée depuis le sol moyen
du bâtiment et arrondie au demi-mètre.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `454_6903` | 454764, 6903765, `caen-le-mans` km 0 | 18 m | 8 m |
| `489_6774` | 489924, 6774705, `caen-le-mans` km 208 | 14 m | 2,5 m |
| `490_6772` | 490993, 6772282, `caen-le-mans` km 210,6 | 11,5 m | 2,5 m |
| `386_6788` | 386962, 6788731, `rennes-angers` km 39,3 | 13,5 m | 3 m |
| `432_6715` | 432084, 6715478, `rennes-angers` km 172,1 | 14 m | 4,5 m |
| `431_6714` | 431559, 6714259, `rennes-angers` km 173,6 | 21,5 m | 4 m |
| `431_6714` | 431604, 6714274, `rennes-angers` km 173,6 | 23,5 m | 16 m |

À l'inverse, le même jour, des voisins mitoyens restés au ras du sol contre un immeuble relevé plus haut. Ils prennent la hauteur médiane du LiDAR HD, comptée de la même façon. Celle des bâtiments
en 654224, 6865798 et en 653330, 6864658 mélange l'immeuble et sa cour : leur contour déborde du toit d'environ un tiers.

| Carreau corrigé | Bâtiment (Lambert-93) | Avant | Après |
|---|---|---|---|
| `654_6865` | 654224, 6865798, `amiens-paris` km 171 | 0 m | 31 m |
| `654_6865` | 654213, 6865786, `amiens-paris` km 171 | 0 m | 23,5 m |
| `653_6864` | 653384, 6864724, `amiens-paris` km 172,2 | 2 m | 13 m |
| `653_6864` | 653373, 6864738, `amiens-paris` km 172,2 | 2 m | 12,5 m |
| `653_6864` | 653364, 6864718, `amiens-paris` km 172,2 | 4 m | 15 m |
| `653_6864` | 653330, 6864658, `amiens-paris` km 172,3 | 3 m | 17,5 m |
| `1046_6840` | 1046903, 6840657, `strasbourg-mulhouse` km 4,2 | 0 m | 14,5 m |
