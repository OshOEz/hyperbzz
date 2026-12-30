# Sources de `brest-rennes`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `brest` et `rennes` de `noeuds.json`.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 1 047 carreaux.
- **RGE ALTI**, par département : 29 et 22, le 2022-10-14 (371 et 168 carreaux) ; 56, le 2022-12-15 (346) ; 35, le 2022-12-16 (213). 62 carreaux portent deux départements. Onze n'en portent aucun : c'est la rade de Brest, où
  la mer est à 0 m.
- **MNH LiDAR HD** : le 2025-01-06 (113 carreaux), le 2025-01-23 (62), le 2025-07-22 (172) et le 2025-09-11 (28).
- **Relief lointain**, RGE ALTI. En plus des quatre départements ci-dessus : 44, le 2022-12-20 ; 50, le 2022-12-21 ; 49 et 53, le 2023-01-12.

## Le LiDAR HD manque sur les deux tiers de la route

**L'IGN n'a pas encore publié de LiDAR HD du km 64,6 au km 274,8**, de Tuchenn Kador à Paimpont : 269 carrés le long de la ligne. Le **MNS corrélé**, un modèle de surface tiré des photos aériennes, le remplace. Le service ne le
date pas. Il donne la hauteur des arbres et des toits dans 666 carreaux : 661 en entier, et cinq pour combler des trous du LiDAR HD, `154_6836`, `154_6837` (km 12,8 à 13), `181_6832`, `182_6832` et `182_6833` (km 58,3 à 59,8).

**Deux carrés de la ligne n'ont aucun relevé**, ni LiDAR ni MNS :

| Km | Où | Ce que fait la fabrique |
|---|---|---|
| 1,2 à 1,3 | Au-dessus de l'eau de la rade, carreau `145_6834` | Elle suppose 20 m d'arbres pour la hauteur du vol ; aucun arbre n'est planté |
| 165 à 165,2 | Au-dessus du bout du lac de Guerlédan, carreau `253_6805` | De même |

Dans les carreaux, un bout de sol sans hauteur connue, donc sans arbre connu, se trouve autour des km 0,5 à 2 (la rade), 12,8 à 14,4 (l'estuaire de l'Élorn), 79,3 à 80,2, 157,7 à 157,8 et 164,8 à 165,6 (Guerlédan). Le plus touché est
`144_6834`, dans la rade : 41,5 % ; ensuite `145_6834`, 12,3 % ; `154_6837`, 10,8 % ; `155_6837`, 8,5 % ; `247_6807`, 7,8 % ; `253_6805`, 6,1 %. C'est surtout de l'eau.

## Carreaux

1 047 carreaux, dont 1 040 faits pour cette route. Les sept autres, à Rennes, étaient déjà dans `dev`, avec `rennes-angers`, et n'ont pas été réécrits : `351_6788` à `351_6790`, `352_6788` à `352_6790` et `353_6789`. 149 carrés
lointains, dont 108 faits pour elle et 41 déjà dans `dev`.

Au sud du port du Moulin Blanc, dans la rade, le RGE ALTI a un trou, vers -4,445, 48,38. La ligne passe à plus de 1 km : aucun carreau n'en a besoin.

## Corrections

Aucun carreau n'a été retouché à la main.

## Ce que ces sources ont de douteux

- **Neuf bâtiments**, de 15 à 375 m², à moins de 300 m de la ligne, sont donnés par la BD TOPO plus de 8 m plus haut que ce que le LiDAR HD y voit : aux km 0 (13,5 m contre 6,9 au plus), 0,7 (28,5 contre 20,9), 25,9 (13 contre 4,9 presque partout),
  31,2 (375 m², 12,5 m, sol nu presque partout), 317,8 (13 contre 4,9), 327,5 (10, sol nu), 327,7 (13,5 contre 5,5), 328,4 (18,5 contre 6,7 presque partout) et 329,7 (14,5 contre 6,5). Le plus proche est à 66 m, au km 31,2. Non corrigé,
  cause non vérifiée. La comparaison n'a été faite que là où il y a du LiDAR : rien ne le dit entre les km 64,6 et 274,8.
- **Un autre bâtiment est corrigé** le 2026-12-30, à l'arrivée à Rennes (km 329,8) : une cour couverte entre des immeubles, 13 m ramenés à 4. Il est au tableau de `referentiel/SOURCES.md`, sur `rennes-angers`, plus proche.
