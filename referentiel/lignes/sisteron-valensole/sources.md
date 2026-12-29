# Sources de `sisteron-valensole`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau et des ravins, et des points de passage près des lieux remarquables ; ses virages de plus de 30 degrés sont adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `sisteron` et `valensole` de `noeuds.json`, recopiés tels quels.

La fin, depuis le km 53,5, a été redessinée le 2026-12-29 (choix de l'agent), pour rejoindre le nouveau bout de `lyon-valensole`. Les éditions sont les mêmes.

## Éditions et dates

Toute la route est dans les Alpes-de-Haute-Provence (04).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 193 carreaux.
- **RGE ALTI**, 04, le 2024-02-02, dans les 193 carreaux.
- **MNH LiDAR HD**, le 2025-04-02, dans les 193 carreaux. **Il manque en un seul endroit** : une bande de 737 m² au bord nord-ouest du carreau
  `936_6346` (0,07 % de sa surface), à 300 m environ à l'est du km 2,5. La hauteur des arbres et des toits y vient du **MNS corrélé**, une édition que
  le service ne date pas. Le vol n'en dépend pas.
- **Relief lointain**, RGE ALTI. En plus du 04 : 13, le 2022-12-16 ; 05, 26 et 84, le 2024-01-15 ; 06 et 83, le 2024-02-02.

La fabrique n'a pas cherché les arbres inconnus dans les 14 carreaux qui étaient déjà dans `dev`, faute de fichier brut. Ils citent tous le MNH
LiDAR HD du 2025-04-02 et portent tous des arbres ; aucun ne cite le MNS corrélé.

## Carreaux

193 carreaux et 61 carrés lointains. Ceux de Valensole sont partagés avec `lyon-valensole`, inchangés. La nouvelle fin en a fait huit, de `939_6311` à `941_6314`, et en a
retiré huit que plus aucune ligne ne demande, de `941_6310` à `945_6314`.

## Corrections

La fabrique n'a annoncé aucun trou du relief. Un seul carreau est corrigé à la main, le 2026-12-28 (choix de l'agent) : `938_6330`, propre à cette route.

Aux Mées, au pied des Pénitents (km 27 à 27,1), sept petits bâtiments de 6 à 11 m de côté ont dans la BD TOPO une hauteur de 31,6 à 58 m. L'altitude de leur
toit, lue sur photos aériennes (« Corrélation »), est celle de la falaise au-dessus d'eux ; quatre sont pourtant donnés pour un seul étage. Leur hauteur
est ramenée à celle que mesure le LiDAR HD, arrondie au demi-mètre, le pas du carreau, et jamais sous 3 m, un étage. Seule la hauteur change.

| Bâtiment (clé de la BD TOPO) | Avant | Après | Mesure du LiDAR HD |
|---|---|---|---|
| `BATIMENT0000000320990866` | 46 m | 3 m | 2,8 m |
| `BATIMENT0000000320990867` | 41,5 m | 3 m | 2,4 m |
| `BATIMENT0000000320990868` | 46,5 m | 4 m | 4,2 m |
| `BATIMENT0000000320990869` | 31,5 m | 3,5 m | 3,6 m |
| `BATIMENT0000000320990870` | 53 m | 5,5 m | 5,5 m |
| `BATIMENT0000000320990872` | 58 m | 4,5 m | 4,6 m |
| `BATIMENT0000000320991608` | 36,5 m | 3,5 m | 3,4 m |

La mesure est la médiane du MNS LiDAR HD sur l'emprise, moins la médiane du MNT LiDAR HD à moins de 6 m autour, tous deux lus au mètre le 2026-12-28 ; les
points au-dessus de 430 m, sur la falaise, sont écartés. Le MNH du même LiDAR ne peut pas servir ici : son sol passe sur la falaise, et il
rend des hauteurs négatives. La mesure reste approchée, à un mètre ou deux : elle tient sur 18 à 44 points par bâtiment.

`lieux.json` garde les sept hauteurs de la BD TOPO : `make.py ligne` le tire du service de l'IGN, pas des carreaux, et les y remettrait.
