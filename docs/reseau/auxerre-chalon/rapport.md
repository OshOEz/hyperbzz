# Rapport de `auxerre-chalon`

La route est faite : ligne, 710 carreaux, 120 carrés lointains, douze villages, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du
moteur, et les raccords sont sous 30 degrés.

**Corrigé après la relecture : au km 85,8, l'abeille ne traverse plus la forêt.** Elle y volait 140 m jusqu'à 20 m sous la cime des arbres du jeu. Le tracé passe maintenant 100 m plus à
gauche, vers la Cure ; la ligne, les carreaux et les sept villages qui suivent ont été refaits. Cette correction n'a pas été relue par un autre agent.

L'idée : remonter une seule rivière, la Cure, de son confluent jusqu'à sa source, au milieu du Morvan, puis passer deux fois une ligne de partage des eaux.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 229,5 km, 1,54 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 2 000 m, à Asquins, juste à la limite | 2 000 m |
| Part qui suit un fil | 85 % (81 % avec les villes) | 60 % au moins |
| Traversées de ville | 14,1 km, soit 6,1 % : Auxerre (km 0 à 2,3), Autun (152,4 à 156,9), Le Creusot et Torcy (182,5 à 185,6), Saint-Rémy et Chalon (225,1 à 229,4) | 20 % |
| Lieux remarquables | 77, en 73 endroits : un tous les 3,1 km | un tous les 15 km |
| Plus long passage sans lieu | 10,3 km | 30 km |

Les fils : la Cure 43 %, la Celle 11 %, l'Yonne 9 %, l'Orbise 6 %, le Mesvrin 4 %, l'Arroux, la Dheune et le canal du Centre 3 % chacun, le Rançon 2 %, le ruisseau de
la Papeterie 1 %.

La route couvre un seul tronçon du réseau, Auxerre → Chalon-sur-Saône : du km 0 au km 229,5. Les étapes nommées sont dans `trace.json` : Cravant, Vermenton,
Arcy-sur-Cure, Vézelay, Chastellux-sur-Cure, Montsauche-les-Settons, Autun, Le Creusot. Les plus forts virages de la ligne, en 100 m :
54 degrés au km 68,2, 52 au km 62,2, 51 au km 61,2, 50 aux km 68,3 et 107,9, 48 au km 149,7. Aux km 68,2 et 68,3, à Saint-André-en-Morvan, l'abeille tourne donc de 104 degrés en 200 m : à sentir
en volant.

**Les caps aux nœuds** (`raccords.py`, entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `auxerre` | `sens-auxerre`, cap 131 | cette route, cap 117 | **14 degrés** |
| `auxerre` | `troyes-auxerre`, cap 111 | cette route, cap 117 | **6 degrés** |
| `chalon` | cette route, cap 220 | `chalon-lyon`, cap 232 | **13 degrés** |

## Le profil du vol

Regardé sur `controle.jpg`, et relu sur la ligne. Le vol va de 110 à 757 m d'altitude, le plus haut au km 121,7, avec environ 3 300 m de montée en tout.

- **Aucun pic étroit** dû à une grue, une antenne ou un câble. Les cinq grandes bosses sont le relief : Vézelay (319 m au km 53,8), le partage des eaux du haut Morvan (km 121,8), la
  montagne d'Autun (km 162), le bois au-dessus du Creusot (515 m au km 180,8), la côte chalonnaise (526 m au km 208,5). Trois bosses plus petites, aux km 191,8, 195,5 et 225, sont
  des bois ou des coteaux.
- **Trois plongées**, voulues, à la pente limite de la fabrique (15 m pour 100 m) : la montagne d'Autun, de 544 à 390 m environ entre les km 165,3 et 166,3 ; le bois du Creusot,
  du km 181 au km 181,5 ; la côte chalonnaise, du km 209,5 au km 210,5, la plus longue. La montée vers Brisecou (km 156,9 à 157,7) et celle de Vézelay sont à la même pente.
- **La hauteur médiane au-dessus du sol est de 30,7 m.** Dans ces descentes, le sol tombe plus vite que l'abeille : 131 m au-dessus du sol vers le km 209,8, 116 m vers le km 157,6, 97 m vers
  le km 165,5. L'abeille passe 45 m sur 21,6 km en tout.
- **Au plus bas, 5,5 m au-dessus du lac des Settons**, traversé au ras de l'eau sur 3 km.
- **Aucun toit traversé** : `toits.mjs`.
- **Huit passages sous la cime des arbres du jeu**, 162 m en tout (`cimes.mjs`). Le moteur plante la hauteur médiane partout dans un bois ; le relevé, lui, y voit une trouée, et la ligne la suit.

| Km | Longueur | Sous la cime, au plus | |
|---|---|---|---|
| 191,90 à 191,94 | 28 m | 10,1 m | Près du moulin de la Fiole |
| 89,20 à 89,22 | 26 m | 4,9 m | Les gorges de la Cure |
| 131,75 à 131,80 | 26 m | 2,9 m | La vallée de la Celle |
| 119,89 à 119,99, en deux fois | 54 m | 2,4 m | La source de la Cure |
| 17,02 à 17,09, en deux fois | 24 m | 1,9 m | Au bord de l'Yonne |
| 54,93 | 4 m | 1,3 m | Sous Vézelay |

Le remède général est dans la fabrique, pour tout le réseau : compter la hauteur des bois du moteur en calculant le vol.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 2 297 points ; 251 passages de commune, 230 reliefs, 212 bâtiments, 120 eaux |
| Emplacements d'objets | 767 (302 berges, 42 toits, 423 arbres), sans les faux arbres ; au moins 101 demandés |
| Carreaux | 710, tous faits ; **23 partagés** avec `dev`, 687 nouveaux |
| Carrés lointains | 120, tous faits ; **103 partagés** avec `dev`, 17 nouveaux |
| Poids ajouté | 35,9 Mo (35,7 de carreaux, 0,2 de lointain), soit **0,16 Mo par km** |
| Carreau le plus lourd | `742_6744`, à Auxerre : 209 Ko |

- **Le LiDAR HD manque du km 98 au km 120,3** : le MNS corrélé le remplace, et dans quelques carreaux d'Autun, de Montaubry et de Dracy-le-Fort, 65 en tout. Aucun trou du relief.
- **Le plus grand écart sans emplacement d'objet est de 5 389 m, à partir du km 116,9** : la forêt de la source de la Cure, treize minutes de vol à 25 km/h.
- **L'IGN a refusé une fois (429)** pendant la fabrication des carreaux, le 29 décembre vers 1 h 12 ; reprise après une pause, sans perte.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 2 295 lieux, sur cinq tailles d'écran, puis 561 lieux pendant qu'un niveau de détail en remplace un autre. Après la correction du km 85,8, les km 84 à 88
ont été recomptés, pas le reste : la pire vue est la même.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 378 118 | km 84,5, carreau `774_6692`, ordinateur et téléphone couché : les bois de la Cure, avant le Vieux Dun |
| Appels de dessin | 144 | km 87,9, carreau `776_6690`, ordinateur et téléphone couché ; autant au km 121,3, carreau `783_6668` |
| Triangles, pendant un changement de niveau | 363 531 | km 124,4, carreau `786_6668` |

**144 appels sur 150 : c'est juste.** 100 m laissent passer des pointes, et les vues tournées n'ont pas été comptées.

## Ce qui se voit dans le jeu

Vingt-trois images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucun arbre dans l'eau, aucune erreur de console.
Une image de plus, au km 85,7, après la correction : l'abeille est au-dessus des cimes. `km-154.jpg` a été prise avec des carreaux manquants pendant 9 % du temps, `km-108.jpg` pendant 8 % ; aucun trou ne s'y voit.

| Image | Ce qu'on voit |
|---|---|
| `km-013.jpg` (km 13) | L'Yonne à Vincelottes, le village entre l'eau et le coteau |
| `km-053.jpg` (km 52,9) | La colline de Vézelay, vue d'en bas, la basilique et sa tour au sommet : la plus belle image de la route |
| `km-085.jpg` (km 84,5) | L'endroit le plus lourd : la Cure dans les bois du Morvan |
| `km-108.jpg` (km 108,4) | L'arrivée sur le lac des Settons |
| `km-154.jpg` (km 154,4) | Les toits d'Autun, la montagne derrière |
| `km-194.jpg` (km 194,4) | L'étang de Montaubry, pris dans sa longueur |

Les défauts vus, tous hors de ce qu'une route a le droit de modifier :

1. **Les monuments sont des immeubles.** La basilique de Vézelay est un long bâtiment à volets, avec une tour à fenêtres ; le château de Chastellux aussi. On reconnaît la
   silhouette de la colline, pas l'église. D'autres routes signalent le même défaut.
2. **Des rubans clairs, en éclats**, sur l'Yonne (km 0,3 et 13), la Cure (km 35,8) et le lac du Crescent (km 73,2) : l'axe du cours d'eau, dessiné sur la surface.
3. **Les bois au loin ont des parois droites**, sur les rives du Crescent, des Settons et de Montaubry : on dirait des falaises vertes.
4. **Le saut de Gouloux ne se voit pas** au km 96,6 : la forêt le cache. Le lieu tient par la rivière et par le village, pas par la cascade.

## Ce qui se lit dans le tableau de vol

Le nom de la commune change 43 fois sur cinq kilomètres, à partir du km 111,9 : la haute Cure sert de limite entre Moux, Gien et Planchez. Même effet, moins fort, vers les km 93 et
132. C'est exact, mais cela clignotera, comme le long d'autres rivières. À trancher pour tout le réseau par l'agent principal.

## Les villages

Douze villages d'abeilles et l'arrivée à Chalon, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/auxerre-chalon/feuille-de-route.md`. `node outils/villages.mjs auxerre-chalon --controle` : « 12 villages, every check holds », sans aucune note.

- **Répartition** : six villages en bas (50 %), cinq entre deux (42 %), un en l'air (8 %) ; sept sortes, `clearing` trois fois au plus. Tout est dans la fourchette. Avec cette ligne,
  le réseau de cet arbre est à 47 %, 40 % et 13 %, lui aussi dans la fourchette. Les sortes sont celles que l'outil propose, sauf à Vézelay et à
  Chastellux, qu'il échangerait ; la feuille de route dit pourquoi.
- **Écarts** : de 15,1 à 24,5 km.
- **`planchers.mjs`** : les douze lignes disent « free », et la vue la plus basse est à 0,2 m de l'herbe, à Vézelay, quand le joueur la tourne vers le haut de la pente ; vue
  dans le jeu, elle ne traverse rien. Le plus lourd, Cravant, fait 275 boîtes : le moteur
  en accepte 320.
- **Ce qui n'a pas tenu** :
  - un mât au sud de Vézelay : ce serait le onzième du réseau, pour dix permis. Le village est dans la pente sud, sur une parcelle de vigne, juste après la basilique ;
  - Vézelay dans la pente nord, au km 53,2, sa première place : c'est un champ de blé, et le jeu y dessine des rangs plus hauts que les passerelles, qui disparaissaient dessous.
    L'outil refuse ces rangs à un village `clearing`, pas à un village `ledge` ;
  - des villages en pente (`ledge`) à Chastellux, à Gouloux et à Châtel-Moron : les pentes y sont boisées, et `planchers.mjs` met l'auberge et les maisons dans les arbres ;
  - une gare au milieu du lac des Settons : l'abeille y est à 5,5 m de l'eau, trop bas pour un village. Il est donc sur la queue du lac ;
  - la gare des Settons au km 111,74, sa première place : l'emblème était posé sur la passerelle du sentier. L'IGN n'en donne pas la largeur, donc l'outil ne la voit pas.
- **Vues de dessus** : les douze regardées. Rien de mal posé. À Châtel-Moron, une haie basse passe à quelques mètres devant les maisons, et la ligne à 400 kV est 380 m derrière la gare.
- **Pour les routes voisines** : le premier village est `barge`, après `air` (`sens-auxerre`) et `mast` (`troyes-auxerre`) ; le dernier est `clearing`, avant `stilts` (`chalon-lyon`).
- **Sorte neuve proposée** : aucune.
- **Vus dans le jeu** le 2026-12-29, les douze à l'arrêt ; Vézelay et les Settons ont changé de place après cela, et ont été revus.
- **Pas vérifié** : l'absence d'un lieu réel du même nom n'a pas été cherchée.

## Choix de l'agent

- Tout le tracé, et d'abord le Morvan plutôt que le canal de Bourgogne ; les raisons sont dans la feuille de route.
- Les villages, leurs lieux et leurs noms, sauf ceux d'Auxerre et de Chalon, fixés pour tout le réseau.
- Le passage du km 85,8 corrigé en décalant le tracé de 100 m, plutôt que laissé au moteur.
- Le château de Bazoches, à 2,8 km du km 65,3, laissé de côté : l'aller-retour coûterait 5,6 km et quitterait la Cure.
- `carte.jpg` est un assemblage de neuf cartes déjà téléchargées, une par tranche de 25 km, pour ne rien demander à l'IGN.
- Un seul point de relief corrigé à la main, de 10 cm, au bord du carreau `801_6639`, pour qu'il se joigne à son voisin (voir `sources.md`). Ni un arbre, ni un bâtiment. Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La forêt est longue** : du km 77 au km 136, à part le plateau de Montsauche et les Settons, l'image est surtout une mer de cimes. À juger en volant.
- **229,5 km, soit neuf heures de vol à 25 km/h** : la troisième du réseau, après Lyon → Valensole et Nancy → Dijon, pour 156,1 km inscrits.
- **Les Settons au ras de l'eau** : c'est beau sur l'image, mais l'abeille y est très bas pendant sept minutes.

## Ce qui n'est pas vérifié

- La correction du km 85,8 et le recalage des sept villages suivants n'ont pas été relus par un agent neuf. `node outils/check.mjs`, lui, est relancé avant chaque envoi.
- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Rien de neuf n'a été demandé à l'IGN pour ce rapport : les profils et les cartes viennent des fichiers de la fabrication. Aucune photo aérienne n'a été comparée au jeu.
- Le dernier kilomètre n'a pas été vu : la page de mesure ne part pas plus près du bout que le km 228,4. Ni la cathédrale de Chalon, ni le pont Saint-Laurent ne sont donc sur une image.
- La montagne d'Autun, la cathédrale d'Autun et la descente de la côte chalonnaise n'ont pas été vues dans leurs meilleurs moments.
- Les lignes électriques ont été comptées avant la fabrication, dans la BD TOPO : on ne sait pas si leurs câbles deviennent des arbres dans le jeu, loin de l'eau.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `auxerre-chalon/`, depuis `referentiel/lignes/auxerre-chalon/sources.md` ; les totaux de `carreaux/` (+ 687) et de `lointain/` (+ 17).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Auxerre → Chalon-sur-Saône, à passer à l'état fait ; 229,5 km tracés pour 156,1 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
