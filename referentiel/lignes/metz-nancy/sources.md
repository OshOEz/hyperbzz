# Sources de `metz-nancy`

Données téléchargées les 2026-12-28 et 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `ligne.json`, `lieux.json`, `carreaux.json`, `emplacements.json` | La ligne, ce qu'elle croise, ses carreaux et les places des objets, calculés par la fabrique | Celles des carreaux, et ADMIN EXPRESS pour les communes |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `metz` et `nancy` de `noeuds.json`.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 240 carreaux.
- **RGE ALTI**, par département : 54 et 57, le 2021-09-24 (178 et 69 carreaux). 7 carreaux portent les deux départements.
- **MNH LiDAR HD** : le 2025-01-01, de Metz au km 18,9 (63 carreaux) ; le 2025-01-29, du km 19 à Nancy (177 carreaux). **Aucun trou** : le MNS corrélé ne sert nulle part.
- **Relief lointain**, RGE ALTI. En plus des deux départements ci-dessus : 55, le 2018-12-07 ; 52, le 2019-02-19 ; 88, le 2021-09-24 ; 67, le 2021-11-02.

## Carreaux

240 carreaux et 66 carrés lointains. 9 carreaux et 44 carrés lointains étaient déjà dans `dev`, les 9 carreaux avec `nancy-dijon`, autour de Nancy.

## Corrections

Aucun carreau n'a été retouché à la main, et la fabrique n'a signalé aucun trou.

## Ce que ces sources font de faux

Le LiDAR HD donne une hauteur, pas une nature : une antenne, un mât, un câble ou un pylône peut devenir un arbre.
