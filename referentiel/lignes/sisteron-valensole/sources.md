# Sources de `sisteron-valensole`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau et des ravins, et des points de passage près des lieux remarquables ; ses virages de plus de 30 degrés sont adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `sisteron` et `valensole` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

Toute la route est dans les Alpes-de-Haute-Provence (04).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 191 carreaux.
- **RGE ALTI**, 04, le 2024-02-02, dans les 191 carreaux.
- **MNH LiDAR HD**, le 2025-04-02, dans les 191 carreaux. **Il manque en un seul endroit** : une bande de 737 m² au bord nord-ouest du carreau
  `936_6346` (0,07 % de sa surface), à 300 m environ à l'est du km 2,5. La hauteur des arbres et des toits y vient du **MNS corrélé**, une édition que
  le service ne date pas. Le vol n'en dépend pas.
- **Relief lointain**, RGE ALTI. En plus du 04 : 13, le 2022-12-16 ; 05, 26 et 84, le 2024-01-15 ; 06 et 83, le 2024-02-02.

La fabrique n'a pas cherché les arbres inconnus dans les 14 carreaux qui étaient déjà dans `dev`, faute de fichier brut. Ils citent tous le MNH
LiDAR HD du 2025-04-02 et portent tous des arbres ; aucun ne cite le MNS corrélé.

## Carreaux

191 carreaux, dont 177 nouveaux, et 60 carrés lointains, dont 14 nouveaux. Les autres sont ceux de `lyon-valensole`, inchangés.

## Corrections

Aucune : aucun carreau n'a été retouché à la main, et la fabrique n'a annoncé aucun trou du relief.

**Des hauteurs fausses dans la BD TOPO, gardées telles quelles.** Aux Mées, au pied des Pénitents (carreau `938_6330`, km 27 à 27,1), sept petits
bâtiments de 6 à 11 m de côté y ont une hauteur de 31,6 à 58 m. L'altitude de leur toit, lue sur photos aériennes (« Corrélation »), est celle de la falaise
au-dessus d'eux ; quatre sont pourtant donnés pour un seul étage.
