# Sources de `le-mans-tours`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir `referentiel/SOURCES.md`. Toutes viennent
de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `le-mans` et `tours` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route traverse la Sarthe (72), puis l'Indre-et-Loire (37).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 378 carreaux.
- **RGE ALTI**, par département : 72, le 2023-01-12 (246 carreaux) ; 37, le 2023-07-20 (138) ; 41, le 2019-12-16, dans un seul carreau de la limite, `519_6738`. Les carreaux à cheval sur une limite
  citent les deux.
- **MNH LiDAR HD** : le 2024-12-20 (232 carreaux) et le 2025-06-20 (146). Aucun carreau n'a eu besoin du MNS corrélé.
- **Relief lointain**, RGE ALTI. En plus du 72, du 37 et du 41 : 28, le 2021-01-13 ; 36, le 2022-12-16 ; 49, 53 et 61, le 2023-01-12 ; 86, le 2023-08-11.

## Sans hauteur d'arbres

Aucun carreau n'a plus de 1 % de sa surface sans hauteur : c'est le seuil à partir duquel la fabrique le dit.

## Carreaux

378 carreaux, dont 360 nouveaux, et 82 carrés lointains, dont 28 nouveaux. Les 18 autres carreaux, autour de Tours, et les 54 autres carrés lointains étaient déjà dans `dev`, inchangés.

## Corrections

Une, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Un des deux carreaux prend celle de son voisin, pour que les bords se joignent, comme
dans `referentiel/SOURCES.md`. Les deux carreaux sont nouveaux, et le point est à plus de 800 m de la ligne.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `490_6764` | bord est, 600 m au sud du coin nord, commun avec `491_6764` | 51,8 m | 51,7 m |

La fabrique n'a annoncé aucun trou du relief.
