# Sources de `sens-auxerre`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe de l'Yonne et du Serein, adouci, et des points de passage sur le plateau, dans les bois et près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json`, `sites.json` | Villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `sens` et `auxerre` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 259 carreaux.
- **RGE ALTI**, département 89, le 2022-12-08, dans les 259 carreaux : toute la route est dans l'Yonne.
- **MNH LiDAR HD** : le 2025-03-25, du km 6,3 au km 39 ; le 2025-07-03, du km 39 à Auxerre.
- **Le LiDAR HD manque autour de Sens**, du km 0 au km 6,3 : la hauteur des arbres et des toits y vient du **MNS corrélé**, dans 25 carreaux. Aucun
  carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 89 : 51, le 2019-10-14 ; 77, le 2021-03-03 ; 10, le 2021-11-04 ; 18 et 45, le 2023-01-03 ; 58, le
  2023-08-01 ; 21, le 2023-08-08.

## Carreaux

259 carreaux, dont 251 nouveaux, et 72 carrés lointains, dont 32 nouveaux. Les 8 et 40 autres étaient déjà dans `dev`, inchangés.

## Corrections

Aucune. La fabrique n'a annoncé aucun trou du relief, et tous les bords se joignent.
