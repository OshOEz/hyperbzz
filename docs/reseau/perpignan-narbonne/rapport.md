# Rapport de `perpignan-narbonne`

La route est faite : ligne, 259 carreaux, 66 carrés lointains, documents. `make.py trace` ne reproche rien, aucune vue ne dépasse le budget du moteur, et elle
arrive à Narbonne à 8 degrés du cap dont repart `narbonne-montpellier`. Aucune faute de tracé n'a été vue.

À savoir d'abord : **des arbres et des rubans clairs se voient sur l'eau**, comme sur les autres routes, et ici l'eau est partout (voir « Ce qui se voit
dans le jeu »).

L'idée : remonter le chapelet des étangs, entre les Corbières et la mer.

## Les mesures du contrôle (`make.py trace`)

| Mesure | Valeur | Limite |
|---|---|---|
| Longueur | 82,1 km, 1,51 fois le vol d'oiseau | 1,15 à 1,6 |
| Plus long passage tout droit | 1 900 m, sur l'étang de Leucate, vers le km 33 | 2 000 m |
| Part qui suit un fil | 69 % hors des villes, 68 % avec elles | 60 % au moins |
| Traversées de ville | 4,1 km, soit 5 % : Perpignan (km 0 à 2,8), Narbonne (km 80,8 à 82,1) | 20 % |
| Lieux remarquables | 39, en 32 endroits : un tous les 2,6 km | un tous les 15 km |
| Plus long passage sans lieu | 15,6 km, de l'île Sainte-Lucie à Narbo Via, le long de la Robine | 30 km |

Les fils : le canal de la Robine 21 %, l'étang de Leucate 16 %, l'étang de la Palme 11 %, l'étang de Bages et de Sigean 11 %, la Têt 8 %, la côte du cap
Leucate 6 %, l'étang de l'Ayrolle 6 %, l'Agulla Grossa de Salses 4 %, celle de Saint-Hippolyte 3 %.

La route couvre un seul tronçon, Perpignan → Narbonne : du km 0 au km 82,1.

**Les caps aux nœuds** (`raccords.py` ; entre le nœud et le point à 100 m ; 30 degrés au plus, 60 en limite dure) :

| Nœud | On arrive par | On repart par | Virage |
|---|---|---|---|
| `narbonne` | cette route, cap 276 | `narbonne-montpellier`, cap 268 | **8 degrés** |

Aucune route n'arrive à Perpignan. Le cap 268 est celui du tracé actuel de `narbonne-montpellier`, qui n'est pas dans `dev`.

**Les virages.** Entre deux segments du tracé, le plus fort est de 28 degrés. Sur la ligne, le cap tourne de 50 degrés en 100 m au km 15,5, au bord de l'Agly, et au
km 24,3, à la chapelle de Garrieux ; ailleurs, de 33 degrés au plus.

## Le profil du vol

Regardé sur `controle.jpg`, puis relu tous les 5 m sur les hauteurs du LiDAR. Le vol va de 5 à 112 m, avec 750 m de montée en tout.

- **Aucun pic isolé de plus de 35 m**, donc ni grue ni antenne sous la ligne. Les trois hauteurs du profil sont le relief : le plateau de Leucate (58 m au km 41),
  celui du phare (63 m au km 43,7), le Cap Romarin (112 m au km 57,2).
- **Aucune marche** : la pente du vol ne dépasse jamais 15 m pour 100 m, la limite de la fabrique. Elle l'atteint aux trois montées ci-dessus.
- **Une plongée** au cap Leucate : au km 44, le sol tombe de 49 à 0 m en 200 m, et l'abeille passe de 63 à 17 m entre les km 43,9 et 44,4. Voulue : la mer apparaît d'un coup.
- **Au ras de l'eau** : elle vole à moins de 8 m du sol ou de l'eau sur 14 km, dont presque tout l'étang de Leucate (km 32,7 à 40,3), à 5 m.
- **Elle ne touche rien** : la plus petite marge, 5,5 m, est au-dessus de l'eau.

**Les trois derniers kilomètres**, regardés de près parce que l'arrivée a été redessinée :

- **L'antenne de 25 m, près du pont de l'Avenir**, est à 40 m sur le côté de la ligne au km 81,3. Son sommet est à 28 m, l'abeille à 27 m : elle passe à côté, à sa hauteur. Le jeu ne
  dessine pas les antennes, donc rien ne se voit.
- **L'immeuble de 21,6 m, au km 81,5**, est à une vingtaine de mètres à gauche : son toit est à 2,3 m sous l'abeille. Un autre fait de même à droite, au km 81,4.
- Au plus près de la ligne, à moins de 10 m de part et d'autre, il reste au moins 5,7 m au-dessus des toits et des arbres jusqu'au nœud (km 81,8).

## Ce qui est fabriqué

| | |
|---|---|
| Ligne | 823 points ; 108 passages de commune, 83 reliefs, 130 bâtiments, 45 eaux |
| Emplacements d'objets | 310 (89 berges, 26 toits, 195 arbres), au moins 101 demandés |
| Carreaux | 259, tous faits ; **aucun partagé** avec `dev` |
| Carrés lointains | 66, tous faits ; aucun partagé |
| Poids ajouté | 17,3 Mo (16,6 de carreaux, 0,7 de lointain), soit **0,21 Mo par km** |
| Carreau le plus lourd | `691_6177`, à Perpignan : 328 Ko |

- **LiDAR HD partout** : aucun carreau comblé par le MNS corrélé, aucun arbre inconnu, aucun trou du relief. Cinq carreaux sont en pleine mer.
- **Le plus grand écart sans emplacement d'objet est de 2 795 m, à partir du km 56,1** : la garrigue du Cap Romarin, sept minutes de vol à 25 km/h.

## Le budget du moteur

Mesuré par `budget-ligne.mjs` au pas de 100 m, une fois `dev` repris : 822 lieux, sur cinq tailles d'écran, puis 204 lieux pendant qu'un niveau de détail en
remplace un autre. **0 vue au-dessus** de 450 000 triangles ou de 150 appels.

| Pire vue | Valeur | Où |
|---|---|---|
| Triangles | 355 470 | km 80,9, carreau `701_6231`, ordinateur et téléphone couché : l'entrée de Narbonne par la Robine |
| Appels de dessin | 128 | km 1,5, carreau `691_6177`, ordinateur et téléphone couché : le vieux Perpignan |

## Ce qui se voit dans le jeu

Quinze images prises au moteur, toutes regardées ; six sont ici. Aucun trou dans le relief, aucun bâtiment flottant, aucune erreur de console.

| Image | Ce qu'on voit |
|---|---|
| `km-001.jpg` (km 0,7) | Le palais des Rois de Majorque, à droite, et les toits de Perpignan |
| `km-028.jpg` (km 27,6) | Le fort de Salses au pied des Corbières |
| `km-039.jpg` (km 38,6) | L'île des Sidrières, au milieu de l'étang de Leucate |
| `km-045.jpg` (km 44,6) | La falaise du cap Leucate, vue de la grève, la mer à droite |
| `km-069.jpg` (km 68,5) | La Robine entre deux étangs, avec des rubans clairs sur l'eau |
| `km-081.jpg` (km 80,9) | L'endroit le plus lourd : l'entrée de Narbonne par la Robine |

Les défauts, tous hors de ce qu'une route a le droit de modifier :

1. **Des rubans clairs, en éclats, sur la Robine et l'Agly** (vus aux km 14,6, 68,5 et 80,9) : sans doute l'axe du cours d'eau, dessiné à la même hauteur que la surface.
   D'autres routes signalent le même défaut. Il pèse plus ici : la Robine est suivie sur 15 km.
2. **Des arbres dans l'eau.** 5 436 arbres isolés sur 156 848 (3,5 %) sont dans une surface d'eau de la BD TOPO : 4 218 dans une eau intermittente, 1 218 dans une eau
   permanente. Deux groupes : les marais au bord de l'étang de Leucate (1 907 dans des lagunes intermittentes, dont 614 au km 29,7) et les lits de la Têt et de l'Agly, à sec
   une partie de l'année. Dans la nature, ces arbres y sont sans doute ; dans le jeu, l'eau est toujours pleine. Cela se voit au km 14,6, sur l'Agly.
3. **Le fort de Salses ressemble à un immeuble** : toit de tuiles et rangées de fenêtres, comme toute construction. C'est le grand monument de la route (km 27,9).
4. **Une eau un peu en pente** : la lagune intermittente du km 29,7 (carreau `694_6194`) suit un relief qui varie de 2,8 m. Peu visible. Les grands étangs sont plats à 1,2 m près.
5. **Un petit bois qui se lit comme une fosse sombre**, au loin, vu du km 29,5. Le relief n'a pas de trou là : c'est la façon de dessiner un bois dans un creux (non vérifié).

## Ce qui se lit dans le tableau de vol

**Le nom de la commune changera 34 fois entre les km 66 et 71,6**, de Narbonne à Gruissan et retour : la limite des deux communes suit la Robine, et la ligne aussi. C'est
exact, mais cela clignotera pendant treize minutes. Un remède possible, dans le jeu ou dans la fabrique : n'afficher une commune qu'après quelques centaines de mètres. À
trancher par l'agent principal. Le long du cap Leucate, la ligne sort de la commune et y rentre 60 fois environ, mais le nom reste « Leucate » : rien ne se voit.

## Les gares

Cinq villages d'abeilles et l'arrivée à Narbonne, dans `villages.json` ; leurs places, calculées, dans `sites.json` (2 Ko). Le tableau est dans
`referentiel/lignes/perpignan-narbonne/feuille-de-route.md`. `node outils/villages.mjs perpignan-narbonne --controle` : « 5 villages, every check holds ».

- **Répartition** : trois villages en bas (60 %), un entre deux (20 %), un en l'air (20 %) ; cinq sortes différentes, chacune une fois. La règle pour quatre à
  sept villages est tenue. Les sortes sont celles que l'outil propose, sans écart. Avec cette ligne, le réseau de cet arbre est à 44 %, 42 % et 14 %.
  Pour Torreilles et Port-la-Nouvelle, l'outil échange `stilts` et `barge` selon les routes déjà dans `dev` : sa proposition est celle du dernier `dev` repris.
- **Écarts** : 15 030, 15 010 et 15 020 m, puis 17,8 et 19,3 km. Les trois premiers touchent presque la limite basse de 15 km : les gares
  de Claira et de Salses ne peuvent bouger de plus de 30 m sans déplacer une voisine ; celle de Leucate a 2 780 m de jeu vers l'avant.
- **À la première gare**, ni le virage (0°) ni la zone de vol (1 067 m) n'a donné de note.
- **Ce qui n'a pas tenu** : pas de gare devant le fort de Salses (km 27,9). Il aurait fallu un village entre les km 3 et 13 ou aucun avant lui, et
  les deux écarts sortent de la limite de 15 à 25 km. Le village est au km 30, au pont dels Molins ; le fort est 2,1 km derrière. Pas de gare non plus sur l'étang de
  Leucate : autour du km 36,8, l'abeille vole à 5,5 m de l'eau, l'outil n'y trouve la place d'aucune sorte.
- **Une gare déplacée de 10 m** : à 15 020 m, un coin de l'auberge de Torreilles entrait de 5 m dans une cime isolée au-dessus de l'Agly. `--controle` ne le voyait pas ; le
  test de `check.mjs`, qui regarde tous les 25 cm, l'a refusé. À 15 030 m, tous les planchers sont libres.
- **Le 2026-12-30, la gare de Port-la-Nouvelle a encore avancé**, du mètre 62 840 au mètre 64 900, pour La Porte des Étangs ([fiche](../../villages/18-occitanie.md)). Écarts : 19,8 et 17,2 km ; c'est toujours une barge.
- **La gare de Port-la-Nouvelle a avancé de 1 140 m**, du mètre 61 700 au mètre 62 840. Vue dans le jeu, l'arrière de la barge disparaissait sous l'eau : la nappe y monte de
  0,9 m vers la berge. La barge tenait à flot dix mètres plus loin, mais à 35 m d'une route à quatre voies ; la règle en veut 100. Elle est maintenant sur l'étang de Bages, où l'eau
  est plate, à 527 m de cette route. Même sorte.
- **Les cinq vues de dessus ont été regardées** : aucun plancher n'a l'air mal posé. À Salses, la passerelle fait 19 m, la plus longue de la route, et la D900, à deux chaussées, passe à
  12,5 m du milieu de la maison la plus proche. À Perpignan, les maisons sont sur la place même. À Leucate, le village n'a que trois maisons.
- **Pour les routes voisines** : le premier village de `narbonne-montpellier` ne doit pas être une barge (`barge`), puisque celui de Port-la-Nouvelle en est une. Il n'est
  pas encore posé. Aucune route du réseau n'arrive à Perpignan.
- **Vus dans le jeu**, à l'arrêt : les cinq villages. **Pas vérifié** : ce qu'on y voit du phare, du fort ou du Castillet. La relecture a contrôlé les
  communes : la gare du km 15 est à Claira, et non à Torreilles, ce qui est corrigé. Le sens de « Molins » et la plaine de la Salanque viennent des
  connaissances générales de l'agent. L'absence d'un lieu réel du même nom n'a pas été cherchée.
- **Sorte neuve proposée** : aucune.

**Trois lieux ajoutés**, demandés par la relecture : la cathédrale Saint-Jean-Baptiste et Notre-Dame-la-Real à Perpignan, l'église de Port-la-Nouvelle. Ils sont dans la feuille de
route et, par leur clé de l'IGN, dans `fils.json`. `make.py trace`, relancé, les retrouve : 39 lieux au lieu de 36, toujours en 32 endroits ; toutes les autres mesures sont les
mêmes. Il place Notre-Dame-la-Real à 171 m, pour 174 dans la relecture. Le tracé, la ligne et les carreaux n'ont pas changé.

## Choix de l'agent

- Tout le tracé, et d'abord le passage par les étangs et le cap Leucate, à l'est de l'autoroute et de la voie ferrée.
- La côte du cap Leucate, déclarée comme fil par la couche `limite_terre_mer` : le cahier la disait encore jamais essayée. Elle a
  marché, en un morceau sans nom ; le nom est de l'agent. `marseille-manosque` s'en sert aussi.
- L'arrivée à Narbonne par l'est, en quittant la Robine après le pont de l'Avenir, pour finir dans le sens du voyage. On perd le dernier kilomètre de canal en ville.
- Ni un arbre, ni un bâtiment, ni un carreau corrigé à la main pour cacher les défauts ci-dessus.
- Le phare de Leucate (km 43,9) et le village (km 41,3) ont été vus et rendent bien ; faute de place, leurs images ne sont pas ici.

Aucune droite n'a eu besoin d'une ligne dans `ALLOWED`.

## Doutes

- **L'étang de Leucate** (km 32,7 à 40,3) : dix-huit minutes de vol à 5 m au-dessus de l'eau, avec trois îles. Beau ou monotone, à juger en volant.
- **La Robine dans la plaine** (km 72,8 à 80,8) : aucun lieu remarquable, seulement l'eau et ses arbres.
- **L'Espagne manque à l'horizon** : le relief de l'IGN s'arrête à la frontière, et la fabrique y lit la pleine mer, à 0 m. À plus de 25 km au sud de Perpignan, la crête tombe donc à
  pic de l'autre côté, jusqu'à 1 056 m d'un point au suivant. D'en bas, la crête française devrait le cacher (non vérifié) ; la carte du jeu, elle, le montrerait.
  Toute route près d'une frontière est concernée.

## Ce qui n'est pas vérifié

- La route n'a pas été volée d'un bout à l'autre, ni sur un vrai téléphone. Entre les images, seuls les chiffres ont été contrôlés.
- Le dernier kilomètre, la place et la cathédrale de Narbonne n'ont pas été vus : la page de mesure ne part pas plus près du bout que le km 81,1. La capture demandée là a été prise,
  mais l'outil a signalé qu'elle partait du même endroit que la précédente (« the slider moves nothing ») : c'est cette limite, pas un défaut de la route.
- L'horizon vers le sud, du côté de l'Espagne, n'a pas été regardé.
- Les images sont de jour, sans nuit ni pluie, prises sur une machine chargée : leurs temps d'image ne disent rien d'un téléphone.
- Aucune photo aérienne n'a été comparée au jeu.
- La durée de la première fabrication n'a pas été relevée.

## À reporter dans les fichiers communs

- `referentiel/SOURCES.md` : le paragraphe `perpignan-narbonne/`, depuis `referentiel/lignes/perpignan-narbonne/sources.md` ; les totaux de `carreaux/` (+ 259) et de
  `lointain/` (+ 66), moins ce que les routes voisines auront déjà apporté.
- `referentiel/SOURCES.md`, pour `villages.json` et `sites.json` : « villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` ».
- `referentiel/reseau.json` : Perpignan → Narbonne, à passer à l'état fait ; 82,1 km tracés pour 57,3 inscrits.
- `docs/passation.md` : l'état de la route, et les communes qui clignotent le long de la Robine.
- Les traductions : les noms des lieux, si le jeu les affiche.
- `narbonne-montpellier` et `carcassonne-narbonne` passent par le même nœud : les carreaux communs aux branches seront à comparer.
