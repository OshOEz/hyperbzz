# Passation

État au 2026-12-28. Ce document transmet ce que la conception a appris et qui ne figure
pas dans le document d'orientations. Tiens-le à jour quand l'état du projet change.

> **Avant de fusionner `dev` dans `main` : sauvegarder la base.** Depuis le 2026-12-28, `dev` porte le mode « villages abeilles », qui ajoute deux
> colonnes à la table des abeilles. La fusion dans `main` déploie toute seule, et une migration ne se défait qu'avec une sauvegarde d'avant.
> Les étapes sont dans [exploitation](exploitation.md). La sauvegarde est un geste d'OshOEz : aucun agent n'a les accès.

## Où on en est

| Étape | État |
|---|---|
| 1. Grandes orientations | Faites, validées par OshOEz le 2026-12-26 |
| 2. Dépôt public et cadre de contribution | Faits |
| 3. Explorations E1 à E10 | E2, E3, E4, E5, E7 et E8 terminées, recommandations à valider. E1 : l'essai tient 60 i/s sur l'iPhone d'OshOEz en WebGPU, même avec quatre fois les pixels de la page ; mesure par technique faite, seul le GTAO fait tomber la cadence ; appareil plus ancien, Android et repli WebGL2 à mesurer. E6 : choix d'OshOEz faits, 3D des 20 accessoires de départ et des 37 modèles du combat faite et validée ; robot Méca, Exo en corps entier et six armures en pièces faits et validés, avec leur rendu métallique. E10 (la course au souffle) : faite, recommandations à valider, **jamais essayée sur un téléphone**. E9 (le combat et les commandes de vol) : en cours. L'agent a lancé E9 plus tôt que prévu, et E10 sans attendre le oui d'OshOEz (choix de l'agent) |
| 4. Règles du jeu | [Direction et règles principales](superpowers/specs/2026-12-26-hyperbzz-regles-design.md) décidées par OshOEz le 2026-12-26 : « Elle vole sans toi ». Aucune question n'attend de réponse, hors celles qu'il a reportées ; les choix de l'agent y sont marqués. **La boucle a changé le 2026-12-27** : [les villages abeilles](superpowers/specs/2026-12-27-villages-abeilles-design.md), décidés par OshOEz, l'emportent sur ces règles. Leur lot 1, la route, est construit, avec la jauge de nectar et les animations de la gare, sur `feat/ensemble`, **pas encore joué par OshOEz** (« L'auberge, le choix et l'arrivée », plus bas) ; les lots 2 à 4 (fouiller, les rencontres, les hauts lieux) sont à faire |
| 5. Premier chantier : la ligne depuis Lyon | Choisi par OshOEz le 2026-12-26, à la place d'une première tranche près de Valensole. Le [plan](superpowers/plans/2026-12-26-ligne-lyon-valensole.md) est écrit, en quatorze lots (le vol libre au plateau est le lot 14), **pas encore validé**. Lots 1 (le socle), 2 (le tracé et la ligne, 318 km), 3 (les carreaux des 6 derniers kilomètres), 4 (le moteur au fil du vol), 5 (le voyage calculé) et 6 (les carreaux de toute la ligne) faits sur `feat/ligne-lyon`, 7 (la vue tunnel et le tableau de vol), 8 (le serveur) et 9 (le matin et l'arrivée) réunis sur `feat/matin`, **pas encore montrés à OshOEz** ; du lot 10 (la mise en ligne), le code et le document sont faits sur `feat/mise-en-ligne`, et le jeu tourne en production avec Coolify. Le code des lots 1 à 10 est réuni sur `feat/mise-en-ligne`. Le lot 12 (le carnet, la Feuille d'étape et ses cinq moments) est fait sur `feat/carnet`, relu, et réuni au panneau du mainteneur ; ses corrections ne sont pas encore relues, **rien n'est montré à OshOEz** (« Le carnet et la Feuille d'étape », plus bas). Le lot 13 (les objets au bord du chemin et le Sac à dos) est fait sur `feat/objets`, relu, corrections comprises, **rien n'est montré à OshOEz** (« Les objets au bord du chemin et le Sac à dos », plus bas) ; le lot 14 (la Sortie et le vol libre) est fait sur `feat/plateau`, **jamais essayé sur un téléphone, rien n'est montré à OshOEz** (« Le vol libre au plateau », plus bas) ; le lot 11 (la météo et la saison) est fait sur `feat/meteo`, relu, ses corrections pas encore, **pas montré à OshOEz** (« La météo et la saison dans le décor », plus bas) ; le budget du moteur tient dans toutes les vues comptées (« La ligne entière », plus bas) ; le lot 4 est mesuré sur un iPhone, deux seuils sur trois sont tenus (« La mesure du moteur », plus bas) ; le travail sur les images longues (ombres préparées par tranches, vue bornée, journal de la page de mesure) est fait et réuni sur `dev`, **son effet n'est pas mesuré sur un téléphone** |
| 6. Extensions | À faire |
| 7. Combat, après l'exploration E9 | Rencontré sur le chemin (OshOEz). Un premier lot au rythme, en déplacement automatique, le combat complet ensuite. E9 est faite ([résultat](explorations/e9-combat.md)), jamais jouée sur un téléphone ; elle couvre le cercle qui se resserre et trois pilotages du vol libre. La 3D de ses modèles est faite et validée par OshOEz ; le robot Méca et l'Exo s'y ajoutent, validés eux aussi |
| 8. Mode bêta semi-réaliste | **Commencé le 2026-12-27**, à la demande d'OshOEz : une première version derrière un interrupteur, sur `feat/realiste`, renommée « Texture » le même jour et devenue le rendu par défaut, Poly restant dans « Paramètres » (« Les modes Texture et Poly », plus bas). Le reste vient toujours en dernier. Un premier [essai jetable](explorations/beta-semi-realiste.md), demandé en avance par OshOEz le 2026-12-26, tient environ 60 i/s sur son iPhone. OshOEz en retient le semi-réaliste seul ; la passe 3 est faite (commit `5cbe22f`), pas encore mesurée sur téléphone |

L'état de chaque exploration et le lien vers son résultat sont dans le tableau de la section 8
du [document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md).

Le jeu a son socle depuis le lot 1 : TypeScript 7, Vite 8, traductions, tests et contrôle des types dans
`outils/check.mjs`. Depuis le lot 9, sa page est **le jeu**, et il lui faut le serveur (« L'auberge, le choix et l'arrivée », plus bas).
Sans serveur, `npm ci`, puis `npm run dev`, et l'une de ces adresses : `?page=mesure` ouvre la page de mesure, et
`?page=mesure&km=120` l'ouvre au kilomètre 120 ; son curseur va ensuite partout, de Lyon à Valensole. `?page=demo` ouvre la
démonstration, `?page=plateau` le vol libre, `?depart=3600` l'abeille en vol sur les 6 derniers kilomètres, 3 600 m plus loin. `?moteur=webgl` force le repli.
Pour une page privée : `npm run build -- --mode page` met tout dans `moteur/dist/`, et la mesure s'ouvre
sans adresse particulière ; elle porte maintenant 1 220 carreaux et reliefs, plus que les 511 d'une page hébergée. Vérifié
sous Chromium sans écran, en WebGL 2, et en WebGPU logiciel par `node outils/capture.mjs --webgpu`.

### La mesure du moteur

**Première mesure**, relevée le 2026-12-26 sur un iPhone (Safari, iOS 18.7), en WebGPU, 390 × 651 × 3, version `8ff9577`, page ouverte
15 min 25 s sans rechargement :

| | 25 km/h | ×20 |
|---|---|---|
| Image médiane | 17,0 ms (59 i/s) | 17,0 ms |
| 95e centile | 34,0 ms | 17,0 ms |
| Plus longue image | 192,0 ms | 51,0 ms |
| Au-dessus de 50 ms | 17 sur 44 672 | 1 sur 2 589 |

**Lecture** : deux seuils sur trois sont tenus, la médiane et les dix minutes sans rechargement. Le troisième, aucune image
au-dessus de 50 ms, est manqué 17 fois sur 44 672 à 25 km/h, et une fois à ×20. Or les carreaux arrivent vingt fois plus
souvent à ×20 : leur arrivée seule n'explique pas les images longues. Deux suspects, aucun prouvé : les render pipelines
compilés au premier dessin, et le système.

**Ce qui a changé ensuite** :

- la page de mesure tient un journal des images longues : l'instant, le kilomètre, les carreaux en préparation et ceux
  qui viennent d'apparaître, ce qui est dessiné pour la première fois, et les retours de veille. Il s'affiche à la fin, et
  « Copier les mesures » l'emporte ;
- shader warm-up : tout est compilé derrière l'écran de chargement, et un carreau n'apparaît qu'une fois ses meshes prêts.
  L'ancien niveau, ou le relief lointain, reste en place d'ici là ;
- un carreau qui échoue trois fois de suite est abandonné jusqu'à la réouverture du décor ; le relief lointain reste à sa place.

**Deuxième mesure**, le même jour, sur un iPhone (Safari, iOS 18.7), en WebGPU, 390 × 651 × 3, version `e332d17`, page ouverte
15 min 24 s sans rechargement :

| | 25 km/h | ×20 |
|---|---|---|
| Image médiane | 17,0 ms (59 i/s) | 17,0 ms |
| 95e centile | 18,0 ms (34,0 avant) | 17,0 ms |
| Plus longue image | 187,0 ms | 58,0 ms |
| Au-dessus de 50 ms | 20 sur 50 607 | 3 sur 2 587 |
| Triangles, maximum | 489 893 | 403 510 |
| Appels de dessin, maximum | 126 | 119 |

**Lecture**, après un vol complet dans un Chromium en WebGPU logiciel, où chaque objet créé sur la carte graphique est noté :

- **Les six images les plus longues, de 121 à 187 ms, vont avec un téléphone tourné trois fois sur le côté, puis redressé.** Le journal
  annonce des bâtiments au km 312,10 : un téléphone droit n'en voit aucun avant le km 312,66. Les 489 893 triangles ne s'approchent
  que couché, vers le km 316,42 ; droit, le maximum est de 403 514. Une seule hauteur de page explique les deux maximums : à
  844 × 270 à 280, le calcul donne à quelques triangles près les 489 893, et 126 à 127 appels de dessin vers le km 312,55, contre 121 au plus
  droit. C'est une déduction, pas une observation. À chaque changement de taille, la
  page recrée 90 Mo de textures, et le navigateur fait tourner la sienne : la part de chacun n'est pas connue.
- **Aucun render pipeline ni shader n'est créé en vol.** Seule la shadow map échappait à la préparation d'un carreau : chaque arbre
  ou bâtiment y recevait ses objets la première fois que l'abeille en approchait, jusqu'à onze dans une image. C'est peu de chose.
- **Quatorze images de 51 à 70 ms restent sans explication** : ni carreau, ni objet créé, ni retrait à ces endroits. Le navigateur,
  le ramasse-miettes (garbage collection) ou le système sont possibles, rien ne le prouve.

**Ce qui a changé depuis :**

- les objets de shadow map d'un carreau sont créés pendant sa préparation, huit par image à 60 i/s : un carreau détaillé
  paraît environ une demi-seconde plus tard. Après un arrêt ou une mise en veille, un téléphone en crée 64 au plus par image ; deux arrêts de
  suite font monter ce plafond (90 pour 187 puis 180 ms). Une machine lente à chaque image en crée davantage, sinon les carreaux n'arrivent
  plus (choix de l'agent) ;
- un téléphone qui tourne ne vide plus le canevas qu'une fois, et un changement de taille annoncé deux fois ne coûte rien ;
- chaque ligne du journal donne aussi le temps de notre mise à jour et de l'appel de rendu, les pipelines et les mégaoctets de tampons
  créés, les carreaux retirés, les changements de niveau et la nouvelle taille de l'image ;
- les maximums de triangles et d'appels de dessin disent à quel kilomètre et à quelle taille de page ils ont été atteints ;
- la page de mesure dit combien de temps les carreaux ont mis à être tous là, à leur niveau, après chaque ouverture du moteur (« Décor complet
  après »), et quelle part du vol s'est passée avec un carreau au moins dont rien n'était à l'écran (« Temps avec des carreaux manquants ») ;
- `node outils/capture.mjs --webgpu` échoue si un pipeline ou un shader est créé pendant que l'image est à l'écran, ou quoi que
  ce soit quand aucun carreau n'est en route.

**L'effet sur un téléphone n'est pas encore mesuré.** Dans le journal, un temps de mise à jour ou de rendu long désigne notre code. L'inverse
n'est pas vrai : ces deux temps ne mesurent que le dessin d'une image. La préparation d'un carreau, la réception de ses données et
le changement de taille se passent entre deux images, et c'est aussi notre code. Une image longue avec des temps courts :

- à côté d'un carreau en préparation ou d'une nouvelle taille, peut donc venir de nous ;
- sans l'un ni l'autre, désigne plutôt la carte graphique, le navigateur ou le système.

**Le budget** (450 000 triangles, 150 appels de dessin) tient dans toutes les vues comptées de la ligne, par le calcul (« La ligne entière », plus bas, dit
ce qui est compté). Avant, un téléphone couché le dépassait dès les six derniers kilomètres : il voyait jusqu'à 99° de large, et le
test ne regardait pas cette vue. Deux changements (choix de l'agent) : la vue ne dépasse plus 68° de large, comme sur un ordinateur, et les rangs sont
découpés en cellules de 62,5 m au lieu de 125 m. L'allègement des villes a ensuite tout fait baisser. Valeurs les plus hautes sur ces six kilomètres,
calculées comme à l'époque, à midi et sans tenue ; la dernière colonne est celle d'une étape de l'allègement, pas de l'état actuel :

| Écran | À la mesure | Vue bornée | Après les villes |
|---|---|---|---|
| Téléphone droit, 390 × 651 | 409 693 triangles, 121 appels | 394 149 et 120 | 239 526 et 85 |
| Téléphone couché, 844 × 390 | 494 719 et 156 | 445 840 et 144 | 319 571 et 113 |
| Téléphone couché, 844 × 340 | 520 180 et 159 | 445 840 et 144 | 319 571 et 113 |
| Ordinateur, 1280 × 800 | 453 421 et 145 | 445 840 et 144 | 315 151 et 113 |

**À surveiller au téléphone** : les objets d'un carreau sont créés d'un coup, dans une seule image. Le plus chargé de toute la ligne, `938_6309`, en a 470 ; avant
l'allègement des villes, le plus chargé des six derniers kilomètres en avait 570. Il en passe 80 au plus par la shadow map, contre 149.

La vue bornée se remet en cause, si OshOEz le veut :

| Issue | Ce que ça coûte |
|---|---|
| Borner la vue à 68° de large (état actuel, choix de l'agent) | Couché, l'image est plus serrée et l'abeille 1,4 à 1,5 fois plus grande ; sur un écran d'ordinateur 16:9, 1,1 fois |
| Enlever la borne : `WIDEST = 180` dans `moteur/src/camera.ts`, une seule ligne | Un téléphone couché voit plus large, donc dessine plus : à recalculer avec `node outils/budget.mjs` et `node outils/budget-tour.mjs`, car il reste peu de marge |

### La ligne entière

Depuis le lot 6, les 1 028 carreaux à moins de 1 km de la ligne sont là (le lot 14 en ajoute 13, autour de Valensole), avec 179 carrés de relief lointain : 88 Mo de JSON,
fabriqués le 2026-12-26 en 3 h 54, avec une seule erreur du service (HTTP 502). `python3 fabrique/make.py carreaux
lyon-valensole` les contrôle tous et répond `0 built`. Les dates d'édition, les trous du LiDAR et quatre corrections faites à la
main sont dans [`referentiel/SOURCES.md`](../referentiel/SOURCES.md).

- **Les emplacements d'objets** : 1 140 (871 arbres, 167 toits, 102 berges), soit un tous les 208 m en médiane. **Le plus grand
  écart est de 2 272 m**, à partir du kilomètre 309,7, soit cinq minutes et demie à 25 km/h ; quinze écarts dépassent 1 km. Le lot 13
  en a besoin.
- **Le budget du moteur tient dans toutes les vues comptées** (lot « villes », dans `dev` ; compté de nouveau le 2026-12-28 avec les animations de la gare et l'eau au loin, sans borne). Deux commandes comptent sans navigateur ce que dessine une vue,
  sur tous les cœurs de la machine, et **sortent en erreur avec les kilomètres** dès qu'une vue dépasse : `node outils/budget.mjs`, la vue habituelle tous les 20 m
  sur cinq écrans, et `node outils/budget-tour.mjs`, 144 vues tournées par lieu (tous les 10 degrés, à quatre hauteurs), tous les 20 m, sur trois écrans : une vingtaine de minutes. `--de 85 --a 100` pour un tronçon, `--pas 5` pour regarder de plus près.
  Là où il reste moins de 9 000 triangles ou de 6 appels, elles comptent aussi les mètres d'à côté. Une troisième, `node outils/budget-plateau.mjs`, fait de même pour le vol libre.
  - **Ce que le compte contient** : le zoom, de la distance habituelle, d'aussi près et d'aussi loin (9 m) qu'il va ; `node outils/budget-tour.mjs --recul 7` compte à une seule distance ; les ombres de l'heure la plus lourde (le vrai volume de la shadow map, toutes les demi-heures des deux solstices et d'un équinoxe,
    lune comprise), la pluie et la neige ensemble, le tube, la terrasse qu'elle vient de quitter, la gare à côté (7 appels et 1 134 triangles, à 69 m d'un village au plus), un objet au bord du chemin et la tenue la plus lourde (27 appels et 29 804 triangles à eux
    tous ; un test les recompte sur les vrais modèles), et le moment où un carreau change de niveau de détail.
  - **Ce qu'il ne contient pas** : les vues entre deux pas de 20 m ou de 10 degrés (à cinq endroits serrés, un pas de 5 degrés ajoute au plus 3 000 triangles) ; les images par seconde ; et un modèle ajouté plus tard, que le test signalera s'il est plus lourd que les autres.
  - **Limite connue : le kilomètre 235,156.** Sur moins de 8 m de ligne, la vue tournée à un angle précis montait à 461 271 triangles, puis à 455 351 à 114 degrés une fois la tenue et la terrasse maigries. Recompté
    tous les demi-degrés le 2026-12-28, l'eau au loin comprise : **457 017 à 114,5 degrés**, sur ordinateur, pendant qu'un carreau change de niveau, 1,6 % de trop. Tous les 10 degrés, à chaque mètre de 235,150 à 235,162, le compte ne le voyait pas. D'autres
    pointes aussi étroites sont possibles là où un arbre ou un bâtiment change de forme. **À faire après la mise en ligne** : mettre ce lieu dans le test, compter à un pas plus fin aux changements de forme, et regagner le dépassement.
  - **Recoupé dans un navigateur** : à six vues, la carte graphique reçoit 9 500 à 10 500 triangles et 3 à 4 appels de moins que le compte, qui garde de la place pour la
    pluie et pour seize nuages.

  Au pire des lieux comptés sur toute la ligne, tout compris :

  | Écran | Avant le lot, compté de la même façon à midi et sans rien de plus | Vue habituelle | Vue tournée |
  |---|---|---|---|
  | Téléphone droit, 390 × 844 | 745 639 triangles, 150 appels | 349 489 et 121 | 360 312 et 125 |
  | Téléphone droit, 390 × 651 | 747 559 et 164 | 364 680 et 127 | pas compté |
  | Téléphone couché, 844 × 390 | 1 040 917 et 202 | 425 107 et 138 | 428 062 et 143 |
  | Ordinateur, 1280 × 800 | 1 040 917 et 202 | 431 107 et 138 | 433 625 et 143 |

  Rien n'a changé dans `referentiel/`, ni le budget. En large, **aux seuls lieux comptés**, la marge est de 7 appels et d'environ 16 000 triangles sur la ligne ; en vol libre sur le plateau, de 7 appels et d'environ 12 000 triangles au pas de la commande. Entre deux lieux comptés, elle peut être nulle (la limite connue, plus haut) : **tout ajout au décor doit repasser par ces commandes.** Jusqu'au 2026-12-28, le compte ne
  regardait qu'une direction tous les 30 degrés et un lieu tous les 100 m : il manquait des vues à 473 460 triangles, vers le kilomètre 303.
- **Comment** (choix de l'agent, dans `moteur/src/build/`, `scene/` et `stream.ts` ; les techniques sont dans le lexique 7.1) :
  - le sol et la canopée d'une cellule se dessinent d'un seul appel, et les cellules d'un carré de 500 m aussi, dès qu'il est à 250 m. Rien ne change à l'image ;
  - **un grand mesh n'est dessiné que de sa première cellule en vue à la dernière** : ses cellules y sont rangées le long d'une courbe de Hilbert, et la même règle vaut pour les carreaux de niveau 1, le relief lointain, l'eau et
    les bâtiments du fond. Jusqu'à 76 000 triangles de moins par image, sans un appel de plus ; en WebGL, 72 vues comparées avec et sans, dans les deux rendus, n'ont pas un point de différence ; en WebGPU, au plus 494 points isolés sur un million changent, dans le relief lointain, et rien ne manque ;
  - les facettes cachées à l'intérieur d'un nuage ou d'une couronne ne sont pas construites ;
  - l'ombre des arbres est faite par une forme à part, commune à toutes les espèces, en 15 triangles. Un objet dont l'ombre ne peut pas tomber dans la vue n'en fait pas ;
  - un mur collé à la maison voisine n'est pas dessiné ; les nuages hors du champ non plus ;
  - dans un carreau complet, à partir de 400 m, un bâtiment perd ses petits décrochements et les cabanons disparaissent, mais **il garde son toit en pente et ses fenêtres** ; à partir de 250 m, les routes
    d'un carreau qui en a beaucoup sont de simples rubans. **Un carreau de niveau 1 est toujours simplifié, même de près** : l'abeille en a un à moins de 100 m sur 3,2 % de la ligne ;
  - un relief au pas de 5 m se joint deux à deux là où il s'écarte de moins de 1 m, ce qui le ramène au pas habituel ; au niveau 1, c'est 1,5 m ;
  - un quatrième carreau complet n'arrive qu'une fois l'ancien parti. `fullTiles` reste à 3.
- **Ce qui se voit encore, à juger par OshOEz** (choix de l'agent, faute de budget ; les paires d'images avant / après sont jointes au rapport du lot) :
  - **dans un bois serré** (90 arbres et plus d'une espèce dans une cellule de 125 m), un arbre prend sa forme lointaine à 24 m de la cellule au lieu de 40. Les vergers aussi : c'est là que cela se voit le plus, au kilomètre 217,82. Partout, un arbre proche a de nouveau toutes ses branches, comme avant le lot ;
  - **leur ombre** est un hexagone aux bords droits ;
  - **le sol des carreaux au pas de 5 m** a de plus grandes facettes, comme les autres carreaux.
- **Un carreau de village se prépare plus lentement** : 135 ms au lieu de 91 pour `939_6308`, sous Node, parce que ses bâtiments sont construits deux fois, de près et de loin. Une ville au niveau 1
  gagne un peu. C'est dans le Web Worker : aucune image n'attend.
- **La page gardait en mémoire les carreaux qu'elle avait quittés : c'était une fuite, elle est corrigée.** three.js garde un objet, et tous ses
  tableaux, tant que l'objet lui-même n'a pas dit qu'il s'en va (`dispose()`) ; seule sa géométrie le disait. Mesuré sous Chromium, format
  téléphone, après garbage collection, en vol sans saut du kilomètre 80 au kilomètre 100, Valence comprise : avant, de 79 à 486 Mo, soit 20 Mo de plus
  par kilomètre ; maintenant, **entre 75 et 102 Mo, et 77 Mo à l'arrivée**, plus 54 à 82 Mo de tampons de la carte graphique. En repassant quatre fois par les trois
  lieux les plus lourds, la page retombe chaque fois au même chiffre. `--tous-les` échoue si elle garde plus de 200 Mo (choix de l'agent).
- **La ligne entière a été vue dans un navigateur** le 2026-12-27, format téléphone, un arrêt tous les 5 km, sur une seule page qui n'est jamais tombée
  (`node outils/capture.mjs --page mesure --tous-les 5km --ecran telephone`, 18 minutes) : 64 arrêts, 248 521 triangles et 77 appels au plus à midi, sans hausse de mémoire, aucune erreur. La page
  passe d'un arrêt au suivant : elle ne vole pas les 318 km.
- **Les dix-sept carreaux les plus lourds, comparés à la photo aérienne** : bâtiments, routes, bois et cultures sont au bon endroit partout. Rien
  n'est corrigé dans les données. Ce qui est faux, à reprendre dans la fabrique :
  - des ponts et des bateaux à quai pris pour des arbres au-dessus de l'eau : `846_6493` (90 arbres, jusqu'à 24,5 m), `844_6442` (82),
    `863_6305` (46, le long d'un pont sur la Durance, dont les bancs de gravier sont donnés comme de l'eau), `841_6519` (18, et deux théâtres antiques
    donnés comme des bâtiments fermés) ;
  - des ruisseaux enterrés dessinés en surface, sous des maisons : `922_6302` (192 m), `863_6306` (48 m), `850_6333` (15 m, et deux bassins sur un
    lotissement), `849_6428` (2 m), et l'embouchure couverte de `846_6493` ;
  - `844_6509` : une cinquantaine d'arbres sur un terrain de gravier nu ;
  - des bassins douteux : il en manque un sur `923_6307`, il y en a un de trop sur `901_6291` (un chantier) et peut-être sur `891_6295` (un jardin).

  Justes : `844_6338`, `841_6520`, `877_6297`, `844_6441` et `844_6419`. Les voies ferrées manquent partout : aucune couche ne les donne.

### Le voyage et la démonstration

Depuis le lot 5, le voyage se calcule à partir du soleil et du vent (`commun/sun.ts`, `weather.ts`, `flight.ts`), par
le même code pour le serveur et pour le téléphone, et la scène suit le vrai soleil. **La démonstration** montre une
journée de vol en moins d'une minute : `?page=demo`, ou `#demo`, qui marche aussi sur la page privée. Elle
part seule, un 21 juin au lever du soleil, de Cavaillon, au kilomètre 224, la jauge pleine (choix de l'agent) :

- « Vent de face » : la météo enregistrée à Lyon le 18 décembre 2026. Elle arrive à Valensole vers 10 h 30.
- « Sans vent » : elle arrive trois quarts d'heure plus tôt, vers 9 h 43. Dans les deux cas, la page montre ensuite le soleil passer jusqu'à la nuit.
- Un bouton passe de l'une à l'autre ; sans y toucher, elles se suivent. Hors des 6 derniers kilomètres, qui seuls avaient un
  décor au lot 5, le mode vision montre la ligne vue du dessus.
- L'horloge a trois vitesses, affichées à côté de l'heure (choix de l'agent) : ×4 800 sur la carte, ×30 au-dessus du décor,
  ×4 000 une fois arrivée. OshOEz trouvait la carte trop longue : le vol en 3D dure 33 secondes avec le vent et
  29 sans vent, sur des journées de 47 et 43 secondes. Le vent de l'image reste celui de l'entrée dans le décor.
- À ×30, elle traverse un carreau en 5 secondes. À 2 ou 3 images par seconde, comme en rendu logiciel, les carreaux n'arrivent pas à temps et
  l'on voit surtout le relief lointain. `node outils/capture.mjs --page demo` arrête donc la journée avant chaque image du décor, jusqu'à ce que
  tous les carreaux soient là : il vérifie ce que la démonstration montre, pas qu'une machine lente la suit.
- Arrivée, elle garde sa pose de vol : la terrasse, le café et le sommeil ne sont que dans le jeu.

### Les deux vues et le tableau de vol

Depuis le lot 7, la démonstration s'ouvre sur la **vue tunnel** : l'abeille dans son tube, sans paysage, et le tableau de vol en
carte de voyage. Le bouton « Vision » montre le paysage, « Tableau de vol » en revient, au même endroit dans les deux vues, « Tube dans le paysage », dans « Paramètres », y montre la paroi
translucide et ses anneaux, « Crédits » ouvre les sources et les licences. **Décidé par OshOEz le 2026-12-27** : le lien « Météo : Open-Meteo.com » a
disparu de tous les écrans ; « Sac à dos » est dans les deux vues. **Depuis le 2026-12-30 (OshOEz)**, « Crédits » est un lien en bas de « Paramètres », y compris
avant la naissance et en vol libre ; il reste aussi dans le profil. La mention d'Open-Meteo et de sa licence est donc à deux touchers de la carte, et un test l'y garde. E4, section 10,
lisait la règle plus strictement : un lien à côté de toute météo affichée.

| Fichier, dans `moteur/src/` | Ce qu'il fait |
|---|---|
| `live.ts` | Où elle est entre deux réponses du serveur. L'heure du téléphone ne compte pas, seulement le temps écoulé |
| `ui/deck.ts` | Les six valeurs. `show(reading, outlook, localNow)` : la démonstration et le jeu s'en servent |
| `ui/buttons.ts` | Les boutons et la vue choisie ; les lots suivants y ajoutent les leurs |
| `ui/credits.ts` | La page de crédits, et la bulle qui dit d'où vient une valeur |
| `scene/tunnel.ts` | Le tube : 2 appels de dessin et 4 032 triangles, seulement quand on le voit |
| `style.css` | L'habillage : encres, polices, cadre gradué. Les prochains écrans d'information le reprennent |

Choix de l'agent, à corriger au besoin :

- les anneaux défilent à la vraie vitesse, dans le temps de l'image et non dans celui de la journée accélérée : à ×30, ils
  clignoteraient. En temps réel, c'est la même chose ;
- dans la vue tunnel, les carreaux continuent d'arriver, pour que le paysage soit prêt quand on le demande. Coût : le même
  téléchargement que le mode vision, 50 Ko par kilomètre environ ;
- toucher une valeur ouvre sa bulle (règles, section 6.1) ;
- la caméra de suivi, celle du lot 4, regarde un peu de côté : sur un téléphone tenu droit, le bout du tube sort du cadre à
  droite. Il se voit sur un écran large ;
- Gentium Book Plus n'est là qu'en italique gras (367 Ko) : son nom est réservé, donc on ne peut pas l'alléger sans le renommer ;
- si le système demande moins d'animations, les anneaux ne défilent pas.

**La rangée des boutons.** OshOEz, le 2026-12-27 : « il faut une cohérence entre la position du bouton vision et mode tableau de vol (malle aussi) », « Au lieu
de malle on met un sac a dos (icone ou image) et on renomme ». De droite à gauche : le bouton de la vue, puis le sac, au même rectangle dans les deux vues ;
puis ce qui est propre à chacune, l'engrenage et « Carnet » sur le tableau de vol, rien sur le paysage. `node outils/capture.mjs --page rangee` lit les
rectangles sur onze tailles d'écran, en français et en anglais, en dix secondes : le même endroit à un pixel près, 44 px au moins, et rien qui se
recouvre, la petite carte, « Recentrer », le bouton du moment et la proposition de Poly comprises. Choix de l'agent :

- le bouton de la vue a la largeur de « Tableau de vol » dans les deux vues ; sur un téléphone, le sac est une icône seule, avec son nom pour un lecteur d'écran ;
- sur un ordinateur, la rangée est en bas à droite de l'écran, sur l'image, et non plus sur la carte : c'est le prix du même endroit dans les deux vues ;
- « Sac à dos » et l'accessoire « Sac à dos de randonnée » se rencontrent sur le tampon et dans le panneau du sac. Le code dit toujours `trunk`.

Une ligne qui traverse un nouveau département demande son nom dans `traductions/`
(`department.<code>`), et un test le vérifie.

Cinq scénarios météo réels sont dans `serveur/scenarios/` ; l'adresse d'historique qu'E4 n'avait pas pu joindre a répondu.

### Tourner autour d'elle

Depuis le 2026-12-27, glisser sur l'image tourne la vue autour de l'abeille, dans le paysage et dans le tube, et « Recentrer », un petit bouton rond en bas à gauche (OshOEz, le 2026-12-30 ; avant, en haut à droite), la ramène.

- **Pourquoi le geste manquait** : il n'a jamais été dans le jeu. Les essais (rendu E1, assemblage, bêta semi-réaliste) l'avaient. Le lot 4 a
  réécrit leur `bindTouch` dans `moteur/src/touch.ts` (commit `713fe01`) avec le seul toucher sur un arbre, que le plan demandait ; ni le
  plan ni les règles ne parlaient de la vue. Aucun lot suivant ne l'a cassé.
- **Où c'est** : `touch.ts` suit le doigt, `createOrbit` dans `camera.ts` retient la vue choisie, `scene.ts` la donne à la caméra, `main.ts` tient le
  bouton. Mêmes sens et mêmes limites que dans les essais. À 5,2 m d'elle la vue ne touche rien : la ligne passe 5,5 m au-dessus de tout.
- **La vue revient toute seule** (OshOEz, le 2026-12-30) : 10 s sans geste (`IDLE` dans `touch.ts`) remplissent une jauge autour de « Recentrer », puis la vue
  revient en douceur (camera easing, départ lent : `pace` dans `camera.ts`), d'un coup pour qui demande moins d'animations. Choix de l'agent : tout geste sur la vue
  remet la jauge à zéro, y compris un doigt posé sans bouger ; elle s'arrête sous un dialogue ou page cachée ; un appui recentre tout de suite, comme avant. Le Sac à
  dos ouvert ne suit pas la vue tournée, puis la rend.
- **La place du bouton** (OshOEz, le 2026-12-30 : partout en bas à gauche) : le même rectangle dans toutes les vues, dans le coin, à la hauteur de la rangée, qui ne bouge pas ; `--page rangee` le
  vérifie. Choix de l'agent : dans un rejeu, le bouton du retour raccourcit de 56 px tant que « Recentrer » est là ; sur un téléphone couché, le bouton du moment commence à sa droite ; sous
  352 px de large, le profil s'efface tant que « Recentrer » est là : à 320 px il manque 31 px pour les deux.
- **Un objet la reprend, une fois** : dans le paysage, dès qu'un objet se touche, la vue revient d'elle-même à celle qui le montre, en douceur, ou d'un
  coup pour qui demande moins d'animations. « Une lueur au bord du chemin » y ramène toujours. Si le joueur tourne encore et cache la lueur, la vue
  lui reste (choix de l'agent) : la phrase « Touche la lueur… » s'efface avec elle, et « Recentrer », un vrai bouton, la ramène.
- **Dans le tube aussi** (choix de l'agent) : le jeu s'ouvre là. La vue passe hors de la paroi (4,2 m de rayon), qui reste nette vue du dehors. Les
  règles, section 5.5, y prévoient « Balayer sur son abeille » pour une Figure, facultative : les deux gestes seront à départager.
- **Au repos à une halte**, le doigt la fait s'envoler (« Le vol libre autour des villages », plus bas) : la vue ne s'y tourne plus. Elle se tourne encore à une auberge de fortune, et en voyage.
- **En vol libre**, un doigt pilote : pas de rotation, et y entrer recentre la vue. Deux doigts zooment et lâchent la direction (choix de l'agent) ; « Recentrer »
  y est aussi en bas à gauche.
- **Le zoom** (OshOEz, le 2026-12-27 : « On peut zoom et dezoom (reinit avec le bouton de recentrage ») : deux doigts, la molette, les touches `+` (ou `=`, la
  même touche sans majuscule) et `-`. « Recentrer » défait rotation et zoom ; un objet à portée aussi. Un geste né sur un bouton ou sur la petite carte ne zoome rien.
- **Les bornes du zoom** (choix de l'agent) : au plus près, elle remplit la moitié de la hauteur, soit 2,6 m sur un téléphone droit (5,2 m sur un écran très bas, où c'est déjà le cas) ; au plus loin 9 m, au lieu de 5,2 m d'habitude ;
  jamais sous 4,4 m quand elle se repose sur la terrasse, même un instant, et la vue y reste quand elle repart. Sans effet dans le tube et sac ouvert. Une touche vaut × 1,15.
- **Le budget aux bornes** tient aux lieux comptés de la ligne et du plateau, compté avec le lot « villes » : **9 m reste la borne** (choix de l'agent). À dix lieux serrés, sept distances entre les deux bornes, comptées avant le dernier allègement du lot, ne
  donnent rien de plus lourd que le pire des bornes et de la distance habituelle, à un appel près (« La ligne entière », plus haut).
- **Au repos, le mur du chalet cache l'abeille** sur environ un quart du tour, et le toit la cache vue de haut. Rien n'est traversé. C'est ce que
  montre l'attente à Lyon, avant le premier départ.
- **Il manque** un moyen de tourner la vue au clavier : seuls le zoom et « Recentrer » s'y atteignent.
- **Le budget** (450 000 triangles, 150 appels) tient dans les vues tournées comptées, un lieu tous les 20 m et 144 vues par lieu, avec le tube, la terrasse, un objet et une tenue, à
  l'heure la plus lourde, d'aussi près et d'aussi loin que le zoom va : au pire 433 625 et 143 sur ordinateur, 360 312 et 125 au téléphone droit. Avant l'allègement des villes, une vue tournée au moins dépassait à 991 lieux sur 1 272 sur ordinateur, à 212 au téléphone droit.
  `node outils/budget-tour.mjs` refait le compte et échoue si une vue dépasse ; un test regarde des lieux serrés. Un endroit dépasse entre deux lieux comptés, au kilomètre 235,156 (« La ligne entière », « Limite connue »).

- **Le vérifier** : `npm run build && node outils/capture.mjs --parcours vue`, et `--parcours objet` pour l'objet qui reprend la vue.

### Le serveur

Depuis le lot 8, `serveur/` garde chaque ruchée dans une base PostgreSQL, rattrape l'abeille d'après la vraie météo et répond
au jeu : créer ou rouvrir une ruchée, redonner le numéro secret, lire l'état, faire partir l'abeille vers une halte, faire partir une sœur. Un arrêt ne fait
rien perdre : au redémarrage, elle est là où elle aurait été.

- **Le lancer** : copier `.env.exemple` en `.env`, y tirer un poivre, puis `node --env-file=.env serveur/main.ts`. Il n'écoute
  que sa machine, port 8787 ; `npm run dev` lui relaie `/api`.
- **Les réglages** : `HYPERBZZ_PEPPER` (obligatoire ; le perdre, c'est perdre toutes les ruchées), `HYPERBZZ_DATABASE_URL`
  (obligatoire en production ; sans elle ailleurs, une base locale dans `base-locale`),
  `HYPERBZZ_PORT`, `HYPERBZZ_ADMIN`, `OPEN_METEO_URL`, `OPEN_METEO_KEY`. Pour un essai accéléré, refusé en production :
  `HYPERBZZ_SPEED=600 HYPERBZZ_SCENARIO=vent-de-face`, dans un autre dossier.
- **Un seul serveur par base** : un verrou, pris au démarrage et gardé jusqu'à la fin. Si sa connexion tombe, le serveur s'arrête et la
  plateforme le relance (choix de l'agent).

**La base** (OshOEz, le 2026-12-27 : « est ce qu'on peut pas faire le stockage des data dans une bdd persistante ? » ; le reste est un
choix de l'agent). PostgreSQL 17 par `pg` en production ; PGlite 0.4.6, le même PostgreSQL (17.5) dans Node, pour les tests et sur sa
propre machine. **Un seul SQL**, dans `serveur/store.ts`. PGlite 0.5 et 0.6 embarquent PostgreSQL 18 et 19 : ne pas monter avant la
production.

| Fichier | Ce qu'il fait |
|---|---|
| `serveur/database.ts` | Ouvre la base, l'une ou l'autre, prend le verrou, fait les transactions |
| `serveur/store.ts` | La forme de la base (`VERSIONS`) et tout le SQL |
| `serveur/database.fake.ts` | Pour les tests : un PGlite par fichier de tests, une base vide par test, et PGlite derrière un port pour essayer `pg` |

- **Lire puis écrire une ruchée passe par `store.withHive`** : une transaction qui tient la ligne de la ruchée. Deux demandes sur la
  même ruchée attendent leur tour ; sans elle, deux touchers rapides donneraient deux fois le même objet. Lire l'heure **dedans**, et
  n'y attendre rien d'autre que la base : jamais la météo.
- **Une écriture qui peut échouer sans arrêter le reste** passe par `held.attempt` : PostgreSQL refuse sinon tout ce qui suit.
- **Essayé sur un vrai PostgreSQL 17.10**, le 2026-12-27, hors dépôt : le second serveur refusé, les courses de `find`, `world` et `sister`, la
  session du verrou coupée, la reprise d'un fichier SQLite, une sauvegarde restaurée. PGlite n'a qu'une session : `npm test` seul ne le montre pas.
- `npm test` garde une base déjà installée dans `node_modules/.cache` : la première fois est plus lente.

Ce que les lots suivants doivent savoir :

- **Une ruchée déjà ouverte** : la créer une seconde fois répond 409, `has-hive`, sauf si la demande dit `replace: true`. La page
  montre alors le numéro à noter avant de la remplacer.
- **Le tracé** : le serveur annonce la version qu'il utilise, et la page se rouvre si elle change. `line_version`, gardée avec
  l'abeille, est celle sur laquelle elle vole : le serveur refuse de démarrer si une abeille en chemin vole sur une autre (choix de
  l'agent). Changer de tracé demande donc d'écrire d'abord le déplacement des abeilles ([exploitation](exploitation.md)).
- **Une météo lente** ne fait plus attendre qui a déjà une prévision : la suivante arrive derrière. Sans prévision du tout, un
  joueur dont l'abeille est posée attend 6 secondes au plus. Une abeille en vol dont une maille est inconnue, ou qui a plus d'une
  heure de retard, attend la vraie météo : son trajet s'écrit pour de bon.
- **Une erreur qui dure** s'écrit une fois en entier, puis son compte, une fois par heure (`serveur/log.ts`).

Pas vérifié : beaucoup d'abeilles à la fois, Open-Meteo au-delà d'un seul vrai appel.

### La mise en ligne

Le jeu tourne en production avec Coolify, sur la branche `main`. Tout est dans [exploitation.md](exploitation.md) : installer, mettre à jour,
restaurer, lire les journaux, désinstaller. OshOEz a décidé le 2026-12-26 que le jeu va sur une machine qu'il a déjà, à côté d'un
autre projet : le jeu y est un invité, derrière le frontal en place.

- **Le serveur sert aussi le jeu** : `npm run build`, puis `node --env-file=.env serveur/main.ts`, et `http://localhost:8787`. La
  page passe sous une content security policy stricte : ni style ni script écrit dans `moteur/index.html`, un test y veille.
- **Les adresses** : `HYPERBZZ_FRONT` nomme le frontal, seul cru sur l'adresse des joueurs : une adresse IP, la plage de son réseau, ou plusieurs entre virgules. Sans
  lui, l'en-tête est ignoré.
- **Les sauvegardes** sont le rôle de la plateforme qui tient la base ; le jeu n'en fait plus ([exploitation](exploitation.md), «
  Sauvegarder »). Aucune de celles de la plateforme n'a encore été restaurée.
- **L'envoi** : `outils/deployer.mjs --vers <cible>`, avec `--essai` pour voir sans envoyer. Si la nouvelle version ne répond pas, il remet
  celle d'avant. Ses tests n'utilisent que des dossiers locaux.
- **Changer la forme de la base** : ajouter une entrée à `VERSIONS`, dans `serveur/store.ts`. La version d'avant ne sait plus ouvrir la
  base, et le serveur n'en garde pas de copie : une sauvegarde d'abord ([exploitation](exploitation.md), « Revenir en arrière après une
  migration »).
- **Voir le jeu en place** : `node outils/capture.mjs --url <adresse>`.
- **Le chemin à conteneurs** : OshOEz a demandé de mettre le jeu dans Coolify, comme le reste de sa machine. Le `Dockerfile` décrit
  l'image, `docker-compose.yml` dit à la plateforme comment la lancer, et [exploitation](exploitation.md), « Avec une plateforme à conteneurs (Coolify) », dit quoi remplir. Le chemin
  systemd reste, au choix ; il lui faut maintenant une base PostgreSQL joignable.
- **Le déploiement par GitHub Actions** : demandé par OshOEz le 2026-12-27. Fusionner `dev` dans `main` lance
  `.github/workflows/deploiement.yml`, seul workflow du dépôt : GitHub construit l'image et la pousse dans GHCR, Coolify la tire, et
  l'exécution n'est verte qu'une fois que le site sert ce commit (`GET /api/version`). Il lui faut les quatre secrets de l'environnement
  `production`, que GitHub ne donne qu'à `main` ([exploitation](exploitation.md), « Mettre à jour avec
  GitHub Actions »). **Jamais lancé pour de vrai** : le script n'a été essayé qu'avec de fausses réponses. Il ne lance pas les tests : la
  question P4 reste ouverte.

**Reste à faire à la main sur la plateforme**, par l'agent coordinateur : passer l'application en place à l'image de GitHub
([exploitation](exploitation.md), « Passer l'application en place à l'image de GitHub »), si ce n'est pas déjà fait. **PostgreSQL est en place** : le serveur refuse de démarrer sans lui en
production, et le déploiement du 2026-12-28 est vert (déduit par l'agent, à confirmer par OshOEz). L'ancien fichier SQLite ne se reprend plus : `serveur/importer.ts` et son réglage sont retirés. Le volume `donnees` le garde
encore : sa sortie de `docker-compose.yml` viendra après. Trois pièges : le nom du volume en place, à
copier avant le premier déploiement ; ce qu'il faut relever avant de commencer, sans quoi le retour est impossible ; et `HYPERBZZ_FRONT`,
dont les plages changent avec les réseaux.

**Reste à faire avec OshOEz** (étapes 4 et 5 du plan) : restaurer une sauvegarde pour de vrai, surveiller un voyage
entier. Il faut savoir : le sous-domaine, qui garde le poivre, et si l'autre projet appelle aussi Open-Meteo, dont le quota gratuit
compte par adresse IP.

Pas vérifiés : systemd, nginx, Caddy, Traefik, ssh, la construction de l'image par GitHub, `docker-compose.yml` dans
Coolify, la ressource PostgreSQL de la plateforme et ses sauvegardes, `X-RateLimit-Cost` additionné sur une vraie journée.

### Le panneau du mainteneur

OshOEz a demandé le 2026-12-26 un panneau d'administration, puis, le 2026-12-27, de le refaire en entier sans le consulter : une grande
carte de ses abeilles, le détail au toucher, une page de couverture de la cartographie. La
[conception](superpowers/specs/2026-12-27-panneau-design.md) est écrite et **construite, réunie à `dev` par la PR #30, pas encore vue par
OshOEz**. La page `/admin.html` lit, et ne change rien. Elle est éteinte sans la clé `HYPERBZZ_ADMIN`
([exploitation](exploitation.md), « Le panneau du mainteneur »). Quatre vues, par leur adresse :

- **`#abeilles`** : les compteurs, qui filtrent ; la carte, qui se déplace et s'agrandit ; la fiche d'une abeille et sa trace de 48 h ;
  la liste, avec sa recherche ;
- **`#cartographie`** : le réseau tronçon par tronçon, les carreaux fabriqués de chaque ligne de `referentiel/lignes/`, les kilomètres
  par état, le poids publié ;
- **`#villages`** : les vingt villages d'abeilles à faire en 3D, leurs lieux sur la carte, leur état et leurs neuf étapes, d'après
  `referentiel/villages-3d.json`. À partir de sept étapes, la fiche montre `moteur/public/villages/<id>-jour.webp` et `-nuit.webp` ;
- **`#serveur`** : la santé et ses alertes, dont le nombre se voit depuis les autres vues ; les nouvelles ruchées et les arrivées des trente
  derniers jours ; le journal, qui se filtre ; « Fermer ma session ».

| Fichier | Ce qu'il fait |
|---|---|
| `serveur/admin.ts`, `serveur/coverage.ts` | La clé, les sessions, le rapport de chaque minute, le détail d'une abeille ; les carreaux et leur poids. Les routes `/api/admin/*` sont dans `http.ts` |
| `commun/bees.ts` | Les sept façons de compter : le serveur compte et la page filtre avec les mêmes |
| `moteur/admin.html`, `moteur/src/admin.ts`, `admin.css` | Une page à part, sans three.js : les joueurs ne la chargent pas |
| `moteur/src/pages/admin.ts`, `ground.ts` | La clé, les onglets, la lecture chaque minute tant qu'on regarde ; les fichiers du référentiel, et ce qui en manque |
| `moteur/src/pages/atlas.ts` | La carte des trois premières vues : projection Lambert-93, gestes, regroupement des points, place des noms, fiche |
| `moteur/src/pages/bees.ts`, `network.ts`, `villages.ts`, `health.ts` | Les quatre vues |

**`referentiel/reseau.json` est la seule source de l'avancement du réseau**, à tenir à jour dans la PR qui fait changer un tronçon d'état
(`todo`, `traced`, `built`, `reviewed`, `online`). Le script de l'ancienne page « Réseau des abeilles » n'a pas été retrouvé. Une route dont
les tronçons n'ont pas tous le même état est dite « en cours » (choix de l'agent). Une ligne de plus dans `referentiel/lignes/`, avec son
`carreaux.json`, apparaît d'elle-même sur la carte de couverture. **La carte des abeilles, elle, ne connaît que Lyon → Valensole**, comme le serveur : quand des abeilles voleront
sur une autre ligne, il faudra y revenir (`moteur/src/pages/ground.ts` lit ses fichiers, `bees.ts` place chaque abeille par son `s`).

**Les états sont ceux du vol**, `Flight['phase']` : en vol, posée, arrivée. Compteurs, carte, liste et fiche vont par eux, avec un mot
`admin.one.…` pour chacun. Une abeille posée dit depuis quand elle se repose, et à quelle auberge, ou « auberge de fortune » hors d'un
village ; en vol, vers quel village (`halt`). Son énergie au repos est celle du moment, calculée par `energyAt` : la base garde celle de
l'atterrissage. En vol, elle a une minute de retard au plus, comme sa position.

**Écarts à la conception, faute de donnée :**

- **la dernière visite d'un joueur** n'est dans la base que par les signaux d'un vol. Le serveur retient donc en mémoire la dernière demande
  de chaque joueur ; après un redémarrage, « ici maintenant » se refait en une minute, mais la visite d'un joueur dont l'abeille est posée
  redevient « pas connue » ;
- **les joueurs actifs par jour** ne sont pas dessinés : la base ne garde que le dernier signal. Les arrivées par jour le sont ;
- **« depuis quand » la version est en ligne** est l'heure du démarrage : rien ne garde celle de la mise en ligne.

Choix de l'agent, à corriger au besoin :

- une page à part, et non `?page=…` : seule une adresse à elle peut répondre 404 quand le panneau est éteint ;
- **la date de naissance d'une ruchée n'est pas dans la base** : elle disparaît au premier envol. Le panneau compte alors depuis cet envol,
  et le dit. Une ruchée née un soir et partie le lendemain passe donc d'« hier » à « aujourd'hui » ;
- une seule abeille par ruchée, la dernière née, désignée par le rang de sa ruchée dans la base, le même que dans le journal ;
- la météo passe en alerte quand une abeille vole et qu'elle n'a pas été lue depuis plus de quatre heures : le serveur la relit toutes les
  trois heures, pour les abeilles en vol. Sans abeille en vol, la carte dit seulement depuis quand elle n'a pas été lue ;
- la carte s'ouvre sur la ligne, pas sur la France : les abeilles y sont, et s'y séparent déjà ;
- des abeilles que même l'agrandissement le plus fort ne sépare pas (à Lyon avant le départ, à Valensole) s'ouvrent en une liste ;
- le poids publié est celui des carreaux et des carrés lointains de toutes les lignes, donné comme une information : aucune limite, ni barre, ni alerte (OshOEz,
  2026-12-28 ; « Le réseau de routes, avant la suite ») ;
- la version est celle de l'outil d'envoi, ou à défaut `HYPERBZZ_COMMIT`, que porte l'image du conteneur ;
- aucune adresse dans les lignes de connexion, comme dans le reste du journal ;
- une clé refusée s'écrit dans le journal du serveur, mais le panneau n'en montre que le nombre depuis une heure : sinon, un inconnu
  pourrait en chasser toutes les autres lignes ;
- le schéma de `Origin` n'est pas comparé, seulement l'hôte : `http://` et `https://` du même hôte passent. Accepté : le cookie est
  `Secure`, et le serveur, derrière son frontal, ne voit que du `http` ;
- des chemins absolus de la machine figurent dans le journal du panneau. Accepté : il faut une session pour les voir.

**À vérifier avec le mainteneur à la mise en ligne :**

- le journal ne doit pas contenir `front: its X-Forwarded-For gives no address`. Sinon, tous les clients partagent un seul compteur
  d'essais, et dix mauvaises clés venues de n'importe qui ferment le panneau pendant une heure ;
- la chaîne du frontal doit passer `Host` tel quel ([exploitation](exploitation.md), « Le frontal », point 3).

**Pour une version 2, à choisir par OshOEz** (ordre alphabétique, sans recommandation ; durées estimées par l'agent, tests compris) :

| Action possible | Coût | Risque |
|---|---|---|
| Bannir un réseau | Une demi-journée : une liste dans la base, un contrôle à chaque demande | Bloque tous ceux qui partagent l'adresse ; garder des adresses est une donnée personnelle |
| Déplacer une abeille | Une demi-journée : écrire la place et un événement | Un voyage qui n'a pas été volé ; le joueur ne sait pas pourquoi |
| Écrire un message aux joueurs | Une journée : une table, un bandeau, deux langues | Un texte faux est lu par tous ; il faut pouvoir le retirer |
| Garder la date de naissance | Une demi-journée : une migration de la base | Une migration ne se défait qu'avec une sauvegarde d'avant ; les ruchées déjà parties n'auront pas leur vraie date |
| Relancer la lecture de la météo | Une à deux heures | Consomme le quota d'Open-Meteo |
| Renommer un pseudo | Deux à trois heures | Touche à ce que le joueur a choisi, sans le prévenir |
| Supprimer une ruchée | Une demi-journée, confirmation comprise | Définitif, sauf à restaurer une sauvegarde, donc à perdre ce que les autres ont fait depuis |

Vérifié dans Chrome, en 1 280 et en 390 px, un et deux doigts simulés, sur trente-trois ruchées d'essai ; la page seule avec 2 000 abeilles (3 ms au plus pour redessiner la
carte sur un Mac). Pas vérifiés : un vrai téléphone, Safari, un lecteur d'écran, le panneau derrière un vrai frontal,
le serveur avec des milliers de vraies ruchées.

### L'auberge, le choix et l'arrivée

**Les haltes sans village en 3D** montrent les bâtiments de leur région depuis le 2026-12-31 (`moteur/src/build/kits.ts`, `scene/kits.ts`,
`referentiel/regions.json`) : maisons, tour et façade d'auberge, sur les planchers déjà posés, sans grand décor. Après une ligne ou un village
de plus, relance `node outils/regions.mjs`. La règle et les choix de l'agent sont dans
[la conception](superpowers/specs/2026-12-31-villages-par-region-design.md).

Depuis le lot 1 des villages (2026-12-27), le joueur choisit chaque halte. L'abeille y vole seule, de jour comme de nuit, s'y pose et s'y
repose jusqu'à ce qu'il la fasse repartir. Un seul bouton dit la chose à faire maintenant : « L'Envol : choisis une halte », puis Choisir la prochaine halte, Voir le
paysage, La Feuille d'étape, Sortir du tube ou Faire partir une sœur.

- **L'ouvrir** : le serveur comme ci-dessus, `npm run dev`, puis `http://localhost:5173`, sans rien après l'adresse.
- **Le voir en entier** : `npm run build`, puis `node outils/capture.mjs --parcours route`, avec `--langue en` pour la page anglaise :
  d'une auberge à la suivante, sur un téléphone. `--parcours matin` joue tout le voyage, jusqu'à la sœur ; `--parcours auberge` le
  bulletin, `--parcours carte` le choix.

**Les règles**, et tout le dosage dans `commun/dosage.ts`, à régler en jouant : une jauge de 0 à 100, 1 point par kilomètre, 10 points par heure
de repos, 10 pour le café du premier départ après le lever du soleil, 10 pour un objet trouvé. Le vent change la durée d'un vol, jamais son prix.
On n'avance que vers Valensole, et un départ ne s'annule pas.

**Le joueur lit « Nectar »**, un nombre suivi de son signe (la goutte au N à la plume), dans un rayon de dix alvéoles : dix nectars chacune, et des hachures
pour ce que le vol coûtera. Une ruche en paille précède chaque nom de village. OshOEz a choisi ces dessins sur maquette, les mots sont un choix de l'agent
([conception](superpowers/specs/2026-12-28-jauge-nectar-design.md)). Dans le code, l'API et la base, la jauge s'appelle toujours `energy`. Dans
`traductions/`, `¤` tient la place du signe et `⌂` celle de la ruche : un texte qui en porte s'écrit par `writeText`, jamais par `textContent`.

**Les villages** sont dans `referentiel/lignes/lyon-valensole/villages.json`, seize avec leur auberge, et Valensole au bout. **Leurs seize noms sont validés par OshOEz**
(« ok », le 2026-12-28) ; leurs places restent un choix de l'agent. **En changer un** : sa ligne dans ce fichier (`s` en mètres depuis Lyon, `name` son nom, `place` le vrai lieu), puis
`node --test commun/villages.test.ts`. Une abeille posée à l'ancienne place y reste, à une auberge de fortune ; une abeille en vol va
jusqu'à la place prévue à son départ.

| Fichier | Ce qu'il fait |
|---|---|
| `commun/dosage.ts`, `commun/villages.ts` | Les nombres à régler ; les villages, devant elle ou sous elle |
| `commun/flight.ts` | La règle : `depart`, `advance`, et `energyAt`, la jauge d'un instant. Au repos, elle ne s'écrit jamais : un serveur éteint ne perd rien |
| `serveur/world.ts` | `POST /api/bees/<rang>/depart` ; la reprise, à leur première lecture, des abeilles d'avant les villages |
| `moteur/src/net.ts` | La seule porte vers le serveur : une lecture par minute, une au retour sur la page, aucune quand elle est cachée |
| `moteur/src/pages/game.ts` | Relie le serveur, la scène et les écrans |
| `moteur/src/ui/bulletin.ts`, `halts.ts` | Le bulletin de l'auberge ; la liste des haltes sous la grande carte |
| `moteur/src/ui/nectar.ts` | Le rayon, le signe du nectar, la ruche des villages, et `writeText`, qui les met dans les phrases |
| `moteur/src/ui/birth.ts`, `arrival.ts`, `moment.ts` | La naissance et le numéro secret, l'arrivée, le bouton |
| `moteur/src/scene/terrace.ts` | L'auberge : le chalet et sa terrasse, dessinés par le code. Un modèle 3D remplacera ce fichier et rien d'autre |

La terrasse ajoute quelques milliers de triangles et moins de dix appels de dessin (2 956 et 8 au lot 9, avec des tasses vides retirées depuis). Le compte du
budget contient la terrasse, où qu'elle se pose (« La ligne entière », plus haut).

Choix de l'agent, à corriger au besoin :

- un appareil qui a déjà eu une ruchée demande d'abord son numéro secret ; ce numéro se relit en touchant « Ruchée de … » ;
- les jours du voyage sont ceux du calendrier, le premier et le dernier compris ;
- la Feuille d'étape passe avant le choix, tant que cet appareil ne l'a pas lue ; la petite carte mène droit au choix ;
- le café n'annonce que ce qu'il rend vraiment : rien à jauge pleine ;
- les kilomètres d'une étape sont arrondis vers le haut, au choix comme sur la Feuille : jamais moins que ce qu'elle dépense ;
- sous « Partir vers … », « Sans retour : un départ ne s'annule pas. » ;
- à l'arrivée, elle vole sur place, sans terrasse. Il n'y a pas de fête ;
- le bouton ignore les 700 ms qui suivent un changement, pour qu'un double toucher ne fasse pas deux choses ;
- si le système demande moins d'animations, la vapeur ne monte plus et elle garde sa tasse à la main.

Limites connues :

- **une page restée ouverte pendant la mise à jour doit être rechargée**, et rien ne le dit au joueur : elle affiche « NaN » ([exploitation](exploitation.md), « La mise à
  jour des villages abeilles ») ;
- une étape finie avant les villages, en pleine nature, se lit au carnet « Elle arrive à l'auberge : Cavaillon », avec sa commune : la phrase suppose une
  auberge. Elle ne touche que les voyages en cours à la mise à jour, et s'éteint avec eux ;
- **au café, son visage et sa tasse tiennent entre le bandeau et le bulletin** à 360, 390 et 430 px de large (`UNDER_PAPER`, `moteur/src/scene/scene.ts`, et son essai). Sur un écran de 752 px de haut ou moins, la ligne de l'autoradio passe
  pour cela entre « Au-dessus de » et la rose, au lieu de pousser le bandeau (choix de l'agent). Avec le bulletin le plus long, un écran de 640 px de haut
  n'a plus un pixel de reste : le haut de sa tête passe sous le bandeau. Sur 320 × 568, le bulletin cache presque toute la terrasse, et l'abeille ;
- sur la grande carte d'un téléphone, un village peut n'avoir son nom que dans la liste, faute de place : Passe-du-Dard, vu d'Orange ;
- « Aucune halte à portée » écrit le nom du village avec un caractère invisible (U+2060) après chaque trait d'union, pour ne pas le couper : pas essayé avec
  un lecteur d'écran ;
- depuis le lot A des animations, l'auberge est dehors, 7,5 m à gauche du tube et 3,2 m plus bas, suspendue par deux haubans : elle n'a plus de pilotis. À Lyon et à Villelaure, elle est à terre (« Le village sous la gare ») ;
- à 667 × 375 (petit téléphone couché), le vent du bulletin passe sur les phrases : c'était déjà le cas avant la jauge ;
- le signe et la ruche n'ont été vus ni sur un vrai téléphone, ni sous Safari ou Firefox, ni par un vrai lecteur d'écran. Le nectar ne sert qu'à voler : si on
  veut un jour le dépenser autrement, c'est à décider avec OshOEz ;
- la page privée n'a pas de serveur, donc ne montre pas le jeu.

**Avant la mise en production** : fusionner `dev` dans `main` déploie tout seul, donc **la sauvegarde de la base se fait avant cette fusion**. Les sept étapes sont dans
[exploitation](exploitation.md), « La mise à jour des villages abeilles ». La migration et huit départs simultanés ont été éprouvés sur un vrai PostgreSQL 16 ; restent
une copie de la base de production et PostgreSQL 17.

**Le cookie** est `Secure`. Chromium l'accepte sur `http://127.0.0.1`. Safari devrait le refuser sans HTTPS, donc n'y resterait pas
connecté pendant un essai local : pas vérifié, et sans effet derrière le frontal en HTTPS. Pas vérifiés non plus : un vrai
téléphone, WebGPU, un lecteur d'écran.

### Le carnet et la Feuille d'étape

Depuis le lot 12, le bouton du moment ouvre la **Feuille d'étape**, à chaque arrivée dans un village depuis le 2026-12-27 : les deux villages, les kilomètres, les vitesses, le vent et cinq
moments. « Carnet », dans la vue tunnel, ouvre le **Carnet de bord** : douze lignes par jour au plus. Toucher un moment ou une ligne
redessine le lieu à cet instant, avec sa météo ; « Revenir au direct » ramène au présent.

- **Le voir** : `npm run build && node outils/capture.mjs --parcours soir` vole une étape, ouvre la feuille et le carnet, rejoue un
  moment et le compare à l'image du direct au même instant. Le 2026-12-27, les deux étaient identiques au pixel près, à une image
  arrêtée, en WebGL 2 et en rendu logiciel. **Ce n'est plus vrai le 2026-12-30** : cette comparaison échoue (« Petits défauts connus » de [à faire](a-faire.md)).
- **Les routes** : `GET /api/bees/<rang>/log` et `GET /api/bees/<rang>/stages/<n>`. Elles ne lisent que la ruchée du cookie ; un test et un essai à deux
  ruchées le montrent.
- **La base passe en version 2** (3 depuis le lot 14, 4 depuis le lot 13) : table `stage`. Une base de la version 1 a été convertie pour de vrai, copie comprise.

| Fichier | Ce qu'il fait |
|---|---|
| `commun/moments.ts` | La règle des cinq moments, sans réseau ni base |
| `serveur/stage.ts` | Écrit la feuille d'une étape et les lignes du carnet |
| `moteur/src/ui/sheet.ts`, `logbook.ts` | Leurs mots et leurs lignes |
| `moteur/src/ui/replay.ts` | Le rejeu : l'attente des carreaux, trente secondes de vol, puis elle vole sur place |

Choix de l'agent, à corriger au besoin :

- la feuille n'a ni carte ni prévision du lendemain ;
- « Une pointe », et non « La pointe » : les moments sont écartés d'au moins un cinquième de l'étape, 20 minutes et 10 km au plus, donc la vraie vitesse maximale, trop
  près de l'envol, peut céder sa place. La feuille donne le maximum à part ;
- la feuille et le carnet s'ouvrent dès le toucher, sur « Un instant… » ; fermés avant la réponse, ils ne se rouvrent pas ;
- le carnet nomme les communes de plus de 5 000 habitants, chaque département une fois par voyage, et un record par jour, au-dessus
  de 30 km/h. S'il y a trop de lignes, les villes les moins peuplées tombent d'abord ;
- la ville du départ n'est pas nommée de nouveau, sauf si elle part d'un village posé avant son centre : Gradins-Dorés, puis « Elle survole Vienne » ;
- la feuille est écrite à l'atterrissage et gardée ; le carnet est recalculé à chaque ouverture ;

**Règles contre plan, à trancher à l'essai 2 : le titre de la feuille.** L'exemple des règles, section 6.4, est « Étape 2 — de la
Bourgogne à la Drôme ». La feuille écrit « Étape 2 », puis les deux villages, « Tuile-Rousse – Essaim-du-Midi ». Deux options :

- **des villages**, comme aujourd'hui : rien à faire, et cela vaut pour toute route future ;
- **des territoires** : deux formes par département dans les traductions (« de la Drôme », « à la Drôme »), pour chaque département
  de chaque route.

**À montrer aussi à l'essai 2 : « Une pointe ».** Elle peut être plus lente qu'un autre moment de la même feuille : 117 feuilles sur
554 dans le relevé de la relecture, avec un écart qui va jusqu'à 14 km/h. Les règles, section 6.5, le permettent : c'est gardé tel quel.

Limites connues :

- les combats ont leur place dans les moments, mais rien ne la remplit encore ;
- une étape volée avant ce lot n'a que les heures de météo encore gardées (10 jours) : son « ciel rare » se juge sur moins d'heures ;
- **tout premier jour rapide depuis Lyon montre le même relief**, à Crozes-Hermitage (km 76,6) : c'est le seul noté 10 dans ces
  étapes, et la règle préfère le genre le plus rare. À juger à l'essai 2.

Pas vérifiés : un vrai téléphone, WebGPU, un lecteur d'écran, un voyage de plusieurs jours à l'écran.

### Les animations de la gare, dans le jeu

**Le lot A est construit et branché.** Quand elle arrive dans un village, on la voit sortir du tube par la porte de la gare et descendre à sa chaise ; quand le joueur choisit sa halte, elle pose sa tasse d'un
geste, se lève, monte au quai, et le tube l'aspire jusqu'à sa vraie place. Le départ est demandé au serveur avant l'acte, qui n'y change rien : position, énergie et requêtes sont les mêmes avec, sans, ou passé.

- **Quand la sortie joue** : à l'arrivée vue en direct, et au premier regard après une arrivée que personne n'a vue. Une fois par arrivée et par appareil (`hyperbzz.acts` dans le stockage). Rechargée au milieu, la
  page la montre à l'auberge. Jamais pour une naissance, à Valensole, dans un rejeu, ni par-dessus une feuille ouverte : elle attend que l'image soit libre.
- **Quelle version** : la longue avec le gag la première fois, puis la courte, l'éclair dès la cinquième, le clin d'œil une étape sur six. Au retour, l'étirement est pour le premier départ du jour.
- **Poser la tasse ajoute 0,5 s** à tout départ de jour (choix de l'agent) : l'éclair passe de 3,4 à 3,9 s. Son bras est plus court que le chemin : elle la lance, et la tasse fait les derniers 50 cm en l'air.
- **Le voir en vrai sans attendre une heure** : `npm run build`, puis
  `HYPERBZZ_PEPPER=un-secret-local-de-trente-deux-signes HYPERBZZ_SPEED=60 HYPERBZZ_SCENARIO=vent-de-dos node serveur/main.ts`, et `http://127.0.0.1:8787/` dans Chrome : une heure de vol passe en une minute. À cette
  vitesse le retour finit par le voile : la vraie abeille est déjà à plus de 300 m. Sans `HYPERBZZ_SPEED` et `HYPERBZZ_SCENARIO`, on voit l'aspiration entière.
- **L'autoradio** : pendant un acte, « Radio off » s'efface comme le reste ; si une station joue, son titre reste, pour que le son continue (choix de l'agent).
- **Les images** : `npm run build && node outils/capture.mjs --parcours animations`. Les autres parcours passent les actes par Échap.

Le code : `moteur/src/acts/stage.ts` (quand un acte joue), `seen.ts` (ce que l'appareil a vu), `play.ts` (le lecteur).

### Le village sous la gare, lot V1

**Construit sur `feat/village`, pas poussé** ([conception](superpowers/specs/2026-12-28-village-design.md), [plan](superpowers/plans/2026-12-28-village-v1-v2.md)). Sous Lyon et sous Villelaure, l'auberge est
posée à terre, au pied d'une tour : une cabine y descend pendant qu'un pot de miel remonte. Autour, trois maisons-ruches et une habitante qui balaie. Le lot V3 a fait les quatorze autres gares ; une auberge de fortune est comme avant.

- **Personne n'arrive à Lyon** : dans le jeu, on y voit le départ, et la descente à Villelaure. Tout se voit sur la page d'essai, `?page=animations`.
- **Le gag de la clairière**, « Première fois » (`&version=premiere`) : « Défense de voler », la cabine part sans elle, elle plonge et la rattrape. Il joue à la première rencontre de la sorte, mais jamais à la toute première
  arrivée, qui garde « TIREZ ». `hyperbzz.acts` note les sortes rencontrées (`kinds`) ; une ancienne entrée sans ce champ garde ses comptes.
- **Au repos dans un village**, la vue ne descend pas sous l'abeille et ne recule qu'à 6 m : à 8 m, il y a la tour.
- **Écarts au plan** (choix de l'agent) : la vue de la descente vient de droit derrière, car un montant la cachait ; la tour monte 4 m au-dessus du quai, pour que la plaque se lise au-dessus de sa tête ; ses croix sont sur la face du fond
  seulement ; en version éclair, elle s'arrête un instant au-dessus du vide avant de plonger ; en remontant, elle fait face à la vue ; l'habitante se tient à côté de sa porte.
- **Le budget** : le village coûte 5 appels et 5 228 triangles au plus, plaque, habitante et ombres comprises (`costOf`, `moteur/src/build/views.ts`, tenu par un essai). Au pire des trois écrans, avec la tenue la plus lourde :

| | Repos | Repos, vue tournée tous les 10°, à 6 m | Actes, trajet compris |
|---|---|---|---|
| Lyon | 223 690 et 93 | 265 986 et 97 | 246 292 et 95 |
| Villelaure | 162 003 et 91 | 217 626 et 101 | 174 803 et 91 |

- **La suite** : « Les seize villages », plus bas.
- **À montrer à OshOEz** : le gag fait-il sourire ?
- **Pas vérifiés** : un vrai téléphone, WebGPU, un lecteur d'écran.

Le code : `moteur/src/scene/village.ts` (la tour, l'engin, les maisons), `neighbours.ts` (l'habitante), `exitOf` et `joinOf` dans `moteur/src/acts/` (les actes, en fonctions du site).

### Les seize villages, lot V3

**Construit sur `feat/village-suite`** ([plan](superpowers/plans/2026-12-28-village-v3-v5.md), V3 et V4 ; la descente de 8 s de Mirabeau n'est pas faite). Il y a un village sous chacune des seize gares, dans leurs huit sortes : elle y descend, s'y repose et en repart. Seule une auberge de fortune pend encore seule sous le tube.

> **Décidé par OshOEz le 2026-12-28**, après avoir vu Lyon : « on va finir les villages comme ça et après on reviendra travailler sur leur complexité, leur beauté et les éléments (note ça pour plus tard). On avance ».
>
> **À reprendre plus tard**, donc pas maintenant : les seize emblèmes (E1 à E4 ; la ruche en paille en tient lieu), le deuxième geste d'habitante, l'éclairage de nuit du village (H), la ruche par étage et la sorte écrite (I). Les huit sortes et le grand mât sont faits. **Les gags sont repoussés aussi** (OshOEz, le 2026-12-28 : « pas d'autres gags on verra ca plus tard egalement »), et le dessin ira à un agent spécialisé (« le dessin sera fait plus tard par un agent qui sera specialisé la dessus »).

- **Une sorte = un fichier**, `moteur/src/scene/kinds/<sorte>.ts`, et son gag, `moteur/src/acts/gags/<sorte>.ts`. `ready: true` la fait entrer dans le jeu. Le type `Look` (`kinds/index.ts`) dit ce qu'un fichier doit donner ; les pièces communes (alvéole, barre, poteaux, planches, passerelle, maison) sont dans `scene/planks.ts`,
  la tour, la cabine et le pot de miel dans `kinds/clearing.ts`.
- **L'essai d'une sorte** : un fichier `kinds/<sorte>.test.ts` qui appelle `holdsTo('<sorte>')` (`scene/village.fake.ts`), prête ou non. Il regarde tous les villages de la sorte : planchers tenus, abeille et vue qui ne touchent rien, au repos aussi, engin, durées, nombre de boîtes (280, 420 au grand mât).
- **La voir** : `npm run build && node outils/capture-animations.mjs --village <id> --version courte --instants 4.6,5.5,6.5,8,9.5 --tour 0,90,-90`. `--tour` tourne la vue une fois qu'elle est assise.
- **La vue tournée s'arrête** où un arbre la boucherait, ou là où l'engin descend : `turn` dans `sites.json`, à Roussillon, Valence, Entraigues, Mirabeau et Manosque.
- **Saint-Paul-Trois-Châteaux est une cime**, posée à la main : sa clairière est un trou entre des arbres de 10 m. **À dire à OshOEz.**
- **Écarts au plan** (choix de l'agent) : les plaques d'une sorte (`boards`) dépendent du site, comme le reste ; une passerelle en biais n'a pas de corde, seulement des poteaux coiffés de miel, car une boîte ne tourne qu'autour de `z` et la corde flottait en morceaux ; ses trois dernières planches sont ouvertes, c'est de là qu'elle plonge ; là où
  la passerelle entre par un coin de la tour, ce poteau s'arrête sous ses pieds ; les clairières gardent trois maisons et n'ont pas de ruche en paille à la place de l'emblème (`homes` et `hive`, `kinds/clearing.ts`), pour que Lyon reste ce qu'OshOEz a vu.
- **Aucun arbre sur son chemin** : à Mérindol et à Mirabeau, un arbre se dressait entre l'engin et l'auberge. **Choix de l'agent** : un arbre à moins de 2,5 m de son chemin au sol n'est pas dessiné, partout sauf dans les cimes. La liste, deux arbres en tout, est `moteur/src/scene/cleared.ts`, écrite par `node outils/auberges.mjs` ;
  `scene/trees.test.ts` vérifie, dans tous les actes des seize, qu'elle ne traverse aucun arbre et qu'aucun ne la cache.
- **Les planchers posés sur des toits** suivent la vraie pente : la règle ne connaît qu'une hauteur moyenne, et des tuiles sortaient du plancher à Montélimar et à Manosque. `outils/villages.mjs` les remonte jusqu'à 0,2 m au-dessus du toit que le jeu dessine ; ils ne bougent pas de côté.
- **La plaque « Défense de voler »** est aussi sur la tour de Loriol ; seule une clairière a un gag.
- **Le budget sous les seize**, avec leurs vraies boîtes : triangles et appels, au pire de trois écrans et de quatre heures, avec la tenue la plus lourde. Limite : 450 000 et 150. **Rien ne casse : le pire est à 350 190 triangles (Vienne) et 125 appels (Entraigues), pendant un acte.** À refaire : `TELL=1 node --test moteur/src/acts/budget.test.ts` (2 min) ;
  avec `READY=all`, chaque village compte au plafond de boîtes de sa sorte.

| Village | Repos | Repos, vue tournée tous les 10°, à 6 m | Actes |
|---|---|---|---|
| Lyon | 223 690 et 93 | 269 688 et 100 | 246 507 et 96 |
| Vienne | 321 029 et 104 | 328 622 et 109 | 350 190 et 113 |
| Roussillon | 240 225 et 97 | 274 703 et 99 | 254 008 et 98 |
| Sarras | 171 669 et 79 | 220 793 et 103 | 186 949 et 88 |
| Tain-l'Hermitage | 195 085 et 92 | 241 369 et 104 | 225 548 et 101 |
| Valence | 250 192 et 113 | 276 554 et 115 | 254 282 et 114 |
| Loriol-sur-Drôme | 209 207 et 98 | 236 900 et 102 | 230 780 et 98 |
| Montélimar | 238 882 et 105 | 281 360 et 107 | 278 281 et 105 |
| Saint-Paul-Trois-Châteaux | 186 563 et 86 | 218 831 et 102 | 220 761 et 101 |
| Orange | 273 482 et 103 | 300 400 et 116 | 273 258 et 104 |
| Entraigues-sur-la-Sorgue | 265 591 et 122 | 265 591 et 124 | 280 885 et 125 |
| Cavaillon | 228 465 et 98 | 271 924 et 110 | 253 863 et 102 |
| Mérindol | 203 833 et 88 | 258 667 et 113 | 212 103 et 87 |
| Villelaure | 161 299 et 94 | 216 834 et 102 | 174 137 et 95 |
| Mirabeau | 213 002 et 71 | 257 652 et 99 | 233 271 et 84 |
| Manosque | 237 268 et 78 | 291 594 et 109 | 249 710 et 88 |

**À reprendre plus tard** (OshOEz) : le dessin des villages, par un agent spécialisé ; les gags des sept autres sortes, dont la descente de 8 s de Mirabeau ; les seize emblèmes (la ruche en paille en tient lieu) ; davantage d'habitantes ; les villages éclairés la nuit ; le vol de nuit.

**Ce qui est laid, pour l'agent du dessin** (vu sur les planches, téléphone et ordinateur) :

- **Partout** : une boîte (`Box`) ne tourne qu'autour de `z`. Il en manque une inclinable autour de `x` : les câbles des cimes, le rail de Mérindol et les passerelles en biais sont en marches d'escalier. La nuit, aucune maison n'a de lumière, le village est presque noir.
- **Mérindol** : au repos sur un téléphone, aucune maison ne se voit ; sur un ordinateur, un bout de toit à gauche. La cabine est un gros bloc jaune.
- **Entraigues** : de même, l'immeuble du coin remplit la vue du repos et les maisons-ruches sont hors du cadre. La passerelle de 32 m a l'air de dalles qui flottent.
- **Roussillon, Valence, Saint-Paul** : les feuilles sous les planchers sont des cubes vert vif qui ne ressemblent pas aux arbres ; à Roussillon, le câble est épais. À Valence, un immeuble bouche la vue pendant qu'elle tourne autour de l'auberge.
- **Mirabeau** : les maisons du mât se voient peu dans la descente normale sur téléphone.
- **Manosque** : au repos, le panier est posé devant l'habitante. **Orange et Tain** : peu de maisons dans le cadre, la ville domine.
- **Sarras** : le pont est un grand aplat orange. **Loriol et Lyon** se ressemblent : la même tour. **Vienne et Cavaillon** se confondent, au décor près ; la plaque « Attention à la marche » est coupée par le bord de l'écran.

### Les villages en 3D : Le Moulin des Lavandes, à Valensole

**Dans `dev` depuis le 2026-12-30** ([conception](superpowers/specs/2026-12-28-villages-3d-valensole-design.md), [fiche](villages/06-valensole.md)). Le premier des vingt villages dessinés par OshOEz, un
par région. Il est au bout de la ligne : on le voit en touchant « Sortir du tube ». C'est un décor, pas une halte.

- **La méthode est un skill** : `.claude/skills/creer-village/`. Inventaire de la photo, lieu, bâtiments par Meshy, mise en place, nuit, comparaison par un agent neuf, habillage. À suivre pour les dix-neuf autres.
- **Où est quoi** : les places dans `referentiel/lignes/lyon-valensole/decor.json` ; les lampes et les modèles dans `moteur/src/build/styles.ts` ; les formes de l'habillage dans `dressing.ts` et `shapes.ts` ; le
  dessin dans `scene/decor.ts` et `scene/foliage.ts`. Les lignes qui finissent à moins de 3 km le montrent aussi : `sisteron-valensole` et `toulon-valensole` finissent maintenant à près de 3 km.
- **Plusieurs villages par ligne** ([conception](superpowers/specs/2026-12-28-villages-3d-haltes-design.md), étapes 1 et 3 faites) : `decor.json` est une liste ; `halt` désigne la halte, sans lui c'est le village de
  l'arrivée. `scale` agrandit une pièce et tout ce qui s'y accroche par `on`. Un village est libéré à plus de 3 km. La halte qui a un village dans `decor.json` est « modelée » (section 7, étape 3) : ni
  maisons-ruches, ni emblème, ni chalet, et l'habitante est au sol. Quatre le sont : Lyon ([fiche](villages/01-confluence.md) : ses écarts et son budget), Malataverne (La Cour du Nougat, [fiche](villages/03-montelimar.md)), Bédarrides (L'Enclos du Mistral, plus bas) et Mirabeau (Les Balcons de la Durance, plus bas).
- **Le terrain à plusieurs hauteurs** (étape 1 de la même conception, faite) : `levels`, `water` et `woods` dans `land`, `up` compté depuis `z`. Lyon et Les Balcons de la
  Durance s'en servent. Les essais gardent les treize terrasses du plan (`moteur/src/build/durance.fake.ts`).
  Leur roche, son bord et les genres communs (`rock`, `stairs`, `litStairs`, `lantern`, `tree`, `post`, `crate`, `tuft`) sont faits, essayés sur les blocs de la Durance et des Coteaux ; la clé `drained` retire l'eau vraie.
- **Les Trois Restanques sont posées à la halte de Gervans** ([fiche](villages/02-coteaux.md)) : terrasses, vignes, verger et nuit au cadrage de la photo, avec le vrai Rhône. Écarts et budget dans la fiche.
- **L'Écluse du Beffroi est posée à la halte de Don**, sur `lille-amiens` ([fiche](villages/10-beffroi.md)) : place, écluse, quais, quatre bras d'eau et nuit au cadrage de la photo, avec le vrai canal de la Deûle. La
  halte passe du km 17,5 au km 19,6. Écarts et budget dans la fiche.
  Un seul trajet passe par Don, celui de Lille. Aucun recalage d'abeilles à écrire (OshOEz, 2026-12-30).
- **Les modèles** : `latest` et `meshy-7`, 30 crédits la pièce, allégés par `explorations/e6-atelier/batiment.mjs`. `facades.mjs` les montre de tous les côtés. `smart-topology` a été essayé et écarté : murs et toits
  troués. Valensole a coûté 140 crédits.
- **Les images** : `npm run build`, puis `node outils/capture.mjs --page village --style valensole`, au cadrage de la photo.
- **Le budget tient au nouveau lieu, avec 12 778 triangles et 1 appel de dessin de marge** (« La ligne passe par les vrais lieux des photos », plus bas). Tout ajout remplace quelque chose. Mesure : `outils/budget-villages.mjs`.
- **L'écart avec le paysage** : fait le 2027-01-01 sur `feat/decor-realiste`, validé par OshOEz pour les arbres. La lavande est en touffes et les vrais arbres en cartes de feuillage (`build/leafy.ts`) ; les cultures sont semées en plantes (`scene/sown.ts`, validé par OshOEz) ; reste la roche ([plan](superpowers/plans/2027-01-01-decor-realiste.md)).
- **L'Enclos du Mistral est posé à la halte de Bédarrides** (id `entraigues`, km 201,4), le 2026-12-29 ([fiche](villages/04-comtat.md)) : **Pas encore vu par OshOEz, ni essayé sur un
  téléphone.** En vol libre, il ne reste que 1 661 triangles de marge (20 761 et 10 appels en vue tournée) : tout ajout remplace quelque chose. **On ne peut pas encore se poser dans sa cour en vol libre** : le pilote y passe au-dessus des obstacles. Prochaine action : le lui montrer, de jour et de nuit, au cadrage de sa photo.
- **Le Départ des Cimes est posé au bord du lac du Sautet** ([fiche](villages/17-alpes.md)), le 2026-12-30, à la halte qui existait déjà : 351 736 triangles et 118 appels au pire le long de la voie, 360 047 et 118 en vue tournée ; autour du village, jamais plus de 435 000 et 135. Relu et corrigé par un agent neuf le même jour. Prochaine action : le montrer à OshOEz à côté de la photo, avec sa question : de la neige sur les sommets du fond (essai décrit dans la fiche, hors du code), ou le vrai relief tel quel. Pas vérifié : un téléphone.
- **La Boucle des Tuiles est posée au bord de la falaise d'Hyèvre** ([fiche](villages/09-doubs.md)), le 2026-12-30, sur `mulhouse-besancon` ; la halte `baume-les-dames` passe du km 134,56 au km 127,44 et s'appelle « Boucle-des-Tuiles ». 334 516 triangles et 120 appels au pire le long de la voie, 384 009 et 128 en vue tournée, 437 016 et 135 en vol libre. Le Doubs y est vidé puis reposé à plat ; l'autre rive et sa falaise sont modelées. Repris le même jour par un œil neuf : falaise, bois, roche, toits, vignes, rive et reflets. Prochaine action : la montrer à OshOEz à côté de la photo. Pas vérifié : un téléphone. Le replat (terrasse crénelée) attend le champ `above` de la branche du vol libre ; sa valeur est dans la fiche.
- **Les Terrasses du Parfum sont posées au bord du lac de Sainte-Croix** ([fiche](villages/19-calanque.md)), le 2026-12-30, halte Turquoise-au-Miel avancée au km 135,2 et Colostre-en-Cire au km 150,3 : 354 810 triangles et 120 appels au pire le long de la voie, 375 516 et 136 en vue tournée, 443 937 et 145 en vol libre. Prochaine action : le montrer à OshOEz à côté de la photo. À la réunion avec le vol libre : poser le `ledge` de sa tour, noté dans la fiche. Pas vérifié : un téléphone.
- **La Porte des Étangs est posée au bout de l'île Sainte-Lucie, dans l'étang de Bages-Sigean** ([fiche](villages/18-occitanie.md)), le 2026-12-30, halte Passerelle-de-Propolis avancée au km 64,9 : 345 822 triangles et 113 appels au pire le long de la voie, 377 464 et 126 en vue tournée, 420 184 et 130 en vol libre. Repris le même jour par un œil neuf : îlots, garrigue, briques, nuit. Prochaine action : le montrer à OshOEz à côté de la photo. À la réunion avec le vol libre : poser le `ledge` de sa porte, noté dans la fiche. Pas vérifié : un téléphone.
- **Les Caves du Grès Rose sont posées sur un coteau de vignes au sud de Kaysersberg** ([fiche](villages/14-vosges.md)), le 2026-12-30, sur `strasbourg-mulhouse` ; la halte `kaysersberg` (Vendange-au-Nectar) passe du km 77,86 au km 78,74, sur Ammerschwihr. 303 121 triangles et 123 appels au pire le long de la voie, 361 457 et 132 en vue tournée, 444 717 et 135 en vol libre. Repris le même jour par un œil neuf : vignes, crête, forêt, ardoise, murs. Prochaine action : les montrer à OshOEz à côté de la photo. **Aucun trajet du jeu n'emprunte encore cette ligne** : le village ne se voit que sur la page des villages, tant que Strasbourg n'est pas ouverte. Le replat de la tour attend le champ `rise` et le retour vers une gare `canopy`, dans la branche du vol libre ; ses valeurs sont dans la fiche. Pas vérifié : un téléphone.
- **La Couronne de Basalte est posée au bord du cratère du puy de Louchadière** ([fiche](villages/16-volcan.md)), le 2026-12-30, sur `limoges-clermont` ; la halte `la-coquille` passe du km 201,3 au km 198,8. 273 765 triangles et 114 appels au pire le long de la voie, 338 098 et **150** en vue tournée, 341 764 et 103 en vol libre autour du village. Le cratère est déboisé, fermé et rempli d'un lac ; son sol est peint sommet par sommet (`moor`). Prochaine action : la montrer à OshOEz à côté de la photo. **Aucun appel de dessin de marge** au km 200,35, vue tournée : la forêt en fait 149 sans le village. Le replat de la tour attend le champ `ledge` de la branche du vol libre ; sa valeur est dans la fiche. Pas vérifié : un téléphone, ni un œil neuf.
- **Quatre villages préparés, étapes 1 à 3** (2026-12-29) : [Calanque](villages/19-calanque.md), [Doubs](villages/09-doubs.md) et [Vosges](villages/14-vosges.md), [Occitanie](villages/18-occitanie.md), posés depuis. Vingt-huit bâtiments, photos mesurées, lieux proposés.
  Trois autres le même jour : [Granit](villages/12-granit.md), [Volcan](villages/16-volcan.md), posé depuis, [Corse](villages/20-corse.md), seize bâtiments, replat de chaque tour mesuré.
  Aucun modèle ne manque. Prochaine action pour chacun : le plan, par un Architecte neuf.
- **Pas vérifié** : la fluidité et la mémoire sur un vrai téléphone.

### La ligne passe par les vrais lieux des photos

**Fait le 2026-12-29, dans `dev` depuis le 30.** OshOEz : la photo gagne, « quitte à bouger les lieux de place ». Raisons, tableau des haltes et lieux : [lieux.md](villages/lieux.md), « Fait ».

- **La ligne** : 316,2 km au lieu de 317,8 ; 1 037 carreaux et 178 carrés lointains ; `version` 2. Les chiffres plus anciens de ce document (318 km, 1 041 carreaux) décrivent le tracé 1.
- **Valensole** est au bord ouest du plateau : le bourg a quitté le fond, la vallée et les montagnes y sont. Pas de falaise claire : OshOEz garde le vrai paysage.
- **Les Balcons de la Durance** sont posés à Mirabeau et **La Cour du Nougat** à Malataverne (paragraphes suivants). Les trois autres villages ont leur lieu sur la ligne, pas encore leur décor.
- **Pas déployable** sans déplacer les abeilles en chemin : règles proposées dans [exploitation](exploitation.md), « Changer le tracé de la ligne ». Rien n'est écrit.
- **À confirmer par OshOEz** : le grand mât passe de Mirabeau à Cavaillon.
- **Le budget tient autour de Valensole** : 437 222 triangles au pire pour 450 000 (482 522 avant), et 149 appels de dessin pour 150, sur 2,99 millions de vues, puis tous les 4 m autour des pires. À moins de 600 m d'un village d'arrivée, les rangs et les bois
  (conifères, grands feuillus) sont coupés en cellules plus petites : seul ce qui est proche garde sa forme détaillée. Rien n'est retiré. Étendu à toute la ligne, cela dépasserait 150 appels (165 au km 236, 153 près des Pavillons de Zinc) : d'où la limite (`nearArrival`, `build/decor.ts`). Seule exception, pour les rangs : un village vu en vol posé au milieu des champs, comme Le Seuil des Blés, où il reste des appels.
- **Le Seuil des Blés** est posé près de Villiers-le-Morhier, au km 22,9 de `chartres-paris` : [sa fiche](villages/08-tuffeau.md). Au pire 435 814 triangles et 139 appels. Reste à le montrer à OshOEz à côté de la photo, et l'essai sur téléphone.
- **Fragile** : le relief du village coupe de vrais champs, et la coupe d'un champ en creux peut inventer un bout de champ. Après tout déplacement du village, même d'un mètre, relancer `moteur/src/build/land.test.ts`.
- **Les nœuds `lyon`, `manosque` et `valensole` ont bougé** : les six lignes qui y finissent ont été redessinées au bout (« Prochaine action »).

### Les Balcons de la Durance, à Mirabeau

**Construit le 2026-12-29, dans `dev` depuis le 30** ([fiche](villages/05-durance.md) : tours, écarts, halte). Première halte modelée, au vrai défilé de Mirabeau, devant la vraie Durance.

- **Budget, vue tournée** : 424 932 triangles (km 283,375) et 144 appels au pire. Tout ajout remplace quelque chose.
- **Autour du village, pour le vol libre du lot 2** : 435 847 triangles et 146 appels au pire (474 219 avant). La clé `crowd` de `land` coupe en quatre les groupes serrés de vrais arbres à moins de 600 m : seuls les plus proches gardent leur forme détaillée. Aucun arbre ne bouge ; le prix est en appels.
- **Tranché par OshOEz le 2026-12-29** : assise, l'abeille a son village en face, ici comme au Comtat. La vue au repos tourne et descend (`faces` dans `sites.json`, écrit par `outils/villages.mjs` pour toute halte modelée) ; la gare n'a pas bougé.
- **Les Pavillons de Zinc tiennent aussi en vol libre** : 442 803 triangles et 142 appels au pire (471 366 avant), avec `crowd` 60. La clé `crowdWithin` borne cette coupe à 260 m du village au lieu de 600 : sans elle, les appels montaient à 155.
- **Après tout changement de `line` ou de `levels`** : `node outils/villages.mjs lyon-valensole`, puis `node outils/auberges.mjs`. La sorte `cime` a besoin des arbres sous l'auberge.
- **Pas vérifié** : un vrai téléphone ; une comparaison par un agent neuf.

### La Cour du Nougat, à Malataverne

**Construit le 2026-12-29, dans `dev` depuis le 30** ([fiche](villages/03-montelimar.md) : tours, écarts, halte). Le vallon derrière le village est modelé : le vrai coteau bouchait la vue de la photo.

- **Budget, vue tournée** : 403 138 triangles (km 148,30) et 145 appels au pire (km 148,14), du km 147 au km 149,4 ; en vol libre autour du village, 0 vue sur 2 989 872 au-dessus du budget, jamais plus de 435 000 triangles et 137 appels. Sans le village, ce lieu en est déjà à 148 : `line` va jusqu'à la voie pour retirer des bouts de vrais bois.
- **Teinte des vrais arbres** : elle porte ici à 420 et 900 m (`light.reach`, facultatif), contre 150 et 520 m ailleurs.
- **Après tout changement de `line` ou de `levels`** : comme à Mirabeau ; `line` doit rester convexe, sinon des champs réels y restent.
- **Pas vérifié** : un vrai téléphone ; une comparaison par un agent neuf.

### La page d'essai des animations

`npm run dev`, puis `http://localhost:5173/?page=animations` : la sortie du tube et le retour, à rejouer par boutons ; l'adresse choisit
aussi (`&village=orange&heure=nuit&version=courte&acte=retour&vitesse=5`), et `npm run build && node outils/capture-animations.mjs --acte sortie`
en fait des planches, sans vrai téléphone. Un toucher, Échap ou « Passer » finit l'acte ; `prefers-reduced-motion` choisit la version calme. La gare
(quai, enseigne, horloge à l'heure de France, porte « TIREZ », « POUSSEZ » au dos) est dans `moteur/src/scene/station.ts`, debout à chaque halte ; le jeu de l'abeille est dans `moteur/src/bee/poses.ts`.

**Le budget** (450 000 triangles, 150 appels de dessin), compté par `moteur/src/acts/budget.test.ts` avec le compteur du vol (`moteur/src/build/views.ts`), au pire de quatre heures, dont le soleil
couchant, gare, grésil et ombres compris, avec la tenue la plus lourde. **Depuis la rencontre avec le lot « villes », rien ne dépasse, et l'essai n'accepte plus aucune exception** :

| Quand | Téléphone droit | Téléphone couché | Ordinateur |
|---|---|---|---|
| Un acte, aux seize gares | 284 816 et 115 | 350 190 et 124 | 348 377 et 125 |
| Le repos, aux seize gares, vue habituelle | 243 411 et 116 | 321 029 et 121 | 321 029 et 122 |
| Le repos, vue tournée tous les 10° et reculée à 6 m | 256 462 et 116 | 328 622 et 124 | 328 622 et 124 |
| Un acte à une auberge de fortune, 105 lieux | 233 153 et 99 | 279 392 et 113 | 279 392 et 113 |
| Le repos à une auberge de fortune | 226 655 et 96 | 257 693 et 110 | 257 693 et 110 |

Avant, habillée : 162 appels à Valence, et 41 auberges de fortune sur 105 au-dessus. Une auberge de fortune ne se rencontre plus que pour un vol commencé avant les villages.

**L'eau des rivières et des lacs se voit aussi loin que son carreau** depuis le 2026-12-28, en vol comme à la gare. Une borne à 500 m l'arrêtait net dans un champ, trois kilomètres avant Tain. L'enlever coûte au pire
6 400 triangles et 5 appels à une gare ; les tableaux comptent sans elle.

Ce qui allège l'acte et le repos (`LEAN`, `moteur/src/budget.ts`) :

- **un seul carreau complet, celui de la gare, pendant un acte et au repos** : rien ne change quand elle se lève, ni quand elle passe le bord d'un carreau en freinant. Sur un écran droit, tout carreau à moins de
  60 m de la gare est complet aussi ;
- **rien de détaillé dont le centre est à plus de 950 m**, là où les autres carreaux pèsent plus de 285 000 triangles ensemble : plus aucun village n'y arrive (259 026 au plus, à Orange). La règle ne sert plus
  qu'aux auberges de fortune ;
- **l'écharpe, les lunettes et les chaussures ne font plus d'ombre à part** : elle tombait dans la sienne. Quatre appels de moins, partout.

**`LEAN` n'est plus nécessaire au budget.** Essayé sans lui, avec les trois carreaux complets du vol et tout le décor : au pire 342 162 triangles et 129 appels, tenue la plus lourde comprise. L'enlever rendrait
leurs arbres et leurs fenêtres aux carreaux voisins (ci-dessous), et plus rien ne changerait entre le vol et la gare. **À décider par OshOEz** ; laissé en place, parce que le village au sol va changer ce point de vue.

**Ce que `LEAN` coûte à l'image**, pendant un acte et tout le repos :

- au téléphone couché et sur ordinateur, au bord d'un carreau (Mérindol 11 m, Villelaure, Montélimar et Tain 43 à 58 m), les arbres proches du carreau voisin restent des losanges ;
- partout, les ruisseaux de 4 m de large manquent dans les carreaux voisins.

Le pire de chaque gare, **habillée**, triangles et appels :

| Gare | Un acte, téléphone droit | Un acte, couché et ordinateur | Au repos, couché et ordinateur |
|---|---|---|---|
| Lyon | 205 227 et 83 | 241 279 et 91 | 215 697 et 86 |
| Vienne | 280 478 et 86 | 345 852 et 108 | 316 691 et 99 |
| Roussillon | 205 456 et 82 | 246 592 et 94 | 247 486 et 93 |
| Sarras | 143 241 et 76 | 184 641 et 84 | 166 265 et 76 |
| Tain | 192 206 et 93 | 218 260 et 97 | 185 293 et 85 |
| Valence | 190 733 et 92 | 250 826 et 110 | 243 336 et 109 |
| Loriol | 176 273 et 80 | 223 440 et 93 | 191 790 et 89 |
| Montélimar | 240 964 et 101 | 271 368 et 98 | 206 023 et 80 |
| Saint-Paul-Trois-Châteaux | 170 156 et 87 | 213 690 et 97 | 179 251 et 82 |
| Orange | 217 754 et 89 | 268 402 et 100 | 266 146 et 99 |
| Entraigues | 232 002 et 111 | 274 673 et 122 | 274 121 et 120 |
| Cavaillon | 196 533 et 87 | 249 237 et 97 | 223 839 et 93 |
| Mérindol | 188 881 et 82 | 167 075 et 73 | 159 468 et 68 |
| Villelaure | 139 729 et 84 | 169 566 et 88 | 157 887 et 90 |
| Mirabeau | 156 370 et 70 | 201 695 et 79 | 182 674 et 66 |
| Manosque | 196 243 et 71 | 240 183 et 81 | 230 860 et 74 |

**Orange est au kilomètre 185,9** (choix de l'agent) : à 186,0, la ligne traverse le Théâtre antique, 11,7 m sous le haut de son mur. Il y a maintenant 25,6 m de vide sous la gare, et
`station.test.ts` refuse toute gare de village à moins de 5,5 m d'un toit ou d'un arbre. Une abeille déjà posée à 186 000 y reste, à une auberge de fortune. Aucune en production tant que le lot 1 des
villages n'y est pas : les deux partent ensemble.

**Au repos, ni l'auberge ni la vue ne touchent rien** (choix de l'agent). Dehors, elle est 7,5 m à côté de la ligne et 3,2 m plus bas, là où plus rien ne garantit le vide :

- la vue au repos descend moins bas qu'en vol (`RESTING_LOW`, −0,1 rad au lieu de −0,25). Cela suffit aux seize gares, Entraigues comprise ;
- **sur 4,2 % de la ligne, une auberge de fortune se pose un peu avant l'endroit où l'abeille s'arrête**, 205 m au plus : son plancher ou la vue y auraient touché un toit ou un arbre. Les 309 tronçons sont dans
  `moteur/src/scene/blocked.ts`, écrits par `node outils/auberges.mjs` (moins d'une minute), à relancer si la ligne, ses carreaux ou la place de l'auberge changent : `blocked.test.ts` échoue sinon. Sa vraie
  position ne change pas.

**À montrer à OshOEz** :

- le jeu lui-même : la porte qu'elle pousse alors qu'il est écrit « TIREZ » ; au retour, « POUSSEZ », et elle en est fière ;
- au premier regard après une longue absence, la sortie joue quand même, d'un toucher on la passe ;
- au retour, elle pousse la porte au lieu de la tirer : elle s'ouvre vers l'intérieur du tube ;
- au repos, l'enseigne et l'horloge sont hors du cadre : on les voit en tournant la vue, ou pendant un acte ;
- l'arrivée finit assise, sans choix à l'écran, tant que l'exploration n'existe pas ;
- en vue paysage, sans tube, la porte se dresse seule dans le vide.

**Pas vérifiés** : un vrai téléphone, WebGPU, la fluidité en temps réel (les planches sont prises image par image, en WebGL 2 logiciel), un vrai lecteur d'écran, les tenues pendant les poses.

**Limites connues, pour plus tard** :

- à ×60, « Fop » ne se voit jamais, le voile coupe : pour le voir, la page d'essai, ou une vitesse de 4 (calculé, pas joué) ;
- `main.ts:93` : le guetteur d'images lentes ignore le paysage derrière la fiche et les actes, donc Poly n'y est pas proposé ;
- hors réseau, elle reste figée 4 s avant l'acte, le temps d'attendre un décor qui ne vient pas ;
- à l'heure prévue, la page attend que le serveur dise qu'elle est posée : elle vole sur place au-dessus de sa halte, à 0 km/h, ses ailes et le décor vivent.
  D'habitude cela ne se voit presque pas ; 2 s si une lecture vient d'avoir lieu, 15 s au pire si le serveur ne répond pas sans que la connexion tombe ; ensuite la page se dit hors réseau et la sortie joue ;
- vue tournée au repos, le mur du chalet peut tout cacher ; « Recentrer » en sort ;
- la fierté devant « POUSSEZ » se lit « elle examine la porte » ;
- la rencontre avec le lot « villes » est faite : une seule découpe par boîte, `inView`, et un seul compteur, `moteur/src/build/views.ts`.

### Le réseau de routes

Des routes vont relier les grandes villes à Valensole, fabriquées une à une sur la branche `feat/reseau`. La première est
**Chartres → Paris** : 114,2 km par l'Eure, les étangs de Rambouillet, la vallée de Chevreuse, Versailles et la Seine. Son tracé
est un choix de l'agent, à voir dans sa [feuille de route](../referentiel/lignes/chartres-paris/feuille-de-route.md).

**La deuxième est Paris → Sens** : 156,5 km par la Seine, Vaux-le-Vicomte, Fontainebleau, le Loing et l'Yonne
([feuille de route](../referentiel/lignes/paris-sens/feuille-de-route.md)). Son tracé passe le contrôle ; sa ligne, ses 511 carreaux (503 faits pour
elle, 8 sont ceux de `chartres-paris`) et ses 93 carrés lointains sont faits. `?ligne=paris-sens` l'ouvre dans le moteur. Elle n'est pas relue.

**État au 2026-12-28 : les deux lignes sont dans le dépôt, fabriquées, pas encore relues à l'image.** `feat/reseau` a repris `dev` (le panneau
refait, le lot « villes », les réglages) et sa PR vers `dev` est ouverte, pas fusionnée. Ce qui a été vérifié ce jour-là, sur un serveur local :

- **la page de couverture du panneau liste les trois lignes** : Chartres – Paris (114 km, 358 carreaux), Lyon – Valensole (318 km, 1 041 carreaux)
  et Paris – Sens (156 km, 511 carreaux), soit 1 902 carreaux et 305 carrés lointains, et dessine leurs couloirs. Rien ne déborde à 390 px ;
- **le poids publié est de 160 Mo** pour les trois lignes (89,0, 42,3 et 30,2 Mo, des carreaux communs comptés dans chacune). Depuis, OshOEz a
  retiré la limite de poids : le panneau affiche « 160 Mo », seul (« Le réseau de routes, avant la suite », plus bas) ;
- **le jeu en ligne ne change pas** : les 1 227 fichiers de `lyon-valensole` (la ligne, ses 1 041 carreaux, ses 179 carrés lointains) sont identiques
  à l'octet à ceux de `dev`, et sans `?ligne=` la page demande les mêmes fichiers qu'avant. Seules deux lignes de `moteur/src/main.ts` diffèrent ;
- `?ligne=paris-sens` ouvre le décor de la ligne, sans ruchée ni serveur, sans erreur ; `?ligne=une-ligne-qui-n-existe-pas` affiche « Le décor n'a
  pas pu s'ouvrir… » ; un nom qui n'est pas fait de lettres et de tirets ouvre le vol d'essai sur `lyon-valensole`, pas le jeu ;
- **le budget tient sur les deux lignes**, sauf 10 m vers le km 2,03 de Paris → Sens, vue tournée ; compté le 2026-12-28 avec le lot « villes » (tableau plus bas) ;
- **`reseau.json` dit Chartres → Paris « relu »** (114 km relus, sur le panneau), alors que ce document ne dit nulle part qu'elle a été relue à l'image :
  à confirmer ou à remettre à « fabriqué » par OshOEz ;
- **l'image du conteneur porte tout `referentiel/`** : 160,8 Mo, contre 89,6 Mo sur `dev`. L'image n'a pas été construite pour l'essai.

- **Le relief lointain avait des trous** : là où l'IGN n'a pas de donnée, le service rend une altitude très basse, et la fabrique en faisait de
  faux creux, ou la mer. Règle décidée le 2026-12-27 (`fabrique/far.py`) : au lointain, un point sous -15 m est un point manquant, lu entre ses
  voisins connus ; sans voisin, il est à 0 m, comme la pleine mer. Un point qui touche un trou comblé, à plus de 40 m sous ses voisins, est
  manquant lui aussi (choix de l'agent pour les 40 m). Neuf carrés sont refaits, dont quatre de `chartres-paris` ; refaits à part, tous les
  carrés de `lyon-valensole` sortent identiques, l'étang sous le niveau de la mer près de Fos compris. Reste faux : quatre points du carré
  `704_6736`, qu'aucun trou ne touche. Le détail et les limites sont dans [`SOURCES.md`](../referentiel/SOURCES.md), « Les trous du relief lointain ».
- **La mer compte comme 0 m**, décidé par OshOEz le 2026-12-28 : les carreaux de Dieppe, du Havre et de Nice se fabriquent (`drown`, dans
  `fabrique/line.py`). Est en mer un point hors de toute commune, près d'un trait de côte ; un trou dans les terres arrête toujours la fabrique.
  La fissure de Montpellier (`770_6279` et `771_6279`), de trois points de large, est comblée (`mend_wide`). Aucun carreau publié ne change. **La mer est aussi une surface
  d'eau, `Mer`, et rien n'y pousse** (décidé le même jour ; `open_water`, dans `fabrique/tile.py`) : la BD TOPO n'en donne aucune en mer. **Reste à
  trancher : de loin, elle est encore un sol nu.** Le moteur ne dessine l'eau que dans ses trois carreaux complets, les plus proches ; au-delà, il faudrait
  toucher à `moteur/`. Règle, mesures et limites : [`SOURCES.md`](../referentiel/SOURCES.md), « La mer, dans les carreaux de 1 km ».
- **Le LiDAR HD manque de Moret à Sens**, un tiers de la route : les arbres y viennent du MNS corrélé, qui ne distingue pas un arbre d'un
  pont ou d'un bateau. Au confluent de Montereau (km 118,5), l'image du moteur montre des arbres dans l'eau et sur un pont. Sur l'image de
  contrôle du tracé, le dessus des arbres est en dents de scie après le km 105, et le vol le suit. Le MNS lui-même manque sur 9,7 % du carreau
  `696_6808` (km 119,5 à 120,1) : aucun arbre n'y est connu.
- **Vu aux six images du moteur** (km 0,5, 26, 62, 84,5, 118,5 et 147, sur ordinateur, aucune erreur de console) : aucun trou ni marche du sol.
  Vaux-le-Vicomte (km 62) est dessiné comme des immeubles ordinaires, et l'abeille y vole dans les cimes : un houppier remplit le bas de l'image.
  Au Grand Canal (km 84,5), un arbre passe entre elle et la caméra. Les arcades de l'aqueduc de la Vanne (km 147) ne sont pas dessinées.
- **Le budget tient en vue habituelle, sur les deux lignes du réseau**, compté le 2026-12-28 avec le lot « villes » par `node outils/budget.mjs` : vue habituelle, tous les 20 m, tenue la plus lourde et ombres comprises. Avant ce lot,
  Paris → Sens montait à 875 591 triangles et 183 appels, Chartres → Paris à 967 542 et 175.

  | Écran | Chartres → Paris | Paris → Sens |
  |---|---|---|
  | Téléphone droit, 390 × 844 | 319 285 et 115 | 323 444 et 115 |
  | Téléphone couché et ordinateur | 406 109 (km 112,1) et 128 | 400 698 (km 94,6) et 133 |

  Vue tournée, 144 vues par lieu : au pire 447 397 et 138 sur Chartres → Paris (km 112,1), 426 147 et 147 sur Paris → Sens. **Un seul endroit dépasse, sur 10 m** : Paris → Sens, km 2,021 à 2,030, téléphone couché et
  ordinateur, vue tournée, pendant qu'un carreau change de niveau, **457 268 triangles**, 1,6 % de trop. `node outils/budget-tour.mjs` sort donc en erreur sur cette ligne, que le jeu n'emprunte pas encore. À régler avant qu'il l'emprunte.
- Au nœud de Paris, `chartres-paris` arrive à 72,2 m et cette route part à 58,9 m : une marche de 13 m si l'on enchaîne les deux.

- `referentiel/lignes/noeuds.json` donne les points que les routes partagent. Paris est le point zéro des routes de France.
  Un nœud est écrit une fois, à la main, dans un commit : aucun outil ne le réécrit à partir d'un tracé.
- `python3 fabrique/make.py trace chartres-paris` contrôle un tracé avant toute fabrication : `fils.json` y déclare les fils suivis,
  les lieux survolés et les traversées de ville, par leur clé dans la BD TOPO. L'outil affiche le nom et la nature que donne l'IGN à
  côté du nom déclaré. Les règles, les natures de fils et celles de lieux acceptées sont en tête de `fabrique/route.py`. Un nom ne fait
  pas un lieu remarquable : une école, un lieu-dit, un pont ou un monument sans nom, un monument aux morts, une stèle, une croix ou une borne sont refusés. Des lieux
  à moins de 300 m les uns des autres comptent pour un seul. `chartres-paris` passe le contrôle.
- **Un fil ne compte que là où la ligne le suit 2 km d'une traite**, à moins de 400 m. 100 m de suite plus loin ne coupent pas la traite, mais ne
  comptent pas comme suivis. Les morceaux d'une rivière sont un seul fil si l'IGN leur donne le même nom et qu'ils se touchent. Un bois n'est pas un
  fil, ni un cours d'eau que l'IGN nomme « Aqueduc … », qui coule sous terre. `chartres-paris` suit ses fils sur 77 % de sa longueur hors des villes, pour
  60 % demandés.
- **`make.py ligne` et `make.py carreaux` refusent une route qui ne passe pas ce contrôle.** Une seule exception, écrite avec sa
  raison dans `OLDER` (`fabrique/route.py`), liste close par un essai : `lyon-valensole`, tracée avant ces règles, qui a 27,5 km tout droit à partir du km 142.
- **Tout droit, 2 km au plus**, ou 4 km le long d'un seul fil déclaré, droit lui aussi, à moins de 100 m d'un bout à l'autre. Les essais n'ont pas la
  géométrie des fils : ils refusent plus de 2 km, sauf un tronçon écrit dans `ALLOWED` (`fabrique/tests/test_route.py`) : un seul aujourd'hui, la dérivation de Courlon, sur `paris-sens`.
- Une vallée se déclare par son cours d'eau ; les crêtes et les côtes attendent la première route qui en aura besoin.
- **Le cache de l'IGN** (`fabrique/bruts/`) n'a pas de date : une géométrie déjà téléchargée n'est jamais relue après une nouvelle
  édition de la BD TOPO. Pour la relire, supprimer son fichier. Une réponse vide n'est plus gardée.
- `?ligne=chartres-paris` ouvre une autre ligne dans le moteur ; `outils/capture.mjs --page mesure --ligne chartres-paris --km 19.8,92`
  la photographie.
- **Ce que le serveur de production ferait d'une seconde ligne**, si cette branche partait telle quelle (lu dans le code ; le 2026-12-28, le
  panneau, `?ligne=` et les téléchargements ont été essayés sur un serveur local, pas l'envoi ni l'image) :
  - `outils/deployer.mjs` envoie tout `referentiel/`, donc les trois lignes : 160 Mo de carreaux par version, et il en garde trois ;
  - `serveur/static.ts` liste tout `referentiel/` au démarrage : la seconde ligne, ses carreaux, `fils.json` et `noeuds.json` se
    téléchargent par leur nom exact. Chaque fichier demandé reste compressé en mémoire jusqu'à l'arrêt du serveur ;
  - le monde (`serveur/main.ts`), la page du jeu (`moteur/src/pages/game.ts`) et le panneau du mainteneur (`moteur/src/admin.ts`) ne lisent
    que `lyon-valensole` : aucune abeille ne vole sur l'autre ligne. Depuis le panneau refait, sa page de couverture, elle, liste toute ligne qui a
    son `carreaux.json` ;
  - `?ligne=chartres-paris` et `?page=mesure&ligne=chartres-paris` y ouvrent pourtant le décor de cette ligne, sans ruchée ;
  - la base ne garde que le numéro de version de la ligne, pas son nom, et les deux lignes sont en version 1 : elle ne les distinguerait pas.
- **Le LiDAR HD manque de Chartres à Maintenon**, du km 0 au km 20,4. Les arbres et l'altitude de vol y viennent du MNS corrélé de
  l'IGN, dont le service ne donne pas l'édition : un choix de l'agent, à confirmer par OshOEz. Sans lui, le vol passait sous des cimes sur
  1,9 km. Quand l'IGN publiera le LiDAR : supprimer les carreaux que `make.py carreaux` annonce, puis relancer `ligne` et `carreaux`,
  jamais `--refaire`. Lyon → Valensole n'est pas refaite avec le MNS.
- **Les monuments sont dessinés comme des immeubles**, et les aqueducs, ponts et statues sont absents des carreaux.
- **Le budget tient en ville** depuis le lot « villes » (tableau de Paris → Sens, plus haut). **Les arbres venus du MNS restent** (choix de l'agent principal, à confirmer par OshOEz) : ils sont la vérité du lieu.
  `npm test` ne compte que Lyon → Valensole. Aucune des deux routes n'est essayée sur téléphone.

### La météo et la saison dans le décor

Depuis le lot 11, le ciel, les arbres et le sol suivent la vraie météo et la vraie date : pluie, neige qui tombe, neige au sol, ciel
couvert, brouillard, orage, feuillages, rafales, fenêtres allumées la nuit. La lavande reste violette, sous la neige aussi.

- **Le voir** : `npm run dev`, puis `?page=ciels`, ou `#ciels` sur la page privée : un même lieu sous dix ciels, par boutons ;
  `&depart=5880` le montre au bord du village. `npm run build && node outils/capture.mjs --page ciels` en fait une planche. Ces ciels
  sont inventés, pas relevés.
- **Mesurer sous la pluie** : `?page=mesure&ciel=pluie`, ou `orage`, `neige`, et les autres noms de `moteur/src/pages/ciels.ts`.

| Fichier | Ce qu'il fait |
|---|---|
| `commun/snow.ts` | La neige au sol, heure par heure : ce qui tombe s'ajoute, la chaleur et la pluie l'enlèvent |
| `moteur/src/scene/season.ts` | La table des feuillages, par jour et par altitude |
| `moteur/src/scene/materials.test.ts`, `scene.test.ts` | Ce que les shaders donnent vraiment : la lavande violette chaque jour et sous la neige, les conifères, un arbre de près et de loin ; et la vraie scène, sans carte graphique |
| `moteur/src/scene/precipitation.ts` | Pluie et neige, en particle system |
| `moteur/src/scene/materials.ts`, `sky.ts` | Le reste : `setAir` lit la météo d'un instant, les matériaux et le ciel s'en servent |

- **La neige au sol voyage avec la météo**, donc avec chaque relevé : un moment rejoué montre la sienne. **La base ne change pas** :
  `snowDepth` y était déjà, à 0. Les relevés d'avant ce lot se lisent donc sans neige. Après la mise à jour, une prévision déjà gardée
  reste sans neige jusqu'à sa relecture, trois heures au plus.
- **Le budget** compte la pluie : 1 500 gouttes et flocons au plus, soit 3 000 triangles. Le pollen, qu'ils remplacent, en
  faisait 1 000 ; et un appel de dessin de plus. Le calcul de « La ligne entière » les compte. Sous un ciel clair, rien de plus n'est dessiné.
- **La mesure, avant et après**, au même endroit (`?page=mesure&depart=4500`, 390 × 844, deux passages) : image médiane de 300 ms avant,
  300 ms après sous un ciel clair, 317 ms sous l'orage ou la neige ; la plus longue passe de 450 à 467 ms. C'est un rendu logiciel, en
  WebGL 2, où l'écart vaut un seul pas de 16,7 ms : un ordre de grandeur, pas une mesure, et pas la cadence d'un téléphone. **Les
  seuils du lot 4 sous la pluie restent à vérifier sur l'iPhone**, avec `?page=mesure&ciel=orage`.

Choix de l'agent, à corriger au besoin :

- la fonte est celle du plan, sans réglage sur un vrai hiver : 0,1 cm par degré et par heure, 0,1 cm par millimètre de pluie ;
- la neige est celle de la maille de l'abeille, sur tout ce qu'on voit : les montagnes au loin ne blanchissent pas d'elles-mêmes ;
- le brouillard et l'orage d'une nouvelle heure arrivent en une vingtaine de secondes ; après une coupure ou au rejeu, tout de suite ;
- un éclair est une lueur lente (0,8 s de montée, 2,4 s de descente), toutes les 8 à 20 secondes, et jamais si le système demande
  moins d'animations ; la pluie et la neige, elles, tombent quand même ;
- dans la vue tunnel, rien ne tombe : le tube l'abrite. Dans le paysage vu à travers le tube, il pleut dehors seulement ;
- la construction du carreau dit de chaque arbre s'il est persistant ou caduc (`habitOf` dans `moteur/src/build/trees.ts`), le même de près
  et de loin ; l'herbe pâlit seulement. Les arbres dénudés gardent leur volume, couleur de branches ;
- deux fenêtres sur cinq s'allument au coucher du soleil, dans les trois carreaux complets seulement.

Limites connues : le blé reste doré toute l'année ; la pluie traverse l'avant-toit de la terrasse ; un trait de pluie ne tient pas
compte de la vitesse de l'abeille.

### Les objets au bord du chemin et le Sac à dos

Depuis le lot 13, quand le joueur regarde et qu'elle vole, un objet luit parfois au bord du chemin. Le bouton du moment le signale ; dans le
paysage, la vue se tourne vers lui. Touché, il vole vers elle, son tampon s'affiche (« Trouvé à Montélimar, le 3 mai, sous la pluie »), et
« Le Sac à dos » l'habille.

- **Le voir** : `npm run build && node outils/capture.mjs --parcours objet`. En vrai, le premier objet arrive une vingtaine de secondes à
  trois minutes après le premier départ, puis le temps d'atteindre un emplacement.
- **Les routes** : `GET /api/finds`, et sous `/api/bees/<rang>` : `POST …/presence`, `POST …/finds/<n>`, `PUT …/outfit`. Toutes demandent le cookie de la
  ruchée ; un test à deux ruchées le montre.
- **La base passe en version 4** : tables `encounter` et `find`, colonnes `hive.outfit` et `bee.draws`. Une base de la version 3 est
  convertie par un test, copie comprise.

| Fichier | Ce qu'il fait |
|---|---|
| `commun/draws.ts` | La règle des tirages, sans réseau ni base |
| `referentiel/accessoires.json` | Les 200 : famille, ancre, modèle s'il existe |
| `serveur/world.ts` | Choisit l'objet et l'emplacement, vérifie le toucher, garde la tenue |
| `moteur/src/presence.ts` | Le signal du joueur, une fois par minute |
| `moteur/src/scene/find.ts` | L'objet, sa lueur et son anneau |
| `moteur/src/bee/gear.ts`, `anchors.json` | Ce qu'elle porte : points d'accroche et réglages repris de l'atelier E6 |
| `moteur/src/ui/trunk.ts` | Le Sac à dos, les silhouettes, le tampon |

**P3, choix de l'agent, à confirmer par OshOEz** : les 20 accessoires du lot 1 sont donnés, et les 5 pilotes du lot 0 sont à trouver
(canotier, masque aux concombres, sac à dos, ordinateur, bottes). À trois par jour au plus, une ruchée assidue les a tous dès le deuxième jour ; ensuite, plus rien
n'apparaît, jusqu'à ce que d'autres modèles existent. **La collection y met fin** : le Sac est vide au départ, et le champ `given` n'existe plus. Une ruchée d'avant garde ses 20.

**Choix de l'agent principal, à confirmer par OshOEz à l'essai 3 : un objet trouvé a toujours sa place sur la feuille d'étape.** La règle d'écart (10 km,
20 minutes) ne vaut pas pour lui.

| Lecture des règles, 6.5 | Ce que voit le joueur |
|---|---|
| **Retenue** : « ce que le joueur a fait passe devant » | Son premier objet, trouvé quelques minutes après l'Envol, est sur la feuille, juste après le départ : deux moments presque au même endroit. Trois objets remplissent la feuille : ni pointe, ni ciel rare, ni lieu |
| L'autre : un objet trop près du départ cède sa place | Cinq moments bien répartis, mais le premier objet n'y est presque jamais ; il reste dans la ligne « Trouvé au bord du chemin » |

Les autres moments, et les combats à venir, gardent leurs distances, y compris avec un objet.

**À confirmer aussi par OshOEz** :

- **le bloom** : les règles, section 9.2, disent « emissive + bloom » ; le plan et le lexique le gardent éteint. Il est éteint : l'objet a une émission et un
  halo dessiné ;
- **la place des 25 accessoires sur l'abeille** : tous ont été repris un par un, pour l'allure autant que pour ce qui la traversait (« Voir ce qu'elle porte »,
  plus bas). À regarder surtout : les antennes qui sortent par le dessus des chapeaux, les chapeaux penchés, l'ordinateur et la manette tournés vers la vue du
  jeu, et sa façon de se tenir de trois quarts sur les planches.

Autres choix de l'agent, à corriger au besoin :

- un tirage a une chance sur trois de donner un objet, et sinon rien. Il n'y a plus d'embuscade en vol depuis le 2026-12-27 : son tiers ne donne
  rien, et les objets restent aussi fréquents. Les rencontres iront dans les hautes herbes des villages (lot 3 des villages) ;
- sans geste depuis cinq minutes, aucun tirage, même quand des signaux se perdent : les règles, 8.5, passent avant le plan, pour qui deux minutes sans
  signal étaient une ouverture ;
- s'il n'y a pas d'emplacement avant qu'elle se pose, le tout premier objet n'est pas perdu : il attend le tirage suivant ;
- la limite vaut pour la ruchée, une sœur ne la remet pas à zéro. Elle était de trois objets par jour ; la collection la met à un (`OBJECTS_A_DAY`), et
  seul l'objet attrapé compte (OshOEz, 2026-12-29). Tant qu'un objet attend une abeille, un tirage n'en pose pas d'autre dans la ruchée ;
- **la vue tourne vers l'objet** et se penche : à 390 px de large, un objet sur deux n'entrait jamais dans l'image. Un test le vérifie sur
  tous les emplacements de la ligne, de 5 à 60 km/h ;
- la zone à toucher est un vrai bouton, posé sur l'image, de 56 px au moins : le clavier et le lecteur d'écran le trouvent aussi ;
- le casque audio prend la place du chapeau ; l'objet de la main droite disparaît pendant le café, celui de la main gauche sur la terrasse, où la table est de
  ce côté, et la planche quand elle se repose ;
- une tenue habille aussi l'abeille des rejeux. Elle valait pour toute la ruchée ; depuis la collection, chaque abeille a la sienne ;
- Sac à dos ouvert, elle montre son visage au-dessus de la feuille ;
- au plateau, elle garde sa tenue ; pendant ce vol, le signal du joueur s'arrête, et rien n'apparaît sur le chemin de la sœur qui voyage : il ne le verrait
  pas ;
- les 175 objets sans modèle ont une silhouette par famille, sans nom ; les 5 pilotes aussi, tant qu'ils ne sont pas trouvés.

Limites connues :

- les règles réservent certaines familles à un lieu, une saison ou une heure. Les 5 pilotes sont tous dans les familles qui sortent
  partout ; un test échouera le jour où un objet d'une autre famille aura un modèle sans être donné ;
- à 5 km/h, au fond de la gorge la plus profonde, un objet n'est à l'image que trois secondes environ ;
- **ce qui traverse encore** : son abdomen sort par le dos de la doudoune, qui n'a pas d'ouverture pour lui ; les bottes mordent un peu sur le bas de la
  doudoune, debout sur une planche, en surplace et au café ; la sangle des lunettes d'aviateur passe par-dessus le casque de scooter puis s'y enfonce ;
- **les ailes entrent encore dans trois objets**, sur dix instants d'un battement, à 600 points par aile. En croisière : l'écharpe, huit instants, 4,9 cm au plus ;
  le casque de scooter, neuf instants, 2 cm ; le bob, un instant, 0,4 cm. En virage, le casque de scooter va jusqu'à 4,7 cm, le bob jusqu'à 2,1 cm, et la casquette
  et le casque de vélo sont touchés aussi, de 0,8 à 1,6 cm. Dans son corps nu, elles entrent de 6,4 cm en croisière, 9,2 cm en virage ;
- les ailes et deux objets ensemble : dans la doudoune, leur racine entre de 1,7 cm au plus dès qu'un chapeau, l'écharpe ou un sac les descend ; dans la baguette,
  l'aile droite entre deux à quatre instants, 4,2 cm au plus, avec un chapeau, les lunettes ou un sac. Sur une planche, la baguette n'est pas touchée ;
- la baguette sur une planche : jusqu'à 0,7 rad de virage, 13,8 % du pain au plus est sous sa peau. À 0,8 rad à droite, le virage le plus serré, 16,8 % en moyenne et
  18,7 % au pire, contre 14,3 % avant cette pose par la même mesure : le bout du pain entre dans sa tête. La ligne Lyon → Valensole ne dépasse pas 0,23 rad, seul le
  vol libre atteint ce virage ;
- **un modèle à refaire, les bottes** : le pied est dedans, mais leur tige est trop haute et trop large pour ses jambes courtes, et bâille de face. Un
  accessoire neuf aurait une tige à la cheville, resserrée, et un cou-de-pied plus haut.

**Voir ce qu'elle porte.** `node outils/capture.mjs --page tenues` habille l'abeille du jeu, avec le code du jeu, et range les images en planches dans
`fabrique/bruts/accessoires/` : un accessoire par ligne, un angle par colonne, une planche par point d'accroche. Rien à construire avant : la page
`moteur/tenues.html` n'est pas dans le site publié.

| Option | Ce qu'elle fait |
|---|---|
| `--pres` | Cadre sur ce qu'elle porte |
| `--tenue acc-bob+acc-echarpe` | Une tenue au choix, à répéter pour en avoir plusieurs |
| `--pose virage` | `croisiere`, `aile-haut`, `aile-bas`, `virage`, `virage-droite`, `surplace`, `cafe`, `cafe-bu`, `sommeil` |
| `--angle face` | `jeu`, `sac`, `face`, `dos`, `gauche`, `droite`, `dessus` |
| `--vers apres` | Un sous-dossier, pour comparer avant et après |

`moteur/src/bee/fit.test.ts` garde le résultat sans navigateur : chaque accessoire la touche sans s'y enfoncer, les chaussures cachent les pieds, la doudoune
cache la poitrine, les antennes sortent des chapeaux, les semelles portent sur la planche, son bras
n'y entre pas dans ce qu'elle tient, les ailes n'entrent pas dans un objet plus qu'on ne l'a mesuré, sur dix instants d'un battement, ce qu'elle tient reste droit. **Un nouvel accessoire** :
son modèle dans le catalogue, sa ligne dans `anchors.json`, une planche regardée, puis ce test.

Choix de l'agent, à corriger au besoin :

- les points d'accroche étaient tous 10 cm trop en arrière (elle mesure 1,50 m) : c'était la cause commune de presque tout ce qui la traversait ;
- une antenne part de l'extérieur du chapeau, comme par un trou fait pour elle, et reprend sa place quand il s'enlève ;
- la charnière des ailes descend de 9 cm et s'écarte de 7,5 cm avec un chapeau ou un casque (sauf la couronne), les lunettes d'aviateur ou l'écharpe, de 13 à 15 cm
  avec un sac ou un jetpack (`wings` dans `anchors.json`) ; de tout ce qu'elle porte, le plus large décide. La racine est alors à 1,4 cm de la peau, à 3,3 cm
  avec un sac ;
- sur une planche, elle se tient de trois quarts, le pied gauche devant, et regarde où elle va ; la planche pointe 23° à gauche du vol, le nez un peu bas, et descend
  de l'épaisseur des chaussures. Son bras droit reste ouvert sur le côté, à la même hauteur dans tous les virages, comme pour l'équilibre : sinon il passait à travers ce
  qu'il tient ;
- le canotier, la casquette, le bob, le bonnet à pompon, la couronne et le béret penchent vers sa droite, du côté de la vue du jeu ; le pompon du bonnet de
  nuit tombe du même côté ;
- ce qu'elle tient reste droit, quoi que fassent ses bras, comme sa tasse : le miel ne coule pas, l'écran de l'ordinateur regarde le joueur ;
- le canotier passe de 1,05 à 1,35, le jetpack de 1,1 à 0,8.

**Le budget, avec la tenue et l'objet.** Le compte du budget les contient depuis le lot « villes », ombres comprises : l'objet et son anneau, 3 appels de dessin et
3 206 triangles au plus ; une tenue complète, 16 appels et 20 080 triangles depuis que trois familles ne font plus d'ombre. Il tient partout sur la ligne et au plateau (« La ligne entière », plus haut) : il n'y a plus rien à décider. La page de
mesure et `node outils/capture.mjs --webgpu` ne voient toujours ni objet ni tenue.

Pas vérifiés : un vrai téléphone, un objet ou une tenue en WebGPU, un lecteur d'écran, le geste d'un vrai doigt sur une cible qui bouge.

### La carte du voyage

OshOEz a demandé une « mini map sur l'écran de vision », et « quand on clique dessus on a la map en mode gps ». Une petite carte se tient en haut à
gauche du paysage. Touchée en vol, elle ouvre en plein écran la carte qui guide : l'abeille au tiers bas, son cap vers le haut, la commune survolée, la prochaine ville et sa
distance, ce qui reste jusqu'à Valensole, l'heure où elle se pose. Un bouton passe de « Suivre » à « Toute la ligne », avec les étapes.

**À l'auberge, la même grande carte sert à choisir la prochaine halte** (OshOEz, 2026-12-27) : les villages à une jauge pleine devant elle, pleins s'ils sont à
portée, vides sinon, et dessous une liste de vrais boutons : le lieu, la distance, la durée avec le vent prévu, le nectar, et ce qu'il manque aux autres. Toucher
un point de la carte ou une ligne choisit le même village ; « Partir vers … » la fait partir (`moteur/src/ui/halts.ts`).

- **La voir** : `npm run build && node outils/capture.mjs --parcours carte`.
- **Le poids** : aucune dépendance, aucun objet 3D, aucun service extérieur. Du SVG, regardé une fois par seconde quand le paysage est visible, et redessiné
  seulement si elle a bougé d'un pixel. `relief.json` (33 Ko, 10 Ko compressé) n'est lu qu'au premier paysage.

| Fichier | Ce qu'il fait |
|---|---|
| `moteur/src/ui/chart.ts` | La géométrie, sans page : ce que chaque carte montre, la prochaine ville, la place des noms |
| `moteur/src/ui/map.ts` | La petite carte, la grande, et ce qu'elles écrivent. Les mots viennent de `journeyWords`, comme au tableau de vol |
| `fabrique/far.py`, `make.py relief` | Les courbes de niveau, tirées des carrés lointains déjà au dépôt. À relancer pour chaque nouvelle ligne |

Choix de l'agent, à corriger au besoin :

- **le titre de la grande est celui du tableau de vol** (`placeWords`) : la commune qu'elle survole, comptée depuis le bord où elle entre. La distance de la
  prochaine ville va jusqu'à ce bord aussi. Il n'y a donc plus de prochaine ville au-dessus de Valensole, soit les dix derniers kilomètres ;
- la petite carte montre 36 km de côté, le nord en haut : la ligne entière n'y dirait rien. La grande montre 25 km devant elle ;
- **« prochaine ville »** : une commune qui n'en a pas de plus grande à moins de 10 km le long de la ligne. Il y en a 19 de Lyon à Valensole, et la règle
  marche aussi sur une ligne de hameaux ;
- « Toute la ligne » ne nomme que ces villes ; les courbes de niveau s'y effacent vers 40 km de la ligne, là où le relief connu s'arrête ;
- une ville est posée sur la ligne, là où elle passe au plus près : `lieux.json` ne donne pas sa position ;
- les étapes sont les lieux où elle a dormi, d'après le carnet, et la halte où elle va, en jaune, avec le nom de son village à la place de celui de la commune ;
- la carte saute d'une position à l'autre, sans animation, pour tout le monde : elle avance d'un pixel toutes les sept secondes. Le réglage « moins
  d'animations » n'a donc rien à changer ;
- arrivée, elle ouvre sur la ligne entière. Dans un rejeu, la carte montre le lieu rejoué, sans les heures ni les nuits à venir ;
- un glissé qui part de la petite carte ne tourne pas la vue, un pincement ou une molette n'y zoome ni la vue ni la page ; « Recentrer » vient en bas à gauche sans la déplacer. Elle s'efface quand le Sac à dos
  s'ouvre, comme lui : elle couperait le chapeau ;
- un changement de rendu dans « Paramètres » rouvre le moteur, pas la carte : la petite reste en place et suit l'abeille pendant que le décor revient ;
- ni petite carte dans le vol libre au plateau (5 km de côté, hors de la ligne), ni dans la démonstration.

Pas vérifié : un vrai téléphone, un lecteur d'écran, Safari et Firefox.

### Les deux cartes de France

Demandées par OshOEz, faites le 2027-01-02 sur `feat/cartes` ([conception](superpowers/specs/2027-01-02-cartes-design.md), choix de l'agent marqués). **Pas encore vues par lui.**

- **`?page=carte`** : les 46 lignes et les 352 haltes qui ont un village. Toucher un lieu ouvre le vol libre autour de lui ; « Carte » y ramène.
- **Le bouton « Carte de France » du tableau de vol** : les abeilles de tous les joueurs, et leurs totaux, par `GET /api/map` (`serveur/flock.ts`). Aucune migration.
- **À relancer : `node outils/carte.mjs`**, quand une ligne change ou quand une halte gagne ou perd son village. `outils/carte.test.mjs` échoue tant que `referentiel/carte.json` n'est pas à jour.

Pas vérifié : un vrai téléphone, un lecteur d'écran, Safari et Firefox.

### Le vol libre autour des villages

Décidé par OshOEz le 2026-12-29 ([plan](superpowers/plans/2026-12-29-vol-libre-villages.md)). Les sept tâches sont faites sur `feat/vol-libre-villages`, relues sauf la dernière. **Rien n'est montré à OshOEz, rien n'a été vu sur un téléphone.**

**Le village entier à toutes les haltes** ([conception](superpowers/specs/2026-12-31-villages-entiers-design.md), dernière section), sur `feat/villages-socle` : l'outil `outils/places.mjs --style` pose toutes les haltes d'un style. Sur 361 haltes : 296 placées (Paris compris), 43 avec réserve, 12 dont le village est posé à la main, 10 sans place. `--verifie` refait les 339 trajets de `haltes.json` : aucun ne touche quelque chose. Budget tenu à tous les passages de la voie en vue droite, et en vol libre à moins de 700 m de chaque village ; comptes refaits le 2027-01-02 sur le décor réaliste de `dev` ; marges les plus minces : Montech 449 957 triangles, Mont-Sainte-Odile 448 011, Norrois 150 appels. Les touffes du mode Texture s'ajoutent, plafonnées à part par `TUFTS` (66 000 triangles, 3 appels). Autour de Valensole agrandi à 1,05, avec un cinquième de vrais arbres en moins (`thin` 0,8), la grille de 10 m (2 989 872 vues) donne au pire 440 361 triangles et 137 appels. Etroits, olliergues et ponsonnas ont été reposées, avec réserve. Prochaine action : OshOEz décide des 10 haltes sans place et regarde la planche des réserves. Pas vérifié : un vrai téléphone, le vol libre au-delà de 700 m.

**La zone jaune** (OshOEz, le 2026-12-31, [conception](superpowers/specs/2026-12-31-villages-entiers-design.md), point 4), sur `feat/zone-jaune` : un disque jaune cerclé de violet marque le replat de chaque tour, sous sa colonne et son anneau quand elle vole. C'est là, et là seulement, qu'on choisit la prochaine halte. Il est dans le même objet que la colonne : aucun appel de dessin de plus en vol, un seul au repos et dans les actes (`scene/find.ts`).

**Ce qui marche :**

- **À une halte qui a un village en 3D**, elle sort du tube et se pose en haut de la tour, le village sous elle. Un doigt glissé ou levé sur l'image, ou une flèche du clavier, et elle s'envole.
- **En vol** : une flèche dit où est la tour, à combien de mètres et combien plus haut ou plus bas ; la touche G le dit à un lecteur d'écran. Elle rentre en revenant se poser, par « Rentrer » ou par Échap. Au bord de la zone, une butée douce lui fait faire demi-tour.
- **On choisit la prochaine halte sur la zone jaune** : le choix s'ouvre de lui-même quand elle s'y pose après un vol, par elle-même, par « Rentrer » ou par Échap ; à l'arrivée du tube et au chargement, le bouton habituel l'ouvre. Fermer le choix la laisse posée. La halte choisie, elle s'élève à la verticale, puis rejoint le tube. À Valensole, la zone est au moulin et n'ouvre rien.
- **À une halte sans village en 3D**, le même vol part de l'auberge et y revient, et le choix reste aussi dans la barre du vol. **À une auberge de fortune**, il n'y en a pas : le doigt y tourne la vue, comme avant.
- **Un nouveau village n'a rien à coder** : une ligne `ledge` sur sa tour dans `build/styles.ts`, et `perch.test.ts` vérifie que ni elle ni la vue ne traversent un mur, un toit, un arbre ou la gare. Les dix villages posés l'ont, Le Départ des Cimes compris.
- **Rien du vol n'est envoyé** au serveur.

- **L'essayer** : `npm run dev`, puis `?page=plateau&village=<style>`.
- **Le voir** : `npm run build`, puis `node outils/capture.mjs --parcours plateau` (le vol à Lyon et à Valensole) et `--parcours animations` (le départ de la tour de Lyon, l'arrivée sur celle de Montélimar, et un retour sur la zone jaune, suivi du départ).
- **Compter un lieu** : `node outils/budget-villages.mjs --village <style ou halte> [--ligne lyon-valensole] [--coeurs 4]`, code de sortie 1 s'il y a un dépassement.

**Le budget** (450 000 triangles, 150 appels de dessin), compté le 2026-12-31, après l'allègement. **Aucune vue comptée ne dépasse** :

| Lieu | Compte | Vues | Triangles au plus | Appels au plus |
|---|---|---|---|---|
| Mirabeau | vues déjà lourdes | 1 179 | 437 447 | 149 |
| Lac du Sautet | vues déjà lourdes | 251 | 396 424 | 150 |
| Montélimar | vues déjà lourdes | 422 | 404 096 | 147 |
| Lyon | vues déjà lourdes | 80 | 417 669 | 146 |
| Tain | vues déjà lourdes | 36 | 422 802 | 149 |
| Entraigues | vues déjà lourdes | 66 | 432 954 | 147 |
| Don | vues déjà lourdes | 42 | 412 132 | 148 |
| Aiguines | vues déjà lourdes | 19 | 411 402 | 139 |
| Baume-les-Dames | vues déjà lourdes | 13 | 409 576 | 136 |
| Plateau de Valensole (`outils/budget-plateau.mjs`) | dernière partie coupée | – | 443 849 | 145 |
| Vosges (`kaysersberg`, `--ligne strasbourg-mulhouse`) | toute la zone | 36 101 | 430 082 | 150 |
| Occitanie (`port-la-nouvelle`, `--ligne perpignan-narbonne`) | toute la zone | 29 957 | 421 249 | 126 |
| Volcan (`la-coquille`, `--ligne limoges-clermont`) | toute la zone | 18 437 | 384 723 | 135 |
| Amiens, la plus lourde des haltes sans village en 3D | toute la zone | 39 168 | 427 875 | 126 |
| Lille, Arras, Aveluy, Corbie, Loriol, Saint-Paul-Trois-Châteaux, Orange, Mérindol, Manosque | toute la zone | 233 472 | 422 389 | 137 |
| Toutes les autres haltes, Amiens comprise (231) | **échantillon** | 638 026 | 421 822 | 126 |

L'échantillon : un point tous les 500 m, tous les 15 degrés, à 8 et 70 m, sur ordinateur seul. Aucune halte n'y passe 95 % du budget ; les pires ont été recomptées sur toute la zone (Méouge 423 214 triangles et 137 appels, Zinc 437 048 et 132). Entre deux points, une vue plus lourde peut se cacher.

**Ce qui tient le budget en vol** (choix de l'agent) : autour d'une gare sans village en 3D, un seul carreau entier, et les carreaux les plus loin laissent la place au relief lointain quand le sol des autres pèse plus de 180 000 triangles (`LEAN.most`, `lighten`) : une grande ville perd ses maisons à partir de 1,4 km environ. Le carreau entier compte aussi : plus de 530 000 triangles avec les autres (`LEAN.all`), et les plus loin partent, ce qui arrive au bord d'Amiens (Lille → Amiens) et à la gare du Mans (choix de l'agent). À plus de 600 m d'une gare (`BESIDE`), son village n'a plus d'ombre et la voisine n'est plus dessinée.

**Choix de l'agent**, à corriger au besoin :

| Choix | Raison |
|---|---|
| Premier geste : doigt glissé de 8 px, doigt levé, ou flèche du clavier | Le pincement zoome encore. Prix : posée à une halte, la vue ne se tourne plus au doigt |
| Debout sur le replat le jour, sans tasse ; assise endormie la nuit | Le repos se voit sans la table. Bulletin, Feuille et choix de la halte ne changent pas |
| En vol, à une halte sans tour, le bouton du moment passe dans la barre et ouvre la même carte. À une tour, la barre ne garde que « Parler » | Un seul choix de halte dans le jeu. Il montre la Feuille d'abord si elle n'est pas lue, comme au sol |
| De retour sur la zone jaune, le choix s'ouvre avant la Feuille, même non lue | C'est ce qu'OshOEz a demandé là ; le bouton dit encore la Feuille |
| Disque de 0,9 m de rayon, jaune #ffc31f ; elle s'y pose dès 6 m | Il tient sur les replats regardés ; le miel de la charte est trop pâle sur la pierre |
| Au repos, la vue est à 9 m, à l'opposé du village, penchée de 0,42 à 0,65 rad selon sa profondeur sous elle | Une seule règle pour tous : le ciel se voit sur un ordinateur, sauf où le village sortirait de l'image (Coteaux, Mirabeau et Lyon, entre autres) |
| Décollage en 1,4 s et pose en 1,2 s hors de la carte des hauteurs | Cette carte tient une tour à son sommet : elle jetterait l'abeille en l'air |
| Flèche dès 25 m, cachée sous 20 ; arrondi à 5 puis 10 m | Elle ne clignote pas |
| La flèche dit « Zone jaune », au moulin de Valensole aussi | Le mot nomme ce que l'on voit |
| Auberge de fortune : pas de vol libre | Pas de village, et les règles n'y promettent rien |
| Le gag de la porte et la chaise qui bascule restent aux haltes sans tour ; sur une tour, la version « première fois » n'a pas la nacelle qui part sans elle | Elle ne prend plus la nacelle pour descendre |
| Les hauteurs se chargent dès le repos | Elle répond au premier geste. Prix : les carreaux de la zone sont téléchargés même si elle ne vole pas |
| « Plateau » disparaît une fois arrivée à Valensole | Elle est déjà posée dessus, au moulin, à 430 m du petit rucher |
| La tour du Beffroi a un côté de sa galerie avancé de 0,7 m | Son plancher ne convenait pas : la cloche et un pilier la touchaient. Le modèle est changé, sans un triangle de plus : à regarder |
| À une tour à droite de la ligne (Don), elle passe au-dessus du tube | La gare est à gauche : tout droit, elle traversait le tube |
| Sur un téléphone droit, la ligne « Pose le doigt sur l'image… » prend sa place pour moitié à l'image et pour moitié au bulletin, dont le bas s'efface en fondu | Une ligne du bulletin était coupée au bord du bouton |

**Limites connues :**

- elle traverse la gare et les maisons en bois des haltes sans village en 3D : la carte des hauteurs ne les connaît pas ;
- les villages modelés et pas encore posés n'ont pas de replat noté : `perch.test.ts` échouera le jour où on les pose sans `ledge`. L'étape à ajouter au skill `creer-village` attend l'accord d'OshOEz ;
- sur un téléphone droit, au repos, l'horizon ne se voit pas : le bandeau du haut le couvre ;
- sur un téléphone droit, la coupure du bulletin au bord du bouton est **adoucie, pas supprimée** : un bulletin plus haut que sa place est encore coupé, sous un fondu, et se lit en le faisant défiler ;
- après un rejeu ou un saut, elle peut se voir quelques secondes sans sa tour, le temps que les carreaux du lieu arrivent. Vu dans `--parcours soir`, en rendu logiciel ; la durée sur un vrai téléphone n'est pas connue.

**À voir sur un vrai téléphone** : le premier geste (part-elle quand on le veut, et seulement là ?), les trois façons de voler près des murs, les images par seconde au-dessus de Lyon et de Mirabeau, la lecture de la flèche en plein soleil, le retour sur la tour. Pas vérifiés non plus : WebGPU, un lecteur d'écran.

### Le vol libre au plateau

Depuis le lot 14, une abeille arrivée peut **sortir du tube** et voler librement au-dessus de Valensole, pilotée au pouce.

- **L'essayer tout de suite** : `npm run dev`, puis `?page=plateau`. Ni arrivée ni beau temps à attendre, trois façons de voler, et par façon
  le temps volé et le nombre de touchers.
- **Le voir en entier** : `npm run build && node outils/capture.mjs --parcours plateau` joue la Sortie par 5 °C, le vol de nuit, un
  vol par façon avec de vrais touchers, et un demi-tour au bord.
- **La Sortie** : à l'arrivée, le bouton du moment dit « Sortir du tube », et l'écran le temps qu'il fait : « Dehors, 9 °C, pluie, 12 km/h de vent. Elle
  peut sortir. » **Depuis le 2026-12-28, rien ne la retient**, ni la température, ni la pluie, ni le vent. OshOEz : « Frustrant j'ai une abeille arrivée mais
  elle peut pas sortir. Comme il fait 9 degrés au lieu de 10 là-bas... On enlève les restrictions de température et de temps c'est contreproductif ». La nuit,
  et un ciel que le service météo n'a pas donné, ne la retiennent pas non plus (choix de l'agent) ; l'écran dit alors « Dehors, le temps
  est inconnu pour l'instant. Elle peut sortir. », sans valeur inventée (`skyKnown` dans l'état), et le décor est dessiné par temps calme, comme pendant le voyage.
- **Côté serveur** : `POST /api/bees/<rang>/out` répond 409 seulement si aucune abeille n'est arrivée, et retient l'heure de la première Sortie : colonne `out_at` de
  l'abeille. L'attente n'a jamais été dans la base : elle était recalculée à chaque demande, donc une abeille déjà arrivée sort sans migration. **Une page
  restée ouverte pendant la mise en ligne** applique encore, jusqu'à son rechargement, son ancienne règle de température, de pluie et de vent ; la nuit ne la
  retient plus, car le serveur lui dit toujours un soleil haut (`plateau.elevation`, 90, que la nouvelle page ne lit pas : **à retirer à la mise en ligne
  suivante**, dans `serveur/world.ts` et `commun/api.ts`). Dès qu'une sœur est sortie, le bouton « Plateau » ouvre le vol
  pour de bon : pendant qu'une autre voyage, et après son arrivée. Les sœurs suivantes volent, et leur `out_at` reste vide.
- **Rien du vol n'est envoyé** : pendant un vol, le serveur n'a reçu que la lecture habituelle de l'état.
- **Changer de pilotage** : `FREE.scheme` dans `free/settings.ts`. Les trois boutons le remplacent pour ce téléphone, le temps que l'essai tranche.

| Fichier | Ce qu'il fait |
|---|---|
| `commun/plateau.ts` | La forme de `plateau.json` |
| `fabrique/make.py plateau <ligne>` | Les 5 × 5 carreaux autour du bout de la ligne, et `plateau.json` |
| `moteur/src/free/` | `settings` (les réglages), `pilot` (le vol, traduit d'E9), `controls` (les trois commandes), `free` (le tout, image par image) |
| `moteur/src/build/top.ts` | La plus haute chose tous les 4 m : sol, toits, arbres. Les ponts n'y sont pas : elle peut les traverser |
| `moteur/src/ui/free.ts`, `pages/plateau.ts` | Le bandeau et la manette ; la page d'essai |

Choix de l'agent, à corriger au besoin :

- **le vol attend les hauteurs des 25 carreaux** (« Le plateau se prépare… ») : un sol qui arriverait en retard la jetterait en l'air ;
- le cap de départ de `plateau.json` part du nord géographique, comme toute la ligne ; la fabrique fait la conversion ;
- elle repart toujours du bout de la ligne, et « Rentrer » ramène à la vue tunnel ;
- la caméra du vol est droit derrière elle, celle d'E9 : celle de la ligne, de côté, sortirait son chemin d'un téléphone tenu droit ;
- « Faire partir une sœur » reste possible avant la Sortie, en petit, sur l'écran d'arrivée ;
- sur la page d'essai, le temps d'une façon de voler part du premier toucher : lire la page ne compte pas pour la première ;
- au bord, la page le dit : « Le bord du plateau : elle fait demi-tour. » ;
- les flèches pilotent quelle que soit la façon choisie, et Échap rentre.

**Mesure** (calculée par `node outils/budget-plateau.mjs`, quelques minutes ; une image par seconde pendant trois minutes au-dessus du
village, la pluie et une tenue complète comprises, à l'heure la plus lourde, d'aussi près et d'aussi loin que le zoom va) : 241 718 triangles et 97 appels de dessin au plus au format téléphone, 286 557 et 110 sur ordinateur, pour un
budget de 450 000 et 150. Sur 25 152 vues par écran, un cap tous les 15 degrés, tous les 250 m sur tout le plateau et plus serré autour des lieux tendus, aucune ne dépasse (2026-12-28) : 364 075 et 116 au pire au téléphone, 438 197 et 143 sur ordinateur. Avant que la tenue maigrisse, un pas plus fin autour du pire lieu donnait 445 230 et 145 ; pas refait depuis. La commande échoue si une vue dépasse. Les images par seconde d'un vrai téléphone ne sont pas connues.

**À confirmer par OshOEz : « Faire partir une sœur » avant la Sortie.** Personne ne l'a demandé. Sa raison, un hiver qui bloquerait les voyages, est tombée
le 2026-12-28 avec l'attente ; le bouton reste, sans gêner.

Pas vérifiés : un vrai téléphone (la prise en main, les images par seconde, un appel qui coupe un geste), WebGPU, un lecteur d'écran.

### Les modes Texture et Poly

Deux demandes d'OshOEz, le 2026-12-27. D'abord : « Tu me met un toggle pour activer le bêta mode réaliste ? » Puis, une fois vu : « Le mode réaliste est
par défaut et si le frame rate est instable ou trop bas ca propose de passer en mode Poly », « On renome realiste en mode Texture », « le switch est
dans les paramètres et pas sur la page ». Le jeu s'ouvre donc en **Texture** ; **Poly**, les facettes, est le mode léger. En Poly, le jeu ne charge, ne
compile et ne calcule rien de Texture.

- **Changer de mode** : « Paramètres », puis « Affichage ». Le choix est retenu sur l'appareil. Qui avait allumé la bêta reste en Texture ; qui l'avait
  allumée puis éteinte reste en Poly (choix de l'agent : la clé de stockage garde son ancien nom, `hyperbzz.realistic`, pour lire ces choix).
- **« Paramètres »** s'ouvre par un engrenage, sur le tableau de vol et dans le panneau du vol libre. La place de l'engrenage est un choix de l'agent :
  jamais sur la vue paysage, à la suite de « pas sur la page » ; dans le vol libre, juste après « Rentrer », où rien ne le déplace.
- **« Tube dans le paysage »** est dans « Paramètres » depuis le 2026-12-30 : OshOEz l'a enlevé de l'écran du paysage. Choix de l'agent : le libellé, sa place sous
  Texture et Poly, et son absence dans le vol libre, où il n'y a pas de tube. Le choix déjà retenu sur l'appareil reste valable (`hyperbzz.tube`).
- **Le filet vers Poly** (choix de l'agent) : si le décor ne s'ouvre pas en Texture (une erreur, un programme que la carte graphique refuse, la carte perdue
  avant la dixième image, ou dix images qui ne viennent pas en 60 s), le jeu rouvre une fois en Poly, et le dit quand Poly est là ; si Poly échoue aussi, il ne dit que l'échec. Rien n'est retenu : la visite suivante
  réessaie Texture. L'avis attend qu'un panneau ouvert se ferme, comme la proposition de Poly : dessous, personne ne l'entendrait. Les 60 s comptent aussi le téléchargement : sur un réseau très lent, l'avis pourrait se tromper de cause.
- **La veille des images** : elle propose Poly, elle ne bascule jamais seule. La demande est d'OshOEz, les seuils sont un choix de l'agent : des fenêtres de
  5 s ; trop bas, la médiane sous 24 images par seconde ; instable, plus de 20 % des images au-delà de 50 ms ; deux fenêtres de suite font une proposition,
  une seule par visite. « Garder Texture » est retenu : plus jamais proposé sur cet appareil. Elle se tait hors du paysage, quand la page est cachée et
  pendant qu'un carreau charge : un appareil qui charge sans cesse pourrait ne jamais recevoir la proposition.
- **Forcer un rendu, le temps d'une visite** : `?rendu=texture` ou `?rendu=poly`, avec toutes les adresses. Ni filet minuté, ni proposition dans ce cas.
  Le choix retenu ne change pas ; choisir dans « Paramètres » l'emporte sur l'adresse.
- **La bascule rouvre le moteur**, comme après la perte de la carte graphique : même moment du vol, avis « Le décor se charge… », et un seul des
  deux rendus est compilé. Le panneau reste ouvert pendant ce temps.
- **En images** : `npm run build && node outils/capture.mjs --parcours reglages` joue Paramètres, les deux rendus, le sac, le zoom, la proposition et le
  filet. `--rendu paires` prend quatre lieux dans les deux rendus. `--rendu poly` ouvre n'importe quelle autre capture en Poly.

| Fichier | Ce qu'il fait |
|---|---|
| `moteur/src/look.ts` | Le choix, ce qui est retenu, ce que l'adresse force |
| `moteur/src/ui/settings.ts`, `ui/notice.ts` | L'engrenage et son panneau ; l'avis d'une ligne ou deux |
| `moteur/src/opening.ts`, `frames.ts` | Le filet ; la veille des images et ses seuils |
| `moteur/src/scene/surfaces.ts` | Les surfaces de Texture, toutes calculées par le code : ni image, ni modèle, rien à ajouter à `SOURCES.md` |
| `moteur/src/scene/materials.ts`, `sky.ts` | Les mêmes dix matériaux dans les deux rendus ; en Texture, soleil × 1,208, brume × 1,3, bord des ombres plus doux |

**Ce que fait cette version** : herbe et terre sur le sol, fleurs sur les rangs, feuillage sur les couronnes, tuiles, enduit, volets et croisées
sur les maisons, lit de rivière. Les maillages sont ceux de Poly : **ni triangle, ni appel de dessin de plus**, un test compare les deux, touffes à part (plus bas).

**Ce qu'elle ne fait pas** : les formes restent celles de Poly. De près, un arbre a une silhouette anguleuse et un rang se découpe en
triangles. Les nuages restent en volume, l'abeille n'est pas réhabillée.

**La suite, et son prix**, d'après l'[essai](explorations/beta-semi-realiste.md) et le budget actuel (au pire des lieux comptés de la ligne, 433 625 triangles sur 450 000 et 143 appels sur
150, avec une pointe connue à 461 271, tenue comprise, les mêmes dans les deux rendus) :

| Étape | Ce qu'elle change | Ce qu'elle coûte |
|---|---|---|
| Relief lisse | Plus de facettes au sol | Aucun triangle ; des normales par sommet dans la construction des carreaux, donc plus de mémoire. Le moins cher |
| Touffes d'herbe près de l'œil | Fait le 2027-01-01, `scene/sown.ts`, plus bas | Le reste du budget des touffes, et des pixels dessinés plusieurs fois |
| Arbres à feuilles découpées | De vraies silhouettes d'arbres | Plus d'appels (45 de plus en vue rasante, dans l'essai) et des feuilles transparentes : **le même budget à relever** |

**Les vrais arbres ne sont plus des cailloux à facettes, essai du 2026-12-29 (choix de l'agent, à montrer à OshOEz)** : en Texture seulement, leurs couronnes sont
arrondies, feuillues et découpées par le shader ([lexique](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md), section 7.1), partout et sans réglage par
village ; ni triangle, ni appel de dessin, ni texture de plus ; Poly ne change pas. Sur une puce Apple M4 Pro, avec quatre fois les pixels du jeu, l'image coûte 0 à
1 % de plus sans la découpe, 6 à 10 % avec elle là où les arbres remplissent la vue, à 1 % près (`moteur=webgl`). **Jamais mesuré sur un téléphone.** La découpe tient dans `maskNode` et `maskShadowNode` de l'arbre
(`moteur/src/scene/materials.ts`) : les ôter la retire seule. Restent à facettes : au-delà de 250 m, les pyramides et les bois fermés.

**Les champs de lavande, 2027-01-01 (choix de l'agent, à montrer à OshOEz)**, sur la branche `feat/decor-lavande`. Sa demande : « des champs qui s'irisent avec le vent et des tiges et non des
gros blocs + animation boucle mal et jump ».

- **Le vent, dans les deux modes** : `gustOf` (`scene/materials.ts`) lit un bruit qui défile à deux échelles, la petite déformée par la grande. Il sert aux rangs, aux touffes, aux arbres et aux
  plantes des villages. Les sauts venaient de la longueur d'onde, arrondie à la trame de 30 km : à 15 km de l'origine, un vent qui tourne d'un rien déplaçait toute la vague. Le bruit roule maintenant dans huit
  directions fixes, et le vent mélange les deux plus proches : tourner ne change que leur part. Tout reste une fonction du seul instant. Les tests de `scene/tufts.test.ts` tiennent l'absence de saut, et qu'aucune rafale ne revienne en un quart d'heure.
- **Les rangs, dans les deux modes, sans un triangle de plus** : hauteur et teinte suivent le bruit du lieu, sans marche d'un morceau à l'autre ; chaque parcelle a sa clarté ; un morceau sur deux est retourné, 3,5 %
  sont chétifs. Là où une rafale couche les têtes, la couleur pâlit, jusqu'au sol des champs lointains.
- **Les touffes, en Texture seulement** (`scene/tufts.ts`) : jusqu'à 50 m de l'œil, des plants faits de cartes découpées ; de 14 à 95 m, des touffes plus simples, que les premiers recouvrent peu à peu. Chacune part à sa propre distance, en rentrant dans le sol : ni
  bord, ni trame. Le rang s'enfonce dessous et devient leur feuillage. Les aromatiques en ont aussi. **Blé, prés, tournesol, maïs, vigne et terres nues ont leurs plantes à eux** (`scene/sown.ts`, choix de l'agent) : trois cartes croisées, chacune disparaissant à sa propre distance, de 18 à 100 m ; en Texture, les talus du blé deviennent une nappe continue. La lavande est moins saturée qu'avant.
- **Leur budget est à part** : `TUFTS`, dans `moteur/src/budget.ts`, 66 000 triangles et 3 appels au plus, pour 70 000 et 4 permis. Le code s'arrête à cette limite, en gardant les plus proches ; un champ sans fin en demande
  65 844 au pire (prés). Poly garde 450 000 et 150, et ne charge rien de tout cela.
- **Près de l'œil** : un plant à moins de 1,3 m rentre dans le sol (il revient entier à 2 m), sinon ses seuls épis dépassaient du bas de l'image et semblaient flotter ; une carte vue par la tranche s'efface, sinon elle
  faisait un brin couché.
- **Pas vérifié** : aucune mesure sur un téléphone.

**À mesurer sur un vrai téléphone, rien ne l'a été** : le temps d'image en Texture, puis en Poly, au même endroit
(`?page=mesure&depart=4500&rendu=texture`, puis `&rendu=poly`), et la durée d'une bascule.

**Question pour OshOEz** : est-ce le rendu voulu, ou faut-il aussi les arbres à feuilles ? Ils demandent un budget de triangles et
d'appels plus haut pour ce mode.

**Vu sur ordinateur**, dans un Chromium en rendu logiciel, WebGL 2, donc pas la cadence d'un téléphone :

- en Poly, l'image est identique à celle d'avant Texture, octet pour octet, à trois lieux sur trois (lavande, forêt, vallée) ;
- en Texture, les dix ciels se lisent bien : la lavande reste violette sous la neige, les fenêtres s'allument la nuit ;
- une bascule rend l'image en 5 à 8 secondes et tous les carreaux en 31 à 45 secondes, sur une machine chargée. Au vol libre, l'abeille
  reste au même endroit, et une seule boucle d'animation survit, même après plusieurs touchers de suite ;
- **avec les villes allégées**, vu à Orange, à Valence, en forêt et en vallée : tuiles et enduit suivent aussi les bâtiments simplifiés du lointain, qui gardent leurs toits en pente et leurs
  fenêtres ;
- un moment rejoué **rendait** l'image du direct dans les deux rendus. Le 2026-12-30, `--parcours soir` échoue là-dessus, en Texture (Poly pas relancé) : 28,10 % des points diffèrent. Il échouait déjà
  sans le vol libre (27,88 % sur `190240d8`). Cause pas cherchée : c'est dans [à faire](a-faire.md) ;
- le filet a été vu avec une carte qui refuse tout programme ;
- **pas vérifiés** : le temps d'image des deux rendus et les seuils de la veille sur un vrai appareil, le filet en WebGPU, et Texture sur une vraie carte en WebGPU.

Choix de l'agent, à corriger au besoin :

- les couleurs sont un peu moins vives qu'en Poly, et l'ombre moins bleue : un grain sur des aplats très saturés fait jouet ;
- le panneau dit « Texture : herbe, tuiles et feuillages dessinés » et « Poly : facettes, plus léger » : la ligne entière se touche.

### Les bâtiments automatiques, par région

Demande d'OshOEz : « Les bâtiments automatiques sont tous les mêmes et un peu carrés. J'aimerais faire plus réaliste. » Fait sur `feat/decor-batiments`, le 2027-01-01,
**à juger par OshOEz sur images**. Tout le reste de cette partie est un choix de l'agent. Les villages d'abeilles faits main n'ont pas changé.

- **Dix-neuf régions**, chacune avec ses murs, ses couvertures, ses pentes, ses volets, son débord et l'écart de ses fenêtres : `REGIONS`, dans `moteur/src/build/houses.ts`. C'est là que se règle une couleur ou une
  proportion. La région est celle de la ville repère la plus proche ; chaque bâtiment regarde depuis un point tiré jusqu'à 45 km autour de lui, le plus souvent bien moins, donc deux régions se mêlent.
  Rien n'entre dans les carreaux : la position suffit.
- **Les toits** : deux pentes, quatre pentes, appentis, mansarde à lucarnes, terrasse. Les immeubles à l'emprise compliquée ont un toit plat et, dans les villes à mansardes, un dernier étage peint en mansarde.
  Église, château, tour, hangar, bureau et commerce ont chacun leur allure, d'après la nature et l'usage de la BD TOPO.
- **Un faîte ne monte jamais plus haut qu'avant** : pour une pente raide, c'est le mur qui descend. `shapeOf` garde l'ancien volume, que lisent les hauteurs survolées, les auberges et le
  vol libre ; `houseOf` dessine dessous, cheminée comprise, et un test le tient. Le prix : en Alsace, dans le Nord ou en Bretagne, les murs sont plus bas que la hauteur de l'IGN.
- **Les façades sont dans le shader** (`moteur/src/scene/facades.ts`), sans triangle : brique, pierre de taille, moellon, colombage, bardage, barres modernes, soubassement, bandeaux, chaînes d'angle, portes, vitrines,
  volets ouverts ou fermés, châssis de toit. L'octet libre de la couleur d'un sommet dit les matières, et `uv` porte le nombre de fenêtres et d'étages. En Poly : ouvertures, volets et colombages, sans grain.
- **Près et loin** : un seul tirage, d'après la vraie emprise. Seules les cheminées disparaissent à 400 m ; un carreau de 2 200 bâtiments ou plus n'en a pas.
- **Le budget** : aucun maillage ni matériau nouveau. Sur 1 110 carreaux bâtis, tirés un sur six, les bâtiments pèsent 3 % de triangles en moins de près, et autant qu'avant au loin. Le plus
  lourd des lieux comptés, Montpellier → Avignon, km 66,28, passe de 467 218 à 459 016 triangles ; Lille → Amiens, km 152,55, vue tournée, de 466 015 à 455 456 : deux dépassements connus, plus petits, pas effacés. Aux trois lieux les plus
  bâtis de chaque ligne, rien ne dépasse 359 906 triangles et 131 appels. Un carreau peut gagner ou perdre un à trois appels, quand ses cellules passent sous le seuil qui les réunit.
- **Pas vérifié** : le coût du shader sur un téléphone (il fait bien plus de calculs par point qu'avant), WebGPU, et la ligne entière au pas de 20 m, que `node outils/budget.mjs` recompte.
- **Ce qui reste faux** : un débord n'a pas de dessous ; une emprise en U garde un seul toit ; l'époque d'un quartier n'est pas connue, donc un immeuble moderne peut tomber dans un centre ancien.

### L'écran de chargement

Demandé par OshOEz, qui a choisi « Le rayon précis » (« Ok c bis 1 ») : dix-neuf alvéoles se remplissent en spirale, « Hyperbzz » au-dessus, un
mot court dessous. Relu, corrections faites, dans `dev`, **jamais vu sur un téléphone**. Tout est dans la
[conception](superpowers/specs/2026-12-28-chargement-design.md) : ce que vaut chaque alvéole, ce qui n'a pas de mesure, les choix de l'agent.

- **Une alvéole pleine est une chose arrivée**, jamais une durée. Celle des communes attend aussi les villages, lus en même temps. Le reste des carreaux du décor arrive ensuite, comme avant : le rayon ne les compte pas.
- **Pour ajouter une étape** : une ligne dans `CELLS` (`moteur/src/ui/loading.ts`), le total reste 19, et `arrived('…')` là où elle finit.
- **« Panne de miel. »** et « Recharger » remplacent le message d'échec sur fond violet, au premier chargement comme plus tard. « Aucun moteur 3D » reste
  tel quel : recharger n'y changerait rien. La bascule Texture / Poly et le retour de la carte graphique gardent « Le décor se charge… ».
- **En images** : `npm run build && node outils/capture.mjs --page chargement` suit les dix-neuf alvéoles, puis trois fichiers absents et un fichier suspendu.
- `moteur/src/start.ts` est maintenant le premier script du jeu : petit, il apporte les mots pendant que le moteur 3D arrive.

### Les essais

Le dossier `explorations/` contient huit essais jetables ; un neuvième, `e9-combat/`, est en cours.
Les pages sont privées, visibles d'OshOEz seul.

| Essai ou document | Page |
|---|---|
| [Rendu E1](../explorations/e1-rendu/README.md) | https://claude.ai/artifact/X7tW4ZxKAA4R2T4TZ4gu4k |
| [Tronçon E3](../explorations/e3-troncon/README.md) | Aucune |
| [Squelette E6](../explorations/e6-squelette/README.md) | https://claude.ai/artifact/Wtp1UygxysoNJzdNuTu1YW |
| [Atelier des abeilles E6](../explorations/e6-atelier/README.md) : modèles allégés, ailes, accessoires | https://claude.ai/artifact/UQXFvTdawU2282dZRcPV1Y |
| [Assemblage](../explorations/assemblage/README.md) : l'abeille au-dessus du vrai Valensole ([résultat](explorations/assemblage-valensole.md)) | https://claude.ai/artifact/W7NZqb61AwFDJqMC5ez842 |
| [Bêta semi-réaliste](../explorations/beta-semi-realiste/README.md) : le même kilomètre, à facettes ou semi-réaliste ([résultat](explorations/beta-semi-realiste.md)) | https://claude.ai/artifact/MRcBK4vJp9YFpKhc8HKTCj |
| [Règles du jeu](superpowers/specs/2026-12-26-hyperbzz-regles-design.md) : ses décisions | https://claude.ai/artifact/BdmQanNizS3xCfgqw1Pjy8 |
| [Course au souffle E10](../explorations/e10-souffle/README.md) ([résultat](explorations/e10-souffle.md)) | https://claude.ai/artifact/6kv996uohe9HK6gVuhuX8c |
| [Habillage E11](../explorations/e11-habillage/index.html) : la maquette de référence des écrans ([résultat](explorations/e11-habillage.md)) | https://claude.ai/artifact/BJ7rpM88LZHYA2mJf1hT6f |
| Plan et avancement | https://claude.ai/artifact/UAcCRAkmqu2bCUUtarC9Ax |

### Où est le travail

- **Les villages sous les gares** : V1 (deux clairières) est sur `feat/village`, l'outil et la règle (V2) sur `feat/village-outil`. `feat/village-suite` réunit les deux, `feat/village-a`, `-b` et `-c` (les huit sortes) et `dev` (jusqu'à la PR #47) : **c'est elle qui compte**, les autres ne servent plus. Pas poussée.
- **La collection d'abeilles**, le nouveau but du jeu voulu par OshOEz le 2026-12-28 : [conception écrite](superpowers/specs/2026-12-28-collection-abeilles-design.md), sur `escouade/refonte-collection-abeilles`, validée par OshOEz. [Plan d'ensemble](superpowers/plans/2026-12-28-collection-abeilles.md) en sept couches, et [plan détaillé de la première](superpowers/plans/2026-12-28-collection-couche-1-joueur.md). Plan accepté par OshOEz le 2026-12-28 ; [nouvel ordre des routes](superpowers/plans/2026-12-28-ordre-des-routes.md) transmis au chef de la cartographie le 2026-12-28. **La couche 1, le joueur, est construite** : plusieurs abeilles, cartes, niveaux, badges, Sac et tenue par abeille, routes `/api/player` et `/api/bees/<rang>/…`, et le jeu d'aujourd'hui tourne dessus. La mise à jour est répétée sur un vrai PostgreSQL 17 par `outils/repetition.mjs`, pas sur une copie de la production ([exploitation](exploitation.md), « La mise à jour de la collection »). **Les couches 2, 3 et 4 sont construites aussi** : [les écrans](superpowers/plans/2026-12-28-collection-couche-2-ecrans.md), [les trajets](superpowers/plans/2026-12-28-collection-couche-3-routes.md) et [la boucle](superpowers/plans/2026-12-28-collection-couche-4-boucle.md), avec le petit Rucher de cinq abeilles. **Neuf villes ont leur vrai trajet** : Lyon, Saint-Étienne, Marseille, Clermont-Ferrand, Montpellier, Nice, Dijon, Besançon et Limoges (`referentiel/trajets.json`). Une grande relecture des quatre couches est faite et ses corrections sont passées. Les coffres n'existent pas encore : ils viennent avec le lot 2 des villages. Chaque couche modifie la même entrée de `VERSIONS` et relance `outils/repetition.mjs`. **Rien ne va dans `dev` avant la couche 7** ; une PR par couche va vers `feat/collection`. Trois recherches sont faites : [raccords](explorations/c3-jonctions.md), [poids](explorations/c6-poids.md), [noms](explorations/c5-noms.md).
- **Tout est dans `dev`** depuis le 2026-12-28, par `feat/ensemble` : les villages (lot 1), les animations de la gare (lot A), la jauge de nectar, avec ce que `dev` avait déjà jusqu'à la PR #44 (villes, réglages, panneau
  refait, réseau de routes, icône, poids sans limite, sortie libre, écran de chargement, autoradio, mer à 0 m et nœuds du réseau). `feat/animations` et `feat/villages-abeilles` y sont entières : elles ne servent plus.
  **Rien de cela n'est en production.** Le village au sol (les huit sortes) se construit à part, sur `feat/village-suite`. Une seule découpe par boîte (`inView`) et un seul compteur (`moteur/src/build/views.ts`).
- **L'autoradio** (« Radio off », en haut) est dans `dev` (PR #40). **Son lecteur YouTube reste invisible** (PR #41) : OshOEz l'a tranché le 2026-12-28, en sachant que YouTube demande un lecteur visible et peut refuser de jouer ; ne pas le « corriger ». `moteur/src/ui/radio.ts` tient la liste des stations et crée au choix le lecteur officiel de YouTube ; `serveur/static.ts` n'autorise que ce cadre-là. Chaque station est l'identifiant d'un direct précis : si la chaîne en ouvre un autre, le changer dans `radio.ts`. Trois stations viennent de Lofi Girl, « Cyberpunk radio » de Neoncore FM. Safari et tous les navigateurs de l'iPhone exigent un second toucher, sur le lecteur, à chaque station : il se montre alors, et disparaît dès qu'il joue (choix de l'agent, 2026-12-29). Pas vérifié : un vrai téléphone. Hors de Chrome, la liste est celle de l'appareil.
- **L'icône du jeu** (onglet du navigateur et écran d'accueil de l'iPhone) est posée depuis le 2026-12-28 : « Sa tête », le visage de l'abeille sur fond lavande. `node outils/icone.mjs` refait ses quatre fichiers dans `moteur/public/`, et le serveur sert maintenant les `.png`. **Provisoire : OshOEz veut la changer plus tard** (« c'est la moins pire ») ; les douze autres des treize propositions ne sont pas dans le dépôt. Pas vérifié : un vrai iPhone, Safari, l'onglet d'un navigateur avec écran.
- La [PR #3](https://github.com/OshOEz/hyperbzz/pull/3) est fusionnée dans `dev` depuis le
  2026-12-26 (`a00dfa2`). La suite reste sur la branche `feat/e6-meshy` (choix de l'agent), en commits
  séparés par sujet. La [PR #4](https://github.com/OshOEz/hyperbzz/pull/4) vers `dev` est
  fusionnée aussi. La PR #6, de `dev` vers `main`, est ouverte et attend OshOEz.
- La 3D du lot 1 et celle du combat sont finies : 57 modèles allégés dans l'atelier E6, avec leur
  texture seule, plus les deux du pack aux couleurs de Nobori Partners, décidé par OshOEz. Aucun n'a
  été essayé en mouvement, ni en WebGPU, ni sur téléphone.
- Le banc E1 est corrigé et publié : sa mesure par technique va au bout sur l'iPhone d'OshOEz.
- L'essai semi-réaliste est dans `explorations/beta-semi-realiste/`. Il montre le même tronçon de
  Valensole, sans donnée ajoutée, en facettes ou en semi-réaliste, par un bouton. Le lancer avant son
  tour est la décision d'OshOEz ; ses techniques sont un choix de l'agent. Les passes 1 et 2 sont
  commitées. La passe 3, avec un interrupteur par technique du lexique 7.1, est commitée (`5cbe22f`) et sa page privée
  est à jour ; aucun téléphone ne l'a encore mesurée.
- Le robot Méca et l'Exo en corps entier (F1, 8 366 triangles) sont dans
  `explorations/e6-squelette/`, avec le squelette maison. Les six pièces de l'Exo restent dans
  l'atelier E6, avec les cinq autres armures.
- **Le rendu métallique est dans le dépôt** (`2f097f9`), validé par OshOEz, pour les six armures en
  pièces, le Méca et l'Exo F1. Le code le fait seul, sans texture de plus : palette lookup en TSL sur la
  couleur peinte, et clearcoat, dans `metal.js` (une copie identique par page : atelier et squelette).
  Les deux pages privées sont à jour. Défaut restant, sur l'Exo F1 : l'arrière du casque reste acier,
  avec une limite irrégulière sur la tempe.
- Les modèles allégés entrent dans le dépôt, sous CC BY 4.0. Les dossiers `bruts/` restent dehors.
- Le squelette de Meshy, et tout fichier qui en dérive, ne doit **jamais** entrer dans le dépôt.
- 13 skills three.js sont installés dans `.claude/skills/`. Ils restent hors du dépôt.

## Décisions du 2026-12-26 (matin)

OshOEz a répondu aux 11 questions de la
[page de décisions](https://claude.ai/artifact/MdFiVaHJW5cnvrY4WDkGqX) ; les images de la nuit restent dans la
[galerie](https://claude.ai/artifact/G3aJYTjJuGPuRsaVP8vUXH). Ses réponses sont dans le
[document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md), sections
4 (abeille, style, vent, modèles à générer), 7 (licence, noms) et 8 (E7), et dans la
[conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md), section 4, pour tout ce qui
touche à Meshy.

Il a notamment choisi autre chose que la recommandation de l'agent pour le vent (entier), le combat
(38 modèles, sans ensemble pilote) et l'entraînement de Meshy (laissé actif).

## Décisions du 2026-12-26 (après-midi)

Toutes d'OshOEz ; le détail est dans la [conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md),
sections 4 et 7 :

1. Les 3D du lot 1 et du combat sont validées, les cinq armures sont gardées. Les sept modèles
   « moyens » ne sont pas repris.
2. La baguette est brandie dans le poing, à sa grosseur d'origine : c'est la pose 3, qu'il a choisie
   après avoir refusé un réglage qui l'amincissait.
3. Le pack aux couleurs de Nobori Partners entre dans le dépôt public. Son sigle est une marque, hors
   CC BY 4.0. Plus tard, le pack sera réservé aux abeilles des membres de cette entreprise, par une
   preuve d'appartenance : un sceau à usage unique, décidé depuis. Rien n'est construit.
4. Une sixième armure, « full méca », sur le concept A1, à 1,5 fois l'abeille. L'agent en a fait
   un robot entier qui remplace l'abeille (choix de l'agent). Les six pièces grises du premier essai
   sont abandonnées.
5. Une septième armure, « Exo », volante, à propulseurs. OshOEz l'a jugée trop ronde en six pièces,
   puis a choisi le concept F1 : un corps entier, validé à 1,5 fois l'abeille, comme le Méca. Les six
   pièces restent au dépôt.
6. Les six armures en pièces sont resserrées au cran « Athlétique », et l'abeille maigrit dessous
   (« Très bien les armures »). Elles sont réglées pour `abeille-r3a-athlete-t3` seulement (choix de
   l'agent) : les autres abeilles les percent.
7. Pour l'essai bêta : « Juste le semi réaliste c'est génial ». La photo aérienne est écartée, et
   l'essai est à améliorer avec toutes les techniques du lexique 7.1. L'agent lit cette décision comme
   limitée à l'essai (choix de l'agent) : le style du jeu reste à facettes tant qu'OshOEz ne dit pas le
   contraire (question 11).

Règle pour le Méca et l'Exo : un design original, qui ne reprend ni le dessin, ni les couleurs, ni le nom
d'une œuvre existante.

## Décisions du 2026-12-26 (règles du jeu et métal)

Toutes d'OshOEz. La liste complète est dans la section 4 du
[document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md), le détail
dans les [règles du jeu](superpowers/specs/2026-12-26-hyperbzz-regles-design.md).

1. **Le voyage** (remplacé le 2026-12-27 par les [villages abeilles](superpowers/specs/2026-12-27-villages-abeilles-design.md) pour le coucher, le matin et le temps perdu). L'abeille vole sans le joueur. Au coucher du soleil, elle se pose seule. Le
   matin, elle ne repart que s'il se reconnecte ; s'il revient plus tard, elle repart à ce moment-là et le
   temps est perdu. En l'attendant, elle prend un café sur la terrasse d'un petit chalet. À Valensole,
   elle sort du tube et il la pilote en vol libre, dès le premier lot. La lavande est toujours violette,
   le pot reste simple pour le moment.
2. **Les rencontres.** Les combats sont sur le chemin. Ils n'apparaissent que quand le joueur regarde, et
   pas à chaque fois : il n'y a ni lieu fixe, ni combat manqué. Ils se jouent au rythme : un cercle se
   resserre vers le cercle optimal, on touche au bon moment, avec une tolérance, sinon l'adversaire
   frappe ; les coups réussis font des combos. Chaque coup reçu fait baisser une jauge d'énergie,
   nécessaire pour avancer ; à zéro, l'abeille se couche en pleine journée. Remplacé le 2026-12-27 : les rencontres sont dans les hautes
   herbes des villages, plus sur le chemin, et l'énergie se dépense au kilomètre. Armures et accessoires sont
   du butin.
3. **Les mini-jeux.** Pas de bouton pour accélérer pour l'instant : des boosts se gagnent dans des
   mini-jeux entre amis en ligne. Il y en a trois, et celui qu'on gagne est tiré au hasard. Le premier
   mini-jeu est une course où l'on souffle dans le micro. Elle se court dans un
   stade : départ à 0 km/h, le souffle donne de la vitesse, et l'abeille a de l'inertie. Le duo de tenues est décidé : casquettes et salopettes de
   plombier, une rouge et une verte, sans emblème ni nom de personnage.
4. **Les joueurs.** Pseudo libre, classement entre tous, étiquette visible de tous, 200 accessoires
   annoncés à l'ouverture. Séries quotidiennes possibles, notifications à décider.
5. **Quatre changements au cadrage.** Un numéro secret garde une ruchée et non une seule abeille ; le
   temps réel est ouvert pour les mini-jeux ; le premier chantier est la ligne depuis Lyon ; un combat
   mal mené peut coûter le reste de la journée de vol.
6. **Le rendu métallique** des armures : oui.

**Principe fixé par OshOEz : le jeu ne refuse rien par principe.** Présente chaque option avec son coût ;
il décide.

**Ce que l'annonce des 200 accessoires engage** : 175 restent à fabriquer, 63 par Meshy (lot 2, 1 260 à
1 449 crédits estimés) et 112 par le code. Les 63 attendent que Meshy soit rebranché ;
OshOEz le fera plus tard.

## Décisions du 2026-12-26 (habillage et tube)

Deux décisions d'OshOEz :

1. **La carte de voyage habille tous les écrans d'information.** Il l'a choisie pour le tableau de vol et pour
   la feuille d'étape, devant une maquette qui la comparait à un affichage tête haute ; le carnet, l'étiquette et
   les crédits suivent. Il accepte que le bandeau de papier cache le haut du ciel pendant le vol. Écrit dans les
   [règles](superpowers/specs/2026-12-26-hyperbzz-regles-design.md), section 6.7, et dans
   [E11](explorations/e11-habillage.md).
2. **En mode vision, une commande montre le tube**, translucide. Il est caché par défaut (choix de l'agent). Écrit
   dans les règles, section 5.5, et dans le
   [document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md), section 6.3.

Le lot 7 les a appliquées : voir « Les deux vues et le tableau de vol », plus haut.

Les chiffres de la ligne entière sont corrigés dans le plan : 317,8 km, environ 1 028 carreaux, 4 h 20 de machine et
60 Mo de JSON (estimations). Mesuré au lot 6 : 3 h 54 et 88 Mo.

## Prochaine action

**La collection est en production** depuis le 2026-12-29 (PR #122). Son essai sur un vrai téléphone reste à faire.
Ses demandes d'après l'essai, mieux voler et de vrais champs de lavande, sont dans [À faire](a-faire.md).

**Les huit premiers villages 3D sont en production** depuis le 2026-12-30 (PR #125), avec une base vidée (version 4, décision d'OshOEz ; [exploitation](exploitation.md)). **Tout ce qui reste est dans [À faire](a-faire.md)** ; l'agent de la collection a fini. Les 23 villes se chargent. Tout ce qui suit est un choix de l'agent :

- **Lyon** : `chalon-lyon` et `roanne-lyon` finissent au nouveau départ de la ligne, sur le Rhône, par Bellecour et le pont de la Guillotière (écart 0,0 m, virage 49° pour 60° permis). Elles arrivent un mètre plus bas que le départ : la gare de Lyon n'a pas bougé.
- **Valensole** : `nice-valensole`, `toulon-valensole` et `sisteron-valensole` finissent au nouveau départ du vol libre (écart 0,0 m), avec le Moulin des Lavandes à main droite. Le petit Rucher est 17 m devant ce départ, 5 m plus bas ; le moulin reste à sa droite.
  `sisteron-valensole` traverse le plateau dès Brunet : par la vieille ville, elle faisait 1,67 fois le vol d'oiseau, pour 1,6 permis.
- **Manosque** : c'est `marseille-manosque` qui a bougé, pas la halte ni la ligne de Lyon. Elle finit sur la halte (301 220), dans son axe (écart 0,1 m, virage 0°). Marseille et Aix-en-Provence gardent donc Manosque.
- **Une halte au raccord garde le cap de sa propre ligne** (`commun/journey.ts`) : sa gare, son auberge et la vue assise vers le village sont les mêmes d'où que l'on vienne. Un essai le tient.
- **Les 23 trajets sont en version 2.**
- **Lyon tient sous le budget depuis le 2026-12-30**, sur `feat/villages-3d-lyon-budget`, avec la tenue la plus lourde : 443 170 triangles et 148 appels au plus en vue tournée, au lieu de 460 251 et 151. C'est compté au départ, par le raccord du nord avec les carreaux des deux lignes, et aux fins de `chalon-lyon` et de `roanne-lyon`. Trois changements :
  - les pièces d'un même modèle se dessinent en un seul appel, et chacune garde sa teinte : une teinte de plus ne coûte plus rien, dans tous les villages ;
  - la maison basse passe de 2 500 à 1 500 triangles, sans toucher à ses images (`explorations/e6-atelier/reduire.mjs`) ;
  - à Lyon, les plantes les plus fines se dessinent avec les basses (`few`, `moteur/src/build/styles.ts`).
- **Les raccords** se comptent avec les carreaux des deux lignes : `node outils/budget-tour.mjs --raccords`, ou `--raccords chalon-lyon` pour ceux d'une ligne. Le 2026-12-30, les 24 raccords des 23 trajets tiennent, un lieu tous les 20 m sur 500 m de chaque côté. Les plus justes : Amiens → Paris → Sens (449 522 triangles) et Lyon (148 appels). Le changement de niveau d'un carreau n'y est pas compté.
- **Le reste tient**, tous villages 3D compris : au passage, 426 429 triangles et 143 appels en vue droite ; hors de Lyon, 443 113 et 148 en vue tournée, un lieu tous les 20 m ; assise, à toutes les haltes de Lyon–Valensole ; en vol libre, 448 609 et 148 autour de nos villages, 401 976 et 134 autour du petit Rucher.
  Au Moulin des Lavandes, la nouvelle tenue faisait 151 appels : les rangs des champs s'y regroupent un peu plus tôt (`THIN.arrival`, 450 au lieu de 400).
**Prochaine action pour les villages 3D** : réunir à `dev` les nouveaux arbres, le vol libre, le Beffroi et les bâtiments de Granit, Volcan et Corse, mesurés avec la collection.

Recaler les abeilles en chemin n'est pas écrit : OshOEz a préféré vider la base, et ne veut pas de recalage tant qu'il est le seul à jouer (2026-12-30). Le prochain changement de tracé reposera la question.

**La partie d'essai** : `npm run essai` ouvre une partie accélérée 240 fois, gardée en mémoire seulement, avec les 35 villes ; les 12 qui n'ont pas encore de trajet empruntent celui de Lyon. Les réglages changent dans `commun/dosage.ts` seulement. Ce qui est fait et ce qui reste :

1. la couche 5, le contenu : **les textes sont écrits** (métier, phrase, recommandation et portrait de chaque abeille ; 20 raisons, 8 transitions et 30 bêtises aux auberges), **validés par OshOEz** le 2026-12-29. **Les pelages et les objets sont construits**
   et validés le même jour : [les 36 pelages](explorations/c5-allures.md), clé `coat` de `villes.json`, et 83 modèles : l'objet fétiche des 35 villes du lancement ([21 écrits par le code](explorations/c5-objets.md), le reste par Meshy)
   et 48 objets de butin. Ajaccio attend son objet. `node outils/capture.mjs --page tenues --allure toutes --objet` rend les 36 abeilles habillées.
   Les 13 badges se lisent à 32 pixels, et 200 dialogues tirés dans chaque langue n'ont aucun trou de texte (choix de l'agent : un seul passage relu par abeille). **La couche 5 est finie.** Le vrai téléphone attend la couche 7 ;
   **Reste, dans le décor** : `node outils/budget.mjs`, lancé sur les 31 lignes le 2026-12-29, trouve sept passages au-dessus du budget (450 000 triangles, 150 appels de dessin), tous en large
   (téléphone couché et ordinateur), de 6 % au plus. Aucun n'arrête la page.
   - En triangles : Lille → Amiens, km 150,42 à 152,92 (478 093) ; Montpellier → Avignon, km 66,28 à 67,06, à Nîmes (470 834) ; Nice → Valensole, km 22,76 (452 338).
   - En appels de dessin : Auxerre → Chalon, km 88,42 à 88,46 (154) et km 121,58 à 121,62 (157) ; Chalon → Lyon, km 69,64 (154) ; Toulon → Valensole, km 15,28 à 15,58 (155).
   - Le vol libre sur le plateau tient partout : 439 203 triangles et 145 appels de dessin au plus.
   - En vue tournée, `node outils/budget-tour.mjs --pas 400` (un sondage, pas un compte complet) trouve neuf lignes sur 31 avec des lieux au-dessus. Le pire en triangles est Lille → Amiens, vers le km 152,55 (500 468, 11 % de trop) ;
     le pire en appels, Auxerre → Chalon, vers les km 88,46 et 121,6 (157). Les autres : Amiens → Paris, Grenoble → Sisteron, Limoges → Clermont-Ferrand, Marseille → Manosque, Montpellier → Avignon, Nice → Valensole et Toulon → Valensole ;
2. la couche 6, les villes : une ville s'ouvre par une ligne dans `referentiel/trajets.json` et `open` dans `villes.json`, dès que toutes ses routes ont leurs villages dans `dev`,
   puis `node outils/auberges.mjs`. `from` est le mètre du village du raccord, s'il est à moins de 100 m : sinon sa halte se perd.
   - **23 villes sont ouvertes.** Les neuf premières : Marseille, Lyon, Nice, Montpellier, Saint-Étienne, Dijon, Clermont-Ferrand, Limoges et Besançon. Les quatorze du 2026-12-29 : Nîmes, Aix-en-Provence, Toulon, Grenoble, Annecy, Toulouse, Perpignan, Paris, Rouen,
     Amiens, Lille, Reims, Nancy et Mulhouse, dont Valdieu tient maintenant sous le plafond. La plus longue route est celle de Lille : 1 294 km et 68 villages avant Valensole, celui du départ compris. Le virage le plus serré à un raccord neuf est de 33°, pour 60° permis.
     Vues dans `node outils/capture.mjs --parcours villes`, sur un téléphone simulé : les 23 premières auberges et les 24 raccords, une fois chacun. Rien n'est vu sur un vrai téléphone, et `holdsTo` n'est pas lancé sur les lignes neuves.
   - **12 villes attendent une route** : Strasbourg (`strasbourg-mulhouse`), Metz (`metz-nancy`), Le Havre (`le-havre-rouen`), ces trois routes étant dans `dev` : elles peuvent s'ouvrir ; puis Bordeaux (`agen-toulouse`, `bordeaux-agen`), Orléans, Tours, Le Mans, Angers, Nantes, Rennes, Caen et Brest
     ([l'ordre des routes](superpowers/plans/2026-12-28-ordre-des-routes.md)). Ajaccio vient après le lancement.
   - **Nîmes et Aix-en-Provence partent en cours de ligne** : `from` de leur première partie est le mètre exact de leur village, et rien de ce qui est avant ne compte. Nîmes, 193,3 km et 9 haltes avant Valensole ; Aix-en-Provence, 71,6 km et 3 haltes, la route la plus courte.
     À Nîmes, la poignée de la tyrolienne et une pièce sombre du village couvrent le bord gauche de la vue sur un téléphone, sans toucher l'abeille ; et le départ est dans le passage au-dessus du budget cité à la couche 5.
   - **Les pelages** : l'écart de 15 n'est tenu qu'entre les treize premières villes (choix de l'agent). Parmi les 23 ouvertes, pour un joueur daltonien, Marseille et Aix-en-Provence sont à 12,7, pour un seuil de 12, et sept paires entre 14,4 et 14,9 : Lyon et Amiens, Montpellier et Rouen, Perpignan et Rouen, Reims et Dijon, Grenoble et
     Mulhouse, Annecy et Nancy, Aix-en-Provence et Annecy.
   - **Le calcul des auberges est plus long** : environ cinq minutes au lieu d'une, et `blocked.test.ts` le refait à chaque contrôle.

   À reprendre en même temps : `holdsTo` (`scene/village.fake.ts`) ne regarde que les seize villages de Lyon → Valensole. Lancé une fois sur les autres lignes des neuf premières villes, il signale deux villages, sans
   rien qui arrête la page : à Mauzun et à Olliergues l'abeille frôle ou traverse une planche ou une corde pendant une longue sortie, et à Olliergues une maison entre dans la vue tournée à 160°. À Limoges, première auberge du trajet, un panneau cache le haut de la vue sur un téléphone. À Besançon, première auberge aussi, un panneau cache les maisons et la balayeuse, derrière l'abeille.
   Le dessin des villages est à l'agent qui en a la charge : la collection les branche, elle ne les dessine pas ;
   Le plafond d'un village est passé de 280 à 320 boîtes (choix de l'agent) : cinq villages des nouvelles lignes le dépassaient, et la page s'arrêtait en y arrivant ;
3. la couche 7, le lancement, **avec les 23 villes ouvertes** : OshOEz l'a décidé le 2026-12-29, sans attendre les douze routes qui manquent. D'abord son essai, puis les vrais téléphones, puis son oui pour la production (la répétition de la base, `node outils/repetition.mjs`, est verte le 2026-12-29 avec 23 villes ouvertes : 300 voyages, 127 529 vérifications ; à refaire avec la version alors en production) : essais du passeport, de la caméra et du partage sur un vrai iPhone et un vrai Android, copie de la production s'il y a des joueurs, marques des prénoms.

**Le tracé 2 de Lyon–Valensole attend une migration** (« La ligne passe par les vrais lieux », plus haut) : sans elle, le serveur refuse de démarrer dès qu'une abeille est en chemin.

**D'abord, les villages abeilles** (lot 1, avec le nectar et les animations, sur `feat/ensemble`) :

1. OshOEz regarde les seize villages, de jour, sur `?page=animations` ou en jouant (leurs noms sont validés depuis le 2026-12-28) ;
2. il joue quelques haltes sur son téléphone, puis règle le dosage (`commun/dosage.ts`) ;
3. avant la production, [exploitation](exploitation.md), « La mise à jour des villages abeilles » ;
4. ensuite, le lot 2 : le vol libre près des villages, les coffres et la nourriture. Le lot 3 attend son essai du combat, le lot 4 son choix des hauts lieux.

**Pour OshOEz, sur son téléphone, quand il veut :**

0. **l'essai 4, première moitié** : `?page=plateau` sur son téléphone, trois minutes par façon de voler. Laquelle garde-t-il ? A-t-il pu raser un
   rang de lavande et revenir sur un toit ? Regarder aussi la démonstration (`#demo`, page à publier par l'agent) : la vue tunnel, le mode vision, puis le tube montré par
   « Paramètres », « Tube dans le paysage ». La bascule doit tenir en une seconde ;
1. refaire la mesure du moteur (page à republier par l'agent), téléphone droit du début à la fin, et la laisser ouverte 15 minutes : le vol dure
   14 minutes à 25 km/h, puis 45 secondes à ×20. Avant, désactiver le verrouillage automatique (Réglages ›
   Luminosité et affichage) : la page demande à garder l'écran allumé, mais claude.ai peut le refuser. Toucher ensuite
   « Copier les mesures » et les coller ici. Seuils (choix de l'agent) : 55 i/s de médiane, aucune image au-dessus de 50 ms, dix minutes
   sans rechargement. Tourner le téléphone une fois, pendant une autre mesure, dira ce que coûte ce geste ;
2. essayer la [course au souffle E10](https://claude.ai/artifact/6kv996uohe9HK6gVuhuX8c). Copier
   l'adresse et la coller dans Safari ou Chrome : d'après la documentation, le micro est bloqué dans
   l'application Claude ;
3. essayer le combat et le vol libre d'E9 : https://claude.ai/artifact/G6eGEaGQv4GcqPvKw9gaQ1 ;
4. mesurer la passe 3 de l'[essai semi-réaliste](https://claude.ai/artifact/MRcBK4vJp9YFpKhc8HKTCj)
   (« Mesures », « Comparer ») ;
5. juger ce que le lot « villes » laisse voir (« La ligne entière », « Ce qui se voit encore ») : l'ombre des arbres et les grandes facettes du sol ;
6. répondre aux questions du plan, P1, P3 et P4 ci-dessous. P1, le tracé, a été supposé réglé pour faire le lot 6.

La PR #6, de `dev` vers `main` (la première mise en ligne), attend aussi son accord.

**Pour l'agent, sans attendre :** OshOEz a délégué le 2026-12-26. Les lots 1 à 9 (le socle, la ligne, les carreaux, le moteur au
fil du vol, le voyage calculé, toute la ligne, la vue tunnel et le tableau de vol, le serveur, le matin et l'arrivée) et le code du
lot 10 sont faits, les lots 11 à 14 aussi, réunis à `dev`. **Prochaine action : relire `feat/ensemble`, puis la réunir à `dev`.** Après la mise en ligne, traiter la limite connue
du kilomètre 235,156 (« La ligne entière »). L'essai 2 vient
ensuite, sur les vraies étapes d'OshOEz : pour chaque moment, il répond « bon » ou « pas bon », et les seuils se règlent là-dessus. La suite est dans le [plan](superpowers/plans/2026-12-26-ligne-lyon-valensole.md). Si la mesure sur l'iPhone passe sous les
seuils, baisser dans cet ordre : `fullTiles`, la longueur des rangs, le pas du relief de niveau 1.

**Le réseau** : la PR de `feat/reseau` vers `dev` a reçu une relecture de sûreté (le jeu en ligne ne change pas ; aucun défaut bloquant). OshOEz a
demandé le 2026-12-28 qu'elle parte en production, pour voir la couverture sur le panneau, en sachant que
`?ligne=` ouvre à qui écrit l'adresse deux lignes non relues à l'image, dont Paris au-dessus du budget. Il a aussi retiré la limite de poids ce jour-là. **Restent à trancher par lui** :
où vivront les carreaux quand le réseau grandira, l'état « relu » de Chartres → Paris dans `reseau.json`, qui n'a pas eu de relecture
à l'image, et si `?ligne=` reste ouvert à tous (« Le réseau de routes »).

Ensuite, ou en parallèle :

1. exécuter la suite du plan lot par lot, une branche par lot tirée de `dev` ;
2. essayer une armure en pièces sur l'abeille en mouvement (les 25 accessoires le sont, au lot 13) ;
3. si un téléphone Android ou plus ancien se présente, y refaire les mesures de la
   [page E1](https://claude.ai/artifact/X7tW4ZxKAA4R2T4TZ4gu4k) et de l'essai semi-réaliste.

Ne redemande pas la date de fin de l'abonnement : il est actif, et OshOEz a demandé le
2026-12-26 de ne plus poser cette question.

## Questions ouvertes pour OshOEz

Rangées par ce qu'elles bloquent, le plus urgent d'abord. Les recommandations sont des choix
de l'agent. Le détail est dans le document cité, pas ici.

Les numéros ne changent pas : d'autres documents les citent. Tranchées par les règles du jeu, le
2026-12-26, et retirées des tableaux :

- **2** : pas de haltes (OshOEz), **remplacée le 2026-12-27** par les villages abeilles, où le joueur choisit ses haltes. Dire au joueur que l'endurance est inventée, dans une fiche « vrai ou
  faux », est un choix de l'agent ;
- **3** : l'abeille se pose au coucher du soleil (OshOEz), **remplacée le 2026-12-27** : elle se pose au village choisi, à toute heure ;
- **20** : les adversaires sont sur le chemin (OshOEz), **remplacée le 2026-12-27** : ils sont dans les hautes herbes des villages : des frelons, puis leur Reine (choix de
  l'agent) ;
- **21** : un sceau à usage unique débloque le pack (OshOEz) ;
- **23** : on commence par la ligne depuis Lyon (OshOEz).

La question **19**, l'hébergement du serveur, devenue P2, est tranchée : une machine qu'OshOEz a déjà, à côté d'un autre projet
(OshOEz, 2026-12-26). Le jeu y tourne avec Coolify.

Les règles proposent une réponse aux questions 9, 12, 13 et 16 : ce sont des choix de l'agent, OshOEz
ne les a pas tranchées.

Les règles n'ont plus de question en attente : les trois boosts existent, tirés au hasard, et le vol
libre arrive dès le premier lot (OshOEz). Les questions 1 et 4 restent reportées.

### Le réseau de routes, avant la suite

**Où vivent les données du réseau quand la France est entière ?** Une route pèse environ 270 Ko par kilomètre. Le total publié est
de 159,6 Mo pour trois lignes ; `npm test` et le panneau l'affichent.
Ce que le poids coûte vraiment : 160,8 Mo de `referentiel/` dans l'image du conteneur, dans chaque version envoyée et dans chaque copie de travail
(le dépôt, lui, pèse 72 Mio compressé, toutes branches comprises), et la part compressée des fichiers demandés dans la mémoire du serveur.

**Tranché : le poids publié n'a plus de limite** (OshOEz, 2026-12-28). Celle du lot 6 avait été posée au début, sans savoir où on allait ; elle n'est
plus d'actualité avec toutes les routes du réseau. Aucune autre valeur ne la remplace : ni les essais ni le panneau ne jugent le poids.

### Les questions du plan et d'E10

Les options et leur coût sont dans le
[plan](superpowers/plans/2026-12-26-ligne-lyon-valensole.md), section 10, et dans [E10](explorations/e10-souffle.md), section 13. Le plan avance avec l'option recommandée tant
qu'aucune réponse ne vient.

| # | Question | Recommandation | À trancher avant |
|---|---|---|---|
| P1 | Quel tracé de Lyon à Valensole ? | Le Rhône puis la Durance : 305 km en ligne brisée, 318 km une fois dessiné | Le lot 6, fait avec cette hypothèse |
| P3 | Quels objets trouve-t-on au bord du chemin, si les 20 premiers sont donnés au départ ? | Les 5 pilotes du lot 0 | Le lot 13, fait avec cette hypothèse (choix de l'agent, à confirmer par OshOEz) |
| P4 | Les tests tournent-ils aussi sur GitHub Actions ? | Non, seulement avant chaque push | — |
| S1 | Un souffle continu maximal de 5 à 6 secondes, dans la course ? | Oui, après l'avoir essayé | La course au souffle |
| S2 | Les amis voient-ils par défaut quand on joue ? | Oui, avec un réglage pour se cacher | La course au souffle |

### Elles touchent le premier chantier

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 1 | Quel est le téléphone le plus ancien qui doit faire tourner le jeu ? Il fixe le niveau de détail et dit si WebGPU est la base ou un bonus. **Reportée par OshOEz le 2026-12-26** : ne la repose pas tout de suite | Le banc E1 passe sur un iPhone récent ; mesurer un appareil plus ancien avant de répondre | [E1](explorations/e1-rendu.md) |
| 4 | Le jeu aura-t-il de la publicité, un abonnement ou des achats ? Rien n'est écarté. L'accès gratuit à la météo suppose un usage non commercial ; les dons restent permis | Sans, tant que l'accès gratuit à la météo suffit | [E4](explorations/e4-meteo.md), sections 3 et 13 |
| 5 | La forme du tronçon : 2 km de large, arbres des bois plantés par le moteur, arbres isolés tirés du LiDAR plutôt que de la carte CoSIA ? | Oui aux trois ; là où le LiDAR manque, il faudra une autre source | [E3](explorations/e3-poids-troncon.md), section 9 |
| 6 | La vraie lavande, au plus 14 % du sol autour de Valensole, ou davantage ? Et cite-t-on l'ASP à côté de l'IGN ? | La vraie, puis des ajouts en atelier ; oui, sans quoi pas de lavande fiable | [E2](explorations/e2-donnees-ign.md), section 11 |
| 7 | Au bord du tronçon : un relief nu au-delà, ou un brouillard plus proche qui le cache ? | Ni l'un ni l'autre : charger les tronçons voisins, ce que le jeu fera de toute façon | [Assemblage](explorations/assemblage-valensole.md), section 10 |
| 8 | Les rangs de lavande : l'axe deviné par le moteur suffit-il, ou veut-on le vrai, mesuré sur la photo aérienne ? | Le vrai : il se calcule une fois, à la fabrique | Assemblage, section 10 |
| 9 | Comment dort l'abeille : assise tête baissée (la seule pose écrite), suspendue par les griffes comme une vraie abeille, ou avec de vraies paupières ? | Assise, dans les règles, puisque la pose existe. [Page privée de l'essai](https://claude.ai/artifact/Wtp1UygxysoNJzdNuTu1YW) | [Squelette](explorations/e6-squelette.md), section 10 |
| 10 | Les accessoires : des noms sans marque (« Ordi-ruche », « Bourdons »), et les vêtements souples peints sur le corps ? | Oui aux deux | [Catalogue](explorations/e6-accessoires.md), section 7 |
| 11 | La référence « Weatherglass » est semi-réaliste : garde-t-on les facettes ? | Oui ; on lui prend le mouvement, l'eau et le toucher | [E7](explorations/e7-reference.md), section 8 |
| 12 | Que fait le doigt sur un arbre : le plier sur place, le déplacer, ou les deux ? | Les deux : un geste rapide le plie, un appui maintenu le soulève | E7, section 8 |
| 13 | Peut-on pousser et presser les nuages, alors que la météo est réelle ? | Oui, comme un jeu : quelques secondes, sans effet sur l'abeille | E7, section 8 |
| 14 | Les oiseaux accompagnent-ils l'abeille ? | Par moments | E7, section 8 |
| 15 | Les dix captures de la référence peuvent-elles entrer dans le dépôt public ? | Non, sa licence est inconnue ; Git les ignore | E7, section 8 |
| 27 | Une sœur peut-elle partir avant que la première soit sortie du tube ? | Aucune : oui, aujourd'hui, choix de l'agent à confirmer | « Le vol libre au plateau », plus haut |
| 22 | Le GTAO (ombres douces dans les creux) reste-t-il éteint par défaut sur téléphone ? Il fait passer l'iPhone de 60 à 34 i/s à 6 Mpx | Oui ; l'alléger et le mesurer à nouveau si son effet manque | E1, quatrième relevé |

### Elles attendent les extensions

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 16 | Que voit un inconnu du départ d'une abeille, pendant le vol ? Après l'arrivée, l'étiquette est visible de tous (OshOEz), et sa distance et sa durée trahissent la commune dans 89 % des cas | Le département seulement, avec cinq garde-fous | [E8](explorations/e8-commune-du-joueur.md), section 6 |
| 17 | Un joueur d'outre-mer ou de l'étranger part-il d'un village de métropole choisi ? | Oui | E8, section 11 |
| 18 | Les abeilles du Sud-Est, qui rejoignent la ligne à Valensole même, restent-elles invisibles des inconnus ? | Oui pour l'instant | E8, section 11 |
| 24 | Un compte classique s'ajoute-t-il au numéro secret ? | Aucune : le numéro secret reste la décision en cours | Orientations, sections 4 et 9 |

## Ce que les résultats remettent en cause

Le vent, l'abeille ronde et le point 1 sont tranchés depuis le 2026-12-26. Le reste ne l'est pas ;
le document d'orientations porte une note à côté des trois premiers points :

1. **La durée de « plusieurs jours »** : en juin, Lyon → Valensole tient dans une journée et
   Paris → Valensole ne compte qu'une nuit (E5). Tranché le 2026-12-26 : on n'ajoute rien (OshOEz).
2. **Cacher le tracé du raccordement ne suffit pas** : le point de jonction et la distance
   parcourue désignent une seule commune dans 89 % des cas (E8).
3. **« Tout vient de l'IGN »** : la lavande demande le registre parcellaire (ASP et IGN), les
   codes postaux viennent de La Poste. La licence reste la même, la Licence Ouverte (E2, E8).
4. **Le Rayleigh scattering, « à adopter »** : un brouillard à extinction par canal donne
   l'effet demandé en quelques instructions (E1).

Ajouts proposés au lexique 7.1, non reportés : partie « À ajouter au lexique » du
[document E1](explorations/e1-rendu.md), section 8 du
[squelette](explorations/e6-squelette.md) (techniques des poses), et section 2 de la
[conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md) (battement des ailes).

## Ce qui n'est pas vérifié

- **L'écran de chargement** : ni Safari, ni un téléphone, ni un vrai lecteur d'écran. Sa fluidité n'est mesurée que dans Chromium, sur un Mac.
- **Sur un vrai téléphone, seuls l'essai E1, l'essai semi-réaliste et le moteur du lot 4 ont été mesurés**, sur un
  iPhone récent, en WebGPU. Ni Android, ni un appareil plus ancien, ni l'atelier des armures, ni
  l'assemblage, ni la géolocalisation. Le reste a été vu dans un Chromium sans écran, en rendu
  logiciel. Pour E1, l'écran cache le coût de tout sauf du GTAO.
- **L'arrivée des carreaux sur un téléphone très lent, à mesurer sur un vrai téléphone.** À 2 ou 3 images par seconde, les carreaux voulus à
  l'ouverture (12 à Lyon, 15 sur la page de mesure, de 11 à 17 le long de la ligne) mettent environ 20 secondes à arriver, le plus proche d'abord : le relief nu peut se voir. Cela recommence au retour d'une mise
  en veille, si le téléphone a repris la carte graphique. En vol, à 25 km/h, la marge est d'environ dix fois. **Accepté pour l'essai 1**
  (choix de l'agent). La page de mesure donne les deux nombres qui trancheront : « Décor complet après », compté depuis l'ouverture du moteur
  (sans le téléchargement de la page), une valeur par ouverture ; et « Temps avec des carreaux manquants », à 25 km/h : la part du vol où un carreau au moins n'a rien à l'écran, donc où le relief
  lointain est nu à sa place. Un carreau déjà là qui change de niveau n'y compte pas ; un carreau abandonné y compte, et le décor n'est pas dit
  complet tant qu'elle est près de lui. Le jeu lui-même ne les note pas. Relevé en rendu logiciel, sur une machine chargée, à 2 images par seconde : 30 à 40 secondes, et 71 une fois, préparation des
  shaders comprise.
- **La marge de l'essai semi-réaliste.** Deux relevés, un passage chacun :

  | Passe, habillage | À 1,50 Mpx | À 6,00 Mpx |
  |---|---|---|
  | Passe 1, toutes les lignes | 60 i/s, p95 17,0 ms | 60 i/s, p95 17,0 ms |
  | Passe 2, semi-réaliste | 60 i/s, GPU 9,4 ms | 59 i/s, p95 28,0 ms, GPU 19,2 ms |
  | Passe 2, facettes | GPU 7,1 ms | GPU 8,4 ms |

  À 6,00 Mpx, la passe 2 coûte donc plus cher que la passe 1 ; la cause n'est pas établie. La passe 1
  ne mesurait pas le temps GPU, et celui de la passe 2 est un temps écoulé, pas un travail. La passe 3
  n'est pas mesurée.
- **Les villages abeilles** : aucune valeur du dosage n'a été jouée sur plusieurs jours ; ni vrai téléphone, ni lecteur d'écran ; aucune recherche d'un lieu
  réel qui porterait déjà le nom d'un village ; ni Safari, ni WebGPU ; la
  migration sur une copie de la production et sur PostgreSQL 17 (éprouvée sur PostgreSQL 16, avec huit départs simultanés).
- **Les règles du jeu** : rien n'a été joué, c'est une conception sur papier. Le combat au doigt et
  les commandes de vol, au lot 14, viennent d'E9 et n'ont jamais été tenues en main.
- **La course au souffle E10** : ni le micro d'un téléphone, ni deux téléphones face à face, ni le trajet
  dans claude.ai. La détection repose sur trois vrais souffles. Le temps réel n'est pas construit.
- **Le moteur au fil du vol** (lot 4) : ni l'effet du shader warm-up sur un téléphone, ni son passage en WebGPU, ni la quantité de
  mémoire qu'il y prend (elle est mesurée sous Chromium seulement : « La ligne entière »).
- **Les villes allégées** : ni leur fluidité ni leur allure sur un téléphone. Le budget compte des triangles et des appels de dessin, pas des
  images par seconde.
- **La vue tunnel et le tableau de vol** (lot 7) : ni sur un téléphone, ni en WebGPU, ni dehors en plein jour, ni avec un
  lecteur d'écran. La durée de la bascule n'est connue qu'en rendu logiciel.
- **Le plan du premier chantier** : pas encore lu par OshOEz ; lots 1 à 9, 12, 13 et 14, et code du lot 10, faits. Les coûts d'hébergement sont un ordre de
  grandeur.
- **Le rendu métallique** : ni sur téléphone, ni en WebGPU depuis sa retouche, ni dans le décor du jeu.
- **L'affichage WebGPU direct à l'écran** fait tomber ce Chromium ; l'image a été relue
  hors écran.
- **Le tracé de la ligne** : les calculs des explorations supposent une ligne droite Paris → Lyon →
  Valensole, 232 km depuis Lyon. Le lot 2 l'a dessiné par le Rhône puis la Durance : 318 km, sol au plus
  haut à 592 m. C'est une hypothèse, à confirmer par OshOEz (question P1). Pour en changer : modifier
  `referentiel/lignes/lyon-valensole/trace.json`, puis `python3 fabrique/make.py ligne lyon-valensole`.
- **L'altitude de vol** : elle dégage le sol, les arbres et les toits connus du LiDAR, ou du MNS là où il manque. Les lignes
  électriques et les grues n'ont pas été regardées.
- **La lecture juridique** des licences, des conditions de Meshy et d'Open-Meteo, et du RGPD.
- **L'article d'origine de la vitesse de 25 km/h** : son chiffre a été lu dans des sources qui
  le citent.

Chaque document d'exploration a sa propre liste, plus complète.

## Méthode suivie jusqu'ici

- Le travail passe toujours par des sous-agents ou par des tickets Escouade (consigne
  d'OshOEz du 2026-12-26).
- Conception par questions successives, une à la fois, chacune avec ses options et une
  recommandation. Les réponses sont inscrites dans le document d'orientations.
- Le document a été relu par un agent tiers jouant le constructeur, puis validé par OshOEz
  sur une page de revue où il coche ses réponses.
- Les explorations ont été menées par des sous-agents dans la nuit du 2026-12-26, chacune avec
  son document de résultat.
- Les règles du jeu ont suivi le même chemin : écrites par un agent, relues par un agent tiers jouant
  le constructeur, corrigées, mises sur une page à cocher, puis réécrites d'après les réponses d'OshOEz.
  Le plan de construction de la ligne depuis Lyon a suivi, avant tout code du jeu.

## Ce que la conception a appris

### L'histoire d'origine

Chaque février, les apiculteurs américains amènent par camion plus de 2 millions de ruches
en Californie pour polliniser les amandiers (2,7 millions estimées pour la floraison 2024).
Des estimations plus anciennes parlent de 75 à 85 % des ruches commerciales du pays pendant
la floraison ; une analyse de 2024 compte 37 % des ruches du pays en Californie au
1er janvier. Le pourcentage dépend donc de l'année et de la façon de compter.

- https://farmdocdaily.illinois.edu/2025/02/where-have-all-the-honey-bees-gone-to-california-almond-orchards.html
- https://farmprogress.com/tree-nuts/pollination-season-awaits-almond-growers
- https://ageconsearch.umn.edu/record/266657/files/Goodrich_SAEASubmission_BeeShipments.pdf

En France, la transhumance des ruches vers les lavandes du plateau de Valensole est une
tradition provençale ; la floraison dure environ un mois à partir de fin juin. Aucun
chiffre global du nombre de ruches déplacées n'a été trouvé.

- https://en.wikipedia.org/wiki/Provence_Honey

### Les abeilles

Le détail et les 28 références sont dans le [document E5](explorations/e5-vitesse-abeille.md).

- **25 km/h est confirmé** : c'est la vitesse mesurée d'une butineuse chargée, par vent neutre
  (28 km/h à vide).
- Elles volent entre 10 et 40 °C environ, au mieux entre 20 et 25 °C.
- Le vent les gêne dès 9 à 13 km/h et arrête le butinage au-delà de 24 à 34 km/h. La pluie
  l'arrête aussi, sauf peut-être une pluie légère.
- Contre le vent, elles accélèrent ; avec lui, elles ralentissent. Elles compensent donc au
  moins une partie du vent.
- Elles butinent à environ 3 km de la ruche, parfois à plus de 9 km. C'est une habitude, pas
  une limite.
- **La vraie fiction du jeu est l'endurance** : environ 59 km par jour pour une vraie
  butineuse, 390 à 405 km par jour en juin dans le jeu.

Sources lues avant E5 :

- https://link.springer.com/10.1007/s00484-024-02824-0
- https://extension.umaine.edu/ipm/?p=15134
- https://en.wikipedia.org/wiki/Forage_(honey_bee)

### Les distances et les durées

Distances en ligne droite jusqu'à Valensole (43,84° N, 5,98° E), calculées à la main à
partir des coordonnées : Lyon 232 km, Bordeaux 535 km, Strasbourg 543 km, Paris 624 km,
Lille 787 km, Brest 953 km. Lyon est presque exactement sur la droite Paris–Valensole
(Paris–Lyon 392 km + Lyon–Valensole 232 km). Un tracé qui suit les vallées sera plus long.

À 25 km/h, de jour et sans vent, Paris → Valensole prend 1 jour et 9 heures en juin, 2 jours
et 8 heures en décembre, nuits comprises (E5).

Un vrai hyperloop à 1 000 km/h ferait Paris–Valensole en 40 minutes : c'est pourquoi le
tube du jeu sert à abriter et à guider l'abeille, pas à aller vite.

### Les données géographiques

- L'IGN publie le relief de la France (RGE ALTI au pas de 1 m et 5 m, MNT LiDAR HD) et ses
  autres référentiels (BD TOPO, BD ORTHO) sous Licence Ouverte. Les mises à jour du RGE ALTI
  sont arrêtées depuis 2024, en attendant le référentiel issu du LiDAR HD. Certaines zones
  du LiDAR HD sont restreintes.
- Tout ce qu'il faut est sous Licence Ouverte 2.0, BD ORTHO comprise, et s'appelle en ligne
  sans compte ni clé, kilomètre par kilomètre.
- Aucune source ne suffit pour l'occupation du sol. Proposition : BD TOPO pour l'eau, le bâti,
  les routes et les bois, registre parcellaire (RPG) pour la lavande et les cultures. CoSIA,
  la carte par IA de l'IGN, prend la lavande pour de la vigne.
- Le LiDAR HD a deux trous entre Paris et Lyon (km 73 à 89 et 205 à 261) ; le RGE ALTI n'en a
  aucun aux points testés.
- Le plateau de Valensole est presque sec : 527 cours d'eau sur 539 y sont intermittents.
- Un kilomètre de Valensole pèse 50 Ko compressé, pour une bande de 2 km, et se fabrique en
  10 à 14 secondes.

Le détail est dans les documents [E2](explorations/e2-donnees-ign.md) et
[E3](explorations/e3-poids-troncon.md).

Sources :

- https://www.data.gouv.fr/datasets/rge-alti
- https://www.data.gouv.fr/datasets/mnt-lidar-hd

Écarté : les tuiles 3D photoréalistes de Google, affichables dans three.js avec
3DTilesRendererJS (https://github.com/NASA-AMMOS/3DTilesRendererJS), parce que le jeu est
stylisé et qu'elles imposent une clé d'API.

### La météo

Open-Meteo est recommandé (choix de l'agent), avec les modèles de Météo-France : gratuit et
sans clé, **pour un usage non commercial**, avec un lien obligatoire à côté de la météo
affichée. Le serveur l'appelle, jamais le navigateur du joueur. Un seul appel rapporte 10 jours
passés et 48 heures à venir, et la ligne tient dans les limites ; ce sont les raccordements qui les
approcheraient, vers 10 000 abeilles. MET Norway sert de secours. La nuit se calcule sans
service en ligne. L'accord explicite d'Open-Meteo pour un jeu n'a pas été
demandé.

Le détail est dans le [document E4](explorations/e4-meteo.md).

### Meshy

- L'agent génère par le serveur MCP distant de Meshy (`https://mcp.meshy.ai/mcp`), que le
  mainteneur a fait installer et a connecté (que l'agent génère est l'interprétation de
  l'agent, à corriger si besoin). Il est inscrit dans la configuration privée de Claude
  Code, hors du dépôt. **Il est déconnecté depuis le changement de compte** : aucune génération n'est
  possible tant qu'il n'est pas rebranché (OAuth), donc pas les 63 accessoires du lot 2.
- Dernier solde lu, le 2026-12-26 : 1 594 crédits, après l'Exo en corps entier (20 crédits). Il était de
  3 175 en fin de nuit, et les dépenses de la journée tombent juste. Relis-le avant chaque lot : un écart de 50
  crédits, pendant la nuit, n'est pas expliqué.
- OshOEz a rejeté les abeilles low poly rondes, puis demandé un rendu « stylé, plus sportif,
  plus mignon, pour tout type de joueurs ». Quatre finalistes sont en 3D, avec six accessoires
  pilotes et un frelon adversaire. Il a choisi l'athlète, en jouet lisse.
- Les ailes de l'abeille seront dessinées et animées par le code (choix de l'agent) : Meshy les
  rend opaques et n'a aucune animation de vol.
- Meshy squelette la silhouette debout, mais ce squelette lui appartient. Le squelette maison,
  comparé sur l'athlète, se déforme mieux dans l'ensemble et se republie ; OshOEz l'a retenu.
- « Smart Topology » (T3) livre le corps en coquilles séparées, ce dont le squelette maison a
  besoin.
- Un GLB brut des essais pèse de 2,6 à 5,1 Mo, surtout de la texture. L'atelier le ramène à
  212 Ko pour l'athlète et à 32 à 74 Ko pour un accessoire, sans perdre de triangles. À environ
  8 000 triangles, trois des quatre finalistes dépassent quand même le budget proposé (6 000
  triangles, 150 Ko).
- Les accessoires pilotes sont réglés sur les finalistes, au repos. À prévoir pour le jeu :
  masquer les pieds sous les bottes ; le casque avale les tiges des antennes ; les ailes
  traversent un peu le casque et le sac.
- Les conditions de Meshy permettent de republier sous CC BY 4.0 un modèle généré sous
  formule payante. La valeur de cette licence sur un modèle peu retravaillé est incertaine.
- Non vérifié : la fluidité sur téléphone, et la tenue des accessoires générés par Meshy quand
  l'abeille bouge.

Les tarifs, le journal des essais et les sources sont dans la
[conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md).

### La référence visuelle « Weatherglass »

Adresse : https://claude.ai/artifact/3bhygX763cPdpcHQYmfrPk

L'exploration E7 l'a regardée tourner, dans un navigateur sans écran :
[résultat](explorations/e7-reference.md), recommandations à valider. On s'en inspire sans copier son
code. C'est une page three.js de 1,5 Mo.

**Elle n'est pas à facettes : c'est un diorama semi-réaliste**, à ombrage lisse, dont la roche et
l'herbe sont détaillées dans les shaders. Ce document disait le contraire, d'après une première
lecture de son code ; elle n'utilise pas non plus de brouillard three.js. Ce constat touche l'[essai
bêta semi-réaliste](explorations/beta-semi-realiste.md).

On y trouve des objets répétés par `InstancedMesh`, une carte de vent partagée par tout le décor, et
une météo simulée complète : nuages, pluie, neige qui s'accumule, rivière qui gèle. Le mainteneur y
a relevé ce qu'il veut retrouver : déplacer les objets au doigt, les oiseaux, les rivières.

### Les deux vidéos sur le vocabulaire de rendu

Le mainteneur a apporté deux vidéos dont la leçon est devenue une règle du dépôt : nommer
la technique précise plutôt qu'un adjectif. Seuls les textes affichés à l'écran ont été
lus, pas la voix. Leurs 23 mots sont classés en section 7.1 du document d'orientations.

### Les deux vidéos de combat

Le mainteneur a apporté deux vidéos (30 s et 44 s) d'un robot volant qui combat des vagues
d'ennemis, puis un boss. Elles ont inspiré le mode combat, décrit en section 6.7 du
document d'orientations ; les techniques supposées sont en section 7.1. Elles ont été
étudiées image par image, par échantillons. La première n'a pas de son ; celui de la seconde
n'a pas été écouté. Que ce soit du three.js vient du mainteneur : rien ne le prouve à
l'image. Leur auteur et leur licence sont inconnus.

### Le nom

« hyperbzz » a été choisi par le mainteneur. Écartés : « o-bee-ssee » (gardé comme nom d'un
voyage), « beeline » (plus de 100 dépôts GitHub au nom proche, plusieurs marques),
« apiloop » (se lit « API loop »).
