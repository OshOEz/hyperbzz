# Sources de `clermont-saint-etienne`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `clermont` et `saint-etienne` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans le Puy-de-Dôme (63), puis dans la Loire (42). Elle passe de l'un à l'autre sur les hautes chaumes du Forez.

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 491 carreaux.
- **RGE ALTI**, par département : 63, le 2021-01-22 (281 carreaux) ; 42, le 2024-01-15 (215 carreaux). Cinq carreaux, à cheval sur la limite, citent les deux.
- **MNH LiDAR HD** : le 2025-02-27 (23 carreaux), le 2025-07-24 (161), le 2025-08-06 (104) et le 2025-09-15 (203).
- **MNS corrélé**, édition non datée par le service : il comble le LiDAR HD dans une partie de sept carreaux, `762_6505`, `762_6506`, `762_6507`, `763_6507`,
  `784_6501`, `784_6502` et `798_6484`. Le long de la ligne : du km 92,4 au km 93,3, juste avant Pierre sur Haute ; du km 118,8 au km 119,9, à Savigneux ;
  du km 151,5 au km 151,8, sur le lac de Grangent. Aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 63 et du 42 : 19, le 2019-09-09 ; 23, le 2021-01-13 ; 15, le 2022-09-29 ; 43, le 2022-12-16 ; 69, le 2023-07-28 ;
  03, le 2023-08-10 ; 07, 26 et 38, le 2024-01-15.

## Carreaux

491 carreaux, dont 481 nouveaux, et 93 carrés lointains, dont 36 nouveaux. Les 10 autres carreaux et les 57 autres carrés lointains sont ceux de lignes déjà
dans `dev`, inchangés : les 10 carreaux sont ceux de `saint-etienne-vienne`, autour de Saint-Étienne.

## Corrections

Cinq altitudes ont été corrigées à la main, le 2026-12-28, dans deux carreaux.

- **`773_6502`** : pour un point partagé par deux carreaux, le service de l'IGN en a donné deux, à 0,1 m l'une de l'autre. Le carreau de
  l'ouest prend celle de son voisin, `774_6502`, pour que les bords se joignent. La règle est celle de `referentiel/SOURCES.md`.
- **`710_6511`** : un trou d'environ 25 m sur 10 m, jusqu'à 125 m trop bas, à La Roche-Blanche, juste sous la ligne (km 10,14). Il est dans la réponse de l'IGN, redemandée le
  même jour : la grille du relief et le service d'altimétrie donnent les mêmes valeurs. Chaque point prend la moyenne de ceux du dessus et du dessous. Le MNT LiDAR HD
  de l'IGN, lu pour vérifier et non repris, donne 482,6 à 482,7 m à ces quatre endroits. Les points suivants du même rang, vers l'est, sont trop hauts de 1 à 2 m sur au moins
  130 m : c'est une couture entre deux levés de l'IGN, laissée telle quelle.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `773_6502` | bord est, 540 m au sud du coin nord-est | 923,5 m | 923,4 m |
| `710_6511` | x = 710 090, y = 6 511 995 | 357,2 m | 482,3 m |
| `710_6511` | x = 710 095, y = 6 511 995 | 405,7 m | 482,5 m |
| `710_6511` | x = 710 100, y = 6 511 995 | 421,5 m | 482,5 m |
| `710_6511` | x = 710 105, y = 6 511 995 | 469,0 m | 482,6 m |

La fabrique n'a annoncé aucun trou du relief : elle ne voit que ce qui est sous -50 m. Celui de `710_6511` a été trouvé à la relecture.
