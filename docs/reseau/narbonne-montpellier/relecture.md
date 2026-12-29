# Relecture de `narbonne-montpellier`

**À corriger.** Aucun défaut critique, un important, neuf mineurs. Rien n'oblige à redessiner le tracé, à refaire un carreau ni à déplacer une gare. Le seul point bloquant est le contrôle des villages,
rouge à l'arrivée : il demande une décision de l'agent principal, dans un fichier que cette route n'a pas le droit de modifier. Une fois ce contrôle vert, la route est bonne à passer.

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `837e2fca`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 134,0 km, 1,58 fois le vol d'oiseau, 1 900 m tout droit au plus, 75 % sur un fil (73 % avec les villes), 9,8 km de ville (7,3 %), 53 lieux en 42 endroits, 12,1 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en six morceaux. Ce n'est pas une règle posée sur la carte : la Robine, le canal d'Atterrissement, le tour de l'étang de Capestang, le canal du Midi, le volcan d'Agde, la rive de Thau, Sète par son mont et ses ponts, puis les lagunes jusqu'au Lez. L'idée se lit d'un bout à l'autre |
| Dix lieux tirés au hasard | Nom, nature et kilomètre relus dans l'IGN par leur clé, et ce qu'en dit la feuille de route comparé à la carte : rien de faux. Île de l'Esclavon, portail de Maguelone, cathédrale Saint-Nazaire, château Laurens, le Malpas, église Sainte-Eulalie, rocher de Roquerols, château de Colombiers, arc de triomphe de Montpellier, Puech Delon |
| Le vol | Recompté tous les 2 m, sur 3 m de part et d'autre : aucun trou, aucune marche, 15 m pour 100 m au plus (km 39,9). Aucun toit traversé, tels que le moteur les dessine ; le plus proche est à 2,3 m (km 86,9). Des houppiers traversés : mineur 1 |
| Les images | Les 22 captures du traceur, dont les six du dossier : ni trou, ni marche, ni bâtiment flottant. Aucune ne montre l'abeille dans un arbre |
| Le budget | Dix kilomètres recomptés au pas de 100 m : km 38 à 41, 94 à 97 et 129 à 133. Au plus 393 553 triangles (km 131) et 134 appels (km 95,6), comme dans le rapport. Au pas de 20 m, du km 94,5 au km 97 : 393 506 triangles (km 95,78) et 139 appels (km 95,54), comme dans le rapport. Aucune vue au-dessus |
| Les nœuds | `raccords.py` : 9° et 8° à Narbonne, 8° à Montpellier, sous les 30° voulus. Le rapport les dit. Les deux bouts sont les points de `noeuds.json`, au chiffre près |
| Le diff | 469 fichiers, que des ajouts, tous dans les dossiers permis : 413 carreaux, 37 carrés lointains, la ligne et `docs/reseau/narbonne-montpellier/` (1,3 Mo pour 1,5). 31,2 Mo de carreaux et de lointain, comme dans le rapport. Aucun chemin personnel, aucun nom de machine, aucune clé trouvés. Pas de nom de personne hors des noms de lieux de l'IGN |
| Les sources | Dites dans `sources.md`, avec leurs dates. Les cinq carreaux comblés par le MNS corrélé, du km 90,8 au km 92,1, sont ceux du journal de fabrication |
| Les villages | Sept, et l'arrivée. Les communes sont vraies, et la gare est dans chacune. Noms uniques parmi tous les `villages.json` des arbres de travail, sans nom de personne ni marque. Écarts de 15,5 à 22,9 km. Six sortes, jamais deux de suite, ni avec Perpignan (`barge`), Carcassonne (`ledge`) ou Avignon (`clearing`). Un seul écart sur la proposition de l'outil, expliqué. L'arrivée est identique au premier village de `montpellier-avignon` |
| Les vues de dessus | Les sept refaites et regardées : aucun plancher dans un toit, dans un arbre ou sur un autre plancher |
| `villages.mjs --controle` | **Rouge** : important 1 |
| `check.mjs` | Relancé : **rouge**, un seul problème, le même |

## Critiques

Aucun.

## Importants

1. **Km 134,0, l'arrivée : `villages.mjs --controle` refuse la route**, « Montpellier is not a commune less than 3 km away along the line ». Le test « every line that has villages passes every check » échoue pour la même raison, donc
   `check.mjs` est rouge et la branche ne peut pas être poussée. Mesure : le point de la commune est au km 129,5, la gare au km 134,0, soit 4,5 km pour 3 permis. Le lieu est juste : la ligne entre à
   Montpellier au km 128,4 et n'en sort plus. Rien dans la route ne peut le corriger sans mentir : le nœud est fixé, et l'arrivée doit recopier le premier village de `montpellier-avignon`.
   Le remède du rapport est bon : accepter aussi une gare qui est dans la commune, d'après la dernière entrée de commune qui la précède. Essayé sur la copie de l'outil laissée par le traceur, qui ne
   diffère que par cette condition : « 7 villages, every check holds ». **À trancher par l'agent principal, dans `outils/villages.mjs`, avant la PR.**

## Mineurs

1. **Km 2,06 à 4,07, la Robine : l'abeille traverse six houppiers dessinés**, 21,5 m en tout sur l'axe, le pire à 4,0 m sous la cime (km 2,10) ; à 3 m sur le côté, 4,9 m (km 2,14). Sur le côté seulement, il y en a
   d'autres jusqu'au km 4,8. Le rapport le dit. S'écarter n'aiderait pas : au km 2,1, les cimes dépassent le vol sur 12 m de chaque côté. La cause est la taille des arbres dessinés, que le LiDAR ne voit pas au-dessus du canal.
   La hauteur est comptée comme un cylindre : au bord, la cime réelle est plus basse. À regarder en vol.
2. **Km 118,6, la cathédrale de Maguelone reste à 584 m**, le plus beau lieu manqué de la route. La limite pour la compter est de 300 m, et l'image du km 118,3 ne la montre pas. Il reste 1,7 km avant 1,6 fois le vol
   d'oiseau : un écart de 300 m vers le sud semble possible, contrairement à ce que dit le rapport (« aucun détour de plus n'est possible »). Il demanderait de refaire la ligne, des carreaux et la gare : je ne le demande pas.
3. **Km 86,9 à 93,1 et km 109,6 à 114 : deux longs passages sur l'eau nue**, 6,2 et 4,4 km sans emplacement d'objet, soit quinze et dix minutes de vol. L'image du km 88 ne montre que l'eau et le ciel. C'est la partie la moins forte ; le
   rapport le dit. À juger en volant.
4. **Km 75 à 92 : la feuille de route annonce les parcs à coquillages de Thau**, et le rapport constate qu'ils ne se voient pas (km 88). Écrire dans la feuille de route qu'ils ne sont pas dans les données.
5. **Km 77,1 et 96,0 : « Nacre-de-Miel » et « Clair-de-Miel » se ressemblent**, et quatre des sept noms de la route sont en « Miel ». Celui de Narbonne est fixé ; en changer un des trois autres varierait. À faire avant la production, pas après.
6. **Km 96, le village de Sète : deux hauteurs pour le même vide**, 55 m dans la feuille de route, plus de 60 m dans le rapport. Les deux sont justes (54,6 m sous la gare, arbres compris ; 61,6 à 65,6 m sous les planchers), mais rien ne le dit.
7. **Des lieux à moins de 300 m manquent à la feuille de route** : à Narbonne, le donjon Gilles Aycelin (11 m) et l'Horreum (205 m) ; à Béziers, le jardin des Évêques (15 m, km 40,5) ; à Sète, le panoramique du mont Saint-Clair (135 m, km 95,6). Des lignes à ajouter, rien à
   redessiner.
8. **Autres beaux lieux laissés à moins de 5 km** : la tour de Montady au bord de son étang rond (2 km environ, au nord d'Ensérune), le fort de Brescou en mer (4,1 km du km 69,1), Bouzigues et Balaruc (1,5 km du km 92), le phare Saint-Clair (0,9 km du
   km 95,9). Choix raisonnable : la longueur ne permet pas de les ajouter. La cathédrale de Montpellier (365 m) est laissée à la route suivante.
9. **Des défauts du moteur, revus sur les images et déjà dans le rapport** : rubans clairs sur l'eau, bien visibles aux km 2, 4,5, 38,8 et 96,6 ; collégiale de Capestang et cathédrale de Béziers qui ont l'air d'immeubles. Les virages de 54° (km 10,3), 53° (km 25,6) et 50°
   (km 92) sont aussi dits. À reporter, rien à faire dans la route.

## Ce qui n'est pas vérifié

- La route n'a pas été volée en continu, ni sur un téléphone.
- Le dernier kilomètre, les Arceaux et le Peyrou n'ont été vus sur aucune image. Seuls les calculs disent que l'abeille n'y touche ni arbre ni toit.
- Les captures ont été regardées, pas refaites. Le budget, hors des dix kilomètres recomptés, vient du rapport.
- Le calcul des toits et des cimes vaut pour l'abeille, pas pour la caméra derrière elle : sur la Robine, elle peut entrer dans le feuillage.
- Les villages n'ont pas été vus dans le jeu. Aucune recherche d'un lieu réel portant le même nom.
- Quarante-trois lieux sur 53 n'ont été contrôlés que par la sortie de `make.py trace`.
- Les beaux lieux manqués ont été cherchés dans l'IGN autour de Montady, d'Agde, de Bouzigues et Balaruc, de Sète, de Maguelone et de Montpellier ; ailleurs, sur la carte seulement.
- Les 4 117 arbres dans l'eau et l'effet du remède sur les autres routes : pas recomptés, pas essayé.

À corriger
