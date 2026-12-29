# Sources de `carcassonne-narbonne`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `carcassonne` et `narbonne` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 252 carreaux.
- **RGE ALTI** : 11, le 2024-11-26, dans les 252 carreaux. La route ne sort pas de l'Aude.
- **MNH LiDAR HD** : le 2025-06-06, de Carcassonne au km 14 (44 carreaux) ; le 2025-03-18, du km 14 au km 60 (143 carreaux) ; le 2025-03-28, du
  km 60 à Narbonne (65 carreaux). **Il ne manque nulle part** : le MNS corrélé ne sert pas, et aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 11 : 12, le 2022-12-16 ; 09, 31, 34, 66 et 81, le 2024-11-26.

## Carreaux

252 carreaux et 68 carrés lointains, tous nouveaux : aucun n'était déjà dans `dev`.

Aucun carreau ne porte la mer ni un bassin de port : le relief le plus bas est à 0,4 m, au sud-est de Narbonne (`701_6230`). Les règles de la mer,
arrivées dans `dev` après la fabrication, n'y changent donc rien.

## Corrections

Aucune : aucun carreau n'a été retouché à la main, et la fabrique n'a annoncé ni trou du relief, ni trou du LiDAR.
