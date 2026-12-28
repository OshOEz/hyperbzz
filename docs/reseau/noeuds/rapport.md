# Les nœuds du réseau : rapport

Les points de `referentiel/lignes/noeuds.json` posés par la branche `feat/reseau-noeuds`, le 2026-12-28, en deux lots. Premier lot : 23 nœuds
(20 choisis, 3 recopiés de `lyon-valensole`). Les 27 autres suivront. `auxerre` et `chalon` sont à une autre machine.

**Tous les lieux de ce rapport, et la façon de placer le point, sont des choix de l'agent**, sauf la règle des trois points recopiés (cahier du
traceur, section 1).

## Comment un point est placé

- Le lieu est retrouvé dans la BD TOPO de l'IGN par `dessin.py autour` ; sa clé est celle de l'objet dont le point est tiré. `autour` n'affiche ni les
  places, ni les quais, ni les noms de rues : ceux-là viennent des mêmes réponses de l'IGN, relues sans son filtre.
- **Un pont ou un quai** : le milieu de sa ligne, ou le centre de sa surface.
- **Une place** : le point le plus loin de tout bâtiment, à l'intérieur de la surface donnée par l'IGN.
- **Deux exceptions**, décalées à dessein. Le Havre : au bord de l'esplanade, à 40 m du musée, du côté opposé à la tour de 55 m de la capitainerie. Narbonne : à 13 m de l'axe
  de la rue, vers le milieu de la place.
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
| `le-havre` | l'esplanade du musée d'Art moderne André-Malraux, face à l'entrée du port | 0.10164, 49.48521 | `SURFACTI0000000082437535
SURFACTI0000002333257158` (`zone_d_activite_ou_d_interet`) | 5 m | 23 m | Le Havre | la mer et le port, là où commence l'estuaire de la Seine |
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

## Ce qui est vérifié

- Les 23 clés attendues sont là, aucune en trop ; les anciennes lignes sont identiques à l'octet ; les 3 points recopiés sont dans `trace.json` au
  chiffre près.
- Chaque point tombe dans la commune de son nom, d'après les limites de l'IGN, sauf deux. **Avignon** est à Entraigues-sur-la-Sorgue : c'est le raccord
  voulu, à 11,15 km du palais des Papes (clé `PAIHABIT0000000037902979`) ; les deux points voisins de la ligne en sont à 11,24 et 11,26 km.
  **Dieppe** n'est dans aucune commune : le pont franchit le chenal, que l'IGN laisse hors des limites communales.
- Les 20 lieux choisis ont été regardés, à leur point définitif, sur la carte et la photo aérienne de l'IGN.
- Le sol et ce qui dépasse, lus au point et à 15 m autour par les fonctions de la fabrique : rien de plus haut que 27 m (Toulon : les immeubles du
  quai ; Annecy : les arbres). Aucun des nœuds choisis n'est sur un bâtiment. Vienne et Manosque, recopiés, sont sur leur mairie ; ils ne
  peuvent pas bouger.

## Ce qui arrêtera la fabrique

La fabrique demande tous les carreaux à moins de 1 km de la ligne, et refuse un carreau dont le relief a un trou (`relief: no data`). Mesuré autour
des six nœuds de bord de mer ou douteux :

| Nœud | Carreaux à moins de 1 km | Sans relief complet |
|---|---|---|
| `dieppe` | 9 | 4 : `561_6982`, `561_6983`, `562_6983`, `563_6983` |
| `le-havre` | 7 | 5 : `488_6935`, `489_6934`, `489_6935`, `489_6936`, `490_6934` |
| `nice` | 8 | 5 : `1043_6296`, `1043_6297`, `1044_6296`, `1044_6297`, `1045_6297` |
| `montpellier` | 9 | 2 : `770_6279`, `771_6279` |
| `marseille` | 8 | aucun |
| `toulon` | 7 | aucun |

- Dieppe, Le Havre et Nice : c'est la mer. **Déplacer le nœud n'y change rien** tant qu'il reste dans la ville, au bord de l'eau. Il faut que la
  fabrique sache traiter la mer.
- Montpellier : dans `770_6279`, 6 points sur 40 401, au bord est du carreau, mêlés au −9999 du service. Une fissure que `mend` ne répare pas, et non un
  vrai trou. Elle continue dans `771_6279` : 18 points y restent vides après `mend`. En tout, 3 points de large sur 6 de haut (15 m sur 30 m), près de la
  Comédie (mesures du relecteur).

## Doutes

- **Dieppe** : sur la photo aérienne, le pont Colbert est ouvert, rangé le long du quai. Le LiDAR lit 9,9 m au point : une partie du pont, sans doute.
- **Toulon** : le quai est étroit ; le point est à 12 m d'immeubles de 26 m. La zone militaire voisine est masquée sur la photo aérienne ; le LiDAR
  répond bien au nœud, le reste de la rade n'est pas vérifié.
- **Gap** : la place est petite, le point est à 14 m d'un bâtiment.
- **Saint-Étienne** : la cathédrale Saint-Charles est nommée d'après la carte de l'IGN ; elle n'a pas été trouvée sous ce nom dans la BD TOPO.
- **Toulouse** : la BD TOPO ne nomme pas le pont Neuf parmi les ponts ; la clé est celle de la rue qui le franchit.
- **Le Havre** : le point est sur le boulevard, le long du musée, à 50 m de la limite entre terre et mer.
- Aucun tracé n'a été dessiné vers ces nœuds : qu'un lieu convienne à toutes ses routes est un jugement sur carte, pas une mesure.
