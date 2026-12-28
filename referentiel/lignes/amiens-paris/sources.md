# Sources de `amiens-paris`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables ; ses virages de plus de 30 degrés sont adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Choix de l'agent ; BD TOPO, MNH LiDAR HD, RGE ALTI, RPG, par les carreaux |

Les deux bouts sont les nœuds `amiens` et `paris` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 570 carreaux.
- **RGE ALTI**, par département : 80, le 2019-07-09, dans 99 carreaux ; 60, le 2019-07-22, dans 336 ; 95, le 2019-12-09, dans 97 ; 93, le 2020-02-24,
  dans 37 ; 75, le 2020-07-30, dans 32 ; 92, le 2020-07-30, dans 2. Trente-trois carreaux sont à cheval sur deux départements.
- **MNH LiDAR HD**, sous la ligne :
  - du km 0 au km 37,3, d'Amiens au-delà de Catheux : le 2025-06-03 (126 carreaux) ;
  - du km 37,4 au km 60,1, sur le plateau et jusqu'à Milly : le 2024-12-20 (69 carreaux) ;
  - du km 60,2 au km 73, autour de Beauvais : le 2024-11-26 (43 carreaux) ;
  - du km 73,1 au km 147,4, du Thérain au Mesnil-Aubry : le 2025-06-24 (233 carreaux) ;
  - du km 147,5 à Paris : le 2025-06-06 (99 carreaux).
- **Il ne manque nulle part** : le MNS corrélé ne sert pas, et aucun carreau n'est sans hauteur d'arbres. La fabrique n'a pas revérifié les 13 carreaux
  déjà dans `dev`, faute de fichier brut ; ils citent tous le MNH LiDAR HD, aucun le MNS corrélé.
- **Relief lointain**, RGE ALTI. En plus des six départements ci-dessus : 78, le 2019-12-09 ; 94, le 2020-03-05 ; 02, le 2020-09-04 ; 76, le 2020-10-20 ;
  28, le 2021-01-13 ; 77 et 91, le 2021-03-03 ; 59 et 62, le 2021-09-20 ; 27, le 2022-12-21 ; 45, le 2023-01-03.

## Carreaux

570 carreaux, dont 548 nouveaux, et 103 carrés lointains, dont 17 nouveaux, comptés face à `dev` le 2026-12-29. Les 22 autres carreaux servent déjà à
d'autres lignes : 9 à `lille-amiens`, autour d'Amiens, et 13 à `chartres-paris`, dans Paris, dont 8 aussi à `paris-sens`. Les 86 autres carrés lointains
viennent des trois mêmes lignes.

## Corrections

Aucune : la fabrique n'a annoncé aucun trou du relief, et aucun carreau n'a été retouché à la main.
