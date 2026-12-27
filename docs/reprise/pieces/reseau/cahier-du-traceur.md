# Cahier du traceur — réseau des abeilles

Règles permanentes pour tracer et fabriquer UNE route du réseau. Elles valent pour chaque route,
la première comme la quarantième. Décidées par l'agent principal (game design), validées par OshOEz
dans leur esprit : « pas de tout droit, suis des fleuves, des vallées de montagne, passe par des
monuments ».

## 1. Ce qu'est une route

- Une route relie deux nœuds du réseau, dans le sens du voyage : vers Valensole.
- Un nœud est un point précis (lon, lat) partagé par toutes les routes qui y passent : le dernier
  point d'une route est exactement le premier point de la suivante. Les nœuds sont dans
  `referentiel/lignes/noeuds.json` (à créer avec la première route). Un nœud est un lieu qui a du
  sens, pas le centre géométrique de la commune. Paris : le point zéro des routes de France, sur le
  parvis de Notre-Dame (posé dans l'axe de la nef, à 60 m des tours : il ne bouge plus). Lyon : le premier point de la ligne `lyon-valensole` (ne pas le bouger).
- Une vallée se déclare par son cours d'eau. La BD TOPO n'a pas de ligne pour les crêtes ni pour les côtes : à la
  première route qui en a besoin, dis-le dans ton rapport avec ce que l'IGN offre, l'agent principal tranchera.
- Une route = un dossier `referentiel/lignes/<depart>-<arrivee>/` avec `trace.json` au format de
  `lyon-valensole` (`id`, `version`, `points: [lon, lat, nom|null]`), puis ce que la fabrique en tire.

## 2. Un tracé intéressant (le cœur du travail)

1. Jamais de tout droit. Chaque tronçon suit un fil réel et le nomme : un fleuve, une rivière, une
   vallée, un canal, une côte, une grande allée de forêt, un aqueduc bâti (un bois n'est pas un fil, voir § 4 ;
   crêtes : à trancher à la première route concernée).
2. Le tracé passe par des lieux qu'on reconnaît d'en haut : cathédrales, châteaux, ponts, aqueducs,
   confluences, gorges, cols, lacs, belvédères, grands monuments des villes. Une abeille vole bas :
   on passe AU-DESSUS ou LE LONG, assez près pour le voir (moins de 300 m pour un monument).
3. Dans une grande ville, on entre par son fleuve et on enchaîne ses monuments.
4. On préfère la vallée à l'autoroute, la rivière à la zone industrielle, le village au lotissement.
5. Le détour a un prix : une abeille vole 25 km/h. Longueur du tracé entre 1,15 et 1,6 fois la
   distance à vol d'oiseau entre les deux nœuds (Lyon → Valensole fait 1,38). Au-delà de 1,6 :
   couper le détour le moins beau.
6. Rythme : en moyenne un lieu remarquable tous les 15 km, jamais plus de 30 km sans rien.
7. Chaque route a UNE idée qui la distingue des autres (son fleuve, son relief, sa lumière) :
   l'écrire en une phrase en tête de la feuille de route.

## 3. Les données

- Positions et géométries : uniquement les données IGN déjà utilisées par la fabrique
  (`fabrique/ign.py`, `referentiel/SOURCES.md`), sous Licence Ouverte. Suivre un cours d'eau, c'est
  suivre sa géométrie IGN, pas un dessin de mémoire.
- Ta mémoire sert à choisir où passer (quels monuments, quelle vallée), jamais à donner une
  coordonnée : chaque lieu est retrouvé dans les données IGN avant d'entrer dans le tracé.
- Aucune autre source de données sans le dire dans ton rapport, avec sa licence. Aucune donnée dont
  la licence interdit la republication. Pas d'OpenStreetMap tant que ce n'est pas décidé.
- Le dépôt est public : aucun nom de personne, aucun nom de jeu, de film, de marque.

## 4. Les contrôles (un tracé paresseux ne passe pas)

L'outil de contrôle du tracé vit dans la fabrique (`fabrique/route.py`, `python3 fabrique/make.py trace <id>`).
`make.py ligne` et `make.py carreaux` refusent de fabriquer une route du réseau qui ne le passe pas. Il refuse une
route si (définitions précisées le 2026-12-27, après la relecture de la route 1) :

- **Tout droit.** Sur la ligne rééchantillonnée tous les 50 m (segments nuls ignorés), un tronçon de plus de 2 km
  tient dans un couloir de 30 m de part et d'autre de la droite qui joint ses deux bouts. Un zigzag de quelques
  mètres, des points doublés ou un arrondi des coordonnées ne changent donc rien à la mesure.
  Exception : un tronçon droit qui longe d'un bout à l'autre UN MÊME fil déclaré, à moins de 100 m, peut atteindre
  4 km, si ce fil est lui-même droit sur ce tronçon (il tient dans le même couloir de 30 m). C'est alors le fil qui
  est droit (un canal, une grande allée, un aqueduc), pas le tracé. Une rivière qui serpente autour d'une ligne
  droite, des ruisseaux qui la croisent ou deux fils mis bout à bout ne donnent pas cette exception.
  À savoir en dessinant : au bout d'un canal droit, tourne une centaine de mètres avant son extrémité ; un virage
  pris exactement au bout déborde du couloir et fait refuser le tronçon.
- **Longueur.** Le rapport longueur / vol d'oiseau sort de 1,15–1,6.
- **Les fils.** Moins de 60 % de la longueur est à moins de 400 m d'un fil déclaré, hors traversées de ville.
  Un fil ne compte que là où le tracé le suit d'une traite sur 2 km au moins : croiser cent ruisseaux et longer
  cent bosquets n'est pas suivre un fil. Les morceaux d'un même objet de l'IGN (un cours d'eau en plusieurs
  tronçons du même nom) font un seul fil ; deux objets différents n'en font jamais un. Un fil est un objet de l'IGN
  désigné par sa clé, et sa nature IGN doit être de celles du § 2.1 (cours d'eau, canal, plan d'eau, côte, allée,
  aqueduc visible) : une autoroute, une voie ferrée ou une ligne électrique ne sont pas des fils. L'outil
  affiche la nature et le nom IGN à côté du nom déclaré.
  Depuis le 2026-12-27 (4e relecture) : **un bois n'est plus un fil.** Une forêt est une surface, pas une ligne :
  la traverser suffisait à « suivre » sa lisière et celle de chaque clairière. Une forêt qui porte un nom reste
  un endroit où passer, pas un fil. **Un aqueduc enterré n'est pas un fil** non plus : un cours d'eau que l'IGN
  nomme « Aqueduc … » ne se déclare pas (celui de la Vanne fait 157 km sous terre de Paris à Sens) ; seul un
  aqueduc bâti, visible du ciel, se suit. **Une courte coupure ne casse pas la traite** : jusqu'à 100 m de suite
  à plus de 400 m du fil (un méandre coupé, un pont) ne séparent pas deux parties suivies du même fil ; ces 100 m
  ne comptent pas comme suivis. Si une route honnête de forêt ou de crête ne passe plus, dis-le dans le rapport
  avec la mesure : c'est à l'agent principal de trancher, pas à toi de contourner.
- **Les villes.** Une traversée de ville est déclarée entre deux lieux remarquables. Elle compte au plus 15 km,
  porte au moins un lieu remarquable déclaré tous les 3 km, et l'ensemble des traversées de ville ne dépasse pas
  20 % de la longueur de la route.
- **Le rythme.** Deux lieux remarquables consécutifs sont à plus de 30 km, ou la moyenne dépasse 15 km. Un lieu
  est un objet de l'IGN désigné par sa clé, dont la nature IGN est de celles du § 2.2 : édifice religieux, château,
  fort, tour, monument, arc, moulin, phare ; pont, viaduc, aqueduc ou barrage qui porte un nom ; lac, étang, cascade,
  confluence, source qui porte un nom ; col, gorge, sommet, cirque, falaise, belvédère qui porte un nom ; parc, jardin
  ou site classé comme lieu de culture ou de visite ; île qui porte un nom. Un nom ne suffit pas : une école, un
  lieu-dit, un bâtiment ordinaire ou un pont sans nom ne sont pas des lieux remarquables ; un monument aux morts,
  une stèle, une croix ou un calvaire non plus, même si l'IGN les range parmi les monuments. Une clé ne compte
  qu'une fois, et des lieux à moins de 300 m les uns des autres le long de la ligne comptent pour un seul : un
  château, sa chapelle et son parc sont un lieu.
  Depuis le 2026-12-27 (4e relecture) : un monument, un mégalithe ou un vestige doit porter un nom dans l'IGN
  (82 monuments sans nom ni détail passaient autour de la route 1), et une borne n'est pas un lieu remarquable.
- **La distance.** Un lieu remarquable déclaré est à plus de 300 m du tracé.
- **Les nœuds.** Les extrémités ne sont pas exactement les nœuds de `noeuds.json`. Un nœud écrit ne bouge plus :
  aucun outil ne réécrit `noeuds.json` à partir d'un tracé.

Chaque seuil est tenu par un test qui échoue si on le déplace, même de peu.

Les seuils sont des choix de l'agent principal : si un seuil est faux pour une route (plaine sans
rivière, par exemple), ne le contourne pas : dis-le dans le rapport, avec la mesure, et propose la
valeur. Ne baisse jamais un seuil toi-même pour faire passer une route.

Puis les contrôles qui existent déjà : `python -m fabrique.make ligne <id> --controle`,
`python -m fabrique.make carreaux <id>`, le contrôle des données de toute la ligne, les tests de la
fabrique, `node outils/check.mjs`. Budget du moteur inchangé : un carreau trop lourd se signale, il
ne se cache pas.

## 5. Ce que tu rends pour chaque route

1. `trace.json` + la ligne + les carreaux fabriqués, commités sur `feat/reseau`
   (un commit par changement cohérent, messages en français, jamais `--no-verify`, aucun push).
2. `feuille-de-route.md` dans le dossier de la route : l'idée de la route en une phrase, puis la
   liste des tronçons (km de début, km de fin, le fil suivi) et des lieux remarquables (km, nom,
   ce qu'on voit), en français avec accents.
3. Une image de contrôle du tracé (celle de `--controle`) et 6 captures du moteur réparties sur la
   route si le moteur sait ouvrir cette ligne, dans `fabrique/bruts/captures/reseau-<id>-*.png`.
4. Un rapport dans `.superpowers/reseau/rapport-<id>.md` : ce qui est fait, les mesures du contrôle,
   les nombres (km, carreaux, octets, durée de fabrication), ce qui n'est pas vérifié, les doutes.
5. Une ligne dans `.superpowers/reseau/journal.md`.

## 6. Comment travailler

- Tu peux lancer tes propres sous-agents (modèle opus, effort high) : un par recherche de lieux, un
  pour un regard neuf sur le tracé avant la fabrication. Tu restes responsable du résultat.
- Regarde l'image de contrôle toi-même avant de fabriquer : si le tracé a l'air d'une règle posée
  sur la carte, recommence.
- La fabrication est longue (environ 45 s par km) : lance-la en arrière-plan, journalise, vérifie.
- `/tmp` est presque plein : `TMPDIR` dans `fabrique/bruts/tmp` de ton arbre de travail.
- Ne touche à aucun autre arbre de travail que le tien. N'arrête que les programmes que tu as lancés.
- Un doute de game design (où passer, quoi montrer) : tranche, note « choix de l'agent », continue.
