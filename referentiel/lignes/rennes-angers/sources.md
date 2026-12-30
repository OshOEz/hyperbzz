# Sources de `rennes-angers`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `rennes` et `angers` de `noeuds.json`.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 563 carreaux.
- **RGE ALTI**, par département : 35, le 2022-12-16 (236 carreaux) ; 53, le 2023-01-12 (185) ; 49, le 2023-01-12 (152). Dix carreaux portent deux départements.
- **MNH LiDAR HD** : le 2025-01-23 (125 carreaux), le 2025-07-22 (30), le 2024-12-20 (276), le 2025-01-06 (23) et le 2025-06-13 (109).
- **MNS corrélé**, que le service ne date pas : il comble les manques du LiDAR HD dans 14 carreaux, autour des prés et des bras de la Sarthe, des km 159,5 à 160,4 et 162,9 à 167,3, jusqu'à un kilomètre de part et
  d'autre de la ligne, et dans le carreau `430_6713`, à Angers. Il ne sert nulle part sous la ligne même.
- **Relief lointain**, RGE ALTI. En plus des trois départements ci-dessus : 22, le 2022-10-14 ; 56, le 2022-12-15 ; 44, le 2022-12-20 ; 50, le 2022-12-21 ; 61 et 72, le 2023-01-12 ; 37, le 2023-07-20 ; 79, 85 et 86, le
  2023-08-11.

## Carreaux

563 carreaux, dont 552 faits pour cette route. Les onze autres, à Angers, étaient déjà dans `dev` : `430_6713` à `430_6715`, `431_6713` à `431_6715`, `432_6713` à `432_6715`, `433_6713` et `433_6714`. 103 carrés lointains, dont 45
faits pour elle et 58 déjà dans `dev`.

## Corrections

Une, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Le carreau de l'ouest prend celle de son voisin, pour que les bords
se joignent, comme dans `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `390_6777` | bord est, 790 m au sud du coin nord-est | 97,5 m | 97,4 m |

La fabrique n'a annoncé aucun mètre de la ligne sans hauteur connue.

## Ce que ces sources ont de douteux

- **Neuf bâtiments** à moins de 300 m de la ligne, sur 24 413, sont donnés par la BD TOPO plus de 8 m plus haut que ce que le LiDAR HD y voit. Six sont petits, moins de 65 m² : aux km 0, 0,8, 39,3 (13,5 m contre 3,7), 115,3, 131 et
  173,7. Trois sont grands, tous à Angers : 791 m² au km 172,1 (14 m contre 11,2 au plus), 1 155 m² au km 173,6 (21,5 m contre 9,9 au plus) et 130 m² au km 173,3 (10 m, sol nu au LiDAR).
- **Trois en sont corrigés** le 2026-12-30, ceux des km 39,3, 172,1 et 173,6, avec l'immeuble qui touche le dernier : tableau dans `referentiel/SOURCES.md`. Les six autres restent. Aux km 115,3, 131 et 173,3, le LiDAR voit le sol sur une
  part ou sur la totalité du contour ; la BD TOPO dit ceux des km 131 et 173,3 construits en 1800 et en 1982, donc plutôt démolis que trop récents. Aux km 0, 0,8 et 173,7, ils font moins de 20 m², trop peu pour une mesure sûre.
- **Quatre autres bâtiments**, trop hauts de 5 à 9 m, sont corrigés le même jour : aux km 0,2 (13 m, ramenés à 4 : une cour couverte entre des immeubles), 38,7 (une maison et son annexe, 11,5 et 13 m, ramenés à 6,5 et 5,5) et 114,7
  (une salle de sport de 1 300 m² sous la ligne, 12 m, ramenés à 4,5). Deux restent, sans mesure sûre : au km 38,7, 12 m, le LiDAR ne voit que 2 m presque partout, sur un talus ; au km 115,6, 12,5 m, une annexe de 16 m² contre une haie.
- **Une carrière à ciel ouvert** à Chenillé-Changé (km 133,2), à 500 m de la ligne : le RGE ALTI y descend à 12,6 m sous le niveau de la mer. La photo aérienne montre la fosse : ce n'est pas un trou des données.
