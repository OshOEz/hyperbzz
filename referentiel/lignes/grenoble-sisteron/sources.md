# Sources de `grenoble-sisteron`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau et des lacs, des points de passage près des lieux remarquables, et des pentes douces cherchées sur le relief ; ses virages de plus de 30 degrés sont adoucis | BD TOPO, RGE ALTI |
| `fils.json` | Les cours d'eau et les lacs suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json`, `sites.json` | Les gares et les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |
| `feuille-de-route.md` | Les tronçons, les villages et les lieux, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `grenoble` et `sisteron` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 514 carreaux.
- **RGE ALTI**, par département : 05 et 38, le 2024-01-15 ; 04, le 2024-02-02. L'Isère (38) porte la ligne jusqu'au km 69,7, les Hautes-Alpes (05) du
  km 67,5 au km 161,4, les Alpes-de-Haute-Provence (04) à partir du km 140,7 ; les bornes se chevauchent, parce qu'un carreau peut toucher deux départements.
- **MNH LiDAR HD** : le 2025-03-25 du km 0 au km 34 (106 carreaux), le 2025-02-20 du km 34,1 au km 108,2 (230), le 2025-04-02 du km 108,3 à la fin (178).
- **Relief lointain**, RGE ALTI, 100 carrés. En plus des trois départements de la route : 73, le 2020-10-15 ; 13, le 2022-12-16 ; 01, le 2023-08-08 ;
  26 et 84, le 2024-01-15 ; 83, le 2024-02-02.

## Le LiDAR HD manque par taches, autour du lac du Sautet

Du **km 59 au km 62,1**, dans huit carreaux, la hauteur des arbres et des toits vient par endroits du **MNS corrélé**, une édition que le service ne
date pas. Sous la ligne elle-même, seulement au km 60 et du km 60,7 au km 61,3. Part de chaque carreau :

| Carreau | Part | Carreau | Part |
|---|---|---|---|
| `931_6416` | 3,78 % | `930_6417` | 0,65 % |
| `931_6415` | 2,12 % | `931_6417` | 0,32 % |
| `930_6415` | 2,07 % | `931_6413` | 0,07 % |
| `930_6416` | 0,81 % | `929_6410` | moins de 0,01 % |

Aucun arbre n'est inconnu : le MNS corrélé répond partout où le LiDAR HD se tait.

## Carreaux

514 carreaux, dont 493 nouveaux et 21 déjà dans `dev` : 13 communs avec `gap-sisteron`, 8 avec `annecy-grenoble`. Et 100 carrés lointains, dont un seul nouveau.

## Corrections

Deux, à la main, le 2026-12-28 : pour deux points partagés par deux carreaux, le service de l'IGN a donné deux altitudes. Le carreau de l'ouest ou du
sud prend celle de son voisin, pour que les bords se joignent, comme dans `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `913_6446` | bord est, 405 m au sud du coin nord-est | 287,4 m | 288,5 m |
| `928_6409` | bord nord, 395 m à l'est du coin | 994,0 m | 996,3 m |

La fabrique n'a annoncé aucun trou du relief. Deux défauts des données sont gardés tels quels.

- **Le barrage du Sautet est compté deux fois** (carreau `929_6417`, km 58,7 à 58,8). Au même endroit, le RGE ALTI donne le haut du barrage comme sol, à
  758 m, et le MNH LiDAR HD donne 118 m de hauteur au-dessus du fond de la gorge. La fabrique ajoute les deux : 876 m, au lieu de 767 m environ, sur une
  tache de 20 m sur 27. Aucun arbre n'en vient : la fabrique écarte ce qui dépasse 60 m. Le vol, lui, monterait
  par-dessus ce faux sommet : le tracé passe donc jusqu'à 57 m au nord du barrage, du km 58,3 au km 59,1, hors de la tache (choix de l'agent).
- **Des hauteurs de bâtiment trop fortes dans la BD TOPO.** À moins de 600 m de la ligne, 24 bâtiments ont au moins 10 m de plus que ce que le LiDAR HD
  voit au même endroit. Les plus proches de la ligne : six maisons au bord de la retenue de Saint-Pierre-Cognet (carreau `925_6419`, km 53,3 à 53,7), 23 à 31 m
  écrits pour 12 à 15 m mesurés.
