# E9 — Le combat au rythme, l'énergie et le vol libre

Date : 2026-12-26. Statut : essai construit et vérifié sans téléphone ; **à jouer par OshOEz sur un
téléphone**. Sans cela, aucune des questions de geste n'est tranchée.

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
| [combat](../../explorations/e9-combat/captures/combat.jpg) | Deux cercles : le plein pour la lame, le pointillé pour le dard |
| [reine](../../explorations/e9-combat/captures/reine.jpg) | La Reine, ses zones réparties sur elle |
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

**Où toucher** (Agent). Les frelons sont placés en espace caméra : chacun reste sous sa zone, dans la
moitié basse de l'écran. L'abeille est au-dessus, dégagée. Trois dispositions : pouce gauche, pouce
droit, les deux. Un toucher compte à 64 pixels du centre ; ailleurs, il est ignoré.

**Un toucher ignoré** (Agent). Avant la moitié du resserrement, un toucher ne compte pas : sinon un
double appui coûterait un coup.

Techniques : cercles et traceurs sur un **canvas 2D** superposé ; **vignette** sur un coup reçu ;
**off-axis projection** (`setViewOffset`) pour monter l'abeille ; sons par oscillateurs, dont le tic à
l'instant optimal. Ni bloom, ni ribbon trail, ni particle system : l'essai juge le geste.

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
- **WebGPU**, dans une image hors écran : embuscade et vol libre, aucune erreur.
- Rendu : 240 000 à 380 000 triangles et 69 à 93 appels de dessin sur les vues relevées, comme
  « assemblage ». La page pèse 1,6 Mo, plus three.js.

Pour les coups minutés, l'image 3D était coupée : ce Chromium met 0,4 s par image. Les écarts de
quelques millisecondes obtenus là sont ceux du robot, pas d'un joueur.

## 9. Défauts restants

- Un frelon proche peut passer devant un frelon lointain quand il arrive.
- L'abeille frappe d'un petit élan ; elle ne tourne pas autour des frelons, comme le disent les règles.
- En vol « Toucher », le repère du lieu se dessine par-dessus l'abeille quand elle y arrive.
- Elle prend de la hauteur au-dessus d'un arbre au lieu de le contourner.

## 10. Non vérifié

- **Tout ce qui se sent** : le geste, la fatigue du pouce, la lisibilité des cercles en plein soleil,
  le plaisir du combo, le confort des trois pilotages.
- **Le téléphone** : cadence d'images, retard réel du toucher, son (le bouton silencieux d'un iPhone
  peut le couper), Safari, Firefox.
- **La page chez l'hébergeur** : créée, pas ouverte depuis un téléphone. Le bouton « Copier » y est
  attendu ; sinon le texte s'affiche, sélectionné.
- Le combat complet, où le joueur vole et frappe à la fois : hors de cet essai.

## 11. Questions pour OshOEz

1. **Le relevé de deux combats et de trois parcours** : c'est lui qui tranche la tolérance.
2. **La durée** : une minute par combat, ou trois ? Je recommande une minute.
3. **À 50 points perdus** : le combat s'arrête, ou continue sans enjeu ? Je recommande l'arrêt.
