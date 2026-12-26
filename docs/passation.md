# Passation

État au 2026-12-26. Ce document transmet ce que la conception a appris et qui ne figure
pas dans le document d'orientations. Tiens-le à jour quand l'état du projet change.

## Où on en est

| Étape | État |
|---|---|
| 1. Grandes orientations | Faites, validées par OshOEz le 2026-12-26 |
| 2. Dépôt public et cadre de contribution | Faits |
| 3. Explorations E1 à E8 | E2, E3, E4, E5 et E8 terminées, recommandations à valider. E1 construite, mesure sur téléphone à faire. E6 : essais faits, choix d'OshOEz attendus. E7 bloquée |
| 4. Règles du jeu | À faire |
| 5. Première tranche jouable près de Valensole | À faire |
| 6. Extensions | À faire |
| 7. Mode combat, après l'exploration E9 | Ajouté au plan le 2026-12-26 ; ses propositions restent à valider. E9 non lancée, comme prévu |
| 8. Mode bêta semi-réaliste | À faire |

L'état de chaque exploration et le lien vers son résultat sont dans le tableau de la section 8
du [document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md).

Le jeu lui-même n'a pas encore de code. Le dossier `explorations/` contient cinq essais
jetables, tous terminés sur ordinateur. Les pages sont privées, visibles d'OshOEz seul.

| Essai | Page |
|---|---|
| [Rendu E1](../explorations/e1-rendu/README.md) | https://claude.ai/artifact/2q8HxWF772Y9SZrXdckgeq |
| [Tronçon E3](../explorations/e3-troncon/README.md) | Aucune |
| [Squelette E6](../explorations/e6-squelette/README.md) | https://claude.ai/artifact/FnBfiPL2p3RWcGsJLgb6uB |
| [Atelier des abeilles E6](../explorations/e6-atelier/README.md) : modèles allégés, ailes, accessoires | https://claude.ai/artifact/N9s6hmQsnb3HbYgFjYCmHW |
| [Assemblage](../explorations/assemblage/README.md) : l'abeille au-dessus du vrai Valensole ([résultat](explorations/assemblage-valensole.md)) | https://claude.ai/artifact/7wz3MWPuwsL2TAHBr77BVP |

### Où est le travail

- Tout est sur la branche locale `feat/e6-meshy`, en commits séparés par sujet. **Rien n'est
  poussé, aucune PR n'est ouverte.**
- Les fichiers `.glb` et les dossiers `bruts/` ne sont pas dans git (choix de l'agent), en
  attendant qu'OshOEz tranche la licence des modèles et leur rangement (questions 6 et 7).
- Le squelette de Meshy, et tout fichier qui en dérive, ne doit **jamais** entrer dans le dépôt.
- 13 skills three.js sont installés dans `.claude/skills/`, non commités (question 9).

## Prochaine action

**OshOEz ouvre la [galerie de la nuit](https://claude.ai/artifact/RQBQZJBaQQ6B9fLokbqv2S)**,
tout en images. Puis :

1. il répond sur la
   [page de décisions du matin](https://claude.ai/artifact/QFzsDLrVGoM2M7pCNdobqe), 11 questions
   à cocher ;
2. il lance le banc de mesure E1 sur son téléphone, 3 minutes, sur la
   [page de l'essai](https://claude.ai/artifact/2q8HxWF772Y9SZrXdckgeq). Le mode d'emploi est au
   début du [document E1](explorations/e1-rendu.md). La question E1 reste ouverte tant que cette
   mesure manque.

Ensuite, pour l'agent :

1. inscrire les réponses cochées par OshOEz sur la page de décisions dans le document
   d'orientations, et y lever les notes « à revoir » ;
2. reprendre les générations Meshy selon les réponses 1 à 5, tant que l'abonnement est actif ;
3. définir les règles du jeu avec OshOEz, une question à la fois.

Ne redemande pas la date de fin de l'abonnement : il est actif, et OshOEz a demandé le
2026-12-26 de ne plus poser cette question.

## Questions ouvertes pour OshOEz

Rangées par ce qu'elles bloquent, le plus urgent d'abord. Les recommandations sont des choix
de l'agent. Le détail est dans le document cité, pas ici.

### Elles bloquent les générations Meshy

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 1 | L'abeille et ses objets : jouet lisse ou facettes ? | Garder l'athlète lisse ; la regarder surtout de dos, au-dessus du bourg | [Assemblage](explorations/assemblage-valensole.md), section 6 ; [conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md), section 8 |
| 2 | Laquelle des quatre abeilles finalistes ? La choisir confirme la silhouette debout, à la place de l'abeille ronde | L'athlète, en style « jouet de créateur » : la seule propre de dos | Conception E6, sections 7 et 8 |
| 3 | Garde-t-on le squelette maison ? Et comment dort l'abeille ? | Oui, et imposer Meshy T3 à l'abeille choisie. [Page privée de l'essai](https://claude.ai/artifact/FnBfiPL2p3RWcGsJLgb6uB) | [Squelette](explorations/e6-squelette.md), section 10 |
| 4 | Lancer les 20 accessoires de départ (400 à 460 crédits) ? Avec quelle liste et quels noms ? | Oui, après la question 1 ; noms sans marque ; vêtements souples peints sur le corps | [Catalogue](explorations/e6-accessoires.md), section 7 |
| 5 | Générer dès maintenant les 38 modèles du combat (environ 760 crédits) ? Et contre qui se bat-on ? | Oui, après la question 1 ; l'ordinateur d'abord, puis l'abeille d'un ami | Conception E6, section 8 ; orientations, section 6.7 |

### Elles bloquent le partage du travail et E7

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 6 | Licence des modèles générés : CC BY 4.0 ou CC0 ? Et refuse-t-on l'entraînement de Meshy sur ses contenus ? | Aucune n'est écrite. La règle actuelle du dépôt est la CC BY 4.0 | Conception E6, section 5 |
| 7 | Où ranger les modèles 3D ? | Aucune n'est écrite ; hors de git en attendant | Conception E6, section 5 |
| 8 | L'agent peut-il lire par le web la page de référence « Weatherglass » ? Le serveur d'artefacts répond « not found », E7 n'a donc pas été menée | Oui : sans cela, E7 reste bloquée | Plus bas, « La référence visuelle » |
| 9 | La licence d'un skill three.js (vitrine) contient le nom de son auteur, que la MIT oblige à garder et que le dépôt interdit. L'accepte-t-on ? | Oui, comme exception | Conception E6, section 5 |
| 10 | Les bibliographies des recherches citent des noms d'auteurs, que la règle « aucun nom de personne » interdit. Les accepte-t-on ? | Oui, comme le nom dans la licence MIT du skill (question 9) | [E5](explorations/e5-vitesse-abeille.md), sources |

À régler aussi avant le premier push, sans question : `AGENTS.md` demande une commande de CI
unique, lancée par `.githooks/pre-push`, « dès le premier code ». Les essais sont du code et
cette commande n'existe pas encore.

### Elles bloquent les règles et la première tranche

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 11 | Quel est le téléphone le plus ancien qui doit faire tourner le jeu ? Il fixe le niveau de détail et dit si WebGPU est la base ou un bonus | Répondre après le banc E1 | [E1](explorations/e1-rendu.md) |
| 12 | Quelle règle de vent, et quelle vitesse minimale ? **Les deux documents se contredisent** : E5 ne compte que la moitié du vent, entre 10 et 40 km/h ; E4 garde l'addition simple, avec un plancher de 5 km/h | Celle d'E5, plus proche de ce que font les abeilles ; son coefficient ne vient d'aucune mesure | [E5](explorations/e5-vitesse-abeille.md), section 9 ; [E4](explorations/e4-meteo.md), section 8 |
| 13 | En juin, Lyon → Valensole tient dans une journée : ajoute-t-on des haltes ? Et dit-on au joueur que l'endurance est inventée ? | Garder 25 km/h, ajouter de courtes haltes de nectar ; oui, dans une fiche « vrai ou faux » | E5, section 12 |
| 14 | La nuit commence-t-elle au coucher du soleil ? | Oui, avec le crépuscule civil comme transition | E4, section 6 |
| 15 | Le jeu restera-t-il sans publicité ni abonnement ? L'accès gratuit à la météo en dépend | Oui ; les dons restent permis | E4, section 13 |
| 16 | La forme du tronçon : 2 km de large, arbres des bois plantés par le moteur, arbres isolés tirés du LiDAR plutôt que de la carte CoSIA ? | Oui aux trois ; là où le LiDAR manque, il faudra une autre source | [E3](explorations/e3-poids-troncon.md), section 9 |
| 17 | La vraie lavande, au plus 14 % du sol autour de Valensole, ou davantage ? Et cite-t-on l'ASP à côté de l'IGN ? | La vraie, puis des ajouts en atelier ; oui, sans quoi pas de lavande fiable | [E2](explorations/e2-donnees-ign.md), section 11 |
| 18 | Au bord du tronçon : un relief nu au-delà, ou un brouillard plus proche qui le cache ? | Ni l'un ni l'autre : charger les tronçons voisins, ce que le jeu fera de toute façon | Assemblage, section 10 |
| 19 | Les rangs de lavande : l'axe deviné par le moteur suffit-il, ou veut-on le vrai, mesuré sur la photo aérienne ? | Le vrai : il se calcule une fois, à la fabrique | Assemblage, section 10 |

Restent aussi les autres points que la section 9 des orientations renvoie à l'étape des
règles : actions du joueur, stats, déblocages, arrivée et saison de la lavande.

### Elles attendent les extensions

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 20 | Que voit un inconnu du départ d'une abeille ? | Le département seulement, avec cinq garde-fous | [E8](explorations/e8-commune-du-joueur.md), section 6 |
| 21 | Un joueur d'outre-mer ou de l'étranger part-il d'un village de métropole choisi ? | Oui | E8, section 11 |
| 22 | Les abeilles du Sud-Est, qui rejoignent la ligne à Valensole même, restent-elles invisibles des inconnus ? | Oui pour l'instant | E8, section 11 |
| 23 | Où héberger le serveur officiel ? | Aucune ; E4 met en garde contre une adresse IP partagée | E4, section 3.1 |

## Ce que les résultats remettent en cause

Aucune décision n'a été changée. Le document d'orientations porte une note à côté des cinq
premiers points :

1. **Le vent** : ajouter ou retirer 15 km/h exagère son effet, l'abeille compense (E5).
2. **La durée de « plusieurs jours »** : en juin, Lyon → Valensole tient dans une journée et
   Paris → Valensole ne compte qu'une nuit (E5).
3. **L'abeille ronde** : OshOEz a rejeté ce rendu, les finalistes sont debout (E6).
4. **Cacher le tracé du raccordement ne suffit pas** : le point de jonction et la distance
   parcourue désignent une seule commune dans 89 % des cas (E8).
5. **« Tout vient de l'IGN »** : la lavande demande le registre parcellaire (ASP et IGN), les
   codes postaux viennent de La Poste. La licence reste la même, la Licence Ouverte (E2, E8).
6. **Le Rayleigh scattering, « à adopter »** : un brouillard à extinction par canal donne
   l'effet demandé en quelques instructions (E1).

Ajouts proposés au lexique 7.1, non reportés : partie « À ajouter au lexique » du
[document E1](explorations/e1-rendu.md), section 8 du
[squelette](explorations/e6-squelette.md) (techniques des poses), et section 2 de la
[conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md) (battement des ailes).

## Ce qui n'est pas vérifié

- **Rien n'a tourné sur un vrai téléphone** : ni le rendu, ni l'abeille, ni la
  géolocalisation. Tout a été vu dans un Chromium sans écran, en rendu logiciel.
- **L'affichage WebGPU direct à l'écran** fait tomber ce Chromium ; l'image a été relue
  hors écran.
- **Le tracé de la ligne** : tous les calculs supposent une ligne droite Paris → Lyon →
  Valensole.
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
- Étape suivante prévue par cette méthode : la conception des règles du jeu, puis un plan
  d'exécution pour la première tranche, avant tout code du jeu.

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
  Code, hors du dépôt : un autre agent devra le reconnecter (OAuth).
- Solde relu en fin de nuit, le 2026-12-26 : 3 175 crédits, après 369 dépensés dans la nuit.
  Relis-le avant chaque lot : un écart de 50 crédits n'est pas expliqué.
- OshOEz a rejeté les abeilles low poly rondes, puis demandé un rendu « stylé, plus sportif,
  plus mignon, pour tout type de joueurs ». Quatre finalistes sont en 3D, avec six accessoires
  pilotes et un frelon adversaire.
- Les ailes de l'abeille seront dessinées et animées par le code (choix de l'agent) : Meshy les
  rend opaques et n'a aucune animation de vol.
- Meshy squelette la silhouette debout, mais ce squelette lui appartient. Le squelette maison,
  comparé sur l'athlète, se déforme mieux dans l'ensemble et se republie.
- « Smart Topology » (T3) livre le corps en coquilles séparées, ce dont le squelette maison a
  besoin.
- Un GLB brut des essais pèse de 2,6 à 5,1 Mo, surtout de la texture. L'atelier le ramène à
  212 Ko pour l'athlète et à 35 à 74 Ko pour un accessoire, sans perdre de triangles. À environ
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

Seul son code a été lu, pendant la conception ; son rendu à l'écran n'a jamais été vu.
L'exploration E7, qui doit la regarder tourner, n'est pas menée (question 8). C'est une page
three.js de 1,5 Mo. On y trouve : ombrage à facettes (`flatShading`), couleurs portées par les sommets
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
