# Rapport de `chalon-lyon`

La route est faite : ligne, 580 carreaux, 102 carrés lointains, dix villages, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, et
aucune faute de tracé n'a été vue.

Le filtre des faux arbres est arrivé dans `dev` après la fabrication : il a ouvert le vide sous la gare de Chalon, et refait les emplacements d'objets et les places des
villages. Les images sont d'avant lui.

L'idée : la Saône, la plus lente des rivières, et ce qu'elle cache derrière ses coteaux. La route la quitte deux fois, pour la pierre (Tournus, Brancion, Cluny,
Solutré), puis pour la vigne (le Beaujolais).

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 180,2 km, 1,59 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil | 62 % hors des villes, 63 % avec elles | 60 % au moins |
| Traversées de ville | 12,6 km, soit 7 % : Chalon (km 0 à 2), Charnay et Mâcon (km 93 à 95,1), Saint-Cyr et Lyon (km 171,5 à 179,9) | 20 % |
| Lieux remarquables | 75, en 71 endroits : un tous les 2,5 km | un tous les 15 km |
| Plus long passage sans lieu | 13,5 km, du pont de Bresse au pont de Thorey, sur la Saône | 30 km |

Trois mesures sont près de leur limite : la longueur, la droite et la part qui suit un fil. Aucune ligne n'a été ajoutée dans `ALLOWED`. Les fils : la Saône 46 %,
la Grosne 8 %, la Natouze et l'Ardières 3 % chacune, la Petite Grosne 2 %, la Mauvaise 1 %.

**Les deux tronçons du réseau** : Chalon-sur-Saône → Mâcon, du km 0 au km 95,2 ; Mâcon → Lyon, du km 95,2 au km 180,2, soit 85 km.

**Les caps aux nœuds** (`raccords.py`, entre le nœud et le point à 100 m ; 30° au plus, 60° en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `chalon` | `auxerre-chalon`, cap 220° | cette route, cap 232° | 13° |
| `chalon` | `besancon-chalon`, cap 251° | cette route | 19° |
| `chalon` | `dijon-chalon`, cap 251° | cette route | 18° |
| `lyon` | cette route, cap 139° | `lyon-valensole`, cap 170° | **31°** |

À Lyon, c'est 1° de trop : **défaut mineur**, loin des 60°. Les trois routes qui arrivent à Chalon ne sont pas encore dans `dev` : leurs caps peuvent changer.

**Les virages.** Entre deux segments du tracé, le plus fort est de 27,5°. Sur la ligne, plusieurs s'ajoutent : le cap tourne de 77° en 100 m au km 60,1 et de 66° au
km 60,8, dans les méandres de la Grosne ; de 58° au km 37,2 ; ailleurs, de moins de 50°. Un crochet sans raison visible, sur la Saône, aux km 25,5 à 25,8 : 48° en 200 m, puis 16° en retour. Sur 1 km, le plus grand changement de cap est de 133°, au km 128,4, quand on quitte l'Ardières
pour la Saône. Défaut mineur pour la Grosne, à juger en volant.

**L'autoroute** est à moins de 200 m de la ligne sur 4 km en tout, en neuf croisements de moins de 1 km. La ligne ne la suit nulle part.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m contre le relief et le couvert du LiDAR. Le vol va de 170 à 507 m, avec 2 865 m de montée en tout. Sa pente ne dépasse
jamais 15 m pour 100 m, la limite de la fabrique.

- **Aucun pic étroit dû à une grue ou à une antenne.** Le pic du km 153, qui a l'air isolé, est la colline du château de Trévoux. Les autres sommets sont le relief :
  Brancion, la montagne de Cluny (507 m, km 69,6), le col de Pierreclos, Solutré, la Madone de Fleurie, le mont Cindre. Les plus hautes choses sous la ligne sont des
  arbres : 40 m au km 38.
- **Aucune marche.** Une bosse au km 134,5 : 31 m de couvert sur la rive, l'eau de chaque côté.
- **Aucun toit traversé** (`toits.mjs`, avec le faîte plafonné à 5 m au-dessus des murs). La plus petite marge sur la bande de 20 m est de 5,5 m.
- **Près de l'eau** : elle vole à moins de 8 m du sol ou de l'eau sur 25 km, presque tous sur la Saône.

**Les hauteurs au-dessus du sol.** La médiane est de 21 m. Le vol dépasse 60 m sur 4,9 km en tout, parce que le terrain est plus raide que la pente permise :

| Km | Où | Au plus |
|---|---|---|
| 42,5 à 43 | La descente de Brancion | 88 m |
| 68,8 à 69,4 | La montée au-dessus de Cluny | 93 m |
| 79 à 80,8, en trois fois | La montée au col de Pierreclos | 86 m |
| 84,9 à 85,2 | La descente de Solutré | 76 m |
| 114,5 à 114,9 | Avant la colline de la Madone | 77 m |
| 153,2 à 153,4 | Trévoux | 69 m |
| 168,6 à 169,9 | De Couzon au mont Cindre | **155 m, au km 169,6** |
| 170,9 à 171,3 | La descente vers Saint-Cyr | 71 m |

Avant le mont Cindre, le sol monte de 190 m en 700 m : l'abeille prend de la hauteur bien plus tôt, au-dessus de Couzon et de Saint-Romain. À juger en volant.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 804 points ; 190 passages de commune, 181 reliefs, 352 bâtiments, 73 eaux |
| Emplacements d'objets | 489 (114 berges, 61 toits, 314 arbres), au moins 101 demandés |
| Carreaux | 580 : 569 faits, 11 partagés avec `dev` |
| Carrés lointains | 102 : 46 faits, 56 partagés avec `dev` |
| Poids ajouté | 39 Mo (38,5 de carreaux, 0,5 de lointain), soit **0,22 Mo par km** |
| Carreau le plus lourd | `842_6521`, à Lyon : 254 Ko |

- **LiDAR HD** partout, sauf de petits trous sur la Saône comblés par le MNS corrélé : du km 17,6 au km 18,7, près de Gigny, dans trois carreaux ; un quatrième, près du
  km 4,6, ne touche pas la ligne. Aucun trou du relief, aucun arbre inconnu ; 9 carreaux de `dev` n'ont pas été regardés, faute de fichier brut.
- **Le plus grand écart sans emplacement d'objet est de 9 226 m, à partir du km 8,3** : la Saône entre Chalon et Gigny, dont la ligne suit le milieu. Il était de 3 647 m avant le filtre des faux arbres. Le suivant fait 5,8 km, à partir du km 100,2.

## Le budget du moteur

Mesuré avec le moteur de `dev` du 2026-12-28, par `budget-ligne.mjs` au pas de 100 m : 1 803 lieux, sur cinq tailles d'écran, puis 433 lieux pendant qu'un niveau de détail
en remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 368 504 | km 178,2, carreau `841_6520`, ordinateur : la Saône dans le défilé de Lyon |
| Appels de dessin | 137 | km 69,7, carreau `829_6590`, ordinateur et téléphone couché : la forêt au-dessus de Cluny, le point le plus haut |

## Ce qui se voit dans le jeu

Vingt-deux images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, l'abeille dans aucun arbre ni aucun toit, aucune erreur
de console.

| Image | Ce qu'on voit |
|---|---|
| `km-030.jpg` (km 30) | Tournus au bord de la Saône ; l'abbaye Saint-Philibert est le grand bâtiment nu, à droite |
| `km-042.jpg` (km 41,9) | Le bourg de Brancion sur sa crête, au bout de la forêt |
| `km-083.jpg` (km 82,9) | La roche de Solutré, et les monts derrière |
| `km-131.jpg` (km 131,3) | La Saône à Montmerle, avec des rubans clairs sur l'eau |
| `km-167.jpg` (km 167) | Les monts d'Or, au moment de quitter la rivière |
| `km-178.jpg` (km 178,2) | L'endroit le plus lourd : la Saône entre les immeubles de Lyon ; de faux arbres sur la passerelle |

Les défauts, tous hors de ce qu'une route a le droit de modifier, et déjà signalés par d'autres :

1. **Des arbres sur les ponts, au milieu de l'eau**, avant le filtre, qui les retire. Le LiDAR donne le tablier comme une hauteur, la fabrique y lit des arbres. En dix-sept endroits, huit ou plus sont à moins de 200 m
   de la ligne : km 0,6 ; 3,7 ; 12,2 ; 17,2 ; 95,1 ; 96 ; 102,8 ; 129,7 ; 142,7 ; 143,3 ; 144,6 ; 159,6 ; 164 ; 176,5 ; 177,1 ; 179 ; 179,5. Au pont de Thorey (km 17,2), ils barrent la
   Saône comme une haie.
2. **Des arbres dans l'eau**, ailleurs, retirés aussi au-delà de 4 m de la rive : 21 774 des 467 687 arbres isolés (4,7 %) sont dans une eau permanente de la BD TOPO, la plupart le long des rives.
3. **Des rubans clairs sur l'eau** de la Saône : l'axe du cours d'eau, dessiné à la même hauteur que la surface. Ils sont là sur toutes les images de la rivière, donc sur près de
   la moitié de la route : c'est le défaut qu'on voit le plus.
4. **Les ponts sont posés sur l'eau**, sans tablier (km 0,6, 17,2, 178,4 et 179,5).
5. **Les monuments n'ont pas leur forme** : l'abbaye de Tournus est un grand hangar, une tour de Cluny un bloc sans fenêtre. Le moulin à vent de Romanèche n'a pas été reconnu sur les
   images des km 111,9 et 112,1.
6. **Quelques arbres trop hauts**, sans doute des pylônes ou des grues : 53 m au km 4,2, à 160 m de la ligne ; jusqu'à 58 m au km 162,3, à 450 m.

## Choix de l'agent

- Tout le tracé, et d'abord les deux détours, par Brancion, Cluny et Solutré, puis par le Beaujolais.
- La colline de Brouilly, écartée : 8 km de plus. Ars aussi : 7 km de plus.
- L'entrée dans Lyon par les monts d'Or, puis par la Saône.
- Mâcon et Tournus sont des points nommés du tracé.
- Aucun carreau n'a été corrigé à la main pour cacher les défauts ci-dessus, ni pour verdir le contrôle.

## Les gares

Dix villages d'abeilles et l'arrivée à Lyon, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/chalon-lyon/feuille-de-route.md`.

- **Répartition** : cinq en bas (50 %), quatre entre deux (40 %), un en l'air (10 %), sept sortes différentes, aucune plus de deux fois. La règle est tenue. Avec cette route, le réseau est
  à 45 % en bas, 42 % entre deux, 13 % en l'air. Les écarts vont de 15,1 à 23,4 km.
- **Cinq sortes ne sont pas celles que l'outil propose aujourd'hui** : sa proposition a changé avec le filtre des faux arbres et la nouvelle place de Solutré. Quatre échangent deux sortes d'eau du même
  étage (Chalon et Montmerle sur pilotis, Varennes et Neuville sur barges) ; à Solutré, une corniche au lieu d'une clairière. Suivre l'outil mettrait 60 % des villages en bas, hors de la règle : les sortes sont gardées
  (choix de l'agent).
- **Le vide sous la gare de Chalon** : deux faux arbres, lus sur le pont Saint-Laurent, n'en laissaient que 5,3 m pour 5,5 demandés. Le filtre les retire, et `node outils/villages.mjs
  chalon-lyon --controle` dit « 10 villages, every check holds ».
- **Solutré déplacé de 370 m**, du km 83,28 au km 83,65 : en corniche, une maison y était à 41 % dans une cime de 15 m, ce que l'outil ne voit pas pour cette sorte. À la nouvelle place, aucun
  plancher n'est dans un arbre ni dans un toit, et la vue au repos passe 0,7 m au-dessus de tout, tout le tour. Les neuf autres villages sont libres aussi.
- **Les dix vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À noter : à Ormes, une maison a 13,5 m de vide au-dessous quand les autres en ont 0,3 à 4,2 ; à Fleurie, une
  maison est sous le tube, 61 m plus bas ; à Brancion, le village en l'air n'a que trois maisons.
- **Cluny** : la gare est 260 m après l'abbaye, et non avant. Avant elle, l'outil préférait une clairière, et la route aurait eu trop de villages en bas.
- **Pour les routes voisines** : les trois routes qui arrivent à Chalon ne doivent pas finir par `stilts`. À Lyon, `barge` puis `clearing` : aucune sorte ne se suit.
- **Les noms** ont été comparés à ceux de toutes les routes présentes sur la machine et au fichier des nœuds : aucun doublon. Le géocodeur de l'IGN ne connaît aucun lieu du même nom.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu.
- **Sorte neuve proposée** : aucune.

## Doutes

- **9,2 km sans emplacement d'objet**, du km 8,3 au km 17,5, à voir en volant : la ligne suit le milieu de la Saône, et ce que le jeu y prenait pour des arbres n'en était pas.
- **Beaucoup d'eau** : 46 % de la route sur la Saône, qui descend à peine. Les deux détours sont là pour cela ; seul un vol entier dira s'ils suffisent, surtout du km 129 au km 168.
- **Le survol à 155 m**, au km 169,6 : belle vue, ou village perdu en dessous.
- **La roche de Solutré ne compte pas** comme lieu remarquable : l'IGN en fait une crête. Le contrôle ne connaît que le parc archéologique, à son pied.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Les derniers 700 m, jusqu'à la place Bellecour, et le passage à `lyon-valensole` n'ont pas été vus : l'outil ne part pas plus loin que le km 179,2.
- L'identité des édifices que l'IGN laisse sans nom ; le nom donné ici vient de la commune ou de l'endroit.
- La nature des hauteurs de plus de 50 m prises pour des arbres.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone. Le panneau de mesure en cache un quart.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `chalon-lyon/`, depuis `referentiel/lignes/chalon-lyon/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 569 et + 46, moins ce que les
  routes voisines auront déjà apporté).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json`, à l'état fait : Chalon-sur-Saône → Mâcon, 95,2 km pour 55,8 inscrits ; Mâcon → Lyon, 85 km pour 62,5.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
