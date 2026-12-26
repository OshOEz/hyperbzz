# E9 — Le combat au rythme, l'énergie et le vol libre

Date : 2026-12-26. Statut : essai construit et vérifié sans téléphone ; **à jouer par OshOEz sur un
téléphone**. Sans cela, aucune des questions de geste n'est tranchée.

Passe 2, le même jour : le duel mis en scène (section 12). Les règles du rythme n'ont pas changé.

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

1. Ouvrir la page, « Lancer l'embuscade », jouer deux combats sans rien régler.
2. « Réglages », « Compenser mon retard », rejouer. Puis « Vol libre » : les cinq anneaux avec
   Manette, Glisser et Toucher.
3. « Réglages », « Copier les mesures », et coller le texte dans la conversation.

| Capture, 390 × 844 | Ce qu'elle montre |
|---|---|
| [duel-poursuite](../../explorations/e9-combat/captures/duel-poursuite.jpg) | Duel : la caméra derrière elle, verrouillée sur le frelon |
| [duel-pivot](../../explorations/e9-combat/captures/duel-pivot.jpg) | Duel : la ruée et le pivot vers le profil, quatre images sur 540 ms |
| [duel-impact](../../explorations/e9-combat/captures/duel-impact.jpg) | Duel : un coup, environ 50, 130 et 220 ms après le toucher |
| [duel-palier](../../explorations/e9-combat/captures/duel-palier.jpg) | Duel : combo de 3, la caméra monte et penche |
| [duel-mort](../../explorations/e9-combat/captures/duel-mort.jpg) | Duel : un frelon éclate, la caméra passe au suivant |
| [duel-manque](../../explorations/e9-combat/captures/duel-manque.jpg) | Duel : un coup reçu, elle est projetée en vrille |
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

## 10. Non vérifié

- **Tout ce qui se sent** : le geste, la fatigue du pouce, la lisibilité des cercles en plein soleil,
  le plaisir du combo, le confort des trois pilotages.
- **Ce que le duel fait au geste** : le mouvement de la caméra peut gêner l'œil sur les cercles, ou
  donner la nausée. Aucun humain ne l'a essayé.
- **Le duel en mouvement** : il a été regardé sur des images arrêtées, jamais en temps réel. Le son
  d'impact n'a pas été écouté.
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
