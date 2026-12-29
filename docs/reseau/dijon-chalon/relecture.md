# Relecture de `dijon-chalon`

**Verdict : approuvée.** Aucun défaut critique ni important. Six mineurs, dont quatre se corrigent dans les documents, sans toucher à la ligne ni aux carreaux.
Relu sur `cdd40f9f`, le 2026-12-29.

## Critique

Aucun.

## Important

Aucun.

## Mineur

1. **Le confluent du Doubs est au km 73,2, pas au km 73,5** (feuille de route, tronçons, lieux et villages ; rapport, gares). C'est là que finit le Doubs dans la BD TOPO, à 24 m de la ligne. Deux phrases sont
   donc fausses :
   - `km-073.jpg`, prise au km 73,4, montre la Saône 200 m **après** le confluent, et non « juste avant » ;
   - le village de `besancon-chalon` n'est pas « 1 km plus loin » : il est en face du km 73,0, à 162 m de notre ligne, donc à environ 200 m du confluent.
2. **Quatre cheminées à Larrey, et non deux** (km 3,50 à 3,54). La BD TOPO en a quatre, à 41, 46, 49 et 53 m du tracé, d'après le relevé du traceur lui-même. À corriger dans le
   rapport et dans `sources.md`. Rien ne change pour le vol.
3. **De beaux lieux survolés de près ne sont cités nulle part.** L'IGN les nomme tous, avec une nature permise :
   - Notre-Dame de Dijon, à 159 m du départ : l'une des grandes églises de la ville ;
   - Saint-Philibert de Dijon, à 134 m (km 0,6), et la Cité de la gastronomie et du vin, à 226 m (km 1,3), qui va avec l'idée de la route ;
   - la tour du Doyenné, à 190 m de l'arrivée, sur l'île Saint-Laurent à Chalon.

   Le confluent de la Dheune (km 74,6, à 47 m) mérite aussi une phrase : la rivière suivie au km 62 y retrouve l'abeille. Aucun tracé à changer.
4. **La feuille de route ne dit pas que le sud de la Côte de Beaune est laissé** : Pommard est à 3,3 km de la ligne au km 44,8, puis viennent Volnay et Meursault. Pour une route du vin, c'est le
   renoncement le plus visible, avec Cîteaux. La raison est bonne et vaut d'être écrite : un coteau n'est pas un fil, et la part des fils n'est qu'à 61 % pour 60.
5. **La cime du km 40,2 est traversée, pas « effleurée »** (km 40,18 à 40,22, à Chorey). Remesuré : 2,7 m au-dessus du vol au pire, sur 18 m, dans un couloir de 3 m de chaque côté de la ligne. C'est
   le seul endroit de la route. Le rapport le dit avec la bonne mesure ; seul le mot est faible. D'accord pour ne pas redessiner.
6. **La fin est longue** : 16 km sans lieu, du km 81 au km 97, à 5 ou 6 m de l'eau, dont 6,7 km sans emplacement d'objet. La limite (30 km) est tenue et le fleuve tourne assez (1,06 à 1,22 fois la
   ligne droite, par tranches de 5 km) : ce n'est pas une règle. Il n'y a rien à moins de 300 m que la route aurait manqué ; l'église d'Allériot est à 618 m, le parc de la Prairie Saint-Nicolas à 627 m.

## À trancher par l'agent principal

- **24,2 km sont les mêmes que ceux de `besancon-chalon`**, du km 73,0 au km 98 : les deux lignes y sont à moins de 150 m l'une de l'autre. C'est un quart de cette route. Le rapport le dit comme un
  doute, sans la mesure. Aucune règle ne l'interdit et les carreaux sont partagés ; mais on descendra deux fois la même Saône.
- **Le ruban clair en éclats au milieu du fleuve** se voit sur les images des km 68,8, 73,4, 80,9 et 96,9, pas sur celle du km 88. C'est un défaut du moteur, qui pèse ici sur 30 km : à corriger d'abord pour
  cette route.
- **Les vignes sont une étendue verte sans rangs** (km 13,4, 19,6 et 38,7). C'est l'idée même de la première moitié. Hors de ce qu'une route peut modifier.

## Ce qui a été vérifié

**Le contrôle.** `make.py trace` relancé : mêmes nombres que le rapport (98,0 km ; 1,59 ; 1 650 m tout droit ; 61 % de fils, 56 % avec les villes ; 13,1 % de ville ; 42 lieux en 37 endroits ; 16,0 km au plus).
Rien n'est reproché.

**Les nœuds.** `raccords.py` : 10 degrés à Dijon (244 puis 235), 18 degrés à Chalon (251 puis 232). Tous deux sous 30 degrés, et le rapport les dit.

**Le tracé**, regardé en quatre morceaux sur la carte de l'IGN, puis de près à Combertault, à Verdun et à Verjux. Ce n'est pas une règle posée sur la carte : la ligne tient le pied de la Côte
entre les vignes et les bois, fait le crochet de Gilly par la Vouge, puis suit la Bouzaise et la Saône au plus près. Les passages les plus tendus sont ceux de la Côte, du km 5 au km 10 et du km 25 au km 35 : 1,04 à
1,05 fois la distance entre leurs bouts, avec un village ou un château tous les 1 à 3 km. À moins de 5 km, les beaux lieux laissés sont le lac Kir (2,0 km), le château de Savigny (3,2 km), Pommard (3,3 km) et la butte de Vergy (4,9 km).

**Dix lieux tirés au hasard** : le mont Bernizet, le parc de Larrey, Saint-Blaise de Comblanchien, le monument Boucicaut, l'église du nord de Nuits, les pressoirs de Chenôve, la Cité des Climats, le pont de Bourgogne,
Notre-Dame-du-Chemin, le château de Corton. Noms, natures, kilomètres et distances sont ceux de l'IGN, et ce qu'en dit la feuille de route tient. L'église de Nuits est sans nom dans l'IGN : son nom
la décrit sans rien inventer.

**Le vol**, recalculé tous les 2 m sur les carreaux, avec les arbres tels que le moteur les plante, à 3 m de chaque côté : aucun trou, aucun toit touché, une seule cime (mineur 5). Ailleurs, la marge ne descend sous 2 m
qu'aux km 11,05 (0,9 m, parc Noisot) et 63,4 (1,6 m, la Dheune). Pente de 15 % au plus, 939 m de montée, aucune marche. Les virages sont ceux du rapport : 37,5 degrés en 100 m au km 62,4 et 35,6 au km 55,2. Sur 300 m, le cap tourne
de 80 degrés au km 50,8 et de 73 au km 0,9.

**Les images** : les six du dossier et huit autres du traceur (km 3,4, 11,3, 13,4, 38,7, 62,4, 68,8, 80,9 et 88). Aucun trou, aucun bâtiment flottant, aucun arbre en pleine eau. Les arbres au bord de l'eau et le ruban clair sont ceux que
le rapport décrit.

**Le budget**, recompté du km 0 au km 6, du km 14,8 au km 15,6 et du km 43 au km 47, au pas de 100 m : 0 vue au-dessus. Au plus 337 539 triangles (km 0,5) et 127 appels (km 44,4), exactement les nombres du rapport.

**Les gares et les villages.** `--controle` : « 5 villages, every check holds », avec la seule note des 835 m à Dijon, que le rapport dit. Les cinq vues de dessus regardées : la place en demi-lune de Dijon, le bord du
coteau à Chambolle, les toits de Beaune, le bosquet de Bragny et sa passerelle de 26 m, la Saône à Verjux ; aucun plancher mal posé. Les communes sont vraies. Les noms sont uniques dans tous les arbres du réseau, sans nom de personne ni de marque ; le
dernier est bien celui du premier village de `chalon-lyon`. Cinq sortes différentes, jamais deux de suite, et le raccord avec `chalon-lyon` tient (`barge`, puis `stilts`).

**Le diff** : 413 fichiers, que des ajouts, tous dans `referentiel/lignes/dijon-chalon/`, `docs/reseau/dijon-chalon/`, `referentiel/carreaux/` (322) et `referentiel/lointain/` (72). Aucun conflit avec `dev`. Aucun nom de
personne vivante, aucun chemin personnel, aucun nom de machine. Les sources, éditions et dates de `sources.md` ont été recomptées dans les 322 carreaux : tout est juste. Les 112 carreaux que trois routes voisines ont aussi faits sont
identiques, octet pour octet. Les documents pèsent 1,2 Mo.

## Ce qui n'est pas vérifié

- La route n'a pas été volée, ni sur un ordinateur ni sur un téléphone ; aucune capture nouvelle n'a été prise. Le dernier kilomètre et les villages n'ont pas été vus dans le jeu.
- Le budget hors des onze kilomètres recomptés : les nombres du traceur, relus dans son journal.
- Les dates du relief lointain n'ont pas été recomptées.
- L'existence d'un lieu réel qui porterait le nom d'un village n'a pas été cherchée.
- `check.mjs` n'a pas été relancé ; le journal du traceur le dit vert.

**Approuvée.**
