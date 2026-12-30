# Sources de `orleans-bourges`

Données téléchargées le 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs orleans-bourges` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `orleans` et `bourges` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans le Loiret (45) jusqu'au km 76 environ, puis dans le Cher (18) à partir du km 78.

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 488 carreaux.
- **RGE ALTI** : 45, le 2023-01-03, dans 247 carreaux ; 18, le 2023-01-03, dans 247. Un carreau à cheval cite les deux départements.
- **MNH LiDAR HD**, par dalle, sous la ligne : le 2024-12-20 du km 0 au km 24,8 et du km 61,5 au km 128 ; le 2026-04-20 du km 24,9 au km 61,4 ; le 2025-06-12 du km 128,1 à Bourges. En carreaux : 292, 114 et 82.
- **Relief lointain**, RGE ALTI : 78, le 2019-12-09 ; 41, le 2019-12-16 ; 28, le 2021-01-13 ; 77 et 91, le 2021-03-03 ; 89, le 2022-12-08 ; 36, le 2022-12-16 ; 18 et 45, le 2023-01-03 ; 58, le
  2023-08-01 ; 03, le 2023-08-10.

## Les trous du LiDAR HD

La fabrique a comblé des points sans hauteur par le **MNS corrélé** (édition non datée par le service) dans deux carreaux, `628_6751` et `629_6752`, tous deux sur la Loire : du km 16,7 au km 16,9 et du km 17,9 au
km 18,4. Aucun carreau ne reste sans arbre connu.

## Carreaux

488 carreaux, dont 479 nouveaux et 9 déjà apportés par `bourges-moulins`, autour de Bourges. 100 carrés lointains, dont 20 nouveaux ; les 80 autres étaient déjà dans `dev`.

## Corrections

Une, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Un des deux carreaux prend celle de son voisin, pour que les bords se joignent,
comme dans `referentiel/SOURCES.md`. Les deux carreaux sont nouveaux.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `658_6737` | bord est, 850 m au sud du coin nord | 126,3 m | 126,4 m |

La fabrique n'a annoncé aucun trou du relief.
