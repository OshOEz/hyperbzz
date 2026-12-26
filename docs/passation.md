# Passation

État au 2026-12-26. Ce document transmet ce que la conception a appris et qui ne figure
pas dans le document d'orientations. Tiens-le à jour quand l'état du projet change.

## Où on en est

| Étape | État |
|---|---|
| 1. Grandes orientations | Faites, validées par OshOEz le 2026-12-26 |
| 2. Dépôt public et cadre de contribution | Faits |
| 3. Explorations E1 à E8 | E2, E3, E4, E5, E7 et E8 terminées, recommandations à valider. E1 : l'essai tient 60 i/s sur l'iPhone d'OshOEz en WebGPU, même avec quatre fois les pixels de la page ; mesure par technique faite, seul le GTAO fait tomber la cadence ; appareil plus ancien, Android et repli WebGL2 à mesurer. E6 : choix d'OshOEz faits, 3D des 20 accessoires de départ et des 37 modèles du combat faite et validée ; deux armures de plus, « Méca » en 3D et « Exo » en images, attendent ses réponses |
| 4. Règles du jeu | À faire |
| 5. Première tranche jouable près de Valensole | À faire |
| 6. Extensions | À faire |
| 7. Mode combat, après l'exploration E9 | Ajouté au plan le 2026-12-26 ; ses propositions restent à valider. E9 non lancée, comme prévu. La 3D de ses modèles est faite et validée par OshOEz ; les armures Méca et Exo s'y ajoutent |
| 8. Mode bêta semi-réaliste | À faire, toujours en dernier. Un premier [essai jetable](explorations/beta-semi-realiste.md), demandé en avance par OshOEz le 2026-12-26, est construit et vérifié sur ordinateur ; il reste à le mesurer sur téléphone |

L'état de chaque exploration et le lien vers son résultat sont dans le tableau de la section 8
du [document d'orientations](superpowers/specs/2026-12-26-hyperbzz-orientations-design.md).

Le jeu lui-même n'a pas encore de code. Le dossier `explorations/` contient six essais jetables,
terminés sur ordinateur. Les pages sont privées, visibles d'OshOEz seul.

| Essai | Page |
|---|---|
| [Rendu E1](../explorations/e1-rendu/README.md) | https://claude.ai/artifact/2q8HxWF772Y9SZrXdckgeq |
| [Tronçon E3](../explorations/e3-troncon/README.md) | Aucune |
| [Squelette E6](../explorations/e6-squelette/README.md) | https://claude.ai/artifact/FnBfiPL2p3RWcGsJLgb6uB |
| [Atelier des abeilles E6](../explorations/e6-atelier/README.md) : modèles allégés, ailes, accessoires | https://claude.ai/artifact/N9s6hmQsnb3HbYgFjYCmHW |
| [Assemblage](../explorations/assemblage/README.md) : l'abeille au-dessus du vrai Valensole ([résultat](explorations/assemblage-valensole.md)) | https://claude.ai/artifact/7wz3MWPuwsL2TAHBr77BVP |
| [Bêta semi-réaliste](../explorations/beta-semi-realiste/README.md) : le même kilomètre, à facettes ou semi-réaliste ([résultat](explorations/beta-semi-realiste.md)) | https://claude.ai/artifact/MA5SH4FCeL5AZ3e2XYse2e (créée le 2026-12-26, jamais ouverte sur téléphone) |

### Où est le travail

- La [PR #3](https://github.com/OshOEz/hyperbzz/pull/3) est fusionnée dans `dev` depuis le
  2026-12-26 (`a00dfa2`). La suite reste sur la branche `feat/e6-meshy` (choix de l'agent), en commits
  séparés par sujet, avec une nouvelle PR vers `dev`. Rien ne va sur `main`.
- La 3D du lot 1 et celle du combat sont finies : 57 modèles allégés dans l'atelier E6, avec leur
  texture seule, plus les deux du pack aux couleurs de Nobori Partners, décidé par OshOEz. Rien n'a
  été essayé en mouvement, ni en WebGPU, ni sur téléphone.
- Le banc E1 est corrigé et publié : sa mesure par technique va au bout sur l'iPhone d'OshOEz.
- Le premier essai semi-réaliste est dans `explorations/beta-semi-realiste/`. Il montre le même
  tronçon de Valensole, sans donnée ajoutée au tronçon, en facettes ou en semi-réaliste, par un
  bouton. Le style du jeu reste celui décidé : à facettes. Le lancer avant son tour est la décision
  d'OshOEz ; son contenu (techniques, variante avec l'orthophotographie de l'IGN) est un choix de
  l'agent. Le coût est dans les pixels, pas dans les triangles : seul le téléphone dira s'il passe.
- L'armure Méca, en 3D, et les images de l'armure Exo sont encore hors du dépôt, dans
  `explorations/e6-atelier/bruts/meca/` et `bruts/exo/` : elles n'existent que sur cette machine.
- Les modèles allégés entrent dans le dépôt, sous CC BY 4.0. Les dossiers `bruts/` restent dehors.
- Le squelette de Meshy, et tout fichier qui en dérive, ne doit **jamais** entrer dans le dépôt.
- 13 skills three.js sont installés dans `.claude/skills/`. Ils restent hors du dépôt.

## Décisions du 2026-12-26 (matin)

OshOEz a répondu aux 11 questions de la
[page de décisions](https://claude.ai/artifact/QFzsDLrVGoM2M7pCNdobqe) ; les images de la nuit restent dans la
[galerie](https://claude.ai/artifact/RQBQZJBaQQ6B9fLokbqv2S). Ses réponses sont dans le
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
   preuve d'appartenance à concevoir : rien n'est construit.
4. Une sixième armure, « full méca », sur le concept A1, agrandie pour rester élancée. L'agent en a fait
   un robot entier qui remplace l'abeille (choix de l'agent). Les six pièces grises du premier essai
   sont abandonnées.
5. Une septième armure, « Exo », volante, à propulseurs, sur le concept E1.

Règle pour les deux : un design original, qui ne reprend ni le dessin, ni les couleurs, ni le nom
d'une œuvre existante.

## Prochaine action

**OshOEz ouvre l'essai semi-réaliste sur son téléphone** : sur la
[page de l'essai](https://claude.ai/artifact/MA5SH4FCeL5AZ3e2XYse2e), « Mesures », puis « Comparer »,
sans toucher l'écran pendant 1 minute environ, puis « Copier les mesures ».

La mesure par technique du banc E1 est faite sur son iPhone : 60 i/s à 6 Mpx, sauf avec le GTAO. Si
possible, la refaire sur un téléphone Android ou plus ancien, avec la
[page E1](https://claude.ai/artifact/2q8HxWF772Y9SZrXdckgeq). Le détail est dans le
[document E1](explorations/e1-rendu.md).

**Ensuite, deux réponses sur les armures**, une à la fois. Le détail est en section 7 de la
[conception E6](superpowers/specs/2026-12-26-e6-meshy-design.md) :

1. la taille du robot Méca, 1,3, 1,5 ou 1,8 fois l'abeille (l'agent recommande 1,5) ;
2. son oui ou non à la 3D des six pièces de l'armure Exo, environ 90 crédits.

Pour l'agent :

1. une fois la taille choisie, corriger les défauts connus du robot Méca et le faire entrer au dépôt,
   avec la copie modifiée de `squeletter.mjs` ;
2. recueillir l'avis d'OshOEz sur l'essai semi-réaliste et ses mesures sur téléphone (« Mesures »,
   puis « Comparer ») ; l'exploration E7 a montré que la référence est elle-même semi-réaliste ;
3. essayer les accessoires et une armure sur l'abeille en mouvement ;
4. définir les règles du jeu avec OshOEz, une question à la fois.

Ne redemande pas la date de fin de l'abonnement : il est actif, et OshOEz a demandé le
2026-12-26 de ne plus poser cette question.

## Questions ouvertes pour OshOEz

Rangées par ce qu'elles bloquent, le plus urgent d'abord. Les recommandations sont des choix
de l'agent. Le détail est dans le document cité, pas ici.

### Elles bloquent les règles et la première tranche

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 1 | Quel est le téléphone le plus ancien qui doit faire tourner le jeu ? Il fixe le niveau de détail et dit si WebGPU est la base ou un bonus | Le banc E1 passe sur un iPhone récent ; mesurer un appareil plus ancien avant de répondre | [E1](explorations/e1-rendu.md) |
| 2 | En juin, Lyon → Valensole tient dans une journée : ajoute-t-on des haltes ? Et dit-on au joueur que l'endurance est inventée ? | Garder 25 km/h, ajouter de courtes haltes de nectar ; oui, dans une fiche « vrai ou faux » | [E5](explorations/e5-vitesse-abeille.md), section 12 |
| 3 | La nuit commence-t-elle au coucher du soleil ? | Oui, avec le crépuscule civil comme transition | [E4](explorations/e4-meteo.md), section 6 |
| 4 | Le jeu restera-t-il sans publicité ni abonnement ? L'accès gratuit à la météo en dépend | Oui ; les dons restent permis | E4, section 13 |
| 5 | La forme du tronçon : 2 km de large, arbres des bois plantés par le moteur, arbres isolés tirés du LiDAR plutôt que de la carte CoSIA ? | Oui aux trois ; là où le LiDAR manque, il faudra une autre source | [E3](explorations/e3-poids-troncon.md), section 9 |
| 6 | La vraie lavande, au plus 14 % du sol autour de Valensole, ou davantage ? Et cite-t-on l'ASP à côté de l'IGN ? | La vraie, puis des ajouts en atelier ; oui, sans quoi pas de lavande fiable | [E2](explorations/e2-donnees-ign.md), section 11 |
| 7 | Au bord du tronçon : un relief nu au-delà, ou un brouillard plus proche qui le cache ? | Ni l'un ni l'autre : charger les tronçons voisins, ce que le jeu fera de toute façon | [Assemblage](explorations/assemblage-valensole.md), section 10 |
| 8 | Les rangs de lavande : l'axe deviné par le moteur suffit-il, ou veut-on le vrai, mesuré sur la photo aérienne ? | Le vrai : il se calcule une fois, à la fabrique | Assemblage, section 10 |
| 9 | Comment dort l'abeille : assise tête baissée, ou avec de vraies paupières ? | Aucune n'est écrite. [Page privée de l'essai](https://claude.ai/artifact/FnBfiPL2p3RWcGsJLgb6uB) | [Squelette](explorations/e6-squelette.md), section 10 |
| 10 | Les accessoires : des noms sans marque (« Ordi-ruche », « Bourdons »), et les vêtements souples peints sur le corps ? | Oui aux deux | [Catalogue](explorations/e6-accessoires.md), section 7 |
| 11 | La référence « Weatherglass » est semi-réaliste : garde-t-on les facettes ? | Oui ; on lui prend le mouvement, l'eau et le toucher | [E7](explorations/e7-reference.md), section 8 |
| 12 | Que fait le doigt sur un arbre : le plier sur place, le déplacer, ou les deux ? | Les deux : un geste rapide le plie, un appui maintenu le soulève | E7, section 8 |
| 13 | Peut-on pousser et presser les nuages, alors que la météo est réelle ? | Oui, comme un jeu : quelques secondes, sans effet sur l'abeille | E7, section 8 |
| 14 | Les oiseaux accompagnent-ils l'abeille ? | Par moments | E7, section 8 |
| 15 | Les dix captures de la référence peuvent-elles entrer dans le dépôt public ? | Non, sa licence est inconnue ; Git les ignore | E7, section 8 |
| 22 | Le GTAO (ombres douces dans les creux) reste-t-il éteint par défaut sur téléphone ? Il fait passer l'iPhone de 60 à 34 i/s à 6 Mpx | Oui ; l'alléger et le mesurer à nouveau si son effet manque | E1, quatrième relevé |

Restent aussi les autres points que la section 9 des orientations renvoie à l'étape des
règles : actions du joueur, stats, déblocages, arrivée et saison de la lavande.

### Elles attendent les extensions

| # | Question | Recommandation | Détail |
|---|---|---|---|
| 16 | Que voit un inconnu du départ d'une abeille ? | Le département seulement, avec cinq garde-fous | [E8](explorations/e8-commune-du-joueur.md), section 6 |
| 17 | Un joueur d'outre-mer ou de l'étranger part-il d'un village de métropole choisi ? | Oui | E8, section 11 |
| 18 | Les abeilles du Sud-Est, qui rejoignent la ligne à Valensole même, restent-elles invisibles des inconnus ? | Oui pour l'instant | E8, section 11 |
| 19 | Où héberger le serveur officiel ? | Aucune ; E4 met en garde contre une adresse IP partagée | E4, section 3.1 |
| 20 | Contre qui se bat-on, dans le mode combat ? | L'ordinateur d'abord, puis l'abeille d'un ami | Orientations, section 6.7 |
| 21 | Comment prouver qu'un joueur est membre de Nobori Partners, pour débloquer le pack, sans compte ni donnée personnelle ? | Aucune : à concevoir | Orientations, section 9 |

## Ce que les résultats remettent en cause

Le vent et l'abeille ronde sont tranchés depuis le 2026-12-26 au matin. Le reste ne l'est pas ;
le document d'orientations porte une note à côté des trois premiers points :

1. **La durée de « plusieurs jours »** : en juin, Lyon → Valensole tient dans une journée et
   Paris → Valensole ne compte qu'une nuit (E5).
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

- **Sur un vrai téléphone, seul l'essai E1 a été mesuré**, sur un iPhone récent en WebGPU, avec une
  seule mesure par technique, où l'écran cache le coût de tout sauf du GTAO. Ni Android, ni un appareil plus ancien, ni l'abeille, ni l'assemblage, ni
  l'essai semi-réaliste, ni la géolocalisation. Le reste a été vu dans un Chromium sans écran, en rendu logiciel.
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
- Dernier solde lu, le 2026-12-26 : 1 722 crédits, après les images de l'armure Exo. Il était de 3 175
  en fin de nuit, et les dépenses de la journée tombent juste. Relis-le avant chaque lot : un écart de 50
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
