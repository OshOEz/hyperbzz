# Sources de `nancy-dijon`

Données téléchargées les 2026-12-28 et 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau et les lacs suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `nancy` et `dijon` de `noeuds.json`, recopiés tels quels. La commune citée pour chaque village est celle dont le contour, dans
ADMIN EXPRESS, contient la gare.

## Éditions et dates

La route traverse la Meurthe-et-Moselle (54), les Vosges (88), la Haute-Marne (52), puis la Côte-d'Or (21), et touche la Haute-Saône (70).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 855 carreaux.
- **RGE ALTI**, par département : 54, le 2021-09-24 (206 carreaux) ; 88, le 2021-09-24 (171) ; 52, le 2019-02-19 (330) ; 21, le 2023-08-08 (165) ; 70, le 2020-09-18 (10).
  Les carreaux à cheval sur une limite citent deux départements.
- **MNH LiDAR HD** : le 2024-12-16 (70 carreaux), le 2024-12-20 (325), le 2025-01-29 (21), le 2025-02-18 (4), le 2025-09-11 (271) et le 2026-09-16 (164).
- **MNS corrélé**, édition non datée par le service : il comble le LiDAR HD dans une partie de trois carreaux, au-dessus de deux lacs.

| Km | Où | Carreaux |
|---|---|---|
| 205,9 à 207,1 | Le lac de Villegusien | `872_6740`, `873_6740` |
| À côté de la ligne, vers le km 181,5 | Le lac de la Liez | `879_6755` |

- **Sans aucune hauteur d'arbres**, ni LiDAR HD ni MNS corrélé : nulle part.
- **Relief lointain**, RGE ALTI. En plus du 54, du 88, du 52, du 21 et du 70 : 55, le 2018-12-07 ; 51, le 2019-10-14 ; 25, le 2021-01-13 ; 57, le 2021-09-24 ; 67, le 2021-11-02 ;
  10, le 2021-11-04 ; 39, le 2023-08-08 ; 71, le 2023-08-10.

## Carreaux

855 carreaux, dont 847 nouveaux, et 134 carrés lointains, dont 61 nouveaux. Les 8 autres carreaux et les 73 autres carrés lointains sont ceux de lignes déjà dans `dev`,
inchangés : les 8 carreaux sont ceux de `dijon-chalon`, autour de l'arrivée.

## Corrections

Une altitude est corrigée à la main, le 2026-12-29 : l'IGN en a rendu deux pour un même point, au bord commun de deux carreaux. Le carreau de la route prend la valeur de son voisin
du nord, `879_6720`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `879_6719` | bord nord, 340 m à l'est du coin | 244,6 m | 244,5 m |

La fabrique n'a annoncé aucun trou du relief.
