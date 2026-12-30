# Les villages abeilles : conception (2026-12-27)

**État : approuvé par OshOEz le 2026-12-27, avec ses réponses de la section 10. Le lot 1, la route, est construit sur `feat/villages-abeilles`, pas
encore joué par OshOEz ; les lots 2 à 4 sont à faire.** Ce
document change la boucle de jeu décrite dans `2026-12-26-hyperbzz-regles-design.md` : là où les deux se contredisent, celui-ci
l'emporte (section 6).

Chaque ligne dit d'où elle vient : **OshOEz** (ses mots du 2026-12-27) ou **choix de l'agent** (une proposition, qu'il peut
corriger). Les choix de l'agent qu'il a validés depuis sont listés en section 10 : ils valent décision.

## 1. Pourquoi

OshOEz, le 2026-12-27 : « Je veux que l'utilisateur ait envie d'explorer un peu, de chercher des trucs dans les villages
abeilles », et « qu'il y ait une gestion de pas tout faire d'un coup mais choisir là où je m'arrête sur la route ». Il veut aussi
« pouvoir explorer des endroits stylés de France ».

Avant le lot 1, l'abeille volait seule tout le jour et se posait seule au coucher du soleil. Le joueur regardait ; il ne choisissait rien, et rien ne
l'invitait à fouiller. La jauge d'énergie existait, mais rien ne la faisait baisser dans le jeu en ligne.

## 2. Buts, hors du sujet, à éviter

**Buts**

1. Le joueur choisit sa prochaine halte, et ce choix lui coûte quelque chose : il ne peut pas tout voir en un voyage.
2. Chaque halte donne envie de fouiller : on y trouve des choses, on y risque quelque chose.
3. Le trajet entre deux haltes reste une attente contemplative : elle vole seule, en temps réel.
4. Les haltes montrent de vrais lieux de France.

**Hors du sujet** (ce document n'en décide pas) : le geste du combat (les trois modes de l'essai E9 attendent l'essai d'OshOEz), les
autres joueurs, les mini-jeux, le départ de la commune du joueur.

**À éviter**

- Un jeu de gestion : une seule jauge, une seule ressource à rapporter. Pas d'artisanat, pas de monnaie.
- Une défaite qui fait perdre ce qu'on a mis du temps à trouver : seule la nourriture portée se perd.
- Une abeille bloquée : elle peut toujours atteindre un village en se reposant.
- Un jeu qui récompense surtout celui qui se connecte vingt fois par jour (voir 5.2, le dosage).

## 3. La boucle

```text
   L'AUBERGE (sûre) — repos : l'énergie remonte à l'heure ; repas : elle remonte tout de suite
   ┌────────────────────────────────────────────────────────────────────────────┐
   │  sortir explorer                  ou                 ouvrir la carte       │
   └──────────┬───────────────────────────────────────────────────┬─────────────┘
              ▼                                                   ▼
   L'EXPLORATION, en vol libre, autour du village      LA CARTE : les villages que l'énergie
   ┌───────────────────────────────────────────┐       permet d'atteindre ──► on en choisit un
   │ des coffres ──► nourriture, tenues,       │                           │
   │                 armures rares             │                           ▼
   │ des hautes herbes ──► une rencontre       │       LE VOL — elle vole seule, 25 km/h + le vrai vent
   │     gagnée ──► butin                      │       l'énergie baisse au kilomètre
   │     perdue ──► la moitié de la            │                           │
   │                nourriture portée est perdue│                          ▼
   │ rentrer à l'auberge ──► la nourriture     │       le village suivant : la feuille d'étape,
   │                 est à l'abri, on la mange │       puis son auberge
   └───────────────────────────────────────────┘
```

## 4. Ce qu'OshOEz a décidé

| Décision | Ses mots ou sa réponse |
|---|---|
| L'énergie est le moteur du voyage | « L'objectif est de se baser sur la jauge d'énergie » |
| On choisit la prochaine halte parmi celles que l'énergie permet | « On propose que les prochains spots qui sont accessibles avec l'énergie, un peu comme des villes étapes mais des villages abeilles » |
| L'énergie se recharge au repos, à l'heure | « On recharge l'énergie la nuit (x/heure de repos) » |
| Un village a une auberge sûre | « une grande auberge safe où on peut dormir, manger » |
| Un village a une zone à explorer en vol libre | « une zone où on peut explorer et trouver des trucs (en vol libre) » ; le 2026-12-29 : « On va faire du vol libre dans tous les villages » |
| On y rencontre des méchants et on y trouve des ressources | « un peu comme des herbes hautes de Pokémon », « des coffres (ou similaire) » |
| Ce que donnent les coffres | « des skins, des choses qu'il mange ou des armures rares » |
| La nourriture se mange à l'auberge | « on doit retourner à l'auberge pour le manger » |
| Une rencontre perdue coûte la moitié de la nourriture | « on perd 50 % de la bouffe que l'on a récupérée » |
| L'attente du trajet est gardée | « On garde le fait de devoir attendre dans les déplacements qui est contemplatif, il faut bien doser » |
| Plus de sommeil automatique | « on enlève le fait que l'abeille s'endort de manière automatique la nuit » |
| Une carte de suivi sert aussi à choisir la destination | « une carte de suivi (mini map) qui est réutilisée dans le choix de la destination » |
| Autant de départs que l'énergie permet | Réponse « B » |
| La zone : le couloir pour tous les villages, un carré fabriqué exprès pour quelques hauts lieux | Réponse « C » |

## 5. Les règles

### 5.1 Les villages

- Un **village abeille** est un point fixe de la ligne : un nom, une position, une zone à explorer, une spécialité. Il est inventé ;
  le paysage autour de lui est le vrai (choix de l'agent).
- Il est posé sur un lieu qui vaut le détour : une confluence, un pont, un château, un relief, le bord d'une ville. La ligne
  Lyon → Valensole fait 318 km et connaît déjà 758 lieux (communes, eaux, reliefs, bâtiments) : on y choisit (choix de l'agent).
- **Un village tous les 15 à 25 km, une quinzaine sur la ligne** (choix de l'agent). L'agent propose la liste et les noms ;
  OshOEz la valide avant le lot 1.
- **Lyon est un village complet**, avec son auberge et sa zone. **Valensole reste le Terminus d'aujourd'hui** : pas d'auberge, pas
  d'énergie comptée, le plateau en vol libre comme avant (choix de l'agent).
- **On n'avance que vers Valensole** (choix de l'agent) : un village sauté est sauté pour cette abeille. Une sœur, au voyage
  suivant, pourra s'y arrêter. C'est ce qui donne du poids au choix, et une raison de refaire la ligne.
- Deux villages voisins sont toujours à moins d'une jauge pleine l'un de l'autre.

### 5.2 L'énergie et le dosage

Toutes les valeurs sont des choix de l'agent, à régler en jouant. Elles sont réunies en un seul endroit du code.

| Règle | Valeur proposée | Ce que cela donne |
|---|---|---|
| La jauge va de 0 à 100 | inchangé | |
| Voler coûte de l'énergie | 1 point par kilomètre | Jauge pleine : 100 km, soit 4 heures de vol sans vent, 4 à 6 villages à portée |
| Se reposer à l'auberge en rend | 10 points par heure | Vide à pleine en 10 heures : une nuit |
| Manger en rend tout de suite | 10 points par portion | Une bonne exploration fait repartir sans attendre |
| Explorer en coûte | 1 point par minute de vol libre | 20 minutes à fouiller coûtent 20 km de portée |
| Un coup reçu en rencontre en coûte | 3 points, 50 au plus par rencontre | inchangé (règles du 2026-12-26, 8.3) |

- **Le vent compte** : la portée affichée sur la carte est une distance ; la durée du vol, elle, dépend du vent, comme aujourd'hui.
- **Ce que le dosage donne** : sans manger, 100 km par nuit de repos, soit Lyon → Valensole en 3 à 4 jours pour qui passe une fois
  par jour. En mangeant bien, deux départs par jour. Le plafond tient à l'attente du vol, qui ne se raccourcit pas : c'est elle qui
  empêche celui qui revient sans cesse de traverser en une après-midi.
- **Jamais bloquée** : si la jauge ne suffit pas pour le village le plus proche, la carte dit dans combien de temps de repos il
  sera à portée.
- **À zéro en exploration, hors d'une rencontre**, elle rentre seule à l'auberge et garde ce qu'elle porte. **À zéro pendant une
  rencontre**, la rencontre est perdue (5.6).
- **Le repos se compte en continu**, à la minute, dès qu'elle est à l'auberge, page ouverte ou non, jusqu'à 100. Il ne court pas
  pendant qu'elle explore.
- **La jauge ne se remplit plus au Réveil** : le Réveil disparaît (5.7).

### 5.3 La carte

- La petite carte du paysage reste ce qu'elle est : le suivi du vol.
- **À l'auberge, la grande carte sert à choisir** : les villages à portée sont allumés et se touchent ; les autres sont grisés, avec
  ce qu'il manque d'énergie. Pour chaque village : son nom, le lieu, la distance, ce que le vol coûtera, sa durée avec le vent
  prévu, sa spécialité, et s'il a déjà été visité par une abeille de la ruchée.
- Choisir puis confirmer lance le vol. Un départ ne s'annule pas : elle vole jusqu'au village choisi.
- Chaque village est un vrai bouton, atteignable au clavier et nommé pour un lecteur d'écran.

### 5.4 L'auberge

- **Sûre** : aucune rencontre, rien ne s'y perd.
- **Dormir** : tant qu'elle y est, la jauge remonte, que le joueur soit là ou non. Qui revient après une nuit la trouve pleine.
- **Manger** : la nourriture rapportée se mange ici, et seulement ici. Chaque portion rend de l'énergie tout de suite. C'est
  l'avantage de manger : repartir plus tôt, ou plus loin (choix de l'agent).
- **La nourriture mise à l'abri suit l'abeille** : elle se mange dans n'importe quelle auberge, tout de suite ou plus tard (choix
  de l'agent).
- **La spécialité** (choix de l'agent, lot 2) : chaque village sert un plat à lui, offert une fois par abeille et par village. Son
  effet dure jusqu'à l'auberge suivante comprise, et un seul est actif à la fois : le vol coûte moins au kilomètre, ou le repos
  suivant va plus vite, ou le premier coup d'une rencontre est évité. Trois effets en tout, pas un par village. C'est une seconde
  raison de ne pas toujours viser le plus loin.
- **Le décor** : le chalet d'étape et sa terrasse, qui existent, deviennent l'auberge. La pose du café est gardée.
- **La feuille d'étape** paraît à chaque arrivée dans un village, et non plus chaque soir.

### 5.5 L'exploration

- En vol libre, à la main, avec les trois pilotages du plateau de Valensole.
- **La zone** (réponse « C ») :
  - partout : les carreaux du couloir déjà fabriqués autour du village, un rectangle de carreaux tous présents, environ 2 km de
    large sur 3 de long. Rien à refabriquer, sauf un carreau manquant ici ou là ;
  - pour quelques hauts lieux : un carré de 5 km fabriqué exprès, comme le plateau. Un par un, chacun choisi par OshOEz.
- Au bord de la zone, elle fait demi-tour, comme au plateau.
- **Les coffres** : alvéoles scellées, ruches abandonnées, pots oubliés (choix de l'agent pour la forme). On les voit en
  s'approchant ; on les ouvre en les touchant. Dedans, par ordre de fréquence : de la nourriture, une tenue, rarement une armure.
  Leur place est tirée par le serveur **une fois par abeille et par village** : un coffre ouvert ne revient pas, même en ressortant de
  l'auberge. Seule une sœur, au voyage suivant, retrouve des coffres pleins (choix de l'agent).
- **Combien** (choix de l'agent, à régler en jouant) : 4 à 6 coffres par village, environ 4 portions à rapporter en tout. Fouiller
  20 minutes coûte 20 points et en rapporte environ 40 : explorer est rentable, sans dispenser du repos.
- **Quand il n'y a plus de tenue à trouver** (seules 5 des 200 tenues du catalogue se trouvent aujourd'hui : les autres n'ont pas
  de modèle ou sont données d'office), le coffre donne de la nourriture. **Pas d'armure dans les coffres avant le lot 3.**
- **Page fermée ou réseau coupé pendant l'exploration** (choix de l'agent) : elle rentre à l'auberge avec ce qu'elle porte ;
  l'énergie est décomptée jusqu'au dernier signal reçu. Si une rencontre était engagée, elle est perdue.
- **La nourriture portée** n'est acquise qu'une fois rentrée à l'auberge.
- **Les tenues et les armures** trouvées sont acquises tout de suite et ne se perdent jamais (choix de l'agent).
- L'exploration n'est possible que si le joueur est là : rien ne s'y passe en son absence.

### 5.6 Les rencontres

- **Les hautes herbes** : des milieux de la zone, visibles, où une rencontre peut se déclencher quand on les traverse : prairies
  hautes, lisières, roselières (choix de l'agent). Les coffres les plus riches sont dedans ou derrière.
- **Gagnée** : un butin. **Perdue** : la moitié de la nourriture portée est perdue (OshOEz), arrondie à l'avantage du joueur.
- **Fuir** est possible avant le premier coup, sans rien perdre (choix de l'agent).
- Les armures suivent la météo du village, comme les règles du 2026-12-26 (9.3) le disaient du chemin. La Reine et
  l'Entraînement ne changent pas (choix de l'agent).
- Le geste du combat est celui que l'essai E9 retiendra. Tant qu'OshOEz n'a pas choisi, ce lot n'est pas construit (section 8).
- **Plus d'embuscade pendant le vol** entre deux villages (choix de l'agent) : le trajet est fait pour regarder. Les objets au bord
  du chemin restent.

### 5.7 La nuit, le matin, l'absence

- **Elle ne s'endort plus seule.** Elle vole de nuit si le joueur l'a fait partir (choix de l'agent). Le ciel et les fenêtres
  allumées existent ; le crépuscule et les lucioles restent à faire.
- **Explorer de nuit** est permis (choix de l'agent). Variante non retenue pour l'instant : des rencontres plus dures et des coffres
  plus riches la nuit.
- **Le Réveil du matin disparaît** : il n'y a plus de rendez-vous imposé. Le bulletin du jour s'ouvre à l'auberge, avant un départ.
- **Le café du matin** (OshOEz : « garder un petit bonus pour le premier départ du matin ») : le premier départ après le lever du
  soleil, une fois par jour, offre le café, soit 10 points d'énergie (valeur : choix de l'agent). Il ne dépasse pas 100.
- **Absent** : en vol, elle continue jusqu'au village choisi ; arrivée, elle entre à l'auberge et se repose. Trois jours d'absence
  ne coûtent rien.
- **Valensole** ne change pas : le Terminus, la Sortie, le vol libre au plateau, le Rucher. Le plateau est le premier haut lieu.

## 6. Ce qui change dans les règles du 2026-12-26

| Règle d'aujourd'hui | Devient |
|---|---|
| « Elle vole sans toi » tout le jour | Elle vole sans toi d'un village au suivant |
| « Au coucher du soleil, elle se pose seule » | Elle se pose au village choisi, à toute heure |
| « Le matin, c'est toi qui la fais repartir » | Tu la fais repartir quand tu veux, si l'énergie suffit |
| « Aucune halte n'est ajoutée » (OshOEz, 7.1) | Les villages sont des haltes, choisies par le joueur |
| « Voler ne coûte pas d'énergie » (Agent, 8.3) | Voler coûte 1 point par kilomètre |
| « La jauge est pleine à chaque Réveil » (Agent, 8.3) | Elle remonte à l'heure de repos, et en mangeant |
| « À zéro, elle se couche en plein jour » (OshOEz, 8.3) | À zéro elle ne peut plus partir ni explorer : elle se repose à l'auberge |
| « Pas d'embuscade quand elle est posée » ; embuscades en vol (8.4) | Les rencontres sont dans les hautes herbes des villages |
| « On n'arrive jamais de nuit » (7.2) | On arrive à toute heure |
| La feuille d'étape chaque soir (6.4) | À chaque arrivée dans un village |
| La série de matins, les rappels (5.3, non construits) | À repenser : plus de matin imposé |
| Le Réveil, les « kilomètres perdus » à attendre, le pronostic, les états « attend » et « nuit » du panneau du mainteneur | Retirés, ou renommés « départ » et « arrivée » |
| Les cases « réveil » et « coucher » des Cinq moments (6.5) | Deviennent « départ » et « arrivée » |
| Les boosts « Veilleuse » et « Réveil d'avance » (11.4, non construits) | Abandonnés : ils n'ont plus d'objet |
| « Un objet trouvé au bord du chemin rend 10 points » | Inchangé |

## 7. Les façons de faire

**La zone à explorer**

| | Ce que c'est | Ce que cela coûte |
|---|---|---|
| A. Le couloir | Les carreaux déjà fabriqués autour du village | Rien à fabriquer. Étroit : le couloir fait environ 2 km de large |
| B. Un carré par village | 25 carreaux fabriqués exprès, comme le plateau | Une fabrication, un contrôle du budget et une relecture par village ; le référentiel publié pèse 85 Mo pour une limite de 100 |
| **C. Les deux** (retenu par OshOEz) | A partout, B pour quelques hauts lieux | La boucle se joue tout de suite ; les carrés viennent un par un |

**Les départs** : un seul le matin (A), autant que l'énergie permet (**B, retenu par OshOEz**), ou un le matin plus un second (C).
B donne le plus de jeu ; son risque, avantager celui qui revient sans cesse, est tenu par l'attente du vol (5.2).

**L'ordre de construction** (choix de l'agent) : par lots qui se jouent chacun, plutôt que tout d'un coup.

| Lot | Contenu | Se joue quand il est fini |
|---|---|---|
| 1. La route | Les villages de la ligne, l'énergie au kilomètre, le repos à l'heure, le choix sur la carte, l'auberge, la fin du sommeil automatique, la reprise des abeilles en voyage | On choisit ses haltes et on gère sa jauge |
| 2. Fouiller | Le vol libre dans le couloir de chaque village, les coffres, la nourriture, le repas | On explore et on rapporte |
| 3. Les rencontres | Les hautes herbes, la perte de la moitié de la nourriture, les armures dans les coffres | Après l'essai du combat par OshOEz |
| 4. Les hauts lieux | Un carré fabriqué par lieu choisi | Un par un |

Pourquoi pas tout d'un coup : le lot 1 touche la règle du vol, la base et une cinquantaine de tests ; le dosage ne se règle qu'en
jouant, et il vaut mieux le régler avant d'empiler le reste.

## 8. Contraintes

- **Le combat n'est pas dans le jeu.** Il vit dans l'essai E9, sous trois modes, et attend l'essai d'OshOEz. Le lot 3 en dépend.
- **Des abeilles sont en voyage en production.** La reprise doit donner à chacune un état valide, sans jamais la faire reculer : en
  vol, elle continue jusqu'au prochain village, et ce vol n'est pas compté ; posée, elle reste où elle est, et cet endroit vaut une
  auberge provisoire d'où elle choisit sa destination. Toutes reprennent avec une jauge pleine (choix de l'agent).
- **Les villages ne changent pas la ligne.** Ils vivent dans un fichier à part : changer la version de `ligne.json` empêche le
  serveur de démarrer tant qu'une abeille vole sur l'ancienne.
- **Le serveur décide.** L'énergie, la nourriture, le contenu des coffres et l'issue d'une rencontre sont tenus par le serveur. Le
  vol libre n'est pas envoyé au serveur aujourd'hui : il faut au moins lui dire le temps passé dehors et ce qui est ouvert.
- **Le poids du référentiel** : 85 Mo sur 100. Un carré de haut lieu pèse environ 2 Mo (estimation, non mesurée) : la place pour
  cinq hauts lieux environ, avant de devoir relever la limite.
- **Le budget du moteur** (450 000 triangles, 150 appels de dessin) vaut dans chaque zone, coffres et hautes herbes compris.
- **Les règles du dépôt** : aucun texte en dur, français et anglais ; données de l'IGN ; un village dit ce qu'il y a et où, jamais
  comment le dessiner.

## 9. Ce qui est laissé au constructeur

- Le format du fichier des villages et la façon de borner une zone faite de carreaux du couloir.
- Comment le serveur vérifie une exploration sans recevoir tout le vol.
- Le dessin des coffres, des hautes herbes et de l'auberge, dans le style du jeu, avec la technique nommée au lexique 7.1.
- Les tables de butin et les trois effets de spécialité.
- La forme de la feuille d'étape par village.

## 10. Les réponses d'OshOEz (2026-12-27, sur la page de revue)

| Question | Sa réponse |
|---|---|
| À quoi sert de manger ? | Manger rend de l'énergie tout de suite |
| Explorer coûte-t-il de l'énergie ? | Oui : 1 point par minute de vol libre |
| Peut-on revenir en arrière ? | Non, on n'avance que vers Valensole |
| Que fait-elle la nuit ? | Elle vole et explore de nuit comme de jour |
| Le dosage | Bon pour commencer, on réglera en jouant |
| Des méchants aussi pendant le vol ? | Non : seulement dans les hautes herbes des villages |
| Que devient le matin ? | Garder un petit bonus pour le premier départ du matin (5.7, le café du matin) |
| Quels hauts lieux en premier ? | Pas de réponse : le lot 4 attend son choix |
| Son accord | « J'approuve avec mes réponses ci-dessus : écris le plan du lot 1 » |

Il a ensuite demandé : le plan, puis la construction par des sous-agents, en autonomie.

## 11. Ce qui n'est pas vérifié

- Aucune des valeurs du dosage n'a été jouée : le lot 1 les applique telles quelles.
- La migration sur une copie de la base de production, et sur PostgreSQL 17 ([exploitation](../../exploitation.md), « La mise
  à jour des villages abeilles »).
- L'auberge à chacun des seize villages, et sur un vrai téléphone.
- Les noms inventés : aucune recherche d'un lieu réel qui porterait déjà l'un d'eux.
- Le vol libre n'a jamais tourné sur des carreaux du couloir : un carreau absent n'a pas de sol, et la zone n'y est plus un carré.
- Le poids d'un carré de haut lieu, et si l'IGN couvre chaque lieu choisi.
- Le nombre d'abeilles en voyage en production au moment de la reprise.
