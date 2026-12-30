# Sources de `moulins-roanne`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau et des canaux, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau et canaux suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs moulins-roanne` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `moulins` et `roanne` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans l'Allier (03) jusqu'au km 67, en longeant la Saône-et-Loire (71) à partir du km 44 ; en Saône-et-Loire du km 67 au km 111 ; puis dans la Loire (42).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 435 carreaux.
- **RGE ALTI** : 03, le 2023-08-10, dans 217 carreaux ; 71, le 2023-08-10, dans 182 ; 42, le 2024-01-15, dans 71. Un carreau à cheval cite deux départements.
- **MNH LiDAR HD**, par dalle, sous la ligne : le 2025-06-24 du km 0 au km 16,1 ; le 2025-12-23 du km 16,2 au km 79,7 et du km 81,9 au km 93,8 ; le 2026-07-07 du km 79,8 au km 81,8, à Paray ;
  le 2025-01-14 du km 93,9 à Roanne. En carreaux : 57, 241, 12 et 121, et 4 autres du 2025-02-20, à côté de la ligne.
- **Relief lointain**, RGE ALTI : 63, le 2021-01-22 ; 18, le 2023-01-03 ; 69, le 2023-07-28 ; 58, le 2023-08-01 ; 01, le 2023-08-08 ; 03 et 71, le 2023-08-10 ; 42, le 2024-01-15.

## Les trous du LiDAR HD

Aucun : la fabrique n'a rien comblé par le MNS corrélé, et ne connaît aucun carreau sans arbre. Neuf carreaux n'ont pas été relus, faute de leur fichier brut.

## Carreaux

435 carreaux, dont 418 nouveaux et 17 déjà dans `dev` : 8 venus de `bourges-moulins`, à Moulins, et 9 de `roanne-lyon`, à Roanne. 89 carrés lointains, tous déjà dans `dev`.

## Corrections

Aucune, à la main. La fabrique n'a annoncé aucun trou du relief.
