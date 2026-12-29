# Relecture de `besancon-chalon`

**Approuvée.** Aucun défaut critique, aucun important, sept mineurs. Le premier est un nom de village faux : il se corrige dans deux fichiers, sans rien refabriquer.
Les mesures du rapport se retrouvent toutes.

## Les défauts

**Critiques** : aucun. **Importants** : aucun.

**Mineurs** :

1. **« Église de Sermesse », km 127,9 : c'est celle de Saunières.** L'IGN ne lui donne pas de nom ; son emplacement, 173 m à droite de la ligne, est dans la commune de
   Saunières, sur la rive en face de Sermesse. L'objet et la distance sont justes, le nom est faux. À corriger dans `fils.json` et dans la feuille de route, avec la description
   (« Le village entre deux méandres »).
2. **Passages hauts, à plus de 60 m du sol** : 2,6 km en cinq fois. Km 1,42 à 1,76 (76 m), 2,42 à 3,17 (118 m), 9,85 à 9,96 (68 m), 29,10 à 29,91 (122 m) et 30,30 à 30,91
   (102 m). Tous viennent de la pente limitée à 15 %, avant ou après une hauteur. Le rapport dit les deux plus hauts et la crête du km 30 ; il ne dit ni le premier ni le troisième.
3. **La crête du km 30** monte de 150 m et redescend aussitôt, à la pente limite des deux côtés. C'est bien le relief : une crête large, ni grue ni antenne. À juger en volant ; le passage plus bas que
   propose le rapport demanderait de refaire la ligne.
4. **Virages** : neuf atteignent 30 degrés d'un point au suivant, à 100 m. Les plus forts : 46 au km 16,7, après 38 au km 16,6, dans le S de Torpes ; 40 aux km 39,9 et 57,5 ;
   35 aux km 39,8 et 46,6. Le rapport n'en parle pas. À regarder en vol.
5. **La forêt de Chaux** : 9,3 km sans aucun emplacement d'objet, du km 58,6 au km 67,9. Dit dans le rapport, retrouvé. Le trou suivant ne fait que 3,6 km. Au km 63,5, l'image ne montre que des cimes jusqu'à l'horizon.
6. **Lieux manqués, à dire comme choix de l'agent** : le sanctuaire Notre-Dame du mont Roland, sur sa colline, à 4,0 km du km 71,1, au-dessus de Dole ; l'église Saint-Marcel, à 1,6 km du km 157, avant
   Chalon. Le premier demande environ 8 km de détour et il n'en reste que 4,5 avant la limite de 1,6 : le laisser est juste. Le second y tiendrait. Le rapport ne nomme ni l'un ni l'autre.
7. **Pierre-de-Bresse, km 110** : le village le moins net. Sous l'auberge et les sept maisons, il y a 3,6 à 6,2 m de vide : la plupart débordent des toits. Le contrôle l'accepte et le rapport le dit.

**Défauts du moteur, hors de la route**, vus aussi sur mes images et déjà dits dans le rapport : les rubans clairs sur l'eau (km 83,2, 99,8, 133,3 et 157,5 ; à peine au km 145) et les arbres du
LiDAR sur l'eau. Le pont de Bourgogne porte deux gros arbres au km 157,5 : même cause.

## Ce qui a été vérifié

1. **Le contrôle.** `make.py trace` ne reproche rien : 158,6 km, 1,56 fois le vol d'oiseau, 2 000 m de droite au plus, 67 % le long d'un fil (68 % avec les villes), 5,6 % de villes, 56 lieux en
   49 endroits, 15,9 km au plus sans lieu. Tout est comme dans le rapport. La droite est à la limite, sans la passer.
2. **La carte**, en six morceaux de 25 km et le dernier de 34. Ce n'est pas une règle posée sur la carte : le Doubs, la crête, la Loue et la saline, la Clauge en forêt, Dole, le Doubs libre, les étangs de Bresse, puis la Saône. L'idée des
   deux rivières se lit. Le plus uniforme est la Saône, du km 134 au km 157 : elle serpente, mais au ras d'une eau large.
3. **Dix lieux tirés au hasard** : pont de Velotte, maison natale de Pasteur, île Cholet, étang de la Gruyère, monument Boucicaut, citadelle de Besançon, église de Fourg, saline royale, églises de Rancenay
   et de Thoraise. Nom, nature, commune, côté et distance sont justes pour les dix, et les descriptions s'accordent avec la carte. J'ai relu ensuite la commune de
   vingt et un autres lieux, dont toutes les églises sans nom : seul le mineur 1 en sort.
4. **La saline** : la ligne passe à 185 m de son bâtiment central et à 170 et 200 m des deux grands bâtiments qui l'encadrent, à droite. Elle est assez près pour être vue, de côté.
5. **Le vol**, relu tous les 5 m contre les carreaux : 5,5 m du sol ou de l'eau au plus bas, 19 m en médiane, pente de 15 % au plus, aucun carreau absent, 27,8 km à moins de 8 m. Les ressauts du sol
   (7,8 m sur 5 m au plus) sont les falaises de la citadelle : ni trou ni marche. **Aucun arbre isolé traversé**, 5,2 m au-dessus du plus proche. Au-dessus des 26,7 km de bois, jamais sous la hauteur
   médiane inscrite dans le carreau ; au plus près, 1,8 m, au km 92,49.
6. **Les toits**, mètre par mètre avec ceux que dessine le moteur : **0 traversé**.
7. **Les images** : les six du dossier, et huit refaites (km 1,6, 38,2, 56,3, 63,5, 99,8, 113,4, 145 et 157,5). Ni trou, ni marche, ni bâtiment flottant, aucune erreur de console.
8. **Le budget**, recompté au pas de 100 m du km 63 au km 73, qui porte les deux pires vues de la route : 0 vue au-dessus. 381 814 triangles au km 70,8, 138 appels au km 67,4, 332 536 triangles
   pendant un changement de niveau au km 71,1 : les nombres du rapport.
9. **Le diff** ne fait qu'ajouter 620 fichiers : le dossier de la route, celui de ses documents (1,3 Mo), 511 carreaux et 90 carrés lointains. Aucun fichier commun, aucun nom de personne vivante, aucun chemin
   personnel. Les sources et les deux corrections à la main sont dites. Les 118 carreaux partagés avec les trois routes voisines sont les mêmes à l'octet près.
10. **`node outils/check.mjs`** : vert, avant l'ajout de cette relecture.

**Les nœuds**, caps mesurés à 100 m. Le rapport les dit.

| Nœud | Arrivée | Départ | Virage | Altitude |
|---|---|---|---|---|
| `besancon` | `mulhouse-besancon`, 221° | cette route, 222° | **1°** | la même, 253,57 m |
| `chalon` | cette route, 251° | `chalon-lyon`, 232° | **19°** | 23 cm d'écart |

Les deux sont sous les 30° voulus.

## Les gares et les villages

- `villages.mjs besancon-chalon --controle` : « 8 villages, every check holds ». Écarts de 15,2 à 24,8 km ; 50 % en bas, 38 % entre deux, 13 % en l'air, six sortes, jamais deux fois la même de suite. `chalon-lyon` commence
  sur pilotis, après la barge de Verdun : bon.
- **Communes** : les neuf points ont été demandés à la BD TOPO de l'IGN ; chacun est dans la commune citée.
- **Noms** : uniques parmi tous les villages écrits, `dev` et routes en cours comprises ; ni personne, ni marque. Le bout, `Nectar-sur-Saône`, est celui de `chalon-lyon` et de `dijon-chalon`, comme il se doit.
- **Les huit vues de dessus**, regardées. Besançon, Thoraise, Peseux et Verdun sont entièrement sur l'eau, sans toucher la rive ; Arc-et-Senans est sur un terrain nu, entre des maisons ; La Vieille-Loye est dans les cimes ; Dole est sur les toits, au
  bord du canal. Pierre-de-Bresse : mineur 7.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Les villages n'ont pas été vus dans le jeu.
- Le budget du reste de la route, le compte des arbres dans l'eau et le résultat de `planchers.mjs` sont repris du rapport.
- Le château de Terrans et le dernier kilomètre, avec la cathédrale de Chalon, n'ont pas été reconnus à l'image : la page de mesure ne part pas plus loin que le km 157,5.
- L'absence d'un lieu réel portant le nom d'un village n'a pas été cherchée. Les détours du mineur 6 sont estimés, pas dessinés.
- `mulhouse-besancon` n'a pas encore de villages : elle ne devra pas finir sur pilotis.

**Approuvée.**
