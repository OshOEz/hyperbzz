# Sources de `narbonne-montpellier`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des canaux et des cours d'eau, la rive des étangs, adoucis, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les canaux, les étangs et le fleuve suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs narbonne-montpellier` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `narbonne` et `montpellier` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans l'Aude (11) jusqu'au km 17,8 au plus tard, puis dans l'Hérault (34).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 424 carreaux.
- **RGE ALTI**, par département : 11, le 2024-11-26, dans 59 carreaux ; 34, le 2024-11-26, dans 372. Sept carreaux portent les deux.
- **MNH LiDAR HD**, par dalle : le 2025-03-28 dans 11 carreaux, à Narbonne (km 0 à 2) ; le 2025-05-19 dans 185, jusqu'au bord d'Agde (km 63,2) ; le 2024-12-19 dans 228,
  ensuite, jusqu'à Montpellier.
- **MNS corrélé**, que le service ne date pas : le LiDAR HD manque par endroits sur l'étang de Thau, du km 90,8 au km 90,9 et du km 91,1 au km 92,1. La fabrique l'a comblé par
  ce modèle dans cinq carreaux : `750_6259`, `753_6259`, `754_6259`, `755_6258` et `755_6259`. Il ne reste aucun endroit sans hauteur connue.
- **Relief lointain**, RGE ALTI : 11, 34, 66 et 81, le 2024-11-26 ; 30, le 2024-01-15 ; 12 et 13, le 2022-12-16 ; 48, le 2022-12-20.

## Carreaux

424 carreaux et 88 carrés lointains. 11 carreaux et 51 carrés lointains sont déjà dans `dev`, le reste est nouveau : 413 et 37. Les carreaux partagés sont tous à Narbonne : les
11 avec `carcassonne-narbonne`, 9 d'entre eux aussi avec `perpignan-narbonne`.

## Corrections

Deux, à la main, le 2026-12-29.

La première, dans un carreau : pour un point partagé par deux carreaux, à 270 m du km 12,1, le service de l'IGN a donné deux altitudes. Le carreau du sud prend celle de son voisin du
nord, pour que les bords se joignent.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `697_6239` | bord nord, 560 m à l'est du coin | 10,7 m | 10,8 m |

La seconde, dans `ligne.json` : au km 3,4, le cap arrondi par `fabrique/line.py` valait 360,0 degrés, que `commun/line.test.ts` refuse. Il est écrit 0,0, le même cap. Refaire la ligne
ramènerait 360,0 tant que `line.py` arrondit après avoir ramené le cap sous 360.
