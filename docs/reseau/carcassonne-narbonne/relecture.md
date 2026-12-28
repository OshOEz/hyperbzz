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

## Relecture des gares

Cinq villages et l'arrivée, relus le 2026-12-29 au commit `862311a5` : `villages.json`, `sites.json`, la partie « Les villages d'abeilles » de la feuille de route et le rapport. Le reste de la route
n'a pas été relu. Les communes, les noms, les sortes et la répartition sont bons ; il manque une partie au rapport, et la gare de Fontfroide est à revoir.

### Critique

Aucun.

### Important

1. **Le rapport ne dit pas un mot des villages.** Le cahier (§ 7.6) y demande leur nombre, la répartition, ce qui n'a pas tenu, la ligne pour `SOURCES.md` (« villages inventés pour Hyperbzz ; places calculées
   depuis les carreaux par `outils/villages.mjs` ») et le résultat du contrôle. Y ajouter aussi que le premier village de `narbonne-montpellier` ne doit pas être accroché à une pente (`ledge`), puisque celui de
   Fontfroide l'est ; `perpignan-narbonne` y interdit déjà `barge`.
2. **Fontfroide, km 66,58 : des planchers sont dans les arbres, et la raison donnée pour la place de la gare est fausse.**
   - La place de la ruche est couverte à 40 % par une couronne dont la cime est 6,8 m plus haut qu'elle ; la maison 5 à 19 % (3,9 m plus haut), la maison 3 à 4 % (8,1 m). La sorte `ledge` ne regarde pas les arbres : le
     contrôle ne dit rien, et personne ne l'a signalé.
   - La feuille de route écarte le km 66,68 parce qu'« un arbre bouche une partie de la vue au repos ». C'est vrai aussi au km 66,58 : `turn` y vaut −180° à 30°, contre −170° à 50° au km 66,68. La
     vraie raison est ailleurs : au km 66,68, quatre maisons et l'auberge sont dans les arbres, l'auberge à 44 %.
   - **À 66520, aucun plancher n'est dans un arbre.** `ledge` y tient, avec sept maisons, et tous les contrôles du lieu passent (virage 0,1°, zone 1 479 m). La vue s'y tourne de −50° à 180°. Les écarts deviennent
     15,44 et 15,35 km, et l'abbaye est 60 m plus loin. Déplacer la gare, relancer l'outil, regarder la vue et récrire la phrase ; sinon, dire les arbres dans le rapport. À faire avant la production : ensuite, une
     gare ne bouge plus.

### Mineur

1. **Carcassonne : la maison 7 est seule sur l'autre rive de l'Aude**, perchée sur un arbre, 5 m plus haut que les autres. La sorte le permet. La feuille de route dit « la rive » : écrire « les deux rives ».
2. **Deux noms voisins se ressemblent** : Méandre-des-Essaims est le dernier village de `toulouse-carcassonne`, Défilé-des-Essaims le deuxième d'ici ; seul Carcassonne les sépare. C'est permis.
3. **La colonne « Autres sortes possibles »** ne cite l'air qu'à Monze. L'outil le permet aux cinq gares : le dire une fois pour toutes, ou l'ôter de Monze.

### Ce qui a été vérifié

| Point | Résultat |
|---|---|
| `--controle` | Vert : « 5 villages, every check holds », code 0, sans aucune note |
| `check.mjs` | Relancé : vert, 6 185 fichiers |
| Les communes | Demandées au point de la ligne le plus proche de chaque gare, à 20 m au plus : Carcassonne, Monze, Lagrasse, Ferrals-les-Corbières et Narbonne, à Fontfroide comme à l'arrivée. Toutes justes |
| Les lieux cités | Relus dans la BD TOPO : le pont Vieux (17 m du km 0), Notre-Dame du Carla (239 m du km 35,6), le pont du Diable (km 34,3), l'abbaye de Fontfroide (72 m du km 66,8). Noms et kilomètres sont justes |
| Le défilé de Monze | Vrai : au km 18,5, le fond est à 112 m, entre 249 m et 178 m à 300 m de part et d'autre. Le village est après, là où le fond s'élargit |
| Les écarts entre gares | 20,4 ; 15,22 ; 15,46 ; 15,5 ; 15,29 km : tous entre 15 et 25 |
| Les noms | Uniques parmi tous les `villages.json` des autres routes. Carcassonne et Narbonne ont le nom fixé pour leur nœud. Le moteur de lieux de l'IGN n'en connaît aucun, une recherche sur le web non plus pour les quatre inventés ici. Ni personne, ni marque connue |
| Ce qu'ils racontent | Les créneaux de la Cité, le défilé de l'Alaric, le pont du Diable, l'Orbieu, la « source froide » de Fontfroide, la Robine : de vrais traits |
| Les sortes | Celles que propose `--options`, toutes différentes. `toulouse-carcassonne` finit par `ledge`, on repart ici par `canopy` : pas de suite. `narbonne-montpellier` n'a pas encore de villages |
| La fourchette | En bas 2, entre deux 2, en l'air 1, cinq sortes : dans la règle de quatre à sept villages. Aucune phrase « Écart … : » n'est due, et le tableau met l'obtenu en face de la règle |

Les cinq vues `--image`, écrites de nouveau et regardées une à une ; ce que couvrent les planchers a aussi été mesuré dans les carreaux :

| Village | Ce qu'on voit |
|---|---|
| Créneaux-de-Propolis | Tout est posé 0,3 m au-dessus des cimes, comme la sorte le veut. L'auberge déborde un peu sur l'eau, 12 m plus bas, la maison 5 sur une rue, 7,8 m plus bas |
| Défilé-des-Essaims | Tout est sur un sol nu, ni bois, ni toit, ni eau |
| Dard-du-Diable | L'auberge et trois maisons, à 23,5 m du sol au moins et 15 m au-dessus des cimes |
| Alvéoles-d’Orbieu | Tout est sur l'Orbieu, 2,2 m au-dessus : c'est voulu pour des pilotis. Aucun arbre dessous. La maison 7 est sous le tube, 30 m plus bas |
| Source-au-Nectar | Dans la pente, à côté de la route, jamais dessus. Deux maisons et la ruche sont en partie dans les arbres (important 2) |

### Ce qui n'est pas vérifié

- Les villages n'ont pas été vus dans le jeu : ni les planchers, ni la vue au repos, ni ce qu'on y voit de la Cité ou de l'abbaye.
- La vue `--image` du km 66,52 n'a pas été écrite : seuls les nombres y ont été calculés.
- Le sens de « Fontfroide » a été jugé de mémoire. Aucun registre de marques n'a été consulté.
- L'unicité des noms et la suite des sortes valent pour les routes qui ont leurs villages aujourd'hui.

**À corriger.**
