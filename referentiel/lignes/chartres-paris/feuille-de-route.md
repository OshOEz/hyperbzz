# Chartres → Paris

**L'idée** : le chemin de l'eau du roi. On quitte la flèche de Chartres par l'Eure, la rivière qu'un aqueduc inachevé devait
mener jusqu'aux fontaines de Versailles ; on fait ce trajet à sa place, par les vallées et les étangs, puis la Seine conduit au
point zéro des routes de France.

114,2 km, soit 1,47 fois le vol d'oiseau. Tout ce tracé est un choix de l'agent. Les kilomètres se comptent le long de la ligne.

- **Départ** : le parvis de la cathédrale de Chartres, devant le portail royal.
- **Arrivée** : le parvis de Notre-Dame de Paris, là où se trouve le point zéro. Le point est placé dans l'axe de la nef, à une
  soixantaine de mètres des tours : la dalle elle-même n'est ni dans la BD TOPO, ni lisible sur la photo aérienne (parvis en
  chantier). L'écart possible est de quelques dizaines de mètres.

## Les tronçons

| De | À | Le fil suivi |
|---|---|---|
| 0 | 22 | **L'Eure**, vers l'aval : la ville basse de Chartres, Saint-Prest, Jouy, Saint-Piat, l'aqueduc, le parc de Maintenon |
| 22 | 23,5 | Le bord du plateau au-dessus des étangs de Villiers-le-Morhier : le seul passage d'une vallée à l'autre avant Rambouillet |
| 23,5 | 32,7 | **La Drouette**, vers l'amont : Saint-Martin-de-Nigelles, Hanches, le centre d'Épernon |
| 32,7 | 44,6 | **La Guéville**, vers l'amont : Saint-Hilarion, Gazeran, l'eau du parc de Rambouillet |
| 44,6 | 48,8 | La ville de Rambouillet, puis la lisière de la forêt |
| 48,8 | 53,6 | **L'étang de la Tour**, qu'on traverse, puis les bois et les champs de Vieille-Église |
| 53,6 | 61,8 | **Le ru des Vaux**, vers l'aval : les Vaux-de-Cernay, l'étang de Cernay, Senlisse, Dampierre |
| 61,8 | 67,5 | **L'Yvette**, vers l'aval : la vallée de Chevreuse |
| 67,5 | 74,2 | **Le Rhodon**, vers l'amont : Milon-la-Chapelle, Saint-Lambert, le vallon de Port-Royal |
| 74,2 | 75,3 | Le bord du plateau au-dessus de Port-Royal |
| 75,3 | 75,8 | **La Mérantaise**, vers l'aval, le temps d'un coude |
| 75,8 | 78,5 | Le plateau : Voisins et Montigny-le-Bretonneux, par le bassin de la Sourderie. Le moins beau passage de la route |
| 78,5 | 85,5 | **La Bièvre**, depuis ses sources : une suite d'étangs dans les bois, jusqu'aux arcades de Buc |
| 85,5 | 87,8 | Les bois de Versailles |
| 87,8 | 92,4 | **Les eaux de Versailles** : la pièce d'eau des Suisses, le bras sud du Grand Canal, puis son axe jusqu'au château |
| 92,4 | 100,6 | Les avenues de Versailles, les bois de Fausses-Reposes, la rive sud des étangs de Corot, le parc de Saint-Cloud |
| 100,6 | 108,6 | **La Seine**, vers l'amont : l'île Seguin, Issy, l'île aux Cygnes |
| 108,6 | 110,8 | Le Champ-de-Mars et les Invalides |
| 110,8 | 114,2 | **La Seine** de nouveau, un pas sur la rive droite par les Tuileries et le Louvre, puis le petit bras jusqu'à la Cité |

Le contrôle compte comme suivis les 77 % de la route, villes à part, où un même fil reste à moins de 400 m pendant 2 km au moins,
une coupure de 100 m au plus étant pardonnée. L'étang de la Tour, la
Mérantaise, la pièce d'eau des Suisses et les étangs de Corot sont longés moins longtemps : ils sont de vrais passages, mais ne comptent pas.

## Les gares et les villages d'abeilles

Cinq villages, donc cinq écarts, de 20 à 24,7 km. Cinq sortes différentes, celles que propose `outils/villages.mjs`, sans aucun écart. Les places et les noms sont un choix de
l'agent ; le premier village et le bout sont ceux que tout le réseau partage.

| Km | Village | Commune | Sorte | Autres sortes possibles | Pourquoi là |
|---|---|---|---|---|---|
| 0 | Blé-et-Pollen | Chartres | clairière | sur les toits, en l'air | Le nœud : au sol du parvis, devant le portail royal |
| 20 | Piliers-de-Propolis | Maintenon | sur les toits | clairière, en l'air | Sur les toits du bourg, 60 m après le château ; les piles de l'aqueduc inachevé sont 600 m plus tôt |
| 44,3 | Laiterie-de-Miel | Rambouillet | barge | sur pilotis, dans les arbres, en l'air | Sur l'eau du parc, juste avant le château ; la laiterie du domaine est citée de mémoire |
| 66,4 | Haute-Vallée-de-Miel | Chevreuse | en l'air | clairière, dans les arbres | Suspendu au flanc de la vallée, 400 m après le château de la Madeleine : 65 m de dénivelé à 150 m à la ronde |
| 91 | Grandes-Eaux-de-Nectar | Versailles | sur pilotis | barge, clairière, en l'air | Sur l'eau du Grand Canal, 1,4 km avant le château |
| 114,2 | Lutèce-en-Nectar | Paris | le bout : on n'y dort pas | — | Le nœud : le parvis de Notre-Dame |

| | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| Obtenu | 60 % (3) | 20 % (1) | 20 % (1) | une fois | 5 |
| Règle, 4 à 7 villages | un au moins | un au moins | un au plus | deux fois au plus | 3 au moins |

`node outils/villages.mjs chartres-paris --controle` : « 5 villages, every check holds ». Signalé, non refusé : à Chartres, la ligne tourne de 6,1° à la gare, pour 5 voulus. C'est le nœud, il ne bouge pas.

- **Les voisins** : aucune route n'arrive à Chartres. Le dernier village, à Versailles, est sur pilotis ; le premier de `paris-sens` est une clairière.
- **La vue au repos la plus basse** est à Chartres : 0,8 m au-dessus du sol, et le joueur ne peut pas la tourner de plus de 90° à gauche.
- **Les cinq vues de dessus sont regardées**, et un outil d'atelier, hors du dépôt, ne trouve aucun plancher dans une cime ni dans un toit tels que le moteur les dessine. À Chartres, deux maisons sont sous le tube et la maison 7 est de l'autre côté ; à Versailles, la
  passerelle fait 16 m, de l'allée à l'eau. Les villages n'ont pas été vus dans le jeu.
- **Aucune sorte neuve** proposée, aucun emblème.

## Les lieux remarquables

La distance est celle du milieu du lieu à la ligne, vu du dessus. Ne sont ici que les lieux d'une nature que le contrôle accepte. La
route passe aussi, sans qu'ils comptent, les arcades de Buc (km 85,2) et le Fer à Cheval du parc de
Saint-Cloud (km 100,5).

| Km | Lieu | Distance | Ce qu'on voit |
|---|---|---|---|
| 0,1 | Cathédrale Notre-Dame de Chartres | 70 m | Les deux clochers et le toit de cuivre vert, longés par le sud |
| 0,5 | Collégiale Saint-André | 20 m | L'église au bord de l'Eure, au pied de la colline |
| 2,8 | Ancienne abbaye de Josaphat | 99 m | L'abbaye et son plan d'eau, à la sortie de la ville |
| 7,5 | Église de Saint-Prest | 150 m | Le village au flanc de la vallée |
| 15,4 | Église de Saint-Piat | 44 m | Le clocher au bord de l'Eure |
| 19,3 | Aqueduc inachevé de Maintenon | 89 m | Les arcades en ruine au travers de la vallée |
| 19,9 | Château de Maintenon | 20 m | Le château, ses jardins et ses canaux |
| 32,4 | Église Saint-Pierre d'Épernon | 27 m | La vieille ville, là où les vallées se rejoignent |
| 39,1 | Château de Voisins | 122 m | Le château et son plan d'eau, dans les bois |
| 44,4 | Château de Rambouillet | 32 m | Le château, après les canaux et les îles du parc |
| 49,4 | Étang de la Tour | 69 m | Un grand étang à la lisière de la forêt |
| 55,4 | Abbaye des Vaux-de-Cernay | 100 m | L'ancienne abbaye au fond du vallon |
| 56,8 | Étang de Cernay | 36 m | L'étang qui retient le ru, sous les versants boisés |
| 61,4 | Château de Dampierre | 48 m | Le château, son parc et ses eaux |
| 65,9 | Château de la Madeleine, à Chevreuse | 164 m | Le château fort sur son éperon, au-dessus du bourg |
| 70,5 | Château de Milon | 115 m | Le vallon du Rhodon |
| 73,9 | Abbaye de Port-Royal des Champs | 3 m | Les ruines au creux du vallon |
| 80,8 | Étang du Moulin à Renard | 37 m | Le premier des grands étangs de la Bièvre |
| 88,3 | Pièce d'eau des Suisses | 27 m | Le bassin au sud de l'Orangerie |
| 91,3 | Domaine national de Versailles et de Trianon | 140 m | Le parc, et la croix d'eau du Grand Canal prise par son bras sud |
| 92,4 | Château de Versailles | 34 m | Le château dans l'axe, après le bassin et les parterres |
| 97,3 | Étangs de Corot, à Ville-d'Avray | 14 m | Deux étangs dans la forêt |
| 101,7 | Pont de Sèvres | 16 m | L'entrée sur le fleuve |
| 102,3 | Île Seguin | 119 m | L'île au milieu du méandre |
| 106,7 | Pont Mirabeau | 65 m | Le premier grand pont de Paris |
| 107,2 | Statue de la Liberté de l'île aux Cygnes | 16 m | La statue, à la pointe de l'île |
| 108,5 | Tour Eiffel | 193 m | La tour, contournée par le sud-ouest : la survoler ferait monter le vol à plus de 300 m |
| 110,2 | Hôtel des Invalides et son dôme | 78 m | Le dôme de près, puis l'esplanade |
| 111,2 | Pont Alexandre III | 24 m | Le pont dans l'axe de l'esplanade |
| 111,8 | Obélisque de la Concorde | 55 m | La place, entre les Champs-Élysées et les Tuileries |
| 112,2 | Jardin des Tuileries | 34 m | La grande allée |
| 112,9 | Pyramide du Louvre | 3 m | La cour, entre les ailes du palais |
| 113,3 | Pont des Arts | 54 m | Le retour sur la Seine |
| 113,6 | Pont Neuf | 9 m | La pointe de la Cité |
| 113,9 | Sainte-Chapelle | 119 m | La flèche, vue du petit bras |
| 114,2 | Cathédrale Notre-Dame de Paris | 116 m | La façade en face, à l'arrivée |

« Ce qu'on voit » dit ce qui est là. **Le jeu n'en montre encore qu'une partie**, d'après les carreaux et six captures :

- les deux aqueducs, les ponts, les statues et l'obélisque n'y sont pas : les carreaux ne prennent que les bâtiments, et seulement
  avec une hauteur connue ;
- un monument bâti a son vrai plan et sa hauteur moyenne, mais il est dessiné comme un immeuble, avec des fenêtres et un toit
  orange. La tour Eiffel est un gradin de trois blocs (62, 116 et 286 m) ; la cathédrale de Chartres n'a pas de flèches ;
- de Chartres à Maintenon, le LiDAR HD manque : les arbres y viennent du MNS corrélé de l'IGN, tiré de photos aériennes, moins fin.

## Ce qui a été écarté

- **L'étang et la vallée de la Guesle**, par Poigny-la-Forêt : plus sauvages, mais ils évitent le château de Rambouillet.
- **La vallée de la Mérantaise** vers Versailles : elle évite le plateau de Montigny, mais aussi Port-Royal et les sources de la
  Bièvre.
- **La forêt de Meudon et sa terrasse** : le parc de Saint-Cloud suit mieux l'idée de la route.
- **La boucle de la Seine par le bois de Boulogne** : trop longue.
