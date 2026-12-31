# Relecture de `orleans-bourges`

Faite le 2026-12-30 sur la branche telle qu'elle est après « Joint le relief des carreaux 658_6737 et 659_6737 ». Aucun défaut critique, aucun défaut important, sept mineurs.

**Verdict : approuvée.**

## Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `make.py trace` | Relancé, aucun reproche, et les nombres du rapport : 151,4 km, 1,55 fois le vol d'oiseau, 1 850 m tout droit au plus, 83 % le long d'un fil (81 % avec les villes), 7 km de ville (4,6 %), 44 lieux en 40 endroits, 11,7 km au plus sans lieu |
| Les nœuds | `raccords.py` : 8° à Bourges (126° puis 134°), sous 30°. À Orléans, aucune route n'arrive encore. Le rapport dit les deux |
| Le tracé sur la carte | Regardé en entier, par morceaux de 25 km. Rien d'une règle : le Loiret, les boucles de la Loire, la Sange, l'Oizenotte, la Nère, la Petite Sauldre et le Moulon se lisent sur la ligne. Les moins beaux morceaux : le Val, km 9,3 à 14,8, et le plateau, km 103 à 111 |
| Les lieux | Dix-sept repris par leur clé dans la BD TOPO, dont dix au hasard : nom, nature, distance et côté justes, et rien de faux dans la feuille de route. Saint-Marceau et la cathédrale de Bourges sont bien à gauche, le palais Jacques-Cœur à droite, le Poutyl sur l'autre rive |
| Le vol | De 101,6 à 326 m, 1 486 m de montée, 14,5 % de pente au plus (km 31,2). Ni trou, ni marche. Aucun toit traversé (`toits.mjs`). Une seule cime sous l'axe, 2 m en tout (`cimes.mjs`) : mineur 1 |
| Les images du moteur | Trente-deux images de l'atelier du traceur regardées, dont celles des six lieux de la branche. Aucun trou, aucun bâtiment flottant, l'abeille toujours visible. Les rubans clairs sur l'eau et les châteaux en immeubles viennent du moteur ; le rapport les dit |
| Le budget | Recompté sur toute la ligne au pas de 100 m, donc sur les dix kilomètres les plus lourds, puis au pas de 20 m du km 149 au km 151,3. Aucune vue au-dessus. Au pire 399 030 triangles (km 149,9) et 137 appels (km 78,5) ; au pas de 20 m, 410 360 triangles (km 150,16). Ce sont les nombres du rapport |
| Les villages | `--controle` vert, sans note ; les sortes sont celles de `--options` ; répartition 50, 38 et 13 %, dans la fourchette ; jamais deux fois la même sorte de suite, et `bourges-moulins` repart par une autre. Huit noms propres à cette route parmi toutes les routes du réseau présentes sur la machine, sans personne ni marque ; le bout reprend `Vitrail-de-Miel`. Les huit vues de dessus regardées : aucun plancher mal posé ; `planchers.mjs` dit « free » partout |
| Les fichiers | Seulement ceux que la route a le droit d'écrire : ses deux dossiers, 479 carreaux et 20 carrés lointains, tous ajoutés, aucun modifié. 1,3 Mo d'images et de rapport. Ni nom de personne vivante, ni chemin personnel. Les sources, leurs dates, les trous du LiDAR et la correction du relief sont dits |
| `check.mjs` | Relancé avant l'écriture de cette relecture : vert |

## Les défauts

Critiques : aucun. Importants : aucun.

Mineurs :

1. **Km 149,13, une cime traversée** : 2 m de vol sous l'axe, 4,4 m sous le sommet. L'abeille reste visible juste avant et juste après. Recalculé : de 2 à 6 m à gauche, il reste 2,7 m de marge du km 149,05 au km 149,2. Le remède du
   rapport tient donc sur les carreaux d'aujourd'hui ; à faire si la ligne est refaite un jour, pas pour lui seul.
2. **Km 32,17, une cime frôlée que le rapport ne dit pas** : à 1 m à gauche de l'axe, elle dépasse l'abeille de 0,9 m, sur 2 à 4 m de vol. L'axe est libre.
3. **Km 40,7, Saint-Benoît vu de loin** : l'abbatiale est à 280 m du tracé (230 m pour le bord de son terrain), pour 300 m permis, alors que c'est l'un des plus grands monuments de la route. Sur l'image du km 40,55, elle n'est pas dans la partie visible.
4. **Km 117,5, un beau lieu non cité** : l'abbaye de Loroy (« Ancienne abbaye » dans la BD TOPO, `SURFACTI0000002201680212`), à 2,9 km à l'ouest. L'écarter se défend, car la route est déjà à 1,55 fois le vol d'oiseau ; il manque une ligne dans « Laissés de côté ».
   Les autres beaux lieux à moins de 5 km (Combleux, Blancafort, Henrichemont, les marais de Bourges) y sont, avec leur raison.
5. **Km 10,2 à 11,2, un champ nu à 6 m du sol** : l'image du km 10,9 ne montre que de l'herbe. C'est le moment le plus pauvre de la route ; il dure moins de trois minutes.
6. **Km 16,4 à 31,4, 15 020 m entre deux gares**, pour 15 000 permis. Le contrôle passe, et le rapport le dit : à recontrôler en premier si la ligne change.
7. **Un cap écrit de deux façons dans la feuille de route** : « l'arrivée doit se faire au cap 130° » dans « Laissés de côté », mais 126° pour l'arrivée et 134° pour la route suivante en tête.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre. Aucune image neuve n'a été prise : celles du traceur ont été relues.
- Le dernier kilomètre, du km 150,5 à la cathédrale, n'a aucune image ; seuls les toits, les cimes et le budget y ont été recalculés.
- Le château de Sully, caché par le panneau de mesure sur les images.
- Les villages à l'arrêt dans le jeu : vus de dessus seulement.
- Le décalage du km 149,13 : calculé, pas essayé.
- Les faits dits de mémoire dans la feuille de route : aucun ne paraît faux, aucun n'a été cherché sur le web. De même pour l'existence de vrais lieux qui porteraient les noms des villages.
- La hauteur des câbles électriques, absente de la donnée.

**approuvée**
