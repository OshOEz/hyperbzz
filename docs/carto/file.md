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

## L'autre machine : la route 2, La Saône

**Le Mac mini n'y touche pas.** Elle écrit elle-même les nœuds `auxerre` et `chalon`.

| Ordre | Route | Tronçons | Km estimés | Note |
|---|---|---|---|---|
| 1 | `sens-auxerre` | Sens → Auxerre | 52,1 | L'Yonne |
| 2 | `auxerre-chalon` | Auxerre → Chalon-sur-Saône | 156,1 | Le Morvan ou le canal de Bourgogne, à choisir |
| 3 | `chalon-lyon` | Chalon-sur-Saône → Mâcon → Lyon | 118,3 (55,8 + 62,5) | La Saône |

## Le Mac mini : tout le reste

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

### Celle qui attend OshOEz

| Route | Tronçons | Route du réseau | Km estimés | Ce qui bloque |
|---|---|---|---|---|
| `bastia-nice` | Bastia → Nice | 26, La Corse | 218,8 | **La mer.** Presque tout le trajet est au large : aucun fil, aucun lieu pendant plus de 30 km, sans doute pas de relief de l'IGN. Les règles la refusent, et la fabrique s'arrêtera probablement. Ne la commence pas |

## Les nœuds à poser

Par la branche `feat/reseau-noeuds`, avant la première route (`CHEF.md`, section 3). Clés, à écrire exactement ainsi :

- **47 nœuds à choisir**, chacun un lieu qui a du sens (parvis, pont, confluent, port) : `agen`, `ajaccio`, `amiens`, `angers`, `annecy`, `bastia`, `bayonne`, `besancon`, `bordeaux`, `bourges`, `brest`, `caen`, `carcassonne`, `clermont`, `dieppe`, `dijon`, `gap`, `grenoble`, `la-rochelle`, `le-havre`, `le-mans`, `lille`, `limoges`, `marseille`, `metz`, `montpellier`, `moulins`, `mulhouse`, `nancy`, `nantes`, `narbonne`, `nice`, `orleans`, `pau`, `perpignan`, `poitiers`, `reims`, `rennes`, `roanne`, `rouen`, `saint-etienne`, `sisteron`, `strasbourg`, `toulon`, `toulouse`, `tours`, `troyes`.
- **3 points de `lyon-valensole`**, recopiés de son `trace.json` : `vienne`, `manosque`, et `avignon`, qui est un raccord à 11 km de la ville
  (cahier, section 1).
- Déjà posés : `chartres`, `paris`, `sens`, `lyon`, `valensole`. À l'autre machine : `auxerre`, `chalon`.

Les villes d'étape (Grasse, Castellane, Aix-en-Provence, Brignoles, Chambéry, Nîmes, Béziers) ne sont pas des nœuds : aucune autre route n'y passe.
