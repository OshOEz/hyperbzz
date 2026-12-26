# Passation

État au 2026-12-26. Ce document transmet ce que la conception a appris et qui ne figure
pas dans le document d'orientations. Tiens-le à jour quand l'état du projet change.

## Où on en est

| Étape | État |
|---|---|
| 1. Grandes orientations | Faites, validées par le mainteneur le 2026-12-26 |
| 2. Dépôt public et cadre de contribution | Faits |
| 3. Explorations E1 à E8 | E6 en cours, en premier : conception en brouillon, rien n'est encore généré. Aucun plan pour les autres |
| 4. Règles du jeu | À faire |
| 5. Première tranche jouable près de Valensole | À faire |
| 6. Extensions, puis mode bêta semi-réaliste | À faire |

Aucun code n'existe. Le dépôt contient les orientations, la présentation, les licences et
le cadre de contribution.

## Prochaine action

Le mainteneur a répondu le 2026-12-26 : son abonnement Meshy s'arrête **dans moins d'un
mois**. L'exploration E6 passe donc en premier : choisir l'abeille et ses accessoires, tout
générer et tout télécharger avant la fin.

Sa conception est en brouillon dans
`docs/superpowers/specs/2026-12-26-e6-meshy-design.md`, sur la branche `feat/e6-meshy`.
Décidé le 2026-12-26 : le mainteneur génère lui-même dans l'application web de Meshy
(l'agent lui écrit chaque consigne et ses réglages), sa formule est Pro, et l'abeille est
ronde et dodue. Rien n'a encore été généré.

Dans l'ordre :

1. écrire pour le mainteneur le premier essai (section 3 de la conception) : la consigne de
   l'abeille et les trois réglages à lancer ;
2. lui redemander la date exacte de fin de l'abonnement et ses crédits restants ;
3. reprendre les autres questions de la section 5 de la conception, une à la fois.

Ensuite : écrire le plan des explorations E1 à E5, E7 et E8, puis définir les règles du jeu.

## Questions ouvertes

1. La date exacte de fin de l'abonnement Meshy et les crédits restants (la formule est
   Pro).
2. Le téléphone le plus ancien qui doit faire tourner le jeu : il fixe le niveau de détail
   et dit si le rendu WebGPU est la base ou un bonus.
3. Tout ce que le document d'orientations renvoie à l'étape des règles (section 9) :
   actions du joueur, stats, accessoires et déblocages, arrivée et saison de la lavande,
   vitesse minimale par vent de face, définition de la nuit.
4. L'hébergement du serveur officiel.

## Méthode suivie jusqu'ici

- Le travail passe toujours par des sous-agents ou par des tickets Escouade (consigne du
  mainteneur du 2026-12-26).
- Conception par questions successives, une à la fois, chacune avec ses options et une
  recommandation. Les réponses sont inscrites dans le document d'orientations.
- Le document a été relu par un agent tiers jouant le constructeur, puis validé par le
  mainteneur sur une page de revue où il coche ses réponses.
- Étape suivante prévue par cette méthode : écrire un plan d'exécution pour les
  explorations, avant toute ligne de code.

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

- Elles volent entre 10 et 40 °C environ, au mieux entre 20 et 30 °C.
- La pluie et un vent au-delà de 24 km/h (15 mph) les arrêtent.
- Elles butinent à environ 3 km de la ruche, parfois deux à trois fois plus loin.
- La vitesse de croisière de 25 km/h est un chiffre courant qui n'a pas été confirmé par
  une source : c'est l'objet de l'exploration E5.

Sources :

- https://link.springer.com/10.1007/s00484-024-02824-0
- https://extension.umaine.edu/ipm/?p=15134
- https://en.wikipedia.org/wiki/Forage_(honey_bee)

### Les distances et les durées

Distances en ligne droite jusqu'à Valensole (43,84° N, 5,98° E), calculées à la main à
partir des coordonnées : Lyon 232 km, Bordeaux 535 km, Strasbourg 543 km, Paris 624 km,
Lille 787 km, Brest 953 km. Lyon est presque exactement sur la droite Paris–Valensole
(Paris–Lyon 392 km + Lyon–Valensole 232 km). Un tracé qui suit les vallées sera plus long.

Un vrai hyperloop à 1 000 km/h ferait Paris–Valensole en 40 minutes : c'est pourquoi le
tube du jeu sert à abriter et à guider l'abeille, pas à aller vite.

### Les données géographiques

- L'IGN publie le relief de la France (RGE ALTI au pas de 1 m et 5 m, MNT LiDAR HD) et ses
  autres référentiels (BD TOPO, BD ORTHO) sous Licence Ouverte. Les mises à jour du RGE ALTI
  sont arrêtées depuis 2024, en attendant le référentiel issu du LiDAR HD. Certaines zones
  du LiDAR HD sont restreintes.
- Non vérifié : les conditions exactes d'accès à la BD ORTHO, et la source à retenir pour
  l'occupation du sol. C'est l'objet de l'exploration E2.

Sources :

- https://www.data.gouv.fr/datasets/rge-alti
- https://www.data.gouv.fr/datasets/mnt-lidar-hd

Écarté : les tuiles 3D photoréalistes de Google, affichables dans three.js avec
3DTilesRendererJS (https://github.com/NASA-AMMOS/3DTilesRendererJS), parce que le jeu est
stylisé et qu'elles imposent une clé d'API.

### La météo

Open-Meteo est la piste retenue (gratuit et sans clé, de mémoire). Ses conditions d'usage,
ses limites et son historique n'ont pas été vérifiés : c'est l'objet de l'exploration E4.

### Meshy

- Les modèles créés sous abonnement payant restent téléchargeables après la fin de
  l'abonnement.
- Les modèles générés par l'API sont effacés des serveurs au bout de 3 jours : il faut en
  garder une copie locale.
- Meshy ne squelette que les humanoïdes et les animaux à quatre pattes : les ailes de
  l'abeille seront animées par le code, pas par Meshy.
- Le détail de ce que dit la documentation (réglages, crédits, licence) est dans la
  conception de l'exploration E6.
- Non vérifié : le poids des modèles sur téléphone, leur accord avec le style à facettes,
  le droit de republier sous CC BY 4.0 un modèle généré sous formule payante.

Sources :

- https://docs.meshy.ai/api/asset-retention
- https://help.meshy.ai/en/articles/9991951-how-to-cancel-my-subscription

### La référence visuelle « Weatherglass »

Adresse : https://claude.ai/artifact/3bhygX763cPdpcHQYmfrPk

Seul son code a été lu, pas son rendu à l'écran. C'est une page three.js de 1,5 Mo. On y
trouve : ombrage à facettes (`flatShading`), couleurs portées par les sommets
(`vertexColors`), objets répétés par `InstancedMesh`, matériaux à shaders pilotés par le
temps et le vent (`uTime`, `uWind`), brouillard exponentiel (`FogExp2`), et une météo
simulée complète : vent, nuages et leurs ombres, pluie, neige qui s'accumule, rivière qui
gèle, arc-en-ciel. Le mainteneur y a relevé ce qu'il veut retrouver : déplacer les objets
au doigt, les oiseaux, les rivières.

### Les deux vidéos sur le vocabulaire de rendu

Le mainteneur a apporté deux vidéos dont la leçon est devenue une règle du dépôt : nommer
la technique précise plutôt qu'un adjectif. Seuls les textes affichés à l'écran ont été
lus, pas la voix. Leurs 23 mots sont classés en section 7.1 du document d'orientations.

### Le nom

« hyperbzz » a été choisi par le mainteneur. Écartés : « o-bee-ssee » (gardé comme nom d'un
voyage), « beeline » (plus de 100 dépôts GitHub au nom proche, plusieurs marques),
« apiloop » (se lit « API loop »).
