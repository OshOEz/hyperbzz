# Sources de `caen-le-mans`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `caen` et `le-mans` de `noeuds.json`.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 636 carreaux.
- **RGE ALTI**, par département : 14, le 2023-01-03 (177 carreaux) ; 61, 53 et 72, le 2023-01-12 (250, 29 et 223). 41 carreaux portent plusieurs départements.
- **MNH LiDAR HD** : le 2024-12-16 (45 carreaux), le 2024-12-20 (51), le 2025-01-08 (90), le 2025-07-23 (218) et le 2026-06-17 (232).
- **Aucun trou** : le LiDAR HD couvre toute la ligne et tous ses carreaux. Le MNS corrélé ne sert nulle part.
- **Relief lointain**, RGE ALTI. En plus des quatre départements ci-dessus : 41, le 2019-12-16 ; 76, le 2020-10-20 ; 28, le 2021-01-13 ; 35, le 2022-12-16 ; 27 et 50, le 2022-12-21 ; 49, le 2023-01-12 ; 37, le 2023-07-20.

## Carreaux

636 carreaux, dont 628 faits pour cette route. Les huit autres, au Mans, étaient déjà dans `dev`, avec `le-mans-tours`, et n'ont pas été réécrits : `489_6770`, `489_6771`, `490_6770` à `490_6772`, `491_6770` à `491_6772`. 113 carrés
lointains, dont 41 faits pour elle et 72 déjà dans `dev`.

## Corrections

Une, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Le carreau du sud prend celle de son voisin du nord, pour que les bords se joignent, comme dans `referentiel/SOURCES.md`. Le point
est à 560 m de la ligne, au km 145,2.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `473_6806` | bord nord, 180 m à l'est du coin nord-ouest | 119,4 m | 119,3 m |

## Ce que ces sources ont de douteux

- **Huit petits bâtiments**, de 15 à 128 m², à moins de 300 m de la ligne, sur 19 887, sont donnés par la BD TOPO plus de 8 m plus haut que ce que le LiDAR HD y voit : aux km 0 (18 m contre 9,1 au plus), 0,4 (25,5 contre 11,7), 74,9 (10,5 contre
  7,0), 94,3 (13, sol nu au LiDAR), 208 (14 contre 3,5), 210,6 (11,5 contre 2,6), 211,5 (11,5 contre 2,3) et 211,7 (10,5 contre 5,0). Le plus proche est à 94 m.
- **Trois en sont corrigés** le 2026-12-30, ceux des km 0, 208 et 210,6 : tableau dans `referentiel/SOURCES.md`. Les cinq autres restent : aux km 74,9, 94,3, 211,5 et 211,7, le LiDAR voit le sol sur une part ou sur la totalité du contour ;
  au km 0,4, le contour couvre par moitié un toit à 3,5 m et un autre à 11 m.
- **Quatre autres bâtiments**, trop hauts de 7,5 à 8 m, sont corrigés le même jour : aux km 0,1 (17 m, ramenés à 9), 0,2 (10,5 m, ramenés à 3), 3,4 (11,5 m, ramenés à 4) et 211,7 (18,5 m, ramenés à 10,5 ; le tableau le donne sur
  `le-mans-tours`, plus proche).
