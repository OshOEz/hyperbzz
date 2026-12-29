# Sources de `montpellier-avignon`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, du canal et de l'aqueduc, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau, le canal et l'aqueduc suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places de chaque village, calculées depuis les carreaux par `node outils/villages.mjs montpellier-avignon` | BD TOPO, RGE ALTI, MNH LiDAR HD, RPG |

Les deux bouts sont les nœuds `montpellier` et `avignon` de `noeuds.json`, recopiés tels quels. Le nœud `avignon` est un point de `lyon-valensole` (km 204,8), dans
la commune d'Entraigues-sur-la-Sorgue.

## Éditions et dates

La route est dans l'Hérault (34), puis dans le Gard (30), touche les Bouches-du-Rhône (13) le long du Rhône, et finit dans le Vaucluse (84).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 458 carreaux.
- **RGE ALTI**, par département : 34, le 2024-11-26, dans 119 carreaux ; 30, le 2024-01-15, dans 287 ; 13, le 2022-12-16, dans 26 ; 84, le 2024-01-15, dans 68. Des
  carreaux sont à cheval sur deux départements ou trois.
- **MNH LiDAR HD**, sous la ligne :
  - du km 0 au km 5,5, à Montpellier : le 2024-12-19 ;
  - du km 5,6 au km 36,9, de Clapiers à la Bénovie : le 2024-12-13 (91 carreaux) ;
  - du km 37 au km 120,2, du Vidourle au pont d'Aramon : le 2024-12-19 (271 carreaux, avec ceux de Montpellier) ;
  - du km 120,3 à l'arrivée : le 2025-03-14 (96 carreaux).
- **Relief lointain**, RGE ALTI. En plus des quatre départements traversés : 04, le 2024-02-02 ; 05, 07 et 26, le 2024-01-15 ; 12, le 2022-12-16 ; 48, le 2022-12-20.

## Le LiDAR HD manque sur le Rhône, à Vallabrègues

Du km 113,2 au km 116,4, une partie de sept carreaux n'a pas de LiDAR HD ; la fabrique l'a comblée par le MNS corrélé, que le service ne date pas : `830_6308`, `830_6309`,
`831_6308`, `831_6309`, `832_6308`, `832_6309` et `832_6310`. Sous la ligne elle-même, il sert du km 114,2 au km 115,3. Aucun arbre n'y est inconnu. Pour 13 carreaux,
repris de `lyon-valensole`, la fabrique n'a pas pu refaire cette recherche : leurs fichiers bruts ne sont pas dans cet arbre.

## Carreaux

458 carreaux et 87 carrés lointains. 445 carreaux et 33 carrés lointains sont nouveaux ; les autres étaient déjà dans `dev`, autour de l'arrivée et à l'horizon.

## Corrections

Une seule, à la main, le 2026-12-29 : pour un point partagé par deux carreaux, le service de l'IGN donne une altitude différente d'une requête à l'autre. Le carreau du
sud prend celle de son voisin, pour que les bords se joignent. Le point est à Remoulins, à 50 m de la ligne, au km 101,6.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `825_6316` | bord nord, 110 m à l'est du coin | 23,9 m | 24,4 m |
