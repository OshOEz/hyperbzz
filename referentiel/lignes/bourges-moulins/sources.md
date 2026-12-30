# Sources de `bourges-moulins`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir `referentiel/SOURCES.md`. Toutes viennent
de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `bourges` et `moulins` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route traverse le Cher (18), puis l'Allier (03).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 467 carreaux.
- **RGE ALTI**, par département : 18, le 2023-01-03 (239 carreaux) ; 03, le 2023-08-10 (241). Les carreaux à cheval sur la limite citent les deux.
- **MNH LiDAR HD** : le 2025-06-12 (145 carreaux), le 2025-06-24 (167) et le 2025-08-08 (155).
- **MNS corrélé**, édition non datée par le service, dans un seul carreau où le LiDAR HD a un trou : `675_6616`, à 70 m au plus près de la ligne, vers le km 80,5, au bord de l'étang de Saint-Bonnet.
- **Relief lointain**, RGE ALTI. En plus du 18 et du 03 : 41, le 2019-12-16 ; 23, le 2021-01-13 ; 63, le 2021-01-22 ; 36, le 2022-12-16 ; 45, le 2023-01-03 ; 58, le 2023-08-01 ; 71, le 2023-08-10 ; 42, le 2024-01-15.

## Sans hauteur d'arbres

Aucun carreau n'a plus de 1 % de sa surface sans hauteur : c'est le seuil à partir duquel la fabrique le dit.

## Carreaux

467 carreaux, tous nouveaux, et 92 carrés lointains, dont 60 nouveaux. Les 32 autres carrés lointains étaient déjà dans `dev`, inchangés.

## Corrections

Deux, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Un des deux carreaux prend celle de son voisin, pour que les bords se joignent,
comme dans `referentiel/SOURCES.md`. Les quatre carreaux sont nouveaux.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `666_6617` | bord est, 940 m au sud du coin nord | 160,6 m | 160,5 m |
| `722_6608` | bord nord, 650 m à l'est du coin ouest | 206,7 m | 206,6 m |

La fabrique n'a annoncé aucun trou du relief.
