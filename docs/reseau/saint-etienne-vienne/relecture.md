# Relecture de `saint-etienne-vienne`

**Verdict : à corriger**, pour deux défauts importants : la route finit par un demi-tour à Vienne, et l'abeille vole dans les arbres au crêt du Maure sans que
le rapport le dise. Aucun défaut critique. Le choix du Pilat, les lieux, les carreaux et le budget sont bons. Relu sur `8f6f71e`, le 2026-12-28.

## Critique

Aucun.

## Important

1. **La route arrive à Vienne à contresens de la suite du voyage** (km 61 à 62,1). Elle finit au cap 32 degrés, vers le nord-est. `lyon-valensole` repart du même
   nœud au cap 206 : un demi-tour de 174 degrés. De plus, le dernier kilomètre longe cette ligne à l'envers : 143 m d'écart au km 61, 44 m au km 61,5,
   25 m au km 61,9. La joueuse ou le joueur survole Saint-Maurice et le temple, se retourne, et refait le même kilomètre. Le rapport dit seulement que la route
   évite « de refaire la descente de `lyon-valensole` » ; il ne donne ni le demi-tour ni le kilomètre doublé.
   - Remède proposé : après le bas de la Vézérance, remonter la rive droite par Sainte-Colombe (la tour des Valois) et Saint-Romain-en-Gal (le musée
     gallo-romain), puis passer le Rhône au pont de Lattre de Tassigny. On arrive alors au nœud par le nord-ouest, vers le cap 140, soit un virage
     d'environ 65 degrés. Estimation au crayon : 61,7 km, 1,57 fois le vol d'oiseau. La part des fils (63 %) reste à recontrôler.
   - Si le tracé est gardé, le rapport doit dire le demi-tour, avec ces mesures et la raison.
2. **L'abeille vole dans les arbres au crêt du Maure, et le rapport ne le dit pas** (km 14,79 à 14,87, puis km 15,02 à 15,17). Elle passe jusqu'à 4 m, puis 7 m sous
   la hauteur que le carreau donne au bois (27 m au km 15,1, pour un vol à 20 m du sol). La capture du traceur au km 14,7 le montre : des houppiers plus hauts
   qu'elle, droit devant. Le rapport dit que les vingt-quatre images ont toutes été regardées, et sa liste de défauts omet celui-ci, sur un lieu déclaré.
   - Cause : le vol suit la hauteur mesurée sous la ligne, le moteur plante partout la hauteur médiane du bois. Ce n'est pas propre à la route : par la même
     mesure, 320 m sur 62 km ici, 930 m sur 318 km pour `lyon-valensole`, 140 m sur 157 km pour `paris-sens`.
   - Remède : écarter le tracé de ces deux bouts de bois si quelques dizaines de mètres suffisent ; sinon l'écrire au rapport, avec les kilomètres, comme un
     défaut de la fabrique ou du moteur à trancher. Une troisième place, km 44,92 à 44,98, ne manque que de 2 m.

## Mineur

1. **« Le plus fort tourne maintenant de 28 degrés »** est l'angle entre deux segments du tracé. Sur la ligne, le cap tourne de 55 degrés en 100 m et de
   113 degrés en 300 m, au km 41,1, devant la chartreuse. Six points dépassent 30 degrés en 100 m : km 11, 21,8, 21,9, 41,1, 41,2 et 42,2. `lyon-valensole` et
   `paris-sens` n'en ont aucun. Acceptable à 25 km/h, mais à dire.
2. **« Le Rhône, traversé de biais vers l'amont »** (feuille de route, km 60,3 à 61,3) est inexact. Le fleuve est passé en travers et un peu vers l'aval (cap 153 au
   km 60,3, 111 au km 60,6) ; la ligne ne remonte qu'ensuite, au-dessus des quartiers sud. De même, « on y arrive par l'ouest » : le dernier
   kilomètre vient du sud.
3. **La Pyramide de Vienne n'est pas citée**, alors que la route la passe à 138 m, au km 60,9. L'IGN a l'objet (un monument et un vestige archéologique sans nom,
   au quartier « la Pyramide ») : il ne peut pas compter comme lieu, mais la feuille de route peut le dire, comme pour le château de Rochetaillée.
4. **Le crêt de l'Œillon n'est pas mentionné.** Il est à 800 m de la ligne, au km 24,7. C'est le grand belvédère du Pilat sur le Rhône. Y passer
   coûterait de la longueur, qui est déjà à 1,58 : le rapport devrait dire qu'il est laissé, comme il le dit du Saut du Gier (1,4 km de la ligne, km 21,8).
5. **Du km 47,4 au km 54,9, le tracé est pauvre** : 1,06 fois la distance entre ses deux bouts, sept kilomètres sans lieu, une droite de 1 950 m pour 2 000 permis. Le
   rapport le dit. C'est le seul passage qui ressemble à une règle posée sur la carte.

Les défauts du moteur et de la fabrique que le rapport signale sont réels et bien décrits, et la route n'a pas le droit de les corriger : l'eau en pente du Gouffre
d'Enfer (km 8,9 à 9,5), les arbres dans l'eau (659 sur 144 026, recompté), les rubans clairs (km 9,1 et 30,5), le barrage en dents de scie (km 10,8). Le premier est laid, au plus beau lieu du
Furan : à trancher en priorité par l'agent principal.

## Ce qui a été vérifié

**Le contrôle.** `make.py trace` relancé : mêmes nombres que le rapport (62,1 km, 1,58, 1 950 m, 63 %, 5,8 % de ville, 32 lieux en 27 endroits, 7 km au plus). Les
50 tests de `line`, `referentiel` et `tile` passent.

**Le tracé**, regardé en trois morceaux sur la carte de l'IGN. Ce n'est pas une règle posée sur la carte : la gorge du Furan, l'arête du Pilat, le Dorlay, la Mornante et
le Couzon se lisent bien, et l'idée des deux mers est juste. Rapport de la longueur à la distance entre les bouts : 1,38 du km 5 au km 11, 1,45 du km 31,6 au km 41, mais 1,07 du
km 44 au km 54. À moins de 5 km, tous les lieux nommés de l'IGN ont été listés : les seuls beaux lieux laissés sont ceux cités plus haut et le théâtre antique de Vienne,
à 331 m de l'arrivée.

**Dix lieux tirés au hasard** : la Grand'Église, Notre-Dame de Saint-Étienne, l'église de Rochetaillée, le crêt du Maure, l'église du Bessat, la croix de Chaubouret, le barrage du
Dorlay, la croix de Montvieux, le crêt de la Magdeleine, la Peaume. Noms, natures, distances et kilomètres sont ceux de l'IGN, et ce qu'en dit la feuille de route tient sur la
carte. Les deux églises sans nom dans l'IGN sont bien signalées. Le Furan est bien sous terre au km 2,3 et à l'air libre au km 3,7.

**Le vol**, recalculé tous les 5 m sur les carreaux : aucun trou, aucune marche, pente de 15 % au plus, 2 174 m de montée, 41 m de hauteur médiane. Aucun arbre isolé ni bâtiment touché ;
seuls les bois du défaut 2. La grande descente est confirmée : plus de 60 m du sol du km 24,4 au km 29, 272 m au plus haut.

**Les images** : les six du dossier, et six autres du traceur (km 0,4, 14,7, 24,3, 46,5 et deux au km 61,1). Aucun trou, aucun bâtiment flottant.

**Le budget**, recompté du km 5 au km 10, du km 27 au km 29 et du km 57 au km 62,1, au pas de 100 m : 0 vue au-dessus. Au plus 417 881 triangles (km 59,5) et 138 appels
(km 6), exactement les nombres du rapport.

**Le diff** : que des ajouts, tous dans `referentiel/lignes/saint-etienne-vienne/`, `docs/reseau/saint-etienne-vienne/`, `referentiel/carreaux/` et `referentiel/lointain/`. Aucun
conflit avec `dev`. Aucun nom de personne vivante, aucun chemin personnel. Les sources, leurs éditions et leurs dates sont dites. Les documents pèsent 1,3 Mo.

## Ce qui n'est pas vérifié

- La route n'a pas été volée, ni sur un ordinateur ni sur un téléphone ; aucune capture nouvelle n'a été prise.
- Le budget hors des douze kilomètres recomptés : les nombres du traceur, relus dans son journal.
- L'arrivée par le pont de Lattre de Tassigny : une estimation de longueur et de cap, pas un tracé passé au contrôle.
- Les dates des sources n'ont pas été comparées une à une aux 202 carreaux.
- La mesure des bois compare le vol à la hauteur médiane du carreau. Le moteur la fait varier de 0,75 à 1,15 : des arbres peuvent dépasser un peu ailleurs.
- `check.mjs` n'a pas été relancé ; le journal du traceur le dit vert.

**À corriger.**
