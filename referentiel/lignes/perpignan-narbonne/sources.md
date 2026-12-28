# Sources de `perpignan-narbonne`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau et de la côte, adouci, et des points de passage près des lieux remarquables et sur les étangs | BD TOPO |
| `fils.json` | Les cours d'eau, les étangs et la côte suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs perpignan-narbonne` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `perpignan` et `narbonne` de `noeuds.json`, recopiés tels quels.

La côte du cap Leucate est un objet de la couche `limite_terre_mer` de la BD TOPO : un morceau de la limite des plus hautes eaux, sans nom à l'IGN.

## Éditions et dates

La route est dans les Pyrénées-Orientales (66), puis dans l'Aude (11).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 259 carreaux.
- **RGE ALTI**, par département : 11, le 2024-11-26, dans 153 carreaux ; 66, le 2024-11-26, dans 106.
- **MNH LiDAR HD**, par dalle, dans 254 carreaux : le 2025-04-15 dans 40, de Perpignan à Villelongue (km 0 à 13) ; le 2025-03-28 dans 214, ensuite.
- **Relief lointain**, RGE ALTI, au 2024-11-26 pour le 66, le 11, le 34 et le 81 ; 12, le 2022-12-16.

**Le LiDAR HD ne manque nulle part** : la fabrique n'a annoncé ni carreau comblé par le MNS corrélé, ni arbre inconnu, ni trou du relief.

## La mer

La mer est à 0 m, surface d'eau, dans 14 carreaux, autour du cap Leucate et de Port-la-Nouvelle. Cinq d'entre eux sont en pleine mer et ne citent ni
RGE ALTI ni LiDAR : `704_6204`, `705_6200`, `705_6201`, `705_6202` et `705_6203`.

Les étangs ne sont pas la mer : ce sont des lagunes de la BD TOPO, au niveau que donne le RGE ALTI, jusqu'à 0,5 m sous zéro sur l'étang de Leucate.

## Le relief lointain, côté Espagne

Le RGE ALTI s'arrête à la frontière. Au-delà, la fabrique ne connaît aucun sol et lit la pleine mer, à 0 m : c'est le cas de 37 à 64 % des quatre carrés
`656_6128`, `672_6128`, `688_6128` et `704_6128`, et du sud-est de `704_6144`, où la mer est vraie pour l'essentiel. La crête de la frontière, à 25 km au
moins de Perpignan, tombe donc à pic du côté espagnol. Rien n'a été inventé pour le cacher.

## Carreaux

259 carreaux et 66 carrés lointains, tous nouveaux : aucune ligne de `dev` ne passe par là.

## Corrections

Aucune : aucun carreau n'a été retouché à la main.
