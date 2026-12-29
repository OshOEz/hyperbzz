# Sources de `lille-amiens`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables ; ses virages de plus de 30 degrés sont adoucis | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `lille` et `amiens` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 485 carreaux.
- **RGE ALTI**, par département : 59, le 2021-09-20, dans 77 carreaux ; 62, le 2021-09-20, dans 254 ; 80, le 2019-07-09, dans 174. Vingt carreaux sont à
  cheval sur deux départements.
- **MNH LiDAR HD**, sous la ligne :
  - du km 0 au km 43,8, de Lille à Liévin : une édition que le service ne date pas (142 carreaux) ;
  - du km 43,9 au km 49,4 et du km 53,8 au km 56,5, autour de Souchez et de Lorette : le 2025-07-22 (25 carreaux) ;
  - du km 49,5 au km 53,7, à Vimy, puis du km 56,6 au km 130 : le 2025-08-06 (244 carreaux) ;
  - du km 130,1 à Amiens : le 2025-06-03 (74 carreaux).
- **Il ne manque nulle part** : le MNS corrélé ne sert pas, et aucun carreau n'est sans hauteur d'arbres.
- **Relief lointain**, RGE ALTI. En plus du 59, du 62 et du 80 : 60, le 2019-07-22 ; 02, le 2020-09-04 ; 76, le 2020-10-20.

## Carreaux

485 carreaux et 93 carrés lointains, tous nouveaux : aucun n'est partagé avec une ligne de `dev`.

## Corrections

Aucune : aucun carreau n'a été retouché à la main.
