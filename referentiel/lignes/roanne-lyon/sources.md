# Sources de `roanne-lyon`

Données téléchargées le 2026-12-28, par la même fabrique, avec les mêmes fichiers et les mêmes transformations que les autres lignes : voir
`referentiel/SOURCES.md`. Toutes viennent de l'IGN, sous Licence Ouverte 2.0. Le RPG est publié par l'ASP et l'IGN, sous la même licence.

| Fichier | Contenu | Sources |
|---|---|---|
| `trace.json` | Le tracé, dessiné pour Hyperbzz (choix de l'agent) : l'axe des cours d'eau, adouci, et des points de passage près des lieux remarquables | BD TOPO |
| `fils.json` | Les cours d'eau suivis et les lieux survolés, par leur clé dans la BD TOPO ; lu par `make.py trace` | BD TOPO |
| `feuille-de-route.md` | Les tronçons et les lieux, pour le lecteur | BD TOPO, RGE ALTI |
| `villages.json`, `sites.json` | Les villages d'abeilles, inventés pour Hyperbzz ; leurs places, calculées depuis les carreaux par `outils/villages.mjs` | Les carreaux |

Les deux bouts sont les nœuds `roanne` et `lyon` de `noeuds.json`, recopiés tels quels. Celui de Lyon est le premier point de `lyon-valensole`.

La fin, depuis le km 102,6, a été redessinée le 2026-12-29 (choix de l'agent), pour rejoindre le nouveau départ de `lyon-valensole`. Aucun carreau n'a été fabriqué pour elle.

## Éditions et dates

La route est dans la Loire (42) jusqu'à la ligne de partage des eaux, vers le km 49, puis dans le Rhône (69).

- **BD TOPO**, 2026-09-15, et **RPG 2025**, publié le 2026-09-29, dans les 332 carreaux.
- **RGE ALTI**, par département : 42, le 2024-01-15 (162 carreaux) ; 69, le 2023-07-28 (175 carreaux). Un carreau à cheval sur la limite cite les deux.
- **MNH LiDAR HD** : le 2025-01-14 (80 carreaux), le 2025-02-20 (80), le 2025-08-06 (164) et le 2025-09-15 (8).
- **MNS corrélé**, sans date donnée par le service, là où le LiDAR HD est vide : trois carreaux, tous sur le lac de Villerest. `779_6540` et `779_6541`, du
  km 12,2 au km 13 ; `781_6535`, du km 18,7 au km 19,9. Le trou ne touche plus la bande de 20 m sous la ligne : aucune hauteur du vol ne vient de là.
- **Relief lointain**, RGE ALTI. En plus du 42 et du 69 : 63, le 2021-01-22 ; 43, le 2022-12-16 ; 01, le 2023-08-08 ; 03 et 71, le 2023-08-10 ; 07, 26 et 38,
  le 2024-01-15.

Aucun arbre inconnu n'a été annoncé. La fabrique n'a pas cherché dans les 12 carreaux déjà dans `dev`, faute de fichier brut.

## Carreaux

332 carreaux, dont 318 fabriqués pour cette route, et 78 carrés lointains, dont 35. Les autres, 14 carreaux autour de Lyon et 43 carrés lointains, étaient déjà dans
`dev`, inchangés.

## Défaut connu du MNS corrélé

Près du km 12, il voit une surface plate à 36 m au-dessus du lac de Villerest, là où il n'y a que de l'eau. Le premier tracé la touchait, et le vol montait de
34 m pour rien. Depuis la relecture, la ligne passe plus à l'ouest, de 45 m au plus, et reste entre 318 et 324 m. Il en reste deux faux arbres de 37,5 m dans
l'eau du carreau `779_6541`, à 125 m environ de la ligne.

## Défaut connu du MNH LiDAR HD

Au km 26,8, un pont franchit le lac, 22 m au-dessus de l'eau. Le MNH donne son tablier comme une hauteur au-dessus du sol, et la fabrique y lit une file de 27 faux
arbres de 21,5 à 22,5 m, dans l'eau du carreau `786_6531`.

## Corrections

Aucune à la main : le faux pic du km 12 a été évité en déplaçant le tracé. Aucun carreau n'a été retouché à la main, et la fabrique n'a annoncé aucun trou du relief.
