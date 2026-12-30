# Sources de `bordeaux-agen`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe du fleuve, du canal et des rivières, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs bordeaux-agen` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `bordeaux` et `agen` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est en Gironde (33) jusqu'au km 84,7, puis en Lot-et-Garonne (47).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 597 carreaux.
- **RGE ALTI** : 33, le 2021-04-19, dans 271 carreaux ; 47, le 2019-11-21, dans 336 (un carreau à cheval cite les deux).
- **MNH LiDAR HD**, par dalle, sous la ligne : le 2025-07-29 du km 0 au km 32,4 et du km 41,5 au km 46 ; le 2024-12-13 du km 32,5 au km 41,4 et du km 46,1 au km 87,4 ; le 2025-09-22
  du km 87,5 au km 152,5, sauf du km 118,7 au km 119,3 et du km 125,7 au km 133,1, le 2025-02-20 ; le 2025-02-20 jusqu'à Agen. En carreaux : 163, 137, 125 et 172 pour le 2024-12-13, le
  2025-02-20, le 2025-07-29 et le 2025-09-22.
- **Relief lointain**, RGE ALTI : 46, le 2019-10-17 ; 82, le 2019-10-30 ; 32 et 47, le 2019-11-21 ; 33 et 40, le 2021-04-19 ; 24, le 2022-12-16 ; 16 et 17, le 2023-07-28 ; 31, le
  2024-11-26.

## Les trous du LiDAR HD

La fabrique a comblé des points sans hauteur par le **MNS corrélé** (édition non datée par le service) dans quatre carreaux : `432_6403` et `432_6404`, du km 25,5 au km 27,3 ;
`438_6395`, du km 36,5 au km 36,8 ; `461_6387`, du km 80,6 au km 81,7. Aucun carreau ne reste sans arbre connu.

## Carreaux

597 carreaux, dont 588 nouveaux et 9 déjà apportés par `agen-toulouse`. 102 carrés lointains, dont 61 nouveaux ; les 41 autres étaient déjà dans `dev`.

## Corrections

Une, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, à 290 m de la ligne, au km 156,8, le service de l'IGN a donné deux altitudes. Le carreau du sud prend celle de
son voisin, `488_6341`, pour que les bords se joignent, comme dans `referentiel/SOURCES.md`. Les deux carreaux sont de cette route.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `488_6340` | bord nord, 140 m à l'est du coin | 80,9 m | 80,6 m |

La fabrique n'a annoncé aucun trou du relief.

Trois passages du tracé ont été déplacés, de 367 m au plus (km 89,4 à 90,4, 102,5 à 104,2 et 145,3 à 146) : la BD TOPO y garde des bois là où la photo aérienne de l'IGN et le LiDAR
montrent des champs. La donnée n'est pas changée ; la ligne passe à côté.
