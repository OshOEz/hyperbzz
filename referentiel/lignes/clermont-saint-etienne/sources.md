# Sources de `clermont-saint-etienne`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | BD TOPO, RGE ALTI |

Les deux bouts sont les nœuds `clermont` et `saint-etienne` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans le Puy-de-Dôme (63), puis dans la Loire (42). Elle passe de l'un à l'autre sur les hautes chaumes du Forez.

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 495 carreaux.
- **RGE ALTI**, par département : 63, le 2021-01-22 (284 carreaux) ; 42, le 2024-01-15 (216 carreaux). Cinq carreaux, à cheval sur la limite, citent les deux.
- **MNH LiDAR HD** : le 2025-02-27 (23 carreaux), le 2025-07-24 (161), le 2025-08-06 (104) et le 2025-09-15 (207).
- **MNS corrélé**, édition non datée par le service : il comble le LiDAR HD dans une partie de sept carreaux, `762_6505`, `762_6506`, `762_6507`, `763_6507`,
  `784_6501`, `784_6502` et `798_6484`. Le long de la ligne : du km 93 au km 93,9, juste avant Pierre sur Haute ; du km 119,5 au km 120,5, à Savigneux ;
  du km 152,2 au km 152,5, sur le lac de Grangent. Aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 63 et du 42 : 19, le 2019-09-09 ; 23, le 2021-01-13 ; 15, le 2022-09-29 ; 43, le 2022-12-16 ; 69, le 2023-07-28 ;
  03, le 2023-08-10 ; 07, 26 et 38, le 2024-01-15.

## Carreaux

495 carreaux, tous nouveaux, et 93 carrés lointains, dont 61 nouveaux. Les 32 autres carrés lointains sont ceux d'une ligne déjà dans `dev`, inchangés.

## Corrections

Une altitude a été corrigée à la main, le 2026-12-28 : pour un point partagé par deux carreaux, le service de l'IGN en a donné deux, à 0,1 m l'une de l'autre. Le carreau de
l'ouest prend celle de son voisin, `774_6502`, pour que les bords se joignent. La règle est celle de `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `773_6502` | bord est, 540 m au sud du coin nord-est | 923,5 m | 923,4 m |

La fabrique n'a annoncé aucun trou du relief.
