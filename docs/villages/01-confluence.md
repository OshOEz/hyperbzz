# La Confluence des Arches (01-confluence) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Écrite à l'étape 1 : rien n'est construit, et tous les sorts sont des choix de l'agent.

- **Ligne et lieu** : halte de Lyon (`lyon`, « Traboule-Miel »), première gare de Lyon–Valensole. Le même village est prévu à Vienne (`villages-3d.json`)
- **Bâtiments** (pièce, modèle, crédits) : Auberge des Deux Rives, Tour de la Confluence, Maison de traboule (à répéter), Passage voûté (à répéter) ; `village-confluence-{auberge,tour,maison,traboule}.glb`, faits et vus sur leurs quatre côtés (8,6 × 4,7 m, 14 m, 4,6 m et 3,2 m de haut). 120 crédits dépensés
- **Dernière comparaison** : aucune ; l'état du jeu est lu dans le code et les données, pas sur une vue

## Les pièces

Ouvertes une par une, de jour et de nuit, puis marges mesurées au pixel sur le fond gris (images de 1 024 px).

| Pièce | Plus petite marge jusqu'au bord | Coupée | À refaire | Crédits de 3D |
|---|---|---|---|---|
| 01 Auberge des Deux Rives | 121 px | non | non | 30 |
| 02 Tour de la Confluence | 121 px | non | non | 30 |
| 03 Maison de traboule | 121 px | non | non | 30 |
| 04 Passage voûté | 121 px | non | non | 30 |
| **Total** | | **aucune** | **0 crédit** | **120** |

- Pour la 3D, prendre les images **de jour** : celles de nuit ont un liseré bleu de détourage, et leurs halos sont posés sur des volets fermés.
- Chaque pièce n'est vue que de trois quarts : Meshy inventera l'arrière et le côté gauche.
- Écarts entre les pièces et la photo : la maison n'a aucune fenêtre sur le côté (n° 20) ; le passage est un tunnel profond à trois marches, alors que les arches de la photo sont minces et sans marches (n° 7) ; l'auberge n'a pas le patio que la photo montre dans son toit (n° 22).

## Le lieu : ce que disent les données

La gare est en hauteur, **pas le village**. Mesuré sur les vrais carreaux, avec les fonctions du moteur :

| Mesure | Lyon | Vienne, pour comparer |
|---|---|---|
| Sorte (`villages.json`) | clairière : planchers à 0,23 à 0,46 m du sol (`air` dans `sites.json`) | lampion : planchers suspendus, 32 m de vide sous l'auberge |
| Hauteur de la ligne au-dessus du sol | 31 m ; l'engin descend 30 m | pas d'engin |
| Dénivelé du sol, dans 17 m puis 45 m autour du village | 1,0 m puis 1,7 m | 22 m puis 53 m |
| Bâti, route large, eau dans ces 45 m | aucun ; quatre arbres, à 38 m et plus ; un sentier | arbres et bâti |
| Eau la plus proche | 276 m à l'ouest-nord-ouest (la Saône), 372 m à l'est-sud-est (le Rhône) | non mesurée |

Aujourd'hui, le jeu montre à Lyon, en planches : la terrasse de l'auberge, **trois** maisons-ruches sur les sept places, la tour de l'engin, sa cabine et son contrepoids.
L'emblème de Lyon est `passage`, « un passage voûté qui ne mène nulle part » (conception des villages, section 3) : c'est la pièce 04. Il n'a pas encore de dessin, et n'est pas affiché.

## Les éléments

« Attend OshOEz » : le sort écrit est une proposition ; il dépend d'une question de la section suivante. `Genre` : une forme de `build/dressing.ts`. Ces genres ne servent aujourd'hui qu'au village d'arrivée.

### De jour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Place claire devant l'auberge, en grandes dalles irrégulières usées, bord mangé par l'herbe | centre | jour | absent | fort | code | genre `yard` pour le fond ; dalles : un genre `paving`, polygones irréguliers de 0,4 à 0,9 m à plat dans `earth`, joints plus sombres, moins nombreux vers le bord | non | à faire |
| 2 | Ruelle pavée qui sort du passage et descend vers l'avant | gauche, devant le passage | jour | absent | fort | code | `paving` le long d'une ligne, 1,6 à 2 m de large | non | à faire |
| 3 | Chemin dallé devant la maison rose de gauche, jusqu'à la place | avant gauche | jour | absent | moyen | code | `paving`, 1,5 m de large, dalles plus rares, terre entre elles | non | à faire |
| 4 | Sentier de terre qui descend de la place aux arches | centre droit | jour | absent ; des planches relient les maisons | fort | réutiliser | genre `path`, 1,2 m, sans ornières (`size` sous 2) ; les lanternes du n° 48 le suivent | non | à faire |
| 5 | Muret de pierres en arc, à demi écroulé, autour d'un olivier | centre, devant la place | jour | absent | fort | réutiliser | genre `wall`, de 0,5 à 1,1 m : plusieurs tronçons de hauteurs différentes, pour le profil en ruine | oui | à faire |
| 6 | Murs ruinés en équerre, sur deux niveaux, au pied de la tour | droite de la place | jour | absent | moyen | réutiliser | `wall`, deux tronçons de 0,6 et 1,2 m | oui | à faire |
| 7 | Deux arches antiques côte à côte, pierre blonde, claveaux de brique, dessus cassé et herbu | avant droit, au bord de l'eau | jour | absent ; l'emblème `passage` n'est pas affiché à Lyon | fort | réutiliser | pièce 04, deux fois, comme le demande la fiche PDF. Elle est environ trois fois trop profonde : essayer à l'étape 3 de n'en garder que l'avant (`batiment.mjs --cut`). Si la coupe laisse un trou : arche en `block`, claveaux posés comme dans le genre `door` | oui | à faire |
| 8 | Herbe et touffes sur le dessus des arches | arches | jour | absent | faible | réutiliser | `tuft`, six à dix, accrochées à la pièce par `on` | non | à faire |
| 9 | Passage sous la maison jaune : arc de pierre, voûte, chambre au-dessus avec fenêtre à volets | gauche | jour | absent | fort | plus tard | la « traboule » du nom. Version simple maintenant : pièce 04 entre deux pièces 03, et au-dessus une chambre en `block`, un toit de tuiles comme celui du genre `awning`, une fenêtre `window` | oui | à faire |
| 10 | Maison rose de façade : deux fenêtres, porte ronde, chaînes d'angle blanches | avant gauche | jour | absent ; une maison-ruche | fort | réutiliser | pièce 03 telle quelle | non | à faire |
| 11 | Maisons serrées contre le passage : une rose à gauche, une étroite au milieu, deux basses derrière, toits à des hauteurs différentes | gauche | jour | absent | fort | réutiliser | pièce 03, trois ou quatre fois, tournée, mise à 0,8 à 1,1 fois sa taille, murs en contact | oui | attend OshOEz |
| 12 | Haute maison de pierre blonde, à deux toits | arrière gauche | jour | absent | moyen | réutiliser | `village-valensole-maison.glb`, déjà en pierre : à regarder à côté des autres avant de choisir ; sinon pièce 03 | oui | attend OshOEz |
| 13 | Petite maison rose à appentis, entre la haute maison et le passage | gauche, au milieu | jour | absent | faible | réutiliser | pièce 03 à 0,75 fois sa taille ; appentis : genre `awning` | non | attend OshOEz |
| 14 | Trois maisons roses derrière l'auberge et derrière la tour | arrière | jour | absent | moyen | réutiliser | pièce 03, trois fois | non | attend OshOEz |
| 15 | Maison rose de droite, seule au bord du rocher | droite | jour | absent ; une maison-ruche | fort | réutiliser | pièce 03. Elle ferme la place à droite : elle passe avant les n° 11 à 14 | non | à faire |
| 16 | Bâtiment bas à deux portes rondes, toit de tuiles | entre l'auberge et la tour | jour | absent | moyen | code | murs en `block`, deux portes comme le genre `door`, toit de tuiles comme `awning`. À demi caché par la tour | oui | à faire |
| 17 | Tour carrée de pierre à cordons de brique, dalle en porte-à-faux | droite de la place | jour | partiel : la tour de l'engin, en planches | fort | réutiliser | pièce 02. Environ trois fois l'auberge, soit 12 à 15 m (estimé à l'œil). Sa place et son rôle dépendent de la question 3 | non | attend OshOEz |
| 18 | Six cheminées de pierre à chapeau de tuile | toits | jour | absent | moyen | réutiliser | genre `chimney`, hauteurs variées | non | à faire |
| 19 | Lucarnes et petits jours ronds dans les pignons | maisons | jour | absent | faible | code | un carreau sombre de 0,2 à 0,3 m et un cadre en `block`, un par pignon visible | non | à faire |
| 20 | Fenêtres sur les côtés des maisons | maison de droite, passage | jour | absent | moyen | réutiliser | genre `window`, en brun : sa couleur de volet est celle de Valensole (`SHUTTER`) | oui | à faire |
| 21 | Arcature aveugle, corniche à modillons, bandeau, chaînes d'angle | auberge | jour | absent ; un mur de planches | moyen | réutiliser | déjà dans la pièce 01 | non | à faire |
| 22 | Patio ouvert dans le toit de l'auberge | derrière la façade | jour | absent | faible | plus tard | la pièce 01 ne le montre pas ; il ne se voit que d'en haut. Rien maintenant | oui | à faire |
| 23 | Plantes grimpantes | haute maison de pierre, angle droit de l'auberge, maison basse de gauche | jour | absent | moyen | réutiliser | genre `vine`, trois, deux sans fleurs roses | non | à faire |
| 24 | Pots de terre cuite plantés | portes de la maison de droite et du bâtiment bas, pied de la tour, maison rose de gauche | jour | absent | moyen | réutiliser | genre `pot`, sept environ | non | à faire |
| 25 | Grosse jarre ronde couchée | devant le bâtiment bas | jour | absent | faible | code | trois `rod` de terre cuite emboîtés, 0,7 m | non | à faire |
| 26 | Arbres verts en boule, de 3 à 4 m | bord gauche de la place, devant et derrière la maison de droite | jour | absent | fort | réutiliser | l'`orchard` de `dressing.ts` avec un vert franc : une ligne de couleur de plus à côté de `olive` ; sept environ | non | à faire |
| 27 | Oliviers et arbustes gris-vert | dans le muret en arc, devant le passage, près des arches | jour | absent | fort | réutiliser | genre `olive`, six à huit, de 1,2 à 2,5 m | non | à faire |
| 28 | Deux cyprès | arrière gauche ; derrière la maison de droite | jour | absent | moyen | réutiliser | genre `cypress`, 6 et 4 m | non | à faire |
| 29 | Grands arbres clairs, au tronc visible | derrière les maisons, à gauche | jour | partiel : de vrais arbres à 38 m et plus | moyen | réutiliser | même `orchard`, 5 à 6 m, trois ou quatre ; les vrais arbres de la place font le reste | non | à faire |
| 30 | Buissons ronds verts et gris | pied des murs, le long du sentier, tout le premier plan | jour | absent | fort | réutiliser | genre `bush`, trente à quarante, en groupes | non | à faire |
| 31 | Herbe sauvage et fleurs blanches, roses et lilas | tout le talus, de la place aux arches | jour | absent | fort | code | genre `meadow` : `tuft` de feuilles et de `blossom`, semées dans un contour comme `bed`. Sans lavande | non | à faire |
| 32 | Buissons à fleurs jaunes | premier plan, au centre | jour | absent | faible | réutiliser | six `bush` et leurs `tuft` jaunes | non | à faire |
| 33 | Longue échine de rochers gris, à lichen orangé | premier plan, au centre | jour | absent | fort | code | genre `rock` : blocs de 1 à 3 m à arêtes usées, imbriqués, facettes et teintes variées, taches de lichen par la couleur des sommets. Hauteur : question 2 | oui | attend OshOEz |
| 34 | Rochers entre la place et le sentier | centre, sous le muret | jour | absent | fort | code | `rock`, deux groupes de 1 à 1,5 m | oui | attend OshOEz |
| 35 | Falaise sous la maison de droite | droite | jour | absent : le sol est plat | fort | écarté | proposé : le sol de l'IGN a 1,7 m de dénivelé sur 45 m, une falaise de plusieurs mètres n'y tient pas. Au plus, des `rock` contre le pied de la maison | non | attend OshOEz |
| 36 | Pente du promontoire : village en haut, arches plusieurs mètres plus bas | tout le devant droit | jour | absent : le sol est plat | fort | écarté | proposé : même raison. Les arches se retrouvent au niveau de la place | non | attend OshOEz |
| 37 | Grève : sable, galets, gros blocs ronds au bord de l'eau | avant droit | jour | absent | moyen | code | un `yard` clair, le genre `rubble`, quelques `rock` ronds ; n'a de sens qu'avec de l'eau (question 1) | non | attend OshOEz |
| 38 | Pierres éparses et blocs tombés | pied des murs, sentier, autour des arches | jour | absent | moyen | réutiliser | genre `rubble` le long des n° 4, 5, 6 et 7 | non | à faire |
| 39 | Fleuve large au pied du village | toute la droite | jour | partiel : la Saône et le Rhône sont dessinés, à 276 et 372 m | fort | écarté | proposé : la vraie eau n'est pas au pied de cette place. Trois façons de faire à la question 1 | non | attend OshOEz |
| 40 | Écume et petites vagues sur les blocs | avant droit | jour | absent | faible | écarté | proposé : suit le n° 39. Le matériau `water` sait déjà faire l'écume | non | attend OshOEz |
| 41 | Le Y des deux cours d'eau, et sa pointe boisée | arrière, à droite de la tour | jour | absent de ce point | fort | écarté | la vraie confluence est à environ 3,5 km au sud (de mémoire, non mesuré). On n'en invente pas une autre | non | attend OshOEz |
| 42 | Rives boisées, plages, rive habitée d'en face | arrière | jour | absent : la vraie ville entoure la place | moyen | écarté | la vraie géographie est celle de l'IGN : une grande place de ville | non | écarté |
| 43 | Collines bleues étagées et brume | horizon | jour | partiel : le vrai relief lointain et le voile du ciel | faible | réutiliser | le lointain du moteur, en place | non | fait |
| 44 | Perches fines : une dans l'eau, une sur l'arche de droite | avant droit | jour | absent | faible | code | deux `rod` de 1,5 m ; celle de l'arche porte la flamme du n° 52. Celle de l'eau suit le n° 39 | non | à faire |
| 45 | Fleurs de trèfle roses et feuilles, floues, en très gros plan | bord gauche, coin droit | jour | absent | moyen | plus tard | un effet d'objectif, au ras de l'appareil. Version simple maintenant : des touffes roses au bord avant du talus (n° 31) | oui | à faire |
| 46 | Objets peu lisibles : armature blanche derrière l'auberge, arceau clair près de la maison de droite, tige couchée sur la place | arrière ; droite ; centre | jour | absent | faible | plus tard | sans doute des ratés de l'image : à montrer à OshOEz avec la photo. Rien maintenant | non | à faire |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 47 | Grand lampadaire de la place, environ 2 m, lanterne à mi-hauteur | entre l'auberge et la tour | nuit | absent | fort | code | genre `lantern` : une tige `rod`, une cage de quatre montants, `bulb` et `pool`. Le genre `lamp` existant est au ras du sol, sans poteau | non | à faire |
| 48 | Dix lanternes sur pied, de la place à la grève, chacune avec sa tache de lumière | en file le long du sentier | nuit | absent | fort | code | `lantern`, 0,6 à 0,9 m, une dizaine le long du n° 4 ; de jour, le pied reste et la flamme s'éteint | non | à faire |
| 49 | Balises qui s'allument de proche en proche à l'envol (fiche PDF, pas sur la photo) | la même file, puis le fleuve | nuit | absent | moyen | plus tard | version simple maintenant : elles s'allument ensemble. Ensuite, un décalage par lanterne dans le matériau `glow`, lancé par le départ | non | à faire |
| 50 | Deux appliques de part et d'autre de la grande porte, lumière sur le mur et au sol | auberge | nuit | absent | fort | réutiliser | deux lampes dans la fiche de style, deux ampoules `bulbs`, une nappe `spill` | non | à faire |
| 51 | Fenêtres de l'auberge, presque toutes allumées, volets ouverts | façade et côté gauche | nuit | absent | fort | code | les volets de la pièce sont fermés : genre `lit` devant chaque baie choisie, et deux battants ouverts. Laisser une ou deux baies sombres | oui | à faire |
| 52 | Flamme sur l'arche de droite, lampe au pied, reflets sur les deux arches | arches | nuit | absent | fort | réutiliser | une ampoule `bulbs`, une `lamp`, et une lampe par arche dans la fiche de style | non | à faire |
| 53 | Passage éclairé de l'intérieur, lumière qui coule sur les pavés | gauche | nuit | absent | fort | réutiliser | deux lampes sous la voûte dans la fiche de style, `bulbs`, et `spill` devant | non | à faire |
| 54 | Fenêtre de la chambre au-dessus du passage, un intérieur visible | gauche | nuit | absent | moyen | réutiliser | genre `window` (n° 9), déjà allumé la nuit ; l'intérieur n'est pas repris | non | à faire |
| 55 | Fenêtres chaudes des maisons, une sur trois éteinte | toutes les maisons | nuit | absent | fort | réutiliser | genres `lit` et `pane` sur la pièce 03, pas les mêmes d'une copie à l'autre | non | à faire |
| 56 | Appliques et lueurs aux portes des maisons du fond | derrière l'auberge, haute maison, maison de droite | nuit | absent | moyen | réutiliser | lampes de la fiche de style de la pièce 03 ; `spill` devant la maison de droite et sa petite lanterne `lamp` | non | à faire |
| 57 | Bâtiment bas : lampe dans la baie ouverte, applique sur le mur | entre l'auberge et la tour | nuit | absent | moyen | réutiliser | deux ampoules `bulbs` et une nappe `spill` | non | à faire |
| 58 | Lanternes posées au sol : pied de la maison rose, sortie du passage, bout du muret, massif du fond | gauche et arrière gauche | nuit | absent | moyen | réutiliser | genre `lamp`, cinq | non | à faire |
| 59 | Porte haute de la tour allumée, quatre ampoules au bord de la dalle | sommet de la tour | nuit | absent | fort | réutiliser | une lampe dans la fiche de style, `bulbs` sur le bord de la dalle | non | attend OshOEz |
| 60 | Guirlande tendue de la dalle vers l'autre rive | de la tour vers la droite | nuit | absent | fort | code | une file de `bulbs` sur une chaînette. Son autre bout est sur l'autre rive : l'accrocher au quai de la gare est une idée, voir la question 3 | non | attend OshOEz |
| 61 | Balises flottantes, une quinzaine, avec leurs longs reflets | sur le fleuve | nuit | absent | moyen | écarté | proposé : suit le n° 39 | non | attend OshOEz |
| 62 | Lumières de la rive d'en face et des collines | arrière | nuit | partiel : les fenêtres des vrais immeubles | faible | réutiliser | matériau `building`, en place | non | fait |
| 63 | Reflet de lune sur l'eau, ciel bleu de nuit | droite ; ciel | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel ; il est commun à toute la ligne. Le reflet suit le n° 39 | non | écarté |

## Ce qui ne tient pas sur cette halte : à faire valider par OshOEz

Rien n'est tranché ici. Le mot « halte en hauteur » vaut pour la gare de Lyon ; pour le village lui-même, il ne vaut qu'à Vienne.

1. **L'eau** (n° 37, 39 à 41, 61). La fiche en fait la signature du village : le Y, le quai, « l'eau défile le long du quai ». À Lyon, elle est à 276 m. Trois façons : s'en passer et garder les arches comme
   ruines sur la place ; un bassin ou un canal inventé au pied des arches, sur une vraie place ; un autre emplacement, alors qu'OshOEz a refusé de déplacer les gares.
2. **Le relief** (n° 33 à 36). La photo est un promontoire à plusieurs niveaux, la place de Lyon est plate. Soit tout est au même niveau, avec des rochers bas comme décor ; soit le village apporte sa propre
   butte, posée sur le vrai sol ; soit ni butte ni rochers.
3. **La tour** (n° 17, 59, 60). La sienne fait 12 à 15 m, celle de l'engin en planches en fait plus de 30 et monte à la gare. Soit deux tours voisines ; soit la tour de pierre habille l'engin, étirée ou posée
   sur un socle, et sa dalle d'envol devient le quai ; soit la tour de pierre seulement comme décor, plus loin.
4. **Les planchers** (n° 10 à 17). `sites.json` prévoit une auberge de 4,5 × 5,7 m, sept maisons de 3,2 × 3,2 m à 5,5 m au moins l'une de l'autre, et un emblème ; le jeu n'affiche que trois maisons à Lyon.
   La photo montre une auberge d'une douzaine de mètres et une dizaine de volumes qui se touchent. Le sol est libre sur presque tout le cercle de 45 m : garde-t-on ces places, ou pose-t-on le village au sol
   comme à Valensole ? Et que deviennent la terrasse et la chaise où elle se repose, et la vue qu'elles doivent laisser libre ?
5. **Lyon et Vienne** ont le même village, « un modèle de village par région » (OshOEz). À Vienne, il est suspendu au-dessus de 32 m de vide : ni place, ni sentier, ni rochers, ni arbres au sol n'y tiennent.
   Une conception pour les deux, ou Lyon d'abord et une version réduite pour Vienne ?

## Les places

Aucune place n'est écrite : elles dépendent des questions 1 à 4, et se mesurent aux étapes 2 et 4. Ce que la photo impose, vu de l'avant :

- la place vide au centre ; l'auberge au fond, un peu à gauche, sa porte ronde face à la place ;
- la tour à droite de l'auberge, légèrement en retrait de la maison de droite, et seule à dépasser l'horizon ;
- les maisons du passage à gauche, plus près que l'auberge, en grappe serrée ; la maison de droite seule ;
- le sentier part de la place, passe entre le muret et la maison de droite, et finit aux arches, à l'avant droit ;
- les rochers et les buissons ferment l'avant ; le reste des maisons fait un second rang, derrière.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant toute 3D | Correction |
|---|---|---|
| Lieu | La photo est une campagne au bord d'un fleuve ; la halte est une grande place de ville, bordée d'immeubles à partir de 56 m | Le cadrage de comparaison ne pourra pas reprendre l'arrière-plan : comparer le village, pas l'horizon |
| Couleurs | `dressing.ts` porte les couleurs de Valensole : volets lavande (`SHUTTER`), porte bleue (`BLUE`), tuile `#b8693f` | Palette dans `Style`, déjà demandée par le skill : pierre `#C5A478`, enduit rose `#C58E7D`, tuile `#974C35`, chêne `#533B30` |
| Lumière | Les lanternes brûlent aussi sur la photo de jour | Le jeu ne les allume que la nuit : garder |
| Répétition | Une seule pièce de maison pour une dizaine de maisons | Tourner, changer d'échelle, varier cheminées, fenêtres et enduit |
| Fiche PDF | Elle parle d'un « quai » et de « bateliers » ; la photo ne montre ni quai bâti, ni bateau | Suivre la photo ; n'ajouter un quai que si OshOEz garde l'eau |

## Plus tard, par Meshy

Trente crédits par pièce, d'après `SKILL.md`, sans compter l'image à générer. Rien ici n'est nécessaire pour commencer.

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 9 | Maison à cheval sur le passage | la maison seule, vue de trois quarts | 30 | à voir |
| 7 | Arche antique mince, à claveaux de brique | une arche seule | 30 | à voir : 04-comtat |
| 33, 34 | Deux ou trois rochers à lichen, à répéter | un rocher par image | 60 à 90 | la plupart |
| 11, 12 | Une seconde maison, plus basse, à enduit clair | la maison seule | 30 | aucun connu |
| 5, 6 | Modules de muret | ceux de la fiche 06 | 0 de plus | tous ceux à pierres sèches |

## Ce qui n'est pas vérifié

- Le solde de crédits Meshy : aucun appel n'a été fait.
- Aucune vue du jeu n'a été prise à Lyon : la colonne « Dans le jeu » vient du code et des données.
- Les tailles en mètres et les nombres d'objets sont lus à l'œil sur la photo.
- Le budget de triangles et d'appels de dessin à Lyon, avec ce village.
- L'arrière des quatre pièces, et la coupe du passage voûté.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire du 2026-12-28 | | | |
