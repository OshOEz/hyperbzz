# Sources de `tours-bourges`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir `referentiel/SOURCES.md`. Toutes viennent
de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `tours` et `bourges` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route traverse l'Indre-et-Loire (37), l'Indre (36), le Loir-et-Cher (41), puis le Cher (18).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 676 carreaux.
- **RGE ALTI**, par département : 37, le 2023-07-20 (340 carreaux) ; 36, le 2022-12-16 (129) ; 41, le 2019-12-16 (73) ; 18, le 2023-01-03 (158). Les carreaux à cheval sur une limite citent les deux.
- **MNH LiDAR HD** : le 2024-12-03 (132 carreaux), le 2024-12-20 (421), le 2025-06-12 (81) et le 2025-06-20 (42).
- **MNS corrélé**, édition non datée par le service, dans un seul carreau : voir plus bas.
- **Relief lointain**, RGE ALTI. En plus du 37, du 36, du 41 et du 18 : 03, le 2023-08-10 ; 45, le 2023-01-03 ; 49 et 72, le 2023-01-12 ; 58, le 2023-08-01 ; 86, le 2023-08-11.

## Les trous du LiDAR HD

Un seul carreau, `633_6678`, au sud-est de Vierzon : là où le MNH LiDAR HD est vide, la hauteur des arbres et des toits vient du MNS corrélé. Le carreau est à 337 m de la ligne au plus près, au km 180,7 : la
hauteur de vol n'en dépend pas. Aucun carreau n'a plus de 1 % de sa surface sans hauteur : c'est le seuil à partir duquel la fabrique le dit.

## Carreaux

676 carreaux, dont 653 nouveaux, et 114 carrés lointains, dont 15 nouveaux. Les 23 autres carreaux, 9 à Tours et 14 à Bourges, et les 99 autres carrés lointains étaient déjà dans `dev`, inchangés.

## Corrections

Aucune à la main : tous les bords se joignent. La fabrique n'a annoncé aucun trou du relief.
