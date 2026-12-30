# Hyperbzz — règles du jeu

> **La conception des [villages abeilles](2026-12-27-villages-abeilles-design.md) (2026-12-27) l'emporte sur ce document** là où les deux se contredisent. Chaque section touchée le dit à sa
> première ligne ; son texte d'origine reste, pour mémoire. « La réponse courte », la boucle, le premier quart d'heure et la journée type (sections 13 et 14)
> décrivent encore l'ancienne règle du matin et du soir.

Date : 2026-12-26. Statut : **direction et règles principales décidées par OshOEz le 2026-12-26** ;
le reste est proposé par l'agent et marqué comme tel. Troisième version : elle remplace la
proposition du matin et sa correction, après les réponses d'OshOEz sur la page de revue et dans son
message. Ses réponses suivantes y sont reportées : les combats, le Réveil, la course au souffle, les
tenues de plombier, le vol libre, les vieux téléphones ; puis les boosts tirés au hasard, le cercle
qui se resserre, la jauge d'énergie et le café du Réveil. Plus aucune question ne l'attend, hors
celles qu'il a reportées.

Ce document répond à l'étape 3 du
[document d'orientations](2026-12-26-hyperbzz-orientations-design.md), appelé ici « le cadrage » :
les règles du jeu. Ce n'est ni un plan de construction, ni du code.

## La réponse courte

1. **La direction A est retenue : « Elle vole sans toi ».** Une fois lancée, ton abeille vole en
   temps réel, que tu regardes ou non. Tu ne la pilotes pas en route.
2. **Le matin, c'est toi qui la fais repartir.** Au coucher du soleil, elle se pose seule. Le
   lendemain, elle t'attend à la terrasse d'un petit chalet, un café à la main. Revenir tard,
   c'est du temps de vol perdu.
3. **Il se passe des choses sur le chemin, quand tu regardes.** Des frelons en embuscade, des
   objets au bord de la route. Pas à chaque visite. Armures et accessoires sont du butin.
4. **Le combat est un jeu de rythme.** Elle se déplace seule. Sur chaque zone d'attaque, un cercle
   se resserre : tu touches au bon moment. Réussis à la suite, les coups font un combo. Manqué :
   le frelon frappe.
5. **Un coup reçu coûte de l'énergie, et il en faut pour avancer.** À zéro, elle se couche en
   plein jour et ne repart qu'au Réveil suivant.
6. **Chaque soir, une feuille d'étape** et cinq moments à revoir, choisis par une règle calculable
   (section 6.5).
7. **À Valensole, elle sort du tube et tu la pilotes toi-même**, en vol libre, dès le premier
   lot. La lavande est toujours violette. Elle reste au Rucher ; une sœur peut partir.
8. **Des mini-jeux entre amis**, à commencer par la course au souffle : dans un stade, on
   souffle dans le micro pour lancer son abeille, départ arrêté. Le gagnant reçoit un boost tiré
   au hasard parmi trois.
9. **Rien n'est écarté par principe.** Pseudo libre, classement entre tous, rappels, séries
   quotidiennes : chaque option est donnée avec son coût, et OshOEz tranche.
10. **Premier chantier : la ligne depuis Lyon** (section 18). Plus aucune question n'attend
    OshOEz, hors celles qu'il a reportées (section 19).

## La boucle de jeu

```text
   LE MATIN — elle t'attend, un café à la terrasse du chalet
   ┌──────────────────────────────────────────────────────────────────┐
   │  Bulletin du jour ──► le Réveil : énergie pleine, elle décolle   │
   └───────────────────────────────┬──────────────────────────────────┘
                                   ▼
   LE JOUR — elle vole sans toi : 25 km/h + le vrai vent
   ┌──────────────────────────────────────────────────────────────────┐
   │  coup d'œil (30 s) ──► visite (5 min)                            │
   │  devant toi, pas à chaque fois :                                 │
   │      des frelons en embuscade ──► combat au rythme ──► butin     │
   │          coup manqué ──► le frelon frappe ──► énergie en moins   │
   │      un objet au bord de la route ──► tu le touches              │
   │  un ami en ligne ──► le stade ──► course au souffle ──► boost    │
   └───────────────┬───────────────────────────────┬──────────────────┘
                   ▼ énergie à zéro                ▼ coucher du soleil
        elle se couche en plein jour        elle se pose seule
                   └───────────────┬───────────────┘
                                   ▼
        la Feuille d'étape : les chiffres, cinq moments à revoir
                                   ▼
             … le lendemain : elle attend que tu reviennes …
                                   ▼
   VALENSOLE — le Terminus ──► la Sortie ──► le vol libre, à ta main
                                   │
                un pot et son étiquette ──► le Rucher ──► une sœur part
```

## Comment lire ce document

Chaque règle porte sa source.

| Marque | Sens |
|---|---|
| **OshOEz** | Décidé par OshOEz le 2026-12-26, dans son message ou sur la page de revue des règles |
| **Cadrage §4** | Décidé dans le document d'orientations, section citée |
| **E3 à E8** | Résultat ou recommandation d'une exploration, pas encore validé |
| **Agent** | Choix de l'agent : proposé ici, à corriger librement |

- Les noms et les phrases cités sont des propositions : dans le jeu, tout texte passe par les
  fichiers de traduction, en français et en anglais.
- Les villes citées en exemple sont indicatives : le tracé de la ligne n'est pas arrêté (passation).
- Les coûts sont donnés en trois tailles : **léger** (une règle du serveur ou un écran), **moyen**
  (une pièce nouvelle dans le moteur ou le serveur), **lourd** (un chantier à part).

## 1. Ce qu'OshOEz a décidé le 2026-12-26

Ses mots, et la règle qui en découle.

| Ses mots | Règle | Section |
|---|---|---|
| « On part sur A. » | La direction « Elle vole sans toi » | 2 |
| « Il se couche tout seul et il faut se reconnecter le matin pour le faire partir. » | Le Réveil | 5.1 |
| « Les combats je suis pas trop d'accord de les faire en rêve. Je pensais rencontrer les méchants sur le chemin. » | Des adversaires en route | 8 |
| « On va commencer en déplacement automatique avec des zones d'attaque (avec des combos) et on verra un lot suivant pour les full combats. » | Le combat, premier lot | 8.2 |
| « On loot dans les combats et sur le chemin (on peut voir des trucs sur le côté de la route si on regarde), on clique dessus en passant à côté. » | Le butin | 9 |
| « Pour l'arrivée à Valensole, je pense qu'on sort du tube et on peut voler librement. On va réutiliser les contrôles et gameplay des combats pour se déplacer manuellement. » | Le vol libre | 10.2 |
| « Pseudo libre ok. Notifications on verra, séries quotidiennes pourquoi pas. Boutons pour accélérer pas chaud mais on peut gagner des boosts dans les mini jeux. » | Pseudo, rappels, séries, boosts | 5.3, 11.4, 12 |
| « Pas mal mais comment on sait quels sont les bons moments à montrer ? » | La règle des Cinq moments | 6.5 |
| Le pot : « on verra ce qu'on fera pour finir mais pour le moment faisons simple ». | Un pot par arrivée, provisoire | 10.4 |

Ses réponses suivantes, le même jour :

| Ses mots | Règle | Section |
|---|---|---|
| « Il n'y a pas de spawn de combat si je suis pas devant. Mais non plus les combats arrivent pas tout le temps quand je suis devant. » | Les embuscades : devant le joueur seulement, et pas à chaque fois | 8.4 |
| « Oui si je me reconnecte pas pour lancer le matin ça repart pas. S'il se reconnecte plus tard il se relance à l'heure du redépart et le user a perdu du temps. » | Le Réveil, sans variante | 5.1 |
| « En fait on rentre dans un stade de mini jeu de course au souffle. Et on part de 0 km et on souffle pour donner de la vitesse, il y a de l'inertie dans des abeilles si on arrête de souffler. » | Le stade, le départ arrêté, l'inertie | 11.1 |
| Deux tenues de plombier, casquette et salopette, une rouge et une verte : « on va pas faire comme eux ». | Les tenues de plombier | 11.5 |
| Le vol libre piloté à Valensole : « dès le premier lot ». | Les commandes de vol se construisent au premier lot | 10.2 |
| « On traitera les vieux téléphones après, je sais pas là. » | Question reportée | 19 |

Ses dernières réponses, le même jour :

| Ses mots | Règle | Section |
|---|---|---|
| Il coche « les trois » boosts : « Pour les 3 boost il loot au hasard. » | Trois boosts ; le gagnant en reçoit un, tiré au hasard | 11.4 |
| « Pour les cercles je veux que les cercles se resserrent vers le cercle optimal de la zone et si on clique au bon moment on hit (avec de la tolérance) sinon on manque et l'ennemi nous tape. Il y a des combos. » | Le cercle qui se resserre | 8.2 |
| « Ça diminue la jauge d'énergie qui est nécessaire pour avancer. Ça fait que si on fait trop de combats où on se fait hit on a plus d'énergie pour avancer et on va se coucher en pleine journée. » | La jauge d'énergie | 8.3 |
| « Pour le réveil où elle attend de repartir, on doit avoir une animation où on la voit prendre un café sur une terrasse d'un petit chalet. » | Le café du matin | 5.8 |
| Devant la maquette de deux habillages, pour le tableau de vol puis pour la feuille d'étape : « A et A » | La carte de voyage | 6.7 |
| En mode vision, on doit pouvoir voir un peu le tube, transparent, par une commande | « Tube dans le paysage », dans « Paramètres » | 5.5 |

Ses réponses sur la page de revue :

| Question de la page | Sa réponse | Section |
|---|---|---|
| Pilotes-tu ton abeille ? | Non, sauf l'heure du départ | 5.1 |
| Après l'arrivée | Elle reste au Rucher, une sœur part ; un numéro garde une ruchée | 10.3 |
| La lavande | Toujours violette | 7.4 |
| Le combat | À toute heure ; trois gestes, un pouce. Précisé ensuite par son message : un cercle qui se resserre, un seul geste | 8.2, 8.3 |
| Un voyage court en été | On n'ajoute rien : pas de haltes | 7.1 |
| Entre joueurs | Pseudo libre, pas de discussion ; le Sillage seulement | 12 |
| Rappels, classement | Des rappels et un classement entre tous | 12 |
| Une occasion manquée | Elle est perdue, mais elle revient | 8.5, 9.2 |
| Les petits voyages | Aucune règle | 10.3 |
| La sortie du tube | Elle attendait un temps volable ; depuis le 2026-12-28, rien ne la retient | 10.1 |
| Le lieu de départ | Là où tu es | 5.1 |
| L'étiquette | Entière, visible de tous | 10.4 |
| L'ouverture du jeu | Les 200 accessoires sont annoncés | 9.4 |
| Le pack aux couleurs de Nobori Partners | Un sceau à usage unique | 9.5 |
| Le premier chantier | La ligne d'abord, depuis Lyon | 18 |
| Les armures | Par les rêves, selon les vraies nuits ; remplacé par son message : du butin | 9.3 |
| Les accessoires | Des souvenirs ; remplacé par son message : du butin | 9 |
| Le pot | Au prorata du vrai temps, un pot par abeille ; remplacé par son message : simple pour le moment | 10.4 |

Quand son message et ses coches se contredisaient, le message a été suivi : les armures et les
accessoires sont du butin, et non plus des gains de rêve ou des souvenirs ; le pot reste simple.

## 2. La direction

**A, « Elle vole sans toi », retenue par OshOEz.** Un jeu de compagnie en temps réel : l'abeille
vit son voyage, le joueur la lance chaque matin, la regarde, combat et ramasse sur le chemin.

| Direction écartée | Ce qu'elle proposait |
|---|---|
| B. « Le Routeur » | Diriger le voyage chaque jour selon les prévisions, et comparer les temps |
| C. « La Grande Ruche » | Nourrir une ruche commune par des objectifs collectifs |

## 3. Les piliers et la fiction

| Pilier | Règle | Source |
|---|---|---|
| **1. Pour de vrai** | Le lieu, le ciel, le vent, la vitesse et la nuit sont vrais. La lavande, elle, est toujours en fleur | Cadrage §1 à §4 ; lavande : OshOEz |
| **2. Elle vole sans toi, mais c'est toi qui la réveilles** | Le jour lui appartient. Le matin t'appartient | OshOEz |
| **3. Le chemin est habité** | Des frelons à combattre, des objets à trouver, des amis à défier | OshOEz |

La fiction, en trois phrases (Agent) :

1. **Le tube est une manche à air.** Il abrite de la pluie et du froid, mais il canalise le vent :
   d'où le vent entier (cadrage §4). La course au souffle d'OshOEz en est le jouet : un tube mis
   sous pression comme une sarbacane.
2. **La vitesse est vraie, l'endurance vient du tube** (E5, section 9). Voler ne la fatigue
   pas : ce sont les coups des frelons qui entament son énergie.
3. **Les frelons guettent la ligne.** Le frelon est le prédateur réel des abeilles (cadrage §6.7).

## 4. Les boucles

| Échelle | Nom | Ce que fait le joueur | Ce que le jeu lui donne |
|---|---|---|---|
| 30 secondes | **Le Coup d'œil** | Il ouvre, regarde, referme | Où elle est, à quelle vitesse, sous quel ciel, la dernière ligne du carnet |
| 5 minutes | **La Visite** | Il ouvre le mode vision, touche le décor, ramasse un objet, combat une embuscade s'il en vient une | Du butin, un moment à lui |
| Un jour | **L'Étape** | Le matin, il la réveille et pronostique. Le soir, il lit la feuille d'étape | Un rendez-vous réglé sur le soleil |
| Un voyage | **L'O-BEE-SSÉE** | Des étapes, des embuscades, Valensole, la Reine | Un pot, une étiquette, une abeille de plus au Rucher |
| Une année | **La Ruchée** | Des sœurs partent l'une après l'autre, de là où il se trouve | Un Sac à dos qui se remplit, un Rucher qui se peuple |

## 5. Le matin et le voyage

### 5.1 L'Envol et le Réveil

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : le Réveil disparaît. Elle vole d'un village au suivant, se pose au village choisi, à toute heure, et repart quand le joueur veut, si l'énergie
> suffit. Aucun temps n'est perdu. Le bulletin dit sa jauge et les haltes à portée.

| Règle | Source |
|---|---|
| Chaque sœur part de la commune où se trouve le joueur. Il la déclare lui-même : un champ, ou le bouton « Me localiser », qui en propose cinq | OshOEz (« là où tu es ») ; cadrage §6.4 ; E8 |
| Le joueur ne pilote pas en route. Sa seule décision est l'heure du départ | OshOEz |
| Au coucher du soleil, l'abeille se pose seule | OshOEz ; cadrage §4 |
| Le matin, elle ne repart pas sans le joueur. Il doit se reconnecter : c'est **le Réveil** | OshOEz |
| S'il se reconnecte plus tard, elle repart à ce moment-là. Le temps écoulé depuis le lever du soleil est perdu | OshOEz |
| Le premier matin compte comme les autres : l'attente commence au lever du soleil, ou à sa naissance si elle est née plus tard. Pour une sœur, sa naissance est l'instant où elle est envoyée | Agent |
| Tant qu'elle attend le Réveil, on la voit prendre un café sur la terrasse d'un petit chalet (section 5.8) | OshOEz |
| Le Réveil est possible du lever au coucher du soleil. Aucun départ ne se programme la veille | Agent (lecture de sa règle) |
| Une fois réveillée, elle vole jusqu'au coucher du soleil, ou jusqu'à ce que l'énergie manque (section 8.3). On ne la rappelle pas | Agent ; énergie : OshOEz |

- **Le jeu ne vérifie pas la commune**, et ne le peut pas : la position ne quitte pas le téléphone
  (E8). La règle tient sur la parole du joueur. Hors de métropole : un départ d'adoption (E8, non
  validé).
- **Inscrire la commune lance la fabrique** sur les premiers kilomètres (cadrage §6.4). Rien
  d'autre ne la lance : ni un combat, ni une balade.

**Ce que cela fait au Bulletin de vol** (Agent). Il s'ouvre à chaque reconnexion, tant qu'elle
n'est pas réveillée :

1. le temps déjà perdu : « Le soleil est levé depuis 1 h 18. 32 km de vol perdus. » ;
2. le vent du jour et celui du lendemain, heure par heure, en une bande « pousse / freine »
   (portée de 48 heures : E4) ;
3. ce qui reste : « Réveillée maintenant : 13 h 50 de vol, environ 380 km. » ;
4. le choix du joueur : la réveiller tout de suite, ou attendre exprès un meilleur vent, cet
   après-midi ou demain.

**Ce que cela fait à l'heure d'arrivée estimée** (Agent) :

- Le serveur ne sait pas quand le joueur reviendra. Une fois l'abeille réveillée, il annonce le
  soir même : « Elle se posera vers Valence, à 21 h 08. »
- Pour Valensole, il compte en étapes, sous une hypothèse écrite : « Valensole dans 2 étapes, si
  tu la réveilles au lever du soleil. »
- Chaque Réveil tardif et chaque jour de repos décalent cette estimation. Elle est recalculée à
  chaque Réveil.
- Au-delà de 48 heures, le vent n'est pas prévu (E4) : les étapes lointaines sont comptées à
  25 km/h.
- Si l'énergie tombe à zéro, elle se couche sur place : l'annonce du soir est remplacée, et
  l'estimation refaite (section 8.3).

Coût : léger. Le serveur n'avance que les abeilles réveillées.

### 5.2 Trois jours d'absence

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : en vol, elle continue jusqu'au village choisi, puis se repose à l'auberge ; sa jauge remonte sans le joueur.

- L'abeille reste où elle s'est posée. Rien ne se perd : ni position, ni butin, ni Sac à dos.
- Le carnet note « jour de repos ». Les amis la voient à l'arrêt.
- Le voyage dure plus longtemps. C'est le seul coût. Un Lyon → Valensole fait en une journée par
  un joueur matinal peut en prendre quatre pour un joueur absent.
- Aucun combat et aucun objet ne sont manqués : ils n'existent que devant le joueur (section 8.4).
  La jauge d'énergie ne baisse donc pas.
- La série de matins s'arrête (section 5.3).

### 5.3 La série de matins et les rappels

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : il n'y a plus de matin imposé. La série et les rappels sont à repenser.

OshOEz a dit « pourquoi pas » pour les séries et « on verra » pour les notifications : elles sont
décrites, pas décidées.

**À quoi sert un rappel** : avec la règle du Réveil, seule la reconnexion fait avancer le voyage.
Le rappel du lever est ce qui épargne les heures de vol perdues. Sans lui, le joueur doit y penser
seul.

| Mécanique | Ce que vit le joueur | Ce qu'elle coûte |
|---|---|---|
| **La Série de matins** | Un compteur des jours de suite où il a réveillé son abeille. Tous les trois matins, un objet ou un boost | Léger. À régler : ce que fait un jour de repos choisi, ou une abeille arrivée |
| **Le rappel du lever** | « Le soleil se lève sur Montélimar. Elle t'attend. » | Moyen. Une permission à demander ; sur iPhone, les notifications d'un site demandent de l'installer sur l'écran d'accueil (non vérifié) |
| **Le rappel de retard** | « Elle t'attend depuis deux heures. 50 km de vol perdus. » | Le même chantier, une fois ouvert |
| D'autres rappels possibles | Un ami en ligne, l'arrivée | Le même chantier |

Aucun rappel n'annonce un combat ou un objet : ils n'apparaissent que devant le joueur.

### 5.4 Le Bouton du moment (Agent)

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : « Choisir la prochaine halte » prend la place du Réveil, à toute heure ; aucun combat n'est proposé en vol.

La vue tunnel (cadrage §6.3) montre l'abeille, la vitesse et les stats. Elle porte quatre boutons
fixes : **Vision**, **Carnet**, **Sac à dos** et **Paramètres**, un engrenage (sa place : choix de
l'agent, 2026-12-27). La **Carte** s'ouvre depuis le paysage, par la petite carte. « Vision » et
« Sac à dos » sont au même endroit dans les deux vues (OshOEz, 2026-12-27). Un cinquième bouton, plus
gros, propose toujours une seule chose à faire. « Plateau » s'y ajoute quand le vol libre est ouvert,
et le lien « Crédits » est en bas de « Paramètres » (OshOEz, 2026-12-30).

Un **autoradio**, un texte discret centré tout en haut de l'écran, dit « Radio off » (OshOEz, 2026-12-28). Le toucher déroule les stations :
Lofi Girl radio, Lofi Girl Christmas radio, Synthwave radio, Cyberpunk radio. Celle qu'on choisit se lance, et son titre
s'affiche derrière un petit égaliseur animé ; « Radio off », en tête de liste, coupe tout. La radio est toujours éteinte à
l'ouverture, et rien n'est demandé à YouTube avant le choix. Le lecteur de YouTube joue **sans se voir** :
tranché par OshOEz le 2026-12-28, en sachant que les règles de YouTube demandent un lecteur visible, de 200 × 200 px au moins,
et qu'il peut donc refuser de jouer. Seule exception (choix de l'agent, 2026-12-29) : quand le navigateur refuse le son sans un toucher
sur le lecteur (Safari, et tous les navigateurs de l'iPhone), le lecteur se montre, puis disparaît dès qu'il joue.

| Situation | Le bouton propose |
|---|---|
| Il fait jour, elle n'est pas réveillée | Le Réveil |
| Des frelons sont en embuscade | Le combat, pendant trente secondes, avec l'énergie qu'il peut coûter |
| Elle vole, un ami est en ligne | La course au souffle |
| Elle vole, rien d'autre | Le mode vision ; « une lueur au bord du chemin » si un objet vient d'être posé |
| Elle s'est posée | La Feuille d'étape |

Coût : léger.

### 5.5 Les gestes

| Geste | Où | Effet | Source |
|---|---|---|---|
| Glisser sur l'image | Mode vision ; vue tunnel : Agent | La vue tourne autour d'elle ; « Recentrer », ou 10 s sans geste, la ramène | OshOEz, 2026-12-27 et 2026-12-30 |
| Deux doigts, molette, touches + et - | Mode vision, vol libre | La vue s'approche d'elle ou s'en éloigne ; « Recentrer », ou 10 s sans geste, la ramène | OshOEz, 2026-12-27 et 2026-12-30 ; bornes : Agent |
| Geste rapide sur un arbre | Mode vision | Il plie et revient (damped spring) | E7 |
| Appui maintenu, puis glisser | Mode vision | L'objet se soulève, suit le relief, se repose | E7 ; cadrage §4 : reste dans le navigateur |
| Pousser, presser un nuage | Mode vision | Il suit le doigt ; pressé, il pleut quelques secondes | E7 |
| Pause | Mode vision | La vue se fige en diorama, l'abeille continue, la vue la rattrape | Cadrage §6.3 |
| Toucher un objet au bord du chemin | Mode vision | Il entre dans le Sac à dos | OshOEz |
| Cocher « Tube dans le paysage » | « Paramètres » (OshOEz, 2026-12-30), depuis la vue tunnel | Le tube se montre ou se cache : une paroi translucide et ses anneaux, qui ne cachent jamais le paysage | OshOEz ; caché par défaut, réglage gardé sur l'appareil, libellé : Agent |
| Balayer sur son abeille | Vue tunnel | Une Figure : tonneau, vrille, looping. Facultatif | Agent |

### 5.6 La Carte postale vivante (Agent, facultatif)

- En pause, le joueur cadre une vue et la « poste ». Il obtient un lien.
- Celui qui l'ouvre voit le vrai lieu, en 3D, à l'instant posté, sous le ciel de cet instant.
- C'est possible parce que la météo tient en quelques valeurs (cadrage §6.5) : un instant se résume
  à une vingtaine de nombres.
- Une carte ne porte pas les objets déplacés au doigt (cadrage §3 et §4).

Coût : moyen. Elle repose sur le rejeu d'un instant, que les Cinq moments demandent de toute façon.

### 5.7 Le Pronostic (Agent, facultatif)

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : abandonné. Le joueur choisit où elle se pose : il n'y a plus rien à deviner.

1. Au Réveil, le joueur voit le profil de l'étape : le relief de l'IGN, les communes, le vent prévu.
2. Il touche l'endroit où, selon lui, elle se posera ce soir. Un pronostic par étape, fait au
   Réveil.
3. Au coucher du soleil, la feuille d'étape donne l'écart : « à 12 km près ».
4. Un bon pronostic rapporte un objet.

Coût : léger.

### 5.8 Le chalet d'étape et le café du matin

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : le chalet devient l'auberge. Le café accompagne le premier départ après le lever du soleil et rend 10 points ; les tasses vides du temps
> perdu sont retirées, la jauge n'est plus remplie d'un coup, et elle ne se couche plus faute d'énergie.

Décidé par OshOEz : tant qu'elle attend d'être réveillée, on la voit prendre un café sur la
terrasse d'un petit chalet. Le reste est un choix de l'agent.

| Moment | Ce qu'on voit | Source |
|---|---|---|
| Du lever du soleil au Réveil | Elle est assise à la terrasse, une tasse fumante entre les pattes. Elle boit, souffle dessus, regarde le jour | OshOEz |
| Chaque heure d'attente | Une tasse vide de plus sur la table, cinq au plus : le temps perdu se voit | Agent |
| Au Réveil | Elle pose la tasse et décolle. La jauge d'énergie est pleine | Agent |
| La nuit | Elle dort sous l'avant-toit du chalet, dans la posture de sommeil (section 7.2) | Agent |
| Couchée en plein jour, faute d'énergie | Le même chalet, mais elle dort : pas de café. Le café revient le lendemain, au lever du soleil | Agent |

- Le chalet est un accessoire du tube, suspendu dehors, à 8 m de là où elle s'arrête : elle y descend par la porte
  de la gare (choix de l'agent, 2026-12-28, [conception des animations](2026-12-28-animations-design.md)). Il ne vient pas des données de
  l'IGN et n'entre pas dans les tronçons.
- Il se voit en vue tunnel et en mode vision. Son dessin est original.

**À modéliser et à animer** :

1. le chalet et sa terrasse, en un seul modèle ;
2. la table, la chaise, la tasse ; les tasses vides en InstancedMesh ;
3. la pose assise au café, à ajouter aux poses du squelette ; la pose `sommeil`, déjà assise, sert de
   départ ;
4. l'animation en boucle : porter la tasse, souffler dessus, la reposer ; la vapeur en particle
   system ;
5. deux transitions : poser la tasse et décoller ; se poser et s'installer pour dormir.

Coût : moyen.

## 6. Ce que le joueur voit

### 6.1 Le Tableau de vol

Six valeurs, lisibles sans toucher. « Crédits », dans « Paramètres », nomme la source de la météo et sa licence. Le lien
« Météo : Open-Meteo.com » qui les accompagnait a été enlevé par OshOEz le 2026-12-27.

| Valeur | Exemple | Source |
|---|---|---|
| Le lieu | « Au-dessus de Montélimar (Drôme) » | Agent ; communes : E8 |
| La vitesse, décomposée | « 25 + 14 = 39 km/h », avec la flèche du vent | Cadrage §4 |
| Le ciel | « 21 °C, averses » | Cadrage §2, point 9 |
| Le reste | « 212 km. Valensole dans 2 étapes, si tu la réveilles au lever » | Agent |
| Le soleil | « Elle se pose dans 3 h 12 » | Cadrage §4 |
| L'énergie | Une jauge sous l'abeille : « Énergie 73 » | OshOEz |

Toucher une valeur ouvre une bulle : d'où elle vient, et ce qui tient au tube (E5 recommande de dire
au joueur que l'endurance est inventée). Coût : léger.

### 6.2 Les stats, par échelle (Agent)

| Échelle | Stats |
|---|---|
| L'étape | Kilomètres, heures de vol, heure du Réveil, vitesse moyenne et maximale, vent moyen dans l'axe, combats gagnés, objets trouvés |
| Le voyage | Kilomètres, jours, heures de pluie, de neige, d'orage, record de vitesse, score de combat |
| La ruchée | Sœurs arrivées, communes survolées sur 34 740 (E8), kilomètres cumulés, pots, série de matins |

### 6.3 Le Carnet de bord

- Écrit par le serveur (cadrage §6.4), en phrases à trous tirées des fichiers de traduction.
- Douze lignes par jour au plus : réveil, jonction, département, ville, changement de ciel, record,
  combat, objet, sillage d'un ami, coucher, arrivée.
- Chaque ligne se rejoue : la toucher rouvre le lieu, à l'instant noté, sous son ciel (Agent).

Coût : moyen. Le serveur note les valeurs de météo à chaque ligne ; le moteur rejoue.

### 6.4 La Feuille d'étape

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : elle paraît à chaque arrivée dans un village, et non chaque soir. Son titre nomme les deux villages.

Publiée quand elle se pose : au coucher du soleil, ou plus tôt si l'énergie a manqué. OshOEz :
« pas mal ». Elle contient :

1. un titre : « Étape 2 — de la Bourgogne à la Drôme » ;
2. les stats de l'étape ;
3. les Cinq moments (section 6.5) ;
4. le résultat du pronostic ;
5. le butin du jour.

Un jour de repos ne donne pas de feuille.

### 6.5 Les Cinq moments : comment on les choisit

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : les cases « réveil » et « coucher » deviennent « départ » et « arrivée ». L'écart entre deux moments est d'un cinquième de l'étape,
> 10 km et 20 minutes au plus.

La question d'OshOEz : « comment on sait quels sont les bons moments à montrer ? » Réponse proposée
(Agent) : cinq cases, chacune avec sa règle, calculées par le serveur sur ce qu'il relève déjà à
chaque pas d'avance de l'abeille.

| Case | Le moment retenu | Données d'entrée |
|---|---|---|
| 1. Le réveil | L'instant où le joueur l'a fait décoller | Heure, lieu, ciel |
| 2. La pointe | Le pas où la vitesse au sol est la plus haute | 25 km/h + vent dans l'axe (E4) |
| 3. Le ciel rare | Le pas dont le temps a été le moins fréquent, sur cette maille, pendant les dix derniers jours. À égalité : orage, puis neige, brouillard, pluie | Code météo de l'heure, et les 240 heures passées que le même appel rapporte (E4) |
| 4. Le lieu | Le pas le mieux noté par le tableau ci-dessous | Le tronçon : communes, eau, relief, bâti (IGN) |
| 5. Le coucher | L'instant où elle se pose | Calcul du soleil (E4) |

La note d'un lieu est la plus haute de ces quatre (seuils à régler) :

| Ce qu'elle survole | Donnée de l'IGN | Note |
|---|---|---|
| Une commune | Population (ADMIN EXPRESS) | 10 au-delà de 20 000 habitants, 6 au-delà de 5 000, 3 au-delà de 1 000 |
| Un cours d'eau permanent, un plan d'eau | Largeur (BD TOPO) | 10 au-delà de 50 m, 6 au-delà de 15 m |
| Un relief | Dénivelé dans le kilomètre (RGE ALTI) | 10 au-delà de 200 m, 6 au-delà de 100 m |
| Un bâtiment | Hauteur et nature (BD TOPO) | 8 pour une nature remarquable, 5 au-delà de 30 m |

À note égale, le genre de lieu le plus rare parmi ceux qu'on peut encore montrer l'emporte (relief, bâtiment,
commune, puis eau s'ils sont aussi rares), puis le plus grand, puis le premier survolé (Agent).

Trois règles de plus :

1. **Ce que le joueur a fait passe devant.** Un combat joué ou un objet trouvé ce
   jour-là prend la place de la case 2, puis de la case 3.
2. **Le départage d'une journée plate.** Une case est « plate » si la pointe ne dépasse pas
   30 km/h, si le ciel du jour est le ciel habituel, ou si aucun lieu n'atteint la note 3. Elle
   est alors remplacée, dans cet ordre : par le point le plus haut survolé, puis par le milieu de
   l'étape.
3. **Jamais deux moments à moins de 10 km ou de 20 minutes.** Le moins bien noté cède sa place au
   suivant de sa case.

Pourquoi cinq moments : en décembre, l'abeille ne vole que de 8 h à 17 h. Un joueur du soir ne la
verrait jamais voler. Chaque moment charge cinq tronçons, 145 à 410 Ko (E3, section 4).

Coût : moyen. Ce qui n'est pas vérifié est en section 20.

### 6.6 Qui voit quoi

| Qui | Voit | Source |
|---|---|---|
| Le joueur | Tout | — |
| Ses amis | Tout, dès le départ, commune comprise | Cadrage §6.6 |
| Un inconnu | Le pseudo, la tenue, la position sur la ligne, le classement, et l'étiquette entière une fois l'abeille arrivée | Cadrage §6.6 ; étiquette : OshOEz |

- Le serveur garde le point et l'heure de départ (cadrage §6.4).
- **Ce que l'étiquette révèle** : elle porte la distance et la durée. Avec le point de jonction,
  ces deux valeurs désignent une seule commune de départ dans 89 % des cas (E8, section 6.2).
- Pendant le vol, un inconnu ne reçoit ni carnet, ni feuille d'étape (Agent).

### 6.7 L'habillage : la carte de voyage (OshOEz)

Décidé par OshOEz le 2026-12-26, sur son téléphone, devant une maquette de deux écrans réels : le
Tableau de vol et la Feuille d'étape. Il a choisi la carte de voyage pour les deux, contre un affichage tête
haute. Par extension, elle habille tous les écrans d'information : le Carnet de bord, l'étiquette et les
crédits aussi.

La référence est la [maquette E11](../../../explorations/e11-habillage/index.html), style A
([résultat](../../explorations/e11-habillage.md)).

**Le vocabulaire** est celui des cartes topographiques et routières, et des papiers de voyage (OshOEz, par
la maquette) :

| Élément | Ce qu'il porte |
|---|---|
| Courbes de niveau | Le fond du papier |
| Tracé à double trait, points d'étape, bornes kilométriques | La ligne : le chemin fait, et ce qui reste |
| Cadre gradué, coordonnées dans la marge | Le bord de l'écran ou de la carte |
| Légende, barre d'échelle | Les valeurs et les distances |
| Rose des vents | La flèche du vent |
| Cachet de la poste | Une étape finie |
| Talon de billet | Les totaux |

**Les encres**, à plat sur le papier, sans lueur (OshOEz, par la maquette) :

| Encre | Couleur |
|---|---|
| Papier lavande | `#e6e1f1` |
| Encre, violet de nuit | `#2b1d4a` |
| Miel | `#ffd76a` |
| Lavande | `#8f80b8` |
| Courbes de niveau | `#c3b8dc` |
| Eau | `#7566a6` |

**Les deux polices** (OshOEz, par la maquette) : Sofia Sans Condensed pour les libellés et les chiffres ;
Gentium Book Plus italique pour les lieux et les eaux, comme le font les cartographes. Les deux sont sous
SIL Open Font License 1.1. Le jeu les sert lui-même : le lot 7 du plan ajoute les fichiers au dépôt, avec leur
licence, et rien n'est demandé à un tiers pendant la partie (Agent).

**Le coût, vu et accepté par OshOEz** : pendant le vol, le bandeau de papier cache le haut du ciel.

## 7. Le temps

### 7.1 La durée réelle d'un voyage

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : les villages sont des haltes, choisies par le joueur. Une jauge pleine fait 100 km : sans manger, Lyon → Valensole prend 3 à 4 jours à qui
> passe une fois par jour.

Sans vent, si elle est réveillée dès le lever du soleil :

| Départ | Distance | En juin | En décembre | Source |
|---|---|---|---|---|
| Lyon | 232 km | 9 h 17, sans une seule nuit | 1 jour et 37 minutes | E5, section 8 |
| Paris | 624 km | 1 jour et 9 heures | 2 jours et 8 heures | E5, section 8 |
| Brest, par Paris | 1 130 km | environ 2 jours et demi | environ 5 jours | Distance : E8 ; durées : calcul de l'agent, approximatif |

- **Aucune halte n'est ajoutée** (OshOEz). Les buvettes de la version précédente sont retirées.
- Ce sont des durées minimales. Chaque Réveil tardif et chaque jour de repos les allongent : avec
  la règle du matin, le voyage dure le temps que le joueur lui donne.

### 7.2 La nuit

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : elle ne s'endort plus en route, vole de nuit si le joueur l'a fait partir, et arrive à toute heure. À l'auberge, la nuit, elle dort.

Tout se calcule à la position de l'abeille, sans service en ligne (E4, section 6).

| Moment | Soleil | Ce qui se passe | Source |
|---|---|---|---|
| Lever | Centre à 0,833° sous l'horizon, le matin | Le Réveil devient possible. Elle sort à la terrasse du chalet, un café à la main | OshOEz ; angle : E4 |
| Coucher | Même angle, le soir | Elle se pose seule, au chalet d'étape. La feuille d'étape paraît | OshOEz ; cadrage §4 ; chalet : Agent |
| Crépuscule civil | Du coucher à 6° sous l'horizon | Elle s'installe sous l'avant-toit du chalet et s'affaisse | E4 ; E5, section 7 ; chalet : Agent |
| Nuit | Au-delà | Elle dort. Le décor est immobile (cadrage §6.3) | Cadrage §4 |

- **Ce qui reste de la nuit** (Agent) : la feuille d'étape et ses cinq moments,
  l'entraînement, la course au souffle avec un ami en ligne, le Sac à dos. Pas d'embuscade : elle ne
  vole pas (section 8.3). Dans le décor : les fenêtres allumées, les lucioles (E7).
- **Comment elle dort** (Agent) : assise, jambes devant, tête baissée, antennes tombantes. C'est la
  pose `sommeil` du squelette maison, la seule écrite ; ses yeux sont peints et ne se ferment pas.
  Suspendue par les griffes, l'abdomen qui pompe par salves, comme une vraie abeille (E5,
  section 7) : cette pose reste à écrire. Le choix est la question 9 de la passation.
- **On n'arrive jamais de nuit** : si le soleil se couche à 3 km de Valensole, elle dort là.

### 7.3 La météo et le vent

Décidé au cadrage §4.

- La météo règle le ciel et la vitesse, jamais l'arrêt.
- Vitesse au sol = 25 km/h + vent dans l'axe, jamais moins de 5 km/h.
- Le mistral souffle dans l'axe de la ligne (E4, section 8) : à Montélimar, 19 % des heures ont
  plus de 15 km/h de vent dans le dos.
- Près de Lyon, 11,5 % des heures ont plus de 15 km/h de face (E4, section 8).
- Le vent du jour est donc une raison de partir tôt, tard, ou demain.

### 7.4 La saison et la lavande

- La saison change la durée du jour : 16 h 11 à Paris en juin, 8 h 14 en décembre (E5).
- **La lavande de Valensole est toujours violette** (OshOEz). La Grande Miellée d'un mois, le
  millésime et la grappe d'hiver de la version précédente sont retirés.
- Le reste du paysage suit la vraie saison et la vraie météo : neige, feuillages (cadrage §6.5).

## 8. Les combats sur le chemin

### 8.1 La règle

| Règle | Source |
|---|---|
| Les adversaires se rencontrent sur le chemin, pas en rêve | OshOEz |
| Aucun combat n'apparaît si le joueur n'est pas devant son abeille. Devant elle, il n'en vient pas à chaque fois | OshOEz |
| Premier lot : elle se déplace seule ; des zones d'attaque ; des combos | OshOEz |
| Sur chaque zone, un cercle se resserre vers le cercle optimal. Toucher au bon moment, avec de la tolérance, porte le coup. Sinon le coup est manqué, et l'adversaire frappe | OshOEz |
| Un coup reçu fait baisser la jauge d'énergie, nécessaire pour avancer. Sans énergie, elle se couche en pleine journée | OshOEz |
| Le combat se joue au-dessus d'un tronçon existant, sous sa météo, et ne lance jamais la fabrique | Cadrage §6.7 |
| Les adversaires sont des frelons, puis leur Reine | Cadrage §6.7 ; catalogue E6 |
| Les armures se portent en route, comme les accessoires | OshOEz (elles sont du butin) |

**Ce que cette décision remplace.** Le cadrage §6.7 disait : perdre un combat ne coûte rien au
voyage (choix de Claude). OshOEz en décide autrement le 2026-12-26 : un combat mal mené peut
coûter le reste de la journée de vol. Le cadrage est à mettre à jour.

### 8.2 Le geste : le cercle qui se resserre

Décidé par OshOEz. Les valeurs sont un choix de l'agent, à régler dans l'exploration E9.

1. L'abeille se déplace seule autour des frelons.
2. Quand un frelon est à portée, une zone d'attaque s'allume sur lui : un cercle fixe, le cercle
   optimal.
3. Un second cercle, plus grand, se resserre vers lui.
4. Le joueur touche l'écran quand les deux cercles se confondent : le coup porte.
5. Trop tôt, trop tard ou pas du tout : le coup est manqué, et le frelon frappe.

| Réglage | Valeur de départ (Agent) |
|---|---|
| La durée du resserrement | 1,2 seconde à la première vague, 0,8 à la quatrième, 0,7 pour la Reine |
| La tolérance | Réussi à 0,15 seconde près, avant ou après l'instant optimal. « Parfait » à 0,06 seconde près : plus de score, pas plus de dégâts |
| Le nombre | Une quinzaine de cercles par vague, deux à l'écran au plus |
| La durée | Environ trois minutes : quatre vagues |
| Le signal | Un tic sonore à l'instant optimal, en plus du dessin |

**Les combos.** Le principe est d'OshOEz ; les paliers sont un choix de l'agent. Un combo compte
les coups réussis à la suite. Un coup manqué le remet à zéro.

| Combo | Ce qu'il rapporte |
|---|---|
| 3 | Le troisième coup compte double : l'enchaînement à la lame en trois temps (cadrage §6.7) |
| 5 | Une salve de dards à tête chercheuse part seule, sur tous les frelons en vue |
| 10 | Le coup de grâce : un frelon tombe d'un coup ; chez la Reine, le point faible s'ouvre |
| À chaque coup réussi | Le multiplicateur de score monte de 10 %, jusqu'à 3 fois |

**Ce qui reste des versions précédentes** :

| Avant | Maintenant |
|---|---|
| Trois gestes au pouce | Un seul au premier lot : toucher. Toujours un pouce |
| Appui maintenu : la salve de dards | Elle part seule, au combo de 5 |
| Balayer : la ruée | Retirée du premier lot. Elle revient avec le combat complet |
| Un cercle pour la lame, un cône pour les dards | Deux sortes de zones, un même geste : proche, la lame ; lointaine, le dard. Le cône disparaît |

**Pour qui ne peut pas viser un instant précis** (Agent) :

- Un réglage « Tempo large » : tolérance doublée, à 0,3 seconde ; resserrement une fois et demie
  plus lent ; un seul cercle à la fois.
- Le butin et l'énergie restent les mêmes. Le score, lui, est classé à part : c'est le coût.
- Le combat reste facultatif : on peut laisser passer toutes les embuscades et finir le voyage.

Les frelons ne sont pas plus rapides que l'abeille (E5, section 3) : ils gagnent par l'embuscade et
le nombre.

**Le lot suivant** (OshOEz) : le combat complet, où le joueur déplace lui-même l'abeille. Ses
commandes sont celles du vol libre de Valensole (section 10.2).

### 8.3 L'énergie

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : voler coûte 1 point par kilomètre ; l'auberge en rend 10 par heure. À zéro, elle ne peut plus partir ni explorer : elle se repose. Un
> objet trouvé en rend toujours 10.

Décidé par OshOEz : un coup reçu « diminue la jauge d'énergie qui est nécessaire pour avancer ».
Après trop de combats où elle se fait toucher, « on a plus d'énergie pour avancer et on va se
coucher en pleine journée ».

| Règle | Source |
|---|---|
| L'abeille a une jauge d'énergie, de 0 à 100. Il en faut pour avancer | OshOEz |
| Un coup reçu en combat en retire | OshOEz |
| À zéro, elle se pose et se couche, même en plein jour | OshOEz |
| Elle ne repart qu'au Réveil du lendemain matin | Agent (lecture de sa règle) |
| Un coup reçu retire 3 points. Un combat ne retire jamais plus de 50 points | Agent |
| Voler ne coûte pas d'énergie : l'endurance vient du tube (E5) | Agent |
| La jauge est pleine à chaque Réveil : une nuit de repos, et le café du matin | Agent |
| En route, un objet trouvé au bord du chemin rend 10 points | Agent |

Ce que ces valeurs donnent : un joueur qui manque un cercle sur sept perd environ 27 points par
combat. Il tient deux combats ; le troisième peut le coucher. Un combat raté coûte 50 points.

**Les conséquences** (Agent) :

1. **Jamais en son absence.** Un combat n'apparaît que devant le joueur, et il l'accepte : la
   jauge ne baisse donc jamais sans lui.
2. **Laisser passer une embuscade est gratuit.** Cela ne coûte que le butin. Variante non
   retenue : laisser passer coûte 5 points.
3. **Quitter un combat en cours** : il est perdu, et les coups déjà reçus restent.
4. **Pas d'embuscade quand elle est posée** : la nuit, au chalet, ou couchée faute d'énergie.
   Sinon, combattre la nuit ne coûterait rien, la jauge étant refaite au matin. « À toute heure »
   tient par l'Entraînement, qui ne touche pas à l'énergie.
5. **Au plateau**, après l'arrivée : à zéro, elle rentre au Rucher ; le vol libre rouvre au lever
   du soleil.

**Ce que voit le joueur** :

- Sur le tableau de vol : la jauge (section 6.1).
- Avant d'accepter : « Énergie 46. Ce combat peut en coûter jusqu'à 50. »
- Pendant le combat : la jauge baisse à chaque coup reçu.
- À zéro : « Plus d'énergie. Elle se couche à Vienne, à 14 h 05. 7 h 16 de vol perdues. »

**Ce que cela fait à l'heure d'arrivée estimée** :

- L'annonce du soir, « elle se posera vers Valence à 21 h 08 », suppose qu'il lui reste de
  l'énergie. À zéro, elle est remplacée par le lieu et l'heure où elle s'est couchée.
- L'estimation pour Valensole, en étapes, est refaite : le plus souvent, une étape de plus.
- Le pronostic du matin est jugé sur le lieu où elle s'est vraiment couchée.

**Deux recharges possibles, non retenues** :

| Recharge | Ce que vit le joueur | Ce qu'elle coûte |
|---|---|---|
| Le butinage | En mode vision, toucher un champ en fleurs qu'elle longe rend 5 points | Moyen. Il faut savoir où sont les fleurs, tronçon par tronçon ; rien en hiver |
| Un quatrième boost | Un boost qui rend de l'énergie | Léger. Les trois boosts décidés n'y touchent pas |

Coût : léger. Le nombre de coups reçus vient du téléphone : un navigateur modifié peut le fausser,
comme un score.

### 8.4 Quand : les embuscades (Agent)

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : plus d'embuscade en vol. Les rencontres seront dans les hautes herbes des villages (lot 3 de cette conception). Les objets au bord du chemin
> gardent leur tirage.

OshOEz a fixé le principe : pas de combat si le joueur n'est pas là, et pas un combat à chaque fois
qu'il est là. La règle d'apparition ci-dessous est un choix de l'agent. Toutes ses valeurs sont à
régler.

| Question | Règle proposée |
|---|---|
| Ce qui la déclenche | Un tirage du serveur, tant qu'elle vole : un à l'ouverture du jeu, puis un toutes les 30 minutes de présence active |
| La présence active | Le jeu est à l'écran, et le joueur a fait un geste dans les cinq dernières minutes |
| La chance | À chaque tirage : une embuscade (une chance sur trois), un objet au bord du chemin (une sur trois), ou rien (une sur trois). Après trois « rien » de suite, le tirage suivant donne quelque chose |
| Le plafond | Trois embuscades par jour. Aucun plafond par voyage |
| Ce qui la rend moins prévisible | Le tirage ; le délai, de 20 secondes à 3 minutes après le tirage ; l'adversaire, tiré selon l'heure et le temps qu'il fait |

Le déroulé :

1. **Le signe.** Quinze secondes avant : un bourdonnement grave, des ombres sur la paroi du tube.
2. **Le choix.** Le bouton du moment propose le combat pendant trente secondes, et dit l'énergie
   en jeu.
3. **S'il accepte.** Le combat se joue au-dessus du tronçon où elle se trouve, sous son ciel.
   Pendant ce temps, elle continue son voyage (cadrage §6.7).
4. **S'il laisse passer.** Les frelons s'éloignent. Rien n'est perdu ; une autre embuscade viendra.
5. **Si le tronçon n'est pas encore fabriqué.** Pas d'embuscade : le combat ne lance jamais la
   fabrique (cadrage §6.7).

- **Le lien avec le temps qu'il fait** est gardé : le ciel du lieu, à l'instant du combat, choisit
  la panoplie qui tombe (section 9.3).
- **L'Entraînement** : un combat au-dessus de Valensole, toujours ouvert, de jour comme de nuit,
  même avant le premier départ. Il ne rapporte que du score et ne coûte aucune énergie.

**La Reine des frelons.** Elle ne vient pas en route. Elle vient une fois par voyage, au plateau,
après le Terminus : à chaque visite du joueur à Valensole, une chance sur deux, jusqu'à ce qu'elle
soit venue. Comme les embuscades, elle n'existe que devant lui.

### 8.5 Si le joueur n'est pas là, ou laisse la page ouverte (Agent)

- **Il n'est pas là** : aucun tirage. Rien n'apparaît, rien ne se manque, l'énergie ne bouge pas.
- **Ce qu'il laisse passer est perdu** : une embuscade déclinée, un objet vu et pas touché. Une
  autre occasion viendra : « perdue, mais elle revient » (OshOEz).
- **La page ouverte sans jouer** : sans geste depuis cinq minutes, les tirages s'arrêtent. Une page
  laissée ouverte ne rapporte rien de plus qu'une page fermée.
- **Ouvrir et refermer en boucle** : un tirage toutes les 30 minutes au plus, quel que soit le
  nombre d'ouvertures.
- **Ce que cela coûte** : le navigateur envoie au serveur un signal de présence. Un script peut
  l'imiter ; les plafonds par jour bornent ce qu'il y gagne.

### 8.6 Ce que rapporte un combat

Un combat est gagné quand tous les frelons sont tombés à la fin de la quatrième vague. Il est
perdu s'il en reste, si le joueur quitte, ou si l'énergie tombe à zéro (Agent).

| Issue | Butin | Source |
|---|---|---|
| Embuscade gagnée | Une pièce d'armure, selon le temps qu'il fait sur place (section 9.3). Quand la panoplie est complète : un accessoire | OshOEz (butin) ; détail : Agent |
| Combat perdu | Une pièce de la panoplie Bricolo, une par jour au plus | Agent |
| Première Reine vaincue | Le robot Méca, entier | Agent |
| Combat gagné le jour de la pleine lune, la veille ou le lendemain | L'armure Exo, entière | Agent |

Méca et Exo sont des corps entiers, à 1,5 fois la taille de l'abeille, validés par OshOEz
(conception E6). Le score et le multiplicateur vont au classement (section 12).

Coût : lourd. L'exploration E9 vient avant (cadrage §8).

## 9. Le butin

### 9.1 D'où il vient

Décidé par OshOEz : armures et accessoires se trouvent en combat et au bord du chemin. Les
mini-jeux en donnent aussi. Aucune monnaie n'est prévue (Agent).

| Source | Ce qu'on y trouve | Source de la règle |
|---|---|---|
| Le bord du chemin | Des accessoires | OshOEz |
| Les combats | Des pièces d'armure, puis des accessoires | OshOEz |
| Les mini-jeux | Un boost, un équipement ou une tenue | OshOEz |
| Valensole, en vol libre | Les objets du plateau, dont la Couronne de lavande | Agent |

### 9.2 Au bord du chemin

« On peut voir des trucs sur le côté de la route si on regarde, on clique dessus en passant à
côté » (OshOEz). Le détail est un choix de l'agent.

1. **Quand** : au même tirage que les embuscades (section 8.4), devant le joueur seulement, et
   pas à chaque visite.
2. **Où** : posé sur un vrai élément du tronçon, un toit, un arbre isolé, une berge. Il se signale
   par sa lueur (emissive + bloom).
3. **Comment** : le bouton du moment signale « une lueur au bord du chemin ». En mode vision, le
   joueur touche l'objet quand l'abeille passe à côté. Il entre dans le Sac à dos, et rend 10 points
   d'énergie (section 8.3).
4. **Combien** : trois par jour au plus (à régler). **Remplacé le 2026-12-29** ([collection](2026-12-28-collection-abeilles-design.md),
   section 5.7) : un par jour et par joueur, et seul l'objet attrapé compte. Le tout premier tirage d'une abeille donne
   toujours un objet.
5. **En l'absence du joueur** : aucun objet n'est posé. Il n'y a donc rien à manquer. Un objet vu
   et pas touché est perdu ; un autre viendra.

**L'objet trouvé porte son tampon** : « Trouvé à Montélimar, le 3 mai, sous la pluie ». C'est ce
qui est gardé de la version précédente.

**Quel objet** : tiré parmi ceux que la ruchée n'a pas encore, sans doublon. Certaines familles du
catalogue E6 ne sortent qu'à leur place :

| Où, quand | Familles du catalogue E6 | Objets |
|---|---|---|
| Partout | Têtes, casques, visage, oreilles et son, cou, dos, mains, pieds, tenues | 90 |
| Dans leur région | Voyage et France | 18 |
| Sous leur ciel, à leur date | Météo, saisons et fêtes | 18 |
| Au réveil et au coucher | Nuit et sommeil | 8 |
| En combat, en mini-jeu, sur un record | Sport, humour, métiers et rôles, traînées et auras | 57 |
| À Valensole, en vol libre | Nature et apiculture | 9 |

Le total fait 200. Coût : moyen. Le serveur choisit l'objet et le moment, pour qu'un navigateur
modifié ne puisse pas se servir seul.

### 9.3 Les armures

Une pièce par embuscade gagnée. La panoplie dépend du temps qu'il fait à l'endroit et à l'instant
du combat (Agent).

| Panoplie | Elle tombe |
|---|---|
| Garde de la Ruche | Le casque et le lance-dards sont donnés au premier combat. Le reste : un combat par temps calme |
| Plein Vent | Un combat par 20 km/h de vent ou plus |
| Scarabée | Un combat sous la pluie ou l'orage |
| Lavande de Nuit | Un combat dans l'heure qui précède le coucher du soleil, ou en Provence ; la Reine |
| Bricolo | Un combat perdu |
| Méca, Exo | Section 8.6 |

- Les armures se portent en route et au Rucher (OshOEz). Elles prennent la place des accessoires
  aux mêmes ancres (catalogue E6).
- Une panoplie complète a un tempérament en combat : Plein Vent élargit un peu la tolérance,
  Scarabée retire un point à chaque coup reçu. À régler après E9.
- Aucune armure ne change la vitesse du voyage (Agent).

### 9.4 Le Sac à dos à l'ouverture du jeu

- **Les 200 accessoires sont annoncés** dès l'ouverture, par leur silhouette (OshOEz).
- **Au départ**, l'abeille reçoit les 20 accessoires du lot 1, validés par OshOEz.
- **Ce qui existe en 3D au 2026-12-26** : ces 20 objets, et les 5 pilotes du lot 0, pas encore vus
  par OshOEz selon le catalogue E6. Les cinq panoplies, le lance-dards, les adversaires, Méca et
  Exo existent aussi.
- **Ce que l'annonce engage** : 175 accessoires à fabriquer, 63 par Meshy (lot 2, non lancé) et 112
  par le code (lot 3). Tant qu'un objet n'existe pas, sa silhouette ne peut pas tomber.
- **Tant que seuls ces 20 objets servent, il n'y a rien à trouver au bord du chemin** : ils sont donnés
  au départ, et le tirage ne donne que des objets que la ruchée n'a pas (section 9.2). Pas tranché :
  c'est la question 3 du [plan du premier chantier](../plans/2026-12-26-ligne-lyon-valensole.md),
  section 10.

### 9.5 La Livrée : le pack aux couleurs de Nobori Partners

Décidé par OshOEz : un pack réservé aux membres de cette entreprise (cadrage §4 et §9), débloqué
par **un sceau à usage unique**.

1. Le serveur officiel fabrique des sceaux : des codes à usage unique, tirés au hasard.
2. La liste est remise à l'entreprise, qui les distribue par ses propres moyens.
3. Le joueur saisit son sceau : la Livrée entre dans le Sac à dos de sa ruchée. Le sceau est brûlé.
4. Le serveur ne garde que « ce sceau a servi » et « cette ruchée a la Livrée », sans lien entre
   les deux (Agent).
5. La liste des sceaux ne va jamais dans le dépôt.

Limite : un sceau donné à un tiers habille un tiers, sans retrait possible. Coût : léger.

## 10. Valensole

### 10.1 Le Terminus et la Sortie

| Règle | Source |
|---|---|
| Le voyage finit au Terminus, le bout du tube, au bord du plateau. C'est l'heure d'arrivée, celle que porte l'étiquette | Agent |
| Rien ne retient la Sortie : une abeille arrivée sort par tous les temps. « On enlève les restrictions de température et de temps c'est contreproductif » | OshOEz, 2026-12-28 |
| La nuit et un ciel inconnu ne la retiennent pas non plus : on vole et on explore déjà de nuit, et l'un ou l'autre la bloquerait de la même façon | Agent, 2026-12-28 |
| L'écran d'arrivée dit le temps qu'il fait, sans rien interdire : « Dehors, 9 °C, pluie, 12 km/h de vent. Elle peut sortir. » Quand le service météo ne répond pas, il dit que le temps est inconnu, sans chiffre | Agent, 2026-12-28 |
| La météo n'arrête jamais le voyage | Cadrage §4 |
| L'arrivée est enregistrée comme un moment. Le joueur absent la retrouve : « Elle est arrivée ce matin à 9 h 14. » | Agent |

Règle retirée le 2026-12-28 : la première Sortie attendait un temps volable, soit le jour, 10 °C ou plus, un ciel sans pluie et
moins de 24 km/h de vent (OshOEz ; seuils : E5, section 5).

### 10.2 Le vol libre

Décidé par OshOEz : à Valensole, on sort du tube, on vole librement, et le joueur déplace
lui-même l'abeille, avec les commandes et la manière de jouer du combat.

- **Le terrain** : les tronçons fabriqués autour de Valensole, et eux seuls. Au bord, l'abeille
  fait demi-tour. Le vol libre ne lance jamais la fabrique (Agent).
- **Ce qu'on y fait** (Agent) : voler au ras des rangs, ramasser les objets du plateau, rejoindre
  le Rucher, affronter la Reine quand elle vient (section 8.4).
- **À toute heure, sous le vrai ciel** (Agent). La première Sortie n'attend plus rien (section 10.1).
- **Dès le premier lot** (OshOEz). Le combat du premier lot n'a pas de déplacement manuel : les
  commandes de vol se construisent donc en plus, pour Valensole. Le combat complet les reprendra.

Coût : lourd. Des commandes de vol au pouce, à éprouver sur téléphone avec E9.

### 10.3 Le Rucher et les sœurs

| Règle | Source |
|---|---|
| L'abeille arrivée reste à Valensole, dans la tenue de son arrivée | OshOEz |
| Une sœur peut partir, de la commune où se trouve le joueur | OshOEz |
| Le numéro secret garde la ruchée : les sœurs, le Sac à dos, les pots. Cela remplace « un numéro secret vaut une seule abeille » (cadrage §6.4, choix de Claude) | OshOEz |
| Aucune règle ne limite les petits voyages : ni distance minimale, ni délai entre deux sœurs | OshOEz |
| Une seule abeille de la ruchée voyage à la fois | Agent |
| Le Rucher est commun : on y voit ses sœurs, celles de ses amis et les dernières arrivées | Cadrage §4 |
| Budget d'affichage : cinq abeilles entières au plus à l'écran ; les autres sont des points lumineux (particle system) | Agent |

- **Ce que « aucune règle » permet** : 987 communes rejoignent la ligne à son dernier point (E8,
  section 7). Un joueur peut y faire arriver une sœur par jour, donc gagner chaque jour un pot et
  un combat contre la Reine.
- **Un numéro perdu fait perdre toute la ruchée** (cadrage §4). Le jeu le redit à la création.

### 10.4 Le pot et l'étiquette

- **Provisoire, à reprendre** (OshOEz : « pour le moment faisons simple ») : une abeille arrivée
  donne un pot de miel de lavande, plein, à son nom.
- **L'étiquette** porte le voyage : départ, date, kilomètres, jours, plus fort vent dans le dos,
  ciels traversés, combats gagnés.
- **Elle est entière et visible de tous** (OshOEz). Ce qu'elle révèle est en section 6.6.
- Les pots se rangent dans la Miellerie de la ruchée.

Coût : léger.

## 11. Les mini-jeux

### 11.1 La course au souffle

L'idée est d'OshOEz. La voici telle qu'il l'a décrite.

1. **L'invitation.** Quand le joueur et un de ses amis sont en ligne au même moment, un bouton
   envoie la proposition. L'ami accepte.
2. **Le stade.** Les deux joueurs entrent dans un stade de mini-jeu : une portion de tube toute
   droite, des tribunes des deux côtés, façon jeu de course d'arcade.
3. **Le départ arrêté.** Un compte à rebours. Les deux abeilles partent de 0 km/h.
4. **Le souffle.** Chacun souffle dans le micro de son téléphone. Le souffle donne de la vitesse,
   comme une sarbacane que l'on met sous pression. L'abeille a de l'inertie : quand on cesse de
   souffler, elle ralentit peu à peu.
5. **La fin.** Une animation d'arrivée. Chacun revient là où il était, avec un boost, un
   équipement ou une tenue.

**Le modèle.** Le principe est d'OshOEz ; les valeurs sont un choix de l'agent, à régler dans E10.

| Grandeur | Règle | Valeur de départ |
|---|---|---|
| Le souffle | Une intensité de 0 à 1, mesurée par rapport au maximum du joueur (section 11.2) | — |
| L'accélération | Proportionnelle à l'intensité du souffle | 7,5 m/s² à plein souffle |
| Le frottement | Proportionnel à la vitesse : sans souffle, l'abeille perd la moitié de sa vitesse en 1,4 seconde | Temps de réponse : 2 secondes |
| La vitesse maximale | Celle où le frottement égale la poussée d'un plein souffle | 54 km/h |
| La longueur | Une portion droite de X mètres | 100 mètres : neuf secondes à plein souffle, dix à quinze en vrai |

- **Reprendre son souffle fait partie de la course** : l'inertie porte l'abeille pendant
  l'inspiration.
- Pendant la course, les deux abeilles continuent leur voyage (Agent).
- Le stade est un lieu à part, hors de la ligne : il ne demande aucun tronçon (Agent).

### 11.2 Ce qu'elle exige

| Besoin | Ce que cela demande | Ce qui est connu |
|---|---|---|
| Le micro | L'accès au micro par le navigateur, sur une page sécurisée, avec la permission du joueur à chaque appareil | Non essayé. Un navigateur intégré à une autre application peut le bloquer, comme pour la position (E8) |
| Reconnaître un souffle | Mesurer le niveau sonore dans les basses fréquences. Un cri ou un bruit de fond avance aussi | Non essayé |
| Régler le souffle | Un essai de deux secondes avant le compte à rebours : chaque joueur est mesuré par rapport à son propre maximum | Les micros et leur réglage automatique diffèrent d'un téléphone à l'autre |
| Une autre commande | Toucher l'écran en rythme, pour qui ne peut pas souffler ou refuse le micro | À équilibrer avec le souffle |
| Le temps réel | Une liaison entre les deux téléphones, par le serveur. Chaque téléphone fait avancer son abeille ; le serveur arbitre l'arrivée | Le cadrage §3 mettait le temps réel hors périmètre : cette décision le rouvre pour les mini-jeux |
| Savoir qui est en ligne | Le serveur suit les sessions ouvertes et le dit aux amis | Nouveau : les amis voient quand on joue |

### 11.3 Une exploration avant de construire : E10 (Agent)

Petit essai jetable, sur deux téléphones, dont un iPhone :

1. demander le micro dans Safari, dans Chrome sur Android, et dans un navigateur intégré ;
2. distinguer un souffle d'un bruit ambiant, et mesurer le délai ;
3. régler deux téléphones différents pour qu'un même souffle donne la même avance ;
4. relier deux téléphones par le serveur et mesurer le retard ;
5. régler le modèle (accélération, frottement, vitesse maximale, longueur) et la commande au
   toucher, à égalité de chances.

### 11.4 Les boosts

> **Remplacé le 2026-12-27** ([villages abeilles](2026-12-27-villages-abeilles-design.md), section 6) : « la Veilleuse » et « le Réveil d'avance » sont abandonnés : ils n'ont plus d'objet. Il reste « le Souffle ».

| Règle | Source |
|---|---|
| Les boosts se gagnent en mini-jeu | OshOEz |
| Il y en a trois : le Réveil d'avance, le Souffle, la Veilleuse | OshOEz (il a coché « les trois ») |
| Le gagnant n'en choisit pas : il en reçoit un, tiré au hasard | OshOEz |
| Une chance sur trois pour chacun. Le boost se garde dans le Sac à dos jusqu'à ce qu'il serve ; un seul sert à la fois | Agent |

- **Un bouton pour accélérer** ne lui plaît pas pour l'instant ; il n'est pas écarté.
- **Le paiement** reste une question ouverte : c'est la question 4 de la passation.

Dans ce jeu, la vitesse vient du vrai vent : chaque boost s'ajoute à une règle décidée. Les
valeurs sont un choix de l'agent, à régler.

| Boost | Ce que vit le joueur | Ce qu'il change | Coût |
|---|---|---|---|
| **Le Réveil d'avance** | Demain, elle décolle seule au lever du soleil | Rien à la vitesse. C'est une exception à la règle du Réveil, pour un matin | Léger |
| **Le Souffle** | Dix kilomètres-heure de vent dans le dos pendant trente minutes | Un terme de plus dans la formule du vent, qui entre par la porte des sources de données (cadrage §6.5). L'heure d'arrivée et le classement en dépendent | Léger ; un plafond par jour à régler |
| **La Veilleuse** | Trente minutes de vol après le coucher du soleil | La règle de la nuit, pour un soir. Le crépuscule civil dure plus d'une demi-heure (E4) | Léger |

Aucun des trois ne touche à l'énergie.

### 11.5 Les tenues de plombier

Décidé par OshOEz : les deux coureurs portent une tenue de plombier, casquette et salopette, l'une
rouge, l'autre verte. C'est un clin d'œil aux duos des jeux de course d'arcade, pas une reprise.

- **Les limites** : pas de lettre ni d'emblème sur la casquette, pas de moustache, pas de noms de
  personnages. Ce sont des vêtements, portés par nos abeilles.
- **Qui porte quoi** (Agent) : le gagnant choisit sa couleur.
- **Coût** : le catalogue E6 a déjà une casquette à visière (lot 1) et une salopette peinte par le
  code (lot 3, pas encore faite). Il faut les décliner en rouge et en vert.

## 12. Les autres joueurs

| Système | Ce que vit le joueur | Source | Ce qu'il coûte |
|---|---|---|---|
| **L'Essaim** | Il échange un code ami. Il voit l'abeille de ses amis dès le départ et peut la suivre | Cadrage §6.4 et §6.6 | Déjà prévu |
| **Le compteur, les arrivées** | « 37 abeilles en vol. » Les dernières arrivées se voient au Rucher | Cadrage §4 | Déjà prévu |
| **Le Sillage** | « Elle vole dans le sillage de Zonzon, passée ici il y a quatre jours, sous la pluie. » | OshOEz | Léger |
| **La course au souffle** | Un défi entre deux amis en ligne | OshOEz | Lourd (section 11) |
| **Le pseudo libre** | Il tape le nom qu'il veut. Pas de discussion entre joueurs | OshOEz | Un filtre de mots, en français et en anglais, à tenir à jour ; un bouton de signalement ; un pseudo peut être un vrai nom, donc une donnée personnelle |
| **Le Tableau d'honneur** | Un classement entre tous les joueurs | OshOEz | Moyen. Le serveur calcule le voyage ; un score de combat vient du téléphone et peut être falsifié |
| **Les rappels** | Section 5.3 | OshOEz : « on verra » | Moyen |

Ce que l'on classe (Agent) : la plus longue étape, la plus grande vitesse, le meilleur score de
combat, les victoires à la course au souffle, la plus longue série de matins.

Le Salut, le Dortoir, la carte épinglée et le pronostic entre amis de la version précédente sont
retirés (OshOEz : le Sillage seulement).

## 13. Le premier quart d'heure

Un samedi de mai, 10 heures. Le joueur a reçu un lien.

| Minute | Ce qui se passe |
|---|---|
| 0 | Le lien s'ouvre sur Valensole, violet, sous son vrai ciel. Des abeilles au Rucher. Un bouton : « Faire naître une abeille ». Aucune inscription |
| 1 | L'athlète apparaît. Le Sac à dos s'ouvre : 20 accessoires, et 180 silhouettes à trouver. Trois touchers l'habillent |
| 2 | Le pseudo : il tape « Miellette » |
| 3 | La commune : « Où es-tu ? » Il tape trois lettres, ou touche « Me localiser » et choisit parmi cinq |
| 4 | Le numéro secret s'affiche : « C'est ta seule clé. Perdue, ta ruchée est perdue. » Il le copie |
| 5 | Le Bulletin de vol : « Vent dans le dos jusqu'à 16 h. De face demain. » Il touche « Réveil ». Il pronostique où elle se posera ce soir |
| 6 | Vue tunnel : elle file. Tableau de vol : « 25 + 6 = 31 km/h » |
| 7 | Le premier tronçon est prêt (10 à 14 secondes de fabrique, E3). Il ouvre le mode vision : c'est son village, en facettes, la mairie au milieu |
| 8 | Il plie un arbre, presse un nuage : il pleut trois secondes |
| 9 | Une lueur sur un toit, devant. Il la touche au passage : un bonnet d'aviateur. « Trouvé chez toi, le 15 mai. » |
| 11 | L'Entraînement : trois minutes au-dessus de Valensole. Elle tourne seule autour de quatre frelons ; des cercles se resserrent, il touche en rythme. Combo de 5 : une salve part. Le casque de la Garde de la Ruche lui est donné |
| 14 | La Carte : la ligne, son chemin, « 37 abeilles en vol ». Il saisit le code d'un ami |
| 15 | Il ferme : « Elle se pose ce soir à 21 h 08. Demain matin, reviens la réveiller. » |

**S'il arrive de nuit**, l'abeille naît endormie. Il l'habille, saisit sa commune, joue
l'Entraînement. Le jeu lui dit : « Le soleil se lève à 6 h 02. Elle t'attendra à la terrasse, un
café à la main. »

## 14. Une journée type

Un mardi de juin. L'abeille, partie de Lille la veille à 14 heures, est au deuxième jour.

| Heure | Durée | Ce que fait le joueur |
|---|---|---|
| 7 h 10 | 2 min | Il se reconnecte. Elle est à la terrasse du chalet, une tasse à la main, une tasse vide sur la table. Bulletin : « Le soleil est levé depuis 1 h 18. 32 km de vol perdus. » Réveil : énergie 100. Il pronostique Valence. Série de matins : 2 |
| 13 h 40 | 4 min | Visite. Le bouton signale une lueur : en mode vision, un haut-de-forme sur un clocher. Il le touche. Pas de frelons cette fois |
| 18 h 15 | 6 min | Coup d'œil : « 25 + 36 = 61 km/h ». Un bourdonnement : embuscade. « Énergie 100. Ce combat peut en coûter jusqu'à 50. » Trois minutes au rythme des cercles, neuf coups manqués : gagné, énergie 73. Par ce vent, une épaulière Plein Vent. Un ami est en ligne : course au souffle, gagnée. Le boost tiré : la Veilleuse |
| 21 h 40 | 3 min | Elle s'est posée au chalet. Feuille d'étape : 480 km, pronostic à 12 km près. Cinq moments |
| 22 h 30 | 3 min | Il passe la voir dormir sous l'avant-toit. La nuit, pas d'embuscade. Il joue l'Entraînement, pour le score |

Moins de vingt minutes dans la journée, en cinq fois. Seule la première était nécessaire au voyage.

**La même journée, mal menée** : deux embuscades acceptées à midi, 50 points perdus à chacune. À
12 h 40, l'énergie est à zéro : elle se couche près d'Auxerre, neuf heures avant le soleil. Le
lendemain, à la terrasse, le café l'attend.

## 15. Le lexique du jeu

Les noms anglais sont des propositions pour la traduction. « O-BEE-SSÉE » et « Hyperbzz » viennent
du cadrage.

### Le voyage

| Français | Anglais | Ce que c'est |
|---|---|---|
| La Ruchée | The Hive | Tout ce que garde un numéro secret : les sœurs, le Sac à dos, les pots |
| Les Sœurs | Sisters | Les abeilles successives d'une ruchée |
| L'Envol | Take-off | Le premier départ d'une sœur |
| Le Village abeille | Bee village | Un point fixe de la ligne où elle peut s'arrêter : un nom inventé, un vrai paysage |
| La Halte | Halt | Le village choisi pour la prochaine étape |
| L'Auberge, le café du matin | Inn, morning coffee | Là où elle se repose, dans le chalet d'étape ; les 10 points du premier départ après le lever du soleil |
| L'Auberge de fortune | Makeshift inn | Là où elle s'est posée hors d'un village |
| Le Bulletin de vol | Flight bulletin | Le vent et le ciel du jour et du lendemain |
| La Série de matins | Morning streak | À repenser : il n'y a plus de matin imposé |
| L'Étape | Stage | Un vol, d'une halte à la suivante |
| La Bretelle | The Feeder | Le raccordement, de la commune à la ligne |

### Le regard

| Français | Anglais | Ce que c'est |
|---|---|---|
| Le Coup d'œil, la Visite | Glance, Visit | Les deux façons de passer : 30 secondes, 5 minutes |
| Le Tableau de vol | Flight deck | Les six valeurs de la vue tunnel |
| Le Bouton du moment | Moment button | Le bouton qui propose une seule chose à faire |
| Le Carnet de bord | Logbook | Le journal écrit par le serveur, qui se rejoue |
| La Feuille d'étape | Stage sheet | Le bilan d'une étape, à l'arrivée |
| Les Cinq moments | Five moments | Les instants de l'étape à revoir |
| La Carte postale | Postcard | Un instant rouvert par un lien |

### Le chemin

| Français | Anglais | Ce que c'est |
|---|---|---|
| La Rencontre | Encounter | Un combat dans les hautes herbes d'un village (lot 3 des villages) |
| Le Cercle, le Combo | The Ring, Combo | Le cercle qui se resserre sur une zone d'attaque ; les coups réussis à la suite |
| L'Énergie | Energy | La jauge qui dit jusqu'où elle peut voler ; le repos à l'auberge la remonte |
| Le Tempo large | Wide tempo | Le réglage qui élargit la tolérance |
| La Reine des frelons | The Hornet Queen | Le boss, au plateau, une fois par voyage |
| L'Entraînement | Training | Le combat toujours ouvert, au-dessus de Valensole |
| Le Butin | Loot | Ce qu'on trouve en combat et au bord du chemin |
| Le Tampon | Stamp | Le lieu et la date d'un objet trouvé |
| Le Sac à dos | The Backpack | Les accessoires et les armures de la ruchée |
| La Panoplie | Panoply | Les pièces d'une armure |
| La Livrée, le Sceau | Livery, Seal | Un pack aux couleurs d'une maison ; son code à usage unique |

### Valensole et les autres

| Français | Anglais | Ce que c'est |
|---|---|---|
| Le Terminus, la Sortie | The Terminus, the Way Out | Le bout du tube ; la première sortie à l'air libre |
| Le Vol libre | Free flight | Le pilotage à la main, sur le plateau |
| Le Rucher de Valensole | Valensole Apiary | Le lieu commun des arrivées |
| Le Pot, l'Étiquette, la Miellerie | Jar, Label, Honey house | Le miel d'une arrivée ; son voyage ; la collection |
| Le Stade, la Course au souffle | The Stadium, Blow race | Le lieu des mini-jeux ; le mini-jeu du micro |
| Les Tenues de plombier | Plumber outfits | Casquette et salopette, une rouge, une verte |
| Le Souffle | Tailwind | Le boost qui reste, gagné en mini-jeu |
| L'Essaim, le Sillage | The Swarm, Slipstream | Les amis ; leur trace sur la ligne |
| Le Tableau d'honneur | Leaderboard | Le classement entre tous |

## 16. Ce que chaque système coûte

| Système | Pièces touchées | Coût | Source |
|---|---|---|---|
| Réveil, Bulletin, Tableau de vol, Bouton du moment | Serveur, moteur | Léger | OshOEz ; Agent |
| Carnet qui se rejoue, Feuille d'étape, Cinq moments | Serveur, moteur | Moyen | OshOEz ; Agent |
| Objets au bord du chemin, Sac à dos, tampon | Serveur, moteur | Moyen | OshOEz |
| Les 175 accessoires à fabriquer | Meshy, code | Lourd | OshOEz (les 200 annoncés) |
| Combat, premier lot : cercles, combos, embuscades | Moteur, serveur, E9 | Lourd | OshOEz |
| Jauge d'énergie | Serveur, moteur | Léger ; les coups reçus sont comptés par le téléphone | OshOEz |
| Chalet d'étape et café du matin : un modèle, une pose assise, une animation | Modèle 3D, squelette, moteur | Moyen | OshOEz |
| Vol libre à Valensole, avec ses commandes de vol | Moteur, E9 | Lourd, dès le premier lot, en plus du combat automatique | OshOEz |
| Combat complet | Moteur | Lourd, lot suivant ; il reprend les commandes du vol libre | OshOEz |
| Course au souffle | Serveur temps réel, micro, E10 | Lourd | OshOEz |
| Rucher, sœurs, pot, étiquette | Serveur, moteur | Moyen | OshOEz |
| Pseudo libre, Tableau d'honneur | Serveur, modération | Moyen | OshOEz |
| Rappels | Serveur, permission | Moyen | À décider |
| Série de matins, Pronostic, Sillage, Sceau, les trois boosts | Serveur | Léger chacun | OshOEz ; Agent |

## 17. Les risques

| Risque | Ce qui l'atténue |
|---|---|
| **Le matin manqué.** Un joueur qui ne se reconnecte pas ne voyage pas ; un Réveil à midi perd la moitié du jour | Le rappel du lever ; le Réveil d'avance, quand le hasard le donne |
| **L'énergie à zéro.** Un joueur maladroit perd des demi-journées de vol | Le plafond de 50 points par combat ; l'énergie en jeu dite avant d'accepter ; le Tempo large |
| **Le combat qu'on évite.** Laisser passer est gratuit : un joueur prudent ne risque rien | Les armures ne viennent que des combats ; à observer |
| **Le rythme sur téléphone.** Le retard du toucher et du son change d'un appareil à l'autre | L'exploration E9 ; une tolérance large au départ |
| **Les combats au hasard.** Plusieurs visites sans embuscade ; aucune pour qui ne joue que le soir | La garantie après trois tirages vides ; l'Entraînement |
| **La page laissée ouverte, ou un script.** | Les tirages suivent les gestes ; les plafonds par jour |
| **L'annonce des 200.** 175 silhouettes ne peuvent pas tomber tant qu'elles ne sont pas fabriquées | Fabriquer par familles, et n'ouvrir une famille que complète |
| **Le souffle.** Micro refusé, bruit ambiant, téléphones inégaux | L'exploration E10, la commande au toucher |
| **Deux façons de jouer au premier lot.** Le combat se joue sans déplacement, Valensole se pilote | E9 essaie les deux ; le combat complet les réunit |
| **Ce que compte le téléphone.** Un score, des coups reçus : un navigateur modifié peut les fausser | Classer d'abord ce que le serveur calcule |

## 18. Le premier chantier : la ligne depuis Lyon

Décidé par OshOEz : la ligne d'abord, depuis Lyon. Cela remplace « les derniers kilomètres avant
Valensole » du cadrage §10, qui est à mettre à jour.

| Fait | Source |
|---|---|
| 232 km en ligne droite ; le tracé réel n'est pas arrêté | Passation |
| Environ 7 Mo de tronçons, 10 à 14 secondes de fabrique par tronçon | E3 |
| Les deux trous du LiDAR HD sont entre Paris et Lyon, pas sur ce tronçon | Passation |
| Une falaise, au km 502 d'E3, soit à environ 120 km de Valensole, demande un relief au pas de 5 m | E3, section 3 |
| En juin, une abeille réveillée à l'aube arrive le jour même : 9 h 17 de vol | E5 |
| La ligne finit au plateau, où le vol libre piloté fait partie du premier lot | OshOEz |

Ce que la ligne permet d'essayer, dans cet ordre (Agent) :

| # | Essai | Ce qu'on veut savoir |
|---|---|---|
| 1 | Le Réveil et le Coup d'œil, sur un vrai voyage | Revient-on le matin ? Trente secondes dans la journée donnent-elles envie ? |
| 2 | La Feuille d'étape et la règle des Cinq moments | Les moments choisis sont-ils les bons ? Un instant rejoué ressemble-t-il à l'instant vécu ? |
| 3 | Un objet au bord du chemin | Le voit-on, le touche-t-on à 25 km/h ? |
| 4 | Une embuscade avec le premier lot du combat, et le vol libre au plateau | Le cercle se lit-il ? La tolérance est-elle juste ? Pilote-t-on au pouce ? C'est l'exploration E9, élargie aux commandes de vol |
| 5 | La course au souffle | C'est l'exploration E10 |

Pour voir une nuit et un Réveil dès les premiers essais, un départ l'après-midi suffit : elle se
pose avant Valensole.

## 19. Les décisions

### Ce qui est décidé par OshOEz le 2026-12-26

Les quatre tableaux de la section 1 en font la liste. Les plus récentes :

| Décision | Section |
|---|---|
| Le Réveil : sans reconnexion, elle ne repart pas ; un retour tardif perd du temps de vol | 5.1 |
| En attendant le Réveil, elle prend un café à la terrasse d'un petit chalet | 5.8 |
| Les combats n'apparaissent que devant le joueur, et pas à chaque fois | 8.4 |
| Le geste du combat : un cercle se resserre, on touche au bon moment, avec de la tolérance ; des combos | 8.2 |
| Un coup reçu coûte de l'énergie ; sans énergie, elle se couche en plein jour | 8.3 |
| Le vol libre piloté à Valensole arrive dès le premier lot | 10.2 |
| La course au souffle : un stade, un départ arrêté, de l'inertie ; les tenues de plombier | 11.1, 11.5 |
| Trois boosts ; le gagnant en reçoit un, tiré au hasard | 11.4 |
| Tous les écrans d'information sont habillés en carte de voyage | 6.7 |
| En mode vision, une commande montre le tube, translucide | 5.5 |

Quatre décisions changent le cadrage, qui est à mettre à jour :

1. un numéro secret garde une ruchée, et non une seule abeille (§6.4) ;
2. le temps réel entre deux joueurs est ouvert pour les mini-jeux (§3) ;
3. le premier chantier est la ligne depuis Lyon (§10) ;
4. un combat peut coûter le reste de la journée de vol : « perdre ne coûte rien au voyage » est
   remplacé (§6.7).

L'exploration E9 (cadrage §8) est à élargir : le cercle qui se resserre, et les commandes de vol.

### Les choix de l'agent les plus lourds, à confirmer

| # | Choix | Section |
|---|---|---|
| 1 | L'énergie : 3 points par coup reçu, 50 au plus par combat ; voler n'en coûte pas ; pleine à chaque Réveil | 8.3 |
| 2 | Pas d'embuscade quand elle est posée ; laisser passer une embuscade est gratuit | 8.3 |
| 3 | Le rythme : 1,2 à 0,8 seconde de resserrement, 0,15 seconde de tolérance, le réglage « Tempo large » | 8.2 |
| 4 | Les embuscades : un tirage à l'ouverture, puis toutes les 30 minutes de présence active ; une chance sur trois ; trois par jour au plus | 8.4 |
| 5 | La règle des Cinq moments : cinq cases, une note par lieu, un départage | 6.5 |

### Les questions pour OshOEz

Plus aucune question ne l'attend. Deux restent ouvertes, sans urgence :

- **Le téléphone le plus ancien qui doit faire tourner le jeu** : reportée par OshOEz (« on
  traitera les vieux téléphones après »). Elle dira si WebGPU est la base, ou le repli WebGL2,
  qui reste à mesurer avec un appareil Android.
- **La publicité, l'abonnement, le paiement** : question 4 de la passation. L'accès gratuit à la
  météo en dépend (E4, section 3.1), et un bouton pour accélérer aussi.

### Les points de la section 9 du cadrage

| Point à décider « lors de l'étape des règles » | Réponse |
|---|---|
| Ce que le joueur fait : boutons d'action, stats | Sections 5 et 6 |
| Les accessoires, ceux qui se débloquent en route | Section 9 : du butin |
| La preuve d'appartenance pour le pack | Section 9.5 : le sceau |
| L'arrivée, et la saison de la lavande | Sections 7.4 et 10 |
| La définition exacte de la nuit | Section 7.2 |
| Le combat : contre qui, commandes, armure, gain | Section 8 |

## 20. Ce qui n'est pas vérifié

**Rien n'a été joué.** Tout ce document est une conception sur papier, et aucun service extérieur
n'a été consulté pour l'écrire.

| Sujet | Ce qui n'est pas vérifié |
|---|---|
| Les Cinq moments | Que la règle choisisse des moments qui plaisent. Que dix jours d'historique suffisent à dire qu'un ciel est rare. Que la nature des bâtiments de la BD TOPO désigne bien les bâtiments remarquables. Tous les seuils de note |
| Le rejeu d'un instant | Qu'une vingtaine de nombres suffisent à retrouver un moment. Les oiseaux et les objets déplacés n'y seront pas |
| Le combat | Le cercle qui se resserre n'a jamais été joué. Le retard du toucher et du son dans un navigateur de téléphone, la tolérance, les paliers de combo, un combat joué pendant que l'abeille avance : tout attend E9 |
| L'énergie | Aucune valeur essayée : 3 points par coup, 50 par combat, 10 par objet. Que le coucher en plein jour arrive assez souvent pour compter, et assez peu pour ne pas lasser |
| Le chalet | Le squelette a déjà une pose assise, `sommeil`, vue sur les planches d'E6. Restent à essayer : s'asseoir sur une chaise, porter une tasse et boire. Ce que font Méca et Exo, corps entiers, à la terrasse |
| Le vol libre | Des commandes de vol au pouce, jamais essayées. Méca et Exo, à 1,5 fois l'abeille, dans le tube et au Rucher |
| Le butin | Qu'un objet se voie et se touche à 25 km/h. Le rangement des 200 objets par familles est fait sur les titres du catalogue. Les 5 pilotes du lot 0 n'ont pas été revus |
| La course au souffle | Le micro dans un navigateur de téléphone, la reconnaissance d'un souffle, le réglage entre deux appareils, le retard entre deux téléphones : tout attend E10 |
| Les rappels | Les notifications d'un site sur iPhone : conditions citées de mémoire |
| Les durées | Les tableaux d'E5 sont sans vent ; aucune durée n'est recalculée avec le vent entier ni avec un Réveil tardif. Celles depuis Brest sont approximatives |
| Les faits d'abeille cités de mémoire | L'absence de paupières |
| Le droit | Le pseudo libre, l'étiquette publique, le classement, le micro, la conservation d'une ruchée. Aucune lecture juridique |
| Les embuscades | Qu'un tirage au hasard donne un bon rythme. Que les joueurs du soir acceptent de n'avoir que l'Entraînement. La présence active repose sur un signal du navigateur, qu'un script peut imiter |
| Les rythmes | Un tirage toutes les 30 minutes, une chance sur trois, trois par jour ; le modèle de la course (accélération, frottement, 100 mètres) ; les trois boosts : des valeurs de départ, jamais essayées |
