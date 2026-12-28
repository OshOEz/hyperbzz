# Les Pavillons de Zinc (07-zinc) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`. Écrite à l'étape 1 : rien n'est construit, et tous les sorts sont des choix de l'agent.

- **Ligne et lieu** : à choisir par OshOEz entre Paris, Versailles et Rambouillet, sur `chartres-paris`. L'agent recommande **Rambouillet** (section « Le lieu »)
- **Bâtiments** (pièce, modèle, crédits) : Auberge à arcades, Tour de l'Allée, Maison à mansarde (six fois), Pavillon d'orangerie. `village-zinc-{auberge,tour,maison,orangerie}.glb`, faits et vus sur leurs quatre côtés (6,3 m, 15 m, 5 m et 3,8 m de haut ; auberge de 12,1 × 6,6 m). 132 crédits, dont 12 pour l'image de l'auberge, refaite depuis la photo
- **Dernière comparaison** : aucune

## Les pièces

Ouvertes une par une, de jour et de nuit. **La marge au bord de l'image ne suffit pas** : elle vaut 121 px ou plus partout, parce que des dessins coupés ont été recentrés sur le fond gris.
La colonne « Bord droit » donne la part du côté de la silhouette qui suit une ligne parfaitement droite, à 3 px près : c'est elle qui trahit une coupe.

| Pièce | Fichier | Bord droit | Coupée | À refaire | Crédits de 3D |
|---|---|---|---|---|---|
| 01 Auberge à arcades | `pieces/jour/01-auberge-jour.png` | à droite, 34 % de la hauteur (nuit : 59 %) | **oui** : toit, corniche et chaîne d'angle tranchés net | **oui** | 30 |
| 02 Tour de l'Allée | `pieces/jour/02-tour-jour.png` | en bas, 46 % de la largeur (nuit : 52 %) | **oui, un peu** : l'angle avant du pied et le seuil de la porte, environ 3 % de la hauteur | **oui**, dans le même lot | 30 |
| 03 Maison à mansarde | `pieces/jour/03-maison-jour.png` | aucun (4 % au plus) | non | non | 30 |
| 04 Pavillon d'orangerie | `pieces/jour/04-module-local-jour.png` | aucun (3 % au plus) | non | non | 30 |
| **Total** | | | **deux** | **deux images** ; prix à lire dans `get_balance` | **120** |

- Les images de nuit ont les mêmes coupes : elles ne peuvent pas servir de secours. Pour la 3D, prendre les images de jour.
- **Refaire l'auberge en suivant la photo**, pas seulement son bord : la pièce a trois arches fermées par des portes et quatre fenêtres ; la photo a six arches ouvertes en façade et trois sur le côté, avec une galerie où l'on s'assoit.
- La maison a un pignon droit et ses lucarnes sur le long pan ; sur la photo, le toit descend aussi sur le petit côté, avec une lucarne au-dessus de deux fenêtres. Écart accepté.
- Le pavillon est ouvert, à deux arches en façade ; l'orangerie de la photo a trois baies vitrées et un corps plus long (n° 5).
- Chaque pièce n'est vue que de trois quarts : Meshy inventera l'arrière.

## Le lieu : trois possibilités

OshOEz a confirmé « le même village pour tous » : les haltes d'une région partagent leurs pièces. La question est donc : **lequel des trois en premier ?**

**Ce qui est vrai pour les trois.** `chartres-paris` a son tracé, ses 358 carreaux et ses lieux, mais ni `villages.json`, ni `sites.json`, ni `decor.json` : aucune halte, aucun village.
`reseau.json` la dit « relue », pas en ligne ; `docs/passation.md` demande de le confirmer. `paris-sens` est « fabriquée », sans halte non plus, et ne touche que Paris, son point de départ.
La règle des gares demande cinq à sept villages sur `chartres-paris`.

| | Paris | Versailles | Rambouillet |
|---|---|---|---|
| Place sur la ligne | km 114,2 : l'arrivée, devant Notre-Dame ; aussi le départ de `paris-sens` | km 86,6 à 93 ; château au km 92,4 | km 42,8 à 44,6 ; château au km 44,4 |
| Ce que le moteur sait faire | un village d'arrivée, au sol : **oui, comme à Valensole** | une halte : conception à valider d'abord | une halte : conception à valider d'abord |
| Places libres et plates trouvées (sondage) | 37, dont aucune à moins de 1,3 km de l'arrivée ; une seule dans les 2 premiers km de `paris-sens` | 172, dans le parc et les bois (km 85,5 à 92,4) | 17, dans le parc (km 42,8 à 44,9) |
| Bois, de 45 à 160 m autour des meilleures | 22 % au plus | 77 à 81 % | 56 à 78 % |
| Bâti, au même endroit | 0 à 28 % | 0 % | 0 à 4 % |
| Dénivelé dans 17 m, puis 45 m | 0,1 à 0,7 m, puis 0,3 à 3,4 m | 1,0 à 1,5 m, puis 2,5 à 3,8 m | 0,8 à 1,4 m, puis 2,8 à 3,8 m |
| Sortes permises par `outils/villages.mjs --autour` | en bout de ligne : sol, toits, air | km 91,7 à 92 : sol, arbres, air | km 43,8 à 44,2 : sol, arbres, air, par endroits pilotis |
| Face à la photo | les toits de zinc, oui ; la forêt, non | l'axe, les parterres et l'orangerie, oui ; mais le vrai château, son parc et sa vraie orangerie sont à côté | la forêt, l'allée et les pavillons isolés, oui ; un vrai château aussi, dans un parc boisé |

Sondage : une grille de 30 m, à 400 m environ au plus de la ligne, sur les vrais carreaux. Une place est libre si le sol a 1,5 m de dénivelé au plus dans 17 m, sans bois, culture, arbre isolé ni route large, et s'il n'y a ni bâtiment ni eau
dans 45 m. Le chiffre ne remplace pas l'étape 2. Bois, bâti et dénivelés sont ceux des cinq meilleures places de chaque lieu ; pour Paris, des dix regardées.

- **Rambouillet, recommandé.** La photo est « une allée de forêt » (fiche PDF) : c'est le seul des trois où le décor de la photo peut être le vrai paysage, sans se mesurer à un monument plus grand que lui. Meilleure place du sondage :
  (612 510 ; 6 838 470), km 43,9, à 359 m de la ligne, 78 % de bois autour. Coût : poser les gares de la route et valider la conception d'une halte. Limite : 17 places seulement dans le parc. Repli : 434 autres entre l'étang de la Tour et Vieille-Église (km 46,5 à 53,6), moins boisées (45 % au plus), hors de la commune.
- **Versailles, second choix.** Il a les plus boisées des places plates, près de la tête du Grand Canal (km 91,8). Mais notre petite orangerie y serait une copie à côté de l'original. Même coût que Rambouillet.
- **Paris, le plus rapide, le moins ressemblant.** Pas de halte à concevoir, mais aucune place libre près de l'arrivée, et ni forêt ni allée : les lignes d'effet fort 8, 10, 13 et 17 y perdraient leur sens. La fiche dirait surtout « écarté ».

## Les éléments

« Attend OshOEz » : le sort écrit est une proposition, qui dépend du lieu ou d'une question plus bas. `Genre` : une forme de `build/dressing.ts`. « Dans le jeu » vaut « absent » partout où rien n'est dit : il n'y a aucun village sur cette ligne.

### De jour

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Auberge à arcades : pierre blonde, toit à la Mansart en zinc, neuf lucarnes visibles, balcons de fer, quatre souches de cheminée | avant gauche | jour | absent | fort | réutiliser | pièce 01 refaite : balcons, lucarnes, mitres et chaînes d'angle sont dans la pièce | non | à faire |
| 2 | Galerie ouverte sous les arcades, portes bleues au fond | rez-de-chaussée de l'auberge, deux côtés | jour | absent | fort | réutiliser | à demander dans l'image refaite de la pièce 01. Sinon, elle est fermée et les tables du n° 14 passent devant | oui | à faire |
| 3 | Six maisons à mansarde, trois de chaque côté de l'allée, tournées pareil, volets bleus, mitres de terre cuite | centre, en deux rangs | jour | absent | fort | réutiliser | pièce 03, six fois, à 0,95 à 1,05 fois sa taille. Ici, la régularité est voulue | non | à faire |
| 4 | Tour carrée très élancée, plateforme en encorbellement à garde-corps de fer, lanternon à toit de zinc et flèche | droite, dans les arbres | jour | absent | fort | réutiliser | pièce 02 refaite ; garder vide le bord de sortie, qui dépasse à droite. Petit socle clair : genre `yard` | non | à faire |
| 5 | Orangerie au bout de l'axe : trois grandes baies cintrées vitrées à menuiseries bleues, long toit de zinc | fond, au centre | jour | absent | fort | code | pièce 04, plus un genre `glazing` : un vitrage cintré à petits bois en `rod`, posé dans chaque arche ouverte | oui | à faire |
| 6 | Quatre pavillons suspendus en l'air : plateau rond, garde-corps, petit toit de zinc, dessous en cône | deux à gauche, deux à droite, au-dessus des arbres | jour | absent | fort | réutiliser | le haut de la pièce 02, coupé par `batiment.mjs --cut … --above …`, quatre fois ; dessous en `rod` évasé. À essayer à l'étape 3 | oui | attend OshOEz |
| 7 | Cour de gravier clair autour de l'auberge | avant | jour | absent | fort | réutiliser | genre `yard`, bords nets | non | à faire |
| 8 | Grande allée droite et claire, de l'auberge à l'orangerie | centre | jour | absent | fort | réutiliser | genre `yard` tout en longueur, 5 à 6 m de large ; `path` y creuserait des ornières | non | à faire |
| 9 | Allées secondaires : entre les parterres, devant les maisons, vers la tour, sentiers de forêt | partout | jour | absent | moyen | réutiliser | genre `path`, 1 à 2 m, sans ornières | non | à faire |
| 10 | Double rang d'arbres taillés en boule, sept ou huit par côté | bords de l'allée | jour | absent | fort | réutiliser | l'`orchard` de `dressing.ts` avec un vert franc : la même couleur que demande la fiche de Lyon (n° 26) ; 3 à 4 m, à intervalle régulier | non | à faire |
| 11 | Hautes haies taillées au carré, autour des jardins des maisons et de l'orangerie | centre et fond | jour | absent | fort | code | genre `hedge` : un volume de feuilles à dessus plat le long d'une ligne, `size` pour la hauteur, 0,8 à 1,2 m | non | à faire |
| 12 | Parterres à la française : bordures de buis basses, gazon, fleurs blanches et gris-vert | devant l'auberge, devant l'orangerie | jour | absent | fort | code | `hedge` à 0,25 m en contours fermés, `tuft` clairs dedans ; `bed` planterait de la lavande | oui | à faire |
| 13 | Forêt de grands chênes serrés, tout autour | tout le pourtour | jour | partiel : les vrais bois de l'IGN, selon le lieu | fort | réutiliser | les vrais arbres du lieu ; une couronne d'`orchard` de 6 à 9 m pour fermer les trous, dans la limite des 45 m et du budget | non | attend OshOEz |
| 14 | Neuf tables rondes de terrasse et leurs chaises | sous et devant les arcades | jour | absent | moyen | code | genre `table` : plateau et pied en `rod`, trois chaises en `block`, fer sombre | oui | à faire |
| 15 | Pots de terre cuite à boule de buis, une quinzaine ; quatre orangers en boule sur tige | pied de l'auberge ; devant l'orangerie | jour | absent | moyen | réutiliser | genre `pot`, avec une boule ronde sans fleurs roses ; tige en `rod` pour les orangers | non | à faire |
| 16 | Ifs et cyprès en cône, six grands et une dizaine de petits | angles de la cour, jardins, côtés de l'orangerie | jour | absent | moyen | réutiliser | genre `cypress`, 1 à 5 m | non | à faire |
| 17 | Grands chênes isolés, tronc et branches visibles | avant droit, bord gauche, derrière la tour | jour | absent | fort | réutiliser | `orchard` à 7 à 9 m, quatre ou cinq ; le plus gros, à droite, ferme l'image | oui | à faire |
| 18 | Arbres moyens et buissons du premier plan | tout le bord avant | jour | absent | moyen | réutiliser | `orchard` à 2 à 4 m et `bush`, par groupes irréguliers | non | à faire |
| 19 | Rond-point planté : allée en anneau autour d'un massif rocailleux | derrière l'auberge, à droite | jour | absent | moyen | réutiliser | `path` en boucle, `ring` de pierres, `bush` au milieu | non | à faire |
| 20 | Muret de pierre à chaperon plat, en équerre | avant droit | jour | absent | moyen | réutiliser | genre `wall`, 0,9 m, et une file de `block` plats dessus | oui | à faire |
| 21 | Portail : deux piliers à boule de pierre, petite grille de fer | avant, au bout du muret | jour | absent | moyen | code | piliers en `block`, boule, grille en `rod` ; le genre `gate` est une barrière de champ | non | à faire |
| 22 | Sous-bois : herbe rase, touffes, petites fleurs, pierres éparses | droite et avant droit | jour | partiel : le sol du jeu | faible | réutiliser | genre `rubble` et des `bush` bas | non | à faire |
| 23 | Un gros rocher gris arrondi, et deux petits | droite | jour | absent | faible | réutiliser | le genre `rock` prévu pour Lyon (n° 33), quand il existe ; sinon un `block` très usé | non | à faire |
| 24 | Jarre sombre et petits objets clairs dans les massifs | derrière l'auberge, à droite | jour | absent | faible | réutiliser | la jarre prévue pour Lyon (n° 25) ; les objets clairs, illisibles, ne sont pas repris | non | à faire |
| 25 | Forêt ondulée jusqu'à l'horizon, brume légère | arrière | jour | partiel : le vrai relief et le voile du ciel | faible | réutiliser | le lointain du moteur, en place ; ce qu'on y voit dépend du lieu | non | attend OshOEz |
| 26 | Éclats blancs semés dans l'herbe | avant droit | jour | absent | faible | écarté | défauts de l'image : ils ne représentent rien de reconnaissable | non | écarté |

### De nuit

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 27 | Neuf lanternes pendues dans les arches, voûtes orangées | auberge | nuit | absent | fort | réutiliser | `bulbs` pour les neuf. Huit lampes au plus par bâtiment : une lampe pour deux arches dans la fiche de style | non | à faire |
| 28 | Nappe de lumière sur le gravier, devant les arcades | cour | nuit | absent | fort | réutiliser | genre `spill`, une nappe par groupe d'arches | non | à faire |
| 29 | Petites appliques sur les piles des arches et à l'étage | auberge, façade | nuit | absent | moyen | réutiliser | `bulbs`, une dizaine, sans lampe | non | à faire |
| 30 | Fenêtres de l'étage et lucarnes allumées ; les deux lucarnes de gauche éteintes | auberge | nuit | absent | fort | réutiliser | genres `lit` et `pane` sur la pièce 01 | non | à faire |
| 31 | Maisons : deux fenêtres et une lucarne allumées par petit côté | les six maisons | nuit | absent | fort | réutiliser | `pane` sur la pièce 03, pas les mêmes d'une copie à l'autre | non | à faire |
| 32 | Orangerie allumée de l'intérieur, trois baies dorées | fond | nuit | absent | fort | réutiliser | une ou deux lampes dans la pièce, `lit` derrière le vitrage du n° 5, `spill` devant | non | à faire |
| 33 | Lanternon de la tour, le point le plus vif de l'image, comme un phare | sommet de la tour | nuit | absent | fort | réutiliser | une lampe forte, une grosse ampoule `bulbs` (`size`), dont le halo suffit ; pas de rayons d'objectif | non | à faire |
| 34 | Fentes de la tour allumées, dessous de la plateforme éclairé | tour | nuit | absent | moyen | réutiliser | `pane` dans les ouvertures ; deux lampes sous l'encorbellement | non | à faire |
| 35 | Pavillons suspendus : vitres dorées, rang d'ampoules sous le plateau | les quatre | nuit | absent | fort | réutiliser | `bulbs` en cercle et une lampe par pavillon ; suit le n° 6 | non | attend OshOEz |
| 36 | Balises au ras du sol, des deux côtés de l'allée | allée | nuit | absent | fort | réutiliser | genre `lamp`, environ huit par côté, au pied des arbres | non | à faire |
| 37 | Balises des jardins, des haies, des sentiers et de la tour | partout | nuit | absent | moyen | réutiliser | genre `lamp`, une vingtaine, plus rares vers la forêt | non | à faire |
| 38 | Flammes plus vives : portail, bout du muret, parterre de devant | avant | nuit | absent | moyen | réutiliser | `lamp`, quatre ou cinq, plus fortes | non | à faire |
| 39 | Troncs et rocher éclairés d'en bas | lisière droite, gauche des maisons | nuit | absent | faible | réutiliser | une `lamp` au pied de quatre ou cinq arbres du décor : leur lumière est déjà cuite sur les formes `solid` | non | à faire |
| 40 | Balises qui guident l'envol au-dessus des arbres (fiche PDF, pas sur la photo) | de la tour vers la forêt | nuit | absent | moyen | plus tard | version simple maintenant : n° 35 et 36 allumés ensemble. Ensuite, le même décalage que la file de Lyon (n° 49) | non | à faire |
| 41 | Lune, nuages et ciel bleu | en haut à droite | nuit | absent : ciel violet | moyen | écarté | OshOEz, le 2026-12-28 : le ciel de nuit du jeu reste tel quel, commun à toute la ligne | non | écarté |

## À trancher par OshOEz

1. **Le lieu** : Rambouillet (recommandé), Versailles ou Paris. À Rambouillet et à Versailles, il faut d'abord poser les gares de la route et valider la conception d'une halte.
2. **La longueur de l'allée.** À l'œil, l'axe fait trois à quatre fois la longueur de l'auberge ; le moteur tient les bâtiments dans un cercle de 17 m de rayon, et l'habillage dans 45 m (`RADIUS`, `build/decor.ts`).
   Soit on resserre : quatre maisons au lieu de six, orangerie proche (recommandé pour commencer) ; soit on élargit le cercle, ce qui demande une place plus grande et plus de triangles.
3. **Les pavillons suspendus** (n° 6, 35). Rien ne les porte. Les garder flottants, comme sur la photo (recommandé : c'est ce qui rend ce village unique) ; les poser sur des mâts ; ou s'en passer.

## Les places

Aucune place n'est écrite : elles se mesurent aux étapes 2 et 4. Ce que la photo impose, vu de l'avant :

- l'auberge devant, à gauche de l'axe, de trois quarts ; sa cour l'entoure ;
- l'allée part derrière elle, droite, et finit à l'orangerie, seule au fond et face à nous ;
- les maisons en deux rangs égaux, chacune derrière le rang d'arbres, haies entre elles ;
- la tour à droite, hors de l'axe, seule à dépasser les arbres ;
- la forêt touche le village de tous les côtés.

```json
{}
```

## Ce qui jure, sans être un manque

| | Constat, avant toute 3D | Correction |
|---|---|---|
| Cadrage | La photo est prise de haut, plus que celles de Valensole et de Lyon | Régler la vue de comparaison en plongée ; vérifier aussi à la hauteur de l'abeille, où les parterres disparaissent |
| Couleurs | `dressing.ts` porte celles de Valensole : volets lavande, porte bleue, tuile, pierre sèche | Palette dans `Style`, déjà demandée par le skill : pierre `#E1CEB0`, zinc `#657482`, volets `#344F69`, vert `#4E603E`, lumière `#E4A954` |
| Régularité | Le skill demande des groupes irréguliers ; ici, tout est aligné et taillé | Suivre la photo dans l'axe et les jardins, l'irrégularité seulement en lisière |
| Budget | Neuf bâtiments font environ 43 000 triangles aux limites du skill, sans les pavillons, au milieu d'un bois | Mesurer le lieu avant d'habiller ; resserrer (question 2) aide aussi |

## Plus tard, par Meshy

Trente crédits par pièce, d'après `SKILL.md`, sans compter l'image à générer.

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|
| 6 | Pavillon suspendu | un pavillon seul, d'après la photo | 30 | aucun connu |
| 5 | Orangerie à trois baies vitrées | la façade de la photo | 30, à la place de la pièce 04 si elle déçoit | aucun connu |
| 14 | Table de terrasse et ses chaises | une table seule | 30 | à voir : tous ceux qui ont une auberge |
| 17 | Grand chêne | un arbre seul | 30 | à voir |

## Ce qui n'est pas vérifié

- Le solde Meshy et le prix d'une image refaite : aucun appel n'a été fait.
- Les places du sondage n'ont été regardées ni sur une photo aérienne, ni dans le moteur ; les arbres comptés sont ceux des carreaux, pas ceux que le moteur plante dans les bois.
- Les tailles en mètres et les nombres d'objets sont lus à l'œil sur la photo.
- Le budget de triangles et d'appels de dessin aux trois lieux, et la coupe du haut de la tour pour les pavillons.

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
| Aucun : inventaire du 2026-12-28 | | | |
