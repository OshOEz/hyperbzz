# Sources de `angers-tours`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs angers-tours` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `angers` et `tours` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est en Maine-et-Loire (49) jusqu'au km 70 environ, puis en Indre-et-Loire (37). Deux carreaux du bord touchent la Vienne (86).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 467 carreaux.
- **RGE ALTI** : 49, le 2023-01-12, dans 220 carreaux ; 37, le 2023-07-20, dans 258 ; 86, le 2023-08-11, dans 2. Un carreau à cheval cite deux départements.
- **MNH LiDAR HD**, par dalle, sous la ligne : le 2025-06-13 du km 0 au km 4,5 ; le 2024-12-23 du km 4,6 au km 59,7 et du km 67,3 au km 70,2 ; le 2025-02-18 du km 59,8 au km 67,2 et du km 70,3 au
  km 79 ; le 2024-12-02 du km 79,1 au km 90,8 ; le 2025-06-20 du km 90,9 à Tours. En carreaux : 37, 186, 48, 18 et 178 pour le 2024-12-02, le 2024-12-23, le 2025-02-18, le 2025-06-13 et le 2025-06-20.
- **Relief lointain**, RGE ALTI : 41, le 2019-12-16 ; 36, le 2022-12-16 ; 44, le 2022-12-20 ; 49, 53 et 72, le 2023-01-12 ; 37, le 2023-07-20 ; 79, 85 et 86, le 2023-08-11.

## Les trous du LiDAR HD

La fabrique a comblé des points sans hauteur par le **MNS corrélé** (édition non datée par le service) dans dix carreaux. Quatre sont sous la ligne : `454_6700`, du km 30,3 au km 31,5, et `469_6687`, `469_6688` et
`470_6687`, du km 50,7 au km 53. Six sont à côté : `446_6707`, `447_6707`, `455_6700`, `470_6688`, `473_6687` et `493_6688`. Aucun carreau ne reste sans arbre connu.

## Carreaux

467 carreaux, dont 459 nouveaux et 8 déjà apportés par `nantes-angers`. 88 carrés lointains, dont 48 nouveaux ; les 40 autres étaient déjà dans `dev`.

## Corrections

Aucune, à la main. La fabrique n'a annoncé aucun trou du relief.

**Laissé tel quel, à Turquant**, du km 57,7 au km 57,9 : la BD TOPO y donne à 29 constructions de 3 à 7 m² une hauteur de 15 à 23 m. Ce sont sans doute les cheminées ou les appentis des maisons creusées dans le
rocher, dont la hauteur est comptée depuis le bas de la falaise. Le jeu en fait des tours. La donnée n'est pas changée.
