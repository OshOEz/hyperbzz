# Sources de `le-havre-rouen`

Données téléchargées le 2026-12-28 et le 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe de la Seine et du canal de Tancarville, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `villages.json` | Les six gares et les noms de leurs villages, inventés pour Hyperbzz (choix de l'agent) ; les communes citées | BD TOPO, ADMIN EXPRESS |
| `sites.json` | Les places des planchers, calculées depuis les carreaux par `outils/villages.mjs` | Celles des carreaux |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |

Les deux bouts sont les nœuds `le-havre` et `rouen` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

Un carreau compte dès qu'il est à moins de 900 m de la ligne : les bornes se chevauchent.

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 363 carreaux.
- **RGE ALTI**, par département : 76, le 2020-10-20, dans 315 carreaux, sur toute la route ; 14, le 2023-01-03, dans 5 carreaux (du km 20,4 au km 23,8) ; 27, le 2022-12-21, dans
  74 carreaux (du km 20,6 au km 82,8). Un carreau peut toucher deux départements.
- **MNH LiDAR HD** : le 2025-10-29 dans 147 carreaux (jusqu'au km 68), le 2025-09-26 dans 70 (du km 18,3 au km 56,8), le 2024-12-20 dans 42 (du km 66,2 au km 99,5),
  le 2024-11-26 dans 103 (du km 74,8 à la fin).
- **MNS corrélé**, une édition que le service ne date pas, dans 14 carreaux.
- **Relief lointain**, RGE ALTI, 75 carrés. En plus des trois départements de la route : 60, le 2019-07-22 ; 78 et 95, le 2019-12-09 ; 80, le 2019-07-09.

## Le LiDAR HD manque par taches, le long de la Seine

La hauteur des arbres et des toits y vient par endroits du MNS corrélé. Sous la ligne : du km 21,3 au km 21,7, du km 67,1 au km 69,3, du km 83,8 au km 84,4, du km 87,6 au km 88,5,
du km 98,6 au km 99,4 et du km 99,7 au km 100,6. Les carreaux : `502_6928`, `536_6938`, `537_6938`, `540_6930`, `541_6926`, `542_6925`, `542_6926`, `544_6927`, `545_6927`,
`545_6931`, `549_6931`, `549_6932`, `550_6931` et `558_6927`.

La fabrique n'annonce aucun arbre inconnu : le MNS corrélé répond partout où le LiDAR HD se tait. Elle n'a pas pu regarder les 9 carreaux déjà dans `dev`, ceux du centre de Rouen, fabriqués
pour `rouen-paris` : ils gardent les sources dites pour cette ligne.

## La mer et l'estuaire

La fabrique met à 0 m l'eau qui n'est dans aucune commune, près d'une côte. L'estuaire est donc à 0 m jusqu'au km 25,93, où la Seine entre dans une commune ; au-delà, elle garde l'altitude du
RGE ALTI, 3,3 m plus bas, et remonte doucement jusqu'à − 0,5 m vers Duclair. La marche est dans les données, telle que la règle la produit : rien n'a été corrigé à la main.

## Carreaux

363 carreaux, dont 354 nouveaux, et 75 carrés lointains, dont 33 nouveaux.

## Corrections

Aucune. La fabrique n'a annoncé aucun trou du relief.
