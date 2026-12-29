# Sources de `troyes-auxerre`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz | Aucune, sauf le nom des communes : ADMIN EXPRESS |
| `sites.json` | La place des planchers, calculée depuis les carreaux par `outils/villages.mjs` | Les carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `troyes` et `auxerre` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route est dans l'Aube (10), puis dans l'Yonne (89).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 338 carreaux.
- **RGE ALTI**, par département : 10, le 2021-11-04, dans 159 carreaux ; 89, le 2022-12-08, dans 191. Douze carreaux portent les deux.
- **MNH LiDAR HD** : le 2025-07-03 dans 261 carreaux, le 2026-05-19 dans 77. **Il ne manque nulle part** : aucun carreau n'a eu besoin du MNS corrélé, et
  aucun arbre n'est inconnu.
- **Relief lointain**, RGE ALTI. En plus du 10 et du 89 : 52, le 2019-02-19 ; 51, le 2019-10-14 ; 77, le 2021-03-03 ; 18 et 45, le 2023-01-03 ; 58, le
  2023-08-01 ; 21, le 2023-08-08.

## Carreaux

338 carreaux, tous nouveaux, et 78 carrés lointains, dont 49 nouveaux ; les autres étaient déjà dans `dev`, inchangés.

## Corrections

Aucun carreau n'est corrigé à la main, et la fabrique n'a annoncé aucun trou du relief. Cinq hauteurs de la BD TOPO sont pourtant fausses à Auxerre, dans
deux carreaux partagés avec d'autres routes. Elles sont laissées telles quelles : le rapport, `docs/reseau/troyes-auxerre/rapport.md`, donne leurs places et leurs mesures.
