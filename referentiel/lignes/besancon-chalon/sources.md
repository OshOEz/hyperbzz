# Sources de `besancon-chalon`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `besancon` et `chalon` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans le Doubs (25) jusqu'à la Loue, dans le Jura (39) jusqu'à la Bresse, puis en Saône-et-Loire (71).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 511 carreaux.
- **RGE ALTI**, par département : 25, le 2021-01-13 (134 carreaux) ; 39, le 2023-08-08 (227) ; 71, le 2023-08-10 (179). 29 carreaux portent deux départements.
- **MNH LiDAR HD**, par dalle : le 2026-04-28 (104 carreaux) et le 2025-07-17 (149), mêlés de Besançon au km 81,3 ; le 2026-08-07 (244), ensuite et
  jusqu'à Chalon ; le 2026-09-04 (6), à l'arrivée ; le 2025-07-10 (8), au bord de la zone, à Besançon.
- **Relief lointain**, RGE ALTI. En plus des trois départements ci-dessus : 52, le 2019-02-19 ; 70, le 2020-09-18 ; 69, le 2023-07-28 ; 58, le 2023-08-01 ; 01 et 21, le
  2023-08-08.

**Le LiDAR HD ne manque nulle part** : la fabrique n'a annoncé ni carreau comblé par le MNS corrélé, ni arbre inconnu, ni trou du relief.

## Carreaux

511 carreaux, aucun dans `dev`, et 93 carrés lointains, dont trois y étaient déjà. Trois routes voisines, pas encore dans `dev`, en partagent, et leurs fichiers sont les mêmes à l'octet
près : 96 carreaux avec `dijon-chalon`, le long de la Saône, 14 avec `mulhouse-besancon`, 8 avec `chalon-lyon`.

## Corrections

Une correction de carreau faite à la main, le 2026-12-29 : pour un point partagé par deux carreaux, le service de l'IGN a donné une altitude différente d'une requête
à l'autre. Le carreau de l'ouest prend celle de son voisin, pour que les bords se joignent.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `894_6664` | bord est, 30 m au sud du coin nord-est | 243,8 m | 243,7 m |

Une altitude de vol relevée à la main, le 2026-12-29 : les deux premiers points de `ligne.json` (s = 0 et 100 m) passent de 253,28 à 253,57 m, l'altitude à laquelle
`mulhouse-besancon` arrive au même nœud. Il manquait 20 cm aux 5,5 m de vide demandés sous la première gare, au-dessus d'un faux arbre de 8 m que le LiDAR voit sur l'eau, au pont Battant.
À refaire si la ligne est refabriquée.

## Ce que ces sources font de faux

Le LiDAR HD donne une hauteur, pas une nature : des ponts, des câbles et des bateaux sont devenus des arbres. Sur 223 180 arbres isolés, 9 700 (4,3 %) sont dans une surface d'eau de la
BD TOPO, dont 1 708 dans une eau intermittente.
