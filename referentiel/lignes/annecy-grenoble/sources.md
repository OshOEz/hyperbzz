# Sources de `annecy-grenoble`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci jusqu'à ne plus tourner de plus de 30 degrés d'un point au suivant, et des points de passage sur les lacs, aux cols et près des lieux remarquables ; à Chambéry, il passe au sud du château des ducs, hors des toits que le moteur dessine | BD TOPO |
| `fils.json` | Les cours d'eau et les lacs suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `annecy` et `grenoble` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 412 carreaux.
- **RGE ALTI**, par département : 74, le 2020-10-15, dans 112 carreaux ; 73, le 2020-10-15, dans 206 ; 38, le 2024-01-15, dans 128. 34 carreaux
  portent deux départements : les limites passent dans les Bauges, sur le plateau de Cusy et le long du Guiers.
- **MNH LiDAR HD** : le 2026-04-28, du km 0 au km 6,5 et du km 87,4 au km 93 ; le 2025-03-26, du km 6,6 au km 34,9 ; le 2025-03-07, du km 35 au
  km 87,3 et du km 93,1 au km 94,2 ; le 2025-03-25, du km 94,3 à Grenoble ; le 2024-12-19, dans 7 carreaux de côté, aucun sous la ligne.
- **Le LiDAR HD a des trous sur les deux lacs.** La hauteur des arbres y vient du **MNS corrélé**, dans 14 carreaux :
  - lac d'Annecy, du km 2,2 au km 2,8 et du km 3,2 au km 4,3 : `943_6535`, `943_6536` ;
  - lac du Bourget, du km 50,9 au km 54,9 : `924_6513`, `924_6514`, `925_6511`, `925_6512`, `925_6513` ; et, à côté de la ligne, `923_6510`,
    `923_6513` à `923_6516`, `924_6511`, `924_6512`.

  Chacun de ces carreaux garde le LiDAR HD partout où il existe. Aucun carreau n'est sans hauteur d'arbres. Pour le vol lui-même, sur 20 m de large, le
  MNS ne sert que du km 3,1 au km 3,2, du km 51,9 au km 52,0 et du km 53,9 au km 54,0.
- **Relief lointain**, RGE ALTI. En plus des 38, 73 et 74 : 01 et 39, le 2023-08-08 ; 69, le 2023-07-28 ; 05 et 26, le 2024-01-15.

## Carreaux

412 carreaux, tous nouveaux, et 83 carrés lointains, dont 53 nouveaux. Les 30 autres étaient déjà dans `dev`, inchangés.

## Corrections

Une correction faite à la main, le 2026-12-28 : pour un point partagé par deux carreaux, le service de l'IGN a donné une altitude différente d'une requête
à l'autre. Le carreau du sud prend celle de son voisin, pour que les bords se joignent.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `919_6475` | bord nord, 410 m à l'est du coin | 937,5 m | 936,0 m |

La fabrique n'a annoncé aucun trou du relief.

Une altitude de vol relevée à la main, le 2026-12-28 : les deux premiers points de `ligne.json` (s = 0 et 100 m) passent de 481,82 à 482,12 m, pour laisser 5,5 m de vide au-dessus de la cime d'un arbre, sous la première gare. À refaire si la ligne est refabriquée.
