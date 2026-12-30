# Sources de `chalon-lyon`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons, les lieux et les villages, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json` | Les villages d'abeilles, inventés pour Hyperbzz (choix de l'agent) | aucune |
| `sites.json` | Les places des villages, calculées depuis les carreaux par `outils/villages.mjs` | les carreaux |

Les deux bouts sont les nœuds `chalon` et `lyon` de `noeuds.json`, recopiés tels quels. Celui de Lyon est le premier point de `lyon-valensole`.

La fin, depuis le km 180,1, a été redessinée le 2026-12-29 (choix de l'agent), pour rejoindre le nouveau départ de `lyon-valensole`. Aucun carreau n'a été fabriqué pour elle.

## Éditions et dates

La route traverse la Saône-et-Loire (71), l'Ain (01) et le Rhône (69).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 582 carreaux.
- **RGE ALTI**, par département : 71, le 2023-08-10 (352 carreaux) ; 69, le 2023-07-28 (196) ; 01, le 2023-08-08 (111). Un carreau à cheval sur une
  limite cite les deux.
- **MNH LiDAR HD** : le 2025-02-20 (190 carreaux), le 2025-05-22 (86), le 2026-04-28 (57), le 2026-07-07 (107), le 2026-08-07 (3) et le 2026-09-04 (139).
- **MNS corrélé**, sans date donnée par le service, là où le LiDAR HD a des mètres vides : quatre carreaux, tous sur la Saône. `848_6619`, `849_6620` et
  `849_6621`, du km 17,6 au km 18,7, près de Gigny ; `842_6629`, près du km 4,6, hors de la ligne. Les trous sont petits : 1 % du plus touché.
- **Relief lointain**, RGE ALTI. En plus du 71, du 69 et du 01 : 43, le 2022-12-16 ; 58, le 2023-08-01 ; 21 et 39, le 2023-08-08 ; 03, le 2023-08-10 ;
  07, 26, 38 et 42, le 2024-01-15.

Aucun arbre inconnu n'a été annoncé. La fabrique n'a pas regardé 9 carreaux déjà dans `dev`, faute de fichier brut.

## Carreaux

582 carreaux, dont 569 fabriqués pour cette route, et 102 carrés lointains, dont 46. Les autres, 13 carreaux autour de Lyon et 56 carrés lointains, étaient déjà dans
`dev`, inchangés.

## Défaut connu du MNH LiDAR HD

Il donne le tablier des ponts comme une hauteur au-dessus du sol, et la fabrique y lit des arbres. En dix-sept endroits de la route, huit ou plus
se dressent sur un pont, dans l'eau ; à Chalon, le nœud est sur l'un d'eux, le pont Saint-Laurent. Quelques hauteurs de plus de 40 m, à l'écart de la ligne, sont sans doute des pylônes ou
des grues : 53 m au km 4,2, à 160 m ; jusqu'à 58 m au km 162,3, à 450 m.

## Corrections

Aucune à la main. La fabrique n'a annoncé aucun trou du relief.
