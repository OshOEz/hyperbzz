# Sources du référentiel

À garder avec les fichiers de ce dossier.

```text
Référentiel Hyperbzz, CC BY 4.0. Données dérivées et simplifiées à partir de :
- RGE ALTI®, IGN — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RGE-ALTI
- MNH LiDAR HD, IGN — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNH-LIDAR-HD
- BD TOPO®, IGN, édition du 2026-09-15 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO
- ADMIN EXPRESS COG, IGN, édition 2026 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_ADMIN-EXPRESS
Licence Ouverte / Open Licence 2.0 (Etalab). L'IGN ne cautionne pas ce projet.
```

## `lignes/lyon-valensole/`

Données téléchargées le 2026-12-26 par `python3 fabrique/make.py ligne lyon-valensole`.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : les villes, puis un point tous les 1,5 km environ, au plus bas des vallées | RGE ALTI ; chefs-lieux d'ADMIN EXPRESS |
| `ligne.json` | Un point tous les 100 m : position, cap, altitude de vol | RGE ALTI, MNH LiDAR HD |
| `lieux.json` | Communes, eau, dénivelé par kilomètre, bâtiments hauts ou remarquables | ADMIN EXPRESS, BD TOPO, RGE ALTI |

Éditions le long de la ligne :

- **RGE ALTI**, pas de 1 m, par département : 69, le 2023-07-28 ; 07, 26, 38 et 84, le 2024-01-15 ;
  13, le 2022-12-16 ; 04, le 2024-02-02. Ces dates sont celles des archives ; le service en ligne,
  utilisé ici, n'affiche pas la sienne.
- **MNH LiDAR HD**, par dalle de 1 km : du 2024-10-24 au 2026-03-27. Aucun trou sous la ligne.
- **ADMIN EXPRESS COG** : communes au 2026-01-01, population du recensement de 2023 (Insee).

Transformations :

- relief lu au pas de 5 m, hauteur des arbres et des toits au pas de 1 m ;
- altitude de vol : 5,5 m au moins au-dessus du point le plus haut sur 20 m de large, pente de 15 % au
  plus ;
- `heading` compté depuis le nord géographique, comme la direction du vent ;
- un cours d'eau est placé là où la ligne croise son axe, une fois par kilomètre au plus (choix de
  l'agent). Sa largeur est la classe donnée par la BD TOPO : elle range par endroits le Rhône « entre 15
  et 50 m », alors qu'il est plus large ;
- la largeur d'un plan d'eau est la longueur survolée.
