# Relecture de `mulhouse-besancon`

**Approuvée.** Aucun défaut critique, aucun important, sept mineurs. Les deux premiers se corrigent dans le texte, sans rien refabriquer.

## Les défauts

**Critiques** : aucun. **Importants** : aucun.

**Mineurs** :

1. **Le budget du rapport n'est plus à jour.** Il donne 131 appels de dessin au plus, au km 0,3. Le compte refait sur toute la route, au pas de 100 m, donne **133 appels au km 0**, carreau `1024_6747`,
   sur ordinateur et sur téléphone couché. La limite est de 150 : rien ne dépasse. Le compte du rapport date d'avant la pose des villages ; c'est sans doute la cause, je ne l'ai pas prouvée.
2. **« L'étang, au pied des Hautes Perches », km 59,6 : c'est faux.** Le fort des Hautes Perches est à 2,3 km de l'étang du Proc ; la ligne passe à 644 m de lui, au km 61,6. L'ouvrage tout proche de l'étang est celui de Chèvremont,
   à 363 m de la ligne, au km 59,9. À corriger dans la feuille de route. Au même endroit, elle pourrait nommer deux forts que la ligne longe sans le dire : la Justice (km 63, 95 m) et la Miotte (km 63,5, 111 m).
   L'IGN les range parmi les ouvrages militaires, une nature que le contrôle ne compte pas ; ils servent pourtant l'idée de la route.
3. **Passages hauts, à plus de 60 m du sol** : 7,3 km en tout. Le plus haut est à 182 m, au km 150,6, après Aigremont ; puis 137 m au km 87,3, 119 m au km 134,9 et 91 m vers le km 11,7. Tous viennent de la pente limitée à 15 %, avant ou
   après une vraie colline. Le rapport les dit tous. À juger en volant, d'abord Aigremont : 3,4 km presque d'un seul tenant.
4. **Virages** : 67° en 100 m au km 21,9, dans un S où le cap tourne de 116° en 300 m. Puis 41° aux km 21,5 et 164,2, 40° au km 5,8. Le rapport les dit, sauf le dernier. Sept autres routes ont un virage aussi fort ou plus fort.
5. **Des cimes frôlées ou traversées** : au km 63,06, une cime dépasse la ligne de 2,4 m ; 1,4 m vers le km 30,1, 0,6 m au km 110,3, 0,5 m au km 149,5. Dit dans le rapport. Ce sont des arbres que le moteur place lui-même dans les bois.
6. **Lieux manqués, à dire comme choix de l'agent.** Le plus beau est la vallée du Cusancin, avec sa source Bleue à 4 km du km 131 et ses falaises : elle tomberait dans le plus long passage sans lieu de la route, 11,6 km, du km 123,7
   au km 135,3. La ligne fait déjà 1,52 fois le vol d'oiseau : il reste 9 km avant la limite, un aller-retour par là en demanderait à peu près autant. La laisser se défend. Bien plus près : la source d'Arcier (472 m, km 160,2), le confluent du Doubs et de l'Allan à
   Voujeaucourt, évité par le Mont-Bart, et les ruines au-dessus de la Malate (« Château de la Juive » dans l'IGN, 513 m, km 167). Le rapport n'en nomme aucun.
7. **Les noms des villages se répètent un peu** : trois finissent par « Miel » (Altkirch, Belfort, Aigremont), deux par « au-Nectar » (Valdieu, L'Isle-sur-le-Doubs). Aucune règle ne l'interdit. À décider avant la production.

**À savoir pour la fusion** : `dev` a reçu `chalon-lyon` depuis. Deux carrés lointains de cette route, `880_6640` et `880_6656`, y sont maintenant, identiques à l'octet près : aucun conflit. Le rapport et `sources.md` disent encore
« tous nouveaux pour `dev` ». La ligne de la route dans `reseau.json` n'est pas changée : le rapport en donne les valeurs au chef.

**Défauts du moteur, hors de la route**, vus aussi sur les images et déjà dits dans le rapport : pas de Lion à Belfort, les châteaux dessinés en immeubles, les rubans clairs sur l'eau, l'eau qui remonte sur la rive à Besançon, la nappe des
bois par-dessus le canal au loin.

## Ce qui a été vérifié

1. **Le contrôle.** `make.py trace` ne reproche rien : 173,0 km, 1,52 fois le vol d'oiseau, 1 850 m de droite au plus, 84 % le long d'un fil (82 % avec les villes), 5,2 % de villes, 65 lieux en 57 endroits, 11,6 km au plus sans lieu.
   Tout est comme dans le rapport.
2. **La carte**, en sept morceaux de 25 km. Ce n'est pas une règle posée sur la carte : l'Ill, la butte d'Altkirch, les étangs, la Largue, le haut du canal, Belfort par la Miotte, la Savoureuse, le Mont-Bart, puis les boucles du Doubs. L'idée de la porte
   entre Rhin et Rhône se lit. Le moins lisible est le pays des forts, du km 51,3 au km 63,6, sans cours d'eau. De Danjoutin à Nommay, l'autoroute n'est jamais loin de la Savoureuse : la vallée n'offre pas mieux.
3. **Dix lieux tirés au hasard** : château de Belfort, motte de Jules César, église et château de Hirtzbach, parc de la Grande Île, églises de Danjoutin, de L'Isle-sur-le-Doubs, de Chalèze et de Colombier-Fontaine, parc du Près-la-Rose. Redemandés à l'IGN par leur
   clé : nom et nature sont justes pour les dix, et les descriptions s'accordent avec la carte.
4. **Le vol**, relu tous les 5 m avec le relief et les arbres du moteur : pente de 15 % au plus, aucun carreau absent, ni trou ni marche. Les sept pics sont de vraies collines. Sous 2 m d'un obstacle : seulement des cimes (mineur 5) et quatre
   passages entre 0,7 et 1,9 m.
5. **Les toits**, avec ceux que dessine le moteur : **0 traversé**.
6. **Les images** : les six du dossier, et les trois autres prises par le traceur (km 11,2, 63,9 et 83). Ni trou, ni marche, ni bâtiment flottant.
7. **Le budget**, recompté du km 163 au km 173, puis sur toute la route : **0 vue au-dessus**. 367 220 triangles au km 170,9, carreau `929_6685`, comme dans le rapport ; 133 appels au km 0 (mineur 1). Pendant un changement de niveau :
   327 612 triangles au km 28,6 et 121 appels au km 44.
8. **Le diff** ne fait qu'ajouter des fichiers permis : le dossier de la route, celui de ses documents (1,4 Mo), 547 carreaux et 98 carrés lointains. Aucun fichier commun, aucun nom de personne vivante, aucun chemin personnel. Les sources sont dites. Les 14 carreaux
   partagés avec `besancon-chalon` sont les mêmes à l'octet près, les carrés lointains aussi.
9. **`node outils/check.mjs`** : vert, avant l'ajout de cette relecture.

**Les nœuds**, caps mesurés à 100 m. Le rapport les dit ; les deux sont sous les 30° voulus.

| Nœud | Arrivée | Départ | Virage | Altitude |
|---|---|---|---|---|
| `mulhouse` | `strasbourg-mulhouse`, 242°, pas encore fabriquée | cette route, 228° | **15°** | à voir quand elle le sera |
| `besancon` | cette route, 221° | `besancon-chalon`, 222° | **1°** | la même, 253,57 m |

## Les gares et les villages

- `villages.mjs mulhouse-besancon --controle` : « 8 villages, every check holds ». Écarts de 15,1 à 25 km ; 50 % en bas, 38 % entre deux, 13 % en l'air, les huit sortes une fois chacune. La route finit en l'air et `besancon-chalon` commence sur pilotis : bon.
- **Communes** : les neuf points ont été demandés à l'IGN ; chacun est dans la commune citée, y compris Bavans pour le Mont-Bart et Laissey pour Aigremont.
- **Noms** : uniques parmi tous les villages écrits, routes en cours comprises ; ni personne, ni marque. Le bout, `Essaim-du-Doubs`, est celui de `besancon-chalon`.
- **Les huit vues de dessus**, regardées. Mulhouse, Belfort et Baume sont sur un sol nu ; Valdieu et L'Isle-sur-le-Doubs entièrement sur l'eau. À Altkirch, l'auberge et une maison débordent du toit, et une autre est en partie sous le tube. Au Mont-Bart, les planchers débordent
  des cimes, au-dessus de 5 à 12 m de vide, et une maison est sous le tube : c'est le village le moins net. Le contrôle accepte les deux. À Aigremont, seulement trois maisons, dans le vide au-dessus du bois.
- `planchers.mjs` : aucun plancher dans une cime ou un toit. La vue au repos la plus juste est à 0,9 m d'un obstacle, à Belfort et au Mont-Bart.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un téléphone. Les villages n'ont pas été vus dans le jeu.
- Aucune image n'a été refaite : celles du traceur ont été regardées.
- Les distances aux pylônes et aux lignes électriques, et les dates des sources, sont reprises des documents de la route.
- L'absence d'un lieu réel portant le nom d'un village n'a pas été cherchée. Le détour du Cusancin est estimé, pas dessiné.

**Approuvée.**
