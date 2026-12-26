# Passation

État au 2026-12-26. Ce document transmet ce que la conception a appris et qui ne figure
pas dans le document d'orientations. Tiens-le à jour quand l'état du projet change.

## Où on en est

| Étape | État |
|---|---|
| 1. Grandes orientations | Faites, validées par le mainteneur le 2026-12-26 |
| 2. Dépôt public et cadre de contribution | Faits |
| 3. Explorations E1 à E8 | E6 en cours, en premier : conception en brouillon, premier essai fait (4 images, 5 modèles), images rejetées par le mainteneur, essais d'abeille arrêtés. Aucun plan pour les autres |
| 4. Règles du jeu | À faire |
| 5. Première tranche jouable près de Valensole | À faire |
| 6. Extensions | À faire |
| 7. Mode combat, après l'exploration E9 | Ajouté au plan le 2026-12-26 ; ses propositions restent à valider |
| 8. Mode bêta semi-réaliste | À faire |

Aucun code n'existe. Le dépôt contient les orientations, la présentation, les licences et
le cadre de contribution. 13 skills three.js sont installés dans `.claude/skills/`, non
commités (question 3 plus bas).

## Prochaine action

Reprendre avec le mainteneur la direction visuelle de l'abeille. Il a vu les 4 premières
images le 2026-12-26, les a rejetées (il les trouve laides) et a demandé d'arrêter les
essais d'abeille : **aucune génération avant sa réponse**. L'abeille « ronde et dodue »
reste sa décision du matin, mais ce rendu ne lui plaît pas.

L'exploration E6 passe toujours en premier : l'abeille et ses accessoires doivent être
générés et téléchargés tant que l'abonnement Meshy est actif. Sa conception est en brouillon
dans `docs/superpowers/specs/2026-12-26-e6-meshy-design.md`, sur la branche
`feat/e6-meshy` ; le journal du premier essai est en section 7.

Dans l'ordre :

1. la direction visuelle de l'abeille ;
2. les autres questions de la section 5 de la conception, une à la fois.

Ne redemande pas la date de fin de l'abonnement : il est actif, et le mainteneur a demandé
le 2026-12-26 de ne plus poser cette question.

Ensuite : écrire le plan des explorations E1 à E5, E7 et E8, puis définir les règles du jeu.

## Questions ouvertes

1. La direction visuelle de l'abeille.
2. Les autres questions d'E6, détaillées en section 5 de sa conception : licence des modèles
   (CC BY 4.0 ou CC0), refus de l'entraînement de Meshy, accessoires de départ, rangement
   des modèles.
3. Les skills three.js, demandés par le mainteneur : le fichier de licence de l'un d'eux
   (vitrine) contient le nom de son auteur, que la licence MIT oblige à garder alors que le
   dépôt interdit tout nom de personne. À trancher avant de les commiter ; recommandation
   de l'agent : l'admettre comme exception.
4. Le téléphone le plus ancien qui doit faire tourner le jeu : il fixe le niveau de détail
   et dit si le rendu WebGPU est la base ou un bonus.
5. Tout ce que le document d'orientations renvoie à l'étape des règles (section 9) :
   actions du joueur, stats, accessoires et déblocages, arrivée et saison de la lavande,
   vitesse minimale par vent de face, définition de la nuit.
6. L'hébergement du serveur officiel.
7. Le mode combat : contre qui se bat-on ? Trois options et une recommandation en
   section 6.7 du document d'orientations. Son armure est à générer avec Meshy tant que
   l'abonnement est actif.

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

- L'agent génère par le serveur MCP distant de Meshy (`https://mcp.meshy.ai/mcp`), que le
  mainteneur a fait installer et a connecté (que l'agent génère est l'interprétation de
  l'agent, à corriger si besoin). Il est inscrit dans la configuration privée de Claude
  Code, hors du dépôt : un autre agent devra le reconnecter (OAuth).
- Les crédits ne limitent plus les essais : 3 600 lus le 2026-12-26, dont 106 dépensés
  depuis.
- Les ailes de l'abeille seront animées par le code : Meshy ne squelette que les humanoïdes
  et les animaux à quatre pattes.
- « Smart Topology » respecte le nombre de faces demandé, mais un GLB brut pèse plus de
  4 Mo, dont au moins 97 % de texture : il faut le réduire avant de le charger sur
  téléphone.
- Les conditions de Meshy permettent de republier sous CC BY 4.0 un modèle généré sous
  formule payante. La valeur de cette licence sur un modèle peu retravaillé est incertaine.
- Non vérifié : l'accord des modèles de Meshy avec le style à facettes, leur fluidité sur
  téléphone, l'accroche des accessoires.

Le détail, les tarifs, le journal et les sources sont dans la conception de l'exploration
E6.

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
