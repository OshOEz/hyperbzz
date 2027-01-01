# Hyperbzz — document d'orientations

Date : 2026-12-26. Statut : validé par OshOEz le 2026-12-26. Le mode combat (section 6.7) a
été ajouté ensuite, à sa demande. Le même jour, il a décidé la direction et les règles principales du
jeu (fin de la section 4) ; ce qu'elles changent ici est daté à sa place.

Hyperbzz est le nom du jeu ; une « O-BEE-SSÉE » est le voyage d'une abeille.

Ce document fixe les grandes orientations du jeu. Les règles détaillées (boutons d'action,
stats, déblocages) sont dans les [règles du jeu](2026-12-26-hyperbzz-regles-design.md). Dans tout le
document, « choix de Claude » ou « choix de l'agent » marque ce qu'OshOEz n'a pas décidé
lui-même et peut corriger.

## 1. Intention

Le point de départ est une histoire vraie : chaque février, plus de 2 millions de ruches
sont amenées par camion en Californie pour polliniser les amandiers. D'où le délire : et si
les abeilles y allaient seules, par un hyperloop à abeilles, vers leur terre promise ?

Le jeu transpose l'idée en France. Chaque joueur crée une abeille en 3D, la personnalise et
la lance dans une « O-BEE-SSÉE » de plusieurs jours vers la lavande du plateau de Valensole
(vraie destination de transhumance des ruches en Provence). Le joueur revient la voir quand
il veut : il lit ses stats, la regarde traverser des paysages stylisés fabriqués à partir
des vrais lieux, sous la vraie météo du moment, et joue avec le décor du bout du doigt.

Pour qui : le mainteneur (OshOEz), ses proches, puis quiconque le souhaite. Le jeu est open
source ; chacun peut proposer des PR et des demandes de fonctionnalités. Un serveur officiel
fait tourner la version de référence.

Il n'y a aucune échéance : on vise le meilleur jeu, pas le plus vite livré.

## 2. Première version réussie

Mots d'OshOEz. Dans la première version réussie, un joueur peut :

1. créer un compte et une abeille ;
2. la personnaliser et lui donner un pseudo ;
3. la lancer depuis sa position actuelle : elle rejoint la ligne la plus proche en s'y
   projetant ;
4. se reconnecter et voir son abeille foncer, avec ses stats, dans le vent ;
5. ouvrir le mode vision, regarder le paysage et interagir avec lui ;
6. voir des paysages différents à chaque reconnexion, sans répétition visible (plusieurs
   types de maisons, d'arbres, de collines) ;
7. voir de magnifiques cours d'eau ;
8. voir des oiseaux autour de l'abeille ;
9. voir la météo changer selon la météo réelle du lieu traversé ;
10. voir son abeille s'arrêter et dormir quand il fait nuit là où elle passe (pas de
    système d'auberges pour l'instant).

## 3. Objectifs, hors périmètre, échecs à éviter

Objectifs :

- un monde stylisé à facettes, éclatant, dans l'esprit de la référence « Weatherglass »
  (https://claude.ai/artifact/3bhygX763cPdpcHQYmfrPk) : couleurs peintes sur le relief,
  rivières fluides, arbres sensibles au vent, nuages, pluie, neige, oiseaux ;
- un monde qui colle aux vrais endroits : relief réel, cours d'eau, forêts et villes à leur
  place ;
- un référentiel qui se construit petit à petit, ouvert aux contributions ;
- des durées de voyage réalistes ;
- la possibilité, plus tard, de brancher des données extérieures qui accélèrent l'abeille ou
  nourrissent ses stats.

Hors périmètre pour l'instant :

- la version États-Unis (hyperloop sous pression « façon sarbacane » vers la Californie) ;
- le multijoueur en temps réel, sauf dans les mini-jeux entre amis : OshOEz l'y a ouvert le 2026-12-26
  (avant cette date, il était entièrement hors périmètre). Le mode combat de la section 6.7 ne l'ouvre pas ;
- le partage entre joueurs des objets déplacés au doigt ;
- un système d'auberges ou de haltes élaboré : **entré dans le périmètre le 2026-12-27**, avec les villages abeilles (section 4) ;
- le photoréalisme ;
- le mode bêta semi-réaliste (textures détaillées de roche, d'herbe et de bois), voulu par
  OshOEz pour une étape ultérieure. Une première version est commencée depuis le 2026-12-27.

Échecs à éviter (choix de Claude, tirés de ce qu'OshOEz a dit) :

- des paysages qui se répètent ;
- un monde générique qui ne ressemble pas aux vrais lieux ;
- une abeille qu'on n'a aucune raison de revenir voir ;
- un numéro secret perdu qui pourrait être récupéré par quelqu'un d'autre.

## 4. Décisions prises

| Sujet | Décision | Options écartées |
|---|---|---|
| Pays | France d'abord | États-Unis (plus tard) |
| Destination | Lavande du plateau de Valensole | — |
| Style | Stylisé à facettes, avec une lumière de cinéma (eau, atmosphère, soleil soignés) | Photoréaliste (tuiles Google) ; semi-réaliste, gardé pour un mode bêta ultérieur |
| Rendu par défaut (2026-12-27) | « Texture » (herbe, tuiles et feuillages dessinés) pour tous ; « Poly », les facettes, dans « Paramètres », et proposé quand les images sont basses ou instables (OshOEz). Choix de l'agent : les seuils de cette veille, et le retour automatique en Poly quand Texture ne s'ouvre pas | Les facettes par défaut, avec un interrupteur « Réaliste (bêta) » sur la page |
| Boutons et zoom (2026-12-27) | Le bouton de la vue et le sac au même endroit dans les deux vues ; « Sac à dos », avec son icône, au lieu de « Malle » ; zoom, défait par « Recentrer », partout en bas à gauche, ou tout seul après 10 s sans geste, qu'une jauge autour du bouton montre ; « Tube » quitte le paysage et « Crédits » la carte, pour « Paramètres » (OshOEz, 2026-12-30). Choix de l'agent : le libellé « Tube dans le paysage », ce qui remet la jauge à zéro ou l'arrête, la place de l'engrenage et les bornes du zoom | Des boutons à une place propre à chaque vue |
| Durée du voyage | Plusieurs jours. Un voyage court en été reste court : on n'ajoute ni halte, ni rien d'autre (OshOEz, 2026-12-26 ; durées dans [E5](../../explorations/e5-vitesse-abeille.md)) **Remplacé le 2026-12-27** pour les haltes : le joueur choisit les siennes (« Villages abeilles ») | Une séance de 40 min ; une saison entière ; de courtes haltes de nectar, que l'agent recommandait |
| Villages abeilles (2026-12-27) | Le joueur choisit sa prochaine halte parmi les villages que l'énergie de son abeille permet, sur la carte ; elle y vole seule et s'y repose à l'auberge ; plus de sommeil automatique, autant de départs que l'énergie permet (OshOEz). Le détail, les lots et les choix de l'agent sont dans [la conception](2026-12-27-villages-abeilles-design.md), qui l'emporte sur les règles du 2026-12-26 | Un seul départ, le matin ; un départ le matin et un second ; un carré fabriqué pour chaque village |
| Villages 3D : la photo d'abord (2026-12-28) | Un village 3D colle à sa photo d'ambiance. Quand elle contredit le jeu existant, c'est le jeu qui change autour du village : relief, eau, champs, objets, et le village peut changer de lieu pour trouver un fleuve ou une montagne qui ressemble, halte comprise (OshOEz). Quand c'est possible, le village reste dans le vrai paysage, et Valensole est le niveau de qualité à atteindre (OshOEz, 2026-12-29). Ailleurs, le paysage reste celui de l'IGN. La voie, la gare, l'engin et la table de l'abeille restent (choix de l'agent) |
| Première ligne | Paris → Lyon → Valensole. Le premier chantier est la ligne depuis Lyon (OshOEz, 2026-12-26 ; section 10) | Lyon → Valensole seul. Jusqu'au 2026-12-26 : une ligne « construite depuis l'arrivée », en commençant par les derniers kilomètres avant Valensole |
| Vitesse | 25 km/h en vol, vitesse réelle d'une abeille (à vérifier ; confirmée par [E5](../../explorations/e5-vitesse-abeille.md), résultat du 2026-12-26, non validé) | Vitesse d'un vrai hyperloop |
| Nuit | L'abeille s'arrête et dort quand il fait nuit là où elle est. Elle se pose seule au coucher du soleil (OshOEz, 2026-12-26) **Remplacé le 2026-12-27** : elle vole de nuit si le joueur l'a fait partir, et se pose au village choisi | Nombre d'heures de vol fixe |
| Météo réelle | Elle règle le ciel et la vitesse, jamais l'arrêt complet | Météo qui cloue l'abeille au sol |
| Sortie du tube (2026-12-28) | Une abeille arrivée sort tout de suite, quels que soient la température, la pluie, la neige et le vent. OshOEz : « Frustrant j'ai une abeille arrivée mais elle peut pas sortir. Comme il fait 9 degrés au lieu de 10 là-bas... On enlève les restrictions de température et de temps c'est contreproductif ». Choix de l'agent : la nuit et un ciel inconnu ne la retiennent pas non plus. La météo reste montrée, elle ne décide plus de rien ([règles](2026-12-26-hyperbzz-regles-design.md), 10.1) | Jusqu'au 2026-12-28 : la première Sortie de la ruchée attendait le jour, 10 °C, un ciel sans pluie et moins de 24 km/h de vent |
| Vent (2026-12-26) | Le vent entier : vitesse au sol = 25 km/h + vent dans l'axe, jamais moins de 5 km/h ([E4](../../explorations/e4-meteo.md), section 8) | La moitié du vent, entre 10 et 40 km/h ([E5](../../explorations/e5-vitesse-abeille.md), section 9), que l'agent recommandait |
| Toucher le décor | Tout reste dans le navigateur du joueur | Trace par abeille ; monde partagé |
| Autres abeilles | Présence légère : positions, compteur, arrivées. Depuis le 2026-12-26, le temps réel est ouvert pour les mini-jeux entre amis en ligne (OshOEz) | Solo ; temps réel, écarté jusqu'au 2026-12-26 et qui le reste hors des mini-jeux |
| Fabrication du monde | Par le serveur, en avance sur les abeilles, puis gardé | Voir section 5 |
| Identité | Numéro secret à la Mullvad, sans e-mail ni mot de passe | Compte classique |
| Mode combat | Chaque abeille peut mettre une armure de combat et se battre, dans l'esprit de deux vidéos apportées par OshOEz (section 6.7) | — |
| Abeille (2026-12-26) | La finaliste A, « l'athlète » : debout, deux bras, deux jambes, avec le squelette maison ([conception E6](2026-12-26-e6-meshy-design.md)) | L'abeille ronde ; les finalistes B, C et D ; le squelette de Meshy |
| Style de l'abeille (2026-12-26) | Lisse, comme un jouet posé dans le décor à facettes | Ombrage à facettes sur l'abeille |
| Modèles à générer (2026-12-26) | Les 20 accessoires de départ du [catalogue](../../explorations/e6-accessoires.md), et les 38 modèles du combat tout de suite | Un ensemble pilote d'abord pour le combat, que l'agent recommandait |
| Armures (2026-12-26) | Les cinq armures sont gardées. Deux s'y ajoutent : « Méca », un robot entier de 1,5 fois la taille de l'abeille, et « Exo », une armure volante à propulseurs. OshOEz a jugé l'Exo en six pièces trop rond, puis choisi le concept F1 : un corps entier, validé à 1,5 fois l'abeille, comme le Méca ; les six pièces restent au dépôt. Les six armures en pièces sont resserrées au cran « Athlétique » et l'abeille maigrit dessous : validé par OshOEz, réglé pour `abeille-r3a-athlete-t3` seulement (choix de l'agent). Les six armures en pièces, le Méca et l'Exo ont un rendu métallique, validé par OshOEz (section 7.1). Leur design est original, sans reprendre le dessin, les couleurs ni le nom d'une œuvre existante ([conception E6](2026-12-26-e6-meshy-design.md)) | — |
| Pack d'accessoires (2026-12-26) | Un pack aux couleurs de Nobori Partners, décidé par OshOEz : casquette et pull noirs. Son sigle est une marque, hors CC BY 4.0. Plus tard, le pack sera réservé aux abeilles des membres de cette entreprise (section 9) | Le garder hors du dépôt |

**Règles du jeu, décidées par OshOEz le 2026-12-26.** Le détail, et les choix de l'agent qui les
complètent, sont dans les [règles du jeu](2026-12-26-hyperbzz-regles-design.md).

| Sujet | Décision | Options écartées |
|---|---|---|
| Direction | « Elle vole sans toi » : une fois lancée, l'abeille vole en temps réel, et le joueur ne la pilote pas en route | « Le Routeur » ; « La Grande Ruche » |
| Soir et matin | Elle se pose seule au coucher du soleil ; le matin, elle ne repart que si le joueur se reconnecte. S'il revient plus tard, elle repart à ce moment-là : le temps est perdu. En l'attendant, elle prend un café sur la terrasse d'un petit chalet **Remplacé le 2026-12-27** : elle repart quand le joueur veut, si l'énergie suffit, et aucun temps n'est perdu. Le café reste, en petit bonus du premier départ du matin | Elle repart seule, et se reconnecter donne un bonus |
| Rencontres | Les combats se rencontrent sur le chemin, à toute heure, seulement quand le joueur regarde, et pas à chaque fois. Il n'y a ni lieu fixe, ni combat manqué. La règle d'apparition est un choix de l'agent : un tirage du serveur, tant qu'elle vole ; posée, il reste l'Entraînement (règles, sections 8.3 et 8.4) **Remplacé le 2026-12-27** : plus aucune embuscade en vol ; les rencontres seront dans les hautes herbes des villages | Des combats en rêve, la nuit, que l'agent proposait |
| Combat, premier lot | Déplacement automatique et combat au rythme : sur chaque zone d'attaque, un cercle se resserre vers le cercle optimal. Toucher au bon moment, avec une tolérance, porte le coup ; sinon, l'adversaire frappe. Les coups réussis font des combos | Le combat complet d'emblée ; il vient dans un lot suivant. Trois gestes au pouce, cochés d'abord, remplacés le même jour par le cercle |
| Énergie | Une jauge d'énergie est nécessaire pour avancer. Chaque coup reçu la fait baisser ; à zéro, l'abeille se couche en pleine journée. Les valeurs sont un choix de l'agent (règles, section 8.3) **Remplacé le 2026-12-27** : voler coûte 1 point par kilomètre, le repos en rend 10 par heure ; à zéro, elle ne peut plus partir, et se repose | Un combat sans conséquence sur le voyage (section 6.7) |
| Butin | Les armures et les accessoires se trouvent en combat et au bord du chemin. Un objet manqué est perdu, mais l'occasion revient | Des gains de rêve et des souvenirs |
| Arrivée à Valensole | L'abeille sort du tube, quand le temps permet de voler, et le joueur la pilote en vol libre, avec les commandes du combat, dès le premier lot | Un vol libre qui attend le combat complet |
| Lavande | Toujours violette | — |
| Pot de miel | Simple pour le moment : une règle provisoire, à reprendre | Un pot rempli au prorata du vrai temps |
| Après l'arrivée | L'abeille reste au Rucher, une sœur peut partir ; aucune règle ne limite les petits voyages | — |
| Numéro secret | Un numéro garde une ruchée (section 6.4) | Un numéro, une seule abeille |
| Départ | De là où est le joueur | — |
| Pseudo | Libre. Pas de discussion entre joueurs | — |
| Étiquette du pot | Entière, visible de tous (section 6.6) | — |
| Classement | Un classement entre tous les joueurs | — |
| Rappels et séries | Des rappels, cochés sur la page de revue ; dans son message, les notifications restent à décider (« on verra ») et les séries quotidiennes sont possibles (« pourquoi pas ») | — |
| Accélérer | Pas de bouton pour l'instant ; des boosts se gagnent dans les mini-jeux. Il y en a trois, et celui qu'on gagne est tiré au hasard : un départ seul à l'aube, du vent dans le dos, du vol après le coucher | Un bouton pour accélérer ; un seul boost ; laisser le gagnant choisir |
| Mini-jeux | Entre amis en ligne au même moment, dont une course où l'on souffle dans le micro du téléphone pour pousser son abeille dans un tube. Elle se court dans un stade : départ à 0 km/h, le souffle donne de la vitesse, et l'abeille a de l'inertie | — |
| Tenues en duo | Casquettes et salopettes de plombier, une rouge et une verte, au dessin original, sans emblème ni nom de personnage | — |
| Accessoires à l'ouverture | Les 200 sont annoncés. Il en reste 175 à fabriquer : 63 par Meshy, 112 par le code | — |
| Pack aux couleurs de Nobori Partners | Débloqué par un sceau à usage unique (section 9) | — |

**Principe fixé par OshOEz le 2026-12-26 : le jeu ne refuse rien par principe.** Les options sont
présentées avec leur coût, et il décide. Le paiement, la publicité et un éventuel compte classique
restent des questions ouvertes.

Le rôle de l'hyperloop (choix de Claude) : il ne sert pas à aller vite mais à rendre le
voyage possible. Il abrite l'abeille (une vraie abeille ne vole ni sous la pluie ni sous
10 °C environ) et la guide sur des centaines de kilomètres (une vraie abeille s'éloigne
d'environ 3 km de sa ruche). Ce fait explique le tube, il n'est plus une règle : depuis le
2026-12-28, l'abeille arrivée sort par tous les temps (section 4, « Sortie du tube »).

Ordres de grandeur, distances en ligne droite jusqu'à Valensole : Lyon 232 km, Bordeaux
535 km, Paris 624 km, Lille 787 km, Brest 953 km. À 25 km/h de jour seulement, Paris prend
environ 3 jours en décembre (8 h 30 de jour) et moins de 2 jours en juin. Un vent de face
de 15 km/h ramène l'abeille à 10 km/h ; le même vent dans le dos la porte à 40 km/h.

Animations (2026-12-28, [conception](2026-12-28-animations-design.md)) : OshOEz a demandé de la voir sortir du tube par une porte, y revenir le matin, et partir le premier jour. La
sortie et le retour jouent dans le jeu (lot A) ; la mise en scène est un choix de l'agent.

Textes de l'interface (2026-12-30) : OshOEz a demandé de cesser de décrire l'abeille et les boutons, d'être verbeux et d'afficher les calculs. Choix de l'agent, d'après les
guides d'[Apple](https://developer.apple.com/design/human-interface-guidelines/writing) (un verbe sur un bouton, une erreur dit quoi faire) et de
[GNOME](https://developer.gnome.org/hig/guidelines/writing-style.html) (le moins de mots qui gardent le sens) :

| Avant | Après |
|---|---|
| 25 − 13 = 12 km/h ; Vent de face, 16 km/h | 12 km/h ; Vent de face, −13 km/h |
| Elle se pose dans 1 h 21 | Dans 1 h 21 |
| 23 ¤ : 23 km de portée, 10 de plus avec le café | 23 ¤ · café +10 ¤ |
| 38 ¤ pour y aller, il en restera 36 avec le café | −38 ¤ · reste 36 ¤ · café compris |
| 34 km, 1 h 22 de vol. Il manque 1 ¤ : à portée dans 2 min | 34 km · 1 h 22 · manque 1 ¤ (2 min) |

À l'auberge, le vent garde sa vraie vitesse : il ne lui coûte rien. Le prix d'une halte n'est plus dans la liste, puisqu'un kilomètre vaut un nectar ; il s'affiche quand elle est choisie.
Les phrases des animations restent : seul un lecteur d'écran les dit.

## 5. Approches pour fabriquer le monde

| Approche | Principe | Limite |
|---|---|---|
| A. Calculé dans le navigateur | Le téléphone invente le paysage à la volée | Plafonné par la puissance du téléphone ; retouche à la main difficile |
| **B. Fabriqué en avance par le serveur** | Le serveur prépare les tronçons devant les abeilles et les garde | Plus de pièces à construire et à faire tourner |
| C. Toute la France précalculée | Tout est fabriqué avant l'ouverture | Énorme travail initial, y compris là où personne ne passe |

OshOEz a choisi B. La raison : le voyage est lent. Le serveur sait des heures à l'avance
quels kilomètres une abeille va traverser ; il a le temps de fabriquer chaque tronçon avec
soin (vraies données, images satellite, plus tard de l'IA). Le monde grandit là où les
abeilles volent : un départ de Brest fait naître un morceau de Bretagne, qui reste ensuite
pour tous.

## 6. Architecture

```
Vraies données (relief IGN, sol, rivières, satellite)
        │
   [ Fabrique ] ──► [ Référentiel ] ──► [ Moteur 3D ] ◄── doigt du joueur
        ▲                                    ▲
        │ « il me faut le km 312 »           │ position, journal de bord
   [ Serveur de jeu ] ◄── [ Sources : météo, données externes, scénarios de test ]
```

### 6.1 La fabrique

Elle transforme les vraies données en tronçons. Un tronçon est une description légère :
relief, liste d'objets placés (quel type, où), tracé de l'eau. Ce n'est pas de la 3D
lourde. Le relief IGN sert à placer les objets ; l'occupation du sol et les images vues du
ciel disent quoi poser où (forêt, champ, eau, village).

La fabrication est semi-automatique : le générateur produit un tronçon, puis on peut le
retoucher en « mode atelier ». Le geste du doigt y sert d'outil : on déplace un arbre mal
placé et la correction est enregistrée dans le tronçon.

Un tronçon ne contient aucun choix de style (choix de Claude) : il dit ce qu'il y a et où,
pas comment le dessiner. Le futur mode bêta semi-réaliste pourra ainsi afficher les mêmes
tronçons avec un autre habillage.

Un même endroit donne toujours le même tronçon. La variété vient des familles d'objets
(plusieurs maisons, arbres, collines), pas du hasard à chaque visite.

### 6.2 Le référentiel

Il range les tronçons, les familles d'objets (arbres, maisons, oiseaux, eau) et les lignes.
Les tronçons soignés des lignes officielles vivent dans le repo, ouverts aux contributions.
Les tronçons de raccordement, fabriqués à la demande, sont gardés par le serveur.

### 6.3 Le moteur 3D

Il tourne dans le navigateur avec three.js. Il charge les tronçons autour de l'abeille, les
met en volume, anime le vent, l'eau et la météo, gère le toucher.

Trois façons de regarder :

- **vue tunnel** : l'abeille dans le tube, effet de vitesse, stats et boutons d'action ;
- **mode vision** : le système d'observation de l'hyperloop montre l'extérieur comme si
  l'abeille volait dehors, en première personne ou en caméra cinématique. Une commande y montre
  le tube, translucide, sans cacher le paysage (OshOEz, 2026-12-26) ; il est caché par défaut
  (choix de l'agent) ;
- **balade et suivi** : on visite librement un tronçon existant, ou on suit l'abeille de
  quelqu'un d'autre.

Toucher le décor à 25 km/h (7 mètres par seconde, la vitesse d'un cycliste) : la hauteur de
caméra ralentit le défilement ; une pause fige la vue en diorama pendant que l'abeille
continue d'avancer, puis la vue la rattrape ; la nuit, le décor est immobile.

Le décor (arbres, maisons, eau) est dessiné par le code, pour rester dans le style et réagir
au vent. Meshy sert pour l'abeille et ses accessoires (chapeau, jetpack…).

### 6.4 Le serveur de jeu

Il garde les abeilles : numéro secret, code ami, pseudo, apparence, point et heure de
départ. Il fait avancer chaque abeille à intervalles réguliers et écrit son journal de bord
(départ, nuit, orage traversé, ville atteinte), qui donne les stats et une raison de
revenir. Il demande à la fabrique les tronçons dont les abeilles auront besoin.

Le numéro secret est la seule clé de l'abeille : perdu, l'abeille est perdue. Il ne se
partage jamais. Pour s'ajouter en amis, on échange un code ami public, distinct (choix de
Claude).

Un numéro secret garde une **ruchée** : toutes les abeilles d'un joueur, leurs accessoires et leurs
pots (OshOEz, 2026-12-26). Une abeille arrivée reste au Rucher de Valensole, et une sœur peut partir.
Un numéro perdu fait donc perdre toute la ruchée. Avant cette date, un numéro valait une seule abeille
(choix de Claude, remplacé). Détail : [règles du jeu](2026-12-26-hyperbzz-regles-design.md), section 10.3.

Départ : l'abeille part de la commune du joueur et vole en ligne droite jusqu'au point le
plus proche de la ligne la plus proche. Seule la commune est enregistrée, jamais la
position exacte (choix de Claude).

Premiers kilomètres (choix de Claude) : l'abeille part tout de suite, alors que rien n'est
encore fabriqué autour de sa commune. La fabrique a donc un mode rapide, entièrement
automatique, pour les raccordements ; son temps est mesuré dans l'exploration E3. Tant que
le tronçon n'est pas prêt, le joueur a la vue tunnel, qui n'a pas besoin de paysage.

### 6.5 Les sources de données

Toutes entrent par la même porte : la météo d'abord, des données extérieures ensuite, et
des scénarios enregistrés (tempête, vent de face, canicule, neige) pour tester sans
attendre le vrai temps.

Le monde est enregistré une seule fois, sans météo. La météo se résume à quelques valeurs
(direction et force du vent, pluie, neige, nuages, température, heure, saison) appliquées
en direct : chaque famille d'objets sait y réagir. Les effets qui durent (neige au sol) se
déduisent de l'historique météo du lieu. La météo traversée est notée dans le journal de
bord.

### 6.6 La carte

- une carte du monde cartographié, dessinée dans le style du jeu (choix de Claude) : la
  France se dévoile au fil des passages ; on y voit les lignes, les zones fabriquées et les
  abeilles en route, la sienne, celles de ses amis et les autres, « à la Waze » ;
- depuis la carte, on part en balade dans un tronçon existant ou on suit une abeille ;
- on ne se balade que là où une abeille est déjà passée : la balade ne déclenche jamais de
  fabrication ;
- en suivant une abeille, on voit le monde neutre, pas les objets que son joueur a déplacés.

Qui voit quoi (décidé par OshOEz) : les inconnus voient une abeille seulement une fois
qu'elle a rejoint une ligne ; ses amis la voient dès le départ. Options écartées : tout
public dès le départ ; amis seulement.

Conséquence (choix de Claude) : les tronçons de raccordement suivent la même règle. Sur la
carte publique, seules les lignes sont visibles et ouvertes à la balade ; un raccordement
n'est visible que par son abeille et ses amis, sinon son tracé montrerait la commune de
départ.

> Règle insuffisante, à revoir : voir [E8](../../explorations/e8-commune-du-joueur.md)
> (résultat du 2026-12-26, non validé).

Depuis le 2026-12-26, l'étiquette du pot d'une abeille arrivée est entière et visible de tous (OshOEz).
Elle porte la distance et la durée : avec le point de jonction, ces deux valeurs désignent une seule
commune de départ dans 89 % des cas (E8, section 6.2). Après l'arrivée, la commune est donc presque
toujours identifiable. Détail : [règles du jeu](2026-12-26-hyperbzz-regles-design.md), section 6.6.

### 6.7 Le mode combat

Décidé par OshOEz le 2026-12-26 : chaque abeille peut mettre une armure de combat et se
battre, comme dans deux vidéos qu'il a apportées et qui, d'après lui, sont faites en
three.js.

Ce que montrent les vidéos :

- la première (30 s) : un robot volant affronte des vagues d'ennemis dans un couloir
  industriel ; quatre vagues sont visibles. Deux types d'ennemis portent un nom d'insecte :
  « Mantis » (mante) et « Avispa » (guêpe) ;
- la seconde (44 s) : le même robot affronte un boss volant en trois phases. Chaque attaque
  du boss est annoncée par son nom, puis son point faible s'ouvre (« Core exposed ») : c'est
  le moment de frapper ;
- les coups : un enchaînement à la lame en trois temps, un coup de grâce, des salves de
  18 missiles à tête chercheuse suivies d'une recharge, et une ruée (« dash ») ;
- la caméra suit le robot de dos, puis passe de profil au corps à corps ;
- l'écran affiche l'armure restante, les missiles, le score et le multiplicateur.

Leurs limites : les deux affichent « Autoplay », le jeu s'y joue seul. Elles ne montrent
donc ni commandes ni prise en main. L'appareil, la fluidité réelle, l'auteur et la licence
sont inconnus : on s'en inspire, on ne copie ni code, ni modèles, ni noms.

Décidé par OshOEz le 2026-12-26, avec les règles du jeu : les adversaires se rencontrent sur le
chemin, à toute heure, seulement quand le joueur regarde et pas à chaque fois. Le premier lot
se joue en déplacement automatique et au rythme : un cercle se resserre sur la zone d'attaque, on
touche au bon moment, et les coups réussis font des combos. Le combat complet, où le joueur déplace
l'abeille, vient dans un lot suivant. Les armures sont du butin et se portent aussi en route.
Détail : [règles du jeu](2026-12-26-hyperbzz-regles-design.md),
section 8.

Ce qu'on en fait dans Hyperbzz (choix de Claude) :

- le combat est facultatif. Il était « un mode à part » jusqu'au 2026-12-26 ; il se rencontre
  maintenant pendant le voyage ;
- **remplacé par OshOEz le 2026-12-26** : chaque coup reçu fait baisser une jauge d'énergie,
  nécessaire pour avancer ; à zéro, l'abeille se couche en pleine journée. Un combat mal mené peut
  donc coûter le reste de la journée de vol. Avant cette date : « un combat ne change ni la position,
  ni la vitesse, ni la vie de l'abeille : perdre ne coûte rien au voyage » (choix de Claude) ;
- il se joue au-dessus d'un tronçon existant, sous sa météo, et ne déclenche jamais de
  fabrication ;
- le style à facettes reste : on reprend la mise en scène des vidéos (caméra, rythme,
  effets), pas leurs matériaux réalistes ;
- l'armure est faite de pièces rigides séparées, accrochées à l'abeille et animées
  par le code, comme ses ailes ; le Méca et l'Exo sont des corps entiers, qui la remplacent ;
- les adversaires sont des insectes, à commencer par le frelon, prédateur réel des
  abeilles.

Contre qui se bat-on ? Les règles retiennent l'option A : des frelons, puis leur Reine (choix de
l'agent, d'après les adversaires qu'OshOEz veut rencontrer sur le chemin). B et C restent possibles :

| Option | Ce que voit le joueur | Ce qu'elle coûte |
|---|---|---|
| **A. L'ordinateur** | Des vagues de frelons, puis un boss, comme dans les vidéos | Tout reste dans le navigateur |
| B. L'abeille d'un ami, pilotée par l'ordinateur | Un duel sans que l'ami soit connecté | L'option A, plus l'armure de chaque abeille gardée par le serveur |
| C. Un autre joueur en direct | Un duel en temps réel | Un serveur de combat. Le temps réel n'est ouvert que pour les mini-jeux (section 3) |

Recommandation de Claude : A d'abord, puis B, qui fait s'affronter les abeilles entre elles
sans temps réel.

## 7. Choix techniques

Validés par OshOEz :

- TypeScript pour le moteur 3D et le serveur de jeu ;
- Python pour la fabrique, pour ses outils de données géographiques ;
- three.js avec son moteur de rendu WebGPU, repli sur WebGL quand l'appareil ne suit pas ;
- PostgreSQL pour la base du serveur de jeu. SQLite avait été validé d'abord ; le 2026-12-27, OshOEz a demandé une base persistante, à part
  de l'application (PostgreSQL : choix de l'agent).

Décidés par OshOEz sur la page de validation :

- licence permissive : MIT pour le code, CC BY 4.0 pour les tronçons et les modèles 3D ;
- tous les textes du jeu passent par un système de traduction (i18n), en français et en
  anglais dès le développement initial ; d'autres langues pourront s'ajouter ensuite.

Décidés par OshOEz le 2026-12-26 au matin :

- les modèles 3D faits avec Meshy sont sous CC BY 4.0, avec la mention « généré avec Meshy,
  puis modifié ». Les modèles allégés entrent dans le dépôt ; les fichiers bruts et le
  squelette de Meshy restent dehors ;
- le dépôt n'écrit aucun nom de personne, à une exception près : les auteurs d'études, cités
  dans les bibliographies des recherches. Les skills three.js restent hors du dépôt, parce que
  la licence de l'un d'eux contient un nom.

Choix de Claude :

- les documents du repo (présentation, règles de contribution) sont en français ;
- un seul repo public pour les cinq pièces et les règles de contribution ;
- toutes les données géographiques viennent de l'IGN (Licence Ouverte) plutôt que
  d'OpenStreetMap, pour garder une seule obligation de licence, simple
  (à revoir : voir [E2](../../explorations/e2-donnees-ign.md) et
  [E8](../../explorations/e8-commune-du-joueur.md), résultats du 2026-12-26, non validés) ;
- three.js sans surcouche, interface minimale par-dessus.

### 7.1 Vocabulaire de rendu

Méthode retenue, tirée de deux vidéos apportées par OshOEz : pour obtenir un beau rendu d'un
agent IA, on ne demande pas « rends ça cinématique », on nomme la technique précise. Le repo
tiendra un lexique de ces techniques, pour les contributeurs comme pour les agents.

Première liste, à trier par l'exploration E1 (ce qui tient sur téléphone) :

| Technique | Usage dans le jeu | Statut |
|---|---|---|
| Flow map | L'eau des rivières suit le vrai sens du courant | À adopter |
| Particle system | Brume sous les cascades, pluie, neige, pollen | À adopter |
| Rayleigh scattering | Les collines lointaines bleuissent | À adopter |
| Fractal trees | Familles d'arbres variées | À adopter |
| Quaternion rotation | L'abeille et la caméra s'inclinent en douceur | À adopter |
| Geometry clipmaps | Le relief va jusqu'à l'horizon | À tester |
| Wave function collapse | Villages et rues assemblés sans répétition | À tester |
| Emissive + bloom | Fenêtres allumées la nuit, lavande qui rayonne | À tester |
| Crepuscular rays / volumetric lighting | Rayons du soleil au lever et au coucher | À tester |
| Planar reflection | Reflets sur les lacs et les rivières | À tester |
| Ambient occlusion (GTAO), soft shadows (PCSS) | Profondeur et ombres douces | À tester |
| Image-based lighting | Le ciel du moment éclaire l'abeille et le décor | À tester |
| Texture splatting | Herbe, roche et neige peintes selon la pente et l'altitude | À adapter au style à facettes |
| Wingtip vortices | Traînée derrière l'abeille dans la vue tunnel | À adapter |
| Palette lookup | Métal des armures : la couleur peinte de chaque pixel choisit sa finition (metalness, roughness), sans texture de plus | Adoptée pour les six armures en pièces, le Méca et l'Exo ; rendu validé par OshOEz le 2026-12-26. Non vérifiée sur téléphone ni dans le décor |
| Clearcoat | Vernis brillant par-dessus la peinture des armures | Adopté avec le palette lookup, mêmes réserves |

Techniques liées aux [règles du jeu](2026-12-26-hyperbzz-regles-design.md). Leur emploi est un choix de
l'agent :

| Technique | Usage proposé | Statut |
|---|---|---|
| Deterministic replay | Le carnet et les cinq moments du soir : rouvrir un lieu à l'instant noté, à partir d'une vingtaine de nombres | Adoptée au lot 12 ; non vérifiée sur téléphone |
| Damped spring | Un arbre plié d'un geste rapide revient en place | Adoptée au lot 4 |
| Quadtree, stitched edges | Le sol fin autour d'un village en 3D : des carrés de 0,5 à 4 m, coupés aux coins de leurs voisins pour qu'aucune fente ne se voie | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Distance field, chamfer transform | Le bord de la roche d'un village à étages : chaque sommet sait à combien de mètres est la falaise, et un bruit brouille la limite avec l'herbe | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Triplanar mapping à deux échelles, procedural Voronoi normal map | La roche de ces villages et ses rochers : blocs, fissures et trous calculés, lus de trois côtés, sans étirement | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Procedural Voronoi normal map posée le long d'un mur | Les moellons des grands murs de pierre sèche (`rubble`) : une image, la largeur des pierres portée par les sommets, au lieu d'un bloc par pierre | Adoptée le 2026-12-30, choix de l'agent ; non vérifiée sur téléphone |
| Stratification | Des bancs horizontaux dans cette roche, un joint sombre tous les 1,9 m, qui ondule et s'interrompt | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Purkinje shift | La nuit, autour d'un village en 3D, les plantes et le sol perdent leur couleur avant leur lumière : la forêt devient bleu nuit | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Radial colour grading | Autour d'un village en 3D, les vrais arbres et l'herbe vont des couleurs de sa photo à celles du pays, de 150 à 520 m | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Procedural ashlar (running bond) | Les assises et les joints d'un mur de pierre de taille, dans le shader, filtrés avec `fwidth()` | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Light streaks (stretched mirror billboards) | La nuit, le reflet de chaque lampe sur un canal : une carte posée au point miroir, étirée vers l'œil et brisée par les rides | Adoptée le 2026-12-29 pour L'Écluse du Beffroi (choix de l'agent) ; non vérifiée sur téléphone |
| Foliage cards, edge-on fade | Des rameaux dressés, découpés dans une image ; une carte vue par la tranche ne se dessine pas | Adoptée le 2026-12-29 ; non vérifiée sur téléphone |
| Light shaft billboard | Le faisceau du phare d'un village : une carte additive, éteinte de jour, qui pâlit vers son bout | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Per-vertex water depth | Le bord clair d'un lac de village : chaque sommet de l'eau porte sa distance à la rive ; la couleur du lit et la hauteur des vagues viennent du style | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Voronoi cell displacement | Les falaises d'un village de calanque : le bord de chaque niveau du relief avance ou recule par blocs verticaux, fendus entre eux | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Caustics | Le filet de lumière sur le fond clair d'une crique, tiré des contours du bruit des vagues, sans calcul de réfraction | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Marching squares shoreline foam | Un ruban d'écume le long du rivage, posé sur la ligne où le relief coupe l'eau | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Procedural splatting | Le sol de garrigue d'un village : herbe sèche, touffes de trois couleurs et roche claire mêlées par des seuils de bruit, chaque touffe ombrée du côté opposé au soleil, avec des normales courbées sur les touffes (procedural normal mapping), sans image de plus | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Procedural brick courses | Les briques d'un rempart : rangs et joints calculés dans le shader sur des faces plates ; seuls le socle et le couronnement sont en vraies pierres | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Tidal band | Une bande brune, au bord irrégulier, sur la roche au ras de l'eau, dans le shader | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Alpha-tested cone tiers | Les sapins des vrais bois, autour d'un village de montagne : des cônes fermés dont le bord est découpé par le bruit des feuilles | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Light column (open cylinder, alpha blending) | L'endroit où revenir en vol libre : un cylindre sans fond ni couvercle, transparent, au-dessus de la tour ou de l'auberge | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Quadratic Bézier curve | Le décollage du replat d'une tour et la pose : un arc par trois points, hors de la carte des hauteurs | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Additive pose | À la butée d'une zone de vol, ses antennes se plient par-dessus la pose du moment | Adoptée le 2026-12-30 (choix de l'agent) ; non vérifiée sur téléphone |
| Fluted column displacement | Les piliers de calcaire d'une falaise de village : un fût à huit pans inégaux, creusé en cannelures, le creux assombri sommet par sommet (`column`, `build/shapes.ts`) | Adoptée le 2026-12-30 pour La Boucle des Tuiles (choix de l'agent) ; non vérifiée sur téléphone |
| Extruded hedge ridges with foliage cards | Les rangs de vigne : une arête continue par rang, sombre au pied, qui monte avec la pente ; de près, des rameaux découpés en cassent le bord (`trellis`) | Adoptée le 2026-12-30 pour La Boucle des Tuiles (choix de l'agent) ; non vérifiée sur téléphone |
| Foliage card clusters | Les bois d'un versant lointain, autour d'un village : six rameaux en cartes par arbre, 12 triangles, sans tronc ni masse derrière (`clump`) | Adoptée le 2026-12-30 pour La Boucle des Tuiles (choix de l'agent) ; non vérifiée sur téléphone |
| Procedural texture baking | Les tuiles vernissées d'un toit, dessinées une à une dans l'image du modèle, d'après la place de chaque texel sur le toit (`explorations/e6-atelier/retuiler.mjs`) | Adoptée le 2026-12-30 pour La Boucle des Tuiles (choix de l'agent) ; non vérifiée sur téléphone |
| Glitter-path decals | Le reflet d'une lampe sur de petites vagues : des tirets additifs couchés sur l'eau entre son point miroir et l'œil, inégaux (`glints`) | Adoptée le 2026-12-30 pour La Boucle des Tuiles (choix de l'agent) ; non vérifiée sur téléphone |
| Anisotropic triplanar scaling | La roche d'une falaise à fissures verticales : la même image, resserrée en largeur et étirée en hauteur avant la projection sur trois faces | Adoptée le 2026-12-30 pour La Boucle des Tuiles (choix de l'agent) ; non vérifiée sur téléphone |
| Value noise vertex colouring | La lande autour d'un village, au-delà de son sol fin : l'herbe verte et dorée, la bruyère et l'éboulis se mêlent sommet par sommet, selon un bruit et la pente, sans couture d'un maillage à l'autre (`moorOf`, `build/ground.ts`) | Adoptée le 2026-12-30 pour La Couronne de Basalte (choix de l'agent) ; non vérifiée sur téléphone |
| Moon glitter path | La lune sur un lac : des tirets pâles couchés sur l'eau, le long d'une ligne, plus serrés au milieu (`moonpath`) | Adoptée le 2026-12-30 pour La Couronne de Basalte (choix de l'agent) ; non vérifiée sur téléphone |

Techniques adoptées par le moteur au lot 4 du [plan](../plans/2026-12-26-ligne-lyon-valensole.md) (choix de
l'agent). Le moteur a été mesuré sur un iPhone le 2026-12-26 ; aucune technique ne l'a été seule, et les deux dernières
sont venues après cette mesure :

| Technique | Usage dans le jeu |
|---|---|
| Web Worker | Les carreaux deviennent des triangles hors du fil qui dessine ; les tampons sont transférés, pas copiés |
| Discrete LOD | Deux niveaux par carreau, trois carreaux complets au plus ; deux formes par arbre et par rang |
| Canopy shell | Au loin, un bois fermé est une seule surface à facettes posée sur ses cimes |
| Skirts | Murs vers le bas au bord des carreaux et du relief lointain : ils cachent les fentes entre deux pas de relief |
| InstancedMesh | Rangs et arbres : une forme, une matrice par exemplaire |
| Draping by clipping | Champs, chemins et eau découpés sur les facettes du relief |
| Procedural window mask | Fenêtres et volets dans le shader, sans triangle |
| Floating origin | Le zéro du monde suit l'abeille par sauts de 30 km, donc à 22 km d'elle au plus |
| Aerial perspective | Extinction par canal de couleur, à la place du Rayleigh scattering |
| Shadow map | Le décor vu du soleil, dessiné à part à chaque image : il dit quels endroits sont à l'ombre |
| Shader warm-up (pipeline precompilation) | Les render pipelines sont compilés avant la première image, et un carreau n'entre dans l'image qu'une fois ses meshes prêts |
| Long-frame log | La page de mesure note chaque image de plus de 50 ms, avec ce qui vient d'apparaître |

Techniques ajoutées pour que les villes tiennent dans le budget (choix de l'agent), le 2026-12-27, pas encore mesurées sur un
téléphone :

| Technique | Usage dans le jeu |
|---|---|
| Massing LOD | Dans un carreau complet à partir de 400 m, et dans tout un carreau de niveau 1, un bâtiment est un volume simple, sans ses petits décrochements ; s'il remplit presque le rectangle qui l'entoure, il devient ce rectangle. Il garde la forme de son toit et ses fenêtres ; les cabanons disparaissent |
| Gable roof à faîte plafonné | Le faîte d'un toit à deux pentes monte à 5 m au plus au-dessus du mur : sur un bâtiment large, la pente se couche. Décidé par OshOEz le 2026-12-28, car l'abeille traversait les plus grands toits : l'IGN ne donne que la hauteur des murs, et le tracé ne connaît pas le toit |
| Hipped roof, mansard roof, lower envelope of planes | Un toit est le plus bas de plusieurs plans : deux pentes, croupes, appentis, mansarde ou terrasse, tirés selon la région et l'emprise, sous le volume du toit à deux pentes d'avant. Adopté le 2027-01-01, choix de l'agent |
| Procedural facades, packed vertex attribute | Matière des murs, ouvertures, portes, vitrines, bandeaux et couvertures calculés dans le shader depuis `uv` et un octet de la couleur du sommet, filtrés avec `fwidth()`. Adopté le 2027-01-01, choix de l'agent ; non vérifié sur téléphone |
| Raster mask et érosion morphologique | Aucun arbre ne se plante dans une surface d'eau ni sur un pont, et aucun arbre isolé au-dessus de 42 m : le LiDAR y lit des bateaux, des câbles, des tabliers et des pylônes, et un bois de la BD TOPO couvre sa rivière. L'eau et les ponts du carreau sont peints une fois sur une grille de 2 m, puis chaque arbre lit neuf cases. Accordé par OshOEz ; la règle et ses nombres sont sous ce tableau |
| Mesh decimation | Deux carrés de relief presque plats se joignent en un ; au loin, une route est un ruban, et les arbres d'un carré de 12 m une pyramide à trois faces |
| Shadow proxy | L'ombre d'un arbre est faite par une forme de 15 triangles qui n'est jamais dans l'image, la même pour toutes les espèces, regroupées dans des cellules plus grandes |
| Shadow caster culling | Un objet dont l'ombre, prolongée loin de la lumière, ne peut pas tomber dans la vue ne passe pas par la shadow map. Un groupe de bâtiments y passe par quarts |
| Hierarchical culling | Les cellules de 250 m d'un carré de 500 m se dessinent d'un seul appel dès qu'il est à 250 m, sur les mêmes tableaux de la carte graphique |
| Draw range culling, sur une courbe de Hilbert | Les cellules d'un grand mesh se suivent dans ses tableaux comme des voisines ; l'image n'en dessine que de la première en vue à la dernière, en un seul appel. De même, le sol d'une cellule et la canopée qui remplace ses arbres au loin sont dans une même géométrie : de près, seul le début est dessiné |
| Hidden surface removal | Un mur entièrement caché par la maison voisine n'est pas construit, ni les facettes à l'intérieur d'un nuage ou d'une couronne |
| Frustum culling par boîte (AABB) | Une cellule est écartée d'après sa boîte, plus serrée que sa sphère, dans l'image comme dans la shadow map ; un nuage hors du champ n'est pas dessiné |
| Static batching | Une cellule presque vide rejoint une cellule plus grande, et les carrés lointains de l'horizon se dessinent par blocs de 32 km : moins d'appels de dessin |

**Les faux arbres**, nombres mesurés sur `lyon-valensole`, `paris-sens`, `annecy-grenoble`, `chalon-lyon` et `grenoble-sisteron`, tous choix de l'agent :

- **4 m dans l'eau depuis la rive** : jusque-là, on compte de 10 à 36 arbres isolés par hectare, presque comme sur la berge, contre 0,4 à 4,5 à plus de 19 m. La baisse
  est progressive : entre 4 et 8 m, de 5 à 11, quelques vrais arbres penchés partent aussi. Une eau intermittente compte aussi, car le moteur la remplit. Une île garde ses arbres ; un ruisseau,
  large de 4 m, ne retire rien ;
- **3 m au-delà de la chaussée d'un pont** (une route de niveau 1 ou plus) : trottoirs et garde-corps y font deux à trois fois plus d'« arbres » qu'à 5 m. Un sentier sans
  largeur compte pour 3 m. **Les ponts de chemin de fer ne sont pas dans les carreaux** : seule l'eau dessous retire leurs faux arbres ;
- **42 m de haut** : de 28 à 42 m, le nombre d'arbres est divisé par deux tous les 2 m ; à partir de là, il ne baisse presque plus. Sur neuf routes, 671 atteignent 42 m, là où
  cette baisse en laisserait 220 environ : deux sur trois seraient faux. Un pylône
  plus bas reste un arbre, et quelques vrais grands conifères disparaissent.

`realTrees` (`moteur/src/build/trees.ts`) sert au proche, au lointain, au vol libre, aux villages et au budget ; `real_trees` (`fabrique/line.py`) aux emplacements d'objets.
Un essai vérifie qu'elles gardent les mêmes arbres.

**Les arbres semés dans un bois ou une haie** suivent la même règle d'eau et de pont, pas celle de la hauteur, qui est une médiane (choix de l'agent : l'accord d'OshOEz portait sur les arbres dans l'eau et sur les ponts, sans parler des bois). Le vol sous
une cime dessinée passe de 342 à 12 m sur `grenoble-sisteron`, de 64 à 0 sur `marseille-manosque`, de 166 à 136 sur `amiens-paris` ; il reste à 84 m sur `annecy-grenoble`, où il est
sur la terre ferme : le moteur donne aux arbres d'un bois jusqu'à 1,15 fois la médiane du bois entier, plus que les vrais arbres sous la ligne. Pour un emplacement d'objet, un bois ne cache
plus rien au-dessus de l'eau. **Reste à faire** : à partir de 250 m, les facettes d'un bois fermé et le ruban d'une haie passent encore au-dessus de l'eau (de 0,3 à 2,4 % de
la surface des bois fermés, selon la route), et disparaissent quand l'abeille approche.

Techniques du tube, au lot 7 (choix de l'agent), pas encore mesurées sur un téléphone :

| Technique | Usage dans le jeu |
|---|---|
| InstancedMesh et uniform de phase | Seize anneaux, une seule forme ; un nombre les fait avancer tous, à la vitesse de l'abeille |
| Vertex displacement | La paroi et les anneaux se courbent en parabole dans les virages de la ligne |
| Alpha blending selon la profondeur de vue | Au-dessus du paysage, la paroi n'est visible que près de l'objectif, donc au bord de l'image |

Techniques de la terrasse, au lot 9 (choix de l'agent), pas encore mesurées sur un téléphone :

| Technique | Usage dans le jeu |
|---|---|
| InstancedMesh à couleur par exemplaire (instance colour) | Planches, mur, avant-toit, siège et table : une seule boîte. Les tasses vides ont été retirées le 2026-12-27 |
| Particle system sur la carte graphique | La vapeur du café : quatorze sprites qui montent, s'élargissent et s'effacent dans le shader |
| Off-axis projection (lens shift) | Quand elle se repose, sur un écran tenu droit, l'image remonte sans que la caméra bouge : le Bulletin couvre le bas |

Techniques de la gare (choix de l'agent), pas encore mesurées sur un téléphone :

| Technique | Usage dans le jeu |
|---|---|
| Keyframe interpolation (ease-in, ease-out, ease-in-out) | La sortie du tube et le retour : un tableau de repères dit où elle est, son cap, sa pose et le cadrage ; tout glisse de l'un à l'autre |
| Orbit camera à cibles successives | Pendant un acte, chaque repère donne l'angle et la distance de la vue autour d'elle ; la vue garde le cap de la ligne quand elle se tourne |
| Pose-to-pose animation, fondue par quaternion slerp | Son jeu d'acteur : pousser, lire, tirer, être fière, s'étirer, vérifier que personne n'a vu, être prise par le tube. Chaque pose a son horloge et s'écrit en temps : elle se prépare, elle le fait, elle reste là un instant |
| GPU instancing à couleur par exemplaire | Le quai, les poteaux, le paillasson, l'horloge et ses aiguilles : des boîtes aux bois de l'auberge, un seul appel de dessin |
| Canvas texture en texture atlas | L'enseigne, le cadran et les deux côtés de la plaque de la porte, « TIREZ » dedans et « POUSSEZ » dehors : écrits une fois avec les lettres du jeu dans une seule image de 512 × 1024, avec les six plaques des villages, repeinte quand les lettres arrivent ou quand le village change ; éclaircie la nuit pour se lire |
| Alpha mask rectangulaire dans l'`opacityNode` | Le trou de la porte dans la paroi du tube, seulement là où une gare est debout |
| Vertex displacement par un uniform, et distance fade aux deux bouts | À la gare, le tube recule de 20 m, quatre intervalles d'anneaux exactement, pour continuer derrière elle ; ses deux bouts s'effacent, et son verre s'éclaircit quand elle est dehors |
| Emissive pulse le long d'un axe | L'aspiration : une lueur de miel court d'anneau en anneau, et sur le verre autour mais pas près de l'objectif, où elle ferait un voile ; de derrière elle jusqu'au bout du tube |
| Near-lens distance fade | Pendant un acte, un anneau du tube à moins de 9 m de l'objectif s'efface : il barrerait l'image |
| Squash and stretch | Pendant l'aspiration, l'abeille se tasse un instant, puis s'allonge d'un tiers sur son axe avant et s'amincit d'autant ; la vue part en retard et la rattrape |
| Level of detail plus court pendant un acte et au repos | Un seul carreau complet, plus ses voisins à moins de 60 m sur un écran droit, et là où le décor pèse, le relief lointain dès 950 m. Au loin, l'eau garde sa surface, posée sur un relief au pas de 20 m |
| Interpolation de position le long d'un arc | La tasse, lancée de sa main à la table quand elle part, et reprise quand elle s'assied |
| Instance matrix réécrite | La chaise qui penche : les cinq boîtes du siège tournent autour des pieds arrière, sans mesh de plus |
| Clamped orbit | Sous une gare, le doigt tourne la vue autour d'elle jusqu'à l'arbre ou à la tour qui la boucherait, et s'arrête là : deux bornes par village, calculées depuis les carreaux |
| Rigid sway | La péniche de Sarras, un degré de chaque côté en cinq secondes : le bateau, l'auberge, l'habitante et elle tournent d'un même angle, une fois qu'elle est assise ; ni la vue ni la gare. Rien pour qui demande moins de mouvement |
| Instanced animation | L'engin du village (cabine, bac, panier, poignée, wagonnet) et son pot de miel en contrepoids : quelques matrices du mesh du village, réécrites seulement quand l'engin bouge. Un seul appel de dessin pour tout le village |
| Baked exclusion list | Les arbres qui se dressent sur son chemin dans un village : leur liste est calculée une fois depuis les carreaux, et leur matrice réduite à presque rien quand le carreau arrive |
| Vertex displacement par membre | L'habitante qui balaie : chaque sommet porte le pivot de son membre et sa part du geste, et le vertex shader le fait tourner. Aucun squelette, aucun travail pour le processeur |
| Follow camera, attachée à elle | Pendant le trajet de la cabine, la vue descend avec elle à distance constante, entre deux montants de la tour : c'est le décor qui défile |

Techniques de la météo et de la saison, au lot 11 (choix de l'agent), pas encore mesurées sur un téléphone :

| Technique | Usage dans le jeu |
|---|---|
| Particle system sur la carte graphique | Pluie et neige : 1 500 sprites au plus, dans une boîte qui suit l'objectif. Aucun appel de dessin quand rien ne tombe |
| Velocity-aligned billboards | Chaque trait de pluie est couché le long de sa chute, vue par la caméra, vent compris |
| Exponential fog | Brouillard : une extinction par mètre, la même pour toutes les couleurs, ajoutée à l'aerial perspective |
| Colour grading by cloud cover | Au-dessus de 50 % de nuages, le ciel et la lumière vont vers un seul gris ; plus sombre sous l'orage |
| Slow emissive pulse | Éclair : une montée de 0,8 s et une descente de 2,4 s, huit secondes au moins entre deux ; aucune si le système demande moins d'animations |
| Snow accumulation mask | Neige au sol : les facettes tournées vers le haut blanchissent, les plus plates d'abord |
| Palette lookup | Saison : un nombre par sommet ou par arbre dit ce qui pousse là, persistant, caduc ou herbe ; les feuillages caducs roussissent puis se dénudent, les conifères et la lavande gardent leur couleur |
| Emissive, sans bloom | Fenêtres allumées après le coucher du soleil, deux sur cinq |
| Vertex animation par le vent | Le vent moyen penche les arbres et les rangs, les rafales font les vagues |

Techniques des cartes du panneau du mainteneur, le 2026-12-27 (choix de l'agent), en SVG, pas essayées sur un téléphone :

| Technique | Usage dans le panneau |
|---|---|
| Semantic zoom | Le fond est mis à l'échelle d'un bloc ; les points et les noms sont replacés en pixels à chaque geste, et gardent leur taille |
| Grid-based point clustering | Les abeilles à moins de 30 pixels l'une de l'autre deviennent une pastille ; le regroupement ne dépend que de l'échelle, pas du déplacement |
| Greedy label placement | Chaque nom prend la première des huit places libres autour de son point, les plus utiles d'abord ; sans place, il n'est pas écrit |

Techniques du mode « Texture » (d'abord « Réaliste (bêta) »), première version, le 2026-12-27 (choix de l'agent), pas encore mesurées sur un téléphone :

| Technique | Usage dans le jeu |
|---|---|
| Procedural textures, tiling texture à canaux regroupés (channel packing) | Herbe, terre, feuilles et fleurs : quatre gris dans une seule texture, calculée à l'ouverture |
| Detail texturing à deux échelles, macro variation | Le grain du sol se répète tous les 2,5 et 10 m, et des taches de 50 et 500 m cassent la répétition |
| Emboss bump mapping | Le relief du grain : la même texture relue un peu plus loin, du côté du soleil |
| Normal transfer | Les rangs sont éclairés comme des volumes ronds, sans changer de forme |
| Camera-following instanced ring, alpha-tested cards (2027-01-01) | Touffes de lavande près de l'œil, à la place des rangs ; chacune part à sa propre distance |
| Stochastic LOD, crossed cards, low-discrepancy sequence (2027-01-01, choix de l'agent) | Blé, prés, tournesol, maïs, vigne et herbe sèche près de l'œil : chaque plante disparaît à sa propre distance, le champ s'éclaircit sans bord visible |
| Alpha to coverage, alpha du framebuffer préservé (2027-01-01, choix de l'agent) | Bords lissés des cartes de feuillage et des plantes, sans que le fond de la page les assombrisse |
| Scrolling wind noise, domain warping (2027-01-01, dans les deux modes) | Les rafales : deux échelles de bruit qui défilent, la petite déformée par la grande |
| Anisotropic sheen (2027-01-01, dans les deux modes), approché par une teinte | Les têtes pâlissent là où la rafale les couche |
| Spherical normals (2026-12-29, essai) | Chaque boule de feuilles d'un vrai arbre est éclairée, et enneigée, comme une sphère : ses facettes ne se voient plus. Aucun triangle de plus |
| Procedural normal mapping sur les couronnes (2026-12-29, essai) | Des touffes d'environ 1 m et leur ombre, tirées du bruit qui sert déjà aux nuages et à l'eau |
| Silhouette clipping (2026-12-29, essai) | Retiré le 2027-01-01 : les cartes de feuillage découpent elles-mêmes le bord des couronnes |
| Foliage cards, alpha masking, normal transfer (2027-01-01, choix de l'agent, validé par OshOEz) | Les vrais arbres en Texture : un tronc ramifié et des lobes de rameaux découpés, à la place des boules ; pas un triangle ni un appel de dessin de plus |
| Per-instance vertex deformation, teinte par arbre (2027-01-01, dans les deux modes, choix de l'agent) | Aucun arbre pareil à son voisin : largeur, bosses, penchant du tronc et teinte viennent du numéro de l'arbre, les mêmes de près et de loin |
| Normal mapping procédural | Le galbe des tuiles canal |
| Ambient occlusion peinte (baked) | Le pied des rangs et la terre entre eux s'assombrissent |
| Percentage-closer filtering (PCF) plus large | Le bord des ombres est plus doux |

Techniques des objets au bord du chemin et du Sac à dos, au lot 13 (choix de l'agent), pas encore mesurées sur un téléphone :

| Technique | Usage dans le jeu |
|---|---|
| Emissive | L'objet posé au bord du chemin luit ; sans bloom, d'après le plan |
| Particle system sur la carte graphique | Son anneau : vingt-huit étincelles et un halo, tournés vers l'œil (billboard), visibles à travers les feuilles |
| Screen-space constant size | L'anneau s'élargit avec la distance : jamais moins de 56 pixels à l'écran, pour un doigt |
| Orbit camera | La vue tourne autour d'elle sous le doigt du joueur ; elle se penche aussi pour garder l'objet à l'image ; Sac à dos ouvert, elle montre son visage |
| Dolly (distance de l'orbit camera), sans changer le champ (field of view) | Le zoom : deux doigts, la molette, `+` et `-` rapprochent ou éloignent l'œil le long de son axe, de la moitié de l'écran pour elle jusqu'à 9 m (OshOEz pour le zoom, choix de l'agent pour les bornes) |
| Bone attachment | Chaque accessoire est accroché à un os : il suit la tête, la main ou le pied sans skinning |
| Raycasting | Les points d'accroche se trouvent sur la surface du modèle, au chargement, par les règles de l'atelier E6 |

Techniques du mode combat (section 6.7). Les vidéos montrent l'effet, pas le code : la
technique est une supposition de Claude. Toutes sont « à tester », par l'exploration E9.

| Effet vu dans les vidéos | Technique supposée | Usage dans le jeu |
|---|---|---|
| Arc de feu derrière la lame | Ribbon trail | Coups au corps à corps |
| Fumée courbe derrière les missiles | Particle system, homing steering | Salves de projectiles |
| Boules de feu | Flipbook billboards | Ennemi abattu |
| Flammes bleues des réacteurs | Additive blending, emissive + bloom | Ruée et propulsion de l'armure |
| Rayon du boss, entouré d'anneaux | Emissive cylinder + bloom | Attaque annoncée d'un boss |
| Bords flous et traits filants | Radial blur, speed lines | Ruée |
| Onde circulaire à la mort du boss | Expanding shockwave ring | Fin de combat |
| Ennemi coupé en deux, boss en morceaux | Mesh slicing ou modèle prédécoupé, rigid body debris | Armures qui se disloquent |
| Bords de l'écran rougis | Vignette | Dégât reçu |

Techniques de la mise en scène du combat, seconde passe d'E9 (choix de l'agent). Aucune n'est validée par OshOEz :

| Technique | Usage dans le jeu |
|---|---|
| Lock-on chase camera | La caméra suit l'abeille de derrière et garde l'adversaire en vue |
| Side-on melee camera | Au contact, la caméra pivote pour montrer les deux corps de profil |
| Hit stop | Les corps se figent quelques centièmes de seconde quand un coup touche |
| Hit flash | L'adversaire touché devient une silhouette blanche, un instant |
| Knockback | Le coup repousse celui qui le reçoit |
| Squash and stretch | Le corps s'étire dans l'élan et s'écrase à la retombée |
| Screen shake | L'image tremble brièvement à l'impact, sans bouger les cercles ni les textes |
| FOV kick | L'angle de vue s'ouvre d'un coup pendant une ruée, puis revient |
| Telegraph | L'adversaire tient une pose qui annonce son coup |
| Directional particle burst | Des éclats partent en cône dans le sens du coup |

Réservées au mode bêta semi-réaliste : displacement mapping, alpha masking, procedural
textures, interior mapping.

La troisième passe de l'[essai semi-réaliste](../../explorations/beta-semi-realiste.md) a essayé tout le
lexique ci-dessus, hors mode combat. Les statuts du premier tableau ne changent pas : ce qui suit vaut
pour le mode bêta seulement. Ce sont des choix de l'agent, tirés de mesures sur ordinateur ; le téléphone
n'a pas encore mesuré cette passe.

| Technique | Statut proposé pour le mode bêta |
|---|---|
| Flow map, Fresnel, particle system, quaternion rotation, texture splatting, procedural textures, alpha masking | Adoptées par défaut |
| Image-based lighting | Adoptée par défaut ; ciel filtré (PMREM) refait au changement d'heure seulement |
| Fractal trees | Adoptée par défaut ; chêne, pin, cyprès, olivier |
| Interior mapping, emissive | Adoptées par défaut ; fenêtres allumées la nuit |
| Ambient occlusion cuite aux sommets (baked vertex ambient occlusion) | Adoptée par défaut |
| Temporal dithering | Adoptée par défaut ; cache les points du dithered LOD cross-fade |
| Bloom, crepuscular rays, soft shadows (PCSS), planar reflection | À trancher sur téléphone ; éteintes par défaut |
| Wingtip vortices | À trancher par OshOEz, à l'œil ; coût négligeable |
| Rayleigh scattering | Perspective aérienne adoptée ; vrai modèle de diffusion écarté pour l'instant |
| GTAO | Écartée : 60 à 34 i/s sur téléphone (E1) |
| Displacement mapping | Écartée : invisible à la hauteur de la caméra |
| Geometry clipmaps | Écartée pour un tronçon d'un kilomètre ; à revoir pour une longue ligne |
| Wave function collapse | Écartée pour les villages, dont l'IGN donne les vrais bâtiments ; possible pour les façades ou un lieu imaginaire |

Le premier [essai semi-réaliste](../../explorations/beta-semi-realiste.md) (2026-12-26) emploie aussi
les techniques ci-dessous. L'essai est jetable et aucune décision ne change : le choix des techniques
et les statuts proposés sont des choix de l'agent, à confirmer quand viendra le mode bêta.

| Technique | Usage dans l'essai | Statut proposé |
|---|---|---|
| Control map, signed distance field | Natures du sol et bords nets tirés du tronçon, sans maillage de plus | À adopter ; utile aussi aux facettes |
| Camera-following instanced ring | Végétation dense près de l'œil seulement | À adopter ; utile aussi aux facettes |
| Analytic row shadow | Ombre des rangs de lavande, sans carte d'ombre | À adopter ; utile aussi aux facettes |
| Triplanar mapping | Roche des pentes, sans étirement ; lu sur les pentes raides seulement, par dynamic branching | À adopter, limité aux pentes |
| Alpha to coverage | Bords doux des feuilles et des fleurs découpées | À adopter |
| Dithered LOD cross-fade | Passage tramé entre deux niveaux de détail : touffes et rangs, arbres simples et détaillés | À adopter, avec le temporal dithering |
| Coarse card LOD, vertex inflation along normals | Rangs lointains qui gardent les fleurs et l'épaisseur des touffes | À adopter |
| Macro variation | Teinte propre à chaque parcelle et bruit à grande échelle, sans donnée de plus | À adopter ; utile aussi aux facettes |
| Normal transfer | Feuillage éclairé comme un volume | À adopter |
| Smooth vertex normals | Relief lisse au lieu des facettes | À adopter |
| Normal mapping | Petit relief du sol, des rangs, des tuiles et de l'enduit | À adopter |
| Fresnel | Rivière plus réfléchissante en vue rasante, transparente vue de dessus | À adopter |
| Procedural tiles and render | Tuiles canal, enduit, volets et croisées | À tester |
| View-dependent translucency | Feuilles et fleurs plus claires à contre-jour | À tester |
| Projected noise clouds | Nuages lointains peu coûteux | À tester |

Écartées : hydraulic erosion (le relief IGN est déjà érodé par la nature), shock diamonds
et vapor cone (propres aux avions à réaction).

## 8. Explorations et vérifications à faire en amont

À la demande d'OshOEz, ces points sont levés avant de s'engager dans la construction.
Chacun donne un résultat écrit dans le repo. Les recommandations de ces résultats ne sont pas
des décisions tant qu'OshOEz ne les a pas validées.

| # | Question | Comment | État au 2026-12-26 |
|---|---|---|---|
| E1 | Le rendu WebGPU de three.js tient-il sur les téléphones visés ? | Petit essai jetable : relief à facettes, arbres au vent, rivière, testé sur le téléphone d'OshOEz, avec le repli WebGL ; il mesure aussi le coût de chaque technique « à tester » de la section 7.1 | Oui sur un iPhone récent, en WebGPU : 60 i/s, même avec quatre fois les pixels de la page. Mesure par technique faite : seul le GTAO fait tomber la cadence (60 → 34 i/s à 6 Mpx). **Question ouverte** pour l'appareil le plus ancien visé, Android et le repli WebGL2. [Résultat](../../explorations/e1-rendu.md) |
| E2 | Quelles données IGN exactement, sous quelle licence, avec quelles obligations ? | Relief (RGE ALTI, LiDAR HD), cours d'eau, bâti et végétation (BD TOPO), vues du ciel (BD ORTHO), occupation du sol | Terminée, à valider. [Résultat](../../explorations/e2-donnees-ign.md) |
| E3 | Combien pèse un tronçon, sous quelle forme ? | Fabriquer un vrai kilomètre près de Valensole et mesurer (mesuré : 50 Ko compressés pour ce kilomètre, bande de 2 km ; l'estimation de 100 Ko par km tient) | Terminée, à valider. [Résultat](../../explorations/e3-poids-troncon.md) |
| E4 | Quelle source météo ? | Open-Meteo : conditions d'usage, limites, historique des dernières 48 h ; comparer aux données ouvertes de Météo-France | Terminée, à valider. [Résultat](../../explorations/e4-meteo.md) |
| E5 | La vitesse de vol de 25 km/h est-elle juste ? | Trouver une source sérieuse ; corriger les durées si besoin | Terminée, à valider. [Résultat](../../explorations/e5-vitesse-abeille.md) |
| E6 | Meshy donne-t-il des abeilles utilisables, et une armure de combat en pièces séparées ? | Export, animation des ailes, poids sur téléphone, accord avec le style à facettes ; tout télécharger tant que l'abonnement est actif (les modèles créés par l'API sont effacés au bout de 3 jours) | Choix d'OshOEz faits (section 4). 3D des 20 accessoires de départ et des 37 modèles du combat faite et validée ; robot Méca et Exo en corps entier faits, articulés et validés à 1,5 fois l'abeille ; six armures en pièces resserrées et validées ; rendu métallique des armures validé par OshOEz ; essai des accessoires en mouvement et mesure sur téléphone à faire. [Conception et journal](2026-12-26-e6-meshy-design.md), [squelette](../../explorations/e6-squelette.md), [accessoires](../../explorations/e6-accessoires.md), [assemblage](../../explorations/assemblage-valensole.md) |
| E7 | Que reprend-on de la référence ? | La regarder tourner, lister les effets voulus (toucher, oiseaux, rivières). On s'en inspire, on ne copie pas son code : son auteur et sa licence sont inconnus | Terminée, recommandations à valider. La référence n'est pas à facettes : c'est un diorama semi-réaliste, ce qui touche aussi l'[essai bêta](../../explorations/beta-semi-realiste.md). L'agent recommande de garder nos facettes et de lui prendre ses mouvements et ses gestes. [Résultat](../../explorations/e7-reference.md) |
| E8 | Comment passer de la position du joueur à sa commune ? | Géolocalisation du navigateur ou choix de la commune à la main | Terminée, à valider. [Résultat](../../explorations/e8-commune-du-joueur.md) |
| E9 | Le mode combat tient-il sur téléphone ? | À mener avant de construire ce mode (choix de Claude). Petit essai jetable : une abeille en armure contre un ennemi, sur le téléphone d'OshOEz ; il mesure le coût de chaque technique de combat de la section 7.1 et essaie les commandes au doigt. Élargi le 2026-12-26 au cercle qui se resserre et aux commandes de vol libre | **En cours**, pas de résultat. Lancée par l'agent plus tôt que prévu (choix de l'agent) : le combat est sur le chemin, et le vol libre dans le premier lot |
| E10 | La course au souffle tient-elle entre deux téléphones ? | Petit essai jetable, sur deux téléphones dont un iPhone : permission du micro dans Safari, Chrome sur Android et un navigateur intégré ; distinguer un souffle d'un bruit et mesurer le délai ; régler deux téléphones ; les relier en temps réel par le serveur, avec la présence en ligne, et mesurer le retard ; commande au toucher pour qui ne souffle pas. [Détail](2026-12-26-hyperbzz-regles-design.md), section 11.3 | Faite, lancée par l'agent sans attendre le oui d'OshOEz (choix de l'agent) ; recommandations à valider. Un souffle se reconnaît s'il touche le micro. Micro utilisable dans Safari ou Chrome, pas dans l'application Claude, d'après la documentation. **Jamais essayée sur un téléphone** ; le temps réel est étudié sur papier, rien n'est construit. [Résultat](../../explorations/e10-souffle.md) |
| E11 | Quel habillage pour les écrans d'information ? | Une maquette de deux écrans, le tableau de vol et la feuille d'étape, en carte de voyage et en affichage tête haute | Faite. OshOEz a choisi la carte de voyage pour les deux ([règles](2026-12-26-hyperbzz-regles-design.md), section 6.7). [Résultat](../../explorations/e11-habillage.md) |

## 9. Ce qui reste à décider

Les [règles du jeu](2026-12-26-hyperbzz-regles-design.md) répondent aux points que cette section
renvoyait à leur étape ; leur section 19 donne la réponse à chacun. La direction et les règles
principales sont décidées par OshOEz (2026-12-26) ; le reste y est marqué comme choix de l'agent.

La preuve d'appartenance du pack aux couleurs de Nobori Partners est décidée aussi : un sceau à usage
unique, un code que le joueur saisit une fois. Rien n'est construit.

Aucune question des règles n'attend plus OshOEz. Le téléphone le plus ancien qui doit faire tourner le
jeu, qui fixe le niveau de détail, reste une question ouverte : il l'a reportée le 2026-12-26.

Sept questions sont venues ensuite, avec leurs options et leur coût dans le document cité :

- [plan du premier chantier](../plans/2026-12-26-ligne-lyon-valensole.md), section 10 : le tracé de la
  ligne, l'hébergement du serveur, les objets à trouver au bord du chemin, les tests sur GitHub Actions, le vol libre dans ce
  chantier ou dans le suivant ;
- [E10](../../explorations/e10-souffle.md), section 13 : un souffle continu maximal, et la présence en
  ligne visible des amis.

Restent aussi ouverts, sans refus de principe : les notifications, le paiement, la publicité ou un
abonnement (l'accès gratuit à la météo suppose un usage non commercial,
[E4](../../explorations/e4-meteo.md)), et un compte classique à côté du numéro secret.

Par le constructeur de chaque pièce : le format précis d'un tronçon, le rythme auquel le
serveur fait avancer les abeilles, la longueur du numéro secret. L'hébergement du serveur
officiel est devenu une question du plan, ci-dessus.

## 10. Ordre de travail proposé

Le projet est trop gros pour un seul plan. Chaque étape aura sa propre conception courte et
son propre plan.

1. Créer le repo public, avec ce document et le cadre de contribution.
2. Mener les explorations E1 à E8. E9 et E10 s'y sont ajoutées.
3. Définir les règles du jeu : [direction et règles principales décidées](2026-12-26-hyperbzz-regles-design.md)
   par OshOEz le 2026-12-26 ; aucune question n'y attend de réponse, hors celles qu'il a reportées.
4. Construire **la ligne depuis Lyon** (OshOEz, 2026-12-26) : une abeille, la météo réelle, les deux
   vues. Le [plan](../plans/2026-12-26-ligne-lyon-valensole.md) est écrit, en treize lots, et **pas
   encore validé**. Il prend comme hypothèse un tracé par le Rhône puis la Durance, 318 km, à la place
   de la ligne droite de 232 km (choix de l'agent). Il couvre les trois premiers essais des
   règles (section 18) ; le combat, le vol libre et la course au souffle viennent après. OshOEz a demandé le vol libre dès le premier
   lot : c'est une des questions du plan. Avant cette décision, l'étape était « une première tranche
   jouable sur les derniers kilomètres avant Valensole ».
5. Étendre : raccordement depuis la commune, carte, amis, mode atelier, ligne jusqu'à Paris.
6. Ajouter le premier lot du combat et le vol libre, après l'exploration E9, puis la course au souffle,
   après E10, et enfin le combat complet (place dans l'ordre : choix de l'agent).
7. Ajouter le mode bêta semi-réaliste, sur les mêmes tronçons. **Commencé le 2026-12-27**, à la demande d'OshOEz : d'abord
   un interrupteur « Réaliste (bêta) », puis, le même jour, le mode « Texture », **par défaut** ; les facettes, « Poly », se choisissent dans « Paramètres »,
   et le jeu les propose quand les images sont basses ou instables ([passation](../../passation.md)). Un premier essai jetable, demandé en
   avance par OshOEz pour voir et chiffrer, est construit (2026-12-26) et tient environ 60 i/s sur son
   iPhone ; une troisième passe, demandée par lui, est faite et reste à mesurer sur téléphone. Il
   affiche le même tronçon de Valensole en facettes ou en semi-réaliste ; son contenu est un choix de
   l'agent. [Résultat](../../explorations/beta-semi-realiste.md).
   L'ordre des étapes ne change pas.
