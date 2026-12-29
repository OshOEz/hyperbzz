# Sources de `auxerre-chalon`

Données téléchargées les 28 et 29 décembre 2026, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json`, `sites.json` | Villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |

Les deux bouts sont les nœuds `auxerre` et `chalon` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 710 carreaux.
- **RGE ALTI**, un carreau pouvant en citer deux : département 89, le 2022-12-08 (250 carreaux) ; 58, le 2023-08-01 (149) ; 21, le 2023-08-08 (11) ;
  71, le 2023-08-10 (360).
- **MNH LiDAR HD**, le long de la ligne : le 2025-07-03, d'Auxerre au km 18,5 ; le 2025-10-15, jusqu'au km 98 ; le 2025-10-20, du km 120 au km 222, sauf
  le 2026-07-07, du km 185,5 au km 188,7 ; le 2026-08-07 et le 2026-09-04, autour de Chalon.
- **Le LiDAR HD manque sur le plateau de Montsauche et à la source de la Cure**, du km 98 au km 120,3 : la hauteur des arbres et des toits y vient du **MNS
  corrélé**. Quelques carreaux à côté de la ligne aussi, aux km 154,9 à 156,8, 193,1 à 194,6 et 220,9 à 221,8 : 65 carreaux en tout, en entier ou en
  partie. Aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus des quatre départements ci-dessus : 77, le 2021-03-03 ; 10, le 2021-11-04 ; 18 et 45, le 2023-01-03 ; 69, le
  2023-07-28 ; 01 et 39, le 2023-08-08 ; 03, le 2023-08-10.

## Carreaux

710 carreaux, dont 687 nouveaux, et 120 carrés lointains, dont 17 nouveaux. Les 23 et 103 autres étaient déjà dans `dev` le 2026-12-29, inchangés.

## Corrections

Une, à la main, le 2026-12-29 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Le carreau de l'ouest prend celle de son voisin, pour
que les bords se joignent, comme dans `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `801_6639` | bord est, 810 m au sud du coin nord-est | 312,7 m | 312,8 m |

La fabrique n'a annoncé aucun trou du relief.
