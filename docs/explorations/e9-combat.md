# E9 — Le combat au rythme, l'énergie et le vol libre

Date : 2026-12-26. Statut : essai construit et vérifié sans téléphone ; **à jouer par OshOEz sur un
téléphone**. Sans cela, aucune des questions de geste n'est tranchée.

Passe 2, le même jour : le duel mis en scène (section 12). Passe 3 : deux modes de plus, pour voir le
combat (section 13). Les règles du rythme n'ont pas changé.

Les règles jugées sont celles du
[document de règles](../superpowers/specs/2026-12-26-hyperbzz-regles-design.md), sections 8 et 10.2.
Tout ce qui n'est ni une règle ni une mesure est un « choix de l'agent ».

Essai jetable : [`explorations/e9-combat/`](../../explorations/e9-combat/README.md), page privée
https://claude.ai/artifact/G6eGEaGQv4GcqPvKw9gaQ1.

## 1. La réponse courte

1. **Le combat des règles se joue de bout en bout** : cercles, coups, combos, énergie, coucher en
   plein jour. Reste à savoir si le pouce suit.
2. **Le retard compte plus que la tolérance.** Un joueur simulé, en retard constant de 0,12 s, ne
   gagne qu'un combat sur quatre avec 0,15 s de tolérance. Le retard compensé, le même joueur
   retrouve un jeu normal. Je recommande de le mesurer et de le compenser, puis de garder 0,15 s.
3. **Un combat dure 30 à 50 secondes, pas trois minutes.** Les nombres des règles ne vont pas
   ensemble (section 4).
4. **Un seul combat ne couche jamais une abeille pleine** : 50 points au plus sur 100.
5. **Vol libre : la manette** est recommandée, pour une raison de conception et non de confort
   (section 6).

## 2. Essayer en cinq minutes

1. Ouvrir la page. Au-dessus de « Lancer l'embuscade », trois boutons choisissent le mode : « Rythme »
   (la passe 2, inchangée), « Enchaîne puis regarde », « Gestes ».
2. Jouer une embuscade dans chaque mode, dans cet ordre. Dans les deux nouveaux, le pouce va n'importe
   où : toucher, trois touchers vite, glisser de côté, vers le haut, vers le bas.
3. « Réglages », « Copier les mesures », et coller le texte dans la conversation : chaque ligne d'une
   embuscade porte le nom de son mode.
4. S'il reste du temps : « Compenser mon retard », puis « Vol libre » avec Manette, Glisser et Toucher.

La page privée citée plus haut montre encore la passe 2, tant qu'elle n'est pas republiée.

| Capture, 390 × 844 | Ce qu'elle montre |
|---|---|
| [duel-poursuite](../../explorations/e9-combat/captures/duel-poursuite.jpg) | Duel : la caméra derrière elle, verrouillée sur le frelon |
| [duel-pivot](../../explorations/e9-combat/captures/duel-pivot.jpg) | Duel : la ruée et le pivot vers le profil, quatre images sur 540 ms |
| [duel-impact](../../explorations/e9-combat/captures/duel-impact.jpg) | Duel : un coup, environ 50, 130 et 220 ms après le toucher |
| [duel-palier](../../explorations/e9-combat/captures/duel-palier.jpg) | Duel : combo de 3, la caméra monte et penche |
| [duel-mort](../../explorations/e9-combat/captures/duel-mort.jpg) | Duel : un frelon éclate, la caméra passe au suivant |
| [duel-manque](../../explorations/e9-combat/captures/duel-manque.jpg) | Duel : un coup reçu, elle est projetée en vrille |
| [passe3-enchaine-saisie](../../explorations/e9-combat/captures/passe3-enchaine-saisie.jpg) | « Enchaîne puis regarde », la saisie : quatre gestes dans le tiers bas, les corps au ralenti |
| [passe3-enchaine-impact](../../explorations/e9-combat/captures/passe3-enchaine-impact.jpg) | La lecture : un uppercut critique, quatre images sur 210 ms, rien par-dessus |
| [passe3-enchaine-final](../../explorations/e9-combat/captures/passe3-enchaine-final.jpg) | Quatre Parfait : le cinquième coup, puis la saisie suivante |
| [passe3-gestes-postures](../../explorations/e9-combat/captures/passe3-gestes-postures.jpg) | « Gestes » : garde haute, au-dessus, ouvert, il attaque |
| [passe3-gestes-impact](../../explorations/e9-combat/captures/passe3-gestes-impact.jpg) | « Gestes » : un uppercut qui passe, le cercle autour du frelon |
| [combat](../../explorations/e9-combat/captures/combat.jpg) | Mise en scène fixe (passe 1). Deux cercles : le plein pour la lame, le pointillé pour le dard |
| [reine](../../explorations/e9-combat/captures/reine.jpg) | Mise en scène fixe : la Reine, ses zones réparties sur elle |
| [couchee](../../explorations/e9-combat/captures/couchee.jpg) | L'énergie à zéro : elle se pose et se couche |
| [reglages](../../explorations/e9-combat/captures/reglages.jpg) | Le panneau de réglages |
| [vol-manette](../../explorations/e9-combat/captures/vol-manette.jpg) | La manette, posée sous le pouce |
| [vol-toucher](../../explorations/e9-combat/captures/vol-toucher.jpg) | « Toucher » : elle va au lieu touché |

## 3. Ce que l'essai fait

**Embuscade.** Elle avance seule à 5 m/s sur le trajet de l'essai « assemblage ». Quatre vagues de
trois frelons. Un bouton lance le combat : le tirage des règles (section 8.4) n'est pas essayé.

| Sujet | Valeur des règles, modifiable sur la page | Ajout de l'agent |
|---|---|---|
| Resserrement | 1,2 s, puis 1,05, 0,92 et 0,8 ; 0,7 pour la Reine | Un rythme régulier dans une vague |
| Tolérance | 0,15 s ; « parfait » à 0,06 s | Le grand cercle devient jaune et épais pendant la fenêtre |
| Cercles | 15 par vague, 2 à l'écran au plus | Un frelon tombe après 5 coups ; les survivants restent à la vague suivante |
| Combo | 3 : coup double ; 5 : salve ; 10 : coup de grâce | Chaque palier se répète tous les 3, 5 et 10 coups |
| Énergie | 3 par coup reçu, 50 au plus par combat | Elle se garde d'un combat à l'autre, jusqu'au bouton « Réveil du lendemain » |

**Où toucher** (Agent). Les zones sont fixes à l'écran, dans sa moitié basse. Trois dispositions :
pouce gauche, pouce droit, les deux. Un toucher compte à 64 pixels du centre ; ailleurs, il est ignoré.
En « Duel », les combattants sont au-dessus des zones, libres dans la scène, et un trait fin relie
chaque zone au frelon visé. En « Fixe », les frelons sont placés en espace caméra, chacun sous sa zone.

**Un toucher ignoré** (Agent). Avant la moitié du resserrement, un toucher ne compte pas : sinon un
double appui coûterait un coup.

Techniques : cercles et traceurs sur un **canvas 2D** superposé ; **vignette** sur un coup reçu ;
**off-axis projection** (`setViewOffset`) pour monter l'abeille ; sons par oscillateurs, dont le tic à
l'instant optimal. Ni bloom, ni ribbon trail, ni passe de post-traitement. Les techniques du duel, dont
un **particle system** en un seul `InstancedMesh`, sont en section 12.

## 4. Le rythme : ce que la simulation montre

300 combats par ligne, avec les règles de l'essai. **Le joueur est une hypothèse** : un retard
constant, plus une dispersion (un écart-type) autour. Aucun humain n'a été mesuré.

| Retard | Dispersion | Réussis | Combats gagnés | Énergie perdue | Durée |
|---|---|---|---|---|---|
| 0 | 0,04 s | 100 % | 100 % | 0 | 32 s |
| 0 | 0,07 s | 96 % | 100 % | 4 | 34 s |
| 0 | 0,10 s | 86 % | 93 % | 19 | 39 s |
| 0,08 s | 0,07 s | 80 % | 85 % | 28 | 41 s |
| 0,12 s | 0,07 s | 62 % | 26 % | 49 | 46 s |
| 0,12 s, tolérance 0,20 s | 0,07 s | 85 % | 93 % | 20 | 41 s |
| 0,08 s, retard compensé | 0,07 s | 96 % | 100 % | 4 | 34 s |
| Aucun toucher | – | 0 % | 0 % | 50 | 47 s |

**Ce que la page mesure.** Elle date chaque toucher par l'heure de l'événement, pas par celle de son
traitement. L'écart à l'instant optimal réunit l'écran, le doigt et le joueur : une page ne peut pas
les séparer. Le relevé donne :

- le retard médian et la dispersion ;
- la part des touchers à moins de 60, 100, 150, 200 et 300 ms, avec et sans ce retard ;
- le temps entre l'événement et son traitement, et le retard que le navigateur annonce pour le son.

**Comment lire la réponse à « 0,15 s tient-il ? »**

| Part à moins de 150 ms | Décision proposée |
|---|---|
| 85 % ou plus | Garder 0,15 s |
| Moins de 85 %, mais 85 % ou plus « sans le retard » | Garder 0,15 s et compenser le retard, par un réglage au premier combat |
| Moins de 85 % dans les deux cas | Passer à 0,20 s |

**Deux valeurs des règles à revoir.** Elles restent les valeurs par défaut de l'essai.

1. **La durée.** Deux cercles à la fois et 1,2 s de resserrement donnent un toucher toutes les
   0,68 s, puis toutes les 0,48 s en quatrième vague. Soixante cercles tiennent donc en 47 s ; trois
   minutes demanderaient un cercle toutes les trois secondes. Proposition : viser une minute, avec
   une pause de 0,4 s entre deux cercles (réglage « Pause entre deux cercles »).
2. **Le plafond de 50 points.** Après 17 coups reçus, un combat ne coûte plus rien : la fin se joue
   sans enjeu. Proposition : à 50 points perdus, le combat s'arrête, perdu.

## 5. L'énergie

- Le joueur voit la jauge en haut à gauche. Elle passe au rouge à 25. L'écran rougit au bord.
- À zéro, elle cherche l'endroit dégagé le plus proche, hors lavande, s'y pose en trois secondes et
  prend la pose `sommeil`. Le bouton devient « Réveil du lendemain ».
- Avec les valeurs des règles, il faut deux combats sans rien toucher pour la coucher. Pour le voir
  tout de suite : « Énergie maintenant » à 6.
- Un joueur qui manque un cercle sur sept perd 19 points par combat, et non 27 : les combos
  abattent les frelons avant le soixantième cercle.

## 6. Le vol libre

| Pilotage | Le geste | Pour | Contre |
|---|---|---|---|
| **Manette** | Le pouce posé n'importe où : côtés pour tourner, haut pour monter. Lâcher : elle file droit | Un seul pouce, d'un seul côté ; l'autre reste libre pour toucher les zones du combat complet | Il faut tenir le doigt posé |
| Glisser | Le doigt tourne sa direction ; elle garde le cap | Lâcher repose | Un glissé se confond avec un toucher de combat ; il faut reprendre souvent son geste |
| Toucher | Un lieu touché : elle y va et s'y tient. Le ciel : elle monte. Glisser regarde autour | Le plus simple ; le seul où elle s'arrête | Prend le toucher, donc incompatible avec les zones du combat ; elle passe devant le lieu visé |

**Recommandation : la manette** (Agent). OshOEz veut les mêmes commandes au plateau et au combat
complet ; c'est la seule qui laisse un pouce libre pour frapper. « Toucher » peut rester comme autre
commande, pour qui ne peut pas tenir le doigt posé. Le téléphone peut renverser cet avis.

Un pilote automatique finit les cinq anneaux en 26 à 27 s avec chacun des trois : le parcours est
faisable, il ne dit rien du confort. Le relevé note le temps et le nombre de touchers du joueur.

- **Le sol** : elle passe à 1,3 m au-dessus de ce qui est dessous, toit ou arbre compris. Elle
  regarde 14 m devant et monte seule. Rien ne l'arrête.
- **Le bord** : à 30 m du bord du tronçon, elle fait demi-tour seule.
- **Le plafond** : 70 m au-dessus du sol. **La vitesse** : 9 m/s, réglable.

## 7. Pour qui ne peut pas viser un instant

| Commande | Ce qui change |
|---|---|
| Tempo large (règles) | Tolérance de 0,3 s, cercles une fois et demie plus lents, un seul à la fois |
| **Sans chrono** (Agent, nouvelle) | Mêmes cercles lents. Toucher la zone à n'importe quel moment avant l'instant : le coup part seul au bon moment. Jamais « parfait » |
| Toucher n'importe où (Agent) | S'ajoute aux trois : plus besoin de viser la zone. La barre d'espace fait de même |

Je recommande de garder les trois. Un combat en Tempo large dure environ 70 s, le double.

## 8. Ce qui est vérifié, et par quoi

- **Sans navigateur** (`node outils/check.mjs`) : les bords de la tolérance à la milliseconde, le coup
  manqué, le toucher tardif, les paliers de combo, le plafond de 50, l'énergie jamais sous zéro, les
  commandes assistées, la Reine ; quatre minutes de vol simulées par pilotage, sans sortir du tronçon.
- **Dans un Chromium sans écran, en 390 × 844, repli WebGL2, avec de vrais événements tactiles**
  (`outils/essai.mjs`) : un combo de six, un coup trop tôt, un coup trop tard, une victoire, le coucher
  à zéro puis le Réveil, « Sans chrono », « Tempo large », la Reine, les trois pilotages, le relevé.
  Aucune erreur. En 1280 × 800 : une embuscade.
- **Le duel, dans le même Chromium, image par image** (`outils/check.mjs` quand `CHROMIUM` et
  `PLAYWRIGHT` sont donnés) : voir la section 12.4.
- **WebGPU**, dans une image hors écran : embuscade et vol libre de la passe 1, aucune erreur. Le duel
  n'a pas été joué sous WebGPU.
- Rendu : 240 000 à 380 000 triangles et 69 à 93 appels de dessin sur les vues relevées, comme
  « assemblage ». La page pèse 1,6 Mo, plus three.js.

Pour les coups minutés, l'image 3D était coupée : ce Chromium met 0,4 s par image. Les écarts de
quelques millisecondes obtenus là sont ceux du robot, pas d'un joueur. Ce scénario se joue en temps
réel : sur une machine chargée, le robot manque des cercles et il faut le relancer.

## 9. Défauts restants

- En « Fixe », un frelon proche peut passer devant un frelon lointain quand il arrive, et l'abeille
  frappe d'un petit élan sans tourner autour des frelons. Le duel répond à ces deux points.
- En « Duel », pendant la ruée, elle passe devant le frelon et le cache environ 0,2 s.
- En « Duel », une partie des éclats sort de l'écran au moment du recul, et le ventre du frelon touche le
  bord sur un palier : un écran de 390 pixels de large ne montre pas plus de cinq mètres au contact.
- En « Duel », le bord de l'écran coupe l'abeille un court instant quand elle se dégage.
- En « Duel », le ventre de la Reine déborde du cadre, et les éclats sont petits devant elle.
- En « Duel », au palier de combo, la vue plonge sur les arbres : les corps, sombres, s'en détachent mal.
- En vol « Toucher », le repère du lieu se dessine par-dessus l'abeille quand elle y arrive.
- Elle prend de la hauteur au-dessus d'un arbre au lieu de le contourner.

Passe 3 :

- « Enchaîne puis regarde » : une embuscade sans faute dure **63 s au lieu de 32**, et non 30.
- « Enchaîne puis regarde » : le cinquième coup déborde de sa demi-seconde. Le frelon éclate pendant que
  la saisie suivante apparaît ; le premier cercle met encore plus d'une seconde à se fermer.
- « Enchaîne puis regarde » : quand le quatrième coup abat un frelon, elle rejoint le suivant au ralenti,
  pendant la saisie. Le cadrage bouge alors derrière la piste des gestes.
- « Gestes » : en quatrième vague, une posture nouvelle ne se voit que 475 ms avant son battement.
- « Gestes » : après un frelon abattu, elle file vers le suivant et le cercle peut se fermer en route. La
  posture se lit mal à cet instant.
- « Gestes » : le cercle suit le frelon qui monte ou redescend, donc il se déplace en se fermant.
- « Gestes » : une esquive du côté du frelon la fait passer devant lui environ 0,3 s.
- Un coup reçu peut la couper au bord de l'image pendant quelques images.

## 10. Non vérifié

- **Tout ce qui se sent** : le geste, la fatigue du pouce, la lisibilité des cercles en plein soleil,
  le plaisir du combo, le confort des trois pilotages.
- **Ce que le duel fait au geste** : le mouvement de la caméra peut gêner l'œil sur les cercles, ou
  donner la nausée. Aucun humain ne l'a essayé.
- **Le duel en mouvement** : il a été regardé sur des images arrêtées, jamais en temps réel. Le son
  d'impact n'a pas été écouté.
- **Les deux modes de la passe 3, sur un vrai téléphone et avec un vrai pouce** : la part de gestes mal
  lus, l'arrivée d'un glissé contre les gestes du téléphone, la fatigue, la lisibilité des postures en
  mouvement, le plaisir de regarder. Tout a été joué par un doigt simulé, qui connaît la réponse.
- **La passe 3 en temps réel** : regardée sur des images arrêtées. Le son de la parade n'a pas été écouté.
  Le coût du rendu des deux modes n'a pas été mesuré à part.
- **Le téléphone** : cadence d'images, retard réel du toucher, son (le bouton silencieux d'un iPhone
  peut le couper), Safari, Firefox.
- **La page chez l'hébergeur** : créée, pas ouverte depuis un téléphone. Le bouton « Copier » y est
  attendu ; sinon le texte s'affiche, sélectionné.
- Le combat complet, où le joueur vole et frappe à la fois : hors de cet essai.

## 11. Questions pour OshOEz

1. **Le relevé de deux combats et de trois parcours** : c'est lui qui tranche la tolérance.
2. **La durée** : une minute par combat, ou trois ? Je recommande une minute.
3. **À 50 points perdus** : le combat s'arrête, ou continue sans enjeu ? Je recommande l'arrêt.
4. **Duel ou fixe ?** Duel montre l'échange, mais l'œil quitte les cercles ; fixe garde l'œil sur eux,
   mais rien ne tourne. Je recommande le duel, si ta part à moins de 150 ms ne baisse pas entre les deux.
5. **Battements par passe, 3 à 6 ?** Moins : plus de ruées et de pivots, plus de fatigue visuelle.
   Plus : un combat plus posé, moins de tours autour du frelon. Je recommande 4.
6. **Le signe du cercle dit la mise en scène (lame au contact, dard à distance) ou la zone, comme dans
   les règles ?** La mise en scène : l'image et le signe concordent, mais la règle est à réécrire. La
   zone : rien à réécrire, mais elle peut frapper au contact sous un signe de dard. Je recommande la
   mise en scène.

Passe 3 :

7. **Quel mode garder ?** « Rythme » : le plus court et déjà réglé, mais l'œil reste sur les cercles.
   « Enchaîne puis regarde » : on voit tout le combat, mais on joue la moitié du temps et l'embuscade
   double. « Gestes » : on joue et on regarde à la fois, mais il y a cinq gestes et trois postures à
   apprendre. Je recommande d'essayer « Gestes » en premier : c'est le seul qui répond à la remarque sans
   couper le jeu. Le téléphone peut renverser cet avis.
8. **Si « Enchaîne puis regarde » plaît, combien de temps ?** Le garder à une minute, ou passer de quatre
   vagues à deux pour revenir à 30 secondes ? Je recommande deux vagues.
9. **Si « Gestes » plaît, laisser plus de temps pour lire la posture ?** Avec « Pause entre deux cercles »
   à 200 ms, il reste 675 ms en quatrième vague au lieu de 475, et l'embuscade s'allonge d'environ sept secondes. Je
   recommande de l'essayer si la quatrième vague paraît injuste.

## 12. Passe 2 : le duel mis en scène

Demande d'OshOEz : « ajoute du réalisme » avec « mouvement et caméra autour de l'ennemi, changement
d'orientation etc. », et « faire réagir les opposants ». Deux vidéos ont servi de référence, pour leurs
techniques seulement. **Toutes les valeurs de cette section sont des choix de l'agent**, réunies dans
`DUEL`, en tête de `site/js/duel.js`, sauf les durées de réaction, écrites là où elles servent.

Trois réglages sur la page : « Mise en scène » (Duel par défaut, Fixe pour comparer avec la passe 1),
« Battements par passe » (4, de 3 à 6) et « Moins de mouvement ».

Une longueur de corps vaut 1,5 m ; un frelon fait 1,9 m de haut et environ 1 m de large.

### 12.1 Ce qui a changé

**Deux horloges.** Celle du rythme ne s'arrête jamais. Les corps suivent la leur : un hit stop la
retient, puis elle rattrape son retard. Aucun effet ne peut donc décaler un battement.

**La caméra** : un seul mouvement continu, sans coupe.

| Technique | Valeur retenue (choix de l'agent) | Écart avec la consigne, et pourquoi |
|---|---|---|
| **Lock-on chase camera** | 6,6 m derrière elle (4,4 longueurs), visée sur le frelon, plongée de 10° ; elle vers 20 % de la largeur | Un peu plus loin que 3,5–4 : en portrait, à 3,5 longueurs, elle sort de l'image ; à 4, le bord la coupe plus souvent |
| **Strafe** | 11 à 29 °/s, sens inversé toutes les 1,5 à 2 s, ondulation de 0,4 m, roulis de 17 à 40° | – |
| **Dash** | De 7 à 2,6 m du frelon (4,7 à 1,7 longueurs), 400 ms | Départ plus près que 10 longueurs : à 15 m, le frelon ne se lit plus en portrait |
| **FOV kick** | Taille apparente −30 % en 300 ms, retour en 450 ms, lignes de vitesse sur le canvas 2D | – |
| **Side-on melee camera** | Pivot de 75° en 300 ms, à 10 m, visée entre les deux, plus près du frelon (39 % de l'écart) pour garder son recul dans l'image ; fini 130 ms avant le battement. Si le cercle arrive tard, le pivot finit au plus tard sur le battement | Pointe mesurée à environ 410 °/s |
| Orbite au contact | 25 °/s | – |
| Dégagement | 450 ms ; la caméra revient en 300 ms, de l'autre côté | 350 ms dans la consigne : le bord de l'image la coupait en deux |
| Palier de combo (3, 5, 10, puis tous les 5) | Plongée de 39°, roulis de 15°, environ 1,1 s en tout | À distance : plongée de 17° et roulis de 6° seulement, sinon le roulis la sort de l'image |
| Frelon suivant | 250 °/s au plus, 450 ms au moins | – |

**Le battement.** Une passe de 4 battements au contact, puis 3 au dard, à distance : la consigne ne
fixait pas ce second nombre. Le signe du cercle suit la mise en scène, pas la zone (question 6). Le
frelon annonce son coup par une pose tenue (**telegraph**), buste en arrière de 13°. Elle recule de
0,4 m en 250 ms (**anticipation**), puis se fend de 1,05 m, et non 1,25 : au-delà, elle entre dans le
corps du frelon.

**Le frelon reçoit un coup.**

| Technique | Valeur retenue (choix de l'agent) |
|---|---|
| **Hit stop** | 50 ms ; 100 ms quand le combo est un multiple de 3 ou de 5 |
| **Hit flash** | Silhouette blanche unie, pendant le hit stop et 80 ms de plus |
| Son d'impact | Bruit filtré de 60 à 90 ms et oscillateur grave, à l'instant du toucher |
| **Directional particle burst** | 14 éclats, 20 sur un palier ; cône de 40°, 600 ms, du jaune au rouge |
| **Knockback** | 0,9 m, 1,4 m sur un palier ; aller en 60 ms, 450 ms en tout, inclinaison de 9° |
| **Squash and stretch** | +9 % et −12 % en vol ; −17 % et +16 % pendant 35 ms à la retombée |
| **Recoil** de l'abeille | 0,6 m en 90 ms, retour en 260 ms |
| **Screen shake** | 0,7 % de la largeur pendant 130 ms ; 1,1 % et 200 ms sur un palier. Ni les cercles ni les textes ne bougent |
| Lumière d'impact | Couleur émissive orangée des deux corps, **additive billboard** au contact, exposition +7 %, éteintes en 350 ms environ. Pas de lampe : elle coûterait un calcul sur tout le décor |

**Il frappe.** Un toucher manqué au contact : coup en 200 ms, elle est projetée à 7 m en 650 ms, avec
une vrille, et la passe est rompue. À distance : il fonce sur elle, elle recule de 1,2 m. Vignette rouge
et screen shake dans les deux cas.

**Il meurt.** Hit stop de 180 ms, gonflement à 1,3 fois, puis 35 morceaux de ses couleurs et
18 étincelles, 600 à 900 ms.

**Les autres frelons** tiennent à 12–15 m, derrière le duel, face à elle.

**« Moins de mouvement »**, coché d'office si le téléphone demande moins d'animations : ni screen shake,
ni FOV kick, ni lignes de vitesse, ni roulis de caméra ; pivots de 600 ms. L'éclair blanc reste, limité
au corps touché : 2,4 par seconde au plus avec les réglages de départ, sous le seuil de trois éclairs
par seconde des règles d'accessibilité du web.

### 12.2 Ce qui est écarté

- **Radial motion blur** : il demande une passe de post-traitement sur toute l'image, trop chère sur un
  téléphone. Les lignes de vitesse tiennent ce rôle.
- **Ribbon trail** de la lame : la consigne ne le demande pas ; l'arc de la passe 1 reste, au contact.

### 12.3 Ce que cela coûte

Un combat entier, une image sur cent relevée, en 390 × 844, repli WebGL2 : 95 appels de dessin et
350 000 triangles au plus en « Duel », 97 et 345 000 en « Fixe ». Le calcul de la scène prend moins de
0,2 ms par image sur la machine d'essai dans les deux cas. Le téléphone n'est pas mesuré.

### 12.4 Ce qui est vérifié

Par `outils/check.mjs`, **en repli WebGL2 seulement** : ce Chromium n'a pas d'adaptateur WebGPU. Le
combat est joué par un doigt simulé, une image toutes les 16,7 ms, sans dépendre de la machine.

- Un combat entier en « Duel » et en « Fixe », sans faute puis avec 15 % de cercles manqués, la Reine et
  « Tempo large » : aucune erreur de console.
- Les mêmes cercles, aux mêmes instants, avec les mêmes écarts et le même score dans quatre cas : fixe,
  duel, duel sans hit stop, duel avec « Moins de mouvement ». Le hit stop retient pourtant les corps
  jusqu'à 181 ms.
- Avec « Moins de mouvement », roulis et secousse restent à 0 et le champ de vision à 60°.
- Le centre de l'abeille ne sort jamais de l'image, et il y a autant de frelons à l'écran que dans les règles.
- `rhythm.js` n'est pas modifié. Les tableaux de la section 4 ressortent identiques.

## 13. Passe 3 : voir le combat

Remarque d'OshOEz après la passe 2 : « comme c'est en même temps on voit rien du combat ». Ses trois idées :
enchaîner d'abord et regarder ensuite, ajouter des balayages, donner aux gestes la forme des coups. La
passe 3 ajoute donc **deux modes** à côté du premier. Rien n'est retiré, et `rhythm.js` n'est pas modifié.

| Mode | Où va l'œil | Ce qu'il coûte |
|---|---|---|
| Rythme | Sur les cercles, en bas | On ne voit pas l'échange |
| Enchaîne puis regarde | Sur la piste, puis sur le combat | Le combat devient un tour par tour : on agit sur une piste, puis on regarde. Un échange dure 6,5 s en première vague, 6 s en moyenne ; une embuscade sans faute en demande dix, donc une minute et non trente secondes |
| Gestes | Sur le frelon, tout le temps | Cinq gestes et trois postures à apprendre ; un petit écran peut faire mal lire un pouce ; les glissés concurrencent les gestes du téléphone |

### 13.1 Les gestes

Un **gesture recogniser** (`site/js/gestures.js`), sans dessin, nourri des positions du doigt.

| Geste | Lu quand | Coup |
|---|---|---|
| Toucher | Moins de 12 px et moins de 250 ms | Direct |
| Trois touchers | Le troisième arrive en 600 ms au plus | Rafale, trois petits coups |
| Glissé de côté | 48 px en 300 ms au plus, l'axe dominant l'emporte | Balayage, un coup de pied tournant |
| Glissé vers le haut | Idem | Uppercut, le frelon s'envole |
| Glissé vers le bas | Idem | Piqué, il est plaqué vers le sol |

Un toucher qui commence à moins de 24 px des bords gauche et droit, ou de 40 px du bas, est laissé au
téléphone. Choix de l'agent :

- **L'instant jugé est celui où le doigt se pose**, comme en « Rythme » : les écarts restent comparables.
  Pour une rafale, c'est le premier des trois touchers.
- Un glissé est lu dès 48 px, sans attendre que le doigt se lève.
- Le balayage part du côté où va le pouce, et pousse le frelon de ce côté.
- Clavier : espace pour toucher, flèches pour glisser.

La trace du pouce reste 150 ms : un trait pour un glissé, un point pour un toucher.

### 13.2 « Enchaîne puis regarde »

**La saisie** : quatre battements, corps à 15 % de leur vitesse (**slow motion**), image assombrie de
34 %. Quatre signes dans le tiers bas, chacun avec son cercle qui se resserre. Les instants, la tolérance
et le jugement sont ceux de `rhythm.js`. Un mauvais geste est un Raté noté « mauvais geste », même s'il
est à l'heure.

**La lecture** (**input buffering** : les quatre gestes sont gardés, puis joués) : quatre coups, un par
battement, puis une demi-seconde. Ni piste, ni message, ni bouton : l'énergie, le combo et le score seulement.

| Jugement | Ce qu'on voit |
|---|---|
| Parfait | Coup critique : hit stop de 100 ms, recul d'environ 1,7 fois celui d'un Bien, éclair blanc |
| Bien | Coup normal : hit stop de 50 ms, sans éclair |
| Raté | Le frelon pare, étincelles blanches, puis il rend le coup. 3 points d'énergie, comme avant |
| Quatre Parfait | Un cinquième coup : elle se replie, puis traverse en vrille, dard en avant. Hit stop de 180 ms, plongée et roulis de caméra, FOV kick |

Choix de l'agent :

- **Les règles s'appliquent quand le coup porte**, pas quand le geste est fait : l'énergie baisse et le
  frelon tombe au moment où on le voit.
- Le cinquième coup est un spectacle : ni dégât ni point de plus, sinon les modes ne se comparent plus.
  Un frelon abattu par le quatrième coup attend le cinquième pour éclater.
- **Le tirage** ne donne jamais trois fois de suite le même signe. Chaque frelon double les chances de deux
  gestes : balayage et piqué pour celui de mêlée, uppercut et direct pour l'artilleur, rafale et piqué
  pour la Reine.
- Le balayage a un seul signe, une flèche double : les deux côtés comptent.
- Une rafale est reconnue au troisième toucher. Sur un signe « rafale », un seul toucher attend donc 600 ms
  avant d'être un Raté.
- L'objectif et les éclats gardent la vitesse réelle pendant le ralenti ; seuls les corps ralentissent.

### 13.3 « Gestes »

Le cercle se ferme **autour du frelon**, à sa place et à sa taille dans la scène. Sa posture dit ce qui passe.

| Posture | Ce qu'on voit | Ce qui passe |
|---|---|---|
| Garde haute | Buste loin en arrière, dard levé | Balayage, piqué |
| Au-dessus | 1,55 m plus haut, tête en bas | Uppercut |
| Ouvert | Affaissé, il tangue | Tout ; une rafale y vaut trois coups |
| Il attaque | Il recule, tremble et rougeoie ; cercle rouge | Un glissé : c'est une esquive, dans le sens du pouce |

- Un coup bloqué au bon moment compte « Bien » : le combo monte, sans aucun dégât. Le relevé le note
  « bloqué », troisième raison à côté de « mauvais instant » et « mauvais geste ».
- Une esquive à l'heure ne coûte rien. Le frelon est ouvert au battement suivant.
- Le réglage « Aides » retire le signe au-dessus du frelon.

Choix de l'agent :

- Un coup qui passe la garde ou la hauteur fait chanceler le frelon : il est ouvert au battement suivant.
  Le rythme devient « lire, percer, frapper fort ».
- Sur une garde, l'uppercut est bloqué aussi ; au-dessus, tout sauf l'uppercut.
- Il attaque tous les quatre à six battements, et reste ouvert ensuite, esquivé ou non.
- Toucher pendant son attaque est un Raté « mauvais geste » : le coup part, le sien aussi.
- Le coup porte 90 ms après la lecture du geste. Une rafale donne son premier coup au premier toucher, les
  deux autres au troisième.
- Un geste commencé à l'heure est attendu jusqu'au bout, sans décaler les cercles suivants.

### 13.4 Pour qui ne peut pas viser un instant

Les commandes de la section 7 marchent dans les deux modes :

- **Tempo large** : 0,3 s de tolérance, cercles plus lents. La lecture garde le battement normal. Une
  embuscade sans faute dure 105 s en « Enchaîne puis regarde », 80 s en « Gestes ».
- **Sans chrono** : seul l'ordre des gestes compte dans « Enchaîne puis regarde » ; dans « Gestes », le
  geste fait avant l'instant part seul au bon moment. Jamais « Parfait », donc jamais de cinquième coup.
- « Toucher n'importe où » est toujours vrai ici.

« Gestes » reste le plus exigeant : il faut aussi lire une posture. Un joueur qui ne peut pas glisser n'y
arrive pas ; « Rythme » reste fait pour lui.

**« Moins de mouvement »** : un seul cadrage, sans secousse, sans roulis, sans recul d'objectif, sans trace
du pouce. Le ralenti s'enclenche d'un coup. Le frelon suivant vient à la place du précédent. Il reste un
éclair par coup, soit 2,1 par seconde au plus avec les réglages de départ ; le cinquième coup en ajoute un,
ce qui atteint trois sur une seconde sans les dépasser.

### 13.5 Le relevé

Par mode : échanges, battements, compte de chaque geste lu, Parfait, Bien, Raté, et les raisons. Une ligne
de total par mode, sur la page et dans le texte copié.

### 13.6 Ce qui est vérifié

- **Sans navigateur** (`node outils/check.mjs`, 38 tests) : chaque ligne du tableau des gestes, la
  diagonale, le glissé lent, deux touchers puis une pause ; quatre jugements donnent les quatre bonnes
  issues ; le tableau des postures ; une rafale vaut trois coups sur un frelon ouvert ; le même score que
  « Rythme » pour les mêmes jugements ; des embuscades entières tirées au hasard.
- **Dans un Chromium sans écran, 390 × 844, repli WebGL2** : douze embuscades entières, par événements de
  pointeur datés sur l'horloge de l'essai, sans faute, avec des fautes, « Moins de mouvement », la Reine
  et les deux commandes assistées. Aucune erreur. Caméra immobile et mêmes scores avec « Moins de
  mouvement ». Puis le choix du mode et quelques gestes par de vrais événements tactiles.
- **« Rythme » n'a pas bougé** : comparé à la passe 2 sur les mêmes tirages, mêmes instants, mêmes écarts,
  même score. En « Duel », caméra, abeille et frelons sont identiques image par image.

Une embuscade sans faute par le doigt simulé : 32 s en « Rythme » (30 battements), 63 s en « Enchaîne puis
regarde » (40 battements, dix échanges), 37 s en « Gestes » (39 battements).
