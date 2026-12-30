# Sources de `agen-toulouse`

Données téléchargées le 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir `referentiel/SOURCES.md`. Toutes viennent de l'IGN,
sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `agen` et `toulouse` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

La route traverse le Lot-et-Garonne (47), le Tarn-et-Garonne (82), puis la Haute-Garonne (31).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 484 carreaux.
- **RGE ALTI**, par département : 47, le 2019-11-21 (82 carreaux) ; 82, le 2019-10-30 (312) ; 31, le 2024-11-26 (102). Les carreaux à cheval sur une limite citent les deux.
- **MNH LiDAR HD** : le 2024-12-20 (24 carreaux), le 2025-02-20 (119), le 2025-04-02 (81), le 2025-04-08 (3), le 2025-04-10 (95), le 2026-03-20 (9) et le 2026-07-10 (153).
- **MNS corrélé**, édition non datée par le service, dans 10 carreaux où le LiDAR HD a un trou, autour du confluent du Tarn et de la Garonne, du km 45,5 au km 48,4 : `532_6333`, `538_6334`,
  `542_6332`, `542_6333`, `542_6334`, `543_6332`, `543_6333`, `543_6334`, `544_6332` et `544_6333`.
- **Relief lointain**, RGE ALTI. En plus du 31, du 47 et du 82 : 46, le 2019-10-17 ; 32, le 2019-11-21 ; 33 et 40, le 2021-04-19 ; 12 et 24, le 2022-12-16 ; 09, 11 et 81, le 2024-11-26.

## Sans hauteur d'arbres

Trois carreaux n'ont aucune hauteur sur une petite part de leur surface, donc aucun arbre connu : `527_6336` (10,2 %), `527_6335` (4,0 %) et `528_6335` (2,7 %). Ils sont entre 0,7 et 1,5 km de la ligne,
vers les km 27 à 30, du côté de la centrale de Golfech. La fabrique n'a pas pu regarder les 8 carreaux partagés, dont les fichiers bruts ne sont pas ici.

## Carreaux

484 carreaux, dont 476 nouveaux, et 92 carrés lointains, dont 51 nouveaux. Les 8 autres carreaux et les 41 autres carrés lointains sont ceux de `toulouse-carcassonne`, déjà dans `dev`, inchangés :
les 8 carreaux entourent l'arrivée à Toulouse.

## Corrections

Aucune. La fabrique n'a annoncé aucun trou du relief, et tous les carreaux voisins se joignent.
