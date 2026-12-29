# Sources de `limoges-clermont`

Données téléchargées les 2026-12-28 et 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau et le lac suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `limoges` et `clermont` de `noeuds.json`, recopiés tels quels. La commune citée pour chaque village est celle dont le contour, dans
ADMIN EXPRESS, contient la gare.

## Éditions et dates

La route traverse la Haute-Vienne (87), la Creuse (23), puis le Puy-de-Dôme (63).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 673 carreaux.
- **RGE ALTI**, par département : 87, le 2021-10-26 (194 carreaux) ; 23, le 2021-01-13 (280) ; 63, le 2021-01-22 (223). Les carreaux à cheval sur une limite citent
  deux départements.
- **MNH LiDAR HD** : le 2025-06-30 (212 carreaux), le 2025-07-24 (115), le 2025-08-06 (87), le 2025-09-19 (109) et le 2026-11-05 (127).
- **MNS corrélé**, édition non datée par le service : il comble le LiDAR HD dans une partie de 36 carreaux. Le long de la ligne :

| Km | Où | Carreaux |
|---|---|---|
| 39,4 à 41,7 | Le lac du barrage de Fleix, sur la Maulde | `574_6533` à `578_6533` |
| 59,7 à 61,1 | Le lac de Vassivière, après l'île | `595_6524`, `595_6525`, `596_6524`, `596_6525` |
| À côté de la ligne | Le plateau de Gentioux | `610_6522`, `610_6523`, `611_6521`, `611_6522`, `612_6522` |
| 100,5 à 105,2, puis 106 à 107,1, puis 107,7 à 109,2 | La Creuse, de Felletin à Aubusson | `633_6535`, `634_6533` à `634_6540`, `635_6533` à `635_6541` |
| 168,5 à 171,2 | La vallée noyée du Sioulet, vers le lac des Fades | `679_6533`, `679_6534`, `680_6533`, `680_6534` |

- **Sans aucune hauteur d'arbres**, ni LiDAR HD ni MNS corrélé : 2 % du carreau `635_6537`. Le long de la ligne : du km 105,1 au km 105,2 et du km 106 au km 106,3, dans la
  gorge de la Creuse. Aucun arbre n'y est dessiné. Pour calculer le vol, la fabrique y a supposé des arbres de 20 m, au km 104,2.
- **Relief lointain**, RGE ALTI. En plus du 87, du 23 et du 63 : 19, le 2019-09-09 ; 15, le 2022-09-29 ; 24, 36 et 43, le 2022-12-16 ; 18, le 2023-01-03 ;
  16, le 2023-07-28 ; 03, le 2023-08-10 ; 86, le 2023-08-11 ; 42, le 2024-01-15.

## Carreaux

673 carreaux, dont 663 nouveaux, et 112 carrés lointains, dont 71 nouveaux. Les 10 autres carreaux et les 41 autres carrés lointains sont ceux de lignes déjà dans `dev`,
inchangés : les 10 carreaux sont ceux de `clermont-saint-etienne`, autour de Clermont-Ferrand.

## Corrections

Aucune altitude n'a été corrigée à la main. La fabrique n'a annoncé aucun trou du relief. Une recherche des fosses et des pics de plus de 25 m, larges de moins de 40 m, en trouve dans
14 carreaux ; les neuf les plus proches de la ligne ont été relus point par point : ce sont des parois de gorge et des éperons, sans valeur isolée. Les cinq autres sont à plus de 500 m de la ligne.
