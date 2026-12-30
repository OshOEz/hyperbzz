# C3 : raccorder deux lignes à un nœud

Mission R3 du [plan de la collection](../superpowers/plans/2026-12-28-collection-abeilles.md), faite le 2026-12-28. Aucun code du jeu n'a changé. Les choix ci-dessous sont des **choix de l'agent**.

## 1. La réponse

**Un raccord de longueur fixe ne convient pas, et 500 m non plus. On remonte la ligne la plus basse, jamais l'inverse, avec la pente de la fabrique : 15 %.** La longueur en découle : l'écart divisé par 0,15, soit 90 m pour 13 m, 330 m pour 50 m, 670 m pour 100 m.

### La règle, pour `joinLines`

`N` est le mètre du nœud dans le trajet, `d` la distance à `N` le long du trajet.

1. **Le point d'entrée.** `from` est le point de la ligne rejointe le plus proche du nœud, **sauf si un village est à moins de 100 m : alors `from` est le `s` du village**. Il faut moins de 10 m entre ce point et la fin de la ligne qui arrive ; sinon, refus.
2. **Un seul point au nœud.** Le dernier point de la ligne qui arrive est remplacé par `pointAt(ligne rejointe, from)`. Deux points au même `s` sont interdits.
3. **L'altitude.** `zN` est la plus haute des deux altitudes au nœud. Puis, pour chaque point des deux lignes : `z = max(z, zN − 0,15 × d)`.
4. **Le cap.** Prendre le premier point à 100 m ou plus de `N`, de chaque côté. Entre ces deux points, le cap va de l'un à l'autre en proportion des mètres, par le plus court chemin. Les positions ne bougent pas. **Si une halte est au nœud, le cap a fini de tourner 200 m avant elle** (2026-12-29, choix de l'agent) : elle garde le cap de sa propre ligne, donc sa gare, son auberge et la vue assise vers le village.
5. **Le virage permis : 60° au plus** entre la direction d'arrivée et la direction de départ, chacune prise entre le nœud et ces mêmes points. Au-delà, l'essai de `trajets.json` refuse, et c'est le tracé qui se corrige (section 3).
6. **Les mètres** sont arrondis à 0,1, partout par la même fonction : le jeu compare `village.s` et `line.length` avec `===`.

**Un trajet peut aussi partir en cours de ligne** (2026-12-29, Nîmes et Aix-en-Provence) : `from` de sa première partie est alors le mètre exact d'un village, sinon le trajet est refusé, car l'abeille partirait sans auberge ;
la ligne est coupée là, rien de ce qui est avant ne compte, et tous les mètres repartent de 0.

**Pourquoi la hauteur de sécurité tient toujours** : aucun point ne descend. **Pourquoi la pente tient toujours** : chaque ligne est déjà sous 15 %, la rampe aussi, et le maximum des deux aussi.

### Par nœud

| Nœud | `from` sur `lyon-valensole` | Altitude, et hauteur sur le sol | Pente avant / après | Cap de départ (nord vrai) | Écart d'altitude attendu | Virage attendu |
|---|---|---|---|---|---|---|
| **Manosque** | **301 600**, le village, à 9,7 m du nœud (point le plus proche : 301 609,0, à 3,8 m) | 409,3 m ; 24 m | 0 % / 0 % | 55° | **Moins de 1 m** en venant du sud-ouest ; 15 m au pire | Environ 15° depuis Aix |
| **Avignon** | 204 783,1, à 0 m | 50,6 m ; 20 m | − 1 % / + 4 % | 155° | **9 à 11 m** en venant de l'ouest ; la ligne qui arrive est la plus basse | **Environ 85° depuis Nîmes : trop** |
| **Vienne** | 26 085,9, à 3,8 m | 206,1 m ; 39 m | − 15 % / − 8 % | 206° | **11 m** en venant de l'ouest ; la ligne qui arrive est la plus basse ; 29 m au pire | **Environ 130° depuis Saint-Étienne : trop** |
| **Lyon** | 0, à 0 m | 198,7 m ; 31 m | départ / + 1 % | 170° | **2 à 5 m** depuis Mâcon ; **5 à 29 m** depuis Roanne | Environ 10° et 50° |
| **Sisteron** | **Sur aucune ligne présente** : la plus proche passe à 39 km | Sol du pont : 460 m | — | — | Estimé : le plus souvent moins de 17 m, 30 m au pire | Environ 5° depuis Grenoble, 20° depuis Gap |
| **Paris**, le seul vrai raccord | `paris-sens`, 0, à 0 m | 72,2 m à l'arrivée, 58,9 m au départ ; sol à 35 m | 0 % / 0 % | 101° à l'arrivée, 166° au départ | **13,3 m, mesuré** | **66°, mesuré** ; aucun des 36 trajets n'y passe |

**Depuis le tracé 2 de `lyon-valensole` (2026-12-29), les `from` ont changé** ; le tableau ci-dessus décrit le tracé 1. Lyon : 0, les deux lignes du nord finissent au nouveau départ. Vienne : 26 085,9. Avignon : 206 045,5. Manosque : 301 220, la halte, où
`marseille-manosque` finit maintenant (choix de l'agent).

Paris est mesuré entre deux vraies lignes. **Ailleurs, l'altitude de la ligne qui arrive est calculée** : la formule de la fabrique, sur le vrai sol, pour des arrivées droites tous les 15°. Le virage est estimé à vol d'oiseau entre villes : un vrai tracé suit une vallée et arrive autrement.

## 2. Ce que cela corrige dans le plan

1. **`"from": 281000` dans l'exemple de `trajets.json` est Mirabeau, pas Manosque.** Le bon nombre est `301600`.
2. **À Manosque, prendre le point le plus proche ferait perdre le village** : il est 9 m avant. D'où l'exception de la règle 1.
3. **À Avignon et à Vienne, le village est avant le nœud, donc perdu** pour qui rejoint la ligne : Entraigues est 1 183 m avant, Vienne 1 086 m avant. La halte suivante est à 19,2 km (Cavaillon) et à 18,0 km (Roussillon).
   Rien à déplacer sur `lyon-valensole`, déjà jouée : la ligne qui arrive pose sa propre dernière halte avant le nœud.

## 3. Le cap : à dire aux traceurs maintenant

Le moteur ne casse pas sur un virage serré, mais il ment :

- `pointAt` interpole le cap entre deux points, alors que la position suit des segments droits. **Au nœud, l'abeille vole de travers d'environ la moitié du virage**, sur une centaine de mètres.
- `poseAt` lit le cap 20 m devant et 20 m derrière, et borne l'inclinaison à 0,8 radian. Au-delà de 90° environ, l'inclinaison et la courbure du tunnel ne suivent plus.
- La caméra suit bien : moins de 4° de retard à 25 km/h. L'abeille ne quitte jamais sa place à l'écran.

| À 25 km/h | Virage | Rotation | Inclinaison | Vol de travers |
|---|---|---|---|---|
| Le pire de l'existant (`chartres-paris`, km 0,1) | 42° | 2,3 °/s | 0,60 | 21° |
| Règle 4 à Paris | 66° | 1,8 °/s | 0,48 | 35° |
| Règle 4, arrivée droite à Avignon, cap 76° | 78° | 2,5 °/s | 0,66 | 42° |
| Règle 4, arrivée droite à Vienne, cap 76° | 130° | 4,2 °/s | 0,80, à la borne | 62° |
| Sans la règle 4, dernier intervalle de 9 m | 66° | **47 °/s** | 0,80, à la borne | 61° |

La dernière ligne est le vrai danger : l'intervalle avant le nœud vaut le reste de la longueur, de 1 à 100 m. À Paris il fait 46 m ; à Vienne, l'intervalle d'après en fait 14.

**Arrondir l'angle dans `joinLines` n'est pas sûr** : à 30° par 100 m, l'arc passe à 30 m du nœud pour 60°, et à 79 m pour 90°. La fabrique n'a contrôlé que 10 m de chaque côté.
Le virage se prend donc dans le tracé : **finir la ligne à moins de 30° du cap de départ du tableau**, la règle que les tracés suivent déjà entre leurs points. À faire savoir pour `montpellier-avignon` (155°) et `saint-etienne-vienne` (206°) avant leur fabrication.

## 4. De part et d'autre du nœud

| Quoi | Règle |
|---|---|
| **Le sol** | Prendre l'union des `carreaux.json` des lignes du trajet, entières. Un carreau est un fichier partagé : à Paris, les 8 carreaux et les 46 carrés lointains communs ont la même version. Avec une seule ligne, 3 à 6 des 17 carreaux présents à portée de vue manqueraient |
| **Les objets** (`emplacements.json`) | Garder `s ≤ N` de la première, `s ≥ from` de la seconde, puis sauter ceux qui sont à moins de 200 m du dernier gardé. À Paris : 73 m entre les deux, donc un objet sauté |
| **Les communes** | Garder `s ≥ from`. Celle que l'on survole au nœud est déjà ouverte par la première ligne : ne pas la répéter. Si ce n'est pas la même, l'ajouter à `s = N` |
| **Eau, relief, bâtiments** | Garder `s ≥ from`. Des bâtiments sont décrits par les deux lignes (23 des 43 premiers après le nœud de Paris), sans clé pour les reconnaître : les laisser, une feuille d'étape espace ses moments |
| **Les villages** | Garder `s ≥ from`. Si la première ligne en a un à sa fin et la seconde un à `from`, garder celui de la seconde |

**Deux pièges hors de `joinLines`**, pour la tâche 3.5 :

- `moteur/src/scene/blocked.ts` compte ses mètres le long de `lyon-valensole` : sur un autre trajet, `clearAt` déplacerait une auberge de fortune au mauvais endroit.
- `scene.ts` lit `carreaux.json` dans le dossier `line.id` : un trajet n'a pas de dossier.

## 5. Ce qui est mesuré, et comment le refaire

**D'où vient l'altitude aux extrémités.** `flight_profile` (`fabrique/line.py`) prend le plus haut obstacle sur 20 m de large et 160 m de part et d'autre, limite la pente à 15 %, lisse sur 60 m de part et d'autre, ajoute 5,5 m. Au premier et au dernier point, elle ne voit qu'un côté : le sien.
Deux lignes au même nœud diffèrent donc de ce que l'une voit et pas l'autre. **Il n'y a pas de maximum fixe** : un obstacle plus haut de `H` mètres, à `D` mètres du nœud, compte pour environ `H − 0,15 × (D − 160)`.

**La longueur du raccord.** Chaque point des trois lignes pris comme nœud, dans les deux sens : 11 594 cas. Part des endroits où un raccord qui remonte la ligne basse **en proportion, sur une longueur fixe,** dépasse 15 % :

| Écart | 250 m | 500 m | 1 000 m | 2 000 m | La règle : longueur médiane, 95 % sous |
|---|---|---|---|---|---|
| 13 m | 5,5 % | 5,1 % | 5,9 % | 7,4 % | **0 %** : 100 m, 200 m |
| 50 m | 95,5 % | 30,0 % | 17,2 % | 16,3 % | **0 %** : 400 m, 500 m |
| 100 m | 100 % | 99,3 % | 49,7 % | 29,7 % | **0 %** : 700 m, 900 m |

Allonger ne suffit pas : la rampe s'ajoute à une pente qui est parfois déjà de 15 %.

**La hauteur de sécurité.** Le raccord de Paris, plus 24 arrivées droites à chacun des quatre autres nœuds, relus tous les 10 m sur 20 m de large, avec le relief et la canopée de l'IGN :

| Méthode | Air le plus faible | Pente la plus forte |
|---|---|---|
| **La règle**, 97 raccords | **5,49 m** (la fabrique tolère 5,49) | 15,0 % |
| Se rejoindre à mi-hauteur sur 500 m | **0,38 m à Paris** | 17,9 % |
| Se rejoindre à mi-hauteur sur 1 000 m | **Sous les toits** : − 0,40 m à Paris, − 2,68 m à Vienne | 16,4 % |

La paroi du tunnel descend 3,75 m sous l'abeille : à mi-hauteur, elle traverserait les toits.

**Pour refaire :** dans Python, `resample`, `surface` et `flight_heights` de `fabrique/line.py`, sur dix points espacés de 100 m finissant au nœud ; 58 carrés de 1 km à demander à l'IGN, relief et canopée, avec `fabrique.ign.RAW` vers un dossier de travail.
Pour le cap, `poseAt` et `follow` de `moteur/src/camera.ts`, à 60 images par seconde. Les scripts d'essai ne sont pas dans le dépôt. Contrôle de la méthode : l'arrivée droite calculée à Paris au cap 105° donne 72,3 m, la vraie ligne 72,2 m.

## 6. Ce qui n'est pas vérifié

- **Aucun raccord utile n'existe encore.** Les branches du dépôt n'ont que `lyon-valensole`, `chartres-paris` et `paris-sens` : Manosque, Avignon, Vienne, Lyon et Sisteron sont à remesurer dès que leurs lignes arrivent.
- **Rien n'a été regardé à l'écran.** La limite de 60° vient des chiffres ; le vol de travers de 30° qu'elle permet dépasse celui d'aujourd'hui (21°).
- **La cassure de pente** peut être plus forte qu'aujourd'hui : à Vienne, + 11 % puis − 15 %, soit 0,26, contre 0,19 au pire sur les trois lignes.
- **La gare du village de Manosque** : le cap y change un peu avec la ligne qui arrive, donc la place du quai et de l'auberge. `station.test.ts` est à rejouer sur chaque trajet, pour tout village à moins de 200 m d'un nœud.
- La visibilité des objets depuis une ligne remontée, et le budget de rendu aux nœuds.
