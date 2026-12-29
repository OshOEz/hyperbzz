# Sources de `paris-sens`

Données téléchargées le 2026-12-27, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `paris` et `sens` de `noeuds.json`. Celui de Sens est placé d'après le contour de la cathédrale et la place de la
République (BD TOPO).

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 511 carreaux.
- **RGE ALTI**, par département : 94, le 2020-03-05 (54 carreaux) ; 75, le 2020-07-30 (23) ; 77 et 91, le 2021-03-03 (287 et 82) ; 89, le
  2022-12-08 (94). 29 carreaux portent deux départements.
- **MNH LiDAR HD** : le 2025-06-06, de Paris au km 38,4 (133 carreaux) ; le 2025-01-21, du km 38,4 à Moret (204 carreaux).
- **MNS corrélé**, que le service ne date pas : **le LiDAR HD manque de Moret à Sens**, du km 99,9 au km 103,9 et du km 105,4 au km 156,5. La hauteur
  des arbres et des toits y vient de ce modèle, dans 175 carreaux ; l'un d'eux porte aussi du LiDAR.
- **Un trou du MNS corrélé** : 9,7 % du carreau `696_6808`, du km 119,5 au km 120,1. Aucun arbre n'y est connu. Redemandé le 2026-12-28 : toujours vide.
- **Relief lointain**, RGE ALTI. En plus des cinq départements ci-dessus : 60, le 2019-07-22 ; 51, le 2019-10-14 ; 78 et 95, le 2019-12-09 ; 93, le
  2020-02-24 ; 92, le 2020-07-30 ; 02, le 2020-09-04 ; 28, le 2021-01-13 ; 10, le 2021-11-04 ; 27, le 2022-12-21 ; 45, le 2023-01-03.

## Carreaux

511 carreaux et 93 carrés lointains. 8 carreaux et 46 carrés lointains sont partagés avec `chartres-paris`, autour de Paris. Tous sont dans `dev`.

## Corrections

Aucun carreau n'a été retouché à la main. La fabrique a comblé seule, par les points voisins :

- **une fissure du relief** large d'un point, au carreau `705_6806` (`mend`, dans `fabrique/line.py`) ;
- **des points sans donnée dans cinq carrés lointains** (`fabrique/far.py`). Quatre points de `704_6736` restent faux, 40 m et plus sous leurs voisins :
  « Les trous du relief lointain », dans `referentiel/SOURCES.md`.

## Ce que ces sources font de faux

Le LiDAR HD et le MNS corrélé donnent une hauteur, pas une nature : des câbles, des ponts, des bateaux, des pylônes et le bruit du modèle sur l'eau sont
devenus des arbres. Le compte est dans `docs/reseau/paris-sens/relecture.md`.
