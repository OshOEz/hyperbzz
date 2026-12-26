# Hyperbzz — règles du jeu

Date : 2026-12-26. Statut : **proposition de l'agent, à valider par OshOEz**. Rien de ce document
n'est décidé tant qu'il ne l'a pas validé. Révisé le même jour après la relecture d'un agent tiers
jouant le constructeur : décisions 13 à 20 de la section 19.

Ce document répond à l'étape 3 du
[document d'orientations](2026-12-26-hyperbzz-orientations-design.md), appelé ici « le cadrage » :
les règles du jeu. Il ne rouvre aucune décision du cadrage. Ce n'est ni un plan de construction, ni
du code.

## La réponse courte

1. **Le jeu : « Elle vole sans toi. »** Ton abeille vit son voyage en temps réel, que tu regardes
   ou non. Tu ne pilotes pas : tu choisis son départ, tu la regardes, tu touches le décor, tu gardes
   ce qu'elle rapporte.
2. **Le jour, elle vole pour de vrai. La nuit, elle rêve.** Le voyage reste contemplatif. Le combat,
   les armures, le robot Méca et l'armure Exo vivent dans son rêve, la nuit, là où elle dort.
3. **Une seule vraie décision : l'Envol.** Tu lis le bulletin de vol, 48 heures de vrai vent, et tu
   choisis quand elle part. Ensuite, rien de ce que tu fais ne change son heure d'arrivée.
4. **Chaque soir, une feuille d'étape** : sa journée en chiffres, et cinq moments à revoir dans le
   décor. Rien ne se rate : tout moment se rejoue.
5. **On ne gagne rien, on rapporte.** Ni monnaie, ni boutique. Un accessoire est le souvenir d'un
   fait vrai : une pluie traversée, une ville atteinte, une nuit en route.
6. **À Valensole, elle sort du tube** et s'installe au Rucher, avec les abeilles de tous. Une sœur
   peut alors partir. Un numéro secret garde une ruchée, pas une seule abeille.
7. **La lavande ne ment pas** : elle fleurit du 21 juin au 21 juillet. C'est la Grande Miellée : les
   pots se remplissent selon le vrai temps du plateau.
8. **Les autres joueurs** : ni discussion, ni classement. On s'envoie des cartes postales vivantes :
   un lien qui rouvre le vrai lieu, à l'instant vu.
9. **Le jeu refuse** : paiement, publicité, notifications, séries quotidiennes, données personnelles.
10. **À trancher d'abord** : la direction, la place du combat, l'après-Valensole, la lavande hors
    saison (section 19).

## La boucle de jeu

```text
        LE JOUR — du lever au coucher du soleil, là où elle est
  ┌───────────────────────────────────────────────────────────────────┐
  │  l'Envol ──► elle vole sans toi : 25 km/h + le vrai vent          │
  │                                                                   │
  │  toi :  coup d'œil (30 s) ──► visite (5 min) ──► tu refermes      │
  │         « où est-elle ? »     toucher le décor, carte postale,    │
  │                               pronostic du soir                   │
  └───────────────────────────────┬───────────────────────────────────┘
                                  ▼  coucher du soleil
              la Feuille d'étape : les chiffres, cinq moments à revoir
                                  ▼
        LA NUIT — elle dort ──► le Rêve : combat en armure, facultatif
                                  ▼  lever du soleil
                         … étape suivante …
                                  ▼
     VALENSOLE — la Sortie du tube ──► l'Étiquette ──► le Rucher
                                  │
              une sœur part ◄─────┤
                                  ▼  du 21 juin au 21 juillet
              la Grande Miellée : le Pot se remplit, le millésime se lit
```

## Comment lire ce document

| Marque | Sens |
|---|---|
| **Cadrage §4** | Décidé dans le document d'orientations, section citée. Non rouvert ici |
| **E3 à E8** | Résultat ou recommandation d'une exploration, pas encore validé par OshOEz |
| **Agent** | Inventé ici : un « choix de l'agent », à corriger librement |

Sauf marque contraire, **toute règle des sections 3 à 13 est un choix de l'agent**. Les noms et les
phrases cités sont des propositions : dans le jeu, tout texte passe par les fichiers de traduction,
en français et en anglais.

Les villes citées en exemple sont indicatives : le tracé de la ligne n'est pas arrêté (passation).

Les coûts sont donnés en trois tailles : **léger** (une règle du serveur ou un écran), **moyen**
(une pièce nouvelle dans le moteur ou le serveur), **lourd** (un chantier à part).

## 1. Ce qu'OshOEz veut vraiment

Ses mots, tirés du cadrage et de la passation, et ce que j'en tire.

| Ses mots | Où | Ce que j'en tire |
|---|---|---|
| « et si les abeilles y allaient seules » | Cadrage §1 | L'abeille est autonome. Le joueur n'est pas son pilote |
| « Le joueur revient la voir quand il veut » | Cadrage §1 | Aucune obligation. Le jeu n'appelle jamais |
| « voir son abeille foncer, avec ses stats, dans le vent » | Cadrage §2, point 4 | La vitesse, les chiffres et le vent sont le spectacle. Il a d'ailleurs choisi le vent entier, contre la recommandation (cadrage §4) |
| « joue avec le décor du bout du doigt » | Cadrage §1 | Le monde est un jouet, pas un fond d'écran |
| « des durées de voyage réalistes », « la vraie météo du moment » | Cadrage §1 et §3 | Le vrai est la matière du jeu. La fiction doit être rare et avouée |
| « stylé, plus sportif, plus mignon, pour tout type de joueurs » | Passation, partie Meshy | L'abeille est une athlète. Sept armures, un robot : il veut de l'allure |
| « une abeille qu'on n'a aucune raison de revenir voir » | Cadrage §3, échec à éviter, formulé par Claude d'après ses propos | Chaque retour doit apporter du neuf, même trente secondes |

**Pourquoi.** Il veut une petite créature qui existe quand il ne la regarde pas, dans une France qui
est la vraie, et qui a de l'allure. Il veut pouvoir la montrer à ses proches.

**La tension à résoudre.** Un voyage contemplatif d'un côté ; de l'autre un combat, des armures, un
robot. Les mélanger abîme les deux. Ce document les sépare par la règle la plus simple qui soit : le
soleil.

## 2. Trois directions

| | A. « Elle vole sans toi » | B. « Le Routeur » | C. « La Grande Ruche » |
|---|---|---|---|
| Genre | Jeu de compagnie lent, avec un jeu d'arcade la nuit | Course au large, en temps réel, sur la vraie météo | Jeu coopératif à distance |
| Qui es-tu ? | Celui à qui elle écrit | Son routeur météo | Un membre de la colonie |
| Accroche | « Le jour, elle vole pour de vrai. La nuit, elle rêve. » | « Lis le ciel, choisis ta veine, prends le mistral. » | « Chaque abeille qui arrive agrandit la ruche de tous. » |
| Boucle | Coup d'œil → carnet → toucher → rêve | Bulletin → consigne → résultat → classement | Voyage → apport → objectif commun → la ruche grandit |
| Ce qu'elle sacrifie | Le pilotage, la compétition | Le calme, l'égalité entre joueurs | Le lien avec sa propre abeille |

### A. « Elle vole sans toi » — recommandée

L'abeille vit sa vie. Le joueur choisit le départ, puis accompagne : il regarde, touche, garde des
souvenirs. La nuit, le rêve donne l'action et l'allure. Elle sacrifie le pilotage : un joueur qui
veut « gagner » de jour n'a rien à gagner. Risque : « pas assez de jeu » pour certains.

### B. « Le Routeur »

Le joueur dirige le voyage comme on route un voilier : heure de départ, haltes, embranchements,
selon les prévisions. Les temps de parcours se comparent.

- **Ce qu'elle vaut** : le vent entier, décidé par OshOEz, devient un vrai jeu de stratégie.
- **Ce qu'elle sacrifie** : le ton contemplatif. Celui qui regarde dix fois par jour gagne ;
  l'absence est punie.
- **Ce qu'elle exige** : plusieurs lignes et des embranchements (il n'y en a qu'une), et un
  classement, donc sa surveillance.

### C. « La Grande Ruche »

Chaque arrivée nourrit une ruche commune à Valensole. La carte de France s'allume par l'effort de
tous ; des objectifs communs débloquent des objets pour tout le monde.

- **Ce qu'elle vaut** : le monde qui « grandit là où les abeilles volent » (cadrage §5) devient le
  but du jeu.
- **Ce qu'elle sacrifie** : son abeille à soi devient une ouvrière parmi d'autres.
- **Ce qu'elle exige** : du monde. À l'échelle des proches, la ruche reste vide. Elle pousse aussi
  aux voyages courts, répétés pour le chiffre.

### Pourquoi A

1. Elle suit les mots d'OshOEz : l'abeille y va seule, on revient quand on veut.
2. Elle tient avec dix joueurs comme avec dix mille.
3. Elle range le combat sans l'affaiblir : il a sa place, la nuit.
4. Elle prend le meilleur des deux autres. À B, la seule décision qui ne punit personne : l'heure du
   départ, et un jeu de pronostic. À C, le monument commun : le Rucher et la Grande Miellée, sans
   objectif à atteindre.

## 3. La direction retenue : « Elle vole sans toi »

### 3.1 Les trois piliers

| Pilier | Règle | Ce qu'il interdit |
|---|---|---|
| **1. Pour de vrai** | Le lieu, le ciel, le vent, la vitesse, la nuit et la floraison sont vrais. Le jeu n'invente que le tube, et il le dit | Une lavande violette en décembre. Une récompense tirée au hasard |
| **2. Elle vole sans toi** | Ta présence ne donne ni vitesse, ni avance. Ton absence ne coûte rien : tout moment se rejoue, toute nuit se garde | Bouton d'accélération, notification, série quotidienne |
| **3. Le jour elle vole, la nuit elle rêve** | Deux tempos, jamais mélangés. Le jour : regarder, toucher. La nuit : frapper | Un combat en plein voyage. Une armure qui rend plus rapide |

Le pilier 1 donne la règle de progression : **on ne gagne rien, on rapporte** (section 8).

### 3.2 L'anti-jeu : ce que Hyperbzz refuse d'être

| Le jeu refuse | Pourquoi | Ce qu'il fait à la place |
|---|---|---|
| Paiement, publicité, abonnement | Le ton. Et l'accès gratuit à la météo en dépend (E4, section 3.1) | Les dons restent permis |
| Monnaie, boutique, coffre tiré au hasard | Une monnaie change un voyage en rendement | Des souvenirs de faits vrais, tous prévisibles |
| Notification, série quotidienne, minuterie, énergie | Ce sont des laisses | Le jeu attend. Le soleil est sa seule horloge, et une nuit manquée se garde (section 11.4) |
| Accélérer en restant devant l'écran | Ce serait payer le temps d'écran | L'heure d'arrivée ne dépend que de l'Envol et du vent |
| Classement mondial | La vitesse vient du vent : on classerait la chance | Des records à soi, et ceux de ses amis |
| Discussion écrite, pseudo libre | Modération, insultes, noms réels d'enfants | Des cartes postales et des pseudos composés (section 10) |
| Compte, e-mail, position exacte | Cadrage §4 et §6.4 ; E8 | Numéro secret ; la commune seulement, jamais montrée aux inconnus |
| Objet qui donne un avantage | Tout le monde doit pouvoir s'habiller comme il veut | Aucun accessoire ne change le voyage. Les armures n'existent que dans le rêve (section 8.2) |

### 3.3 La fiction, en quatre phrases

1. **Le tube est une manche à air** (Agent). Il abrite de la pluie et du froid, mais il canalise le
   vent : d'où le vent entier, sans compensation (cadrage §4).
2. **La vitesse est vraie, l'endurance vient du tube** (E5, section 9). Le jeu le dit au joueur.
3. **Dans le tube, la fiction. Dehors, le vrai** (Agent). À Valensole, l'abeille sort du tube : elle
   ne vole alors que quand une vraie abeille volerait (section 9.4).
4. **La nuit, elle rêve** (Agent). Ce qui est impossible le jour, un robot, des réacteurs, des
   frelons géants, n'arrive que là.

## 4. Les boucles

| Échelle | Nom | Ce que fait le joueur | Ce que le jeu lui donne |
|---|---|---|---|
| 30 secondes | **Le Coup d'œil** | Il ouvre, regarde, referme. Aucun toucher n'est nécessaire | Où elle est, à quelle vitesse, sous quel ciel, et la dernière ligne du carnet |
| 5 minutes | **La Visite** | Il lit « Pendant ton absence », ouvre le mode vision, touche le décor, compose une carte postale, fait son pronostic | Un moment à lui, un lien à envoyer |
| Un jour | **L'Étape** | Le matin, il pronostique. Le soir, il lit la feuille d'étape. La nuit, il rêve s'il veut | Un rendez-vous réglé sur le soleil, jamais sur une minuterie |
| Un voyage | **L'O-BEE-SSÉE** | Envol, étapes, arrivée à Valensole | Une étiquette, des souvenirs, une abeille de plus au Rucher |
| Une année | **La Ruchée** | Des sœurs partent l'une après l'autre, de là où il se trouve | Un passeport de communes, un Rucher qui se peuple, un pot par abeille à la Grande Miellée |

**L'année a deux saisons, et ce sont les vraies.** En juin, le jour dure 16 h 11 à Paris : c'est la
saison du vol. En décembre, 8 h 14 : c'est la saison des rêves (durées : E5, section 8).

## 5. Ce que le joueur fait

### 5.1 L'Envol, la seule décision qui compte

1. **La commune.** Chaque sœur part de la commune où se trouve le joueur le jour de l'Envol
   (cadrage §2, point 3, et §6.4). Il la déclare lui-même : un champ, ou le bouton « Me localiser »,
   qui en propose cinq (E8). Hors de métropole : un départ d'adoption (E8, non validé).
2. **Le moment.** Deux choix : maintenant, ou à la prochaine aube. Ne pas partir est le troisième :
   le bulletin de demain sera plus juste.
3. **Le Bulletin de vol** montre pour chacun : le vent dans l'axe, heure par heure, en une bande
   « pousse / freine » ; les ciels à traverser ; l'arrivée estimée, en fourchette.
4. **Au-delà de 48 heures, le ciel n'est pas écrit** (E4). La part du voyage qui dépasse est
   dessinée en gris et comptée sans vent. Le Bulletin le dit en clair : « ciel écrit pour 17 heures
   de vol sur 27 ».
5. **Une fois partie, on ne la rappelle pas.** Pas de pause, pas de demi-tour.

Trois précisions :

- **Le jeu ne vérifie pas la commune**, et ne le peut pas : la position ne quitte pas le téléphone
  (E8). Il ne propose ni carte où choisir, ni départ « d'ailleurs ». La règle tient sur la parole du
  joueur ; la section 9.3 rend la triche sans intérêt.
- **Valider l'Envol fait deux choses** : le serveur inscrit le point et l'heure de départ, et il
  demande à la fabrique les premiers kilomètres (cadrage §6.4). Rien d'autre ne lance la fabrique.
- **Un Envol par jour et par ruchée, au plus** (section 9.3).

Coût : moyen. Le serveur simule le voyage avec la prévision, par la fonction qui fait déjà avancer
les abeilles. Les appels météo de cette simulation sont à chiffrer avec E4, section 7.

### 5.2 Le Bouton du moment

La vue tunnel (cadrage §6.3) montre l'abeille, la vitesse et les stats. Elle porte quatre boutons
fixes : **Vision**, **Carnet**, **Carte**, **Malle**. Et un cinquième, plus gros, qui change avec le
soleil : il propose toujours une seule chose à faire.

| Moment, là où elle est | Le bouton propose |
|---|---|
| Du Réveil à midi, tant que le pronostic n'est pas fait | Le Pronostic du jour |
| Le reste du jour | Le mode vision |
| L'Entre-chien-et-loup, du coucher à la fin du crépuscule civil | La Feuille d'étape |
| La nuit | Le Rêve |
| Une arrivée pas encore vue | Revoir l'arrivée |

Tant que le Rêve n'est pas construit, le bouton de nuit rouvre la feuille d'étape. Coût : léger.
C'est une règle d'affichage sur des heures que le jeu calcule déjà.

### 5.3 Les gestes

| Geste | Où | Effet | Origine |
|---|---|---|---|
| Geste rapide sur un arbre | Mode vision | Il plie et revient (damped spring) | E7 |
| Appui maintenu, puis glisser | Mode vision | L'objet se soulève, suit le relief, se repose | E7 ; cadrage §4 : reste dans le navigateur |
| Pousser, presser un nuage | Mode vision | Il suit le doigt ; pressé, il pleut quelques secondes, sans effet sur l'abeille | E7 |
| Pause | Mode vision | La vue se fige en diorama, l'abeille continue, la vue la rattrape | Cadrage §6.3 |
| Toucher une autre abeille | Carte, mode vision | Le Salut : ton abeille lui fait signe | Agent |
| Balayer sur son abeille | Vue tunnel | Une Figure : tonneau, vrille, looping. Sans effet sur la vitesse | Agent |

Les Figures sont des poses écrites par le code sur le squelette maison. Coût : léger à moyen, selon
leur nombre. Elles peuvent attendre.

### 5.4 La Carte postale vivante

- **Ce que c'est.** En pause, le joueur cadre une vue et la « poste ». Il obtient un lien.
- **Ce que voit celui qui l'ouvre.** Pas une image : le vrai lieu, en 3D, à l'instant posté, sous
  le ciel de cet instant, avec l'abeille. Il peut y toucher le décor.
- **Pourquoi c'est possible.** Le monde est enregistré une fois, sans météo, et la météo tient en
  quelques valeurs (cadrage §6.5). Un instant se résume donc à une vingtaine de nombres : lieu,
  caméra, heure, valeurs de météo, tenue.
- **Les limites.** Une carte ne porte pas les objets déplacés au doigt (cadrage §3 et §4). Une carte
  prise sur un raccordement ne s'ouvre que pour les amis (cadrage §6.6).
- **La Danse.** Une carte envoyée aux amis arrive chez eux sous la forme d'une danse frétillante
  (waggle dance) : l'axe donne la direction du lieu, la durée sa distance. La règle est celle des
  vraies abeilles (de mémoire, non vérifié), l'échelle est raccourcie.

Coût : moyen. Un instant à sérialiser, une relecture déterministe (deterministic replay) dans le
moteur, un contrôle d'amitié sur le serveur pour les raccordements.

### 5.5 Le Pronostic : « Où dormira-t-elle ce soir ? »

1. Le matin, le joueur voit le profil de l'étape : le relief de l'IGN, les communes, le vent prévu.
2. Il touche l'endroit où, selon lui, elle sera au coucher du soleil.
3. Un pronostic par jour, ouvert du Réveil à midi, heure légale là où elle est. Ses amis peuvent
   pronostiquer sur son abeille, dans la même fenêtre.
4. Au coucher du soleil, la feuille d'étape donne l'écart : « à 4 km près ».
5. Rien n'est misé, rien n'est perdu. Un bon pronostic rapporte un souvenir : « Fine mouche ».

C'est la part de la direction B que je garde : lire le vent, sans piloter. Coût : léger.

### 5.6 Quand il n'est pas là

- Le serveur fait avancer l'abeille et écrit le carnet (cadrage §6.4).
- Il choisit les cinq moments de l'étape et remet les souvenirs.
- Au coucher du soleil, il publie la feuille d'étape.
- Aucun rêve ne rapporte sans le joueur ; mais la nuit est gardée, il la rêvera plus tard
  (section 11.4).
- Au retour, le jeu ouvre sur « Pendant ton absence » : trois lignes au plus, chacune à revoir.

**Une absence de six mois ne coûte rien.** L'abeille est arrivée, elle attend au Rucher, son carnet
se rejoue. Une ruchée ne s'efface jamais d'elle-même ; le joueur, lui, peut la supprimer (E8,
section 6.4).

## 6. Ce que le joueur voit

### 6.1 Le Tableau de vol

Cinq valeurs, lisibles sans toucher. Un lien « Météo : Open-Meteo.com » les accompagne : c'est une
obligation (E4, section 10).

| Valeur | Exemple | Origine |
|---|---|---|
| Le lieu | « Au-dessus de Montélimar (Drôme) » | Agent ; découpage des communes : E8 |
| La vitesse, décomposée | « 25 + 14 = 39 km/h », avec la flèche du vent | Cadrage §4 |
| Le ciel | « 21 °C, averses » | Cadrage §2, point 9 |
| Le reste | « 212 km, arrivée demain entre 10 h et 13 h » | Agent |
| Le soleil | « Elle se couche dans 3 h 12 » | Cadrage §4 |

### 6.2 Les stats, par échelle

| Échelle | Stats |
|---|---|
| L'étape | Kilomètres, heures de vol, vitesse moyenne et maximale, vent moyen dans l'axe, dénivelé survolé |
| Le voyage | Kilomètres, jours et nuits, heures de pluie, de neige, d'orage, record de vitesse, rencontres |
| La ruchée | Sœurs arrivées, communes survolées sur 34 740 (E8), kilomètres cumulés, pots |

Deux stats disent la vérité du jeu :

- **« Dehors, elle ne volerait pas »** : la part du vol faite sous 10 °C, au-dessus de 40 °C, par
  vent de plus de 24 km/h ou sous la pluie (seuils : E5, section 9).
- **Les kilomètres d'une vie** : une vraie abeille en vole 838 au plus (E5, lu dans une source qui
  cite l'étude). Le jeu compare : « ta ruchée en a volé 3 120 ».

### 6.3 Le Carnet de bord

- Écrit par le serveur (cadrage §6.4), à la troisième personne, en phrases à trous tirées des
  fichiers de traduction. Aucun texte n'est généré.
- Douze lignes par jour au plus : envol, jonction, département, ville, buvette, changement de ciel,
  record, rencontre, coucher, souvenir, arrivée.
- **Chaque ligne se rejoue** : la toucher rouvre le lieu, à l'instant noté, sous son ciel.
- Le carnet d'une abeille arrivée reste lisible : la ruchée garde tous ses voyages.

Coût : moyen. Le serveur note les valeurs de météo à chaque ligne ; le moteur rejoue.

### 6.4 La Feuille d'étape

Publiée au coucher du soleil. Elle contient cinq choses :

1. un titre : « Étape 2 — de la Bourgogne à la Drôme » ;
2. les stats de l'étape (section 6.2) ;
3. **les Cinq moments**, choisis par le serveur : le départ, la plus forte vitesse, le ciel le plus
   rare, le lieu le plus notable, le coucher ;
4. le résultat du pronostic, et ceux des amis ;
5. les souvenirs rapportés ce jour-là.

Les Cinq moments règlent un vrai problème : en décembre, l'abeille ne vole que de 8 h à 17 h. Un
joueur du soir ne la verrait jamais voler. Avec eux, il voit sa journée en une minute. Chaque moment
charge cinq tronçons, 145 à 410 Ko (E3, section 4).

### 6.5 « Vrai ou pour de faux »

Toute valeur affichée se touche : une bulle dit si elle est vraie, d'où elle vient, ou si c'est le
tube. E5 recommande de dire la fiction au joueur ; je propose de la dire partout, pas dans une fiche
à part. Coût : léger.

### 6.6 Qui voit quoi

| Qui | Voit | Origine |
|---|---|---|
| Le joueur | Tout | — |
| Ses amis | Tout, dès le départ, commune comprise | Cadrage §6.6 |
| Un inconnu | Le pseudo, la tenue, la position sur la ligne, les saluts, la face publique de l'étiquette (section 9.2). Le département si OshOEz le valide | Cadrage §6.6 ; garde-fous E8, section 6.2 |

- Le serveur garde le point et l'heure de départ (cadrage §6.4). Il ne les envoie qu'au joueur et à
  ses amis.
- Un inconnu ne reçoit ni carnet, ni feuille d'étape, ni Miellerie, ni durée, ni distance totale :
  ces chiffres désignent la commune de départ (E8, section 6.2).
- Le Passeport compte toutes les communes survolées, Bretelle comprise. Seuls le joueur et ses amis
  le voient.

## 7. Le temps

### 7.1 La durée réelle d'un voyage

Sans vent, sans halte, départ au lever du soleil :

| Départ | Distance | En juin | En décembre | Origine |
|---|---|---|---|---|
| Lyon | 232 km | 9 h 17, sans une seule nuit | 1 jour et 37 minutes | E5, section 8 |
| Paris | 624 km | 1 jour et 9 heures | 2 jours et 8 heures | E5, section 8 |
| Brest, par Paris | 1 130 km | environ 2 jours et demi | environ 5 jours | Distance : E8, section 7 ; durées : calcul de l'agent, approximatif |

**Règle proposée : le jeu n'allonge pas le voyage.** Une O-BEE-SSÉE dure de quelques heures à une
semaine, selon le départ, la saison et le vent. « Plusieurs jours » (cadrage §4) est vrai depuis
Paris en hiver et depuis plus loin ; c'est faux depuis Lyon et le Sud-Est en été. Ce document ne le
rattrape par aucun artifice : le désaccord est en section 16.

### 7.2 Les Buvettes

- Une tous les 50 km de ligne, comptés depuis Valensole. Elle porte le nom de la commune voisine.
- L'abeille s'y arrête 10 minutes et refait le plein. C'est ce qui rend l'endurance cohérente : un
  plein vaut 40 à 100 km en théorie (E5, section 6).
- Paris → Valensole compte 12 buvettes, soit 2 heures de plus.
- Toutes les abeilles s'arrêtent aux mêmes endroits : c'est là qu'elles se croisent (section 10).
- Aucune sur les raccordements, pour ne rien y marquer.

Ce n'est pas un « système de haltes élaboré », que le cadrage §3 écarte : aucune décision, aucun
écran. Une ligne dans le carnet. Coût : léger.

### 7.3 La nuit, définie exactement

Tout se calcule à la position de l'abeille, en UTC, sans service en ligne (E4, section 6).

| Moment | Soleil | Ce qui se passe |
|---|---|---|
| Lever | Centre à 0,833° sous l'horizon, le matin | Elle décolle |
| Coucher | Même angle, le soir | Elle s'arrête d'avancer. La feuille d'étape paraît |
| Entre-chien-et-loup | Du coucher à 6° sous l'horizon | Elle s'accroche à la paroi du tube et s'affaisse |
| Nuit | Au-delà de 6° sous l'horizon | Elle dort. Le décor est immobile (cadrage §6.3). Le Rêve est ouvert |
| Réveil | De 6° sous l'horizon au lever | Elle s'étire. Le pronostic s'ouvre, jusqu'à midi |

- À Valensole, la nuit ainsi définie va de 21 h 58 à 5 h 17 le 21 juin, et de 17 h 34 à 7 h 33 le
  21 décembre (E4, section 6).
- **On n'arrive jamais de nuit** : si le soleil se couche à 3 km de Valensole, elle dort là.
- **Comment elle dort** : suspendue par les griffes, tête basse, antennes tombantes, l'abdomen qui
  pompe par salves (E5, section 7). Pas de paupières : une vraie abeille n'en a pas (de mémoire, non
  vérifié).

### 7.4 La météo et le vent

Tout est décidé au cadrage §4. Ce document n'ajoute que la mise en scène.

- La météo règle le ciel et la vitesse, jamais l'arrêt.
- Vitesse au sol = 25 km/h + vent dans l'axe, jamais moins de 5 km/h. Pas de plafond.
- **Le mistral est un cadeau** : il souffle dans l'axe de la ligne (E4, section 8). À Montélimar,
  19 % des heures ont plus de 15 km/h de vent dans le dos.
- **Lyon est le passage dur** : 11,5 % des heures y ont plus de 15 km/h de face (E4, section 8).
- Trois humeurs s'affichent (E5, section 9) : « dans son élément », « le vent la secoue », « dehors,
  elle ne volerait pas ».

### 7.5 La saison et la floraison

- La saison change la durée du jour, donc tout le rythme (section 4).
- La lavande a trois états, pilotés par un seul uniform de saison (E7) : en boule verte ; en bouton,
  du 7 au 20 juin ; en fleur, du 21 juin au 21 juillet.
- **Les dates sont un choix de l'agent**, calé sur « environ un mois à partir de fin juin »
  (passation). La floraison commence au solstice : le jour le plus long.
- Plus tard, la date pourrait suivre les températures réelles de l'année. Pas maintenant.
- Hors floraison, Valensole n'est pas violet. C'est le prix du pilier 1 (section 9.5).

## 8. La progression : on ne gagne rien, on rapporte

### 8.1 La Malle et les Souvenirs

- **La Malle** contient les accessoires de la ruchée. Les sœurs la partagent.
- **Au départ** : les 20 accessoires du lot 1, validés par OshOEz. Les 9 objets du code prévus pour
  les compléter (catalogue E6, section 5) s'y ajouteront quand ils existeront.
- **Le reste se rapporte.** Chaque accessoire est lié à un fait vrai. Quand le fait arrive, l'objet
  entre dans la Malle, que le joueur soit là ou non.
- **Chaque souvenir porte son tampon** : « Rapporté de Lyon, le 3 mai, sous la pluie ». La
  garde-robe est un carnet de voyage. Les inconnus voient l'objet, pas le tampon.
- **Rien n'est caché, rien n'est promis.** La Malle montre la silhouette et la piste des objets qui
  existent, et seulement de ceux-là. Aucun tirage au sort, aucun doublon.

**La règle : chaque famille du catalogue a sa famille de faits.** Les 200 accessoires du catalogue
E6 se rangent ainsi :

| Famille de faits | Le fait vrai | Familles du catalogue E6 | Objets |
|---|---|---|---|
| Les kilomètres | Tous les 100 km de vol, le joueur choisit un objet. Son tampon dit le lieu survolé | Têtes, casques, visage, oreilles et son, cou, dos, mains, pieds, tenues | 90 |
| Les lieux | Atteindre Lyon, entrer en Provence | Voyage et France | 18 |
| Les ciels | Traverser la pluie, la neige, un jour de mistral | Météo | 9 |
| Les nuits | Trois nuits en route | Nuit et sommeil | 8 |
| Les dates | Voyager en décembre, un 1er avril | Saisons et fêtes | 9 |
| Les grands jours | Un record de vitesse, de distance en une étape | Sport, traînées et auras | 35 |
| Les gestes du joueur | Des cartes postées, des pronostics, des saluts | Métiers et rôles | 13 |
| Le Rucher | Le premier pot, la Grande Miellée, la Grappe | Nature et apiculture | 9 |
| Les contretemps | Une étape à 5 km/h, un pronostic manqué de 100 km, une arrivée sous la pluie | Humour | 9 |

- Le total fait 200, dont les 29 objets de départ.
- Un choix « des kilomètres » attend le joueur absent : il ne se perd pas.
- Les contretemps suivent la même idée que l'armure Bricolo : la malchance rapporte les objets les
  plus drôles.
- Le fait précis de chaque objet s'écrit quand l'objet est fabriqué, pas avant.

**Ce que contient le lancement.** Seulement ce qui existe. Les 200 ne sont pas promis.

| Ce qui existe en 3D au 2026-12-26 | Son rôle |
|---|---|
| Les 20 accessoires de départ, validés par OshOEz | Donnés à la création de l'abeille |
| Les 5 accessoires pilotes du lot 0, pas encore vus par OshOEz selon le catalogue E6 | Les premiers souvenirs, s'il les valide |
| Les cinq panoplies, le lance-dards, les adversaires ; Méca et Exo en corps entier, à 1,5 fois l'abeille, validés par OshOEz | Le Rêve, quand il sera construit |
| Le pack aux couleurs de Nobori Partners | La Livrée (section 8.3) |

Des 171 objets à rapporter, 166 ne sont pas fabriqués : 63 attendent Meshy (lot 2, non lancé), 103
attendent le code (lot 3). **Au lancement, la Malle grandit donc peu.** Ce qui se rapporte dès le
premier jour ne demande aucun modèle : les étiquettes, les pots, les communes du Passeport, les
feuilles d'étape. Ensuite, chaque objet entre au jeu avec son fait, quand il existe.

Coût : moyen pour la règle (le serveur reconnaît un fait), puis un fait à écrire par objet.

### 8.2 Les armures

Elles se gagnent dans le Rêve, une pièce par nuit au plus (section 11.4). **Elles n'existent que
dans le rêve** : jamais en vol, jamais au Rucher. Une seule chose les montre au-dehors : une carte
postale postée depuis un rêve.

### 8.3 La Livrée : le pack aux couleurs de Nobori Partners

Le principe est décidé par OshOEz (cadrage §4 et §9) : un pack réservé aux membres de cette
entreprise, débloqué par une preuve d'appartenance, sans compte ni donnée personnelle. Le moyen
proposé : **le Sceau de cire**.

1. Le serveur officiel fabrique des sceaux : des codes à usage unique, tirés au hasard.
2. La liste est remise à l'entreprise, qui les distribue par ses propres moyens.
3. Le joueur saisit son sceau : la Livrée entre dans la Malle de sa ruchée. Le sceau est brûlé.
4. Le serveur ne garde que deux choses : « ce sceau a servi », « cette ruchée a la Livrée ». Il ne
   garde pas le lien entre les deux.
5. Le jeu ne sait donc jamais qui est qui. La liste des sceaux ne va jamais dans le dépôt.

| Moyen | Ce que vit le joueur | Limite | Coût |
|---|---|---|---|
| **Sceau à usage unique** | Il reçoit un code, le saisit une fois | Un sceau donné à un tiers habille un tiers ; pas de retrait possible | Léger |
| Mot de passe commun | Tous saisissent le même mot | Une fuite ouvre le pack à tous | Très léger |
| Lien envoyé à une adresse de l'entreprise | Il donne son e-mail | Une donnée personnelle : contraire au principe | Moyen |

Si l'entreprise veut retirer la Livrée à ceux qui la quittent : des sceaux à l'année, à ressaisir à
chaque Grande Miellée.

## 9. L'arrivée à Valensole, et après

### 9.1 Le Terminus et la Sortie

- **Le voyage finit au Terminus** : le bout du tube, au bord du plateau. L'heure d'arrivée, celle
  que le Bulletin estime et que l'Étiquette porte, est l'heure du Terminus.
- **La Sortie attend le vrai temps.** Dehors, les vraies règles s'appliquent (section 9.4). S'il
  fait jour, 10 °C ou plus, sans pluie, avec moins de 24 km/h de vent, elle sort aussitôt. Sinon
  elle attend à l'abri, au bout du tube : « Dehors, 5 °C. Elle attend une éclaircie. »
- **Cette attente n'est pas du voyage.** La météo n'arrête donc jamais le voyage (cadrage §4) ;
  elle peut seulement retarder le spectacle.
- **La Sortie est la seule fois où l'abeille vole dehors.** La caméra la suit sur une courbe
  (Catmull-Rom spline camera path, à ajouter au lexique) au-dessus des rangs, jusqu'au Rucher.
- La séquence est enregistrée comme un moment. Si le joueur est absent, le jeu la lui garde :
  « Elle est arrivée ce matin à 9 h 14. Veux-tu voir ? »

### 9.2 L'Étiquette et le pot

Au Terminus, le voyage est scellé sur l'étiquette d'un pot. Elle a deux faces.

| Face | Ce qu'elle porte | Qui la voit |
|---|---|---|
| Entière | Le départ, la date, les kilomètres, les jours et les nuits, le plus fort vent dans le dos, les ciels traversés | Le joueur et ses amis |
| Publique | Le pseudo, la tenue, la date d'arrivée, le millésime | Tous |

- Un lien d'étiquette ouvre la face entière à un ami, la face publique à tout autre. La durée et la
  distance désignent la commune de départ (E8, section 6.2) : un inconnu ne les reçoit jamais.
- **Le pot a la taille du voyage** : un Dé à coudre sous 100 km, un Pot de 100 à 500 km, une Jarre
  au-delà (seuils à régler).
- Le pot est vide à l'arrivée. Il se remplit à la Grande Miellée (section 9.5).
- Les pots se rangent dans **la Miellerie**, que seuls le joueur et ses amis voient.

### 9.3 Le Rucher, et les sœurs

- **L'abeille arrivée reste à Valensole**, dans la tenue de son arrivée. Elle ne repart pas.
- **Une sœur peut partir dès le lever du soleil qui suit l'arrivée**, de la commune où se trouve le
  joueur (section 5.1). Une seule abeille de la ruchée vole à la fois : un Envol par jour, au plus.
- **Le numéro secret garde la ruchée** : les sœurs, la Malle, les pots. Le cadrage §6.4 dit « un
  numéro secret vaut une seule abeille » : c'était un choix de Claude, que je propose de changer
  (section 16).
- **Le Rucher est commun** : on y voit ses sœurs, celles de ses amis, et les dernières arrivées
  (cadrage §4 : « présence légère : positions, compteur, arrivées »).
- **Budget d'affichage** : cinq abeilles entières au plus à l'écran ; les autres sont des points
  dorés (particle system), qui donnent un pseudo au toucher.

**Les voyages courts ne rapportent pas plus.** 987 communes rejoignent la ligne à son dernier point
(E8, section 7) : sans règle, une sœur par jour y donnerait chaque jour une étiquette, un pot et une
nuit de la Reine. Je ne propose aucune distance minimale : un habitant du plateau doit pouvoir
jouer. Trois règles suffisent :

1. un Envol par jour et par ruchée, au plus ;
2. un pot à la taille du voyage (section 9.2) : trente arrivées de 12 km font trente dés à coudre ;
3. une pièce d'armure par nuit, quel que soit le nombre d'arrivées (section 11.4).

Coût : moyen pour le serveur (une liste d'abeilles par numéro), moyen pour le moteur (le Rucher).

### 9.4 Dehors, le vrai

Au Rucher, il n'y a plus de tube. L'abeille suit les seuils des vraies abeilles (E5, section 5), lus
dans la météo réelle du plateau.

| Temps réel à Valensole | Ce qu'elle fait |
|---|---|
| Jour, plus de 12 °C, vent sous 24 km/h, pas de pluie | Elle butine |
| Pluie, vent plus fort, ou entre 10 et 12 °C | Elle reste à la ruche |
| Moins de 10 °C | Les abeilles se serrent en Grappe |
| Nuit | Elle dort, et rêve |

### 9.5 La Grande Miellée

1. Du 21 juin au 21 juillet, la lavande est en fleur. Les abeilles du Rucher butinent quand le vrai
   temps le permet (section 9.4).
2. **Le niveau du pot = ses heures de butinage ÷ les heures de jour du mois**, environ 470 (calcul
   de l'agent, approximatif). Aucune valeur n'est choisie par le jeu : le temps du plateau se lit
   dans chaque pot.
3. **Le Millésime** est le même pour tous : la part des heures de jour du mois où l'on pouvait
   butiner. « Millésime 2027 : 81 %, année de mistral. » Une abeille présente tout le mois a un pot
   à ce niveau. Il se calcule sur une seule maille de météo.
4. **Une abeille arrivée en fleur a moins**, puisqu'elle n'a pas tout le mois. C'est le prix de la
   Sortie au-dessus du violet, et de la Couronne de lavande de Valensole, que rien d'autre ne donne.
5. **Un pot par abeille, pour toujours.** Il est scellé le 21 juillet de sa première Miellée, tel
   qu'il est. Les étés suivants, elle butine encore, pour le Rucher : rien ne se remplit plus.

Le joueur n'a rien à faire pendant la Miellée, et rien à rater : elle dure un mois, et le pot se
remplit sans lui. Coût : léger pour la règle, moyen pour l'état « en fleur » des rangs (emissive +
bloom, « à tester » au lexique du cadrage §7.1).

## 10. Les autres joueurs

Le cadrage §3 écarte le temps réel. Le cadrage §4 décide une « présence légère : positions,
compteur, arrivées ». Tout ce qui suit est différé.

| Système | Ce que vit le joueur | Avec qui | Origine | Coût |
|---|---|---|---|---|
| **L'Essaim** | Il échange un code ami. Il voit l'abeille de ses amis dès le départ et peut la suivre | Amis | Cadrage §6.4 et §6.6 | Déjà prévu |
| **Le compteur, les arrivées** | « 37 abeilles en vol. » Les dernières arrivées se voient au Rucher | Tous | Cadrage §4 | Déjà prévu |
| **Le Sillage** | « Elle vole dans le sillage de Zonzon, passée ici il y a quatre jours, sous la pluie. » | Amis | Ajout de l'agent, recommandé | Léger |
| **Le Salut** | Il touche une abeille : la sienne lui fait signe. L'autre lit « Miellette l'a saluée » | Tous | Ajout de l'agent, facultatif | Léger |
| **Le Dortoir** | « Elle a dormi près de trois abeilles. » Les vraies abeilles dorment en groupe (E5, section 7) | Tous | Ajout de l'agent, facultatif | Léger |
| **La Carte épinglée** | Un ami a épinglé une carte postale sur la ligne : elle s'ouvre quand on y passe | Amis | Ajout de l'agent, facultatif | Moyen (section 5.4) |
| **Le Pronostic entre amis** | Un ami devine où dormira ton abeille (section 5.5) | Amis | Ajout de l'agent, facultatif | Léger |

**Les cinq dernières lignes vont au-delà de la présence légère décidée.** Ce sont des ajouts de
l'agent, et le jeu tient sans aucun d'eux. Je n'en recommande qu'un dès le départ : le Sillage, parce
qu'il marche avec dix joueurs. Avec peu de monde, les croisements au même instant seront rares ; le
Sillage fait se croiser les abeilles à travers le temps.

Trois règles :

1. **Pas un mot entre joueurs.** On se montre des lieux, on se salue. Rien à modérer.
2. **Le pseudo est composé, pas tapé** : trois roues, un petit nom, une particule, un vent ou un
   lieu. « Miellette-du-Mistral », « Zonzon-des-Garrigues ». Ni insulte, ni vrai nom d'enfant.
3. **Pas de classement.** Le jeu montre les records du joueur et ceux de ses amis, avec le vent du
   jour à côté.

## 11. Le Rêve : la place du combat

### 11.1 La règle

- **Le combat est le rêve de l'abeille.** Il n'existe que la nuit, là où elle dort : en route, ou
  au Rucher après l'arrivée.
- Il se joue « au-dessus d'un tronçon existant, sous sa météo », et « ne déclenche jamais de
  fabrication » (cadrage §6.7). Règle : le tronçon où elle dort, s'il existe déjà ; sinon celui de
  Valensole. Elle rêve alors de là où elle va. La lune est celle de la nuit réelle.
- Perdre ne coûte rien (cadrage §6.7). Au matin, le carnet dit : « Elle a rêvé qu'elle battait
  quatorze frelons. »
- Le rêve explique tout ce que le jour ne peut pas porter : une abeille qui devient un robot une
  fois et demie plus grand qu'elle, des réacteurs, une reine géante.

### 11.2 Pourquoi la nuit

1. **Le ton.** Le voyage n'est jamais interrompu par un combat. Les deux jeux ne se touchent pas.
2. **L'horaire.** La nuit de l'abeille est la soirée du joueur : le moment où l'on joue vraiment.
3. **La nuit sert enfin à quelque chose.** En décembre, l'abeille est arrêtée 15 heures sur 24.
4. **L'image.** Les flammes, les traînées et le rayon de la Reine sont des effets émissifs (emissive
   + bloom, additive blending) : ils se lisent mieux sur un décor sombre.

### 11.3 Comment on joue : trois gestes

L'abeille se déplace et enchaîne ses coups de lame seule. Le joueur ne pilote pas, là non plus : il
frappe au bon moment.

| Geste | Coup | Quand |
|---|---|---|
| Balayer | La Ruée (dash) | Pour esquiver une attaque annoncée |
| Appui maintenu, puis lâcher | La Salve de dards à tête chercheuse | Quand les cibles sont verrouillées |
| Toucher | Le Coup de grâce | Quand le point faible s'ouvre |

- Un rêve dure environ 3 minutes : quatre vagues de frelons. Une main, un pouce.
- Sans toucher l'écran, le rêve se joue seul, comme dans les vidéos apportées par OshOEz. Il ne
  rapporte alors rien.
- Les frelons ne sont pas plus rapides que l'abeille (E5, section 3) : ils gagnent par l'embuscade
  et le nombre.
- L'exploration E9 dira si ces trois gestes tiennent sur téléphone. Le pilotage complet, au
  doigt, reste possible : c'est la décision 6 de la section 19.

### 11.4 Contre qui, et ce qu'on gagne

| Adversaire | Quand | Origine |
|---|---|---|
| Les frelons, en vagues | Chaque nuit | Cadrage §6.7, option A |
| **La Reine des frelons**, en trois phases | La nuit qui suit chaque arrivée, et les nuits de pleine lune | Agent |
| L'abeille d'un ami, pilotée par l'ordinateur : « rêver d'une amie » | Plus tard | Cadrage §6.7, option B |

On gagne des pièces d'armure, un score à soi, une ligne dans le carnet. Rien dans le voyage.

**Une nuit, une pièce.**

1. Chaque nuit réelle donne à la ruchée **un seul rêve qui compte**, quel que soit le nombre de ses
   abeilles. Gagné, il donne une pièce de la couleur de la nuit. Perdu, une pièce de Bricolo.
2. **La couleur de la nuit** vient des lieux où dorment ses abeilles : celle qui vole, celles du
   Rucher. Si plusieurs couleurs sont possibles, le joueur choisit.
3. **Une nuit manquée se garde.** Le carnet la note, avec ses couleurs. Le joueur la rêvera plus
   tard, une autre nuit, sans limite de nombre. Jouer chaque soir ou une fois par mois rapporte donc
   autant : l'absence ne coûte rien, ici non plus.
4. Après le rêve qui compte, on peut rêver encore, pour le score.
5. Tout réunir demande au moins 40 nuits (à régler).

| Panoplie | La couleur de la nuit | Ce qui est vrai |
|---|---|---|
| Garde de la Ruche | Le casque et le lance-dards sont donnés la première nuit. Le reste : une nuit en route, quelle qu'elle soit | — |
| Plein Vent | Une nuit de vent, 20 km/h ou plus là où dort une de ses abeilles | Le vent |
| Scarabée | Une nuit de pluie ou d'orage | La pluie |
| Lavande de Nuit | Une nuit où une de ses abeilles dort au Rucher de Valensole | Le lieu |
| Bricolo | Le rêve qui compte, **perdu** | — |
| Exo | Entier, comme le Méca : la nuit de la pleine lune, la veille ou le lendemain | La lune |
| Méca | Entier, à la première Reine vaincue | — |

- Les nuits vraies font le calendrier : aucune date n'est décidée par le jeu.
- **Perdre rapporte l'armure la plus drôle.** C'est la façon la plus nette de dire que perdre ne
  coûte rien.
- Chaque panoplie complète a un tempérament, dans le rêve seulement : Plein Vent recharge la ruée
  plus vite, Scarabée encaisse plus. À régler après E9.
- Le score et le multiplicateur restent à soi et à ses amis.
- Une carte postale peut se poster depuis un rêve : c'est la seule façon de montrer son armure.

Coût : lourd. C'est l'étape 6 du cadrage §10, après E9. **Le jeu tient sans le Rêve** : d'ici là, la
nuit offre la feuille d'étape, l'abeille qui dort, les lucioles et les fenêtres allumées (E7).

## 12. Le premier quart d'heure

Un samedi de mai, 10 heures. Le joueur a reçu un lien.

| Minute | Ce qui se passe |
|---|---|
| 0 | Le lien s'ouvre sur Valensole, maintenant, sous son vrai ciel. Des abeilles au Rucher. Un bouton : « Faire naître une abeille ». Aucune inscription |
| 1 | L'athlète apparaît. La Malle s'ouvre : 20 accessoires. Trois touchers l'habillent ; un bouton « Au hasard » aussi |
| 2 | Le pseudo : trois roues. « Miellette-du-Mistral » |
| 3 | La commune : « Où es-tu ? » Il tape trois lettres, ou touche « Me localiser » et choisit parmi cinq. Une phrase : « Ta position reste dans ton téléphone. » |
| 4 | Le numéro secret s'affiche : « C'est ta seule clé. Perdue, ta ruchée est perdue. » Il le copie |
| 5 | Le Bulletin de vol : « Vent dans le dos jusqu'à 16 h. De face demain. » Il touche « Maintenant » |
| 6 | L'Envol. Vue tunnel : elle file. Tableau de vol : « 25 + 6 = 31 km/h ». Il touche la vitesse : « Vrai : 25 km/h est la vitesse mesurée d'une abeille. » |
| 7 | Le premier tronçon est prêt (10 à 14 secondes de fabrique, E3). Le bouton Vision s'allume. Il l'ouvre : c'est son village, en facettes, la mairie au milieu |
| 8 | Il plie un arbre. Il en soulève un autre. Il presse un nuage : il pleut trois secondes |
| 10 | Pause : la vue se fige. Il cadre le clocher et poste sa première carte. « Cette carte montre d'où part ton abeille : seuls tes amis pourront l'ouvrir. » |
| 11 | Le Pronostic : « Où dormira-t-elle ce soir ? » Il touche un point du profil de l'étape |
| 12 | La Carte : la France est voilée, sauf la ligne et son chemin. « 37 abeilles en vol. » Il saisit le code d'un ami |
| 13 | Retour au tunnel. Il balaie sur l'abeille : un tonneau |
| 14 | Le jeu le laisse partir : « Elle vole sans toi. Ce soir, au coucher du soleil, sa feuille d'étape t'attend. » |
| 15 | Il ferme. Elle a déjà fait 5 km |

**S'il arrive de nuit**, l'abeille naît endormie. Les minutes 1 à 5 sont les mêmes ; il choisit « À
la prochaine aube ». C'est cet Envol validé qui lance la fabrique sur sa commune. Le bouton du
moment propose le Rêve : le casque de la Garde de la Ruche et le lance-dards lui sont donnés, et il
se bat trois minutes au-dessus de son village. Si le tronçon n'est pas encore prêt, le rêve se joue
au-dessus de Valensole. Au matin, elle est partie depuis deux heures : « Elle a décollé à 6 h 02.
Elle est à 52 km. »

## 13. Une journée type

Un mardi de juin. L'abeille, partie de Lille la veille à 14 heures, est au deuxième jour.

| Heure | Durée | Ce que fait le joueur |
|---|---|---|
| 7 h 40 | 1 min | Coup d'œil. Elle a décollé à 5 h 52 et rejoint la ligne à Paris. Bulletin : vent de nord-ouest l'après-midi, mistral le soir. Il pronostique Montélimar |
| 12 h 30 | 4 min | Visite. « Pendant ton absence » : trois buvettes, une averse, le sillage d'un ami. Il revoit l'averse, salue une abeille, poste la carte d'une rivière |
| 18 h 15 | 30 s | Coup d'œil. « 25 + 36 = 61 km/h ». Record de la ruchée |
| 21 h 40 | 3 min | Feuille d'étape : 533 km, pronostic à 10 km près. Un souvenir : les traits de vitesse, « rapportés d'un jour de grand vent » |
| 22 h 30 | 7 min | Le rêve de la nuit : il le perd, et rapporte une louche pour la panoplie Bricolo. Un second, pour le score |

Un quart d'heure dans la journée, en cinq fois. Aucune de ces visites n'était obligatoire.

Un jour où l'abeille est arrivée et où aucune sœur n'est partie : un coup d'œil au Rucher, un rêve
le soir. Ou rien, et rien n'est perdu.

## 14. Le lexique du jeu

Les noms anglais sont des propositions pour la traduction. « O-BEE-SSÉE » et « Hyperbzz » viennent
du cadrage.

### Le voyage

| Français | Anglais | Ce que c'est |
|---|---|---|
| La Ruchée | The Hive | Tout ce que garde un numéro secret : les sœurs, la Malle, les pots |
| Les Sœurs | Sisters | Les abeilles successives d'une ruchée |
| L'Envol | Take-off | Le choix de la commune et du moment |
| Le Bulletin de vol | Flight bulletin | Le vent et le ciel des 48 heures à venir |
| La Bretelle | The Feeder | Le raccordement, de la commune à la ligne |
| La Manche à air | The Windsock | Le tube : il abrite, il canalise le vent |
| Les Buvettes | Nectar bars | Les haltes de 10 minutes, tous les 50 km |
| L'Étape | Stage | Une journée de vol, du lever au coucher |

### Le regard

| Français | Anglais | Ce que c'est |
|---|---|---|
| Le Coup d'œil, la Visite | Glance, Visit | Les deux façons de passer : 30 secondes, 5 minutes |
| Le Tableau de vol | Flight deck | Les cinq valeurs de la vue tunnel |
| Le Bouton du moment | Moment button | Le bouton qui change avec le soleil |
| Le Carnet de bord | Logbook | Le journal écrit par le serveur, qui se rejoue |
| La Feuille d'étape | Stage sheet | Le bilan du soir |
| Les Cinq moments | Five moments | Les instants de l'étape à revoir |
| Vrai ou pour de faux | Real or pretend | La bulle qui dit d'où vient chaque valeur |
| Les Figures | Tricks | Tonneau, vrille, looping |

### Ce qu'on garde, ce qu'on échange

| Français | Anglais | Ce que c'est |
|---|---|---|
| La Malle | The Trunk | Les accessoires de la ruchée |
| Les Souvenirs, le Tampon | Keepsakes, Stamp | Un accessoire rapporté, et sa provenance |
| Le Passeport | Passport | Les communes survolées |
| La Carte postale, la Danse | Postcard, Waggle | Un instant rouvert par un lien ; son arrivée chez un ami |
| Le Pronostic, « Fine mouche » | The Guess, “Sharp eye” | « Où dormira-t-elle ce soir ? » ; son souvenir |
| L'Essaim | The Swarm | Les amis |
| Le Salut, le Dortoir, le Sillage | Wave, Dorm, Slipstream | Les trois rencontres différées |
| La Livrée, le Sceau de cire | Livery, Wax seal | Un pack aux couleurs d'une maison ; son code à usage unique |

### La nuit et l'arrivée

| Français | Anglais | Ce que c'est |
|---|---|---|
| L'Entre-chien-et-loup, le Réveil | Dusk, Wake-up | Les deux crépuscules civils |
| Le Rêve | The Dream | Le mode combat |
| La Nuit de la Reine | Queen's Night | Le rêve du boss |
| La Panoplie | Panoply | Les pièces d'une armure |
| Les Nuits gardées | Kept nights | Les nuits non rêvées, à rêver plus tard |
| Le Terminus, la Sortie | The Terminus, the Way Out | Le bout du tube, où finit le voyage ; le vol libre qui suit |
| L'Étiquette, la Miellerie | Label, Honey house | Le voyage scellé, à deux faces ; la collection des pots |
| Le Dé à coudre, le Pot, la Jarre | Thimble, Jar, Crock | Les trois tailles de pot, selon la distance |
| Le Rucher de Valensole, la Grappe | Valensole Apiary, the Cluster | Le lieu commun des arrivées ; son état par grand froid |
| La Grande Miellée, le Millésime | The Great Honeyflow, Vintage | Le mois de la floraison ; sa note, commune à tous |

## 15. Ce que chaque système coûte

| Système | Pièces touchées | Coût | Tient sans les autres ? |
|---|---|---|---|
| Tableau de vol, Bouton du moment | Moteur | Léger | Oui : c'est le noyau |
| Carnet qui se rejoue, Feuille d'étape | Serveur, moteur | Moyen | Oui : c'est le noyau |
| Envol et Bulletin de vol | Serveur, appels météo | Moyen | Oui |
| Pronostic, Buvettes, Salut, Dortoir, Sillage | Serveur | Léger chacun | Oui |
| Carte postale vivante | Serveur, moteur | Moyen | Demande le rejeu du carnet |
| Souvenirs et Malle | Serveur, textes | Moyen | Oui |
| Ruchée, Rucher, Étiquette | Serveur, moteur | Moyen | Oui |
| Grande Miellée, Pot, Millésime | Serveur, familles d'objets | Léger à moyen | Demande le Rucher |
| Sceau de cire | Serveur | Léger | Oui |
| Le Rêve | Moteur, modèles, E9 | Lourd | Oui : il vient en dernier |

## 16. Ce que je contesterais

Rien de ceci n'est contourné dans le document : les règles ci-dessus tiennent avec le cadrage tel
qu'il est.

| Dans le cadrage | Ma raison | Ce que je propose |
|---|---|---|
| « Plusieurs jours » (§4, déjà marqué « à revoir ») | Faux depuis Lyon en juin : 9 h 17. L'allonger par de longues haltes trahirait « des durées réalistes ». Le séjour au Rucher ne compte pas : il n'a pas de fin | Dire : « de quelques heures à une semaine » |
| Le serveur garde « point et heure de départ » (§6.4) | E8 montre que ces valeurs suffisent à désigner une commune. Ce qu'on ne garde pas ne fuit pas | Je m'aligne : il les garde, et ne les envoie qu'au joueur et à ses amis (section 6.6). À rouvrir quand OshOEz validera E8 : les oublier un temps après l'arrivée |
| « Depuis sa position actuelle », « la commune du joueur » (§2, §6.4) | Le jeu ne peut pas le vérifier sans lire la position, ce qu'E8 écarte | Je m'aligne : la règle tient sur la parole du joueur. Les trois règles de la section 9.3 rendent la triche sans intérêt |
| Le vent entier, sans plafond (§4, décidé par OshOEz) | La vitesse devient une affaire de chance, et E5 montre que l'abeille compense. Près de Lyon, des heures à 5 km/h peuvent lasser | Je ne le conteste pas : j'en fais le cœur (Bulletin, Pronostic, manche à air). Mais il interdit tout classement au temps |
| « Un numéro secret vaut une seule abeille » (§6.4, choix de Claude) | Après l'arrivée, il ne reste rien à faire avec ce numéro | Un numéro = une ruchée. Conséquence sur une décision d'OshOEz : un numéro perdu fait perdre de plus en plus. Le jeu doit le redire à chaque Envol |
| Les objets déplacés ne se partagent pas (§3, §4) | Le geste le plus créatif du jeu ne se montre à personne | Plus tard : une carte postale pourrait porter dix objets déplacés, quelques nombres dans le lien, sans monde partagé |
| « Des données extérieures qui accélèrent l'abeille » (§3, objectif pour plus tard) | Cela heurte le pilier 2 si la donnée récompense l'assiduité | La porte reste ouverte : un terme de plus dans la formule du vent, plafonné, facultatif. Qu'elles nourrissent les stats ne pose aucun problème |
| Le combat dans un jeu contemplatif (§6.7, décidé par OshOEz) | Deux jeux dans un : le risque est réel | Je ne le conteste pas : je le range dans la nuit. S'il doit se jouer de jour, le ton du voyage est à redéfendre |

## 17. Les risques de design

Ce qui peut ennuyer :

1. **Le jour, il n'y a « rien à faire ».** C'est voulu, mais le coup d'œil doit être neuf à chaque
   fois. Si l'écran d'ouverture déçoit, tout le jeu déçoit.
2. **Le vent de face.** Une étape à 5 km/h pendant six heures est un vrai moment de voyage, ou un
   ennui : seul un essai le dira.
3. **L'hiver.** Quinze heures d'arrêt par jour. Les Cinq moments et le Rêve portent tout.
4. **Les voyages trop courts.** 987 communes du Sud-Est rejoignent la ligne à son dernier point (E8,
   section 7) : quelques heures de vol, jamais visibles des inconnus.
5. **L'attente du Rêve.** Le combat vient en dernier dans le plan. D'ici là, la nuit est calme.

Ce qui peut casser le ton contemplatif :

1. **Le Rêve qui déborde sur le jour** : une armure portée en vol, un score affiché dans le tunnel.
2. **Le Pronostic qui devient un pari**, ou un classement qui s'installe par la petite porte.
3. **Les souvenirs qui deviennent une liste de corvées**, si les pistes sont trop précises.
4. **La Grande Miellée vécue comme un événement à ne pas rater.** D'où : un mois entier, et un pot
   qui se remplit sans le joueur.
5. **Les Figures et les Saluts en rafale**, qui changeraient le tube en cour de récréation.

## 18. À prototyper en premier

Dans cet ordre. Les deux premiers répondent à la seule question qui compte : a-t-on envie de revenir ?

| # | Essai | Ce qu'on veut savoir | Matière existante |
|---|---|---|---|
| 1 | Le Coup d'œil : l'écran d'ouverture | Trente secondes, quatre fois par jour : est-ce que ça suffit, est-ce que ça donne envie ? | L'assemblage de Valensole, les scénarios météo d'E4 |
| 2 | Une Feuille d'étape et ses Cinq moments | Un instant rejoué à partir de vingt nombres ressemble-t-il à l'instant vécu ? | Le tronçon d'E3 |
| 3 | Le Bulletin et le Pronostic, sur papier | Devine-t-on à 20 km près ? Est-ce un jeu, ou un tirage au sort ? | Les relevés horaires de 2025 et 2026 (E4) |
| 4 | Une carte postale vivante | Un lien ouvre-t-il le lieu en moins de 5 secondes sur téléphone ? | Le tronçon d'E3, le poids mesuré |
| 5 | Le Rêve à trois gestes | Un pouce suffit-il ? La nuit tient-elle la cadence ? | C'est l'exploration E9, déjà prévue |

### Une question pour OshOEz : par quoi commence-t-on ?

Le cadrage §10 commence par « les derniers kilomètres avant Valensole ». Sur ces kilomètres, il n'y
a ni nuit, ni étape, ni feuille d'étape : les essais 1 et 2 n'y tiennent pas tels quels. Voici trois
façons d'essayer « l'envie de revenir » sans toute la ligne. **Ce document ne tranche pas** : c'est
un choix de plan, qui revient à OshOEz.

| Option | Ce qu'on essaie | Ce que ça coûte | Ce que ça ne dit pas |
|---|---|---|---|
| A. Le temps accéléré, sur le tronçon existant | Une journée entière en dix minutes, en boucle sur le kilomètre de Valensole : lever, vol, coucher, feuille d'étape | Le moins : presque tout existe | Si l'on revient vraiment quatre fois par jour. Le vrai temps manque |
| B. Un voyage fantôme, en vrai temps | Le serveur fait voler une abeille sur toute la ligne, sous la vraie météo, sans paysage : vue tunnel, tableau de vol, carnet, feuille d'étape. Le mode vision ne s'ouvre qu'à Valensole | Un serveur de jeu minimal, et plusieurs jours d'essai | Ce que vaut le rejeu d'un moment ailleurs qu'à Valensole |
| C. La ligne d'abord, depuis Lyon | Le vrai jeu, sur 232 km | Le plus : la fabrique à l'échelle | Rien, mais tard |

L'option B s'appuie sur une règle du cadrage §6.4 : sans tronçon prêt, le joueur a la vue tunnel.

Le téléphone le plus ancien à viser reste, lui aussi, une question pour OshOEz (passation,
question 1) : ce document n'y répond pas.

## 19. Les décisions à faire valider

Les plus structurantes d'abord. La recommandation est celle de l'agent.

| # | Décision | Recommandation | Section |
|---|---|---|---|
| 1 | La direction : A, B ou C | A, « Elle vole sans toi » | 2 |
| 2 | Le joueur pilote-t-il ? | Non : seul l'Envol change l'heure d'arrivée. Deux choix : maintenant, ou à la prochaine aube | 5.1 |
| 3 | Après l'arrivée | Elle reste au Rucher, une sœur part ; un numéro = une ruchée | 9.3 |
| 4 | La lavande hors saison | La vérité : en fleur du 21 juin au 21 juillet | 7.5, 9.5 |
| 5 | La place du combat | Le Rêve, la nuit seulement | 11.1 |
| 6 | Les commandes du combat | Trois gestes ; à confirmer par E9 | 11.3 |
| 7 | Comment s'obtiennent les armures | Une nuit, une pièce, selon les nuits vraies ; Bricolo en perdant | 11.4 |
| 8 | La progression | Des souvenirs de faits vrais, en neuf familles ; ni monnaie, ni hasard | 8.1 |
| 9 | La durée et les haltes | Ne pas allonger ; des buvettes de 10 minutes | 7.1, 7.2 |
| 10 | Entre joueurs | Cartes postales, pas de texte ; pseudo composé | 10 |
| 11 | La preuve pour la Livrée | Le sceau à usage unique | 8.3 |
| 12 | Le jeu appelle-t-il le joueur ? | Jamais : ni notification, ni classement | 3.2 |

Décisions ajoutées après la relecture du constructeur :

| # | Décision | Recommandation | Section |
|---|---|---|---|
| 13 | Une nuit manquée est-elle perdue ? | Non : elle se garde, et se rêve plus tard | 11.4 |
| 14 | Les voyages courts | Aucune distance minimale ; un Envol par jour, un pot à la taille du voyage | 9.2, 9.3 |
| 15 | L'arrivée par mauvais temps | Le voyage finit au Terminus ; la Sortie attend le vrai temps | 9.1 |
| 16 | Le niveau du pot | Heures de butinage ÷ heures de jour du mois ; un pot par abeille, pour toujours | 9.5 |
| 17 | Le lieu de départ | La commune où se trouve le joueur, sur sa parole | 5.1 |
| 18 | L'étiquette | Deux faces : entière pour les amis, publique pour tous | 9.2 |
| 19 | Les ajouts à la présence légère | Le Sillage dès le départ ; Salut, Dortoir, Carte épinglée, Pronostic entre amis facultatifs | 10 |
| 20 | Le contenu du lancement | Les 20 accessoires de départ ; les 5 pilotes en premiers souvenirs s'ils sont validés ; rien d'autre n'est promis | 8.1 |

Décisions plus petites :

| # | Décision | Recommandation | Section |
|---|---|---|---|
| 21 | La fiction du tube | Une manche à air | 3.3 |
| 22 | La définition de la nuit | Du coucher au lever ; crépuscule civil en transition | 7.3 |
| 23 | Le sommeil | Tête basse, sans paupières | 7.3 |
| 24 | Les armures hors du rêve | Jamais ; seule une carte postale postée depuis un rêve les montre | 8.2 |
| 25 | La Reine | La nuit d'arrivée, et à la pleine lune | 11.4 |
| 26 | La Couronne de lavande | Seulement pour une arrivée en fleur | 9.5 |
| 27 | Une ruchée s'efface-t-elle un jour ? | Non, jamais d'elle-même ; à faire relire pour le RGPD | 5.6 |
| 28 | Le Pronostic, les Figures | Oui au premier, ouvert du Réveil à midi ; les secondes peuvent attendre | 5.3, 5.5 |

Deux questions restent entières à OshOEz, sans recommandation de ce document : par quoi l'on
commence à construire (section 18), et le téléphone le plus ancien à viser.

### Les points de la section 9 du cadrage

| Point à décider « lors de l'étape des règles » | Réponse |
|---|---|
| Ce que le joueur fait : boutons d'action, stats | Sections 5 et 6 |
| Les accessoires, ceux qui se débloquent en route | Section 8.1 |
| La preuve d'appartenance pour le pack | Section 8.3 |
| L'arrivée, et la saison de la lavande | Sections 7.5 et 9 |
| La définition exacte de la nuit | Section 7.3 |
| Le combat : contre qui, commandes, armure, gain | Section 11 |

### Les questions ouvertes de la passation

| # | Question | Position de ce document |
|---|---|---|
| 2 | Des haltes ? Dire que l'endurance est inventée ? | Des buvettes de 10 minutes ; oui, partout (sections 7.2 et 6.5) |
| 3 | La nuit commence-t-elle au coucher du soleil ? | Oui (section 7.3) |
| 4 | Sans publicité ni abonnement ? | Oui : c'est dans l'anti-jeu (section 3.2) |
| 9 | Comment dort l'abeille ? | Tête basse, sans paupières (section 7.3) |
| 12, 13, 14 | Le doigt sur un arbre, les nuages, les oiseaux | D'accord avec E7 : les deux gestes ; oui, comme un jouet ; par moments |
| 16 | Que voit un inconnu du départ ? | Le département au plus, avec les garde-fous d'E8 (section 6.6) |
| 20 | Contre qui se bat-on ? | L'ordinateur, puis l'abeille d'un ami (section 11.4) |
| 21 | La preuve d'appartenance | Le Sceau de cire (section 8.3) |

## 20. Ce qui n'est pas vérifié

**Rien n'a été joué.** Tout ce document est une conception sur papier, et aucun service extérieur
n'a été consulté pour l'écrire.

| Sujet | Ce qui n'est pas vérifié |
|---|---|
| Les dates de floraison | « Du 21 juin au 21 juillet » est calé sur une phrase de la passation, pas sur une source. La date de la coupe non plus |
| Les faits d'abeille cités « de mémoire » | La danse frétillante, l'absence de paupières |
| Les durées | Les tableaux d'E5 sont sans vent, ou avec la moitié du vent : aucune durée n'est recalculée avec le vent entier. Celles depuis Brest sont approximatives |
| La justesse du Bulletin | Le modèle lisse les pointes de vent : 50,9 km/h mesurés, 38,1 prévus (E4). Personne n'a mesuré l'écart sur une heure d'arrivée, ni la part d'un voyage que couvrent 48 heures de prévision |
| Le rejeu d'un instant | Qu'une vingtaine de nombres suffisent à retrouver un moment n'est pas essayé. Les oiseaux et les objets déplacés n'y seront pas |
| Le pot | Les 470 heures de jour du mois sont un calcul approché de l'agent. La part butinable d'un vrai mois de floraison n'est pas mesurée : les relevés de la station de Valensole (E4) le permettraient |
| L'attente au Terminus | Combien de temps une abeille attendrait en hiver avant 10 °C, sans pluie : non calculé. Un tiers des heures est sous 10 °C à Valensole (E4) |
| Les nuits | Le nombre de nuits de vent, de pluie et de pleine lune par mois, donc le temps réel pour réunir les armures. La phase de la lune vient d'une bibliothèque qu'E4 recommande sans l'avoir exécutée |
| Le Rêve | Les trois gestes et la cadence de nuit sur téléphone : tout attend E9 |
| Les souvenirs | Le rangement des 200 objets en neuf familles est fait sur les titres du catalogue, pas objet par objet. Les 5 pilotes du lot 0 n'ont pas été revus |
| Les coûts | Les appels météo du Bulletin et du Rucher ; le poids des Cinq moments sur un forfait ; l'affichage du Rucher sur téléphone |
| Le droit | Le lien d'une carte postale ou d'une étiquette, la conservation sans limite d'une ruchée, le sceau. Aucune lecture juridique |
| Les rythmes | Les seuils des trois tailles de pot, 100 km par objet de garde-robe, 40 nuits pour les armures, 20 km/h pour une « nuit de vent » : des valeurs de départ |
