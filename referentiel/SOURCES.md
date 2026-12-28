# Sources du référentiel

À garder avec les fichiers de ce dossier.

```text
Référentiel Hyperbzz, CC BY 4.0. Données dérivées et simplifiées à partir de :
- RGE ALTI®, IGN — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RGE-ALTI
- MNH LiDAR HD, IGN — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNH-LIDAR-HD
- BD TOPO®, IGN, édition du 2026-09-15 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO
- ADMIN EXPRESS COG, IGN, édition 2026 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ADMIN-EXPRESS
- RPG 2025, ASP et IGN, publié le 2026-09-29 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RPG
Licence Ouverte / Open Licence 2.0 (Etalab). L'IGN et l'ASP ne cautionnent pas ce projet.
```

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

## `lignes/lyon-valensole/`

Données téléchargées le 2026-12-26 par `python3 fabrique/make.py ligne lyon-valensole`.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : les villes, puis un point tous les 1,5 km environ, au plus bas des vallées | RGE ALTI ; chefs-lieux d'ADMIN EXPRESS |
| `ligne.json` | Un point tous les 100 m : position, cap, altitude de vol | RGE ALTI, MNH LiDAR HD |
| `lieux.json` | Communes, eau, dénivelé par kilomètre, bâtiments hauts ou remarquables | ADMIN EXPRESS, BD TOPO, RGE ALTI |
| `carreaux.json` | La liste des carreaux qui existent le long de la ligne et sur le plateau, avec l'empreinte de chaque fichier | Aucune |
| `plateau.json` | Le terrain du vol libre : son centre et sa taille, et la Sortie, au bout de la ligne, tournée vers la parcelle de lavande la plus proche. `heading` depuis le nord géographique. Fait par `make.py plateau` | `ligne.json` ; RPG |
| `emplacements.json` | Où un objet peut attendre l'abeille : un toit, un arbre isolé ou une berge, tiré des carreaux par `make.py carreaux` | BD TOPO, MNH LiDAR HD, RGE ALTI |
| `relief.json` | Les courbes de niveau de la carte du jeu, à moins de 48 km de la ligne : l'altitude, un point en hectomètres Lambert-93, puis des écarts. Tiré de `lointain/` par `make.py relief`, sans téléchargement : une moyenne par kilomètre, sept altitudes de 200 à 2 400 m, les courbes de moins de 8 km écartées (choix de l'agent) | RGE ALTI |
| `villages.json` | Les villages abeilles, inventés pour Hyperbzz, posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |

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
  berge est à 2 m du bord, au sec, le long d'une surface d'eau permanente.

## `carreaux/` et `lointain/`

Données téléchargées le 2026-12-26 par `python3 fabrique/make.py carreaux lyon-valensole` : 1 028 carreaux, tous ceux à
moins de 1 km de la ligne, et 179 carrés lointains, à moins de 48 km.

Le plateau, où elle vole librement, fait 5 × 5 carreaux autour du bout de la ligne : 12 existaient, 13 ont été ajoutés le
2026-12-27 par `python3 fabrique/make.py plateau lyon-valensole` (0,6 Mo). Aucun trou de LiDAR dans les 25. Pour ces 13 :
RGE ALTI, 04, le 2024-02-02 ; MNH LiDAR HD, le 2025-04-02 ; BD TOPO et RPG, comme ci-dessous.

Chaque fichier porte ses sources et leurs dates : le RGE ALTI par département, le LiDAR HD par dalle de
1 km. Le format est décrit en tête de `fabrique/tile.py` et de `fabrique/far.py`.

Éditions :

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29 ;
- **RGE ALTI**, par département. Carreaux et lointain : 13, le 2022-12-16 ; 69, le 2023-07-28 ; 07, 26, 38 et 84, le
  2024-01-15 ; 04 et 83, le 2024-02-02. Lointain seul : 43, le 2022-12-16 ; 01, le 2023-08-08 ; 71, le 2023-08-10 ; 05, 30
  et 42, le 2024-01-15 ;
- **MNH LiDAR HD**, par dalle : du 2024-10-24 au 2026-03-27.

| Dossier | Contenu | Sources |
|---|---|---|
| `carreaux/<x>_<y>.json` | 1 km × 1 km : relief, bâti, eau, cultures, bois, haies, routes, arbres isolés | RGE ALTI, BD TOPO, RPG, MNH LiDAR HD |
| `lointain/<x>_<y>.json` | 16 km × 16 km : relief seul, une altitude tous les 250 m | RGE ALTI |

`x` et `y` sont les kilomètres Lambert-93 du coin sud-ouest.

Transformations :

- découpe au bord du carreau, sauf les bâtiments : chacun appartient au carreau qui contient son milieu ;
- positions arrondies à 0,5 m, tracés simplifiés ; altitudes à 0,1 m (1 m au lointain) ;
- relief au pas de 10 m, ou de 5 m là où le pas de 10 m se trompe de plus de 5 m ;
- `axis`, l'axe des rangs d'une parcelle : le sens de la bande la plus étroite qui contient la parcelle
  entière. Il vient de son contour, pas de la photo : les vrais rangs n'ont pas été mesurés ;
- arbres repérés dans le modèle de hauteur (plus de 3 m) : listés un par un hors des bois et des haies,
  comptés dedans ;
- en mer, le relief lointain est à 0 m.

**Trous du LiDAR HD.** Le modèle de hauteur est vide par endroits : aucun arbre n'y est connu, et les bois et les haies y ont
zéro arbre. Le carreau `837_6361` est vide en entier, `837_6360` presque, `837_6362` aux quatre cinquièmes. Il en manque de 3
à 27 % dans douze autres : `837_6359`, `838_6360` à `838_6362`, `838_6393`, `838_6394`, `839_6393`, `839_6394`, `847_6338`,
`920_6293`, `920_6294` et `921_6294`.

**Une correction faite à la main est gardée** : `make.py` ne refait jamais un carreau présent, sauf avec
`--refaire`. Après une correction, relance-le : il contrôle les carreaux et met à jour `carreaux.json`.

Corrections faites à la main, le 2026-12-26 : pour quatre points partagés par deux carreaux, le service de l'IGN donne une
altitude différente d'une requête à l'autre. Le carreau de l'ouest ou du sud prend celle de son voisin, pour que les bords se
joignent.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `861_6308` | bord nord, 960 m à l'est du coin | 61,1 m | 63,6 m |
| `896_6293` | bord est, 990 m au sud du coin nord-est | 206,9 m | 206,5 m |
| `905_6288` | bord est, 60 m au sud du coin nord-est | 206,0 m | 205,9 m |
| `924_6308` | bord est, 580 m au sud du coin nord-est | 447,7 m | 448,1 m |
