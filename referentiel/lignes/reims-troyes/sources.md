# Sources de `reims-troyes`

Données téléchargées les 2026-12-28 et 2026-12-29, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau, les lacs et le canal suivis, et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent) | Aucune |
| `sites.json` | Les places des planchers, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `reims` et `troyes` de `noeuds.json`, recopiés tels quels.

## Éditions et dates

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 557 carreaux.
- **RGE ALTI**, par département : 51, le 2019-10-14 (347 carreaux) ; 10, le 2021-11-04 (192) ; 52, le 2019-02-19 (30). Un carreau à cheval sur une limite en cite deux.
- **MNH LiDAR HD** : le 2025-03-12 (207 carreaux), le 2025-08-28 (2), le 2025-08-29 (81), le 2026-04-28 (19), le 2026-04-30 (224) et le 2026-05-19 (23).
- **MNS corrélé**, sans date donnée par le service, là où le LiDAR HD est vide : 39 carreaux, du km 123,1 au km 125,5, dans la plaine de Brienne, puis sur les
  lacs de l'Aube et de la Seine, du km 131,9 au km 133, du km 136 au km 143,3, du km 145,2 au km 147,3 et du km 148,6 au km 150,6. Dans les 20 m sous la ligne, il
  ne donne la hauteur que du km 133 au km 133,1, du km 140,3 au km 141, du km 145,1 au km 145,2 et au km 146,2.
- **Relief lointain**, RGE ALTI. En plus du 51, du 10 et du 52 : 55, le 2018-12-07 ; 08, le 2019-10-14 ; 02, le 2020-09-04 ; 77, le 2021-03-03 ; 88, le 2021-09-24 ; 89, le
  2022-12-08 ; 21, le 2023-08-08.

## Aucun arbre connu près de Maizières

Du km 122,7 au km 125,5, ni le LiDAR HD ni le MNS corrélé n'ont de donnée : aucun arbre n'y est connu. Parts sans donnée : `815_6813`, 99,9 % ; `815_6812`, 89,8 % ;
`816_6813`, 76,4 % ; `815_6814`, 55,8 % ; `816_6814`, 25,8 % ; `814_6813`, 8,9 % ; `814_6812`, 5,9 %. Sous la ligne, du km 122,9 au km 124,3, la fabrique a supposé des
arbres de 20 m : le vol n'y descend pas plus bas.

## Carreaux

557 carreaux, dont 548 nouveaux, et 110 carrés lointains, dont 68 nouveaux. Les autres étaient déjà dans `dev`, inchangés : `troyes-auxerre` les a apportés, avec d'autres routes.

## Corrections

Trois, à la main, le 2026-12-29 : pour trois points partagés par deux carreaux, le service de l'IGN a donné deux altitudes. Le carreau de l'ouest ou du sud prend celle de
son voisin, pour que les bords se joignent, comme dans `referentiel/SOURCES.md`.

| Carreau corrigé | Point | Avant | Après |
|---|---|---|---|
| `784_6886` | bord est, 370 m au sud du coin nord-est | 105,1 m | 105,0 m |
| `804_6864` | bord nord, 460 m à l'est du coin | 85,0 m | 84,9 m |
| `806_6803` | bord nord, 140 m à l'est du coin | 145,7 m | 145,9 m |

La fabrique n'a annoncé ni trou ni fissure du relief.
