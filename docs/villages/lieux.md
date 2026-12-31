# Les vrais lieux qui ressemblent aux photos

Pour chaque village d'abeilles, sauf La Confluence des Arches, le vrai lieu le plus proche de sa photo d'ambiance de jour. OshOEz (2026-12-28) : la photo passe avant le lieu actuel, une halte peut
bouger. **Tous les lieux ci-dessous sont des choix de l'agent**, à corriger au besoin. Ceux de Lyon–Valensole sont dans les données depuis le 2026-12-29 ; les autres pas encore.

**Comment c'est mesuré.** Les carreaux IGN des lignes construites, lus avec le décodeur du moteur ; un point tous les 20 à 50 m, à 2 km de la voie au plus, 48 directions de regard par point, une note par exigence de la photo ; puis une
image sommaire du relief et des champs pour les finalistes. Coordonnées en Lambert-93 ; « façade » et « regard » : 0° au nord, 90° à l'est ; « voie » : distance au point le plus proche de la ligne. Les cultures sont celles du registre parcellaire, qui change
chaque année. Pentes et largeurs d'eau à 10 m près. **« Non mesuré »** : proposé de mémoire, sans carreau.

## Fait : le tracé de Lyon → Valensole (2026-12-29)

La ligne passe maintenant par les vrais lieux des six premiers villages. **Tout ce qui suit est un choix de l'agent.** Longueur : 316 225 m (317 805 avant), `version` 2 de `trace.json`, 1 037 carreaux (1 041 avant) et 178 carrés lointains.

| Halte (`id`) | Km avant | Km après | Sorte avant → après | Lieu retenu |
|---|---|---|---|---|
| `lyon` | 0 | 0 | clairière | **01**, rive gauche du Rhône (842 820 ; 6 518 713), regard 201° |
| `vienne` | 25,0 | 25,0 | lampion | Vienne |
| `roussillon` | 44,1 | 44,1 | cime | Roussillon |
| `sarras` | 63,3 | 59,3 | péniche → lampion | Andancette |
| `tain` | 78,3 | 74,408 | toits → clairière | **02**, vignes de Gervans (844 340 ; 6 446 930), regard 195° |
| `valence` | 96,1 | 99,12 | cime | Portes-lès-Valence |
| `loriol` | 114,1 | 123,799 | pilotis | Saulce-sur-Rhône |
| `montelimar` | 137,9 | 148,115 | toits → clairière | **03**, coteau de Malataverne (837 820 ; 6 376 780), regard 105° |
| `trois-chateaux` | 162,2 | 163,397 | cime | Saint-Paul-Trois-Châteaux |
| `orange` | 185,9 | 186,4 | toits | Orange |
| `entraigues` | 203,6 | 201,423 | clairière | **04**, melons de Bédarrides (853 463 ; 6 327 912), regard 37° |
| `cavaillon` | 224,0 | 225,2 | lampion → grand mât | Cavaillon |
| `merindol` | 242,0 | 243,262 | vire → péniche | Mérindol |
| `villelaure` | 262,3 | 263,885 | clairière → vire | Villelaure |
| `mirabeau` | 281,0 | 282,901 | grand mât → cime | **05**, défilé de Mirabeau (915 100 ; 6 291 340), regard 30° |
| `manosque` | 301,6 | 301,22 | toits | Manosque |
| `valensole` | 317,805 | 316,225 | l'arrivée | **06**, bord ouest du plateau (936 729 ; 6 310 156), regard 345° |

Écarts entre haltes : 15,0 à 25,0 km.

**Comment la voie passe.** La vue au repos est au point où la photo est prise ; la chaise est toujours à gauche de la voie. La voie doit donc faire un angle de 34 à 146° avec le regard, sinon le tube traverse le champ de la photo. C'est cet angle, plus que la distance, qui coûte des mètres :

| Lieu | Courbe entre les km (anciens) | Longueur ajoutée |
|---|---|---|
| Lyon | 0 à 5, redessinés | 0 m |
| 02 Gervans | 70 à 80,5 | + 984 m |
| 03 Malataverne | 134,5 à 152,5 | + 213 m |
| 04 Bédarrides | 196 à 205 | + 65 m |
| 05 Mirabeau | 278,5 à 284,5 | + 16 m |
| 06 Valensole | la fin | − 2 860 m |

Hors de ces courbes, la voie n'a pas bougé d'un mètre ; du km 5 au km 70, son kilométrage non plus.

**Les seconds lieux écartés** : 02 B demande la même courbe en S, sans vignes ; 03 B n'a pas de pente et met le tube dans le champ ; 04 B n'économise que 65 m ; 05 et 06 : A est près de la ligne et ressemble le plus.

**À 66 m au moins du bord du carreau**, pour que le relief modelé tienne dans un seul :

- **Gervans** est à 90 m au sud du point mesuré plus bas, donc à 70 m du bord. Mieux qu'à 50 m au nord : 57 vignes sur 60 points dans 45 m, bâtiment le plus proche à 159 m, Rhône à 645 m et 59 à 63 m plus bas ;
- les cinq autres étaient déjà à plus de 66 m, ou y sont.

**Lyon** est à 59 m de la [conception des haltes](../superpowers/specs/2026-12-28-villages-3d-haltes-design.md), plus au sud sur le même quai : là-bas, un immeuble de 20 m était dans la place de la gare.

**Valensole** est à 100 m du point mesuré plus bas : au premier point, les vrais rangs de lavande et le village faisaient ensemble 511 000 triangles au pire.

**À confirmer par OshOEz : le grand mât quitte Mirabeau**, où il l'avait choisi, pour Cavaillon (trajet de 93 m). Au point de vue de la photo, le mât dessiné heurte le versant ; il ne tient qu'une trentaine de mètres plus tôt, vers le km 282,871. La photo a
été préférée. Le remettre à Mirabeau demande : la halte 30 m plus tôt, Cavaillon en lampion, Andancette en cime, Roussillon en clairière (non essayé).

## Synthèse

Les kilomètres de cette synthèse et des sections qui suivent sont ceux de l'ancien tracé, avant le déplacement.

| Village | Lieu retenu | Ligne, km | Voie | Façade | Ressemblance | Halte | À modeler d'abord |
|---|---|---|---|---|---|---|---|
| 06 Valensole | bord ouest du plateau (936 700 ; 6 310 060) | `lyon-valensole` 314,8 | 597 m | 165° | **forte** | l'arrivée recule de 3 km ; Manosque −1,8 km | rien : le vrai paysage est gardé |
| 05 Durance | défilé de Mirabeau (915 100 ; 6 291 340) | `lyon-valensole` 281,7 | 111 m | 210° | **forte** | Mirabeau +0,7 km | une Durance plus large, les terrasses, la barre rocheuse |
| 04 Comtat | champ de melons de Bédarrides (853 463 ; 6 327 912) | `lyon-valensole` 200,2 | 545 m | 217° | **forte** | Entraigues −3,4 km ; Orange −0,7 km | l'enceinte, l'étang et le rocher du fond |
| 02 Coteaux | vignes de Gervans (844 340 ; 6 447 020) | `lyon-valensole` 74,3 | 869 m | 15° | **forte** | Tain −4 km ; Sarras −4,1 km | les terrasses, un Rhône plus large |
| 03 Montélimar | coteau de Malataverne (837 820 ; 6 376 780) | `lyon-valensole` 147,1 | 1 058 m | 285° | moyenne à forte | Montélimar +9,2 ; Loriol +8 ; Valence +1 km | la garrigue ouverte à gauche, les cyprès |
| 10 Beffroi | langue de terre du canal de la Deûle (692 421 ; 7 048 070), posé | `lille-amiens` 19,6 | 41 m | 186° | **forte** | Don +2,1 km | l'écluse, les quais, les prés |
| 08 Tuffeau | **posé** : lisière de bois dans la plaine à blé (594 760 ; 6 835 230) | `chartres-paris` 22,9 | 83 m | 230° | **forte** | pas une halte, vu en vol | la butte de roche et sa rampe, la cour ; vrais champs et vraie forêt gardés |
| 07 Zinc | forêt de l'étang de la Tour (619 505 ; 6 843 145) | `chartres-paris` 52,9 | 73 m | 185° | **forte** | aucune halte | rien : posé, il se voit en vol |
| 17 Alpes | rive est du lac du Sautet, sous Ambel (931 252 ; 6 416 386), retenu par l'Architecte | `grenoble-sisteron` 60,7 | 193 m | 152° | **forte** | aucune : `sautet` reste au km 60,6 | posé le 2026-12-30 ; les vrais arbres y sont dessinés en sapins ; la neige et la taille des sommets |
| 19 Calanque | lac de Sainte-Croix, presqu'île du Galetas (959 812 ; 6 305 928), retenu par l'Architecte | `nice-valensole` 135,2 | 267 m | 203° | moyenne à forte | Aiguines +1,78 km ; Roumoules +1,86 km | **posé** le 2026-12-30 ; le versant blanc, le cap, les terrasses : presque tout est du remblai |
| 09 Doubs | bord de falaise face à Hyèvre (960 122 ; 6 701 444), posé | `mulhouse-besancon` 127,3 | 101 m | 125° | **forte** | `baume-les-dames` −7,1 km | posé le 2026-12-30 ; le bras d'eau, les rochers, les vignes et la falaise d'en face sont modelés |
| 14 Vosges | coteau de vignes au sud de Kaysersberg (1 018 220 ; 6 789 760), **posé le 2026-12-30** | `strasbourg-mulhouse` 78,6 | 300 m | 70° | **forte** | `kaysersberg` +0,9 km | les trois terrasses, les murs, les rangs de vigne, des sapins ; le sommet boisé est 3° trop haut |
| 18 Occitanie | étang de Bages-Sigean, île Sainte-Lucie (703 345 ; 6 216 870), retenu par l'Architecte | `perpignan-narbonne` 64,9 | 187 m | 285° | **forte** | Port-la-Nouvelle +2,1 km | **posé** le 2026-12-30 ; le terre-plein du hameau, pris sur l'étang ; la garrigue et sa crête, devant la vraie colline |
| 15 Estuaire | baie de Txingudi, à Hendaye (312 961 ; 6 263 479) | Bayonne–Pau, à prolonger | | | forte, mesuré sans carreau | | le quai et le bassin, les pins devant Hendaye, le lointain côté Espagne |
| 11 Craie | plateau de Varengeville (554 749 ; 6 981 752) | Dieppe–Rouen, à construire | | | forte, mesuré sans carreau | | la falaise à pic, les haies qui cachent les maisons du sud |
| 13 Bocage | vallée de l'Argos, à Chazé-sur-Argos (409 627 ; 6 734 670) | Rennes–Angers, à construire | | | forte, mesuré sans carreau | | les berges resserrées, les haies, les routes |
| 12 Granit | Les Rospects, au nord de la pointe Saint-Mathieu (124 853 ; 6 832 433) | Brest–Rennes, à construire | | | forte, mesuré sans carreau | | l'anse et la digue, plus bas que la vraie falaise |
| 16 Volcan | puy de Louchadière, bord nord du cratère (695 925 ; 6 528 275), **posé le 2026-12-30** | `limoges-clermont` 198,8 | 68 m | 163° | **forte** | La Coquille −2,5 km | le lac, le bord sud et ouest du cratère relevé, le sommet de l'est abaissé, le bois retiré |
| 20 Corse | éperon entre Miomo et Lavasina, au nord de Bastia (1 228 832 ; 6 205 470) | Ajaccio–Bastia, à construire | | | forte, mesuré sans carreau | | le cap de granite, le maquis devant les maisons modernes |

**L'écart entre haltes tient** (calcul fait avant de courber la ligne ; les vrais kilomètres sont dans « Fait »). Tous ces déplacements faits ensemble sur `lyon-valensole` donnent, en km : Lyon 0 ; Vienne 25 ; Roussillon 44,1 ; Sarras 59,2 ; Tain 74,3 ; Valence 97,1 ; Loriol 122,1 ; Montélimar 147,1 ; Trois-Châteaux 162,2 ;
Orange 185,2 ; Entraigues 200,2 ; Cavaillon 224 ; Mérindol 242 ; Villelaure 262,3 ; Mirabeau 281,7 ; Manosque 299,8 ; Valensole 314,8. Tous les écarts vont de 15 à 25 km, comme l'essai de `commun/villages.test.ts` le demande ; cinq sont à 15 ou 15,1 km et trois à 25 : il ne reste presque aucune marge.

**La voie, elle, ne passe pas toujours à côté.** Une halte est posée à quelques dizaines de mètres de la voie, et la cabine descend à la verticale. Quand la colonne « voie » dépasse 50 m, il faut courber la ligne jusqu'au village : sa longueur change, donc
le km de toutes les haltes suivantes. C'est le vrai coût des lieux 02, 03 et 04 ; chaque section donne aussi un second lieu, souvent plus près. L'idéal est de courber la ligne une seule fois, pour tous les villages retenus.

## 06 Valensole : bouger

**La photo exige** : 1. un plateau de blé et de lavande en bandes ; 2. à gauche, une vallée profonde et une falaise claire au bord du plateau ; 3. derrière, de hautes collines bleues sur tout l'horizon ; 4. aucune autre maison en vue.

**Le lieu actuel (939 378 ; 6 308 808) n'en remplit aucun entièrement** : dans l'axe de la photo, l'horizon est plat (0,1° au plus), 23 bâtiments sont à moins de 300 m dans le champ, la lavande n'y fait que 7 % du sol à 600 m, et il n'y a aucun talus raide à moins de 1,5 km.

| Mesuré | **A. (936 700 ; 6 310 060)** | B. (945 220 ; 6 314 900) | C. (938 700 ; 6 311 020) |
|---|---|---|---|
| Ligne et voie | `lyon-valensole` km 314,8, 597 m | `sisteron-valensole` km 54,6, 1 295 m | `lyon-valensole` km 316,6, 1 805 m |
| Façade, regard | 165°, 345° | 270°, 90° | 172°, 352° |
| Altitude, dénivelé dans 17 et 45 m | 582 m ; 1,1 et 5 m | 673 m ; 0,6 et 4,6 m | 602 m ; 1 et 2,2 m |
| Cultures dans 45 m ; dans le champ, à 600 m | blé dur, un peu de lavande ; lavande 41 %, bois 54 % | lavande ; lavande et plantes médicinales 49 %, bois 32 % | blé dur et lavande ; blé 24 %, bois 29 %, fourrage 46 % |
| Vallée à gauche | −149 m | −251 m | −93 m |
| Falaise à gauche | talus raide de 31 m, à 1,3 km, dans le champ | bord raide de 38 m, à 90 m, juste hors du champ | talus de 32 m, à 1 km |
| Collines derrière | +1 076 m à 32 km (montagne de Lure), 1,9° | +920 m à 17 km, 3° | +941 m à 30 km, 1,7° |
| Bâtiments | aucun dans 45 m ni dans le champ ; le plus proche à 180 m | aucun à moins de 920 m | aucun à moins de 600 m |

- **Recommandation : bouger en A.** Le blé devant, la lavande derrière, le vallon boisé à gauche et la montagne au fond y sont déjà, dans l'ordre de la photo, et sur la ligne en service.
- **B ressemble encore plus** (vrai bord de plateau, montagnes plus hautes), mais il est à 8 km de l'arrivée, sur une ligne qui n'est pas en service. C'est le lieu à prendre le jour où l'arrivée peut changer de route.
- **C est le repli** : dans la zone de vol libre actuelle, à 2,2 km de la sortie du tube, sans toucher à la ligne ; mais la vallée y est moins profonde et la lavande presque hors champ.
- **Ce que A demande** : finir la ligne au km 314,8 ; Manosque au km 299,8 au plus ; recentrer la zone de 5 × 5 km de `plateau.json`, dont le bord ouest passe 300 m trop à l'est (douze carreaux à fabriquer) ; ramener là les arrivées de
  `sisteron-valensole` et de `toulon-valensole`, pas encore en service ; prévoir les abeilles déjà arrivées. Garder la fin actuelle et ne déplacer que le village le mettrait à 3 km de la sortie du tube : il n'y serait plus en vue.
- **À modeler** (la falaise claire et le bois du bord sont laissés tels quels : OshOEz garde le vrai paysage, 2026-12-29) : les bandes de blé et de lavande de devant, les amandiers.

## 05 Durance

**La photo exige** : 1. un versant rocheux raide à droite, où le village monte ; 2. un fleuve à gauche, environ 50 m plus bas, qui s'éloigne ; 3. une crête à falaise sur l'autre rive ; 4. des collines bleues au fond.

- **A. Défilé de Mirabeau (915 100 ; 6 291 340)**, km 281,7, voie à 111 m, façade 210°, regard 30°. Dénivelé 18,6 m dans 17 m, 54 m dans 45 m. La Durance est à gauche dans le champ, à 140 à 180 m, 49 m plus bas ; versant de 28 m à droite, barre de 35 m à
  30 m sous le village ; collines de +200 m à 5 km. Bois partout, aucun bâtiment à moins de 250 m. **La vue tracée est presque la photo.** Halte Mirabeau : de 281,0 à 281,7 (19,4 km après Villelaure, 19,9 avant Manosque) ; aucune autre ne bouge.
- **B. (916 700 ; 6 291 220)**, km 283,1, voie à 675 m, façade 165°, regard 345°. Vraies barres de 49 m à 30 m du village, vallée 103 m plus bas, collines de +634 m à 20 km ; mais la rivière est à 400 m et plus. Halte +2,1 km, écarts tenus.
- **Manque en A** : la rivière en eau ne fait que 30 à 50 m de large (la photo : 150 m environ) ; la roche nue, les oliviers et les terrasses.

## 04 Comtat

**La photo exige** : 1. une plaine ouverte et plate ; 2. des rangs de melons devant ; 3. une haute chaîne claire au fond à droite ; 4. aucune ville proche ; 5. un étang au loin à gauche et un rocher à droite.

- **A. (853 463 ; 6 327 912)**, km 200,2, voie à 545 m, façade 217°, regard 37°. **Un vrai champ de melons de 6,4 ha** : il couvre les 45 m et 39 % du champ de la photo. Dénivelé 0,1 m dans 45 m. Le Ventoux est à droite de l'image, +1 697 m à 33 km, 3°. Aucun
  bâtiment dans 45 m, le plus proche à 169 m ; quelques fermes au loin. Halte Entraigues : de 203,6 à 200,2 ; Orange au km 185,2 au plus (−0,7). Le village 04 passe donc à la halte d'Entraigues.
- **B. (856 375 ; 6 320 975)**, km 207,7, voie à 61 m, façade 202°, regard 22°. Blé dur, dénivelé 0,3 m, Ventoux à +1 513 m et 2,6°, maisons à 150 m. Seule Entraigues bouge (+4,1 km), écarts tenus. À prendre si l'on ne veut pas courber la voie.
- **Posé en A le 2026-12-29** : le milieu dans `decor.json` est (853 456 ; 6 327 901), à 13 m du point mesuré, dans le même champ. Voir la [fiche](04-comtat.md).
- **Manque** : l'étang, le rocher, les pins couchés par le vent. À Cavaillon et à Mérindol, le Luberon est trop proche et trop bâti pour cette image.

## 02 Coteaux

**La photo exige** : 1. une pente de vignes en terrasses qui monte à gauche ; 2. un grand fleuve à droite, 50 à 80 m plus bas, qui s'éloigne ; 3. une plaine et des collines sur l'autre rive ; 4. presque pas de maisons.

- **A. Gervans (844 340 ; 6 447 020)**, km 74 à 74,3, voie à 869 m, façade 15°, regard 195°. Vraies vignes dans 45 m et sur 59 % du champ ; dénivelé 16,5 m dans 17 m, 34 m dans 45 m ; la pente monte de 42 m à gauche ; Rhône à droite, à 760 m, 54 m plus bas, large de 170 à
  270 m ; collines de +264 m à 9 km. Un bâtiment dans le champ, à 72 m au plus près. Tain passe à 74,3 et Sarras à 59,2 : c'est la limite des 15 km avec Roussillon.
- **B. Crozes (844 260 ; 6 445 180)**, km 75,7, voie à 142 m, façade 22°, regard 202°. Rhône à 100 m, large de 200 m, coteau rocheux de 58 m à gauche : même composition, mais au pied du coteau, 11 m au-dessus de l'eau, sans vigne. Tain −2,6 km ; Sarras à 60,7 au plus.
- **Écarté** : la colline de l'Hermitage (844 140 ; 6 443 660), au-dessus de Tain : belles vignes, mais la ville remplit la vue. À Valence, la pente de Soyons n'a ni vigne ni voie proche.
- **Manque en A** : le fleuve est trois fois plus loin que sur la photo ; terrasses, escalier, amandiers.

## 03 Montélimar

**La photo exige** : 1. un coteau sec qui monte à gauche ; 2. un vallon ouvert à droite, avec lavande et cyprès ; 3. des collines rondes au fond, l'une avec un village perché ; 4. ni eau ni ville.

- **A. Malataverne (837 820 ; 6 376 780)**, km 147,1, voie à 1 058 m, façade 285°, regard 105°. Lavande et pré dans 45 m, dénivelé 7,4 m ; le bois monte de 16 m à gauche, le vallon descend de 82 m à droite ; colline bâtie à +148 m, à 4 km, comme le village perché. Trois bâtiments dans le
  champ, le premier à 121 m. Demande Montélimar à 147,1, Loriol à 122,1 et Valence à 97,1.
- **B. La Garde-Adhémar (839 820 ; 6 369 100)**, km 154,8, voie à 946 m, façade 210°, regard 30°. Lavande sur 23 % du champ, collines de +231 m à 5 km, aucun bâtiment à moins de 190 m ; mais la pente est presque nulle (4 m à gauche). Le village prendrait la halte de Trois-Châteaux
  (−7,4 km, à 154,8), et Orange passerait entre 178,6 et 179,8.
- **Près de la halte actuelle**, rien ne ressemble : le meilleur point (839 860 ; 6 388 220), km 135,6, est un champ de lavande sans coteau, en vue de la ville.
- **Manque en A** : le bois de gauche est fermé, la photo montre une garrigue claire ; murets, cyprès, lavande sur la pente.

## 10 Beffroi

**La photo exige** : 1. deux canaux au moins qui se rejoignent, avec une écluse ; 2. de l'eau devant, à gauche, et une longue ligne droite à droite ; 3. un pays plat et vert jusqu'à l'horizon.

- **A. (692 430 ; 7 048 030)**, km 19,6, voie à 41 m, façade 195°, regard 15°. Une langue de terre entre le canal de la Deûle, à 15 m, large de 50 à 90 m, et un étang, à 16 m : de l'eau sur les quatre côtés. Dénivelé 2,9 m dans 17 m, horizon à 0°. Aucun
  bâtiment à moins de 426 m. Halte Don : de 17,5 à 19,6 (19,6 km après Lille, 16,7 avant Harnes) ; rien d'autre ne bouge. **Retenu et posé** le 2026-12-29 en (692 421 ; 7 048 070), regard 6° (choix de l'agent).
- **B. (696 510 ; 7 051 230)**, km 14,2, voie à 40 m, façade 195°. Canal large de 60 m à droite, second bras de 20 m à gauche, blé et prés au fond. Un bâtiment dans le champ. Mais 14,2 km après Lille : sous les 15 km, à rouvrir ou à écarter.
- **Manque** : l'écluse entre les deux eaux, les quais de pierre, le bief étroit de gauche ; un tiers du champ est boisé.

## 08 Tuffeau

**La photo exige** : 1. du blé tout autour, jusqu'au pied des murs ; 2. un rideau de forêt continu au fond ; 3. un horizon presque plat ; 4. une butte de roche claire, à droite, qui porte la tour.

- **Posé le 2026-12-29 en (594 760 ; 6 835 230)**, façade 230°, à 22 m du lieu C, choix de l'agent : ses vrais champs, sa vraie forêt et son vrai chemin sont gardés.
- **C. (594 750 ; 6 835 250)**, km 22,7, voie à 67 m, façade 210°, regard 30°. Retenu par l'Architecte le 2026-12-29, choix de l'agent, après avoir regardé les lieux depuis l'œil de la photo : la forêt y est continue, entre 154 et 205 m (135 à 220 sur la photo), et l'horizon plat ;
  en A, elle est à 316 m au moins, trouée à gauche, sous un coteau qui dépasse la corniche de la tour. Blé tendre partout autour, dénivelé 3,6 m sur 90 m, aucun bâtiment à moins de 253 m. La voie traverse le ciel de la vue. Détail dans [08-tuffeau.md](08-tuffeau.md).
- **A. (595 425 ; 6 826 575)**, km 13,5, voie à 289 m, façade 240°, regard 60°. Blé tendre dans 45 m et sur 49 % du champ ; bois sur 39 %, sur un coteau de +34 m à 1,3 km, donc continu à l'horizon ; dénivelé 3,5 m dans 45 m. Aucun bâtiment à moins de 197 m. En
  Eure-et-Loir, dans la région du village.
- **B. (619 275 ; 6 842 575)**, km 52,3, voie à 28 m, façade 225°, regard 45°. Orge et colza dans 45 m, bois sur 52 % du champ, dénivelé 0,3 m, aucun bâtiment à moins de 332 m. Le plus simple à poser, mais en Île-de-France et trop près du lieu du village 07.
- **Manque** : la butte, la rampe et le balcon, qui sont l'œuvre du village.

## 17 Alpes

**La photo exige** : 1. un lac au pied des rochers, devant et à droite ; 2. un versant raide de sapins à gauche ; 3. un cirque de sommets enneigés au fond à droite.

- **A. Sisteron (934 500 ; 6 348 980)**, km 61,4, voie à 687 m, façade 75°, regard 255°. Eau à 17 m, 6 m plus bas, large de 130 m ; versant de +99 m à gauche avec des barres de 44 m ; montagnes de +1 028 m à 13 km, 4,4°. Un bâtiment dans le champ, à 181 m au plus près.
- **B. Lac de Curbans (940 420 ; 6 373 900)**, km 19,9, voie à 111 m, façade 225°, regard 45°. Lac à 40 m, large de 200 à 270 m ; vrais grands sommets, +2 010 m à 38 km, 3 à 4° ; mais ni versant ni sapins.
- **C. Lac du Sautet, sous Ambel (931 252 ; 6 416 386)**, `grenoble-sisteron` km 60,7, voie à 193 m, façade 332°, regard 152°, mesuré sur les carreaux le 2026-12-30. Lac au pied, large, l'autre rive au ras de l'eau à droite ; versant boisé de 21 à 24° à gauche ; Obiou et Dévoluy au
  fond à droite, 1 700 à 2 180 m à 5 km, 9 à 15°. Première maison à 323 m, hors du champ. **C'est le lieu retenu** (choix de l'agent) : la halte `sautet` reste au km 60,6, rien ne bouge. Il manque la neige, des sommets plus hauts, et des sapins : le bois est de feuillus.
- **D. Lac du Sautet, km 62,8 (931 130 ; 6 414 405)**, voie à 51 m, façade 335°, regard 155°, en réserve. Sommets de 14 à 17° à 3,5 km, vrais conifères, aucun bâtiment à 650 m, mais un lac de 100 m de large ; il faudrait déplacer `sautet` de 2,2 km et `etroits` de 1,3 km au moins.
- **E. Roc de Chère, lac d'Annecy (947 800 ; 6 531 885)** : **écarté**. Voie à 1 447 m au moins, et moins de 10 km de la halte d'Annecy : il faudrait refaire 5 km de ligne, et toutes les lignes sont en service.
- La comparaison complète est dans la fiche [17-alpes](17-alpes.md).

## 19 Calanque

**La photo exige** : 1. la mer libre à droite et au fond ; 2. une pointe de calcaire blanc, avec une anse turquoise devant ; 3. un versant de roche blanche à gauche ; 4. des terrasses à 10 à 20 m au-dessus de l'eau.

`toulon-valensole` quitte la rade aussitôt : aucun point retenu par le calcul, à 2 km de la voie, n'a la mer en vue avec de la roche. Le plus proche est le lac d'Esparron, sur le Verdon.

- **A. (937 375 ; 6 297 675)**, km 104,2, voie à 271 m, façade 262°, regard 82°. Falaise claire de 41 m à droite, à 10 m du village ; lac de 430 à 650 m de large, 28 m plus bas ; versant de +52 m à gauche ; aucun bâtiment à moins de 354 m. L'autre rive ferme la vue à 2,5 km.
- **B. (936 585 ; 6 298 135)**, km 105,3, voie à 247 m, façade 165°, regard 345°. Lac de 440 m, 17 m plus bas, falaise de 28 m, versant de +74 m à gauche.
- **C. Lac de Sainte-Croix, presqu'île du Galetas (959 812 ; 6 305 928)**, `nice-valensole` km 135, voie à 267 m, façade 23°, regard 203°, mesuré sur les carreaux le 2026-12-30. Lac au pied, 8 km d'eau libre à droite, colline à gauche, aucun bâtiment dans le champ à moins de 870 m.
  **C'est le lieu retenu** (choix de l'agent) : les haltes `aiguines` et `roumoules` avancent aux km 135,2 et 150,3. **Posé** le 2026-12-30. Il manque la mer ; le versant blanc et le cap sont modelés.
- **D. Bec de Sormiou, flanc sud (897 250 ; 6 236 910)** : **écarté**, aucune ligne n'y passe. C'est la roche et la mer de la photo, à 10 km environ au sud de Marseille.
- **E. La vraie côte, à Marseille (891 770 ; 6 246 990) ou à Nice (1 044 870 ; 6 297 630)** : plus ressemblante, mais à 1 003 et 756 m de haltes fixées au km 0, et la suivante ne peut venir avant le km 15. Le détour possible et la comparaison complète sont dans la fiche [19-calanque](19-calanque.md).

## 09 Doubs

**La photo exige** : 1. un éperon rocheux entre un grand méandre à droite et un bras d'eau à gauche ; 2. des falaises calcaires sur l'autre rive ; 3. des vignes en pente ; 4. des collines boisées partout.

- **A. (718 645 ; 6 792 915)**, km 151,1, voie à 200 m, façade 150°, regard 330°. Coteau de craie de 35 m, l'Yonne à droite, à 70 à 180 m, 28 m plus bas ; bois de +37 m à gauche ; aucun bâtiment à moins de 359 m. Mais la rivière en vue ne fait que 10 m par endroits (une île la cache), et le fond est plat.
- **B. Saint-Mammès (685 975 ; 6 810 255)**, km 105,4, voie à 121 m, façade 255°, regard 75°. La Seine en méandre, large de 110 m, 30 m plus bas : le meilleur plan d'eau ; mais une maison à 37 m, un village au pied, et hors de la région.
- **C. Bord de falaise face à Hyèvre (960 122 ; 6 701 444)**, `mulhouse-besancon` km 127,3, voie à 101 m, façade 125°, regard 305°, mesuré sur les carreaux le 2026-12-30. Plateau plat au bord d'une falaise de 22 m, le Doubs 39 m plus bas, à droite, qui file au fond derrière la tour ; première
  maison du champ à 440 m. **C'est le lieu retenu** (choix de l'agent) : la halte `baume-les-dames` passe du km 134,56 au km 127,44. Le petit bras d'eau, les rochers en piliers, les vignes en terrasses et la grande falaise claire d'en face n'existent pas là : ils sont modelés.
- **D. Éperon de Laissey (942 650 ; 6 693 820)**, regard 235° : **écarté**. Sur les vrais carreaux, la rivière ne se voit pas, cachée par la pente et le bois.
- La comparaison complète, avec cinq autres boucles du Doubs, est dans la fiche [09-doubs](09-doubs.md).

## 07 Zinc

**Posé en (619 575 ; 6 843 125)**, km 52,9, façade 195° (choix de l'agent, 2026-12-29), puis en (619 505 ; 6 843 145), façade 185°, au facteur 1,5 (2026-12-31) : le point A est dans une retenue d'eau et à 15 m du bord de son carreau.

**La photo exige** : 1. une forêt de chênes sans fin, de tous côtés ; 2. un sol plat pour une allée de 100 m au moins ; 3. un horizon boisé, à peine ondulé ; 4. aucune autre maison.

- **A. (620 015 ; 6 843 705)**, km 53,6, voie à 98 m, façade 180°, regard 0°. Bois sur 100 % des 45 m et 98 % du champ ; dénivelé 0,9 m dans 45 m ; versants boisés de +45 m derrière, comme la forêt qui remonte sur la photo ; aucun bâtiment à moins de 373 m ; eau à 112 m.
- **B. (618 885 ; 6 843 465)**, km 52,8, voie à 852 m, façade 315°, regard 135°. Dénivelé 0,1 m, bois 100 %, aucun bâtiment à moins de 597 m ; l'horizon est plat.
- La fiche [07-zinc](07-zinc.md) cherchait une place déjà libre, dans le parc de Rambouillet. Avec la règle « la photo gagne », on peut ouvrir la clairière dans le bois : ces deux lieux sont plus boisés et plus seuls. **Rambouillet reste le bon choix, déplacé de 9 km vers le nord-est.**
- **Manque** : tout ce qui est planté droit ; il faut enlever les arbres du village et de l'allée.

## Villages sans ligne construite : non mesuré

Zones proposées de mémoire, à mesurer quand la route aura ses carreaux. Coordonnées en degrés, à 1 km près environ.

| Village | La photo exige | 1re zone | 2e zone |
|---|---|---|---|
| 14 Vosges | coteau de vignes en terrasses, grès rose, forêt de sapins au-dessus, vallée à gauche | **Coteau au sud de Kaysersberg** (7,279 ; 48,131), mesuré sur les carreaux le 2026-12-30 ; Guebwiller (7,21 ; 47,91) est écarté, la ligne n'y passe pas. Comparaison dans la fiche [14-vosges](14-vosges.md) | Andlau (1 026 420 ; 6 819 480), mais la halte quitterait le mont Sainte-Odile |
| 15 Estuaire | bassin de pierre, eau à droite, bancs de sable, pins et vignes, Pyrénées au fond | **Hendaye**, baie de Txingudi (−1,78 ; 43,36), 25 km au sud-ouest de Bayonne | Talmont-sur-Gironde (−0,91 ; 45,54), sans montagne |
| 11 Craie | falaises blanches à droite et au fond, mer, prairie et pommiers sur le plateau | **Varengeville-sur-Mer** (1,00 ; 49,91), à 8 km de Dieppe | Étretat (0,20 ; 49,71), loin des lignes prévues |
| 13 Bocage | petite rivière sous un pont, haies, prés plats, ardoise | **Segré**, vallée de l'Oudon (−0,87 ; 47,69) : bocage et pays d'ardoise | Asnières-sur-Vègre (−0,24 ; 47,89) : vrai pont ancien, mais loin des lignes prévues |

## Ce qui n'est pas vérifié

- Valensole seul a été regardé dans le moteur ; les autres lieux ni là, ni sur une photo aérienne : seulement les chiffres et une vue sommaire faite des mêmes carreaux. Budget de triangles, ombres et soleil sur la façade : non regardés.
- L'écart exact au cadrage de la photo : l'angle de vue horizontal a été pris à 60° pour toutes.
- De un à trois carreaux manquent à moins de 1 km autour de 02 A, 03 A et B, 04 A, 06 A à C, 08 A et 17 A : le relief lointain y remplace le détail.
- Pour les lignes autres que Lyon–Valensole : les courbes à donner à la voie, leurs pentes et les longueurs nouvelles.
- Un nom de lieu est celui de la commune la plus proche sur la ligne ou du paysage voisin ; il n'a pas été contrôlé sur une carte.
