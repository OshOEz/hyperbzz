# Sources de `saint-etienne-vienne`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `saint-etienne` et `vienne` de `noeuds.json`, recopiés tels quels. Celui de Vienne est un point de `lyon-valensole`.

## Éditions et dates

La route est dans la Loire (42), puis dans le Rhône (69), et finit dans l'Isère (38), à Vienne.

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 200 carreaux.
- **RGE ALTI**, par département : 42 et 38, le 2024-01-15 (143 et 12 carreaux) ; 69, le 2023-07-28 (62 carreaux). Un carreau à cheval sur une limite cite
  les deux.
- **MNH LiDAR HD** : le 2025-02-20 (40 carreaux), le 2025-02-27 (93) et le 2025-08-06 (67). **Il ne manque nulle part** : aucun carreau ne cite le MNS
  corrélé, et la fabrique n'a annoncé aucun arbre inconnu.
- **Relief lointain**, RGE ALTI. En plus du 42, du 69 et du 38 : 63, le 2021-01-22 ; 43, le 2022-12-16 ; 01, le 2023-08-08 ; 07 et 26, le 2024-01-15.

La fabrique n'a pas cherché les arbres inconnus dans les 13 carreaux qui étaient déjà dans `dev`, faute de fichier brut. Ils citent tous le MNH LiDAR HD.

## Carreaux

200 carreaux, dont 187 nouveaux, et 61 carrés lointains, dont 10 nouveaux. Les autres, 13 carreaux autour de Vienne et 51 carrés lointains, sont ceux de
`lyon-valensole`, inchangés.

## Corrections

Aucune : aucun carreau n'a été retouché à la main, et la fabrique n'a annoncé aucun trou du relief.
