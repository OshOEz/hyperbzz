# Rapport de `sens-auxerre`

La route est faite : ligne, 259 carreaux, 72 carrés lointains, quatre villages, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du
moteur, et les deux raccords sont sous 30 degrés. Aucune faute de tracé n'a été vue.

À savoir d'abord : **les grands monuments de la route se lisent mal dans le jeu**. L'abbatiale de Pontigny, but du détour par le Serein, y est un bloc gris sans
fenêtre ; la cathédrale et l'abbaye d'Auxerre aussi (voir « Ce qui se voit dans le jeu »). C'est le dessin des bâtiments, pas la route.

L'idée : remonter l'Yonne, la quitter à Bonnard pour le Serein jusqu'à l'abbaye de Pontigny, puis revenir par les bois et découvrir Auxerre d'en haut.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 79,5 km, 1,595 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 700 m | 2 000 m |
| Part qui suit un fil | 65 %, avec ou sans les villes | 60 % au moins |
| Traversées de ville | 4,0 km, soit 5 % : Sens (km 0,1 à 1,7), Villeneuve-sur-Yonne (14,3 à 15,2), Joigny (31,5 à 32,2), Auxerre (78,7 à 79,5) | 20 % |
| Lieux remarquables | 40, en 33 endroits : un tous les 2,4 km | un tous les 15 km |
| Plus long passage sans lieu | 10,4 km, du pont de Salcy (km 3,3) au plan d'eau de Villeneuve-sur-Yonne (km 13,7) | 30 km |

Les fils : l'Yonne 46 %, le Serein 19 %, la dérivation de Joigny 6 %. Entre deux segments du tracé, le plus fort virage est de 27,5 degrés. Sur la ligne, deux virages se suivent près du moulin
Baudoin, 30 puis 42 degrés en 200 m (km 53,7 à 53,9), et un autre fait 31 degrés autour de Pontigny (km 61,1).

La route couvre un seul tronçon du réseau, Sens → Auxerre : du km 0 au km 79,5. Joigny, au km 31,8, est un point nommé du tracé.

**Les caps aux nœuds** (`raccords.py`, entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `sens` | `paris-sens`, cap 81 | cette route, cap 110 | **28 degrés** |
| `auxerre` | cette route, cap 131 | `auxerre-chalon`, cap 117 | **14 degrés** |

`auxerre-chalon` est encore en fabrication : si son départ change, le second chiffre est à refaire. `troyes-auxerre`, qui finit au même nœud, n'a pas d'effet ici.

## Le profil du vol

Regardé sur `controle.jpg`, et relu tous les 100 m sur la ligne. Le vol va de 73 à 239 m d'altitude, avec environ 1 215 m de montée en tout.

- **Aucun pic étroit** : ni grue, ni antenne. Les hauteurs du profil sont le relief : la colline de Vauguillain (159 m au km 21,9), le coteau du château du Fey (vers le
  km 25), le plateau et la forêt Saint-Germain (vers le km 69), les deux sommets du Thureau du Bard (239 m vers le km 75).
- **Deux bosses rapprochées aux km 20,5 et 21,9** : Saint-Julien-du-Sault est entre deux coteaux. L'abeille monte à 150 m, redescend sur le bourg vers 115 m et remonte à 159 m.
- **Deux plongées**, voulues, à la pente limite de la fabrique (15 m pour 100 m) : du château du Fey vers l'Yonne, de 208 à 119 m entre les km 25,2 et 25,8 ; et la descente sur
  Auxerre, de 221 à 161 m entre les km 75,6 et 76. La montée au Fey (km 23,6 à 24,2) atteint la même pente.
- **Au départ, 137 m d'altitude** : la cathédrale de Sens tient l'abeille à une soixantaine de mètres au-dessus de la place, puis elle redescend.
- **Aucun toit traversé** : contrôlé par `toits.mjs` à la fabrication.
- **Trois passages dans des arbres de bois**, trouvés à la relecture : km 13,09 à 13,13 (42 m, jusqu'à 14,9 m sous la cime), km 26,37 à 26,53 (56 m, jusqu'à 9,3 m), près de
  Villecien, et km 57,23 (12 m, 1,9 m). Le moteur plante la hauteur médiane partout dans un bois ; le relevé, lui, ne voit presque rien sous la ligne au km 26,4.
  Si la ligne est refaite un jour : 20 à 30 m à gauche au km 13,1, 60 m à droite au km 26,4, 10 m à droite au km 57,2.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 796 points ; 80 passages de commune, 80 reliefs, 104 bâtiments, 47 eaux |
| Emplacements d'objets | 280 (108 berges, 32 toits, 140 arbres), au moins 101 demandés |
| Carreaux | 259, tous faits ; **8 partagés** avec `dev`, 251 nouveaux |
| Carrés lointains | 72, tous faits ; **40 partagés** avec `dev`, 32 nouveaux |
| Poids ajouté | 13,9 Mo (13,6 de carreaux, 0,4 de lointain), soit **0,18 Mo par km** |
| Carreau le plus lourd | `742_6744`, à Auxerre : 203 Ko |

- **Le LiDAR HD manque du km 0 au km 6,3** : le MNS corrélé le remplace dans 25 carreaux. Aucun arbre inconnu, aucun trou du relief.
- **Le plus grand écart sans emplacement d'objet est de 3 135 m, à partir du km 71,7** : la forêt du Thureau du Bard, sept minutes et demie de vol à 25 km/h.
- **Avec `troyes-auxerre`**, pas encore dans `dev` : 23 carreaux et 30 carrés lointains en commun parmi les nouveaux, tous identiques au bit près.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 795 lieux, sur cinq tailles d'écran, puis 201 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 348 713 | km 41,3, carreau `737_6761`, ordinateur : les bois au bord de l'Yonne, après le pont de Charmoy |
| Appels de dessin | 127 | km 0, carreau `721_6788`, ordinateur et téléphone couché : le vieux Sens |

## Ce qui se voit dans le jeu

Quinze images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-000.jpg` (km 0,1) | Sens, vue du flanc de la cathédrale, qui est derrière l'abeille |
| `km-025.jpg` (km 25) | La vallée de l'Yonne, depuis les bois du château du Fey |
| `km-032.jpg` (km 31,6) | Joigny en gradins, l'Yonne et le pont Saint-Nicolas |
| `km-041.jpg` (km 41,3) | L'endroit le plus lourd : les bois au bord de l'Yonne |
| `km-061.jpg` (km 60,5) | L'arrivée à Pontigny : l'étang, les prés, l'abbatiale à droite, à demi cachée par les arbres |
| `km-078.jpg` (km 78,4) | Auxerre au bord de l'eau, l'abbaye et la cathédrale au-dessus |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Les monuments sont des blocs.** L'abbatiale de Pontigny (km 60,9) est une longue boîte grise, sans fenêtre, au toit rose ; la cathédrale Saint-Étienne et l'abbaye Saint-Germain
   d'Auxerre (km 78,9 et 79,1) sont des masses grises. On reconnaît la silhouette de la ville, pas ses églises. D'autres routes signalent le même défaut.
2. **Trois arbres poussent dans l'Yonne, contre le pont Saint-Nicolas de Joigny** (km 31,8, à droite sur `km-032.jpg`). Sans doute des reliefs du pont que le relevé prend pour
   des arbres (non vérifié). Les images sont d'avant le filtre des faux arbres, arrivé depuis dans `dev` : il en retire 1 842 dans les carreaux proches de la ligne.
3. **Des rubans clairs, en traits, sur l'Yonne** (km 31,6, 41,3 et 78,4) : l'axe du cours d'eau, dessiné sur la surface. Même défaut que sur les autres routes.
4. **Un petit bois en forme de bâtiment vert**, sous l'abbaye d'Auxerre (`km-078.jpg`) : de loin, le moteur dessine un bois comme un bloc à parois droites.

## Ce qui se lit dans le tableau de vol

Le nom de la commune change une trentaine de fois entre les km 44 et 61 : la limite entre Bonnard et Beaumont, puis Hauterive, Seignelay et Héry, suit le Serein, et la ligne aussi.
C'est exact, mais cela clignotera par endroits, comme le long d'autres rivières. À trancher pour tout le réseau par l'agent principal.

## Les gares

Quatre villages d'abeilles et l'arrivée à Auxerre, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/sens-auxerre/feuille-de-route.md`. `node outils/villages.mjs sens-auxerre --controle` : « 4 villages, every check holds », sans aucune note.

- **Répartition** : un village en bas (25 %, `mast`), deux entre deux (50 %, `roofs` et `canopy`), un en l'air (25 %) ; quatre sortes différentes. La règle pour quatre à
  sept villages est tenue. Les sortes sont celles que l'outil propose, sans écart. Avec cette ligne, le réseau de cet arbre est à 42 %, 44 % et 15 %.
- **Écarts** : 21,7 ; 23,4 ; 15,6 et 18,9 km.
- **Quatre villages plutôt que cinq** (choix de l'agent) : à cinq, les gares tombent à Villeneuve-sur-Yonne, Joigny, Beaumont et Pontigny, et aucune n'est sur les hauteurs. À
  quatre, la deuxième est au pied de Vauguillain, là où l'abeille est à 75 m du sol.
- **Ce qui n'a pas tenu** : pas de gare à Joigny ni à Villeneuve-sur-Yonne, pour la raison ci-dessus ; pas de gare sur la dernière colline (km 75,4), à moins de 15 km du bout.
- **Les quatre vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Saint-Julien-du-Sault, la maison 5 est juste sous le tube, 70 m plus bas. À Pontigny, le village n'a que
  trois maisons, comme tous ceux en l'air.
- **Pour les routes voisines** : le dernier village de `paris-sens` ne doit pas être sur les toits (`roofs`), et le premier d'`auxerre-chalon` ne doit pas être en l'air (`air`). Aucun des
  deux n'est encore posé.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par le Serein et Pontigny au lieu de l'Yonne directe.
- Le départ de Sens au ras de l'angle sud de la cathédrale, pour tenir la règle du virage au nœud.
- Les villages, leurs lieux et leurs noms, sauf ceux de Sens et d'Auxerre, fixés pour tout le réseau.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main.

`node outils/check.mjs` est vert.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **La longueur est à 0,005 du plafond** : aucun détour de plus n'est possible, et un tracé retouché devra perdre ailleurs ce qu'il gagne.
- **Du km 59,8 au km 77,4, aucun fil** : dix-huit kilomètres de plateau et de bois après l'eau. En forêt (km 68 à 75), l'image est surtout une mer de cimes. À juger en volant.
- **La flèche sud de la cathédrale de Sens** : le relevé corrélé donne 58 m au plus sous la ligne, la pointe du clocher peut y être rabotée.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre et le pont Paul-Bert n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 78,4.
- La façade de la cathédrale de Sens, au point zéro, n'a pas été vue : l'image la plus proche est au km 0,1.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `sens-auxerre/`, depuis `referentiel/lignes/sens-auxerre/sources.md` ; les totaux de `carreaux/` (+ 251) et de `lointain/`
  (+ 32), moins ce que `troyes-auxerre` aura déjà apporté (23 et 30 en commun).
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Sens → Auxerre, à passer à l'état fait ; 79,5 km tracés pour 52,1 inscrits.
- `docs/passation.md` : l'état de la route.
- Les traductions : les noms des lieux, si le jeu les affiche.
