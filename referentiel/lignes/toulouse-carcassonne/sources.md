# Sources de `toulouse-carcassonne`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe du canal, des rigoles et des rivières, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs toulouse-carcassonne` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `toulouse` et `carcassonne` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est en Haute-Garonne (31), puis dans l'Aude (11), et longe le Tarn (81) de Saint-Ferréol au lac des Cammazes.

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 407 carreaux.
- **RGE ALTI**, au 2024-11-26 pour les trois départements : 11 dans 215 carreaux, 31 dans 206, 81 dans 36 (un carreau à cheval en cite plusieurs).
- **MNH LiDAR HD**, par dalle, sous la ligne : le 2024-12-20 du km 0 au km 22,8, sauf une dalle du 2026-07-10 autour du km 7 ; le 2025-03-14 et le 2026-07-10, en
  alternance, du km 22,9 au km 43,4 ; le 2025-03-14 du km 43,5 au km 108,2 ; le 2025-06-06 ensuite. En carreaux : 78, 200, 72 et 57 pour le 2024-12-20, le 2025-03-14, le
  2025-06-06 et le 2026-07-10.
- **Relief lointain**, RGE ALTI : 82, le 2019-10-30 ; 32, le 2019-11-21 ; 12, le 2022-12-16 ; 09, 11, 31, 34, 66 et 81, le 2024-11-26.

## Les trous du LiDAR HD

La fabrique a comblé des points sans hauteur par le **MNS corrélé**, téléchargé le même jour (édition non datée par le service), dans sept carreaux de la Montagne
Noire : `623_6256`, `623_6258`, `624_6259`, `629_6254`, `629_6255`, `629_6256` et `631_6244`. La ligne en traverse deux, du km 79,8 au km 80,8 et du km 86,8 au km 87,8.

Dans trois autres, autour du lac des Cammazes, aucun arbre n'est connu sur une partie du carreau : `627_6254` (15,6 %), `626_6255` (11,1 %) et `627_6255` (8,9 %).

## Carreaux

407 carreaux, tous nouveaux : aucune ligne de `dev` ne passe par là. 87 carrés lointains, dont 66 nouveaux ; les 21 autres étaient déjà dans `dev`.

Dix carreaux et 42 carrés lointains, autour de Carcassonne, sont aussi ceux de `carcassonne-narbonne` : les fichiers des deux branches sont identiques.

## Corrections

Une, à la main, le 2026-12-29 : pour un point partagé par deux carreaux, à 1,5 km de la ligne, au km 71,2, le service de l'IGN a donné deux altitudes. Le carreau de l'ouest prend
celle de son voisin, `616_6257`, pour que les bords se joignent, comme dans `referentiel/SOURCES.md`. Les deux carreaux sont de cette route.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `615_6257` | bord est, 800 m au sud du coin nord-est | 279,7 m | 280,5 m |

La fabrique n'a annoncé aucun trou du relief.
