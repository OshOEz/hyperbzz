# Relecture de `tours-bourges`

**Verdict : approuvée.** Aucun défaut critique ni important. Six mineurs : quatre se corrigent dans les documents, deux sont à juger en jeu. Rien n'oblige à toucher à la ligne ni aux carreaux.
Relu sur `a101e0af`, le 2026-12-30.

## Critique

Aucun.

## Important

Aucun.

## Mineur

1. **Vingt-sept croisements de câbles, et non vingt-cinq** (rapport, « Les câbles »). Recompté sur les lignes électriques de la BD TOPO : 27, et le tableau du rapport en donne bien 27, aux mêmes kilomètres. Seule la
   phrase est fausse. De même, le résumé annonce cinq croisements bas « de 6 à 15 m du sol » ; d'après le tableau, ceux des km 197,1 et 197,2 (12 à 15 m) en font partie : cela fait sept.
2. **Deux confluents passés sous silence, juste avant Vierzon** (feuille de route, km 171 à 174). Au km 172,5, la ligne est à 72 m de l'Arnon, à 128 m du Cher et à 133 m de l'Yèvre : trois rivières se rapprochent et se
   rejoignent autour de l'abeille. C'est aussi la première rencontre avec l'Yèvre, qu'on suivra 15 km plus loin jusqu'à Bourges. Pour une route dont l'idée est de changer de rivière, cela vaut une phrase. L'IGN ne nomme pas les
   confluents : rien à déclarer dans `fils.json`.
3. **Des lieux proches ne sont cités nulle part**, tous nommés par l'IGN :
   - le château Moncontour, à 375 m à gauche (km 7,9) : la feuille de route ne cite que l'île du même nom ;
   - à Loches, les Tours à Bec, à 140 m, et le jardin du Donjon, à 122 m (km 71,9) ;
   - à Amboise, la tour de l'Horloge, à 208 m (km 24,4) ;
   - le château de la Bourdaisière, à 2,5 km à droite (km 11,9), le plus connu de ceux que la ligne laisse à moins de 5 km : il manque dans « Les grands lieux laissés de côté ». Ne pas y aller est juste : ce serait quitter la Loire.
4. **« Rien de brusque » est trop dit pour la descente de Veuil au Nahon** (rapport, « Le profil du vol ») : 13,6 m de chute sur 100 m au km 120,6, pour 15 permis. D'autres pentes du même ordre ne sont pas citées : 14,9 m
   au km 194,5, 14,5 m au km 25,2, 14 m aux km 60,8 et 114,5 en descente ou en montée. Toutes sont dans la règle.
5. **La marche de 18,4 m au nœud de Tours** (km 0) : on arrive à 61,7 m, on repart à 80,1 m. Le rapport le dit. Aucune règle ne la limite ; à juger en jeu, au passage d'une route à l'autre.
6. **La marge est mince à deux endroits** : 147 appels de dessin pour 150 au km 82,53 (chiffre du rapport, au pas de 1 m) ; une cime à 0,3 m sous l'abeille au km 33,69, à 4 m au plus sur le côté. Les deux tiennent
   et sont dits. Un passage à moins de 2 m manque dans la liste du rapport : le km 78,06, à 1,7 m.

## Ce qui a été vérifié

**Le contrôle.** `make.py trace` relancé : aucun reproche, et tous les chiffres du rapport retrouvés : 208,5 km, 1,55 fois le vol d'oiseau, 1 850 m de plus long tout droit, 76 % le long des fils, 1,4 % en ville, 60 lieux en
57 endroits, 10,6 km au plus sans lieu.

**Les nœuds.** `raccords.py` : 5 degrés et 1 degré à Tours, 11 degrés à Bourges. Tous sous 30 degrés, tous dits dans le rapport.

**Le tracé**, regardé en entier sur la carte de l'IGN, par morceaux de 25 km. Ce n'est pas une règle posée sur la carte : la ligne serpente avec la Loire, l'Indre, l'Indrois, le Nahon, le Cher et l'Yèvre, et passe à moins de
175 m d'Amboise, de Chenonceau, de Loches, de Montrésor, de Valençay et de Mehun. L'idée se lit. Le passage le moins riche est bien le plateau, du km 100 au km 121, et le traceur le dit. Montpoupon est à 5,6 km : la feuille de
route a raison de l'écarter.

**Dix lieux tirés au hasard**, redemandés à la BD TOPO : nom, nature, kilomètre et distance justes pour les dix, et ce qu'on en dit tient.

| Km | Lieu | Nature IGN | Distance, côté |
|---|---|---|---|
| 14,3 | Île du Gros Ormeau | Île | 81 m, à gauche |
| 41 | Église Saint-Thibault de Francueil | Église | 223 m, à gauche |
| 83,6 | Étang du Pas aux Ânes | Retenue | 17 m, à gauche |
| 85,4 | Chartreuse du Liget | Ancien monastère | 89 m, à gauche |
| 104,2 | Étang du Plessis | Retenue | 72 m, à droite |
| 119,8 | Château de Veuil | Château | 103 m, à droite |
| 139,3 | Église de Chabris | Église | 152 m, à gauche |
| 178,8 | Château de Chaillot | Château | 165 m, à droite |
| 191,3 | Château Charles VII, à Mehun | Musée | 171 m, à gauche |
| 207,6 | Chapelle de l'Hôtel-Dieu de Bourges | Chapelle | 72 m, à gauche |

**Le vol.** `cimes.mjs` : 0 m sous une cime. `toits.mjs` : aucun toit traversé. La montée totale, 2 457 m, et la plus forte pente, 15 m pour 100 m au km 24,4, sont celles du rapport. Vingt-trois images du moteur, prises par le traceur, regardées
du km 0,6 au km 207,4 : ni trou, ni marche dans le sol, ni vol dans les arbres. Le ruban peint sur l'eau se voit, comme le rapport le dit, surtout au lac de Chemillé (km 88,4) : c'est le moteur, pas la route.

**Le budget**, recompté au pas de 100 m sur les dix kilomètres les plus lourds. Aucune vue au-dessus de 450 000 triangles ni de 150 appels.

| Km | Triangles au plus | Appels au plus |
|---|---|---|
| 0 à 1,5 | 384 590 (km 0,1) | 116 (km 0,5) |
| 81 à 85 | 344 860 (km 82,6) | 143 (km 82,6) |
| 204 à 208,5 | 413 640 (km 206,5) | 122 (km 208,4) |

Le rapport donne un peu plus, 420 007 et 147, parce qu'il a aussi compté au pas de 4 m et de 1 m autour des pires endroits : c'est cohérent.

**Les villages.** `villages.mjs --controle` : « 12 villages, every check holds ». Les treize communes sont vraies : chaque gare est dans la commune citée, redemandé à l'IGN. Les noms sont uniques sur toutes les routes du
réseau, celles en cours comprises, sans nom de personne ni de marque. Jamais deux fois la même sorte de suite, ni avec les voisines : `angers-tours` finit par une pente, `le-mans-tours` par une clairière, `bourges-moulins` commence
par une clairière. L'arrivée est identique au premier village de `bourges-moulins`. Les douze vues de dessus ont été regardées : aucun plancher mal posé.

**Le diff** : 687 fichiers, tous ajoutés, aucun modifié. Seulement des carreaux, des carrés lointains, le dossier de la ligne et celui des documents (1,3 Mo pour 1,5). Aucun nom de personne vivante, aucun chemin personnel. Les
sources, leurs dates et le seul trou du LiDAR HD sont dits dans `sources.md`, et les dates tiennent dans celles des crédits.

**Les contrôles du dépôt** : `node outils/check.mjs`, relancé, est vert.

## Ce qui n'est pas vérifié

- L'arrivée, du km 207,7 au km 208,5, à l'image : la page de mesure ne va pas jusque-là. Seuls les chiffres la contrôlent.
- Le budget des autres kilomètres, et celui des vues tournées par le joueur.
- Les villages dans le jeu, la route volée d'un bout à l'autre, un vrai téléphone, la nuit, la pluie.
- La hauteur des câbles : elle n'est pas dans les données.
- Qu'aucun lieu réel ne porte déjà le nom d'un village d'abeilles.
- Les faits que la feuille de route dit de mémoire, et qu'elle signale elle-même.

**Approuvée.**
