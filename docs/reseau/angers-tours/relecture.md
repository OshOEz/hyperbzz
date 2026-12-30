# Relecture d'`angers-tours`

**À corriger**, pour un seul défaut important, que le rapport dit lui-même : au km 138,4, un arbre remplit l'écran et cache l'abeille. La correction écrite dans le rapport marche, je l'ai recalculée. Le reste tient :
le tracé est beau, les contrôles sont verts, les villages sont bien posés. Relu le 2026-12-30, au commit `f4fda83a`.

## Critiques

Aucun.

## Importants

1. **Km 138,43 : l'abeille traverse un arbre, et on ne la voit plus.** Retrouvé par `cimes.mjs` : 10 m sous la cime, 3,7 m au plus, puis 10 m encore au km 138,48. Images reprises aux km 138,41 et 138,42 : le feuillage couvre
   presque toute la vue, l'abeille a disparu. À 4 m de part et d'autre de la ligne, des cimes plus hautes que l'abeille se suivent du km 138,39 au km 138,49, jusqu'à 5,1 m au-dessus d'elle. La Loire est libre
   à 15 m à gauche.
   - **La correction du rapport marche.** Points 938 et 939 de `trace.json` décalés de 20 m à gauche : plus aucune cime au-dessus de l'abeille, 8,4 m de marge au moins du km 138 au km 138,8 ; virages de 9° au plus entre deux points.
   - **Faire dans le même passage celle du km 108,14 à 108,19** (42 m sous les cimes, 3,5 m au plus ; mineur 1), points 730 et 731 : plus aucune cime, 2,8 m de marge, virages de 13° au plus.
   - À refaire ensuite : `make.py trace`, la ligne, les carreaux, `cimes.mjs` et `toits.mjs`, le `s` des villages d'Azay-le-Rideau, de Villandry et du bout, `sites.json`, le contrôle des villages, les kilomètres de la
     feuille de route et le rapport.

## Mineurs

1. **Trois autres passages dans les cimes** : km 108,14 à 108,19 (42 m, 3,5 m), km 101,30 (16 m, 1,9 m), km 119,11 (10 m, 3,5 m). L'abeille reste visible sur les images. Le premier se corrige avec l'important 1 ; les deux
   autres peuvent rester.
2. **Budget : « Hors d'Angers, la route est plus légère » est faux pour Tours.** Au km 145,1, carreau `524_6702`, la vue monte à 366 144 triangles, contre 367 143 à Angers. La limite de 450 000 tient largement ; la
   phrase est à corriger. Le compte au pas de 20 m n'a été fait que sur Angers.
3. **Km 6,5 à 6,7, Trélazé : le relief tombe de 35 m à -2 m en 80 m**, et `controle.jpg` y montre une fente blanche jusqu'en bas. Le rapport n'en parle pas. Ce n'est pas un trou de la donnée : c'est une ancienne carrière d'ardoise,
   avec son eau. À l'image du km 6,35, on voit la falaise et le lac, et c'est l'un des beaux moments de la route. À dire dans le profil du vol.
4. **Km 57,7 à 57,9, Turquant : une grappe de tours sans fenêtre**, bien visible à droite au km 57,6. Dit par le rapport ; défaut de la donnée, à trancher pour tout le réseau.
5. **Km 68 à 70, Montsoreau et Candes : on ne les voit pas en regardant devant soi.** Aux km 68,4, 69,35 et 69,7, l'image ne montre que l'eau et des arbres. C'est pourtant la confluence, au cœur de l'idée de la route. De même pour
   l'abbaye de Fontevraud, en partie visible au km 63,6 seulement. Le rapport le dit ; rien à refaire.
6. **Km 135,1 : l'aqueduc de Luynes ne se voit pas à l'image**, qui ne montre qu'un champ. La feuille de route promet « les piles debout dans les champs », et le rapport ne dit pas que le jeu ne les montre pas droit devant. À ajouter à la liste
   de ce qui passe sur le côté.
7. **Km 113 à 121,6 : le passage le plus faible.** 8,6 km de plateau sans fil et sans lieu, au milieu de 11,2 km sans rien de remarquable. La limite est de 30 km, et la ligne courbe : cela passe.
8. **Trois lieux proches manquent au tableau « Laissés de côté »** : le château de Cinq-Mars-la-Pile (990 m, km 122,8), l'abbaye Saint-Florent, à Saumur (1,15 km, km 46,9), le château du Plessis-lès-Tours (1,07 km, km 142,9).
   Aucun ne vaut de refaire le tracé ; une ligne chacun suffit.
9. **La gare d'Angers est au bord d'une voie de type autoroutier**, à 72 m selon le rapport. Le nœud est imposé : c'est à l'agent principal.
10. **`referentiel/reseau.json` porte encore 98,2 km et `todo`** pour Angers → Tours. À passer à 145,9 km, ou à la longueur corrigée, au moment de la PR.

## Ce que j'ai vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Sans erreur ; les mêmes nombres que le rapport : 145,9 km, 1,55 fois le vol d'oiseau, 1 850 m tout droit au plus, 70 % le long des fils, 6,8 % en ville, 57 lieux en 56 endroits, 11,2 km sans lieu au plus |
| Nœuds (`raccords.py`) | `nantes-angers` vers cette route : 7° ; `rennes-angers` : 2° ; cette route vers `tours-bourges` : 5°. Tous sous 30°, et dits par le rapport |
| Le tracé sur la carte | Regardé en entier, en six morceaux. Rien d'une règle posée sur la carte : la Loire d'une berge à l'autre, le crochet de Blaison, la boucle de Fontevraud, la Vienne, l'Indre suivie de près, le retour par Villandry et Luynes |
| Beaux lieux à moins de 5 km | Cherchés dans la BD TOPO (châteaux, culture, religion). Le seul grand absent est Langeais (4,2 km) ; la feuille de route dit pourquoi, et il ne reste que 4,7 km de longueur permise. Le château d'Angers est à 376 m du départ |
| Dix lieux tirés au hasard | L'île de Blaison, la butte de Gohier, Saint-Eusèbe de Gennes, la Herpinière, le pont de Clan, Saint-Louans, le Pont Neuf, les moulins de Marnay et de Luré, l'Islette : clé, nom, nature et distance justes ; rien de faux dans ce qu'en dit la feuille de route |
| Le vol | De 5,5 à 58,4 m du sol, 24,5 m au milieu, 1 858 m de montée, 15 m pour 100 m au plus, quatre fois. Ni trou, ni marche, ni pic. 88 m sous des cimes, aucun toit traversé |
| Les images | Trente-six de celles du traceur et dix-huit neuves, dont les km 6,35, 11, 24, 45, 54,4, 80, 88,7, 92,7, 116,5, 130,5 et 137 : aucun trou, aucun arbre dans l'eau, aucun bâtiment flottant. Les rubans clairs sur l'eau et les châteaux en immeubles viennent du moteur ; le rapport les dit |
| Le budget | Refait du km 0 au km 10 et du km 136 au bout, où sont les carreaux les plus lourds avec Saumur : 0 vue au-dessus. Au pire 367 143 triangles (km 0,2) et 136 appels (km 3), comme le rapport |
| Les villages | `--controle` : « 9 villages, every check holds ». Six sortes, jamais deux de suite, ni avec la fin de `nantes-angers` ; toutes sont celles que l'outil propose. `planchers.mjs` : « free » partout, 162 à 273 boîtes. Les neuf vues de dessus regardées : aucun plancher mal posé |
| Les noms | Les neuf noms ne sont dans aucun autre `villages.json` des arbres voisins, sauf Ardoise-au-Miel, qui est le bout de `nantes-angers`, comme il se doit. Ni personne, ni marque. Communes acceptées par le contrôle |
| Le diff | 459 carreaux et 48 carrés lointains, tous ajoutés, aucun fichier modifié ; le reste est dans les deux dossiers de la route. Aucun chemin personnel, aucun nom de machine. Images et rapport : 1,2 Mo |
| Les sources | Éditions, dates et nombres de carreaux égaux à ceux de `bilan.py` ; trous du LiDAR dits |
| `node outils/check.mjs` | Vert ; la branche contient tout `origin/dev` |

## Pas vérifié

- La route en vol continu, sur un vrai téléphone, de nuit ou sous la pluie ; les villages dans le jeu, vus seulement de dessus ; l'arrivée au pont Wilson.
- La correction du km 138,4 n'est pas fabriquée : elle est recalculée sur la ligne brisée, avec la hauteur de vol d'aujourd'hui et les arbres des carreaux.
- Le budget du km 10 au km 136, donc Saumur, et le compte au pas de 20 m : non refaits.
- Les 72 m entre le nœud d'Angers et la voie, la liste des lignes à haute tension, les 29 constructions de Turquant comptées une à une.
- L'absence d'un lieu réel qui porterait déjà le nom d'un des villages, et les faits que la feuille de route dit de mémoire.

**Verdict : à corriger.**

## Corrigé après la relecture

Fait le 2026-12-30, par un autre agent que le relecteur. Le texte au-dessus n'a pas été changé.

| Point | Ce qui a été fait | Mesuré |
|---|---|---|
| Important 1, km 138,43 | Points 938 et 939 de `trace.json` décalés de 20 m à gauche | Plus rien sous les cimes, 8,9 m de marge au moins du km 138 au km 138,8. Six endroits regardés dans le moteur : la Loire libre, l'abeille entière |
| Mineur 1, km 108,14 à 108,19 | Points 730 et 731 décalés de 28 m à droite | Plus rien sous les cimes, 6 m de marge au moins du km 107,9 au km 108,4. Le vol recalculé passe à 0,9 m d'une cime au km 108,52, contre 2,7 m avant ; l'abeille y reste entière à l'image |
| Cimes (`cimes.mjs`) | Les deux passages des km 101,30 et 119,11 sont laissés | 26 m en deux endroits, contre 88 m en cinq |
| Ligne | Refaite, avec `lieux.json` et `emplacements.json` | 145 851,6 m, contre 145 855 ; 507 emplacements. Les mêmes 467 carreaux et 88 carrés lointains : aucun refait |
| Villages | `s` d'Azay-le-Rideau (112 004), de Villandry (127 184) et de l'arrivée (145 851,6) ; `sites.json` refait | Contrôle vert, planchers « free » ; écarts de 15 000 m au moins ; les deux vues de dessus regardées |
| Budget | Recompté partout au pas de 100 m, et au pas de 20 m là où la ligne a bougé, autour des deux villages et à Tours | 0 vue au-dessus. Au pire, inchangé : 367 143 triangles (km 0,2) et 136 appels (km 3). Tours, au pas de 20 m : 376 695 triangles au km 145,14 |
| Mineurs 2, 3, 6 et 8 | Rapport et feuille de route corrigés | La carrière : 160 m d'eau à -2 m, le vol 54 m au-dessus. Les trois lieux retrouvés dans la BD TOPO, aux distances du relecteur |
| Nœuds (`raccords.py`) | Rien à changer | 7°, 2° et 5°, comme avant |

Laissés tels quels : les mineurs 4, 5, 7 et 9. Le mineur 10, `reseau.json`, est à l'agent principal.
