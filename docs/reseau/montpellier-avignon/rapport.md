# Rapport de `montpellier-avignon`

La route est faite : ligne, 458 carreaux, 87 carrés lointains, huit villages d'abeilles, documents. `make.py trace` ne reproche rien, les deux nœuds sont bien pris (8 et
11 degrés à tourner), aucun toit n'est traversé. Aucune faute de tracé n'a été vue. Ce que l'agent principal doit savoir :

1. **Le budget est dépassé à l'entrée de Nîmes**, du km 66,27 au km 67,06 : 475 863 triangles au pire, pour 450 000, soit 6 % de trop. Les appels de dessin tiennent partout.
2. **Les arches ne sont pas dessinées**, alors qu'elles sont l'idée de la route : le pont du Gard est une simple planche au ras de l'eau, le pont d'Avignon une rangée de maisons
   posées dans le Rhône. C'est le moteur, pas la route.
3. **Une valeur du réseau n'a pas pu être recopiée** : au bout de la route, la commune est « Entraigues-sur-la-Sorgue » et non « Avignon » (voir « Les gares »).

L'idée : suivre l'eau et les arches qui la portent, de l'aqueduc de Castries au pont du Gard puis au pont d'Avignon.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 148,9 km, 1,56 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 2 000 m | 2 000 m : elle est atteinte, pas dépassée |
| Part qui suit un fil | 62 % hors des villes, 61 % avec elles | 60 % au moins |
| Traversées de ville | 7,8 km, soit 5,2 % : Montpellier (km 0,4 à 4,1), Nîmes (km 67,2 à 69,8), Villeneuve et Avignon (km 132 à 133,5) | 20 % |
| Lieux remarquables | 68, en 56 endroits : un tous les 2,7 km | un tous les 15 km |
| Plus long passage sans lieu | 12 km, dans la garrigue au nord de Nîmes | 30 km |

Les fils : le Gardon 20 %, le Rhône 11 %, le canal de Vaucluse 6 %, la Bénovie 5 %, le Rhôny 5 %, le Lez 3 %, la Cadoule 3 %, le Vidourle 3 %, le Salaison 2 %,
l'aqueduc de Castries 2 %, le Bérange 2 %. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

**Trois mesures sont au bord de leur limite** : la longueur, la droite et les fils. Toute retouche du tracé devra repasser le contrôle.

La route couvre deux tronçons de `reseau.json`, puis un raccord :

| Tronçon | Du km | Au km | Longueur |
|---|---|---|---|
| Montpellier → Nîmes | 0 | 68,2, la Maison Carrée | 68,2 km |
| Nîmes → Avignon | 68,2 | 133,1, le palais des Papes | 64,9 km |
| Avignon → le raccord avec `lyon-valensole` | 133,1 | 148,9 | 15,8 km |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `montpellier` | `narbonne-montpellier`, cap 85 | cette route, cap 77 | **8 degrés** |
| `avignon` | cette route, cap 144 | `lyon-valensole`, cap 155 | **11 degrés** |

`narbonne-montpellier` n'est pas dans `dev` : son cap est celui de son tracé du 2026-12-28.

**Les virages.** Le cap tourne de plus de 30 degrés en 100 m à 40 endroits. Les plus forts : 65 degrés au km 34,7 (la Bénovie), 57 au km 82,6 (le Gardon), 52 au km 39 (l'arrivée
sur le Vidourle), 51 au km 68,6 (devant les arènes), 49 aux km 10 et 67,4. La route fait presque demi-tour autour du pont Saint-Nicolas, du km 81,4 au km 82,9 : c'est le vrai méandre du
Gardon, large d'un kilomètre. Elle ne revient nulle part à moins de 250 m de son propre passage.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m sur les carreaux. Le vol va de 19 à 212 m, avec 1 775 m de montée en tout ; la hauteur médiane au-dessus du sol est de 23 m.

- **Les pics du profil sont le relief** : le roc de Gachone (km 50), le plateau de Caveirac (km 61,5), la garrigue de Nîmes (km 73 à 81), Montfrin (km 111), le rocher des Doms et
  le palais (km 133), la colline Sainte-Anne (km 143). Ni grue ni antenne sous la ligne. Le plus haut objet est le palais des Papes : l'abeille passe au-dessus de deux de ses
  corps, de 41,5 et 44 m, environ 4,5 m plus haut que leurs murs (km 133,05 à 133,13).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique.
- **Trois plongées**, voulues : de Calvisson à la plaine (km 50 à 51), du plateau aux gorges du Gardon (km 81 à 82, plus de 100 m), de la chapelle Sainte-Anne à Vedène (km 143,2).
- **Loin du sol** : seulement 1,1 km à plus de 60 m, en sept endroits, 84 m au plus, au km 81,7, dans la plongée vers le pont Saint-Nicolas.
- **Au ras de l'eau** : 10,5 km à moins de 8 m, presque tous sur le Rhône, entre les km 114,4 et 128,8. La plus petite marge est de 5,5 m.
- **Les toits** : `toits.mjs` compte zéro toit traversé, avec le faîte plafonné par le moteur à 5 m au-dessus des murs. Sans ce plafond, deux étaient rasés au départ, aux km 0,20 et 0,61.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 491 points ; 128 passages de commune, 149 reliefs, 253 bâtiments, 49 eaux |
| Emplacements d'objets | 537 (139 berges, 87 toits, 311 arbres), au moins 101 demandés |
| Carreaux | 458, 42,7 Mo : 445 nouveaux, 13 partagés avec `lyon-valensole`, déjà dans `dev` |
| Carrés lointains | 87 : 33 nouveaux, 54 partagés avec `dev` |
| Poids ajouté à `dev` | 42 Mo (41,6 de carreaux, 0,4 de lointain), soit **0,28 Mo par km** |
| Carreau le plus lourd | `845_6318`, à Avignon : 287 Ko |

- **LiDAR HD** partout, sauf dans une partie de sept carreaux sur le Rhône, du km 113,2 au km 116,4, comblée par le MNS corrélé. Aucun arbre inconnu.
- **Une altitude corrigée à la main**, d'un demi-mètre, au bord nord de `825_6316`, pour que deux carreaux se joignent : voir `sources.md`.
- **Le plus grand écart sans emplacement d'objet est de 3 120 m, à partir du km 78,6** : la garrigue avant le pont Saint-Nicolas. Le village du km 81,4 le coupe.
- Les durées de fabrication n'ont pas été relevées : elle s'est faite en plusieurs essais.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, villages compris (et tous les mètres là où il reste peu) : 1 787 lieux sur cinq tailles d'écran, puis 370 lieux pendant qu'un niveau de détail en remplace un autre. **6 vues sont
au-dessus** de 450 000 triangles sur 10 785 : deux lieux, aux km 66,3 et 66,4, sur trois écrans. Aucune vue ne dépasse 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles, au pas de 100 m | 465 702 | km 66,3, carreau `807_6305`, ordinateur et téléphone couché |
| Triangles, au pas de 10 m | **475 863** | km 66,27, même carreau, ordinateur |
| Appels de dessin | 140 | km 47,1, carreau `792_6298`, ordinateur |

Au pas de 10 m, du km 65,7 au km 67,4, le dépassement va **du km 66,27 au km 67,06**, soit deux minutes de vol : 214 vues au-dessus. Le téléphone debout ne dépasse jamais
(377 037). Ce qui pèse : les pins et les jardins des collines de Nîmes, avec la ville derrière (`km-066.jpg`). Rien n'a été enlevé pour passer. Aucun village n'est dans ce passage : le
premier essai de la gare de Nîmes, au km 66,38, y était ; elle a été reculée au km 65,84. Remesuré du km 65 au km 68 après le filtre des faux arbres : 465 448 triangles au
km 66,3, toujours six vues au-dessus.

## Les gares

Huit villages, plus l'arrivée. Le tableau et les raisons sont dans la feuille de route. `node outils/villages.mjs montpellier-avignon --controle` : « 8 villages, every check holds », sans
aucune note.

| Km | Village | Sorte |
|---|---|---|
| 0 | Arceaux-de-Cire, à Montpellier | `clearing` |
| 20,4 | Arches-au-Pollen, à Castries | `roofs` |
| 41,7 | Vidourlade-au-Nectar, à Sommières | `stilts` |
| 65,8 | Mazet-au-Miel, à Nîmes | `canopy` |
| 81,4 | Plongeon-du-Dard, à Sainte-Anastasie | `air` |
| 98,2 | Étages-de-Cire, à Vers-Pont-du-Gard | `barge` |
| 113,6 | Vannerie-au-Pollen, à Vallabrègues | `stilts` |
| 132,9 | Conclave-de-Propolis, à Avignon | `ledge` |
| 148,9 | Demi-Pont-de-Miel, à Entraigues-sur-la-Sorgue | arrivée |

**Répartition** : 50 % en bas, 38 % entre deux, 13 % en l'air ; six sortes différentes, la même deux fois au plus. Tout est dans la fourchette, sans écart à la proposition de l'outil. Avec
cette ligne, le réseau de cet arbre est à 44 %, 42 % et 14 %. Les écarts vont de 15,5 à 24,1 km.

**Ce qui n'a pas tenu, ou se paie :**

- **La commune de l'arrivée.** Pour tout le réseau, il était prévu « Avignon ». Le nœud est à Entraigues, à 15,8 km de la ville le long de la ligne, et `--controle` refuse :
  « Avignon is not a commune less than 3 km away along the line ». L'`id` et le nom sont recopiés tels quels ; la commune est la vraie (choix de l'agent). À l'agent principal de
  dire s'il préfère « Avignon », et alors d'excepter le bout de la route dans l'outil. Aucune autre route n'arrive à ce nœud. `lyon-valensole` a aussi un village à Entraigues, 1,2 km avant le nœud.
- **Pas de village au cœur de Nîmes** : entre Sommières (km 41,7) et les gorges (km 81,4), les écarts de 15 à 25 km ne laissent que les km 64,3 à 66,4, et le budget est dépassé dès le
  km 66,27. Le village est donc dans la garrigue habitée, 1,4 km avant le temple de Diane.
- **À Vidourlade-au-Nectar, la gare a reculé de 12 m**, du mètre 41 740 au mètre 41 728. La tour était à 2 m du quai, sans rien entre les deux : le moteur ne dessine pas de passerelle
  pour un village sur pilotis. Elle touche maintenant le quai. Même sorte.
- **Au Mazet-au-Miel, le budget est juste** : 448 000 triangles au plus autour de la gare, 2 000 sous la limite.
- **À Conclave-de-Propolis, la gare a avancé de 54 m**, du mètre 132 880 au mètre 132 934. Vue dans le jeu, l'auberge était plantée dans un grand bâtiment de 29,5 m : il passe d'un
  carreau à l'autre, et l'outil ne lit un bâtiment que dans le carreau où il est rangé. Même sorte ; plus aucun plancher n'est dans un bâtiment ni sous une cime, et quatre maisons sont en
  face de l'auberge. La gare est 49 m au-dessus du village, à 155 m de la route à quatre voies du quai.
- À Arches-au-Pollen, la rue passe sous la ligne même, et la passerelle fait 15 m.
- **Pour la route voisine** : le dernier village de `narbonne-montpellier` est une barge, le premier d'ici une clairière : aucune sorte ne se suit.

Les huit vues de dessus (`--image`) ont été regardées : aucun plancher n'a l'air mal posé. Les huit villages ont ensuite été vus dans le jeu. Aucune sorte neuve proposée, aucun emblème.

## Ce qui se voit dans le jeu

Vingt-quatre images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-050.jpg` (km 50) | Le puech au-dessus de Calvisson, et la plaine de la Vaunage |
| `km-066.jpg` (km 66,4) | L'endroit le plus lourd : les collines de Nîmes et la ville derrière |
| `km-081.jpg` (km 81,5) | La plongée vers le pont Saint-Nicolas et le Gardon |
| `km-088.jpg` (km 88,1) | Les gorges du Gardon |
| `km-098.jpg` (km 98,4) | Le pont du Gard, dessiné comme une planche |
| `km-132.jpg` (km 132,4) | Le pont Saint-Bénezet, dessiné comme des maisons dans l'eau, et le rocher des Doms |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Le pont du Gard est une planche** posée bas sur le Gardon, sans arches (km 98,6). Le moteur dessine tout pont comme un tablier droit entre ses deux rives.
2. **Le pont Saint-Bénezet est une rangée de maisons à fenêtres et à toits de tuiles, les pieds dans le Rhône** (km 132,8) : ce sont ses bâtiments dans la BD TOPO.
3. **L'aqueduc de Castries n'est pas dans les carreaux** : on le suit sans le voir (km 19,6 à 21,5). Les arènes, la Maison Carrée, la tour Magne et le palais des Papes sont dessinés comme
   des immeubles.
4. **Des arbres dans l'eau**, sur les images, qui sont d'avant le filtre des faux arbres ; il les retire au-delà de 4 m de la rive. 6 443 arbres isolés sur 456 094 (1,4 %) sont dans une surface d'eau de la BD TOPO, surtout dans le lit du Gardon et sur les bords du Rhône. Cela se voit au
   km 98,4, juste devant le pont du Gard.
5. **Des rubans clairs, en éclats, sur le Gardon et le Rhône** (km 88 à 116) : sans doute l'axe du cours d'eau, dessiné à la hauteur de la surface. D'autres routes signalent le même
   défaut. Il pèse ici sur tout le Gardon.
6. **Les chemins des gorges montent en dents de scie** sur les falaises (`km-088.jpg`).

## Choix de l'agent

- Tout le tracé : la garrigue et les rivières plutôt que la côte, les gorges du Gardon plutôt que la plaine, puis le Rhône jusqu'à Avignon.
- L'arrivée par un grand virage au nord d'Entraigues, pour finir dans le sens de `lyon-valensole`.
- Les huit villages, leurs places, et les noms des sept qui ne sont pas à un nœud ; la commune de l'arrivée.
- La gare de Nîmes reculée hors du passage trop lourd.
- Ni un arbre, ni un bâtiment retouché pour cacher les défauts ci-dessus.

## Doutes

- **Le pont du Gard, si un jour il est dessiné** : l'abeille y passe à 27 m au-dessus de l'eau, et le vrai pont monte à près de 50 m. Elle passerait donc dans ses arches, ou dans une pile. Ce serait beau,
  mais le vol devra être réglé à ce moment-là.
- **Le Rhône** (km 113,6 à 130,4) : quarante minutes de vol, dont vingt-cinq à moins de 8 m de l'eau. La partie la plus nue de la route.
- **Le Gardon** fait 20 % de la route, et le lit y est large et plein dans le jeu ; dans la nature, il est à sec une partie de l'année dans les gorges.
- **Le nom de la commune change souvent** le long des rivières qui servent de limite : 128 fois en tout, surtout sur le Lez (km 2 à 6), le Bérange (km 24 à 28), la Bénovie (km 34 à 38), et dans
  les gorges (km 82 à 86).

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre et le passage d'une ligne à l'autre au nœud `avignon` : la dernière image est au km 147,5.
- Que les pointes et les creux de 25 à 49 m du relief, dans les gorges, soient tous de vraies falaises : ils sont tous le long des gorges, d'une falaise au sud du Rhône ou du rocher des Doms,
  et rien ne choque sur les images des km 88,1 et 92,3.
- La hauteur du vrai pont du Gard, l'assèchement du Gardon, le sens de « vidourlade », de « mazet » et des « Arceaux », les vanniers de Vallabrègues : connaissances générales de
  l'agent. Que les noms de villages ne soient pas déjà ceux de vrais lieux : aucune recherche n'a été faite.
- Pour 13 carreaux repris de `lyon-valensole`, la fabrique n'a pas pu revoir si des arbres manquent.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `montpellier-avignon/`, depuis `referentiel/lignes/montpellier-avignon/sources.md` ; les totaux de `carreaux/` (+ 445) et de `lointain/`
  (+ 33), moins ce que `narbonne-montpellier` aura déjà apporté ; et la ligne « `montpellier-avignon/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées
  depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/SOURCES.md` encore : la ligne de `825_6316` au tableau des corrections.
- `referentiel/reseau.json` : Montpellier → Nîmes, à passer à l'état fait, 68,2 km tracés pour 48 inscrits ; Nîmes → Avignon, de même, 64,9 km jusqu'au palais pour 39,7 inscrits, ou
  80,7 km jusqu'au raccord.
- `docs/passation.md` : l'état de la route, le dépassement de Nîmes, les arches du pont du Gard et du pont d'Avignon.
- Les traductions : les noms des lieux et des villages, si le jeu les affiche.
