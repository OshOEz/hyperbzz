# Sources de `nantes-angers`

Données téléchargées les 2026-12-29 et 2026-12-30, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | Aucune |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `nantes` et `angers` de `noeuds.json`.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 407 carreaux.
- **RGE ALTI**, par département : 44, le 2022-12-20 (162 carreaux) ; 49, le 2023-01-12 (283). 38 carreaux portent les deux départements.
- **MNH LiDAR HD** : le 2025-07-21, de Nantes au km 47,9 (154 carreaux) ; le 2025-06-13, du km 47,9 à Angers (253 carreaux).
- **MNS corrélé**, que le service ne date pas : il comble les manques du LiDAR HD dans 36 carreaux, presque tous sur l'eau. Kilomètres concernés, jusqu'à un kilomètre de part et
  d'autre de la ligne : 74,7 à 75,7 ; 76,7 à 76,8 ; 77,9 à 79,5 ; 80,5 à 82,8 ; 84,1 à 84,2 ; 90,7 à 91,5 ; 98,5 à 100,2 ; 103,3 à 105,4 ; 107,3 à 108,3 ; 117,1 à 119,2 ;
  120,5 à 122,5. Sous la ligne même, il ne sert que du km 75,7 au km 75,8, du km 76,7 au km 76,8 et du km 81,3 au km 81,6.
- **Un trou des deux modèles**, au bord du lac de Maine : 1,8 % du carreau `430_6712` et 1,6 % du carreau `429_6712`, du km 120,5 au km 121,4. Aucun arbre n'y est connu.
- **Relief lointain**, RGE ALTI. En plus des deux départements ci-dessus : 56, le 2022-12-15 ; 35, le 2022-12-16 ; 53 et 72, le 2023-01-12 ; 37, le 2023-07-20 ; 79, 85 et 86, le
  2023-08-11.

## Carreaux

407 carreaux et 81 carrés lointains, tous faits pour cette route : aucun n'était dans `dev` avant elle.

## Corrections

Une, à la main, le 2026-12-30 : pour un point partagé par deux carreaux, le service de l'IGN a donné deux altitudes. Le carreau du sud prend celle de son voisin, pour que les bords
se joignent, comme dans `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `369_6692` | bord nord, 520 m à l'est du coin | 4,2 m | 4,5 m |

La fabrique n'a annoncé aucun mètre de la ligne sans hauteur connue.

## Ce que ces sources font de faux

- **Le marais de Goulaine** est une surface d'eau de nature « Marais », intermittente. Son contour, dans la BD TOPO, contient le château de Goulaine et 40 bâtiments en tout. Le
  moteur peint cette surface comme de l'eau : la route survole 5,6 km de ce faux lac (km 13,5 à 18,3 et km 19,7 à 20,6), et le château y a l'air inondé.
- **Un bâtiment dans la Loire**, à Nantes, 250 m après le km 1,5 : la BD TOPO range parmi les bâtiments un objet de 51 m sur 38, haut de 8 m, posé sur le fleuve. Sans doute un bateau
  ou un ponton ; pas vérifié. Le moteur en fait une maison à toit rouge.
