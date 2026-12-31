# Rapport de `moulins-roanne`

La route est faite : ligne, 435 carreaux, 89 carrés lointains, huit villages d'abeilles, documents. `make.py trace` ne reproche rien, aucune vue mesurée ne dépasse le budget du moteur,
aucun toit n'est traversé.

À savoir d'abord :

- **Le pont-canal de Digoin, l'idée de la route, se lit mal** : le jeu n'y dessine que le chemin de halage, sans l'eau du canal, et son tablier s'interrompt au milieu de la Loire. Il est
  aussi sur le côté, à droite : sans tourner la vue, on le manque.
- **La marge des fils est mince** : 64 % de la route suit un fil, pour 60 % au moins ; et la longueur est à 1,59 pour 1,6.

L'idée : la route des eaux lentes. L'Allier, les étangs de la Sologne bourbonnaise, la Besbre et ses châteaux, les canaux, la Loire, puis le Brionnais et ses clochers romans.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 132,1 km, 1,59 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m, à Digoin | 2 000 m |
| Part qui suit un fil | 64 % | 60 % au moins |
| Traversées de ville | aucune | 20 % |
| Lieux remarquables | 39, en 36 endroits : un tous les 3,7 km | un tous les 15 km |
| Plus long passage sans lieu | 10,0 km, de Pierrefitte-sur-Loire à la Vouzance | 30 km |

Les fils : la Loire 14 %, le canal latéral à la Loire 13 %, le canal de Roanne à Digoin 13 %, le canal du Centre 10 %, la Bourbince 8 %, la Besbre 6 %, l'Arconce 4 %, l'Allier 3 %, le ruisseau des Vernays
3 %, le Charnay 2 %, le ruisseau de Baugy 2 %. La somme dépasse 64 % là où deux fils se longent.

**Les kilomètres des tronçons.** La route couvre un seul tronçon de `reseau.json`, Moulins → Roanne, du km 0 au km 132,1.

| De | À | Fil |
|---|---|---|
| 0 | 4,6 | L'Allier |
| 4,6 | 29,4 | Toulon-sur-Allier, puis la Sologne bourbonnaise, d'étang en étang |
| 29,4 | 32 | Le Charnay |
| 32 | 41,8 | La Besbre |
| 41,8 | 45,7 | Sept-Fons, puis la Loire |
| 45,7 | 53,6 | Le canal latéral à la Loire |
| 53,6 | 60,4 | Les champs, puis la Loire |
| 60,4 | 67 | Le canal latéral, jusqu'au pont-canal de Digoin |
| 67 | 79,7 | Le canal du Centre et la Bourbince, jusqu'à Paray-le-Monial |
| 79,7 | 92,8 | Le ruisseau des Vernays, les étangs des Moines, le Charolais |
| 92,8 | 98,3 | L'Arconce |
| 98,3 | 110 | Le Brionnais, par Semur |
| 110 | 117,1 | La Loire |
| 117,1 | 129,2 | Le canal de Roanne à Digoin, et la boucle de Mably |
| 129,2 | 132,1 | La Loire, entre Roanne et le Coteau |

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; moins de 30 degrés visés, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `moulins` | `bourges-moulins`, cap 136 | cette route, cap 141 | **5 degrés** : tenu |
| `roanne` | cette route, cap 209 | `roanne-lyon`, cap 212 | **3 degrés** : tenu |

Sur la ligne, entre deux segments de 100 m, le plus fort virage fait 34 degrés, au km 93,6, sur l'Arconce.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 10 m sur les carreaux. Le vol va de 216 à 427 m d'altitude ; 1 625 m de montée en tout.

- **Aucun pic étroit, aucune marche** : la pente ne dépasse jamais 15 %, la limite de la fabrique, atteinte au km 100,9.
- **Un seul vrai sommet** : le Brionnais, du km 98 au km 110. On monte à 427 m au km 102,6, puis on plonge de 60 m vers la Loire, à Iguerande, du km 109,6 au km 110,2. C'est du relief, pas un défaut.
- Avant et après, le vol ondule entre 230 et 317 m, d'arbre en arbre, le long de l'eau.
- La hauteur médiane au-dessus du sol est de 26,5 m ; la plus grande, 72 m, au km 103,8, au-dessus du vallon après Semur ; la plus petite, 5,9 m, au km 90,3.
- **Six plats à moins de 9 m du sol**, dans des prés, de 90 à 310 m : km 5,5, 19,2, 29,2, 55,8, 90,1 et 93.
- **Aucun toit traversé** (`toits.mjs`). Au km 91,74, on passe à quelques mètres au-dessus d'une maison seule.

**Les cimes : 16 m sous des arbres, en deux endroits** (`cimes.mjs`), tous regardés dans le moteur, image arrêtée au mètre voulu :

| Km | Longueur | Profondeur | Ce que montre l'image |
|---|---|---|---|
| 83,09 | 12 m | 0,1 m | Entre deux cimes, au bord de l'étang des Moines ; l'abeille reste entière. Sans gravité |
| 91,75 | 4 m | 1,9 m | Une cime sur le côté droit, un quart de l'écran. Sans gravité |

**L'arbre du km 105,75 est contourné.** L'abeille le traversait sur 12 m, à 5,5 m sous la cime. Les points 720 à 723 de `trace.json`, comptés à partir de zéro, sont décalés vers l'ouest, jusqu'à 32 m, d'une bosse douce du km 105,4 au km 106,1. À l'abeille et à 4 m
de chaque côté, le vol recalculé passe à 5,7 m au moins au-dessus des cimes, au km 105,75. Regardé dans le moteur, image arrêtée aux km 105,70, 105,72, 105,74, 105,75, 105,76, 105,77, 105,78 et 105,80 : l'abeille est visible en entier partout. Au km 105,74 et au km 105,75, une cime passe
juste sous ses pieds.

**L'eau.** La ligne passe 20 km au-dessus de l'eau, en 138 morceaux. Au plus bas : 8,4 m au km 131,8 et 10,3 m au km 0,3, sur la Loire et l'Allier ; 11 m sur l'Arconce. Regardée dans le moteur
sur l'Allier (km 0,3), la Loire (km 66,9, 112,5, 116,1, 130 et 131), l'Arconce (km 94,1), la Bourbince (km 79,4 et 79,8), l'étang des Moines (km 83,2) et les canaux (km 47 et 122,6). Aucun arbre planté dans l'eau, aucun trou dans le
sol, aucun bâtiment flottant.

**Les câbles.** Des lignes à haute tension croisent le tracé 16 fois : km 3,65, 5,34, 7,23, 24,62, 35,49, 36,52, 40,31, 40,34, 78,04, 92,88, 94,10, 100,14, 124,2, 124,38, 129,99 et 130,04. Celle du km 5,34 porte 225 000 volts,
celle du km 124,2, 400 000 volts, les autres 63 000. Les pylônes sont à 67 m ou plus du croisement ; le plus proche de la ligne, au km 92,5, est à 49 m. L'abeille est à 10 m du sol au km 94,1, à 16 à 34 m ailleurs : un vrai câble pourrait
être à sa hauteur, la donnée ne la donne pas. Le jeu ne dessine ni pylône ni câble : rien ne se voit, regardé aux km 40,3, 94,1, 124,2 et 130.

**Les autoroutes** (carreaux, au pas de 100 m) : l'A79 est coupée aux km 11,2 et 41, la N7 aux km 5,8 et 130,4, la N79 au km 76,5. Aucune n'est longée. À Paray, une avenue à deux chaussées est à moins de 200 m du km 78,8 au km 79,8.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 322 points ; 74 passages de commune, 133 reliefs, 81 bâtiments, 70 eaux |
| Emplacements d'objets | 487 (159 berges, 30 toits, 298 arbres) ; plus grand écart 1 200 m, à partir du km 10,1 |
| Carreaux | 435 : 418 nouveaux, 17 partagés (8 avec `bourges-moulins`, 9 avec `roanne-lyon`) |
| Carrés lointains | 89, tous partagés avec `dev` d'aujourd'hui |
| Poids ajouté | 20,7 Mo, soit **0,16 Mo par km** |
| Carreau le plus lourd | `725_6607`, à Moulins : 213 Ko |

- **LiDAR HD** : aucun trou. Le détail est dans `referentiel/lignes/moulins-roanne/sources.md`.
- **Aucune correction à la main dans les carreaux.** Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.
- Le service de l'IGN a répondu trois fois « 400 » pendant la fabrication ; relancée, elle est allée au bout.

## Le budget du moteur

Mesuré par `budget-ligne.mjs`, villages posés, au pas de 100 m : 1 321 lieux, sur cinq tailles d'écran, puis 321 lieux pendant qu'un niveau de détail en remplace un autre. Au pas de 20 m, seulement autour du départ
(km 0 à 1,5), des km 15 à 16,5 et 17,5 à 19, de Paray (km 79 à 80,5), du contournement (km 104,5 à 107), de la gare de Pouilly (km 115,8 à 116,6) et du km 129 au bout. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles, pas de 100 m | 345 840, soit 77 % de la limite | km 130, carreau `784_6550`, ordinateur et téléphone couché |
| Triangles, pas de 20 m | **352 368, soit 78 %** | km 18,12, carreau `737_6599`, ordinateur et téléphone couché |
| Appels de dessin | **135, soit 90 % de la limite** | km 18,3, carreau `738_6599`, ordinateur et téléphone couché |
| Triangles et appels, pendant un changement de niveau | 328 618 et 134 | km 18,3, même carreau |

L'endroit le plus lourd n'est pas une ville : c'est le bois avant l'étang de la Brosse. Digoin, Paray et Roanne sont sous 350 000. Au contournement, au pas de 20 m : 261 436 triangles et 128 appels au plus. Une vue tournée par le joueur n'est pas comptée.

## Ce qui se voit dans le jeu

Plus de cent images prises au moteur, toutes regardées, villages compris ; six sont ici. Aucune erreur de console. Les six sont des images arrêtées au kilomètre dit, sans le panneau de mesure ; trente autres viennent de `capture.mjs`,
qui a seulement signalé deux fois « the slider moves nothing » : deux kilomètres demandés trop près l'un de l'autre.

| Image | Ce qu'on voit |
|---|---|
| `km-018.jpg` (km 18,3) | Le bois avant l'étang de la Brosse : l'endroit le plus lourd |
| `km-032.jpg` (km 32,1) | Le château de Thoury dans ses arbres, au bord des blés et d'un étang |
| `km-047.jpg` (km 47) | Le canal latéral et son halage, la Loire à gauche : le mieux de la route |
| `km-067.jpg` (km 66,9) | L'arrivée sur Digoin, au-dessus de la Loire |
| `km-080.jpg` (km 79,8) | La Bourbince à Paray-le-Monial, près de la basilique |
| `km-112.jpg` (km 112,5) | La Loire sauvage, en remontant vers Roanne |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Le pont-canal de Digoin** : le canal s'arrête d'un côté du fleuve et reprend de l'autre, seul le chemin de halage passe, et son tablier manque sur une dizaine de mètres au milieu. Regardé vue tournée à droite, au km 66,95.
2. **Les églises ressemblent à des immeubles** : toit de tuiles et rangées de fenêtres. La basilique de Paray, l'église d'Anzy et son clocher, la collégiale de Semur se lisent comme des barres de quatre à sept étages. C'est la route
   du roman brionnais : c'est ici que ce défaut coûte le plus.
3. **Des rubans clairs, en éclats, au milieu de l'eau** : sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface. D'autres routes le signalent.
4. **L'église d'Anzy, l'abbaye de Sept-Fons et le château de Beauvoir** passent sur le côté : sans tourner la vue, on les manque.
5. **Le pont Régemortes** est une dalle claire, presque au ras de l'Allier, sans arches.

## Les gares

Huit villages d'abeilles et l'arrivée à Roanne, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans `referentiel/lignes/moulins-roanne/feuille-de-route.md`.
`node outils/villages.mjs moulins-roanne --controle` : « 8 villages, every check holds », sans aucune note.

- **Répartition** : trois villages en bas (38 %), quatre entre deux (50 %), un en l'air (13 %) ; six sortes différentes, aucune plus de deux fois (25 %). Tout est dans la fourchette, sans phrase d'écart. Aucun `mast`.
  Avec cette ligne, le réseau de cet arbre est à 47 %, 40 % et 13 %.
- **Écarts** : 16 ; 15,7 ; 15,4 ; 15,5 ; 16,1 ; 17,9 ; 19,6 ; 15,9 km.
- **Une sorte s'écarte de la proposition** : Moulins, `stilts` au lieu de `barge`. La barge entrait par l'arrière dans le tablier du pont Régemortes ; aucun contrôle ne voit les ponts, l'image seule le montre. Sur pilotis,
  le village est dégagé, à moins de 2 m du pont.
- **Les planchers** (`planchers.mjs`) : « free » partout. De 159 à 286 boîtes par village, sous la limite de 320 ; seul Moulins dépasse 280, de six boîtes. Diou a été glissé de 60 m pour cela, à 47 080 : à 47 020, quatre maisons entraient dans des arbres. Pouilly est à 116 160, 13 m plus loin au sol qu'avant le contournement : au même endroit, à 116 147, un coin de maison entrait dans un arbre.
- **Deux maisons près du tube**, sans rien toucher : à Barreaux-de-Cire, la maison 7 déborde de près d'un demi-mètre sous le tube, plus de 30 m plus bas ; à Vouzance-au-Nectar, la maison 6 est seule de l'autre côté de la ligne, à 5 m à droite et 9 m plus bas.
- **Regardés** : les huit vues de dessus, puis chaque village dans le moteur, à l'arrivée, à l'arrêt et du dehors. Aucun plancher n'a l'air mal posé. Pouilly a été regardé de nouveau à sa nouvelle place : vu de dessus, à l'arrivée, à l'arrêt et du dehors.
- **Paray a changé de place et de sorte** le 2026-12-30, après une nouvelle visite des huit villages et de l'arrivée dans le jeu : du mètre 79 820, sur pilotis dans la Bourbince, au mètre 78 680, sur un long toit de sa rive. La tour était à 27 m
  du quai sans aucune passerelle, et l'auberge cachait presque toutes les maisons ; sur pilotis, aucune place entre les km 77,6 et 81,6 ne ramène la tour à moins de 6 m. Sur le toit, une courte passerelle mène au quai et toutes les maisons sont en
  vue. Ce que cela coûte : la gare est 1 km avant la basilique, au lieu de 100 m après. À Moulins, la tour est à 4 m du quai, sans passerelle dessinée : le nœud ne bouge pas.
- **Les grandes routes** : aucune gare à moins de 100 m d'une autoroute ou d'une route à deux chaussées. La plus proche est Paray, à 261 m. L'arrivée à Roanne est à 293 m.
- **Pour les routes voisines** : `bourges-moulins` finit par un `canopy`, cette route commence par un `stilts` ; elle finit par un `canopy`, `roanne-lyon` commence par un `air`. Noms et communes de Moulins et de Roanne recopiés de `noeuds-villages.json`.
- **Ce qui n'a pas tenu** : pas de gare à Digoin, à 12,8 km de la basilique de Paray, ni à Semur. Le pont-canal de la Vouzance remplace celui de Digoin, qu'on survole 4 km plus loin.
- **Sorte neuve proposée** : aucune. Le contrôle des places gagnerait à connaître les ponts.

## Choix de l'agent

- Tout le tracé, les gares et leurs noms, sauf ceux de Moulins et de Roanne.
- Huit villages, le plus que la règle permette, plutôt que six ou sept : un près de chaque grande eau.
- Paray plutôt que Digoin, et Anzy plutôt que Semur.
- Les passages dans les cimes des km 83,09 et 91,75 laissés tels quels : l'abeille y reste entière.
- Les six images : cinq beaux lieux et l'endroit le plus lourd.

## Doutes

- **La longueur**, à 0,5 km environ de la limite : un détour de plus, même petit, demande de couper ailleurs. Le contournement du km 105,75 n'a allongé la ligne que de 6,9 m.
- **La Sologne bourbonnaise**, 18 km sans fil : jolie, mais c'est elle qui rend la marge si mince.
- **Le nom « Barreaux-de-Cire »** ne se comprend que si l'on sait que l'étang s'appelle ainsi.
- **La gare d'Anzy** est au milieu d'un grand pré vide : l'église, à droite, n'est pas dans la vue de repos.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Depuis le contournement du km 105,75, tout ce qui suit est 6,9 m plus loin sur la ligne. Les passages au-dessus de l'eau et la hauteur médiane n'ont pas été recomptés ; `carte.jpg`, `controle.jpg` et `km-112.jpg` datent d'avant.
- La cause du trou dans le tablier du pont-canal de Digoin : la donnée ou le moteur.
- Aucun fait n'a été vérifié sur le web ; ceux dits de mémoire sont listés dans la feuille de route. S'y ajoutent le chevet de Paray et le clocher à huit pans d'Anzy, d'où viennent deux noms de villages.
- Les noms des sept villages inventés ont été cherchés dans deux couches de la BD TOPO (les lieux-dits et les zones habitées) : aucun lieu de ce nom. Pas ailleurs.
- Les images sont de jour, sans nuit ni pluie.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `moulins-roanne/`, depuis `referentiel/lignes/moulins-roanne/sources.md` ; le total de `carreaux/` (+ 418), celui de `lointain/` inchangé.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Moulins → Roanne, à passer à l'état fait ; 132,1 km tracés pour 86,1 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
