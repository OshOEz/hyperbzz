# Rapport de `toulouse-carcassonne`

La route est faite : ligne, 407 carreaux, 87 carrés lointains, sept villages d'abeilles, documents. `make.py trace` ne reproche rien, aucune vue mesurée ne dépasse le
budget du moteur, aucun toit n'est traversé. Aucune faute de tracé n'a été vue.

À savoir d'abord : **un mineur au nœud de Carcassonne**, 33 degrés pour 30 visés ; et **la rigole, du km 48 au km 60, tourne sans cesse** : à voir en volant (voir « Doutes »).

L'idée : remonter le canal du Midi jusqu'à l'eau qui le remplit, puis redescendre avec les torrents de la Montagne Noire jusqu'au pied de la Cité.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 131,2 km, 1,52 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 750 m | 2 000 m |
| Part qui suit un fil | 97 % hors des villes, 96 % avec elles | 60 % au moins |
| Traversées de ville | 5,5 km, soit 4,2 % : Toulouse (km 0 à 4,1), Carcassonne (km 129,9 à 131,2) | 20 % |
| Lieux remarquables | 60, en 45 endroits : un tous les 2,9 km | un tous les 15 km |
| Plus long passage sans lieu | 11,1 km, de l'aqueduc des Voûtes au col de Naurouze, le long du canal | 30 km |

Les fils : le canal du Midi 38 %, la rigole de Naurouze aux Thoumasès 18 %, le Laudot 11 %, la Vernassonne 9 %, le Fresquel 8 %, la Rougeanne 7 %, la rigole de la Montagne
Noire 6 %, le Lampy 2 %, le ruisseau du Rossignol 2 %. Le ruisseau de la Lauze, suivi sur moins de 2 km, ne compte pas.

**Les kilomètres des tronçons**

| De | À | Fil |
|---|---|---|
| 0 | 2,2 | Toulouse |
| 2,2 | 47 | Le canal du Midi |
| 47 | 48,5 | Naurouze |
| 48,5 | 69,5 | La rigole, jusqu'aux Thoumasès |
| 69,5 | 76,4 | Le Laudot |
| 76,4 | 77,9 | Le lac de Saint-Ferréol |
| 77,9 | 82,2 | Le haut Laudot |
| 82,2 | 87 | Les Cammazes, leur barrage et leur lac |
| 87 | 90,8 | La rigole de la Montagne Noire |
| 90,8 | 93,8 | Le lac du Lampy et le point haut |
| 93,8 | 103,9 | La Vernassonne, par Saissac |
| 103,9 | 106,2 | L'abbaye de Villelongue et le Rossignol |
| 106,2 | 108,9 | La crête et la Lauze, jusqu'à Montolieu |
| 108,9 | 116,9 | La Rougeanne |
| 116,9 | 125,1 | Le Fresquel |
| 125,1 | 129,9 | Pennautier, puis le canal du Midi |
| 129,9 | 131,2 | Carcassonne |

Ces kilomètres sont ceux de la ligne d'aujourd'hui. L'adoucissement des virages avait raccourci le tracé de 1,2 km après la feuille de route : elle est corrigée. Les bornes entre
deux tronçons y sont reportées par le décalage des lieux voisins, à 0,1 km près.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; moins de 30 degrés visés, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `carcassonne` | cette route, cap 121 | `carcassonne-narbonne`, cap 155 | **33 degrés** : mineur |

Aucune route n'arrive encore à Toulouse : Agen → Toulouse et Pau → Toulouse sont prévues dans `reseau.json`, pas dessinées. Le cap 155 est celui du tracé actuel de
`carcassonne-narbonne`, qui est dans `dev`. La ligne arrive 9,2 m plus bas que cette voisine ne part (124,5 m pour 133,7) ; aucune règle ne le limite.

**Les virages.** Entre deux segments du tracé, le plus fort est de 28 degrés. Sur la ligne, dont les points sont à 100 m les uns des autres, 36 virages dépassent 45 degrés, presque tous
le long de la rigole. Le plus fort : 107 degrés, au km 57,3, dans une épingle.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m sur le relief des carreaux. Le vol va de 121 à 726 m, avec 1 261 m de montée en tout.

- **Aucun pic de grue ni d'antenne.** Quatre hauteurs se voient, toutes du relief : la colline au-dessus de Saint-Paulet (km 60,9, 21 m de plus qu'autour), la digue de Saint-Ferréol
  (km 76,3), le point haut (km 92,5) et la petite crête du Cap de Pic (km 106,3).
- **Aucune marche** : la pente ne dépasse jamais 15 %, la limite de la fabrique.
- **Deux plongées**, à cette pente : du km 92,8 au km 93,4, en descendant vers la Vernassonne, et du km 98,2 au km 98,7, après le château de Saissac. Voulues : le relief tombe.
- **Deux grands vides** : 100 m au-dessus de la gorge, juste avant le barrage des Cammazes (km 84,05 à 84,47), et 107 m au-dessus de celle de la Vernassonne (km 98 à 98,7).
- La hauteur médiane au-dessus du sol est de 33,5 m, la plus petite de 5,5 m, au-dessus du lac de Saint-Ferréol (km 76,7 à 77,1).
- **Aucun toit traversé** (`toits.mjs`, avec le faîte que le moteur plafonne à 5 m au-dessus des murs). Une seconde passe n'a trouvé aucun toit à moins de 3 m sous la ligne.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 314 points ; 142 passages de commune, 132 reliefs, 190 bâtiments, 59 eaux |
| Emplacements d'objets | 443 (135 berges, 31 toits, 277 arbres) ; plus grand écart 3 935 m, à partir du km 97,8, au-dessus de la gorge de la Vernassonne |
| Carreaux | 407 : 397 nouveaux, 10 partagés avec `carcassonne-narbonne` |
| Carrés lointains | 87 : 45 nouveaux, 42 partagés avec `dev` |
| Poids ajouté | 26,2 Mo, soit **0,20 Mo par km** |
| Carreau le plus lourd | `574_6279`, à Toulouse : 277 Ko |

- **En commun avec `carcassonne-narbonne`**, déjà dans `dev` : 10 carreaux et 42 carrés lointains, identiques à l'octet.
- **Une correction à la main** : un point du bord est de `615_6257`, 279,7 m porté à 280,5 m, l'altitude de son voisin, pour que les deux carreaux se joignent.
- **LiDAR HD** : quelques points comblés par le MNS corrélé dans sept carreaux de la Montagne Noire. Autour du lac des Cammazes, trois carreaux ont une partie sans arbre connu (9 à
  16 %). Le détail est dans `referentiel/lignes/toulouse-carcassonne/sources.md`.
- **Durées** : la ligne a pris cinq minutes, le 2026-12-28. Les carreaux ont été finis à 19 h 35 après plusieurs reprises, l'IGN répondant mal (une erreur 400, puis des délais
  dépassés) : leur durée ne dit rien.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, une fois `dev` repris : 1 313 lieux, sur cinq tailles d'écran, puis 314 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 435 001, soit 97 % de la limite | km 129,3, carreau `646_6235`, ordinateur : l'entrée de Carcassonne par le canal |
| Appels de dessin | 127 | km 2,7, carreau `575_6277`, ordinateur et téléphone couché : le canal à la sortie de Toulouse |
| Triangles, pendant un changement de niveau | 393 324 | km 129,3, ordinateur |

La marge à Carcassonne est mince : 15 000 triangles. Le pas de 100 m laisse passer des pointes, et les vues tournées ne sont pas comptées.

## Ce qui se voit dans le jeu

Dix-huit images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-003.jpg` (km 2,7) | Le canal du Midi entre ses arbres, à la sortie de Toulouse |
| `km-029.jpg` (km 28,7) | Le canal à Négra ; trois ou quatre arbres sur un pont et dans l'eau |
| `km-077.jpg` (km 77,2) | Le lac de Saint-Ferréol, au ras de l'eau, avec des rubans clairs au milieu |
| `km-084.jpg` (km 84) | La gorge et le lac des Cammazes, derrière leur barrage |
| `km-097.jpg` (km 97,4) | Saissac au-dessus de sa gorge, et la plaine au loin |
| `km-129.jpg` (km 129,3) | L'endroit le plus lourd : l'entrée de Carcassonne par le canal |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs, en éclats, sur le canal, les lacs et le Fresquel** : sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface. D'autres routes le
signalent. Il pèse
   plus ici : l'eau est suivie presque partout, et l'axe de la BD TOPO traverse aussi les lacs.
2. **Des arbres dans l'eau ou sur un pont**, vus aux km 28,7 et 129,3. 4 135 arbres isolés sur 250 108 (1,7 %) sont dans une surface d'eau de la BD TOPO, surtout sur la Garonne, à
   Toulouse. Les images sont d'avant le filtre des faux arbres, arrivé depuis dans `dev`, qui les retire.
3. **Les monuments ressemblent à des immeubles** : toit de tuiles et rangées de fenêtres, comme toute construction. Vu sur la tour de Saissac et le château de Pennautier.
4. **Le barrage des Cammazes se lit comme une falaise** : son mur vient du relief, rien ne le dessine comme un ouvrage.
5. **Les bois du lac du Lampy en bloc plein** (km 91,3), sans arbres séparés, à bords droits au-dessus de l'eau : la façon du moteur de dessiner un bois vu de loin. La forêt
des Cammazes,
   elle, a ses arbres.

## Ce qui se lit dans le tableau de vol

**Le nom de la commune changera souvent entre les km 74 et 82** : les limites de Revel et Vaudreuille, puis de Sorèze, Les Brunels et Les Cammazes suivent le Laudot, et la ligne aussi.
20 changements du km 74,2 au km 76,1, puis 57 du km 77,4 au km 81,8, onze minutes de vol. C'est exact, mais cela clignotera. Même remarque que pour la Robine sur
`perpignan-narbonne` : à trancher par l'agent principal.

## Les gares

Sept villages d'abeilles et l'arrivée à Carcassonne, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/toulouse-carcassonne/feuille-de-route.md`. `node outils/villages.mjs toulouse-carcassonne --controle` : « 7 villages, every check holds », sans aucune note.

- **Répartition** : quatre villages en bas (57 %), deux entre deux (29 %), un en l'air (14 %) ; cinq sortes différentes, `clearing` et `canopy` deux fois chacune. La règle pour quatre à sept villages est
  tenue. Les sortes sont celles que l'outil propose, sauf à Moussoulens. Avec cette ligne, le réseau de cet arbre est à 46 %, 40 % et 13 %.
- **Écarts** : 22,3 ; 25,0 ; 15,1 ; 15,1 ; 19,8 ; 15,4 ; 18,6 km. Le deuxième touche presque la limite haute (24 980 m), et trois autres la limite basse.
- **Ce qui n'a pas tenu** : pas de gare aux lacs des Cammazes et du Lampy, à l'abbaye de Villelongue ni à Montolieu, tous à moins de 15 km de Saint-Ferréol ou de Saissac. Saissac a été
  préféré pour son éperon : le sol tombe de 135 m autour. À Naurouze, le village est 400 m avant l'obélisque, sur l'eau, et non à son pied : plus loin, l'écart dépasserait 25 km.
- **Une gare déplacée de 100 m** : à 112 560 m, à Moussoulens, la vue au repos, tournée de 40 degrés, entrait de 5,6 m dans un arbre. `--controle` ne le voyait pas ; le test de
  `check.mjs` l'a refusé. À 112 660 m, elle reste à 1,5 m au moins au-dessus de tout. Les six autres gares passent le même test.
- **Un village changé après la relecture** : en corniche, cinq maisons de Moussoulens étaient dans des arbres, ce que l'outil ne voit pas pour cette sorte. Aucune place libre pour une corniche
  jusqu'au km 116,2. Il est maintenant dans une clairière.
- **La gare de Moussoulens a encore avancé de 20 m**, du mètre 112 660 au mètre 112 680. Vue dans le jeu, l'auberge était sous les arbres de la rive, sans une maison en face, avec l'eau
  en pente derrière elle. L'auberge et les trois maisons dessinées sont maintenant dans le pré, de l'autre côté de la rivière, et se voient de l'arrêt ; une passerelle de 21 m mène à la
  tour. Une quatrième maison, que le jeu ne dessine pas pour cette sorte, touche une cime sur 1 % de son plancher.
- **Les sept vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Montgiscard, une maison est du côté du canal, au-dessus d'un arbre de la berge. À Naurouze, deux
  maisons sont sur l'autre rive que l'auberge, presque sous la ligne. Aux Cassés, le village est à cheval sur la rigole, et la passerelle ne fait que 2 m. À Saissac, le village en l'air n'a que trois maisons, au-dessus des toits du bourg.
- **Pour les routes voisines** : les routes d'Agen et de Pau, à venir, ne devront pas finir par un `stilts`, la sorte de Toulouse. Le dernier village est un `clearing` ; le
  premier de `carcassonne-narbonne`, lu dans son arbre, est un `canopy` : jamais
  deux fois la même sorte.
- **Vus dans le jeu**, à l'arrêt : les sept villages. **Pas vérifié** : ce qu'on y voit du pont Neuf, de l'obélisque ou du château. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé, et d'abord l'idée de quitter le canal à Naurouze pour suivre la rigole jusqu'aux lacs. Castelnaudary, sur le canal, n'est donc pas sur la route.
- Les six gares entre les deux nœuds et leurs noms. Les noms des nœuds sont ceux fixés pour tout le réseau.
- Les 33 degrés à Carcassonne laissés tels quels : redessiner l'arrivée referait la ligne et des carreaux pour 3 degrés.
- Les six images : cinq beaux lieux et l'endroit le plus lourd. Naurouze, Montolieu, Pennautier et le lac du Lampy ont été vus ; faute de place, leurs images ne sont pas ici.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La rigole** (km 48,5 à 69,5) : ses méandres sont vrais, mais l'abeille y change de cap sans arrêt, et l'image penche avec elle. Au km 57,2, l'horizon est nettement incliné. Beau
  ou fatigant, à juger en volant, surtout pour qui a le mal des transports.
- **L'autoroute A61** est à moins de 200 m pendant 6,2 km d'affilée le long du canal, 12,7 km en tout. L'église et la tour d'Avignonet sont manquées, à 900 m environ. Aux km 126
  et 127, la ligne survole des hangars.
- **Le canal** (km 2 à 47) : une heure et trois quarts de vol à 25 km/h entre deux rangs d'arbres, dont onze kilomètres sans lieu remarquable. Fidèle au canal, peut-être monotone.
- **La Cité de Carcassonne** : la route s'arrête au pont Vieux, en face. Elle n'a pas été vue dans le jeu depuis là.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, le pont Vieux et la Cité n'ont pas été vus : la dernière image part du km 130,1.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.
- Le rôle des rigoles et des lacs dans l'alimentation du canal vient des connaissances générales de l'agent, pas de l'IGN.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `toulouse-carcassonne/`, depuis `referentiel/lignes/toulouse-carcassonne/sources.md` ; les totaux de `carreaux/` (+ 407) et de
  `lointain/` (+ 66), moins ce que `carcassonne-narbonne` aura déjà apporté ; la ligne de `615_6257` dans le tableau des corrections.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Toulouse → Carcassonne, à passer à l'état fait ; 131,2 km tracés pour 89,7 inscrits.
- `docs/passation.md` : l'état de la route, et les communes qui clignotent le long du Laudot.
- Les traductions : les noms des lieux, si le jeu les affiche.
