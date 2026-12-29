# Sources de `gap-sisteron`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci jusqu'à ne plus tourner de plus de 30 degrés d'un point au suivant, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `gap` et `sisteron` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 204 carreaux.
- **RGE ALTI**, par département : 05, le 2024-01-15, dans 87 carreaux ; 04, le 2024-02-02, dans 150 carreaux. La Durance fait la limite des deux
  départements : 33 carreaux portent les deux.
- **MNH LiDAR HD** : le 2025-02-20, de Gap au km 8,2 (27 carreaux) ; le 2025-04-02, du km 8,2 à Sisteron (177 carreaux). **Il ne manque
  nulle part** : le MNS corrélé ne sert pas, et aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 04 et du 05 : 73, le 2020-10-15 ; 13, le 2022-12-16 ; 26, 38 et 84, le 2024-01-15 ; 06 et 83,
  le 2024-02-02.

## Carreaux

204 carreaux, tous nouveaux, et 61 carrés lointains, dont 30 nouveaux. Les 31 autres sont ceux de `lyon-valensole`, inchangés.

## Corrections

Aucune : aucun carreau n'a été retouché à la main, et la fabrique n'a annoncé ni trou du relief, ni trou du LiDAR.
