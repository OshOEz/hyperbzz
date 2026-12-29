# Sources de `dijon-chalon`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent), posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` |
| `sites.json` | Les places des planchers, calculées depuis les carreaux par `node outils/villages.mjs dijon-chalon` | Celles des carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO |

Les deux bouts sont les nœuds `dijon` et `chalon` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans la Côte-d'Or (21), puis dans la Saône-et-Loire (71).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 322 carreaux.
- **RGE ALTI**, par département : 21, le 2023-08-08, dans 204 carreaux ; 71, le 2023-08-10, dans 126. Huit carreaux portent les deux.
- **MNH LiDAR HD**, par dalle : le 2026-09-16 dans 47 carreaux, de Dijon au km 13,4 ; le 2026-08-07 dans 269, jusqu'au km 97,6 ; le 2026-09-04 dans 6, à la fin.
- **Relief lointain**, RGE ALTI, 75 carrés. En plus des deux départements de la route : 52, le 2019-02-19 ; 70, le 2020-09-18 ; 25, le 2021-01-13 ; 69, le
  2023-07-28 ; 58, le 2023-08-01 ; 01 et 39, le 2023-08-08.

**Le LiDAR HD ne manque nulle part** : la fabrique n'a annoncé ni carreau comblé par le MNS corrélé, ni arbre inconnu, ni trou du relief.

## Carreaux

322 carreaux, tous nouveaux. 75 carrés lointains, dont 72 nouveaux : 3 sont aussi à `roanne-lyon`.

D'autres routes, pas encore dans `dev`, ont fabriqué certains de ces carreaux de leur côté : 96 avec `besancon-chalon`, 8 avec `chalon-lyon`, 8 avec
`nancy-dijon`. Comparés le 2026-12-29, tous ces fichiers sont identiques.

## Corrections

Aucune : aucun carreau n'a été retouché à la main.

## Ce que ces sources font de faux

Le LiDAR HD donne une hauteur, pas une nature : des ponts, des bateaux et des cheminées sont devenus des arbres. 3 336 arbres isolés sur 168 187 sont dans une
surface d'eau de la BD TOPO. **Au km 3,5, à Larrey, neuf « arbres » de 41 à 51,5 m se dressent à côté de la ligne** : la BD TOPO y a quatre cheminées, à 40 et 45 m
de la ligne, et ce sont sans doute elles et leur fumée (non vérifié).

Les carreaux gardent ces arbres tels quels. Le moteur et `emplacements.json` écartent ceux qui sont dans l'eau, sur un pont ou au-dessus de 42 m (règle commune à toutes les lignes).
