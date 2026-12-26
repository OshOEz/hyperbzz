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

## `lignes/lyon-valensole/`

Données téléchargées le 2026-12-26 par `python3 fabrique/make.py ligne lyon-valensole`.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : les villes, puis un point tous les 1,5 km environ, au plus bas des vallées | RGE ALTI ; chefs-lieux d'ADMIN EXPRESS |
| `ligne.json` | Un point tous les 100 m : position, cap, altitude de vol | RGE ALTI, MNH LiDAR HD |
| `lieux.json` | Communes, eau, dénivelé par kilomètre, bâtiments hauts ou remarquables | ADMIN EXPRESS, BD TOPO, RGE ALTI |
| `carreaux.json` | La liste des carreaux qui existent le long de la ligne, avec l'empreinte de chaque fichier | Aucune |

Éditions le long de la ligne :

- **RGE ALTI**, pas de 1 m, par département : 69, le 2023-07-28 ; 07, 26, 38 et 84, le 2024-01-15 ;
  13, le 2022-12-16 ; 04, le 2024-02-02. Ces dates sont celles des archives ; le service en ligne,
  utilisé ici, n'affiche pas la sienne.
- **MNH LiDAR HD**, par dalle de 1 km : du 2024-10-24 au 2026-03-27. Aucun trou sous la ligne.
- **ADMIN EXPRESS COG** : communes au 2026-01-01, population du recensement de 2023 (Insee).

Transformations :

- relief lu au pas de 5 m, hauteur des arbres et des toits au pas de 1 m ;
- altitude de vol : 5,5 m au moins au-dessus du point le plus haut sur 20 m de large, pente de 15 % au
  plus ;
- `heading` compté depuis le nord géographique, comme la direction du vent ;
- un cours d'eau est placé là où la ligne croise son axe, une fois par kilomètre au plus (choix de
  l'agent). Sa largeur est la classe donnée par la BD TOPO : elle range par endroits le Rhône « entre 15
  et 50 m », alors qu'il est plus large ;
- la largeur d'un plan d'eau est la longueur survolée.

## `carreaux/` et `lointain/`

Données téléchargées le 2026-12-26 par `python3 fabrique/make.py carreaux lyon-valensole --derniers 6`.
Chaque fichier porte ses sources et leurs dates : le RGE ALTI par département, le LiDAR HD par dalle de
1 km. Le format est décrit en tête de `fabrique/tile.py` et de `fabrique/far.py`.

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

**Une correction faite à la main est gardée** : `make.py` ne refait jamais un carreau présent, sauf avec
`--refaire`. Après une correction, relance-le : il contrôle les carreaux et met à jour `carreaux.json`.
