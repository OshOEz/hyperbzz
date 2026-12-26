# Exploration E5 — la vitesse de vol de l'abeille

Date : 2026-12-26. Statut : recherche terminée, recommandations à valider par OshOEz.

Question : « La vitesse de vol de 25 km/h est-elle juste ? » Dans ce document, « choix de
l'agent » marque ce qu'OshOEz n'a pas décidé lui-même et peut corriger.

## 1. La réponse en cinq lignes

1. **25 km/h est juste, on la garde.** Une butineuse chargée, par vent neutre, a été mesurée
   à 7,0 m/s, soit 25,2 km/h ; à vide, à 7,8 m/s, soit 28 km/h [1].
2. C'est une vitesse de trajet direct. Au radar, les moyennes sont plus basses : environ
   18 km/h de vitesse air [2], et 11 km/h pour des abeilles relâchées à 120 m, qui cherchent
   leur ruche [3].
3. **La règle du vent est à corriger.** L'abeille accélère contre le vent et ralentit avec
   lui : 15 km/h de face ne la ramènent pas forcément à 10 km/h. Proposition : ne compter que
   la moitié du vent.
4. La vraie fiction est l'endurance : 25 km/h toute la journée font 390 à 405 km par jour en
   juin, contre environ 59 km pour une vraie butineuse [4].
5. De jour, sans vent, Paris → Valensole prend 1 jour et 9 heures en juin, 2 jours et
   8 heures en décembre.

## 2. Comment lire les sources

Toutes les sources ont été consultées le 2026-12-26. Chaque fait porte une mention :

- **vérifié (article)** : passages lus dans le texte de l'article ;
- **vérifié (résumé)** : seul le résumé a été lu ;
- **vérifié (relais)** : le chiffre a été lu dans une source sérieuse qui cite l'étude
  d'origine, et l'étude d'origine n'a pas été lue ;
- **non vérifié** : page inaccessible, simple extrait de moteur de recherche, ou mémoire.

La **vitesse air** se mesure par rapport à l'air, la **vitesse sol** par rapport au terrain.
Pour convertir : 1 m/s = 3,6 km/h.

## 3. La vitesse de vol

### L'abeille domestique

| Situation | Vitesse | Méthode | Statut |
|---|---|---|---|
| À vide, vent neutre | 7,8 m/s (28 km/h) | Chronométrage dehors, de la ruche à un nourrisseur | vérifié (relais) [1] |
| Chargée, vent neutre | 7,0 m/s (25 km/h) | Même étude | vérifié (relais) [1] |
| À vide puis chargée, vitesse sol, tous vents confondus | 7,5 et 6,5 m/s (27 et 23 km/h) | Même étude, droites de régression | vérifié (relais) [1] |
| Vitesse air moyenne | 5,1 ± 0,3 m/s (18 km/h) | Radar harmonique, premier essai, suivi jusqu'à 250 m | vérifié (résumé) [2] |
| Moyenne d'abeilles relâchées à 120 m de leur ruche et qui la cherchent | environ 3,1 m/s (11 km/h) | Radar harmonique, une position toutes les 3 s | vérifié (article) [3] |
| Pointe des mêmes abeilles | 6,2 à 7,5 m/s en moyenne selon le groupe (22 à 27 km/h) | Même étude | vérifié (article) [3] |
| Faux-bourdon, sections droites | 4,8 m/s (17 km/h) | Radar harmonique | vérifié (article) [5] |
| Valeur retenue par un modèle de colonie de référence | 6,5 m/s (23 km/h) | Synthèse d'ouvrages | vérifié (documentation du modèle) [4] |

Ce qu'il faut en retenir :

- **Aller et retour.** L'aller se fait en général à vide, le retour chargé : l'abeille perd
  environ 10 % de vitesse par vent neutre.
- **Nectar ou pollen.** Aucune mesure de vitesse séparée n'a été trouvée. En vol sur place,
  les butineuses de pollen dépensent environ 10 % de plus que celles de nectar : vérifié
  (résumé) [6].
- **Croisière et pointe.** 25 à 28 km/h est déjà proche du maximum mesuré : la croisière
  d'un trajet direct et la pointe se touchent.
- **Pourquoi le radar donne moins.** Les vols suivis sont courts, avec des virages et des
  recherches, et l'abeille porte une antenne. L'étude [2] dit elle-même que l'effet de
  l'antenne restait à évaluer. Son résumé ne sépare pas l'abeille domestique du bourdon.
- **Ne pas prendre les tunnels pour une croisière.** L'abeille y règle sa vitesse sur le
  défilement des parois, donc elle ralentit dans un tunnel étroit.

### Le frelon et le bourdon, pour le mode combat

| Insecte | Vitesse | Méthode | Statut |
|---|---|---|---|
| Frelon asiatique (*Vespa velutina*) | environ 5 m/s (18 km/h), pointe à 6,9 m/s (25 km/h) relevée une fois | Radar harmonique, du nid au terrain de chasse | vérifié (article) [7] |
| Frelon asiatique | 1,56 m/s (6 km/h) | Manège de vol ; les auteurs jugent la vitesse sous-estimée | vérifié (article) [8] |
| Frelon européen (*Vespa crabro*) | jusqu'à 6 m/s (22 km/h) | Vol libre | vérifié (relais) [8] |
| Bourdon terrestre (*Bombus terrestris*) | 3,9 à 6,1 m/s (14 à 22 km/h) | Calcul de l'agent : distance moyenne ÷ temps de vol moyen, quatre bourdons suivis au radar | données vérifiées (article) [9] |

**Conséquence pour le combat (choix de l'agent) :** un frelon n'est pas plus rapide qu'une
abeille lancée en ligne droite. Il doit gagner par l'embuscade et la masse, pas par la
poursuite. Le frelon européen ralentit quand la lumière baisse, mais sa vitesse ne dépend pas
de la température chez les ouvrières : vérifié (résumé) [10]. Pour le jeu : abeille 25 km/h,
frelon européen 22, frelon asiatique 18, bourdon 18.

## 4. Le vent

### Ce que fait l'abeille

- **Elle compense.** En tunnel, elle augmente sa vitesse air et garde presque sa vitesse sol,
  même contre un vent égal à la moitié de sa vitesse maximale relevée : vérifié (résumé)
  [11]. Ce vent atteignait 3,8 m/s (14 km/h) : vérifié (relais) [12].
- **Dehors aussi.** Entre 3 m/s de face et 3 m/s de dos, la vitesse de croisière change très
  peu : vérifié (relais) [1]. Au radar, plus le vent pousse, plus la vitesse air baisse :
  vérifié (résumé) [2].
- **La compensation n'est pas toujours complète.** Dans une des expériences en tunnel,
  l'abeille va plus lentement contre le vent et plus vite avec lui : vérifié (article) [12].
- **Elle vole plus bas contre le vent et plus haut avec lui** : vérifié (article) [12].
- **Elle n'aime pas le vent de dos.** En tunnel, au-delà de 2 m/s (7 km/h) dans le dos, elle
  se pose ou fait demi-tour : vérifié (article) [12]. Ce tunnel est lent et étroit : ce
  seuil ne vaut pas pour un vol de croisière dehors.
- **Elle corrige la dérive latérale**, en vol dirigé : vérifié (résumé) [13].

### L'addition simple est-elle acceptable ?

« Vitesse sol = vitesse air ± vent » est exact en physique, à condition que la vitesse air
ne change pas. Or l'abeille la change. L'addition simple **exagère donc l'effet du vent**.
Elle est jouable, mais 10 et 40 km/h pour un vent de 15 km/h sont des valeurs de fiction.

À l'inverse, on ne peut pas affirmer que l'abeille compense tout à 15 km/h de face : il lui
faudrait 40 km/h de vitesse air, bien au-dessus des pointes mesurées. **Aucune mesure n'a été
trouvée pour un vol de croisière dehors avec 15 km/h de vent.**

## 5. Les seuils de météo et de lumière

| Facteur | Ce que disent les sources | Ce que dit la passation |
|---|---|---|
| Froid | Quelques sorties sous 10 °C ; début du vol vers 10 °C ; pleine activité au-dessus de 12 à 14 °C : vérifié (relais) [14, 15] | 10 °C : **confirmé** comme minimum, pas comme confort |
| Chaleur | Limite courante vers 40 °C ; des vols à 46 °C ont été rapportés : vérifié (relais) [14]. À 40 °C, l'abeille chargée vole encore en réduisant sa dépense, et le dessèchement la limite : vérifié (résumé) [16] | 40 °C : **confirmé** comme repère, pas comme mur |
| Optimum | 20 à 25 °C [14] ou 22 à 25 °C [15] : vérifié (relais) | 20 à 30 °C : **un peu large** |
| Vent qui arrête le butinage | Au-delà de 24 à 34 km/h : vérifié (relais) [15] | 24 km/h : **confirmé**, c'est le bas de la fourchette |
| Vent qui gêne | Dès 9 à 13 km/h, les visites de fleurs baissent d'environ 35 à 40 % : vérifié (relais) [14] | Absent : **à ajouter** |
| Pluie | Elle arrête le butinage [15] ; gêne nette au-delà de 3 à 5 mm par jour, sans effet mesuré d'une pluie légère dans une étude [14] : vérifié (relais) | « La pluie les arrête » : **confirmé, sauf pluie légère** |
| Lumière | Butinage arrêté vers 50 lux, activité dehors presque nulle vers 10 lux : vérifié (relais) [17]. Si la lumière s'éteint en plein vol, l'abeille tombe : vérifié (article) [17] | Absent : **à ajouter** |

Deux précautions :

- Ces seuils décrivent surtout le **butinage**. Le vent gêne en partie parce que l'abeille
  hésite à redécoller des fleurs. Le vol de trajet n'a pas de seuil propre trouvé.
- Une source donne 600 à 1 700 lux pour le début du vol [15], bien plus que les 50 lux
  ci-dessus. Le seuil dépend de la méthode et de la saison.

## 6. L'endurance : la vraie fiction du jeu

### Les mesures

- **Butinage habituel.** Moyenne de 0,5 km au printemps, 2,2 km en été et 1,3 km en automne
  sur un site anglais : vérifié (résumé) [18].
- **Butinage lointain.** Pendant la bruyère d'août, moyenne de 5,5 km, et 10 % des abeilles
  au-delà de 9,5 km : vérifié (résumé) [19]. Le maximum cité est d'environ 14 km : vérifié
  (relais) [20].
- **Retour à la ruche.** Des abeilles lâchées à 11 km sont rentrées, certaines après
  plusieurs jours : vérifié (article) [21].
- **Par jour.** 59 ± 14 km en moyenne ; une étude plus ancienne donne jusqu'à 72 km :
  vérifié (relais) [4].
- **Dans une vie.** 838 km au maximum : vérifié (relais) [4]. L'idée d'une réserve de vol
  fixe qui tuerait l'abeille est contestée par une étude plus récente : vérifié (article)
  [22].

### Le carburant

Coût du vol : environ 0,005 à 0,007 kJ par km selon les études, et jusqu'à 0,011 kJ par km
pour une abeille chargée. Données vérifiées (relais) [4, 23] ; les conversions ci-dessous sont
des calculs de l'agent, avec 17 kJ par gramme de sucre.

- **Par kilomètre : 0,3 à 0,6 mg de sucre.**
- **Par plein :** un jabot de 50 µl [4] rempli de sirop de 40 à 50 % contient environ 24 à
  31 mg de sucre (densité du sirop de mémoire, non vérifiée), soit **40 à 100 km en
  théorie, 1 h 30 à 4 h de vol**. C'est un plafond de calcul : aucun vol libre de cette
  longueur sans ravitaillement n'a été trouvé.
- **Paris → Valensole :** 190 à 400 mg de sucre, soit 6 à 17 pleins.

### Réaliste ou non ?

| Élément du jeu | Verdict |
|---|---|
| Voler à 25 km/h en ligne droite | **Réaliste** |
| Dormir la nuit | **Réaliste** |
| Voyager par étapes, avec des repos | **Réaliste pour une cousine** : l'abeille géante d'Asie migre jusqu'à 200 km, en colonie et probablement par étapes. Vérifié (résumé) [24] |
| Voler 8 heures par jour (200 km) | **Fiction** : plus de trois fois la distance quotidienne moyenne. Même avec des pleins, rien ne montre qu'une abeille tienne ce rythme |
| Voler du lever au coucher en juin (390 à 405 km) | **Fiction franche** : près de sept fois la moyenne |
| Paris → Valensole pour une seule abeille (624 km) | **Fiction** : les trois quarts du record de toute une vie, en deux ou trois jours |
| Quitter seule sa colonie pour toujours | **Fiction** |
| Voyager en décembre | **Fiction** : le froid garde le plus souvent les abeilles en grappe dans la ruche (de mémoire, non vérifié) |

La fiction à assumer tient en une phrase (choix de l'agent) : **la vitesse est vraie,
l'endurance est donnée par l'hyperloop.** Le tube abrite, guide et nourrit l'abeille. Des
« stations de nectar » tous les 50 km environ rendraient le mensonge cohérent, et chaque
plein donnerait une ligne au journal de bord.

## 7. Le sommeil

Oui, les abeilles dorment, et les butineuses dorment surtout la nuit.

- **Combien de temps.** Les butineuses observées dormaient pendant 53 % des relevés de nuit
  et 11 % des relevés de jour, soit 28,5 % du total : vérifié (article) [25]. Cela fait
  environ 6 h 50 par 24 heures (calcul de l'agent).
- **En morceaux.** Une cinquantaine d'épisodes par nuit ; le plus long dure 10 à 15 minutes
  en moyenne : vérifié (article) [26]. Le sommeil est le plus profond vers la septième
  heure de repos : vérifié (résumé) [27].
- **La posture.** Corps et membres s'affaissent dans le sens de la gravité. L'abeille dort
  en groupe, seule, appuyée contre une paroi, ou **suspendue immobile par les griffes** :
  vérifié (article) [25].
- **Les antennes.** Immobiles en sommeil profond ; petits balancements ou tressaillements en
  sommeil léger : vérifié (article) [28].
- **La respiration.** L'abdomen pompe par salves, séparées par des pauses d'au moins
  10 secondes : vérifié (article) [28].
- **Le lieu.** Les butineuses dorment hors des alvéoles, dans des zones plus fraîches du
  nid : vérifié (article) [28].

**Pour l'animation (choix de l'agent) :**

1. L'abeille s'accroche par les griffes à la paroi du tube et s'affaisse vers le bas en
   quelques secondes : tête basse, antennes tombantes, ailes repliées.
2. Sommeil profond : rien ne bouge, sauf une salve de pompage de l'abdomen toutes les 30
   secondes environ.
3. Sommeil léger, de temps en temps : une antenne ou une patte tressaille.
4. Toutes les 10 à 15 minutes, un bref réveil : elle relève les antennes, puis se rendort.

## 8. Les durées de voyage recalculées

### Formule et hypothèses

Durée de vol = distance ÷ vitesse sol. On remplit ensuite chaque journée du lever au coucher
du soleil ; l'abeille repart au lever suivant.

- Distances en ligne droite de la passation : 232 et 624 km. Un tracé de 10 % plus long
  ajoute 10 % de temps de vol.
- Départ au lever du soleil. Un départ à midi peut ajouter une nuit.
- Jours de solstice, 21 juin et 21 décembre : les deux extrêmes de l'année.
- Durée du jour calculée par la formule astronomique : soleil à −0,833°, sans relief.
  **Durée = 2/15 × arccos[(sin(−0,833°) − sin φ × sin δ) ÷ (cos φ × cos δ)]**, avec φ la
  latitude et δ = ±23,44°. Elle est recalculée chaque jour à l'endroit où se trouve
  l'abeille ; le décalage du lever lié à la longitude est négligé.

| Durée du jour | Paris | Lyon | Valensole |
|---|---|---|---|
| 21 juin | 16 h 11 | 15 h 43 | 15 h 28 |
| 21 décembre | 8 h 14 | 8 h 40 | 8 h 54 |

### Résultats

« Vol » est le temps passé en l'air ; « total » compte les nuits, du départ à l'arrivée. Le
vent est supposé constant et dans l'axe pendant tout le trajet, ce qui n'arrive jamais : ce
sont des bornes.

| Vent et règle | Vitesse sol | Lyon : vol | Lyon, juin : total | Lyon, déc. : total | Paris : vol | Paris, juin : total | Paris, déc. : total |
|---|---|---|---|---|---|---|---|
| Sans vent | 25 km/h | 9 h 17 | 9 h 17 | 1 j 0 h 37 | 24 h 58 | 1 j 8 h 47 | 2 j 8 h 14 |
| 15 km/h de face, règle actuelle | 10 km/h | 23 h 12 | 1 j 7 h 29 | 2 j 5 h 46 | 62 h 24 | 3 j 14 h 27 | 7 j 2 h 44 |
| 15 km/h de face, **règle proposée** | 17,5 km/h | 13 h 15 | 13 h 15 | 1 j 4 h 35 | 35 h 39 | 2 j 3 h 38 | 4 j 1 h 42 |
| 15 km/h de dos, règle actuelle | 40 km/h | 5 h 48 | 5 h 48 | 5 h 48 | 15 h 36 | 15 h 36 | 1 j 7 h 21 |
| 15 km/h de dos, **règle proposée** | 32,5 km/h | 7 h 08 | 7 h 08 | 7 h 08 | 19 h 12 | 1 j 3 h 01 | 2 j 2 h 25 |

Les ordres de grandeur du document d'orientations sont confirmés : moins de 2 jours en juin
et environ 3 jours en décembre depuis Paris.

**Point d'attention :** la durée décidée du voyage est de « plusieurs jours ». Or Lyon →
Valensole tient dans une seule journée de juin, et Paris → Valensole n'y compte qu'une nuit.

## 9. Recommandation

Tout ce qui suit est un **choix de l'agent**, à valider à l'étape des règles.

1. **Vitesse de base : 25 km/h, inchangée.** C'est la vitesse mesurée d'une abeille chargée
   par vent neutre. Dans le jeu, elle porte ses accessoires et ses provisions. La case
   « à vérifier » du document d'orientations peut être levée.
2. **Règle de vent : vitesse sol = 25 + 0,5 × vent dans l'axe**, le vent étant positif dans
   le dos et négatif de face, avec un **plancher de 10 km/h et un plafond de 40 km/h**.
   - 15 km/h de face donnent 17,5 km/h ; 15 km/h de dos donnent 32,5 km/h.
   - Les bornes 10 et 40 du document d'orientations restent, atteintes à 30 km/h de vent.
   - Le vent de travers ne change pas la vitesse, seulement l'inclinaison de l'abeille.
   - Le coefficient 0,5 est un compromis entre l'addition simple (1) et la compensation
     presque complète des tunnels (0). **Il ne vient d'aucune mesure.**
   - Même adoucie, la règle demande 32,5 km/h de vitesse air pour 15 km/h de face, un peu plus
     que les pointes relevées. Le tube, qui abrite, explique le reste.
3. **Seuils de météo.** Ils changent le ciel, l'attitude de l'abeille et son journal, jamais
   l'arrêt complet, comme décidé.

   | Affichage proposé | Seuil |
   |---|---|
   | « Elle est dans son élément » | 20 à 25 °C, vent sous 10 km/h, sans pluie |
   | « Le vent la secoue » | Vent à partir de 10 km/h |
   | « Dehors, elle ne volerait pas : le tube la protège » | Sous 10 °C, au-dessus de 40 °C, vent au-delà de 24 km/h, ou pluie autre que légère |

4. **Nuit : du coucher au lever du soleil**, à l'endroit où se trouve l'abeille. C'est simple
   à calculer et prudent : l'activité cesse vers 50 à 10 lux, un niveau atteint après le
   coucher, pendant le crépuscule (non vérifié pour l'abeille en vol de trajet).
5. **Dire la fiction au joueur** : « la vitesse est vraie, l'endurance vient du tube ».

Si OshOEz valide, il faudra corriger la section 4 du document d'orientations (vitesse, effet
du vent) et la partie « Les abeilles » de la passation. L'agent ne les a pas modifiées.

## 10. Idées reçues écartées

- **« 25 km/h est un chiffre sans source. »** Il en a une : des chronométrages publiés en
  1963 [1].
- **« Un vent de 15 km/h retire 15 km/h à l'abeille. »** Elle compense, au moins en partie.
- **« L'abeille s'arrête à 24 km/h de vent. »** C'est le bas d'une fourchette de 24 à
  34 km/h, et elle est gênée bien avant.
- **« Le frelon rattrape l'abeille à la course. »** Les mesures trouvées ne le montrent pas.
- **« L'abeille ne s'éloigne pas à plus de 3 km. »** C'est une habitude, pas une limite : elle
  butine parfois à plus de 9 km.

## 11. Ce qui reste non vérifié

- **Les articles d'origine de la vitesse [1], de la distance quotidienne et de vie [4] et du
  frelon européen en vol libre** : ils n'ont pas pu être ouverts. Leurs chiffres viennent de
  sources qui les citent.
- **L'effet de 15 km/h de vent sur un vol de croisière dehors** : aucune mesure trouvée.
- **La vitesse maximale.** Des sites de vulgarisation donnent environ 24 km/h en croisière et
  19 km/h en charge, sans citer de mesure. Aucune source première n'a été trouvée pour une
  pointe nette au-dessus de 30 km/h.
- **Les heures de vol par jour.** Un extrait de revue donne 1 à 3 heures hors de la ruche par
  jour de vol ; l'article était inaccessible.
- **L'altitude de croisière**, le nombre d'arrêts que ferait une vraie abeille, et la durée du
  jour comparée à un almanach officiel.

## 12. Questions pour OshOEz

1. Valides-tu la règle de vent adoucie (la moitié du vent, entre 10 et 40 km/h) ?
   Recommandation : oui.
2. En juin, Lyon → Valensole dure moins d'une journée. Est-ce acceptable pour un voyage de
   « plusieurs jours », ou faut-il des haltes ? Recommandation : garder la vitesse et ajouter
   de courtes haltes de nectar.
3. Le jeu dit-il ouvertement au joueur que l'endurance est inventée ? Recommandation : oui,
   dans une fiche « vrai ou faux ».

## 13. Références

1. Wenner A. M. (1963), « The flight speed of honeybees: a quantitative approach », *Journal
   of Apicultural Research* 2, 25-32. Résumé et méthode lus dans la base BioNumbers :
   https://bionumbers.hms.harvard.edu/bionumber.aspx?id=107550. Les vitesses 7,8 et 7,0 m/s
   sont aussi reprises dans https://academic.oup.com/beheco/article/33/2/386/6522235
2. Osborne J. L. et al. (1997), « Harmonic radar: a new technique for investigating bumblebee
   and honey bee foraging flight », *Acta Horticulturae* 437, 159-164. Résumé :
   https://ishs.org/ishs-article/437_15/
3. Wolf S. et al. (2014), « So near and yet so far: harmonic radar reveals reduced homing
   ability of Nosema infected honeybees », *PLoS ONE* 9, e103989.
   https://pmc.ncbi.nlm.nih.gov/articles/PMC4123971/
4. Documentation des variables du modèle BEEHAVE, qui cite notamment Neukirch (1982), Lindauer
   (1948), Goller et Esch (1990) et Schmid-Hempel et al. (1985) :
   https://static.igem.org/mediawiki/2016/e/e1/T--Wageningen_UR--BEEHAVE_variables.pdf
5. « Harmonic radar tracking reveals that honeybee drones navigate between multiple aerial
   leks » (2021), *iScience*. https://pmc.ncbi.nlm.nih.gov/articles/PMC8257961/
6. « Effects of load type (pollen or nectar) and load mass on hovering metabolic rate and
   mechanical power output in the honey bee Apis mellifera » (2003), *Journal of Experimental
   Biology*. https://doi.org/10.1242/jeb.00347
7. « An innovative harmonic radar to track flying insects: the case of Vespa velutina »
   (2019), *Scientific Reports*. https://pmc.ncbi.nlm.nih.gov/articles/PMC6700122/
8. Sauvard D. et al. (2018), « Flight capacities of yellow-legged hornet workers from an
   invasive population in Europe », *PLoS ONE* 13, e0198597.
   https://pmc.ncbi.nlm.nih.gov/articles/PMC5993251/
9. « Life-long radar tracking of bumblebees » (2016), *PLoS ONE*.
   https://pmc.ncbi.nlm.nih.gov/articles/PMC4973990/
10. Spiewok S., Schmolz E. (2006), « Changes in temperature and light alter the flight speed
    of hornets (Vespa crabro L.) », *Physiological and Biochemical Zoology* 79, 188-193.
    https://doi.org/10.1086/498181
11. Barron A., Srinivasan M. V. (2006), « Visual regulation of ground speed and headwind
    compensation in freely flying honey bees », *Journal of Experimental Biology* 209, 978-984.
    https://doi.org/10.1242/jeb.02085
12. « The effect of optic flow cues on honeybee flight control in wind » (2021), *Proceedings
    of the Royal Society B*. https://pmc.ncbi.nlm.nih.gov/articles/PMC7893265/
13. « The automatic pilot of honeybees » (2003), *Proceedings of the Royal Society B*.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC1691532/
14. Vincze C. et al. (2024), « A review of short-term weather impacts on honey production »,
    *International Journal of Biometeorology*.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC11785677/
15. Université du Maine, « Background: Honeybee Flight Activity Index », qui cite notamment
    Kevan et Baker (1983), Vicens et Bosch (2000) et Burrill et Dietz (1981) :
    https://extension.umaine.edu/ipm/?p=15134
16. « Flying, nectar-loaded honey bees conserve water and improve heat tolerance by reducing
    wingbeat frequency and metabolic heat production » (2024), *PNAS*.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC10823226/
17. « Flight in the dark: different responses to darkness in flying insects » (2026), *Journal
    of Experimental Biology*, qui cite Kevan et Baker (1983) pour les seuils de 50 et 10 lux.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC13245909/
18. « Waggle dance distances as integrative indicators of seasonal foraging challenges »
    (2014), *PLoS ONE*. https://pmc.ncbi.nlm.nih.gov/articles/PMC3973573/
19. Beekman M., Ratnieks F. L. W. (2000), « Long-range foraging by the honey-bee, Apis
    mellifera L. », *Functional Ecology* 14, 490-496.
    https://doi.org/10.1046/j.1365-2435.2000.00443.x
20. Ratnieks F. L. W., Shackleton K. (2015), « Does the waggle dance help honey bees to forage
    at greater distances than expected for their body size? », *Frontiers in Ecology and
    Evolution*. https://www.frontiersin.org/articles/10.3389/fevo.2015.00031/full
21. « Large scale homing in honeybees » (2011), *PLoS ONE*.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC3094336/
22. « Regulation of life history determines lifespan of worker honey bees » (2007),
    *Experimental Gerontology*, qui discute l'hypothèse de Neukirch (1982).
    https://pmc.ncbi.nlm.nih.gov/articles/PMC2398712/
23. Baveco J. M. et al. (2016), « An energetics-based honeybee nectar-foraging model… »,
    *PeerJ* 4, e2293. https://pmc.ncbi.nlm.nih.gov/articles/PMC4991850/
24. « Migrating giant honey bees (Apis dorsata) congregate annually at stopover site in
    Thailand » (2012), *PLoS ONE*. https://pmc.ncbi.nlm.nih.gov/articles/PMC3446981/
25. Klein B. A. et al. (2008), « Caste-dependent sleep of worker honey bees », *Journal of
    Experimental Biology* 211, 3028-3040. Texte intégral : https://d-nb.info/1079846573/34
26. « Sleep in honey bees is affected by the herbicide glyphosate » (2020), *Scientific
    Reports*. https://pmc.ncbi.nlm.nih.gov/articles/PMC7324403/
27. « The dynamics of sleep-like behaviour in honey bees » (2003), *Journal of Comparative
    Physiology A*. https://doi.org/10.1007/s00359-003-0436-9
28. Klein B. A. et al. (2014), « Mapping sleeping bees within their nest », *PLoS ONE*.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC4100802/ ; salves de respiration aussi décrites
    dans Klein B. A., Busby M. K. (2020), « Slumber in a cell », *PeerJ*.
    https://pmc.ncbi.nlm.nih.gov/articles/PMC7414769/
