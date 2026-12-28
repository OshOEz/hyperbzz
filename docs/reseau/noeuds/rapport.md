# Les nœuds du réseau : rapport

Les points de `referentiel/lignes/noeuds.json` posés par la branche `feat/reseau-noeuds`, le 2026-12-28, en deux lots. Premier lot : 23 nœuds
(20 choisis, 3 recopiés de `lyon-valensole`), relu dans `relecture.md`. Second lot : 27 nœuds choisis. `auxerre` et `chalon` sont venus après :
voir « Les deux nœuds de la Saône ».

**Tous les lieux de ce rapport, et la façon de placer le point, sont des choix de l'agent**, sauf la règle des trois points recopiés (cahier du
traceur, section 1).

## Comment un point est placé

- Le lieu est retrouvé dans la BD TOPO de l'IGN par `dessin.py autour` ; sa clé est celle de l'objet dont le point est tiré. `autour` n'affiche ni les
  places, ni les quais, ni les noms de rues : ceux-là viennent des mêmes réponses de l'IGN, relues sans son filtre.
- **Un pont ou un quai** : le milieu de sa ligne, ou le centre de sa surface.
- **Une place** : le point le plus loin de tout bâtiment, à l'intérieur de la surface donnée par l'IGN.
- **Huit exceptions**, décalées à dessein. Le Havre : au bord de l'esplanade, à 40 m du musée, du côté opposé à la tour de 55 m de la capitainerie.
  Narbonne : à 13 m de l'axe de la rue, vers le milieu de la place. Bastia : à 35 m du repère de l'IGN, à l'écart du kiosque. Nancy : à
  20 m au sud de la statue. La Rochelle et Nantes : à 11 et 13 m du repère, vers l'endroit le plus dégagé. Bordeaux : à 39 m du bâti, contre 57 m à 22 m plus à l'est.
  Bourges : sur l'esplanade dégagée, à l'écart du bosquet (LiDAR : 0 m au point, 2,2 m au plus à moins de 16 m).
- « Objet » : distance entre le point et l'objet de l'IGN. « Bâti » : distance au bâtiment de l'IGN le plus proche.

## Premier lot

| Clé | Lieu | Point (lon, lat) | Clé IGN (couche) | Objet | Bâti | Commune | Raison |
|---|---|---|---|---|---|---|---|
| `amiens` | la place Notre-Dame, sur le parvis de la cathédrale | 2.30087, 49.89495 | `SURFACTI0000000088310409` (`zone_d_activite_ou_d_interet`) | 0 m | 26 m | Amiens | le monument de la ville, à 250 m de la Somme ; convient à Lille comme à Paris |
| `annecy` | le pont des Amours, entre le lac et le canal du Vassé | 6.13134, 45.90019 | `TRONROUT0000000067777900` (`troncon_de_route`) | 0 m | 65 m | Annecy | le départ au bord du lac, devant les montagnes |
| `avignon` | le raccord : le point de la ligne lyon-valensole le plus proche du palais des Papes, à 11 km de la ville | 4.93311, 43.99366 | `trace.json` de `lyon-valensole` | 0 m | — | Entraigues-sur-la-Sorgue | recopié tel quel |
| `carcassonne` | le pont Vieux, sur l'Aude, au pied de la Cité | 2.35952, 43.21017 | `CONSLINE0000000258989484` (`construction_lineaire`) | 0 m | 85 m | Carcassonne | l'Aude mène à Narbonne, et la Cité se voit du pont |
| `clermont` | la place de la Victoire, au pied de la cathédrale Notre-Dame-de-l'Assomption | 3.08578, 45.77806 | `SURFACTI0000000119887512` (`zone_d_activite_ou_d_interet`) | 0 m | 28 m | Clermont-Ferrand | entre les puys d'où l'on arrive et l'Allier où l'on va |
| `dieppe` | le pont Colbert, entre l'avant-port et l'arrière-port | 1.08533, 49.92727 | `CONSLINE0000000064452565` (`construction_lineaire`) | 0 m | 18 m | Dieppe | le port, et la vallée de l'Arques qui remonte vers Rouen |
| `gap` | la place Saint-Arnoux, devant la cathédrale | 6.07731, 44.55804 | `TRONROUT0000000075774593` (`troncon_de_route`) | 0 m | 14 m | Gap | le monument du centre ancien, vers la vallée de la Luye |
| `grenoble` | le pont Saint-Laurent, sur l'Isère, au pied de la Bastille | 5.72914, 45.19439 | `CONSLINE0000000007529233` (`construction_lineaire`) | 0 m | 51 m | Grenoble | on arrive d'Annecy par l'Isère ; le Drac et le Buëch partent au sud |
| `le-havre` | l'esplanade du musée d'Art moderne André-Malraux, face à l'entrée du port | 0.10164, 49.48521 | `SURFACTI0000002333257158` (`zone_d_activite_ou_d_interet`) | 5 m | 23 m | Le Havre | la mer et le port, là où commence l'estuaire de la Seine |
| `lille` | la place du Général-de-Gaulle, la Grand'Place | 3.06323, 50.63719 | `SURFACTI0000000056485665` (`zone_d_activite_ou_d_interet`) | 0 m | 32 m | Lille | le cœur de la ville, large et dégagé |
| `manosque` | le point « Manosque » de la ligne lyon-valensole | 5.78232, 43.83374 | `trace.json` de `lyon-valensole` | 0 m | 0 m, sur la mairie (195 m², 14,9 m de haut) | Manosque | recopié tel quel |
| `marseille` | le quai des Belges, au fond du Vieux-Port | 5.37443, 43.29531 | `TRONROUT0000000319930658` (`troncon_de_route`) | 0 m | 19 m | Marseille | le port, d'où l'on part vers la mer ou vers Aix |
| `montpellier` | la promenade royale du Peyrou, devant l'aqueduc Saint-Clément | 3.87048, 43.61129 | `SURFACTI0000000044349042` (`zone_d_activite_ou_d_interet`) | 0 m | 89 m | Montpellier | une terrasse dégagée, au bout de l'aqueduc ; convient à l'arrivée du sud-ouest et au départ vers Nîmes |
| `narbonne` | la place de l'Hôtel-de-Ville, devant le palais des Archevêques | 3.00424, 43.18377 | `TRONROUT0000000080281724` (`troncon_de_route`) | 13 m | 21 m | Narbonne | trois routes s'y joignent, au bord du canal de la Robine |
| `nice` | la place Masséna, au bord de la vieille ville, à 230 m de la mer | 7.27052, 43.69665 | `SURFACTI0000000073941004` (`zone_d_activite_ou_d_interet`) | 0 m | 52 m | Nice | large et dégagée |
| `perpignan` | la place de la Victoire, au bord de la Bassa, devant le Castillet | 2.89398, 42.70103 | `SURFACTI0000000038469734` (`zone_d_activite_ou_d_interet`) | 0 m | 25 m | Perpignan | le monument de la ville et sa rivière |
| `roanne` | le pont du Coteau, sur la Loire | 4.08107, 46.03216 | `CONSSURF0000002207382912` (`construction_surfacique`) | 0 m | 116 m | Roanne | la Loire porte la route qui arrive et celle qui part |
| `rouen` | la place de la Cathédrale, devant Notre-Dame | 1.09387, 49.44035 | `SURFACTI0000002215447280` (`zone_d_activite_ou_d_interet`) | 0 m | 22 m | Rouen | trois routes s'y joignent, à 400 m de la Seine |
| `saint-etienne` | la place Jean-Jaurès, devant la cathédrale Saint-Charles | 4.38594, 45.44097 | `SURFACTI0000000011983103` (`zone_d_activite_ou_d_interet`) | 0 m | 43 m | Saint-Étienne | la grande place de la ville, dégagée |
| `sisteron` | le pont de la Baume, sur la Durance, entre la citadelle et le rocher de la Baume | 5.94567, 44.1995 | `CONSLINE0000000037442977` (`construction_lineaire`) | 0 m | 50 m | Sisteron | la cluse : tout ce qui vient de Gap et de Grenoble y passe pour descendre la Durance |
| `toulon` | le quai Cronstadt, sur la rade | 5.93072, 43.12062 | `TRONROUT0000000294818092` (`troncon_de_route`) | 0 m | 12 m | Toulon | le port et la rade, avant les collines |
| `toulouse` | le pont Neuf, sur la Garonne | 1.43907, 43.59935 | `TRONROUT0000000073500898` (`troncon_de_route`) | 1 m | 125 m | Toulouse | la Garonne porte les routes d'Agen et de Pau ; le canal du Midi est à 1,4 km |
| `vienne` | le point « Vienne » de la ligne lyon-valensole | 4.87529, 45.52616 | `trace.json` de `lyon-valensole` | 0 m | 0 m, sur la mairie (1 403 m², 14,7 m de haut) | Vienne | recopié tel quel |

## Second lot

| Clé | Lieu | Point (lon, lat) | Clé IGN (couche) | Objet | Bâti | Commune | Raison |
|---|---|---|---|---|---|---|---|
| `agen` | le pont-canal, au-dessus de la Garonne | 0.60576, 44.20787 | `CONSSURF0000000092655002` (`construction_surfacique`) | 0 m | 151 m | Agen | le fleuve et le canal s'y croisent ; Bordeaux et Toulouse sont au bout des deux |
| `ajaccio` | la place du Maréchal-Foch, devant le port | 8.73833, 41.91885 | `SURFACTI0000000108329298` (`zone_d_activite_ou_d_interet`) | 0 m | 27 m | Ajaccio | le port et la vieille ville, avant la montagne |
| `angers` | le pont de Verdun, sur la Maine, en vue du château | -0.55841, 47.47323 | `CONSLINE0000000011237821` (`construction_lineaire`) | 0 m | 68 m | Angers | la Maine : on arrive de Rennes par l'amont, de Nantes et vers Tours par l'aval |
| `bastia` | la place Saint-Nicolas, face au port | 9.45132, 42.70085 | `SURFACTI0000000109751596` (`zone_d_activite_ou_d_interet`) | 35 m | 25 m | Bastia | longue esplanade dégagée au bord de la mer |
| `bayonne` | le pont Mayou, sur la Nive, près de son confluent avec l'Adour | -1.47404, 43.49242 | `CONSSURF0000000025121734` (`construction_surfacique`) | 0 m | 27 m | Bayonne | l'Adour part vers Pau |
| `besancon` | le pont Battant, sur le Doubs | 6.02055, 47.23978 | `CONSSURF0000000349448954` (`construction_surfacique`) | 0 m | 37 m | Besançon | le Doubs porte la route qui arrive et celle qui part |
| `bordeaux` | la place de la Bourse, au bord de la Garonne | -0.57012, 44.84147 | `SURFACTI0000000050700507` (`zone_d_activite_ou_d_interet`) | 0 m | 39 m | Bordeaux | le monument de la ville sur son fleuve, entre l'estuaire et Agen |
| `bourges` | la place Étienne-Dolet, au pied de la cathédrale Saint-Étienne | 2.39878, 47.08162 | `SURFACTI0000000016699579` (`zone_d_activite_ou_d_interet`) | 0 m | 17 m | Bourges | le monument de la ville, où trois routes se joignent |
| `brest` | le cours Dajot, au-dessus de la rade | -4.48815, 48.38334 | `SURFACTI0000000023223798` (`zone_d_activite_ou_d_interet`) | 0 m | 20 m | Brest | la rade, puis l'Élorn vers l'est ; le pont de Recouvrance et ses pylônes sont évités |
| `caen` | l'enceinte du château ducal | -0.3632, 49.1872 | `PAIHABIT0000000247243518` (`zone_d_habitation`) | 0 m | 80 m | Caen | le monument de la ville, très dégagé ; l'Orne est au sud |
| `dijon` | la place de la Libération, devant le palais des Ducs | 5.04131, 47.32123 | `SURFACTI0000000052757436` (`zone_d_activite_ou_d_interet`) | 0 m | 29 m | Dijon | le monument de la ville, entre Nancy et la côte des vins |
| `la-rochelle` | la place Barentin, au bord du Vieux-Port | -1.15316, 46.1579 | `SURFACTI0000000032374086` (`zone_d_activite_ou_d_interet`) | 11 m | 33 m | La Rochelle | le port, d'où l'on sort entre les tours |
| `le-mans` | le pont Yssoir, sur la Sarthe, au pied de la vieille ville | 0.19499, 48.00968 | `CONSLINE0000000111978675` (`construction_lineaire`) | 0 m | 48 m | Le Mans | la Sarthe amène de Normandie ; la cathédrale est toute proche |
| `limoges` | le pont Saint-Étienne, sur la Vienne, au pied de la cathédrale | 1.27062, 45.82907 | `CONSLINE0000000010561308` (`construction_lineaire`) | 0 m | 46 m | Limoges | la Vienne remonte vers le Massif central |
| `metz` | le Moyen Pont, sur un bras de la Moselle, en vue du Temple Neuf | 6.17056, 49.11954 | `CONSSURF0000000342858270` (`construction_surfacique`) | 0 m | 34 m | Metz | la Moselle mène à Nancy |
| `moulins` | le pont Régemortes, sur l'Allier | 3.32315, 46.56179 | `CONSLINE0000000105717809` (`construction_lineaire`) | 0 m | 178 m | Moulins | le pont de la ville sur sa rivière |
| `mulhouse` | la place de la Réunion, devant le temple Saint-Étienne | 7.33822, 47.74693 | `SURFACTI0000000047870112` (`zone_d_activite_ou_d_interet`) | 0 m | 18 m | Mulhouse | le monument de la ville ; le canal du Rhône au Rhin mène à Besançon |
| `nancy` | la place Stanislas | 6.18327, 48.69338 | `SURFACTI0000000258669247` (`zone_d_activite_ou_d_interet`) | 0 m | 31 m | Nancy | le monument de la ville, large et dégagé |
| `nantes` | la place Marc-Elder, devant le château des ducs de Bretagne | -1.55035, 47.21639 | `SURFACTI0000000028745661` (`zone_d_activite_ou_d_interet`) | 13 m | 22 m | Nantes | le monument de la ville, avant de remonter la Loire |
| `orleans` | le pont George-V (pont Royal), sur la Loire | 1.90437, 47.8964 | `CONSSURF0000000006072877` (`construction_surfacique`) | 0 m | 167 m | Orléans | la Loire, en vue de la cathédrale ; Bourges est au sud |
| `pau` | la place Royale, près du boulevard des Pyrénées | -0.37082, 43.29422 | `SURFACTI0000000025034080` (`zone_d_activite_ou_d_interet`) | 0 m | 26 m | Pau | la vue sur la montagne et le gave, à 400 m du château |
| `poitiers` | la place Charles-de-Gaulle, à côté de l'église Notre-Dame-la-Grande | 0.3446, 46.58353 | `SURFACTI0000000054254644` (`zone_d_activite_ou_d_interet`) | 0 m | 20 m | Poitiers | le monument de la ville, au-dessus du Clain qui descend vers Tours |
| `reims` | la place du Cardinal-Luçon, sur le parvis de la cathédrale Notre-Dame | 4.03255, 49.25334 | `SURFACTI0000000065105218` (`zone_d_activite_ou_d_interet`) | 0 m | 35 m | Reims | le monument de la ville |
| `rennes` | la place du Parlement-de-Bretagne | -1.67783, 48.11218 | `SURFACTI0000000046891161` (`zone_d_activite_ou_d_interet`) | 0 m | 41 m | Rennes | le monument de la ville, près de la Vilaine |
| `strasbourg` | la place du Château, au pied de la cathédrale Notre-Dame | 7.75121, 48.5813 | `SURFACTI0000002202484312` (`zone_d_activite_ou_d_interet`) | 0 m | 31 m | Strasbourg | le monument de la ville, près de l'Ill |
| `tours` | le pont Wilson, sur la Loire | 0.68523, 47.39908 | `CONSSURF0000000291711771` (`construction_surfacique`) | 0 m | 240 m | Tours | quatre routes s'y joignent : la Loire, Le Mans au nord, Poitiers et Bourges au sud |
| `troyes` | la place Saint-Pierre, sur le parvis de la cathédrale | 4.08058, 48.29997 | `SURFACTI0000000009307386` (`zone_d_activite_ou_d_interet`) | 0 m | 24 m | Troyes | le monument de la ville, près de la Seine |

## Les deux nœuds de la Saône

Posés le 2026-12-28 par la branche `feat/reseau-noeuds-saone`, avec la même méthode : le milieu de la ligne du pont. Les deux lieux sont des choix de
l'agent.

| Clé | Lieu | Point (lon, lat) | Clé IGN (couche) | Objet | Bâti | Commune | Raison |
|---|---|---|---|---|---|---|---|
| `auxerre` | le pont Paul-Bert, sur l'Yonne, en amont de la cathédrale | 3.57819, 47.79574 | `CONSLINE0000000041795770` (`construction_lineaire`) | 0 m | 57 m | Auxerre | l'Yonne amène de Sens, et sa vallée ouvre le sud vers Chalon ; Troyes arrive par la rive droite, au bout du pont |
| `chalon` | le pont Saint-Laurent, sur la Saône, entre la vieille ville et l'île Saint-Laurent | 4.85877, 46.78052 | `CONSLINE0000000034999887` (`construction_lineaire`) | 0 m | 72 m | Chalon-sur-Saône | la Saône part vers Mâcon et Lyon ; Auxerre et Dijon arrivent par la rive droite, Besançon par la rive gauche ou par la rivière |

- **Rivières** : le point d'Auxerre est à 0 m de l'axe de l'Yonne (`COURDEAU0000002000827041`), celui de Chalon à 14 m de l'axe de la Saône
  (`COURDEAU0000002000794279`).
- **LiDAR HD**, seule source des hauteurs lues ici : à Auxerre, 5,2 m au point et 5,4 m au plus à moins de 16 m ; à Chalon, 10,7 m et 11,3 m. C'est le tablier du
  pont, compté depuis l'eau (sol lu à 97,4 m et 172,3 m). Ni arbre ni toit : aucune zone de végétation de la BD TOPO à moins de 66 m à Auxerre, ni
  à moins de 100 m à Chalon.
- **Relief** : `ground_tile` accepte les 9 carreaux autour de chaque nœud (742 à 744 par 6743 à 6745 ; 840 à 842 par 6631 à 6633).
- **Carte et photo aérienne** de l'IGN regardées au point définitif : les deux points sont sur le tablier, au milieu de la rivière.
- **Doutes** : à Auxerre, la statue de Paul Bert (`SURFACTI0000000317763225`) est à 15 m du point, sur un socle contre le pont ; le LiDAR n'y montre
  rien de plus haut que le tablier. La cathédrale d'Auxerre est à 460 m, celle de Chalon à 220 m : aux routes de les approcher. Aucun
  tracé n'a été dessiné vers ces deux nœuds.

## Ce qui est vérifié

- Les 50 clés attendues sont là, aucune en trop ; les anciennes lignes sont identiques à l'octet ; les 3 points recopiés sont dans `trace.json` au
  chiffre près.
- Chaque point tombe dans la commune de son nom, d'après les limites de l'IGN, sauf deux. **Avignon** est à Entraigues-sur-la-Sorgue : c'est le raccord
  voulu, à 11,15 km du palais des Papes (clé `PAIHABIT0000000037902979`) ; les deux points voisins de la ligne en sont à 11,24 et 11,26 km.
  **Dieppe** n'est dans aucune commune : le pont franchit le chenal, que l'IGN laisse hors des limites communales.
- Les 47 lieux choisis ont été regardés, à leur point définitif, sur la carte et la photo aérienne de l'IGN.
- Le sol et ce qui dépasse, lus au point et à 15 m autour par les fonctions de la fabrique, pour 45 nœuds : rien de plus haut que 27 m (Toulon : les immeubles du
  quai ; Annecy : les arbres). Aucun des nœuds choisis n'est sur un bâtiment. Vienne et Manosque, recopiés, sont sur leur mairie ; ils ne
  peuvent pas bouger.

## Ce qui arrête la fabrique aujourd'hui

La fabrique demande tous les carreaux à moins de 1 km de la ligne, et refuse un carreau dont le relief a un trou (`relief: no data`). Mesuré autour
des 50 nœuds (23 par le relecteur) ; seuls ceux-ci sont touchés :

| Nœud | Carreaux à moins de 1 km | Sans relief complet |
|---|---|---|
| `dieppe` | 9 | 4 : `561_6982`, `561_6983`, `562_6983`, `563_6983` |
| `le-havre` | 7 | 5 : `488_6935`, `489_6934`, `489_6935`, `489_6936`, `490_6934` |
| `nice` | 8 | 5 : `1043_6296`, `1043_6297`, `1044_6296`, `1044_6297`, `1045_6297` |
| `montpellier` | 9 | 2 : `770_6279`, `771_6279` |
| `ajaccio` | 8 | 7 : `1175_6107`, `1176_6107`, `1176_6108`, `1176_6109`, `1177_6107`, `1177_6108`, `1177_6109` |
| `bastia` | 9 | 6 : `1228_6198`, `1228_6199`, `1228_6200`, `1229_6198`, `1229_6199`, `1229_6200` |
| `brest` | 9 | 3 : `146_6834`, `147_6834`, `147_6835` |
| `la-rochelle` | 9 | 1 : `378_6569` |

- Partout sauf à Montpellier, c'est la mer ou un port. Déplacer le nœud n'y changerait rien. Le mainteneur a décidé que la mer compte comme 0 m ; la
  correction de la fabrique est dans la PR 42 : avec elle, les carreaux d'Ajaccio, de Bastia, de Brest et de La Rochelle sont tous acceptés. À savoir pour elle : à Brest, à Bastia et à Ajaccio, une partie des vides touche des quais ou des rives à
  plus de 3 m. Les sept nœuds de bord de mer du tableau sont à refaire passer par `ground_tile` après la correction.
- Montpellier : dans `770_6279`, 6 points sur 40 401, au bord est du carreau, mêlés au −9999 du service. Une fissure que `mend` ne répare pas, et non un
  vrai trou. Elle continue dans `771_6279` : 18 points y restent vides après `mend`. En tout, 3 points de large sur 6 de haut (15 m sur 30 m), près de la
  Comédie (mesures du relecteur). Le nœud reste où il est : c'est la fabrique qui sera corrigée.

## Doutes

- **Le Havre, Nice et Montpellier** : le sol et la hauteur au point n'ont pas pu être lus, leur propre carreau étant refusé. Ajaccio et Bastia ont été
  lus sur une petite fenêtre par le relecteur : sol à 6,0 m et 4,7 m, rien au point.
- **Orléans** : l'IGN nomme le pont « Pont Royal » et la rue qui le franchit « Pont George V ».
- **Mulhouse** : au bord d'un arbre : 1,4 m au point selon le relecteur (7 m à la première mesure), 10,2 m à moins de 5 m.
- **Troyes, Reims, Strasbourg** : le point est à 26, 35 et 41 m d'une façade de cathédrale ; le vol n'y a pas été essayé.
- **Brest** : une partie du port militaire est masquée sur la photo aérienne, au sud-ouest du nœud.
- **Moulins** : la cathédrale est à 850 m, à rejoindre par un détour si la route la veut.
- **Dieppe** : sur la photo aérienne, le pont Colbert est ouvert, rangé le long du quai. Le LiDAR lit 9,9 m au point : une partie du pont, sans doute.
- **Toulon** : le quai est étroit ; le point est à 12 m d'immeubles de 26 m. La zone militaire voisine est masquée sur la photo aérienne ; le LiDAR
  répond bien au nœud, le reste de la rade n'est pas vérifié.
- **Gap** : la place est petite, le point est à 14 m d'un bâtiment.
- **Saint-Étienne** : la cathédrale Saint-Charles est nommée d'après la carte de l'IGN ; elle n'a pas été trouvée sous ce nom dans la BD TOPO.
- **Toulouse** : la BD TOPO ne nomme pas le pont Neuf parmi les ponts ; la clé est celle de la rue qui le franchit.
- **Le Havre** : le point est sur le boulevard, le long du musée, à 50 m de la limite entre terre et mer.
- Aucun tracé n'a été dessiné vers ces nœuds : qu'un lieu convienne à toutes ses routes est un jugement sur carte, pas une mesure.
