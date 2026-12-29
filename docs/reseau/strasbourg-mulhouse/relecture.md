# Relecture de `strasbourg-mulhouse`

**Approuvée.** Aucun défaut critique, aucun important, huit mineurs. Aucun n'oblige à refaire la ligne ni les carreaux. Un point est à trancher pour tout le réseau : une fente
dans les forêts, au bord des carreaux (mineur 1).

Relue le 2026-12-29, sur le diff `origin/dev...HEAD`, au commit `a1948f57`.

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, code 0, aucun reproche. Mêmes nombres que le rapport : 154,8 km, 1,58 fois le vol d'oiseau, 2 000 m tout droit au plus, 61 % sur un fil, 6,5 km de ville, 58 lieux en 55 endroits, 9,8 km sans lieu au plus |
| Le tracé sur la carte de l'IGN | Regardé en entier, en six morceaux. Ce n'est pas une règle posée sur la carte. La plus belle part : du km 27 au km 98, d'Obernai à Colmar, avec quatre sommets à château ou abbaye. La moins belle : km 15 à 23, entre autoroute et zones d'activités, ce que le rapport dit |
| Dix lieux tirés au hasard | Redemandés à l'IGN par leur clé : passerelle du km 4,2, Saint-Brice de Hangenbieten, Saint-Alexis de Griesheim, Sainte-Aurélie de Bischoffsheim, Neumuehle, tour des Sorcières d'Andlau, donjon de l'Ortenbourg, Saint-Laurent de Wintzenheim, citadelle de Neuf-Brisach, Volière de l'Eiblen. Nom, nature, kilomètre et distance sont ceux de la feuille de route. L'Ortenbourg n'a pas de nom dans l'IGN, seulement sa nature (« Tour, donjon »). Rien de faux n'est dit d'eux |
| Le vol | Recalculé tous les 10 m sur les carreaux : relief présent partout, pente de 15 m pour 100 m au plus, 5,5 m au moins au-dessus du sol (km 127,4), 27,9 m en hauteur médiane. Aucun toit traversé. Dans les arbres : 46 m en cinq endroits, 1,1 m sous la cime au plus |
| Les images | Les dix-huit du traceur, et cinq de plus (km 61,35, 68,1, 77, 117 et 153,7) : ni trou dans le sol, ni marche, ni caméra dans un arbre ou un mur. Une fente dans une forêt au km 77 |
| Le budget | Km 60 à 70 recomptés au pas de 100 m, autour des deux vues les plus lourdes : 378 562 triangles au km 67,1 et 137 appels au km 62,6, exactement comme dans le rapport ; aucune vue au-dessus. Ce compte est fait après la correction de l'altitude de `1021_6801` : le doute du rapport est levé pour ce carreau |
| Les nœuds | Les deux bouts sont ceux de `noeuds.json`, au chiffre près. `raccords.py` : à Mulhouse, arrivée au cap 252°, départ de `mulhouse-besancon` au cap 228°, soit **25°**, sous les 30° voulus. Le rapport le dit. Aucune route n'arrive à Strasbourg |
| Le diff | 554 fichiers, que des ajouts, tous permis par la section 7 du chef : 492 carreaux, 43 carrés lointains, dix fichiers de ligne, neuf de `docs/reseau/` (1,2 Mo pour 1,5). Aucun chemin personnel, aucun nom de machine, aucun nom de personne hors des noms de lieux de l'IGN. Les sources sont dites, avec leurs dates |
| L'altitude corrigée | Les bords de `1021_6801` et `1022_6801` se rejoignent (415,5 m des deux côtés) |
| `node outils/check.mjs` | Vert, avant l'ajout de ce fichier |

## Les gares et les villages

- `villages.mjs --controle` : « 8 villages, every check holds », code 0. Une note, non refusée : 764 m jusqu'au bord des carreaux à Strasbourg, dite dans le rapport.
- Les neuf communes, arrivée comprise, sont celles dont le contour contient la gare, redemandées à la BD TOPO.
- Les noms sont uniques parmi les 252 noms de toutes les routes présentes sur la machine. `Propolis-sur-Ill` est bien celui du premier village de `mulhouse-besancon`. Ni personne, ni marque reconnue.
- Jamais deux fois la même sorte de suite, y compris avec `mulhouse-besancon`. Un seul écart à la proposition de l'outil, expliqué.
- Les huit vues de dessus sont regardées. `planchers.mjs` : aucun plancher dans un arbre ou un toit ; 278 pièces au plus, pour 320.

## Critiques

Aucun.

## Importants

Aucun.

## Mineurs

1. **Km 77, une fente dans la forêt en face de Kaysersberg.** Un trait clair coupe la colline de haut en bas, et on voit le ciel au travers sur la crête. C'est le bord entre les carreaux
   `1016_6789` et `1017_6789` : la forêt y est dessinée à 24 m de haut d'un côté et à 16 m de l'autre, et le moteur ne ferme pas cette marche de 8 m. Les données de la route sont
   justes, et la route n'a pas le droit d'y toucher. Compté sur toute la route : 23 km de bords boisés sur 210 ont plus de 5 m d'écart, 21,5 m au pire (`1020_6802` et `1021_6802`, près du
   km 62). **À TRANCHER** pour tout le réseau : fermer la marche dans le moteur, ou accorder les hauteurs au bord. À ajouter aux défauts visibles du rapport.
2. **Des passages très hauts** : 15,9 km à plus de 100 m du sol, soit 10 % de la route, et 6,9 km à plus de 150 m. Le plus haut est à 271 m, au km 36,5 (269 dans le rapport). C'est la
   limite de pente de la fabrique, et le rapport le dit. Quatre lieux de la feuille de route se voient donc de plus de 100 m au-dessus de leur sol : Sainte-Croix de Kaysersberg (127 m, km 77,1),
   le Windeck (111 m, km 34,3), l'abbatiale d'Andlau (104 m, km 43,3), Sainte-Catherine de Ribeauvillé (102 m, km 69,5).
3. **Km 77, le château de Kaysersberg manque à la feuille de route.** L'IGN a un donjon de 25 m de haut à 217 m de la ligne, au-dessus de la ville, et une tour de l'enceinte à 36 m
   (km 77,1). Ils sont plus reconnaissables que l'église, seule citée. Des lignes à ajouter, rien à redessiner.
4. **Km 68 à 68,2, le virage au-dessus de Ribeauvillé** : 30° puis 39° en 100 m, soit 70° en 200 m. L'horizon y penche nettement sur l'image. À juger en volant.
5. **Mulhouse, km 154,8** : 10,4 m de marche en hauteur avec `mulhouse-besancon` (278,1 m, puis 267,7 m). Le rapport le dit.
6. **Km 77,9, Vendange-au-Nectar** : un village `canopy` posé sur de petits arbres isolés, planchers à environ 5 m du sol, l'auberge à moitié hors du feuillage. C'est le moins convaincant
   des huit. `clearing` y tient, mais ferait trois villages sur huit de la même sorte, au-delà des 30 %. Le garder.
7. **Des lieux faibles** gonflent le compte : la passerelle du km 4,2, l'église mennonite d'Ingersheim (km 83,7), la Volière (km 139,8). Les retirer ne casserait aucun contrôle de rythme.
   La passerelle porte en plus un nom de personne ; c'est le nom de l'IGN, admis sur les autres routes.
8. **Des beaux lieux laissés à moins de 5 km** : Rosheim, ses portes et son église (1,4 à 1,8 km du km 26,5), Turckheim, Barr, les Trois-Châteaux d'Eguisheim, tous expliqués dans la feuille de route ;
   Bergheim et ses tours (4 km environ du km 67), qui n'y est pas. À 1,58 pour 1,6, aucun détour n'est possible sans en couper un autre. Choix raisonnable.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone, ni de nuit, ni sous la pluie.
- **L'arrivée n'a toujours pas été vue** : la page de mesure refuse de partir à moins de 1,1 km du bout. Demandée au km 154,5, l'image est prise au km 153,7.
- Le budget hors des km 60 à 70 : les nombres du rapport n'ont pas été recomptés.
- Aucun village n'a été vu dans le jeu, seulement en vue de dessus.
- La fente du mineur 1 n'a été vue que sur une image ; les 23 km sont un calcul sur les hauteurs de forêt des carreaux, pas un compte de fentes visibles.
- Les distances aux pylônes et aux immeubles, les ponts coupés au bord d'un carreau et les arbres dans l'eau.
- Les faits dits de mémoire : l'orgue d'Altorf, le Mur païen, le grès rose, la demi-lune, et l'histoire du canal Vauban et de la rigole de Widensolen.
- Que les noms de villages ne soient pas ceux de vrais lieux-dits.

**approuvée**
