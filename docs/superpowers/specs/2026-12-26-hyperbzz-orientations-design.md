# Hyperbzz — document d'orientations

Date : 2026-12-26. Statut : validé par OshOEz le 2026-12-26. Le mode combat (section 6.7) a
été ajouté ensuite, à sa demande ; les propositions qui l'accompagnent restent à valider.

Hyperbzz est le nom du jeu ; une « O-BEE-SSÉE » est le voyage d'une abeille.

Ce document fixe les grandes orientations du jeu. Il ne décrit pas encore les règles
détaillées (boutons d'action, stats, déblocages) : elles feront l'objet d'une étape à part,
après la création du repo. Dans tout le document, « choix de Claude » marque ce qu'OshOEz
n'a pas décidé lui-même et peut corriger.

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
- le multijoueur en temps réel (le mode combat de la section 6.7 ne le rouvre pas) ;
- le partage entre joueurs des objets déplacés au doigt ;
- un système d'auberges ou de haltes élaboré ;
- le photoréalisme ;
- le mode bêta semi-réaliste (textures détaillées de roche, d'herbe et de bois), voulu par
  OshOEz pour une étape ultérieure.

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
| Durée du voyage | Plusieurs jours (à revoir : voir [E5](../../explorations/e5-vitesse-abeille.md), résultat du 2026-12-26, non validé) | Une séance de 40 min ; une saison entière |
| Première ligne | Paris → Lyon → Valensole, construite depuis l'arrivée | Lyon → Valensole seul |
| Vitesse | 25 km/h en vol, vitesse réelle d'une abeille (à vérifier ; confirmée par [E5](../../explorations/e5-vitesse-abeille.md), résultat du 2026-12-26, non validé) | Vitesse d'un vrai hyperloop |
| Nuit | L'abeille s'arrête et dort quand il fait nuit là où elle est | Nombre d'heures de vol fixe |
| Météo réelle | Elle règle le ciel et la vitesse, jamais l'arrêt complet | Météo qui cloue l'abeille au sol |
| Vent (2026-12-26) | Le vent entier : vitesse au sol = 25 km/h + vent dans l'axe, jamais moins de 5 km/h ([E4](../../explorations/e4-meteo.md), section 8) | La moitié du vent, entre 10 et 40 km/h ([E5](../../explorations/e5-vitesse-abeille.md), section 9), que l'agent recommandait |
| Toucher le décor | Tout reste dans le navigateur du joueur | Trace par abeille ; monde partagé |
| Autres abeilles | Présence légère : positions, compteur, arrivées | Solo ; temps réel |
| Fabrication du monde | Par le serveur, en avance sur les abeilles, puis gardé | Voir section 5 |
| Identité | Numéro secret à la Mullvad, sans e-mail ni mot de passe | Compte classique |
| Mode combat | Chaque abeille peut mettre une armure de combat et se battre, dans l'esprit de deux vidéos apportées par OshOEz (section 6.7) | — |
| Abeille (2026-12-26) | La finaliste A, « l'athlète » : debout, deux bras, deux jambes, avec le squelette maison ([conception E6](2026-12-26-e6-meshy-design.md)) | L'abeille ronde ; les finalistes B, C et D ; le squelette de Meshy |
| Style de l'abeille (2026-12-26) | Lisse, comme un jouet posé dans le décor à facettes | Ombrage à facettes sur l'abeille |
| Modèles à générer (2026-12-26) | Les 20 accessoires de départ du [catalogue](../../explorations/e6-accessoires.md), et les 38 modèles du combat tout de suite | Un ensemble pilote d'abord pour le combat, que l'agent recommandait |
| Armures (2026-12-26) | Les cinq armures sont gardées. Deux s'y ajoutent : « Méca », un robot entier de 1,5 fois la taille de l'abeille, et « Exo », une armure volante à propulseurs. OshOEz a jugé l'Exo en six pièces trop rond, puis choisi le concept F1 : un corps entier, validé à 1,5 fois l'abeille, comme le Méca ; les six pièces restent au dépôt. Les six armures en pièces sont resserrées au cran « Athlétique » et l'abeille maigrit dessous : validé par OshOEz, réglé pour `abeille-r3a-athlete-t3` seulement (choix de l'agent). Leur design est original, sans reprendre le dessin, les couleurs ni le nom d'une œuvre existante ([conception E6](2026-12-26-e6-meshy-design.md)) | — |
| Pack d'accessoires (2026-12-26) | Un pack aux couleurs de Nobori Partners, décidé par OshOEz : casquette et pull noirs. Son sigle est une marque, hors CC BY 4.0. Plus tard, le pack sera réservé aux abeilles des membres de cette entreprise (section 9) | Le garder hors du dépôt |

Le rôle de l'hyperloop (choix de Claude) : il ne sert pas à aller vite mais à rendre le
voyage possible. Il abrite l'abeille (une vraie abeille ne vole ni sous la pluie ni sous
10 °C environ) et la guide sur des centaines de kilomètres (une vraie abeille s'éloigne
d'environ 3 km de sa ruche).

Ordres de grandeur, distances en ligne droite jusqu'à Valensole : Lyon 232 km, Bordeaux
535 km, Paris 624 km, Lille 787 km, Brest 953 km. À 25 km/h de jour seulement, Paris prend
environ 3 jours en décembre (8 h 30 de jour) et moins de 2 jours en juin. Un vent de face
de 15 km/h ramène l'abeille à 10 km/h ; le même vent dans le dos la porte à 40 km/h.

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
  l'abeille volait dehors, en première personne ou en caméra cinématique ;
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

Un numéro secret vaut une seule abeille (choix de Claude). Ce qui se passe après l'arrivée
(repartir, nouvelle abeille) relève de l'étape des règles.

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

Ce qu'on en fait dans Hyperbzz (choix de Claude) :

- le voyage reste contemplatif : le combat est un mode à part, facultatif ;
- un combat ne change ni la position, ni la vitesse, ni la vie de l'abeille : perdre ne
  coûte rien au voyage ;
- il se joue au-dessus d'un tronçon existant, sous sa météo, et ne déclenche jamais de
  fabrication ;
- le style à facettes reste : on reprend la mise en scène des vidéos (caméra, rythme,
  effets), pas leurs matériaux réalistes ;
- l'armure est faite de pièces rigides séparées, accrochées à l'abeille et animées
  par le code, comme ses ailes ;
- les adversaires sont des insectes, à commencer par le frelon, prédateur réel des
  abeilles.

Contre qui se bat-on ? À décider par OshOEz :

| Option | Ce que voit le joueur | Ce qu'elle coûte |
|---|---|---|
| **A. L'ordinateur** | Des vagues de frelons, puis un boss, comme dans les vidéos | Tout reste dans le navigateur |
| B. L'abeille d'un ami, pilotée par l'ordinateur | Un duel sans que l'ami soit connecté | L'option A, plus l'armure de chaque abeille gardée par le serveur |
| C. Un autre joueur en direct | Un duel en temps réel | Un serveur de combat, et une décision à rouvrir (section 3) |

Recommandation de Claude : A d'abord, puis B, qui fait s'affronter les abeilles entre elles
sans temps réel.

## 7. Choix techniques

Validés par OshOEz :

- TypeScript pour le moteur 3D et le serveur de jeu ;
- Python pour la fabrique, pour ses outils de données géographiques ;
- three.js avec son moteur de rendu WebGPU, repli sur WebGL quand l'appareil ne suit pas ;
- SQLite pour la base du serveur de jeu.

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

Techniques nommées par la [proposition de règles](2026-12-26-hyperbzz-regles-design.md), qu'OshOEz n'a
pas encore validée :

| Technique | Usage proposé | Statut |
|---|---|---|
| Catmull-Rom spline camera path | La caméra suit l'abeille sur une courbe, à la sortie du tube à Valensole | Proposée, non adoptée |
| Deterministic replay | Rouvrir un lieu à l'instant noté, à partir d'une vingtaine de nombres | Proposée, non adoptée ; pas essayée |
| Damped spring | Un arbre plié d'un geste rapide revient en place | Proposée, non adoptée |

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

Réservées au mode bêta semi-réaliste : displacement mapping, alpha masking, procedural
textures, interior mapping.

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
| Dithered LOD cross-fade | Passage tramé entre deux niveaux de détail : touffes et rangs, arbres simples et détaillés | À adopter ; points visibles à densité 1 |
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
| E6 | Meshy donne-t-il des abeilles utilisables, et une armure de combat en pièces séparées ? | Export, animation des ailes, poids sur téléphone, accord avec le style à facettes ; tout télécharger tant que l'abonnement est actif (les modèles créés par l'API sont effacés au bout de 3 jours) | Choix d'OshOEz faits (section 4). 3D des 20 accessoires de départ et des 37 modèles du combat faite et validée ; robot Méca et Exo en corps entier faits, articulés et validés à 1,5 fois l'abeille ; six armures en pièces resserrées et validées ; essai des accessoires en mouvement et mesure sur téléphone à faire. [Conception et journal](2026-12-26-e6-meshy-design.md), [squelette](../../explorations/e6-squelette.md), [accessoires](../../explorations/e6-accessoires.md), [assemblage](../../explorations/assemblage-valensole.md) |
| E7 | Que reprend-on de la référence ? | La regarder tourner, lister les effets voulus (toucher, oiseaux, rivières). On s'en inspire, on ne copie pas son code : son auteur et sa licence sont inconnus | Terminée, recommandations à valider. La référence n'est pas à facettes : c'est un diorama semi-réaliste, ce qui touche aussi l'[essai bêta](../../explorations/beta-semi-realiste.md). L'agent recommande de garder nos facettes et de lui prendre ses mouvements et ses gestes. [Résultat](../../explorations/e7-reference.md) |
| E8 | Comment passer de la position du joueur à sa commune ? | Géolocalisation du navigateur ou choix de la commune à la main | Terminée, à valider. [Résultat](../../explorations/e8-commune-du-joueur.md) |
| E9 | Le mode combat tient-il sur téléphone ? | À mener avant de construire ce mode, pas avant la première tranche (choix de Claude). Petit essai jetable : une abeille en armure contre un ennemi, sur le téléphone d'OshOEz ; il mesure le coût de chaque technique de combat de la section 7.1 et essaie les commandes au doigt | Non lancée, comme prévu |

## 9. Ce qui reste à décider

Une [proposition de règles](2026-12-26-hyperbzz-regles-design.md) répond aux points de la première
liste. **Elle n'est pas validée : rien de ce qu'elle contient n'est décidé.**

Lors de l'étape des règles :

- ce que le joueur fait pendant le voyage : boutons d'action, stats affichées ;
- les accessoires, et ceux qui se débloquent en route ;
- la preuve d'appartenance qui débloquera le pack aux couleurs de Nobori Partners. Le principe est
  décidé par OshOEz (2026-12-26), pour plus tard ; le moyen reste à concevoir, sans compte ni donnée
  personnelle, et rien n'est construit ;
- ce qui se passe à l'arrivée, et la saison : la lavande ne fleurit que fin juin ;
- la définition exacte de la nuit ;
- le mode combat : contre qui on se bat (section 6.7), commandes au doigt ou combat
  automatique, comment s'obtient l'armure, ce qu'on gagne.

Sans réponse à ce jour, à redemander à OshOEz :

- le téléphone le plus ancien qui doit faire tourner le jeu, qui fixe le niveau de détail.

Par le constructeur de chaque pièce : le format précis d'un tronçon, le rythme auquel le
serveur fait avancer les abeilles, la longueur du numéro secret, l'hébergement du serveur
officiel.

## 10. Ordre de travail proposé

Le projet est trop gros pour un seul plan. Chaque étape aura sa propre conception courte et
son propre plan.

1. Créer le repo public, avec ce document et le cadre de contribution.
2. Mener les explorations E1 à E8.
3. Définir les règles du jeu : [proposition écrite](2026-12-26-hyperbzz-regles-design.md), à valider
   par OshOEz.
4. Construire une première tranche jouable de bout en bout sur les derniers kilomètres
   avant Valensole : une abeille, un tronçon fabriqué, la météo réelle, les deux vues.
5. Étendre : raccordement depuis la commune, carte, amis, mode atelier, ligne jusqu'à Lyon
   puis Paris.
6. Ajouter le mode combat, après l'exploration E9 (place dans l'ordre : choix de Claude).
7. Ajouter le mode bêta semi-réaliste, sur les mêmes tronçons. Un premier essai jetable, demandé en
   avance par OshOEz pour voir et chiffrer, est construit (2026-12-26) et tient environ 60 i/s sur son
   iPhone ; une troisième passe, demandée par lui, est en cours. Il
   affiche le même tronçon de Valensole en facettes ou en semi-réaliste ; son contenu est un choix de
   l'agent. [Résultat](../../explorations/beta-semi-realiste.md).
   L'ordre des étapes et le style du jeu ne changent pas.
