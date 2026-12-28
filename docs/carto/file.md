# File d'attente du réseau

Quelles routes, dans quel ordre, sur quelle machine. OshOEz peut changer l'ordre à tout moment : le chef relit ce fichier avant chaque route. Une
ligne `ARRÊT` en tête du fichier l'arrête. L'avancement n'est pas ici : il est dans [`journal.md`](journal.md), les branches et les PR.

Une **route** est un dossier, une branche `feat/reseau-<id>` et une PR. Le numéro et les kilomètres viennent de `referentiel/reseau.json` : ces
kilomètres sont estimés (la distance droite plus 5 %), un vrai tracé est plus long, d'un tiers environ.

## Ce qui est fait

| Route | Tronçons | État au 2026-12-28 |
|---|---|---|
| `lyon-valensole` | Route 1, Le Rhône : 8 tronçons, 317,8 km | En ligne, jouée. Tracée avant les règles du réseau : elle ne les tient pas, et n'est pas à refaire sans l'accord d'OshOEz |
| `chartres-paris` | Route 12 : 3 tronçons, 114,1 km | Fabriquée, dans `dev` (PR #34). Données et outil relus ; image du moteur pas relue par quelqu'un d'autre, alors que `reseau.json` dit « relu » |
| `paris-sens` | Route 2, premier tronçon : 156,5 km | Fabriquée, dans `dev` (PR #34) : 511 carreaux, 93 carrés lointains, budget et captures faits. Pas relue |

## Les décisions d'OshOEz

- 2026-12-26 : tracé du réseau accepté ; Corse gardée ; Dieppe et Chartres ajoutées ; routes intéressantes (fleuves, vallées, monuments) ; première
  route : Chartres → Paris ; tout se fait au fur et à mesure.
- 2026-12-28 : la cartographie en masse part sur un autre Mac mini, en parallèle.
- 2026-12-28 : nouvel ordre, pour la collection d'abeilles : d'abord les routes qui relient une des 35 villes de départ à Valensole, la plus proche du réseau en premier. Dieppe, Poitiers, La Rochelle, Pau, Bayonne et la Corse passent après le lancement.

## La route 2, La Saône : reprise par le Mac mini, à faire en premier

**Donnée au Mac mini par OshOEz le 2026-12-28.** L'autre machine n'y a rien commencé : ni tracé, ni branche, ni carreau. Seul Paris → Sens est fait, dans `dev`.

| Ordre | Route | Tronçons | Km estimés | Note |
|---|---|---|---|---|
| 1 | `chalon-lyon` | Chalon-sur-Saône → Mâcon → Lyon | 118,3 (55,8 + 62,5) | La Saône ; ouvre Dijon et Besançon |
| 2 | `auxerre-chalon` | Auxerre → Chalon-sur-Saône | 156,1 | Le Morvan ou le canal de Bourgogne, au choix du traceur |
| 3 | `sens-auxerre` | Sens → Auxerre | 52,1 | L'Yonne ; relie enfin Paris, et tout ce qui y mène, à Valensole |

- **D'abord les deux nœuds `auxerre` et `chalon`**, que personne n'a posés : même méthode que `CHEF.md`, section 3, sur une petite branche `feat/reseau-noeuds-saone`, avec sa PR vers `dev`.
- **L'ordre et la priorité sont un choix de l'agent** : ces trois routes passent avant les 28 du tableau, parce que Paris, Rouen, Amiens, Lille, Chartres, Dijon et Besançon n'atteignent Valensole que par elles. Les routes déjà commencées se finissent d'abord. OshOEz peut les déplacer.

## Le Mac mini : la suite

**Ordre changé par OshOEz le 2026-12-28, pour la collection d'abeilles** : le but du jeu devient de mener à Valensole des abeilles parties de 35 villes. Une
route compte si elle ouvre une de ces villes, et la plus proche de ce qui est déjà relié à Valensole passe d'abord. La consigne entière est
`docs/superpowers/plans/2026-12-28-ordre-des-routes.md` (PR #46).

Les routes commencées avant ce changement se finissent d'abord : `gap-sisteron`, `sisteron-valensole`, `annecy-grenoble`, `grenoble-sisteron`,
`rouen-paris`, `marseille-manosque`, `roanne-lyon`, `amiens-paris`, `toulon-valensole`, `clermont-saint-etienne`, `lille-amiens`,
`saint-etienne-vienne`, puis `toulouse-carcassonne`, `montpellier-avignon` et `narbonne-montpellier`, dessinées depuis.

Deux routes de front peuvent partager un nœud (`CHEF.md`, section 4).

### Les 28 routes à faire avant le lancement

Les kilomètres sont ceux de `file.md`, estimés.

| N° | Route | Tronçons | Km estimés | Ville ouverte | Attend |
|---|---|---|---|---|---|
| 1 | `montpellier-avignon` | Montpellier → Nîmes → Avignon | 87,7 | Nîmes, Montpellier | |
| 2 | `nice-valensole` | Nice → Grasse → Castellane → Valensole | 115,0 | Nice | l'eau de mer |
| 3 | `narbonne-montpellier` | Narbonne → Béziers → Montpellier | 90,9 | (mène aux deux suivantes) | |
| 4 | `perpignan-narbonne` | Perpignan → Narbonne | 57,3 | Perpignan | |
| 5 | `carcassonne-narbonne` | Carcassonne → Narbonne | 55,5 | (mène à Toulouse) | |
| 6 | `toulouse-carcassonne` | Toulouse → Carcassonne | 89,7 | Toulouse | |
| 7 | `limoges-clermont` | Limoges → Clermont-Ferrand | 148,7 | Limoges | |
| 8 | `dijon-chalon` | Dijon → Chalon-sur-Saône | 64,9 | Dijon | le nœud `chalon` |
| 9 | `besancon-chalon` | Besançon → Chalon-sur-Saône | 107,3 | Besançon | le nœud `chalon` |
| 10 | `mulhouse-besancon` | Mulhouse → Besançon | 119,6 | Mulhouse | |
| 11 | `strasbourg-mulhouse` | Strasbourg → Mulhouse | 101,4 | Strasbourg | |
| 12 | `nancy-dijon` | Nancy → Dijon | 183,2 | Nancy | |
| 13 | `metz-nancy` | Metz → Nancy | 49,8 | Metz | |
| 14 | `le-havre-rouen` | Le Havre → Rouen | 75,5 | Le Havre | l'eau de mer |
| 15 | `troyes-auxerre` | Troyes → Auxerre | 70,5 | (mène à Reims) | le nœud `auxerre` |
| 16 | `reims-troyes` | Reims → Troyes | 112,2 | Reims | |
| 17 | `agen-toulouse` | Agen → Toulouse | 98,6 | (mène à Bordeaux) | |
| 18 | `bordeaux-agen` | Bordeaux → Agen | 124,1 | Bordeaux | |
| 19 | `moulins-roanne` | Moulins → Roanne | 86,1 | (mène à Orléans) | |
| 20 | `bourges-moulins` | Bourges → Moulins | 95,8 | (mène à Orléans) | |
| 21 | `orleans-bourges` | Orléans → Bourges | 103,5 | Orléans | |
| 22 | `tours-bourges` | Tours → Bourges | 140,2 | Tours | |
| 23 | `le-mans-tours` | Le Mans → Tours | 81,7 | Le Mans | |
| 24 | `angers-tours` | Angers → Tours | 98,2 | Angers | |
| 25 | `nantes-angers` | Nantes → Angers | 84,9 | Nantes | |
| 26 | `rennes-angers` | Rennes → Angers | 116,0 | Rennes | |
| 27 | `caen-le-mans` | Caen → Le Mans | 143,9 | Caen | |
| 28 | `brest-rennes` | Brest → Rennes | 220,4 | Brest | |

- **Une route qui attend se saute**, puis se reprend dès que ce qu'elle attend est dans `dev`. C'est déjà ta règle.
- **« L'eau de mer »** : la surface d'eau de la branche `feat/eau-de-mer`. La mer à 0 m, elle, est dans `dev` (PR #42).

### Les routes d'après le lancement

Aucune des 35 abeilles n'y passe. Ne les commence qu'une fois la liste précédente finie, dans cet ordre :

| N° | Route | Tronçons | Km estimés |
|---|---|---|---|
| 29 | `dieppe-rouen` | Dieppe → Rouen | 56,0 |
| 30 | `poitiers-tours` | Poitiers → Tours | 98,6 |
| 31 | `la-rochelle-bordeaux` | La Rochelle → Bordeaux | 161,2 |
| 32 | `pau-toulouse` | Pau → Toulouse | 158,0 |
| 33 | `bayonne-pau` | Bayonne → Pau | 96,5 |
| 34 | `ajaccio-bastia` | Ajaccio → Bastia | 110,2 |

`bastia-nice` attend toujours OshOEz : ne la commence pas. Garde les repérages déjà faits, celui de `dieppe-rouen` compris : ils serviront.

### Celle qui attend OshOEz

| Route | Tronçons | Route du réseau | Km estimés | Ce qui bloque |
|---|---|---|---|---|
| `bastia-nice` | Bastia → Nice | 26, La Corse | 218,8 | **La mer.** Presque tout le trajet est au large : aucun fil, aucun lieu pendant plus de 30 km, sans doute pas de relief de l'IGN. Les règles la refusent, et la fabrique s'arrêtera probablement. Ne la commence pas |

## Les nœuds à poser

Par la branche `feat/reseau-noeuds`, avant la première route (`CHEF.md`, section 3). Clés, à écrire exactement ainsi :

- **47 nœuds à choisir**, chacun un lieu qui a du sens (parvis, pont, confluent, port) : `agen`, `ajaccio`, `amiens`, `angers`, `annecy`, `bastia`, `bayonne`, `besancon`, `bordeaux`, `bourges`, `brest`, `caen`, `carcassonne`, `clermont`, `dieppe`, `dijon`, `gap`, `grenoble`, `la-rochelle`, `le-havre`, `le-mans`, `lille`, `limoges`, `marseille`, `metz`, `montpellier`, `moulins`, `mulhouse`, `nancy`, `nantes`, `narbonne`, `nice`, `orleans`, `pau`, `perpignan`, `poitiers`, `reims`, `rennes`, `roanne`, `rouen`, `saint-etienne`, `sisteron`, `strasbourg`, `toulon`, `toulouse`, `tours`, `troyes`.
- **3 points de `lyon-valensole`**, recopiés de son `trace.json` : `vienne`, `manosque`, et `avignon`, qui est un raccord à 11 km de la ville
  (cahier, section 1).
- Déjà posés : `chartres`, `paris`, `sens`, `lyon`, `valensole`. À poser par le Mac mini avec la route 2 : `auxerre`, `chalon`.

Les villes d'étape (Grasse, Castellane, Aix-en-Provence, Brignoles, Chambéry, Nîmes, Béziers) ne sont pas des nœuds : aucune autre route n'y passe.

## Archive : l'ordre d'avant, qui ne sert plus

**Ne le suis pas.** Il est gardé pour ses notes sur chaque route (« Pourquoi ici ») et ses kilomètres par tronçon.

46 routes à faire, 4 620,8 km estimés, plus une qui attend (Bastia → Nice). **L'ordre est un choix de l'agent**, sur trois idées : d'abord ce qui a été demandé et ce qui touche une route faite, pour
que chaque route finie mène quelque part ; les terrains nouveaux (côte, montagne) dès les premières ; ensuite de proche en proche, vers l'amont.

Deux routes de front peuvent partager un nœud (`CHEF.md`, section 4). Une route qui attend un nœud se saute, puis se reprend dès qu'il est dans `dev`.

| N° | Route | Tronçons | Route du réseau | Km estimés | Pourquoi ici |
|---|---|---|---|---|---|
| 1 | `dieppe-rouen` | Dieppe → Rouen | 11, La côte d’Albâtre | 56,0 | Déjà demandée par OshOEz ; courte et sans piège, elle rode la méthode |
| 2 | `rouen-paris` | Rouen → Paris | 10, La Seine | 117,7 | Relie Dieppe au réseau fait, par les boucles de la Seine |
| 3 | `nice-valensole` | Nice → Grasse → Castellane → Valensole | 7, La route de l’Azur | 115,0 (29,6 + 41,0 + 44,4) | Première côte et première montagne, et elle arrive droit à Valensole : on apprend tôt |
| 4 | `marseille-manosque` | Marseille → Aix-en-Provence → Manosque | 6, La route de Marseille | 73,4 (28,0 + 45,4) | La côte et une très grande ville ; rejoint la ligne jouée en ligne à Manosque |
| 5 | `sisteron-valensole` | Sisteron → Valensole | 8, La route des Alpes | 41,9 | La Durance et les Pénitents ; ouvre la porte des Alpes |
| 6 | `grenoble-sisteron` | Grenoble → Sisteron | 8, La route des Alpes | 117,0 | La vraie montagne : choisir le Drac ou le Buëch (choix du traceur, à écrire) |
| 7 | `toulon-valensole` | Toulon → Brignoles → Valensole | 23, Le Var | 85,7 (35,1 + 50,6) | Rade, collines, Verdon ; troisième arrivée directe à Valensole |
| 8 | `annecy-grenoble` | Annecy → Chambéry → Grenoble | 24, La Savoie | 89,3 (42,4 + 46,9) | Les lacs alpins, au bout de la route des Alpes |
| 9 | `gap-sisteron` | Gap → Sisteron | 25, Le Gapençais | 44,0 | Courte, en montagne, rejoint un nœud fait |
| 10 | `le-havre-rouen` | Le Havre → Rouen | 10, La Seine | 75,5 | L'estuaire et la basse Seine ; finit la route 10 |
| 11 | `amiens-paris` | Amiens → Paris | 9, Le Nord | 121,2 | Le nord rejoint Paris |
| 12 | `lille-amiens` | Lille → Amiens | 9, Le Nord | 103,6 | Suite de la précédente vers l'amont |
| 13 | `roanne-lyon` | Roanne → Lyon | 4, La Loire | 69,3 | Ouvre la Loire depuis Lyon, déjà fait |
| 14 | `saint-etienne-vienne` | Saint-Étienne → Vienne | 19, L’Auvergne | 41,2 | Courte ; rejoint la ligne jouée à Vienne |
| 15 | `montpellier-avignon` | Montpellier → Nîmes → Avignon | 3, La Garonne et le Languedoc | 87,7 (48,0 + 39,7) | Ouvre le Languedoc depuis la ligne jouée, par le pont du Gard |
| 16 | `narbonne-montpellier` | Narbonne → Béziers → Montpellier | 3, La Garonne et le Languedoc | 90,9 (25,8 + 65,1) | Les étangs et le canal du Midi |
| 17 | `perpignan-narbonne` | Perpignan → Narbonne | 22, Le Roussillon | 57,3 | La côte du Roussillon et ses étangs |
| 18 | `carcassonne-narbonne` | Carcassonne → Narbonne | 3, La Garonne et le Languedoc | 55,5 | L'Aude et la Cité |
| 19 | `toulouse-carcassonne` | Toulouse → Carcassonne | 3, La Garonne et le Languedoc | 89,7 | Le canal du Midi : des droites à déclarer dans `ALLOWED` |
| 20 | `clermont-saint-etienne` | Clermont-Ferrand → Saint-Étienne | 19, L’Auvergne | 113,4 | Les volcans et le Forez, vers un nœud fait |
| 21 | `moulins-roanne` | Moulins → Roanne | 4, La Loire | 86,1 | La Loire, vers l'amont, de proche en proche |
| 22 | `bourges-moulins` | Bourges → Moulins | 4, La Loire | 95,8 | Suite de la Loire |
| 23 | `tours-bourges` | Tours → Bourges | 4, La Loire | 140,2 | Les châteaux du Cher ; ouvre quatre routes de l'ouest |
| 24 | `angers-tours` | Angers → Tours | 4, La Loire | 98,2 | La Loire des châteaux |
| 25 | `nantes-angers` | Nantes → Angers | 4, La Loire | 84,9 | Finit la Loire |
| 26 | `orleans-bourges` | Orléans → Bourges | 18, L’Orléanais | 103,5 | Rejoint la Loire faite |
| 27 | `limoges-clermont` | Limoges → Clermont-Ferrand | 19, L’Auvergne | 148,7 | Le Massif central par le plateau de Millevaches et les puys |
| 28 | `dijon-chalon` | Dijon → Chalon-sur-Saône | 14, La Lorraine | 64,9 | Attend le nœud `chalon` ; la côte des vins |
| 29 | `besancon-chalon` | Besançon → Chalon-sur-Saône | 5, Le Rhin et le Doubs | 107,3 | Attend le nœud `chalon` ; le Doubs |
| 30 | `troyes-auxerre` | Troyes → Auxerre | 13, La Champagne | 70,5 | Attend le nœud `auxerre` |
| 31 | `reims-troyes` | Reims → Troyes | 13, La Champagne | 112,2 | Suite de la Champagne vers l'amont |
| 32 | `mulhouse-besancon` | Mulhouse → Besançon | 5, Le Rhin et le Doubs | 119,6 | Le Doubs, vers l'amont |
| 33 | `strasbourg-mulhouse` | Strasbourg → Mulhouse | 5, Le Rhin et le Doubs | 101,4 | Le Rhin et la plaine d'Alsace |
| 34 | `nancy-dijon` | Nancy → Dijon | 14, La Lorraine | 183,2 | Longue : la Moselle, la Meuse ou la Saône naissante |
| 35 | `metz-nancy` | Metz → Nancy | 14, La Lorraine | 49,8 | La Moselle ; finit la Lorraine |
| 36 | `agen-toulouse` | Agen → Toulouse | 3, La Garonne et le Languedoc | 98,6 | La Garonne, de proche en proche |
| 37 | `bordeaux-agen` | Bordeaux → Agen | 3, La Garonne et le Languedoc | 124,1 | Finit la Garonne |
| 38 | `pau-toulouse` | Pau → Toulouse | 21, Les Pyrénées | 158,0 | Le piémont des Pyrénées |
| 39 | `bayonne-pau` | Bayonne → Pau | 21, Les Pyrénées | 96,5 | L'Adour et les gaves, depuis la côte basque |
| 40 | `la-rochelle-bordeaux` | La Rochelle → Bordeaux | 20, L’Atlantique | 161,2 | La côte, les marais et l'estuaire de la Gironde |
| 41 | `poitiers-tours` | Poitiers → Tours | 17, Le Poitou | 98,6 | Rejoint la Loire faite |
| 42 | `le-mans-tours` | Le Mans → Tours | 16, La Normandie | 81,7 | Rejoint la Loire faite |
| 43 | `caen-le-mans` | Caen → Le Mans | 16, La Normandie | 143,9 | Suite de la Normandie vers l'amont |
| 44 | `rennes-angers` | Rennes → Angers | 15, La Bretagne | 116,0 | Rejoint la Loire faite |
| 45 | `brest-rennes` | Brest → Rennes | 15, La Bretagne | 220,4 | La plus longue : côte, monts d'Arrée, canal de Nantes à Brest |
| 46 | `ajaccio-bastia` | Ajaccio → Bastia | 26, La Corse | 110,2 | Haute montagne ; isolée tant que la mer n'est pas tranchée |
