# Rapport de `troyes-auxerre`

La route est faite : ligne, 338 carreaux, 78 carrés lointains, cinq villages, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur,
aucun toit n'est traversé, et les deux raccords sont sous 30 degrés. Aucune faute de tracé n'a été vue.

**Deux choses à trancher par l'agent principal**, détaillées dans « Ce qui se voit dans le jeu » :

1. **Quatre fausses tours au milieu du vieil Auxerre**, à 80 m de la ligne au km 106,3, et une fausse barre de 47 m au bord de l'Yonne : des hauteurs fausses de la BD TOPO, dans deux
   carreaux partagés avec `sens-auxerre`.
2. **Les vignes de Chablis n'ont presque pas de rangs** : l'idée de la route va « de la craie aux vignes », et le jeu y montre surtout des taches vertes.

L'idée : aller d'une petite rivière à l'autre, de la craie aux vignes, par la Mogne, l'Armance et le Serein, puis tourner autour d'Auxerre pour y entrer par le haut.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 107,2 km, 1,59 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 950 m | 2 000 m |
| Part qui suit un fil, hors des villes | 62 % | 60 % au moins |
| Traversées de ville | 7,7 km, soit 7,1 % : Troyes (km 0 à 4), Auxerre (km 103,5 à 107,2) | 20 % |
| Lieux remarquables | 40, en 35 endroits : un tous les 3,1 km | un tous les 15 km |
| Plus long passage sans lieu | 12,4 km, du pont-canal de Saint-Florentin (km 57,8) à Ligny-le-Châtel (km 70,2) | 30 km |

Les fils : l'Armance 22 %, la Mogne 14 %, le Serein 11 %, l'Hozain 6 %, le ruisseau de Beine 4 %, la Seine 3 %. Le ru des Prés du Bois ne compte pas : il n'est jamais suivi sur 2 km.

La route couvre un seul tronçon du réseau, Troyes → Auxerre : du km 0 au km 107,2. Ervy-le-Châtel (km 40,2), Saint-Florentin (km 57,2) et Chablis (km 83,3) sont des points nommés
du tracé.

## Les raccords aux nœuds

Caps mesurés entre le nœud et le point à 100 m (`raccords.py`). La règle : moins de 30 degrés, 60 au plus.

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `troyes` | `reims-troyes`, cap 248 | cette route, cap 223 | **25 degrés** |
| `auxerre` | cette route, cap 111 | `auxerre-chalon`, cap 117 | **6 degrés** |

`reims-troyes` et `auxerre-chalon` ne sont pas encore dans `dev` : si leur bout change, ces nombres sont à refaire. `sens-auxerre` finit au même nœud, sans effet ici.

## Le profil du vol

Regardé sur `controle.jpg` et mesuré tous les 10 m. Le vol va de 110 à 281 m, 1 416 m de montée en tout. Au-dessus du décor, la hauteur médiane est de 16 m ; la plus petite est de
5,5 m, au km 40,6.

- **Aucun pic de grue ou d'antenne.** Le plus net, au km 104,7, est vrai : trois tours d'habitation des hauts d'Auxerre, de 40 à 44 m, que le LiDAR confirme. La ligne passe à moins
  d'un mètre de l'une d'elles, 5 m au-dessus de son toit. Juste après, elle est à 55 m au-dessus du décor, qui descend plus vite qu'elle.
- **Aucune marche** : la pente ne dépasse jamais 15 m pour 100 m, la limite de la fabrique. Elle est atteinte à la montée des Preuses (km 80), à la descente sur Chablis
  (km 82,4 à 82,9), avant Venoy (km 95,7) et après les tours d'Auxerre (km 104,9).
- **Un passage haut** : 70 m au-dessus du décor au km 82,6, sous les Clos. Le coteau tombe plus vite que le vol : c'est la plus belle vue de la route (`km-082.jpg`). Ailleurs, la
  hauteur dépasse 45 m aux km 34,9, 93,8 et 104,9.
- **Aucune plongée dans le décor.** Cinq creux courts, de 14 à 25 m : une clairière ou une eau entre deux rideaux d'arbres (km 6,2 ; 21,6 ; 33,8 ; 60 à 60,8 ; 76,4).

**Un écart qui n'est que dans `trace.json`.** Au km 102,86, la première ligne traversait un toit. Huit points ont été déplacés, de 22 m au plus, directement dans `trace.json`, et la ligne
et les carreaux ont été refaits. Le programme de dessin, qui reste hors du dépôt, ne porte pas cette correction : le relancer remettrait la ligne dans le toit.

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 1 073 points ; 100 communes, 108 reliefs, 129 bâtiments, 31 eaux |
| Emplacements d'objets | 345 (85 berges, 44 toits, 216 arbres), au moins 101 demandés |
| Carreaux | 338 : tous faits, aucun partagé avec `dev` |
| Carrés lointains | 78 : 49 faits, 29 partagés avec `dev` |
| Poids ajouté | 18,6 Mo (18,1 de carreaux, 0,5 de lointain), soit **0,17 Mo par km** |
| Carreau le plus lourd | `779_6800`, à Troyes : 221 Ko |
| Durée | ligne et carreaux : trois heures environ, relances comprises ; quatre arrêts sur une erreur 400 passagère de l'IGN |

- **Le LiDAR HD ne manque nulle part**, aucun arbre inconnu, aucun trou du relief, aucun carreau corrigé à la main.
- **Le plus grand écart sans emplacement d'objet est de 4 304 m, à partir du km 62,2** : les bois entre Chéu et Ligny, dix minutes de vol à 25 km/h.
- **Avec les routes voisines, pas encore dans `dev`** : 23 carreaux et 58 carrés lointains en commun avec `sens-auxerre`, 9 et 42 avec `reims-troyes`, tous identiques au bit
  près. `auxerre-chalon` n'avait pas encore sa liste de carreaux.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m : 1 072 lieux, sur cinq tailles d'écran, puis 264 lieux pendant qu'un niveau de détail en remplace un autre.
**0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 407 391 | km 105,5, carreau `741_6744`, ordinateur : les hauts d'Auxerre et toute la ville devant |
| Appels de dessin | 128 | km 0,2, carreau `779_6800`, ordinateur et téléphone couché : le vieux Troyes |

## Ce qui se voit dans le jeu

Dix images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-040.jpg` (km 40,1) | Ervy-le-Châtel sur le bord de sa butte, les jardins, la plaine de l'Armance à gauche |
| `km-058.jpg` (km 57,6) | L'Armance entre ses arbres, juste avant le pont-canal de Saint-Florentin |
| `km-082.jpg` (km 82,3) | Chablis en bas du coteau des Clos |
| `km-088.jpg` (km 88,2) | L'étang de Beine au fond de son vallon, et le village plus loin |
| `km-105.jpg` (km 105,5) | L'endroit le plus lourd : Auxerre depuis les hauts de l'ouest |
| `km-106.jpg` (km 106,1) | Le vieil Auxerre ; à gauche, les quatre fausses tours ; à droite, au loin, la cathédrale |

Les quatre autres : les toits de Troyes (km 0,4), Buchères (km 8,2), l'étang des Bruyères (km 33,3), les bois du Serein avant Maligny (km 73,4). La page de mesure ne part pas plus
près du bout que le km 106,1 : l'image demandée au km 106,7 est prise là.

Les défauts :

1. **Quatre fausses tours dans le vieil Auxerre** (km 106,3, à 80 m et plus à gauche de la ligne). La BD TOPO donne 40 à 49,5 m à quatre petits bâtiments que le LiDAR HD mesure entre 5 et 8 m. Elles
   dominent l'arrivée : la cathédrale, plus loin, paraît moins haute qu'elles. **Et une fausse barre** : un entrepôt de 1,9 hectare à 390 m du nœud, donné pour 47,5 m et mesuré à 10 m. `sens-auxerre` arrive au même endroit.
   **Rien n'est corrigé ici**, exprès : `sens-auxerre` apporte les deux mêmes carreaux, et une correction dans une seule branche les ferait diverger. À faire une fois les deux
   routes dans `dev`, comme aux Mées pour `sisteron-valensole` :

   | Carreau | Milieu (Lambert-93) | Hauteur donnée | Médiane du LiDAR HD | Emprise |
   |---|---|---|---|---|
   | `742_6744` | 742365, 6744231 | 40 m | 5,3 m | 89 m² |
   | `742_6744` | 742383, 6744220 | 42,5 m | 6,7 m | 133 m² |
   | `742_6744` | 742391, 6744214 | 49,5 m | 4,9 m | 34 m² |
   | `742_6744` | 742373, 6744227 | 44,5 m | 7,9 m | 152 m² |
   | `743_6743` | 743289, 6743603 | 47,5 m | 9,8 m | 19 099 m² |

   Les autres bâtiments de plus de 28 m à moins de 700 m de la ligne sont proches de la mesure du LiDAR, sauf deux poteaux de 2 à 3 m² vers le km 103, à 500 m.
2. **Les vignes sans rangs** (km 80 à 82,9). Sur trente points relevés tous les 100 m, 22 sont dans une vigne de la BD TOPO, mais 6 seulement dans une parcelle de vigne du RPG. Le moteur ne
   plante des rangs que dans les parcelles du RPG ; ailleurs, la vigne est une tache verte plate (`km-082.jpg`). Une piste, non essayée : planter aussi les zones de végétation
   « Vigne » de la BD TOPO. Toutes les routes de vignoble y gagneraient. Une route ne peut pas y toucher.
3. **Des arbres dans l'eau** : 3 835 arbres isolés sur 183 003 (2,1 %) sont dans une surface d'eau de la BD TOPO, dont 883 à moins de 100 m de la ligne. On en voit trois dans l'étang des Bruyères
   (km 33,3). Un filtre commun est prévu.
4. **Le pont-canal de Saint-Florentin n'a pas de forme** (km 57,8) : on voit une route plate au ras de l'Armance. Le canal ne passe pas par-dessus la rivière.
5. **Des bois en forme de blocs**, vus de loin : au km 88,2, à gauche de l'image, le bois du coteau est une caisse à parois droites, avec du ciel entre elle et les arbres proches.
6. **Des bords en dents de scie** le long des chemins de vigne, au km 82,3.

## Les gares

Cinq villages d'abeilles et l'arrivée à Auxerre, dans `villages.json` ; leurs places, calculées, dans `sites.json`. Le tableau est dans
`referentiel/lignes/troyes-auxerre/feuille-de-route.md`. `node outils/villages.mjs troyes-auxerre --controle` : « 5 villages, every check holds », sans aucune note.

- **Répartition** : trois villages en bas (60 %, `clearing`, `stilts` et `mast`), un entre deux (20 %, `canopy`), un en l'air (20 %) ; cinq sortes, chacune une fois. La règle pour quatre à sept
  villages est tenue. Les sortes sont celles que l'outil propose, sans écart. Avec cette ligne, le réseau de cet arbre est à 45 %, 41 % et 14 %.
- **Écarts** : 23,9 ; 16,5 ; 17,4 ; 24,96 et 24,5 km. Entre Saint-Florentin et Chablis, il ne reste que 40 m de jeu sous la limite de 25 km.
- **Le premier village, à Troyes, est au sol (`clearing`) ; le dernier, à Chablis, est au pied d'un grand mât (`mast`).** Pour les routes voisines : le dernier village de `reims-troyes`
  ne doit pas être `clearing`, et le premier d'`auxerre-chalon` ne doit être ni `mast`, ni `air`, à cause de `sens-auxerre`. Aucun des deux n'est encore posé.
- **Deux gares glissées après avoir regardé les vues** : Crésantignes, du km 24,4 au km 23,86, des jardins du village au bois du vallon (sept maisons au lieu de quatre) ; Saint-Florentin, de 60 m en
  amont (six maisons au lieu de cinq, et la vue tourne tout autour).
- **Ce qui n'a pas tenu** : pas de gare à Beine ni à Maligny, trop près de Chablis.
- **Les cinq vues de dessus ont été regardées**, et chaque plancher comparé au sol, aux toits et aux cimes tous les 25 cm : aucun n'est dans une cime ni dans un toit. À Saint-Florentin, la passerelle
  fait 17 m. À Troyes, une maison est sous le tube, 23 m plus bas. À Ervy, le village n'a que trois maisons, comme tous ceux en l'air.
- **Les communes** ont été contrôlées dans les limites d'ADMIN EXPRESS : chaque gare est posée dans la commune citée.
- **Pas vérifié** : les villages n'ont pas été vus dans le jeu. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

## Choix de l'agent

- Tout le tracé, et d'abord le détour par Chablis, puis la boucle de 6 km autour d'Auxerre, qui sert à repartir dans le sens d'`auxerre-chalon`.
- L'écart de 22 m au km 102,86, fait dans `trace.json` seulement.
- Les villages, leurs lieux et leurs noms, sauf ceux de Troyes et d'Auxerre, fixés pour tout le réseau.
- Les fausses hauteurs d'Auxerre signalées, pas corrigées. Ni un arbre, ni un bâtiment, ni un carreau retouché.
- Dans la feuille de route, une phrase était fausse et a été corrigée : elle disait qu'aucun bâtiment de plus de 25 m n'est près de la ligne après le départ. Il y en a cinq.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **L'abbaye de Pontigny est laissée à 1,8 km, au km 68,2** (choix de l'agent principal, le 2026-12-29). La relecture montre qu'un tracé par Pontigny tiendrait dans les règles, 107,7 km. Mais
  `sens-auxerre`, qui arrive au même nœud, a fait de cette abbaye son but et y a déjà un village : les deux routes d'Auxerre montreraient la même chose. Celle-ci garde Chablis, et son plus long passage
  sans lieu, 12,4 km de bois.
- **Trois mesures sont au bord de leur limite** : la longueur (1,59 pour 1,6), le plus long vol droit (1 950 m pour 2 000) et la part des fils (62 % pour 60). Un tracé retouché devra perdre ailleurs ce qu'il gagne.
- **Du km 57,2 au km 68,5, et du km 91 au km 103,5, aucun fil.** Dans les bois de Chéu, l'image est surtout une mer de cimes. À juger en volant.
- **Le survol des tours d'Auxerre** (km 104,7) coûte une bosse de 50 m juste avant la vieille ville. Passer à côté l'éviterait ; ce n'est pas une faute, la ligne n'est pas redessinée.
- **La cathédrale de Troyes est derrière l'abeille au départ** : `reims-troyes`, qui y arrive, la montrera mieux.
- **Les vallées de la Mogne et de l'Armance se ressemblent** : des rideaux d'arbres au milieu des champs, sur 45 km.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, avec la tour de l'Horloge, le flanc de la cathédrale et le pont, n'a pas été vu de près.
- Les images sont de jour, sans pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `troyes-auxerre/`, depuis `referentiel/lignes/troyes-auxerre/sources.md` ; les totaux de `carreaux/` et `lointain/` (+ 338 et + 49, moins ce que les routes
  voisines auront déjà apporté) ; et pour les gares : « `troyes-auxerre/villages.json` et `sites.json` : villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Troyes → Auxerre, à passer à l'état fait ; 107,2 km tracés pour 70,5 inscrits. L'agent principal s'en charge.
- `docs/passation.md` : l'état de la route, les cinq fausses hauteurs d'Auxerre et les vignes sans rangs.
- Les traductions : les noms des lieux, si le jeu les affiche.
