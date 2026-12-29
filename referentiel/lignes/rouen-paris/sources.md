# Sources de `rouen-paris`

Données téléchargées le 2026-12-28 et, pour le nouveau départ de Rouen, le 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe de la Seine et de l'Epte, et des points de passage près des lieux remarquables ; ses virages de plus de 30 degrés sont adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json` | Les dix gares et les noms de leurs villages, inventés pour Hyperbzz (choix de l'agent) ; les communes citées | BD TOPO |
| `sites.json` | Les places des planchers, calculées depuis les carreaux par `outils/villages.mjs` | Celles des carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `rouen` et `paris` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 581 carreaux.
- **RGE ALTI**, par département, dans l'ordre de la route : 76, le 2020-10-20 (jusqu'au km 15,4) ; 27, le 2022-12-21 (du km 13,2 au km 93,3) ; 78, le
  2019-12-09 (du km 76,8 au km 158,1) ; 95, le 2019-12-09 (du km 91 au km 100,9) ; 92, le 2020-07-30 (du km 155,9 au km 165) ; 75, le 2020-07-30
  (à partir du km 162,6). Les bornes se chevauchent, parce qu'un carreau peut toucher deux départements.
- **MNH LiDAR HD** : le 2024-11-26 dans 333 carreaux (jusqu'au km 102), le 2025-06-05 dans 179 (du km 84,9 au km 154,7), le 2025-06-06 dans 69 (du
  km 154,8 à la fin).
- **Relief lointain**, RGE ALTI, 99 carrés. En plus des six départements de la route : 80, le 2019-07-09 ; 60, le 2019-07-22 ; 93, le 2020-02-24 ;
  94, le 2020-03-05 ; 28, le 2021-01-13 ; 77 et 91, le 2021-03-03 ; 14 et 45, le 2023-01-03 ; 61, le 2023-01-12.

## Le LiDAR HD manque par taches, le long de la Seine

La hauteur des arbres et des toits y vient par endroits du **MNS corrélé**, une édition que le service ne date pas. Sous la ligne : du km 21,4 au
km 23,4, du km 41,9 au km 42,9, du km 48,4 au km 49, du km 49,9 au km 50,4, du km 57,8 au km 59,2, du km 114,1 au km 114,3 et du km 125,9 au km 127,1.
En tout, 22 carreaux. Part de chaque carreau, bord de 3 m compris :

| Carreau | Part | Carreau | Part | Carreau | Part |
|---|---|---|---|---|---|
| `570_6912` | 20,78 % | `621_6879` | 1,74 % | `578_6906` | 0,14 % |
| `571_6912` | 14,74 % | `580_6900` | 1,39 % | `575_6901` | 0,11 % |
| `570_6913` | 8,19 % | `575_6902` | 1,23 % | `574_6901` | 0,04 % |
| `571_6913` | 7,15 % | `581_6906` | 0,44 % | `622_6879` | 0,04 % |
| `580_6901` | 3,28 % | `580_6906` | 0,37 % | `611_6874` | 0,03 % |
| `579_6901` | 2,96 % | `572_6911` | 0,25 % | `596_6882` | 0,02 % |
| `579_6900` | 2,49 % | `575_6903` | 0,22 % | `579_6902` et `610_6875` | 0,01 % |

La fabrique n'annonce aucun arbre inconnu : le MNS corrélé répond partout où le LiDAR HD se tait. Elle n'a pas pu regarder 19 carreaux déjà dans `dev`,
fabriqués par les autres lignes de Paris : ils gardent les sources dites pour `chartres-paris` et `paris-sens`.

## Carreaux

581 carreaux, dont 562 nouveaux, et 99 carrés lointains, dont 38 nouveaux.

## Corrections

Faites à la main, le 2026-12-28 : pour trois points partagés par deux carreaux, le service de l'IGN donne une altitude différente d'une requête à l'autre.
Le carreau de l'ouest ou du sud prend celle de son voisin, pour que les bords se joignent. Les six carreaux sont de cette route.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `564_6918` | bord nord, 210 m à l'est du coin | 58,0 m | 59,2 m |
| `590_6886` | bord est, 80 m au sud du coin nord-est | 66,9 m | 68,1 m |
| `617_6878` | bord est, 600 m au sud du coin nord-est | 39,7 m | 40,4 m |

La fabrique n'a annoncé aucun trou du relief.
