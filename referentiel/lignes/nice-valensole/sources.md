# Sources de `nice-valensole`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau et des points de passage près des lieux remarquables, adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json` | Neuf villages d'abeilles et le bout de la route, inventés pour Hyperbzz (choix de l'agent) | Aucune |
| `sites.json` | Les places des planchers, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `nice` et `valensole` de `noeuds.json`, recopiés tels quels.

La fin, depuis le km 163,7, a été redessinée le 2026-12-29 (choix de l'agent), pour rejoindre le nouveau bout de `lyon-valensole`. Aucun carreau n'a été fabriqué pour elle.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 516 carreaux.
- **RGE ALTI**, par département, tous du 2024-02-02 : 04 dans 238 carreaux, 06 dans 226, 83 dans 125. Un carreau à cheval en cite plusieurs.
- **MNH LiDAR HD**, par dalle, dans 512 carreaux : 2025-03-06 (173), 2025-03-13 (66), 2025-04-02 (235), 2025-06-20 (33), 2026-03-27 (5). Les quatre
  autres, `1042_6295`, `1043_6296`, `1044_6296` et `1045_6296`, sont presque tout entiers dans la mer, au large de Nice, et n'en citent aucun.
- **Relief lointain**, RGE ALTI. En plus du 04, du 06 et du 83 : 13, le 2022-12-16 ; 05, 26 et 84, le 2024-01-15.

## Là où le LiDAR HD manque

Il est comblé par le **MNS corrélé**, une édition que le service ne date pas, dans 8 carreaux. Sept sont sous la ligne, en autant
d'endroits courts ; le huitième, `971_6301`, est à 110 m d'elle, près du km 115,7 :

| Kilomètres | Lieu | Carreaux |
|---|---|---|
| 28,4 à 28,5 | Le Loup, sous Le Bar-sur-Loup | `1022_6296` |
| 37,5 à 38,6 | Magagnosc, au-dessus de Grasse | `1018_6294` |
| 42,8 à 43,8 | Entre Grasse et Cabris | `1014_6292` |
| 48,3 à 48,5 | Après le col de Cabris | `1009_6290` |
| 111,3 à 112,8 | Le Point Sublime et le couloir Samson | `973_6304` |
| 113,2 à 113,8 | Le Grand Canyon, sous Trescaire | `972_6303` |
| 119,7 à 120,5 | L'étroit des Cavaliers | `970_6298` |

Nulle part les deux modèles ne manquent ensemble. La fabrique n'a pas cherché les arbres inconnus dans 13 carreaux déjà faits, faute de fichier brut.

## La mer

23 carreaux portent la surface `Mer`, le long de la baie des Anges.

## Carreaux

516 carreaux, dont 492 fabriqués pour cette route, et 94 carrés lointains, dont 40. Les autres sont inchangés : les 24 carreaux partagés sont
autour de Valensole, avec `lyon-valensole`, `sisteron-valensole` et `toulon-valensole`.

## Corrections

Deux corrections faites à la main, le 2026-12-29 : pour deux points partagés par deux carreaux, le service de l'IGN a donné une altitude différente d'une
requête à l'autre. Le carreau de l'ouest ou du sud prend celle de son voisin, pour que les bords se joignent.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `1002_6291` | bord est, 190 m au sud du coin nord-est | 431,7 m | 431,3 m |
| `1034_6292` | bord nord, 310 m à l'est du coin | 10,3 m | 11,1 m |

La fabrique n'a annoncé aucun trou du relief.
