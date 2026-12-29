# Relecture de `auxerre-chalon`

**À corriger**, pour un seul défaut important : au km 85,8, l'abeille vole 140 m dans la forêt, et le remède écrit dans le rapport ne suffit pas. Aucun défaut critique, sept mineurs.
Le reste est solide : le tracé est beau, les nombres du rapport sont justes, les villages sont bien posés.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `e08510a2`, par un relecteur qui n'a pas tracé la route.

## Critiques

Aucun.

## Importants

1. **Km 85,79 à 85,93 : l'abeille traverse un bois dessiné, jusqu'à 20,5 m sous la cime.** Mesure refaite tous les 2 m : 140 m, soit 20 secondes. L'image du km 85,75 le montre : une couronne
   bouche l'écran, on ne voit plus l'abeille. Le rapport le dit lui-même, en tête.
   - **La cause** : le LiDAR HD donne 0 m de végétation sous la ligne du km 85,80 au km 85,92, sans doute une coupe. Le moteur, lui, sème le bois entier à sa hauteur médiane. La ligne est donc
     juste ; c'est le dessin qui ne l'est pas.
   - **Pourquoi important ici**, quand d'autres relectures ont classé le même défaut mineur : c'est le plus profond relevé dans celles que j'ai lues (13,5 m sur `grenoble-sisteron`), l'écran est
     aveugle, et la correction change le kilomètre des sept villages qui suivent. Une gare ne bouge plus une fois en production : c'est maintenant ou jamais.
   - **Le remède du rapport, 60 m à gauche, ne suffit pas.** Il compare les cimes à la hauteur de vol d'aujourd'hui. Or la fabrique recalcule cette hauteur sur le LiDAR, et l'abeille redescendrait dans la
     même trouée. Estimé avec le sol et le LiDAR HD, 5,5 m au-dessus du plus haut point d'une bande de 20 m, sans le lissage de la pente :

     | Décalage à gauche | Au plus sous la cime, du km 85,80 au km 85,92 |
     |---|---|
     | 0 m | 32 m |
     | 60 m | 13 m |
     | 80 m | 8 m |
     | **100 m** | **jamais dessous** (3 m de marge au moins ; 4 m dessous, au km 85,78) |

     Le lissage relève le vol : les vrais chiffres seront plus petits (20,5 m aujourd'hui pour 32 m estimés).
   - **À faire** : décaler le tracé d'une centaine de mètres à gauche, vers la Cure, du km 85,75 au km 85,95, avec un raccord doux ; refaire la ligne, les carreaux si la liste change, les villages, puis
     recompter les passages sous les cimes. L'IGN répondait normalement pendant cette relecture. Si le passage reste sous les cimes, l'écrire avec la nouvelle mesure : le remède est alors dans le moteur,
     et la route peut partir.

## Mineurs

1. **Six autres passages sous des cimes dessinées, 166 m en tout**, retrouvés aux mêmes endroits : km 191,86 à 191,90 (10 m), 85,40 à 85,43 (6 m), 89,16 (3,9 m), 119,85 à 119,95 (2,2 m), 17,02 à 17,09 (1,9 m),
   54,93 (1,3 m). Le rapport les dit tous. Le passage du km 85,4 peut se corriger avec celui du km 85,8.
2. **Km 65,3 : le château de Bazoches, à 2,8 km, est manqué, et la feuille de route n'en dit rien.** C'est le plus grand lieu manqué à moins de 5 km. L'aller-retour coûterait environ 5,6 km : 235,1 km, sous le plafond de
   237,8 km. Il quitterait la Cure, qui est l'idée de la route : le choix se défend, mais il faut l'écrire.
3. **Le rapport se trompe sur les plus forts virages.** Il cite 54° au km 68,2, puis 46° aux km 62,6 et 149,7. Il en manque quatre de 50° ou plus : 52° au km 62,2, 51° au km 61,2, 50° aux km 68,3 et 107,9. Celui du
   km 149,7 fait 48°. Aux km 68,2 et 68,3, l'abeille tourne donc de 104° en 200 m, à Saint-André-en-Morvan. À sentir en volant.
4. **Trois gares ne sont pas dans la commune citée.** Forteresse-de-Propolis (km 71,78) est dans Saint-Germain-des-Champs, qui commence au km 71,69 ; Pilon-au-Pollen (km 184,64) est 19 m après l'entrée dans Torcy ;
   Coteau-des-Essaims (km 207,06) est 780 m avant Châtel-Moron. La règle des 3 km le permet, et les noms cités sont les bons pour le joueur. À dire dans la feuille de route.
5. **Deux villages qui se suivent finissent par « -de-Cire »** : Tympan-de-Cire (km 154,3), Papeterie-de-Cire (km 169,3). « Papeterie » peut encore changer de mot.
6. **Deux images du dossier ont été prises avec des carreaux manquants** : `km-154.jpg` pendant 9 % du temps, `km-108.jpg` pendant 8 %. La machine était chargée ; aucun trou ne s'y voit. Le rapport ne le dit pas.
7. **Le rapport ne dit pas si `node outils/check.mjs` est vert.** Il l'est, relancé ici sur l'arbre.

Déjà dits par le rapport, et confirmés : 137 m au-dessus du sol vers le km 210 et 115 m vers le km 157,5, à la pente limite de 15 m pour 100 m ; les Settons au ras de l'eau ; la mer de cimes entre les km 77 et 136 ; les monuments
en immeubles ; les rubans clairs sur l'eau ; les parois droites des bois lointains ; le saut de Gouloux caché.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche, code 0. Mêmes nombres que le rapport : 229,5 km ; 1,54 ; 2 000 m tout droit au plus ; 85 % sur un fil, 81 % avec les villes ; 14,1 km de ville ; 77 lieux en 73 endroits ; 10,3 km au plus entre deux |
| Le tracé sur la carte de l'IGN | Regardé en entier, en neuf morceaux redessinés. Ce n'est pas une règle : il suit l'Yonne et la Cure, prend les deux boucles d'Arcy, tourne autour de Vézelay, traverse les Settons, enchaîne les monuments d'Autun et les étangs du Creusot. La part la moins tenue est du km 186 au km 193, entre deux étangs |
| Les lieux manqués | Châteaux, vestiges, musées et rochers nommés de la BD TOPO, demandés à moins de 5 km : Bazoches (mineur 2). Ensuite, le château de Marguerite de Bourgogne, à Couches, à 4,4 km du km 203,5, trop loin. La cathédrale d'Auxerre, à 461 m du départ, est à `sens-auxerre` |
| Lieux tirés au hasard | Douze, plus trois, redemandés à l'IGN par leur clé : nom et nature conformes. Moulin de Bessy, Saint-Martin d'Arcy, camp de Cora, la Cordelle, Notre-Dame de Saint-Père, pont du Montal, la Boulaye, Monthelon, temple de Janus, pierre de Couhard, étang du Dragon, moulin Roussot ; Barcour, Fontaines Salées, pont de Pierre-Perthuis. Ce que la feuille en dit est juste |
| Les nœuds | `raccords.py` : **14°** et **6°** à Auxerre, **13°** à Chalon, sous les 30° voulus. Le rapport le dit |
| Le vol | Relu sur la ligne et les carreaux : ni trou, ni marche, 15 m pour 100 m au plus, 5,5 m au plus près du sol, 30,6 m de hauteur médiane |
| Les images | Les six du dossier et cinq autres du traceur (km 73,2, 85,75, 96,6, 110,5 et 228,4). Aucun trou, aucun bâtiment flottant. Seul le km 85,75 est dans les arbres |
| Le budget | Km 84 à 94 et 121 à 125 recomptés au pas de 100 m : **aucune vue au-dessus**. 378 118 triangles au km 84,5, 144 appels aux km 87,9 et 121,3 : les nombres du rapport |
| Les villages | `--controle` : « 12 villages, every check holds », code 0. `--options` propose les sortes écrites. Jamais deux fois la même de suite. Noms uniques dans tous les arbres en cours, sauf Auxerre et Chalon, communs par principe. Ni nom de personne, ni marque |
| Les douze vues de dessus | Refaites et regardées. `planchers.mjs` : douze « free », aucun plancher dans un arbre ou un toit. Le Creusot est au plafond de 280 boîtes, comme le dit le rapport |
| Le diff | 723 fichiers, que des ajouts, tous dans les dossiers permis. `docs/reseau/auxerre-chalon/` : 1,3 Mo. Aucun nom de personne vivante, chemin personnel ou nom de machine trouvé |
| Les sources | `sources.md` conforme à `bilan.py` : éditions, dates, 65 carreaux au MNS corrélé, 35,9 Mo ajoutés. La correction de `801_6639` est dite |
| `node outils/check.mjs` | Relancé : vert, 13 767 fichiers |

`referentiel/reseau.json` n'est pas dans le diff : la ligne de ce tronçon reste à écrire par le chef.

## Pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone.
- Aucune image nouvelle n'a été prise : j'ai regardé celles du traceur.
- Le décalage de 100 m au km 85,8 est un calcul, pas une ligne refaite.
- Le budget hors des km 84 à 94 et 121 à 125 est repris du rapport.
- Les distances aux pylônes et aux antennes, et la correction de 10 cm, n'ont pas été remesurées.
- Les villages n'ont pas été vus dans le jeu. Un lieu réel du même nom n'a pas été cherché.

**À corriger.**
