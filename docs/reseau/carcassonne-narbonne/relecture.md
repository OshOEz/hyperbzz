# Relecture de `carcassonne-narbonne`

Faite le 2026-12-28 sur `842a9f0`, d'après le cahier du traceur. Les mesures ci-dessous ont été relancées ou recalculées, pas recopiées du rapport.

**Verdict : approuvée.** Aucun défaut critique ni important. Neuf mineurs ; les nos 2, 3 et 4 se corrigent par une phrase, sans rien refabriquer.

## Critique

Aucun.

## Important

Aucun.

## Mineurs

1. **Km 0, le nœud `carcassonne` : 33°** entre l'arrivée de `toulouse-carcassonne` (121°) et ce départ (155°), pour 30° visés et 60° au plus. Le rapport le dit.
   À `narbonne`, 9° (259° puis 268°) : tenu.
2. **Km 75,6, le pont des Charrettes n'est pas sur le Veyret.** La feuille de route dit « Le pont sur le Veyret ». Dans la BD TOPO, il porte une route
   au-dessus d'une voie ferrée, là où passe le ruisseau Maire ; l'axe du Veyret est à 110 m. Écrire par exemple « Le pont au-dessus de la voie ferrée, avant la plaine ».
3. **Km 81,9, la cathédrale Saint-Just et le donjon des Archevêques sont bien trop bas dans le jeu.** La cathédrale a 23,5 m dans le carreau, pour 56,6 m au MNH LiDAR HD (95 % des
   points de son emprise sont dessous) ; le donjon, à 31 m de la ligne, 24,5 m pour 41,4 m. L'arrivée, que la feuille de route présente comme le bouquet final,
   se réduit à des toits au niveau de l'abeille. C'est le défaut des hauteurs de la BD TOPO, déjà connu sur d'autres routes et à trancher pour tout le réseau : rien à
   corriger ici, mais le rapport ne le dit pas. Le château Comtal, dans la Cité, a le même écart au km 0,45 : 17 m pour 28,9 m.
4. **Km 0,4, le château Comtal n'est nommé nulle part**, à 131 m de la ligne (BD TOPO, nature « Château »). C'est le cœur de la Cité : à ajouter dans la feuille de route.
5. **Des virages serrés que le chiffre du rapport adoucit.** Il dit 49° en 100 m au km 48,5, ce qui est juste (km 48,4 à 48,5). Sur 300 m, le cap tourne de 109° à la Cité (km 0,5 à 0,8),
   de 108° avant Fabrezan (km 48,3 à 48,6) et de 90° à Fontfroide (km 66,7 à 67). `sisteron-valensole`, déjà acceptée, monte à 133°.
6. **Des passages hauts autour de Lagrasse.** Au-dessus du sol nu : 94 m au km 36,2 à 36,6, 109 m au km 37,9, 91 m aux km 39 à 39,4, juste au-dessus de l'abbaye, 99 m au km 41,8, 94 m au
   km 71,9. En tout, 4,7 % de la route est à plus de 60 m du sol. C'est la pente limite de la fabrique (15 %), et le rapport le dit. L'image du km 38,9 reste belle.
7. **Des arbres dans l'eau** : 2 018 sur 119 297, recompté, juste. Les pires kilomètres : 47 (156 arbres), 7 (123), 0 (120), 51 (114). Au km 47,6 l'Orbieu ressemble à un bois inondé. Avec
   le ruban clair au milieu de l'Aude (vu aux km 1,8 et 12), cela gâche un peu les deux rivières de la route. C'est à la fabrique et au moteur.
8. **Des km 51 à 63, le passage le plus faible.** La ligne va de village en château par les vignes, en longs segments, sans rivière sauf 2,1 km près du ruisseau de la Jasse. Rien n'y dépasse
   1,6 km tout droit. Le rapport le dit.
9. **Les gares ne sont pas posées et le rapport n'en parle pas**, alors que `outils/villages.mjs` est dans l'arbre. Elles se posent après la relecture : à faire avant la PR (81,9 km :
   quatre villages au moins), et à dire dans le rapport.

## Ce qui a été vérifié

**(1) Le contrôle.** `make.py trace` ne reproche rien et rend les nombres du rapport : 81,9 km, rapport 1,56, plus long tout droit 1 600 m, 69 % de fils (67 % avec les
villes), villes 5,4 km soit 6,6 %, 36 lieux en 30 endroits, 8,6 km au plus sans lieu.

**(2) Le tracé sur la carte de l'IGN**, de 0 à 25, 25 à 50, 50 à 75 et 75 à 82. Ce n'est pas une règle posée sur la carte. La route contourne l'Alaric par un vrai défilé, passe
d'un bassin à l'autre, descend le Sou, franchit une crête pour découvrir Lagrasse, puis finit par le vallon de Fontfroide. L'idée des deux abbayes se lit sur la carte. La boucle à l'est
de Narbonne est large et passe devant quatre lieux.

Lieux manqués à moins de 5 km, dans les données de l'IGN :

| Lieu | Où | Avis |
|---|---|---|
| Château de Saint-Martin de Toques | 920 m du km 64,2 | La plus belle perte : un château juste avant Fontfroide, dans un passage de plaine. Il reste 2 km avant la limite de 1,6. À prendre si la ligne est un jour refaite ; cela ne justifie pas de la refaire |
| Pont-aqueduc de l'Orbiel, à Trèbes | 458 m du km 11,8 | Le canal du Midi sur l'Orbiel ; le canal appartient à la route de Toulouse |
| Pont-aqueduc du Fresquel | 941 m du km 5,1 | Même raison |
| Miramont, sommet de l'Alaric | 1,9 km du km 24,4 | La montagne se voit depuis le val de Dagne ; y monter coûterait trop de pente |
| Parc du château de Montlaur | 2,8 km du km 27,3 | Détour trop long |
| Lac de la Cavayère | 2,7 km du km 10,8 | Détour trop long |
| Gorges du Congoust | 3,6 km du km 37,7 | Détour trop long |

**(3) Dix lieux au hasard**, relus par leur clé dans la BD TOPO : Saint-Étienne de Trèbes, Saint-Vincent de Fabrezan, églises de Monze et de Gasparets, col d'Aussières, château de Boutenac,
Saint-Sébastien, cathédrale Saint-Just, Saint-Paul de Narbonne, pont du Diable. Noms, natures, kilomètres et distances sont justes ; à Narbonne, la gauche et la droite aussi. Celle de Monze est
bien sans nom à l'IGN, comme la feuille de route le dit. Trois de plus, choisis : col de Bouc et pont du Miel justes, pont des Charrettes faux (mineur 2).

**(4) Le vol et les images.** Relu tous les 10 m contre le relief, les arbres isolés et les bâtiments des carreaux publiés.

- Ni trou ni marche : la pente ne dépasse jamais 15 %. Le vol est à 7,1 m du sol au plus bas (km 27,5), à 25 m en médiane. Les pointes du profil sont de vraies crêtes.
- Aucun arbre isolé n'est touché : 761 sont à moins de 6 m de l'axe, le plus proche passe 4,2 m sous l'abeille (km 74,1).
- Aucune fausse tour : sur 395 bâtiments comparés au LiDAR, à moins de 400 m de la ligne, le seul grand écart en trop est une tour étroite de la Cité (km 0,46, à 78 m : 31,5 m pour 17,2), où
  le LiDAR est peu sûr. L'abeille longe la tour la plus proche à 15 m (km 0,9).
- Les dix images du traceur ont été regardées, dont les six publiées : ni trou, ni bâtiment flottant, ni vol dans les arbres. La Cité sans remparts est bien décrite dans le rapport.

**(5) Le budget**, refait au pas de 100 m du km 32 au km 42 (les bois du Sou et Lagrasse, dix kilomètres d'un seul tenant), puis du km 78 au km 82 (Narbonne). **Aucune vue au-dessus.** Au plus 389 131 triangles
(km 34,8, `664_6221`) et 136 appels (km 38,9, `668_6221`) : les pires vues du rapport, au chiffre près. À Narbonne, 381 800 et 130 (km 79,9, `699_6231`).

**(6) Le diff.** 337 fichiers, tous ajoutés, aucun modifié : les carreaux, les carrés lointains, `referentiel/lignes/carcassonne-narbonne/` et `docs/reseau/carcassonne-narbonne/` (1,3 Mo pour 1,5
permis). Rien dans `ALLOWED`, `noeuds.json` ni le code. Aucun nom de personne vivante, aucun chemin personnel, aucun nom de machine. `sources.md` dit les éditions et les dates : `bilan.py` rend les
mêmes, et le même poids (19,9 Mo, 0,24 Mo par km).

**(7) Les nœuds.** `raccords.py` : 33° à Carcassonne, 9° à Narbonne, comme le rapport.

## Ce qui n'est pas vérifié

- La route n'a pas été volée en continu. Aucune image neuve n'a été prise : ce sont celles du traceur.
- Le dernier kilomètre n'a été vu par personne en image : la page de mesure s'arrête au km 80,8.
- Les arbres que le moteur sème dans les bois n'ont pas été comparés au vol, seulement les arbres isolés.
- Le budget des autres kilomètres n'a pas été refait ; le journal complet du traceur a été lu.
- `check.mjs` n'a pas été relancé ; le dernier journal du traceur est vert.
- Les voisines `toulouse-carcassonne` et `narbonne-montpellier` ne sont pas dans `dev` : les écarts aux nœuds sont à remesurer si elles changent.

**Approuvée.**
