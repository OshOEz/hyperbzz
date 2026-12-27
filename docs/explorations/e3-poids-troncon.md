# Exploration E3 — le poids d'un tronçon

Date : 2026-12-26. Statut : mesures terminées, forme proposée à valider.

Question : « Combien pèse un tronçon, sous quelle forme ? » Dans ce document, « choix de
l'agent » marque ce qu'OshOEz n'a pas décidé lui-même et peut corriger.

## 1. La réponse en dix lignes

1. **L'estimation de 100 Ko par kilomètre tient, avec de la marge** : le vrai kilomètre de
   Valensole pèse **50 Ko** à télécharger, pour une bande de 2 km de large.
2. **La moyenne est plus basse** : 29 Ko entre Lyon et Valensole, 28 Ko entre Paris et Lyon
   (32 tronçons fabriqués). Le plus lourd, près de Lyon, pèse 82 Ko.
3. **Trois conditions** : coordonnées en nombres entiers, relief au pas de 10 m, fichier
   compressé à l'envoi. Sans compression, Valensole pèse 164 Ko.
4. **Forme proposée** : un JSON compact arrondi à 0,5 m, un objet par ligne. Un format
   binaire ne gagne que 11 % et ne se relit pas dans une contribution.
5. **Ce qui pèse** : le relief (29 %) et les maisons (26 %). L'eau compte pour 1 %.
6. **Les lignes entières** : Lyon → Valensole, 7 Mo ; Paris → Valensole, 18 Mo.
7. **Sur le téléphone** : environ 250 Ko au départ, puis 50 Ko toutes les 2 min 24.
8. **La fabrique est rapide** : 10 à 14 secondes par tronçon.
9. **Point faible** : au pas de 10 m, une falaise se déforme (jusqu'à 38 m d'erreur). Il faut
   alors un pas de 5 m, et le tronçon passe de 23 à 52 Ko.

## 2. Méthode

Tout ce qui est chiffré ici a été **mesuré** le 2026-12-26, sauf mention « calculé » ou
« hypothèse ». 1 Ko = 1 000 octets. Le code est dans `explorations/e3-troncon/`.

### Le kilomètre choisi

À l'est du village de Valensole : de (940500, 6308500) à (941500, 6309500) en Lambert-93. Sur
ce kilomètre carré : 17,7 ha de lavande déclarée, 254 bâtiments, une rivière permanente
et des talwegs intermittents. Le carré conseillé par E2, au nord-ouest, n'a pas d'eau.

### La largeur de bande

Les orientations ne la fixent pas. **Choix de l'agent : 2 km**, la base déjà prise par E2,
soit 1 km de paysage de chaque côté de l'abeille. Mesuré aussi : 1 km et 4 km.

### Ce que contient le tronçon

| Couche | Source | Ce qui est écrit |
|---|---|---|
| Relief | RGE ALTI | Une grille d'altitudes |
| Bâti | BD TOPO | Nature, usage, hauteur, contour au sol |
| Eau | BD TOPO | Nature, permanente ou non, largeur, tracé d'amont en aval |
| Cultures | RPG | Code de culture et précision, contour |
| Bois et vergers | BD TOPO et LiDAR HD | Nature, hauteur médiane, nombre d'arbres, contour |
| Haies | BD TOPO et LiDAR HD | Hauteur médiane, nombre d'arbres, tracé |
| Arbres isolés | LiDAR HD | Position et hauteur, un par un |
| Routes et chemins | BD TOPO | Nature, largeur, niveau (pont), tracé |

Aucune couleur, aucun matériau, aucun maillage. L'origine est le coin sud-ouest, x vers
l'est, y vers le nord, en mètres.

**Les arbres isolés** (choix de l'agent) sont les points hauts du modèle de hauteur LiDAR :
plus de 3 m, hors bâtiments, hors bois, hors haies. Dans un bois, le tronçon dit combien
d'arbres et de quelle hauteur ; il ne les liste pas.

### Les contrôles

- Le générateur s'arrête si une couche attendue est vide, si un point sort du tronçon, si le
  binaire relu diffère du JSON, si le relief relu s'écarte de plus de 5 cm, ou si la
  surface des cultures ou du bâti change de plus de 5 %. Les 35 tronçons passent ; seuls
  ceux de Valensole exigent des couches non vides.
- `controle.jpg` est dessinée **depuis le tronçon fini**. Je l'ai comparée à l'œil à la photo
  aérienne IGN du même endroit : bâti, routes, champs, haies et bois se superposent.
- Deux tronçons voisins ont exactement les mêmes altitudes sur leur bord commun (bords est
  et nord testés) : pas de marche dans le relief.

## 3. Les poids

### Par forme et par largeur

Relief au pas de 10 m, pour 1 km de long, en octets.

| Forme | Bande | Brut | gzip | brotli |
|---|---|---|---|---|
| a. JSON lisible, mètres à 2 décimales | 1 km | 237 392 | 66 375 | 52 095 |
| | 2 km | 526 684 | 139 516 | 109 104 |
| | 4 km | 1 019 203 | 265 951 | 205 054 |
| **b. JSON quantifié, 0,5 m** | 1 km | 76 078 | 26 220 | 23 679 |
| | **2 km** | **163 975** | **54 524** | **49 794** |
| | 4 km | 315 464 | 102 155 | 93 720 |
| b. JSON quantifié, 1 m | 1 km | 70 662 | 23 715 | 21 354 |
| | 2 km | 152 453 | 49 129 | 44 803 |
| | 4 km | 293 362 | 91 797 | 84 067 |
| c. Binaire, entiers de 16 bits, 0,5 m | 1 km | 53 740 | 27 155 | 22 735 |
| | 2 km | 115 379 | 56 341 | 48 043 |
| | 4 km | 221 174 | 106 079 | 90 829 |
| d. Binaire, entiers de longueur variable, 0,5 m | 1 km | 29 824 | 22 121 | 20 852 |
| | 2 km | 63 890 | 46 492 | 44 093 |
| | 4 km | 121 863 | 87 902 | 83 211 |

- La forme d n'était pas demandée ; elle montre ce qu'un binaire soigné peut gagner.
- Les formes c et d écrivent les mêmes nombres que b : ce sont des écarts, pas des positions.
- Écrire un objet par ligne dans b ajoute 131 octets une fois compressé.

### Part de chaque couche

Forme b à 0,5 m, chaque couche compressée seule en brotli, en octets. La somme diffère donc
un peu du poids du tronçon entier.

| Bande | Relief | Bâti | Eau | Cultures | Bois et haies | Arbres isolés | Routes |
|---|---|---|---|---|---|---|---|
| 1 km | 7 200 (31 %) | 3 845 (16 %) | 251 (1 %) | 2 129 (9 %) | 4 081 (17 %) | 3 542 (15 %) | 2 418 (10 %) |
| 2 km | 14 189 (29 %) | 12 782 (26 %) | 483 (1 %) | 3 295 (7 %) | 6 888 (14 %) | 6 585 (13 %) | 5 131 (10 %) |
| 4 km | 27 469 (30 %) | 25 492 (27 %) | 1 126 (1 %) | 5 833 (6 %) | 12 207 (13 %) | 10 726 (12 %) | 10 080 (11 %) |

### Le pas du relief

Bande de 2 km. L'erreur est l'écart avec la grille à 5 m, entre deux points en ligne droite.

| Pas | Points | Erreur moyenne | 95 % des points sous | Erreur maximale | 16 bits brut | 16 bits brotli | JSON brotli | Binaire d brotli |
|---|---|---|---|---|---|---|---|---|
| 5 m | 80 601 | référence | référence | référence | 161 202 | 67 778 | 41 413 | 34 037 |
| **10 m** | 20 301 | **0,13 m** | 0,55 m | **2,85 m** | 40 602 | 21 859 | **14 189** | 12 209 |
| 25 m | 3 321 | 0,34 m | 1,16 m | 5,78 m | 6 642 | 4 495 | 3 090 | 3 203 |

- La colonne « 16 bits » contient les altitudes telles quelles ; les deux dernières, les
  écarts entre voisins. **Écrire des écarts gagne un tiers.**
- La colonne « Binaire d » compte aussi l'en-tête du fichier.
- Les bandes de 1 et 4 km donnent les mêmes erreurs, à environ 0,6 m près sur le maximum.
- **En montagne, 10 m ne suffit pas toujours.** Au km 502, au bord d'une falaise qui tombe de
  85 m en 5 m, l'erreur atteint 38 m (moyenne 0,37 m). Elle dépasse 5 m sur 6 des 32
  tronçons de la section 4.

### Ce qui ferait bouger le poids

Sur le tronçon de référence (49 794 octets) :

| Changement | Poids brotli |
|---|---|
| Altitudes à 0,25 m au lieu de 0,1 m | 46 353 |
| Altitudes à 0,5 m | 43 973 |
| Tous les arbres un par un, bois et haies compris (6 322 au lieu de 2 286) | 59 928 |
| Tracés non simplifiés | 53 511 |

Dans une forêt (km 542, 19 871 arbres), lister chaque arbre fait passer le tronçon de 28 à
75 Ko. C'est le seul choix qui rapproche des 100 Ko.

## 4. Les lignes entières

### Les tronçons mesurés

Un tronçon tous les 20 km, 2 km de large, forme b à 0,5 m : 20 entre Paris et Lyon, 12 entre
Lyon et Valensole. La ligne est **droite**, comme dans E2 et E5. Extrait :

| Km depuis Paris | Paysage | Bâtiments | Arbres isolés | Brut | brotli |
|---|---|---|---|---|---|
| 10 | Banlieue de Paris | 1 314 | 3 962 | 185 953 | 52 706 |
| 130 | Très peu bâti (le plus léger) | 19 | 153 | 64 334 | 12 610 |
| 390 | Lyon (le plus lourd) | 2 626 | 3 371 | 273 577 | 82 309 |
| 482 | Bâti dense | 1 308 | 3 523 | 202 179 | 61 206 |
| 502 | Falaises, aucun bâtiment | 0 | 478 | 80 899 | 23 464 |
| 582 | Montagne boisée | 14 | 113 | 109 732 | 31 762 |
| 622 | Plateau, 2 km avant Valensole | 48 | 238 | 75 735 | 19 087 |

Aucun des 32 ne dépasse 100 Ko compressé. Bruts, 11 sur 32 dépassent 100 Ko. Le tableau
complet sort de `generator.py --line`.

### L'extrapolation (calculée)

| Ligne | Longueur | Moyenne par km | brotli | gzip | Brut |
|---|---|---|---|---|---|
| Paris → Lyon | 392 km | 28 Ko (de 13 à 82) | 10,8 Mo | 12,1 Mo | 40,8 Mo |
| Lyon → Valensole | 232 km | 29 Ko (de 16 à 61) | 6,7 Mo | 7,5 Mo | 24,0 Mo |
| **Paris → Valensole** | **624 km** | | **17,5 Mo** | 19,6 Mo | 64,8 Mo |

- **Marge d'erreur** : environ ± 25 % pour Lyon → Valensole et ± 30 % pour Paris → Lyon,
  vu le petit nombre de tronçons et leur dispersion.
- **Légère sous-estimation** : 3 tronçons sur 32 n'ont pas de LiDAR et 2 n'en ont qu'une
  moitié ; leurs arbres manquent. Le centre de Paris (km 0) n'est pas mesuré.
- Un tracé qui suit les vallées sera plus long et plus habité, donc plus lourd.

### Avec des carreaux fixes

Les tronçons mesurés sont alignés sur les axes du Lambert-93, pas sur la ligne. Si le monde
est découpé en carreaux fixes de 1 km × 1 km, une bande oblique de 2 km en touche 3,3 par
kilomètre au lieu de 2. Compter alors **47 Ko par kilomètre** et 29 Mo pour Paris →
Valensole (calculé). Toujours sous 100 Ko.

### Ce que charge le téléphone

**Hypothèse de l'agent** : bande de 2 km, soit 1 km de chaque côté ; le tronçon de l'abeille,
un derrière et trois devant, soit 5 tronçons.

| Moment | Moyenne de la ligne | Autour de Valensole | Pire cas (Lyon) |
|---|---|---|---|
| Au départ, 5 tronçons | 145 Ko | 250 Ko | 410 Ko |
| Ensuite, toutes les 2 min 24 | 29 Ko | 50 Ko | 82 Ko |
| Toute une journée de juin (390 km, E5) | 11 Mo | — | — |

Les deux dernières colonnes supposent 5 tronçons aussi lourds que le plus lourd mesuré à
cet endroit : c'est une estimation haute. Le transport n'est donc pas un problème. Pour comparer, un seul modèle Meshy brut pèse plus
de 4 Mo. L'horizon lointain n'est pas compté : il demande une autre donnée, à part.

## 5. Proposition de forme (choix de l'agent)

Le format précis reviendra au constructeur de la fabrique.

1. **JSON compact, un objet par ligne**, compressé par le serveur à l'envoi. Corriger une
   maison se lit alors comme une ligne changée dans une contribution. Les 11 % du binaire ne
   valent pas un décodeur et un fichier illisible.
2. **Positions au pas de 0,5 m**, comme écart avec le point précédent. Le pas de 1 m
   gagnerait 10 % mais déforme les petites maisons.
3. **Relief au pas de 10 m**, altitudes à 0,1 m, en écarts entre voisins. Le pas est écrit
   dans le tronçon : la fabrique passe à 5 m quand l'erreur dépasse un seuil (5 m, à régler).
4. **Hauteurs et largeurs au pas de 0,5 m** ; 0 veut dire « inconnue ».
5. **Les bois sont décrits, pas énumérés** : contour, nature, hauteur, nombre d'arbres. Le
   moteur les plante toujours de la même façon au même endroit. Un arbre déplacé en atelier
   s'ajoute à la liste des arbres isolés.
6. **Les noms viennent des données** (« Bois », « LAV/001 »), rangés dans une table en tête.
   Le moteur décide seul de l'habillage.
7. **Sources et dates en tête de chaque tronçon**, comme E2 le demande.

Aperçu de `troncon-valensole.json` :

```text
"origin":[940000,6308500], "size":[2000,1000], "xy_step":0.5, "height_step":0.5
"relief":{"step":10,"z_step":0.1,"base":5269,"cols":201,"z":[620,1,1,0,0,…]}
"buildings": [nature, hauteur, [[x, y, dx, dy, dx, dy, …]]]
"water_lines": [nature, persistance, largeur, sens, [[x, y, dx, dy, …]]]
"trees": [dx, dy, hauteur, dx, dy, hauteur, …]
```

Lecture du relief, ligne par ligne depuis le nord-ouest : valeur = écart + voisin de gauche +
voisin du dessus − voisin en diagonale. Un voisin hors de la grille vaut `base`. L'altitude
en mètres est la valeur × `z_step`.

**À trancher par le constructeur** : un tronçon par kilomètre de ligne, ou des carreaux fixes
de 1 km. Je recommande les carreaux : un même endroit donne alors toujours le même fichier,
même si deux lignes s'y croisent.

## 6. Le temps de fabrication

Les orientations demandent à E3 de mesurer le mode rapide. Pour un tronçon de 2 km × 1 km :

- 9 appels, au moins ; 4 secondes de réponse en général, 12 au pire ;
- 1 à 3 secondes de calcul, en Python seul ;
- au rythme poli d'une requête par seconde, **environ 10 à 14 secondes en tout**.

L'abeille met 2 min 24 par kilomètre : la fabrique va au moins dix fois plus vite. Le
départ d'un raccordement n'attendrait donc pas longtemps en vue tunnel.

## 7. Mauvaises surprises

1. **Les falaises** cassent un pas de relief unique (section 3).
2. **La lavande n'est pas violette sur la photo de contrôle** : la photo est prise hors floraison
   ou après la coupe. Les parcelles se vérifient par leur contour, pas par leur couleur.
3. **Un talweg semble remonter** : 455 m de tracé intermittent près du village gagnent
   1,7 m du départ à l'arrivée. Son sens vient de l'attribut IGN, comme E2 le conseille.
   À surveiller avant d'y animer de l'eau.
4. **Les haies existent deux fois** dans la BD TOPO : en lignes (`haie`) et en surfaces
   (`zone_de_vegetation`, nature « Haie »). Le générateur garde les lignes, sauf dans un bois.
5. **La colonne de géométrie change de nom** : `geometrie` dans la BD TOPO, `geom` dans le
   RPG. L'appel `INTERSECTS` d'E2 échoue sur le RPG sans ce changement.
6. **Le relief dépend très légèrement de l'emprise demandée** : la même zone, demandée en 2 km
   puis en 4 km de large, diffère d'au plus 39 cm sur de très rares points. Toujours
   demander les mêmes carreaux.
7. **Les trous du LiDAR HD** annoncés par E2 se confirment : sans lui, ni arbres isolés, ni
   hauteur des bois entre les km 205 et 261. Il y faudra une autre source.

## 8. Non vérifié

- **Le nombre d'arbres** : le repérage est simple. Un grand arbre peut compter double, une
  forêt serrée est sous-comptée, un poteau ou un mobil-home peut passer pour un arbre.
- **Le calage** : l'image a été comparée à la photo à l'œil, sans mesure d'écart.
- **La continuité des objets entre deux tronçons** : testée pour le relief seulement. Un bois ou
  un champ à cheval est coupé en deux ; une maison appartient à un seul tronçon.
- **Le téléphone** : ni le temps de lecture du JSON, ni la mémoire, ni la fluidité.
- **L'erreur par rapport au vrai sol** : la référence est la grille à 5 m. Ce qui se
  passe entre deux de ses points est ignoré.
- **CoSIA et BD Forêt** ne sont pas dans ce tronçon : jardins, sol nu et essences manquent
  et ajouteraient un peu de poids.
- **Les dates** des sources sont celles d'E2 pour Valensole. Pour les 32 tronçons de la
  ligne, elles seraient à relire département par département.
- **Le tracé réel** de l'hyperloop, donc les totaux par ligne.

## 9. Questions pour OshOEz

1. **La largeur** : 2 km suffisent-ils, avec un horizon lointain simplifié au-delà ? Je
   recommande oui. À 4 km, Valensole pèse 94 Ko.
2. **Les arbres des bois** : acceptes-tu qu'ils soient plantés par le moteur, au bon nombre et à
   la bonne hauteur, mais pas à leur place exacte ? Je recommande oui : personne ne verra la
   différence en forêt, et les arbres isolés, eux, restent à leur vraie place.
3. **Les arbres isolés par LiDAR** : je les propose à la place de la carte CoSIA (question 2
   d'E2), car on obtient aussi leur hauteur. D'accord là où le LiDAR existe ?

## 10. Sources et mention à coller

Services et fiches : voir `docs/explorations/e2-donnees-ign.md`, sections 5 et 12. Données
téléchargées le 2026-12-26. À placer à côté du tronçon, comme dans
`explorations/e3-troncon/SOURCES.md` :

```text
Tronçon Hyperbzz, CC BY 4.0. Données dérivées et simplifiées à partir de :
- BD TOPO®, IGN, édition du 2026-09-15 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_BD-TOPO
- RGE ALTI®, IGN, édition du 2024-02-02 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RGE-ALTI
- MNH LiDAR HD, IGN, édition du 2025-04-02 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_MNH-LIDAR-HD
- RPG 2025, ASP et IGN, publié le 2026-09-29 — https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_RPG
Licence Ouverte / Open Licence 2.0 (Etalab). L'IGN et l'ASP ne cautionnent pas ce projet.
```
