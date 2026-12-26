# Bêta semi-réaliste : le même kilomètre, un autre habillage

Date : 2026-12-26. Statut : passe 1 vue et mesurée par OshOEz sur son iPhone (section 4) ; **passe 2
construite et vérifiée sur ordinateur, à regarder sur téléphone** (section 14) ; passe 3 décidée, non
commencée (section 15). Tout ce qui n'est pas une donnée, une mesure ou une citation est un « choix de
l'agent ». Les sections 1 à 13 décrivent la passe 1, sauf mention contraire.

Décisions d'OshOEz, le 2026-12-26 :

1. « ok go sur semi réaliste » : l'essai continue. Lecture de l'agent principal (choix de l'agent) : on
   poursuit l'essai ; le style du jeu (facettes) et l'ordre des étapes ne changent pas.
2. « Juste le semi réaliste c'est génial, il faut améliorer avec tous les concepts / outils qui ont été
   extraits des vidéos et mis dans la spec » : la variante avec photo aérienne est écartée, et une
   passe 3 passera en revue tout le lexique de la section 7.1 des orientations.

OshOEz a demandé cet essai en avance sur le plan. **Ce n'est pas le mode bêta**, qui reste la dernière
étape : aucune décision ne change. L'essai est jetable, dans
[`explorations/beta-semi-realiste/`](../../explorations/beta-semi-realiste/README.md) ; la page à
publier est `explorations/beta-semi-realiste/site/`.

## 1. La réponse courte

La question : à quoi ressemble le vrai kilomètre de Valensole en semi-réaliste, à côté des facettes, et
qu'est-ce que cela coûte ?

1. **Le même tronçon suffit.** Pas un champ ajouté : les deux habillages lisent le même fichier. La
   règle « un tronçon dit ce qu'il y a et où, jamais comment le dessiner » tient.
2. **L'image change vraiment**, surtout au ras de la lavande. L'arbre et le village sont corrects ; la
   vue de dessus est la moins convaincante.
3. **Le coût n'est pas dans les triangles** (350 000 contre 335 000 de médiane au format téléphone)
   **mais dans les pixels** : le sol lit 17 fois des textures par pixel, contre une seule à facettes.
   Sur l'iPhone d'OshOEz, cela passe : 60 i/s, plafond de l'écran (section 4).
4. **Le téléchargement est négligeable** : 14 Ko de code compressé en plus. La photo aérienne, elle,
   pèse 457 Ko et n'apporte pas assez (section 6).

![Passe 1 et passe 2](../../explorations/beta-semi-realiste/captures/comparaison-passe2.jpg)

La planche de la passe 1, avec les facettes et la photo aérienne, reste dans
[comparaison.jpg](../../explorations/beta-semi-realiste/captures/comparaison.jpg).

## 2. Regarder en trois minutes

1. Ouvrir la page et passer de « Facettes » à « Semi-réaliste ». Le premier passage fige l'image une à
   quelques secondes, le temps de fabriquer l'habillage.
2. Choisir « Rasante, fixe » dans la liste, et comparer d'un geste.
3. Ouvrir « Mesures », appuyer sur « Comparer », ne plus toucher l'écran pendant 30 secondes, puis
   « Copier les mesures ».

« Comparer » refait le même vol pour chaque habillage, puis avec quatre fois plus de pixels : l'écran
plafonne la cadence à 60 images par seconde, ce qui cacherait la différence.

| Captures | Ce qu'elles montrent |
|---|---|
| `croisiere-*`, `rasante-*`, `dessus-*` | Trois caméras fixes, 390 × 844, repli WebGL2 : passe 1 à `-facettes`, `-semi-realiste`, `-orthophoto` ; passe 2 à `-passe2` |
| `touffes-passe1`, `touffes-passe2` | La limite de l'anneau de touffes, avant et après |
| [bourg-semi-realiste](../../explorations/beta-semi-realiste/captures/bourg-semi-realiste.jpg), [riviere-semi-realiste](../../explorations/beta-semi-realiste/captures/riviere-semi-realiste.jpg) | Le bourg et la rivière, sur WebGPU |

## 3. Ce qui a été construit

Trois états en passe 1, deux depuis la passe 2 : « Facettes » (l'[assemblage](assemblage-valensole.md), inchangé), « Semi-réaliste » et
« + orthophoto ». Même caméra, même heure, même abeille. Les arbres, les rangs, les maisons et la
rivière occupent exactement les mêmes places.

| Technique | Où | Coût |
|---|---|---|
| **Smooth vertex normals** | Relief : mêmes points, normales moyennées au lieu des facettes | Nul, moins de sommets |
| **Texture splatting** sur une **control map** | Sol : herbe, terre, galets, sous-bois, gravier, bitume, selon la nature et la pente | 17 lectures de texture par pixel, hors ombres. Environ 20 Mo de mémoire graphique (calculé) |
| **Signed distance field** dans la control map | Bords nets des champs, des routes et des chemins, avec un point par mètre seulement | Compris ci-dessus |
| **Procedural textures**, calculées au chargement | Herbe, terre, galets, feuilles, fleurs, écorce | Rien à télécharger |
| **Normal mapping** procédural | Sol, rangs, tuiles, enduit | Compris dans les lectures |
| **Triplanar mapping** | Galets des pentes raides | 3 lectures de plus partout, même à plat |
| **Alpha masking** et **alpha to coverage** | Touffes de lavande, de blé, d'aromatiques, d'herbe ; feuillage | Des pixels dessinés plusieurs fois |
| **Camera-following instanced ring** | Touffes en volume jusqu'à 46 m, qui s'enfoncent avant de disparaître | 4 appels ; jusqu'à 70 000 triangles environ en pleine lavande (calculé) |
| **Normal transfer** | Les cartes de feuilles sont éclairées comme la couronne, les fleurs comme un dôme | Nul |
| **Analytic row shadow** | Ombre d'un rang sur la terre voisine, calculée, sans carte d'ombre | Quelques instructions |
| **View-dependent translucency** | Feuilles et fleurs plus claires à contre-jour | Quelques instructions |
| **Flow map** et **Fresnel** | Rivière : ceux de l'assemblage, avec un lit de galets vu à travers | 6 lectures |
| **Procedural tiles and render** | Tuiles canal, enduit, volets, croisées | 4 lectures |
| **Projected noise clouds** | Ciel : nuages en bruit projeté, à la place des nuages en volume | 4 lectures |

Lumière : le soleil, l'heure et le brouillard sont les mêmes. Dans les deux états semi-réalistes, le
soleil est plus fort (5,8 au lieu de 4,8), la lumière du ciel plus faible et moins bleue (2,5 au lieu de
3,1) : les textures sont plus sombres que les aplats et demandent plus de contraste.

Non faits : **displacement mapping** (le relief au pas de 10 m demanderait un maillage bien plus fin
près de l'œil), **interior mapping**, **image-based lighting**. L'abeille n'est pas réhabillée.

## 4. Les chiffres

Comptés par three.js sur toute la boucle de vol, un point tous les 70 m, passe d'ombre comprise.
« + orthophoto » donne les mêmes comptes : seule une couleur change.

| Écran | Habillage | Triangles, médiane | Triangles, plage | Appels, médiane | Appels, plage |
|---|---|---|---|---|---|
| 390 × 844 | Facettes | 335 000 | 211 000 à 625 000 | 78 | 41 à 167 |
| 390 × 844 | Semi-réaliste | 351 000 | 139 000 à 608 000 | 101 | 51 à 266 |
| 1280 × 800 | Facettes | 383 000 | 232 000 à 801 000 | 104 | 47 à 224 |
| 1280 × 800 | Semi-réaliste | 410 000 | 163 000 à 723 000 | 138 | 62 à 398 |

Aux trois points de vue fixes, 390 × 844 :

| Point de vue | Facettes | Semi-réaliste, avec ou sans photo |
|---|---|---|
| Croisière | 303 882 triangles, 92 appels | 418 611 triangles, 102 appels |
| Rasante | 643 009 triangles, 144 appels | 528 120 triangles, 180 appels |
| De dessus | 193 250 triangles, 75 appels | 124 639 triangles, 73 appels |

Poids de `site/`, three.js non compris :

| Partie | Brut | brotli |
|---|---|---|
| Commun, abeille et tronçon compris | 890 Ko | 343 Ko |
| Code de l'habillage semi-réaliste | 44 Ko | 14 Ko |
| Orthophoto | 457 Ko | 457 Ko |

**Sur téléphone, passe 1**, relevé copié par OshOEz depuis la page (Safari, WebGPU, 2026-12-26) :

```text
Hyperbzz, essai bêta semi-réaliste
Moteur : WebGPU
Appareil : Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1
Écran : 390 × 651, densité 3, image de 1.50 Mpx
Vu, Facettes : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 327834 triangles ; 68 appels
Vu, Semi-réaliste : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 317612 triangles ; 74 appels
Vu, Semi-réaliste + orthophoto : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 317330 triangles ; 74 appels
Mesuré, Facettes : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 261141 triangles ; 69 appels
Mesuré avec 4 fois plus de pixels, Facettes : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 261141 triangles ; 69 appels
Mesuré, Semi-réaliste : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 359504 triangles ; 77 appels
Mesuré avec 4 fois plus de pixels, Semi-réaliste : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 404264 triangles ; 76 appels
Mesuré, Semi-réaliste + orthophoto : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 404116 triangles ; 76 appels
Mesuré avec 4 fois plus de pixels, Semi-réaliste + orthophoto : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 404116 triangles ; 76 appels
```

Limites de ce relevé :

1. L'écran plafonne à 60 i/s : tout tient, mais **la marge réelle est inconnue**.
2. Un seul téléphone, un seul passage, quelques secondes par ligne ; ni chauffe ni batterie.
3. « 4 fois plus de pixels » se compte sur l'image de 1,50 Mpx de la page, pas sur l'écran. Rejoué ici à
   390 × 651, densité 3, écran tactile : l'image passe de 947 × 1 582 à 1 895 × 3 164, soit 6,00 Mpx.
   Aucun plafond du code ne l'annule. Ce contrôle vaut pour le code, dans Chromium : la page de la
   passe 1 n'écrivait pas la taille mesurée sur l'iPhone.

Depuis la passe 2, le relevé donne pour chaque ligne la taille de l'image, le temps CPU et le temps GPU
(`GPUTimer` de three.js, comme dans E1). Ce temps GPU est un **temps écoulé entre passes**, attentes
comprises, pas un travail.

**Temps d'image, ordre de grandeur relatif seulement** : dans ce Chromium à rendu logiciel, le
semi-réaliste prend environ 2 à 3 fois le temps des facettes en croisière et en rasante, et autant vu de
dessus. Un processeur ne se comporte pas comme la puce graphique d'un téléphone : ne rien en déduire
pour l'iPhone.

## 5. Ce que le tronçon ne dit pas, et qui a manqué

Rien n'a été ajouté au tronçon. Par ordre d'effet à l'écran :

1. **L'axe et l'écart des rangs.** Le semi-réaliste rend l'erreur visible, et la photo la prouve. Mesuré
   par transformée de Fourier sur deux extraits à 20 cm de la BD ORTHO :

   | Parcelle de lavande | Axe deviné par le moteur | Axe sur la photo | Écart entre rangs, moteur | Sur la photo |
   |---|---|---|---|---|
   | La grande, au sud | 5° | **58°** | 2,3 m | 2,0 m |
   | Celle du nord | 54° | 50° | 2,3 m | 1,8 m |

   Angles depuis l'est, dans le sens des aiguilles d'une montre. Deux parcelles sur 13 seulement ont été
   mesurées. Cela appuie la recommandation déjà faite : mesurer le vrai axe à la fabrique, et l'écart
   avec.
2. **Ce qui couvre le sol hors des champs et des bois.** Entre les maisons, tout est de l'herbe sèche.
   À facettes, l'aplat passe ; en semi-réaliste, on attend des cours, des jardins, des murets.
3. **L'espèce des arbres.** Tous les arbres isolés ont la même silhouette de feuillu. Les vergers
   d'oliviers, nets sur la photo, ne se reconnaissent pas.
4. **La forme et la matière des toits.** Le grand hangar au milieu de la lavande a un toit de panneaux
   solaires sur la photo ; ici, c'est un toit uni.
5. **Le lit et la largeur de la rivière**, déjà signalés par l'assemblage : posée sur le sol, elle ne le
   creuse pas, et cela se voit plus avec un lit de galets.
6. **La nature de la roche.** Les galets des pentes sont inventés.

## 6. La variante avec la photo aérienne (historique, non retenue par OshOEz)

OshOEz ne l'a pas retenue (2026-12-26). Le bouton et le fichier sont retirés depuis la passe 2 ; cette
section et les captures `*-orthophoto.jpg` restent comme historique. Pour retrouver l'image :
[`SOURCES.md`](../../explorations/beta-semi-realiste/SOURCES.md).

La photo donne la couleur vue de loin ; les textures procédurales reprennent de près. La lavande et les
aromatiques gardent leurs couleurs : sur la photo, elles sont récoltées ou brunes.

- **Pour** : les couleurs des terres varient comme dans la réalité, et ce qui manque au tronçon (cours,
  terrain de camping, chemins privés) se devine de loin.
- **Contre** : à un pixel par mètre, elle est floue dès qu'on s'approche. Ses arbres et ses ombres,
  peints au sol, doublent ceux de la 3D. Sa saison et son heure ne sont pas les nôtres. Elle pèse neuf
  fois le tronçon.

**Avis : ne pas la garder comme habillage.** Elle rend bien plus service à la fabrique, qui en tirerait
l'axe des rangs et la couleur moyenne de chaque parcelle. Cette idée ajouterait au tronçon une donnée
d'apparence : à trancher par OshOEz.

## 7. Réussi, raté

Réussi : les rangs de lavande au ras du sol ; les bords nets des champs et des chemins ; les tuiles et
l'enduit du bourg ; la tenue sur WebGPU comme en repli WebGL2.

Raté ou faible en passe 1 ; la section 14 dit ce que la passe 2 en a fait :

- **La limite de l'anneau de touffes** se voit en croisière : vers 30 à 40 m, les fleurs en volume
  laissent place à des boudins lisses.
- **De dessus**, la lavande perd son éclat et le sol paraît brun et uniforme.
- **Des boules sombres** apparaissent dans les couronnes et les haies proches : le noyau de l'arbre,
  derrière les feuilles. Le passage de l'arbre simple à l'arbre détaillé n'est pas fondu.
- **Hors du tronçon**, le relief est nu, comme à facettes, mais le vide choque davantage.
- **L'abeille jouet** contraste plus avec ce décor. Elle reste lisible ; l'ensemble est moins cohérent
  qu'à facettes.

## 8. Avis (choix de l'agent)

**Oui, le semi-réaliste vaut un mode à part, et il doit rester la dernière étape.**

- Il ne demande ni nouvelles données ni nouveau format : un deuxième habillage, environ 400 lignes
  denses ici, bien plus pour un vrai mode (saisons, neige, nuit, pluie, familles d'arbres).
- **Chaque effet du jeu serait à faire deux fois.** C'est le vrai prix, plus que les images par seconde.
- Les facettes pardonnent ce que le tronçon ignore ; le semi-réaliste le montre. Compléter le tronçon
  (axe des rangs, sol entre les maisons, espèces) sert les deux modes, donc passe avant.
- Les facettes restent plus lisibles sur un petit écran et mieux accordées à l'abeille : rien ici ne
  remet en cause le style décidé.

Si le téléphone peine, couper dans cet ordre : la deuxième échelle des textures du sol, le triplanar
mapping hors des pentes, le rayon de l'anneau de touffes, les feuilles dans la carte d'ombre.

## 9. Ce qui est vérifié, et par quoi

Dans un Chromium sans écran, à rendu logiciel, le 2026-12-26 :

- **WebGL2**, 390 × 844 et 1280 × 800, trois états : aucune erreur ; seul avertissement, celui que
  provoque l'outil de capture ;
- **WebGPU**, trois états : aucune erreur ni avertissement, dans une image hors écran, three.js chargé
  depuis le CDN ;
- **les facettes sont inchangées** : image identique au pixel près à celle de l'assemblage, sur trois
  points de vue, avant et après un passage par le semi-réaliste (repli WebGL2) ;
- toucher un arbre le secoue aussi en semi-réaliste (41 essais sur 41, par lancer de rayon) ;
- « Comparer » va au bout et rétablit les réglages ;
- `node outils/check.mjs` : tronçon identique octet pour octet à celui de E3, carte de contrôle juste
  (surface de lavande, bords des champs, routes).

## 10. Non vérifié

- **Le téléphone** : la passe 1 y tient 60 i/s (section 4). Restent la marge, la chauffe, la mémoire, le
  temps de fabrication de l'habillage au premier passage, et toute la passe 2.
- **WebGPU affiché directement** : il fait tomber ce Chromium, comme dans E1.
- **Firefox et Android**. Les masques alpha sont dessinés puis relus par un
  canvas, ce que certains réglages de confidentialité brouillent.
- **La mémoire graphique** : environ 35 Mo de textures en plus, calculés et non mesurés, photo comprise.
- **La date exacte de la photo** : 2024 vient de la fiche du département, pas de l'image.
- **La ressemblance avec le vrai lieu**, comparée à la photo aérienne seulement.

## 11. Choix de l'agent

1. Toutes les couleurs, les hauteurs et largeurs de plantes, les silhouettes d'arbres.
2. Le soleil plus fort et le ciel moins bleu en semi-réaliste.
3. Les nuages en bruit projeté à la place des nuages en volume.
4. Les galets sur les pentes, en référence au poudingue du plateau (de mémoire, sans source vérifiée).
5. L'herbe entre les deux traces des chemins, les volets gris-bleu, les croisées.
6. La variante avec orthophoto, et l'avis de ne pas la garder.
7. Les points de vue fixes et le bouton « Comparer » à quatre fois plus de pixels.

## 12. À ajouter au lexique (section 7.1 des orientations)

Proposition reportée le 2026-12-26, sous « Réservées au mode bêta semi-réaliste », avec les autres
techniques de la section 3 qui manquaient au lexique :

| Technique | Usage dans le jeu | Statut proposé |
|---|---|---|
| Control map, signed distance field | Natures du sol et bords nets à partir du tronçon, sans maillage de plus | À adopter ; utile aussi aux facettes |
| Triplanar mapping | Roche des pentes, sans étirement | À adopter, limité aux pentes |
| Alpha to coverage | Bords doux des feuilles et des fleurs découpées | À adopter |
| Normal transfer | Feuillage éclairé comme un volume | À adopter |
| Camera-following instanced ring | Végétation dense près de l'œil seulement | À adopter ; utile aussi aux facettes |
| Analytic row shadow | Ombre des rangs sans carte d'ombre | À adopter ; utile aussi aux facettes |
| View-dependent translucency | Feuilles et fleurs à contre-jour | À tester |
| Projected noise clouds | Nuages lointains peu coûteux | À tester |

Texture splatting y figure déjà, « à adapter au style à facettes ». Displacement mapping et interior
mapping restent « à tester » : l'essai ne les a pas construits.

## 13. Sources

- Tronçon, relief lointain et photo : voir
  [`SOURCES.md`](../../explorations/beta-semi-realiste/SOURCES.md) de l'essai.
- Extraits à 20 cm de la mesure des rangs (non gardés dans le dépôt) : couche
  `HR.ORTHOIMAGERY.ORTHOPHOTOS` du WMS de la Géoplateforme, emprises
  `941170,6308720,941310,6308860` et `941130,6309130,941270,6309270` en EPSG:2154, le 2026-12-26.
- API de three.js : code source du paquet `three@0.188.0`.

## 14. Passe 2 : les quatre ratés

Seul l'habillage change. Le tronçon est identique octet pour octet, l'abeille aussi, et l'état
« Facettes » reste identique au pixel près à l'assemblage.

| Raté de la passe 1 | Technique retenue (choix de l'agent) | Résultat |
|---|---|---|
| Limite de l'anneau de touffes | **Dithered LOD cross-fade** (fondu tramé) de 34 à 46 m ; **coarse card LOD** : six grandes cartes de fleurs par morceau de rang, de 34 à 140 m ; **vertex inflation along normals** : le rang prend l'épaisseur des touffes quand elles s'effacent ; **normal mapping** par une texture de fleurs procédurale, aux couleurs des cartes | La limite ne se repère plus sur l'image fixe |
| Vue de dessus terne | Mêmes couleurs de fleurs pour tous les niveaux de détail ; **macro variation** : une teinte par parcelle, tirée du numéro que la carte de contrôle a déjà, plus un bruit à grande échelle | Pixels violets : 39 % de l'image au lieu de 31 %, saturation 0,44 au lieu de 0,37 |
| Boules sombres dans les couronnes | Noyau opaque couvert de la texture de feuilles, à la teinte du feuillage ; passage arbre simple → arbre détaillé par le même fondu tramé, de 42 à 52 m | Plus de boule sombre sur les vues regardées |
| Relief nu hors du tronçon | **Texture splatting** par pente et par altitude : garrigue rase sur les pentes, pierre au-dessus de 1 300 m ; perspective aérienne plus dense (× 1,3) | Mieux de près, encore vide de loin |

Le fondu passe par un masque (`maskNode`), pas par l'opacité : chaque pixel choisit un seul des deux
niveaux, donc l'alpha to coverage garde ses bords et aucun tri n'est nécessaire. La carte d'ombre ne
reçoit qu'un des deux arbres.

### Ce que cela coûte

| Mesure | Passe 1 | Passe 2 |
|---|---|---|
| Lectures de texture par pixel au sol, hors ombres | 17 partout (16 sans la photo) | **14 à plat**, 17 sur les pentes raides : le triplanar mapping est sauté ailleurs (**dynamic branching**) |
| Triangles, médiane de la boucle, 390 × 844 | 351 000 (139 000 à 608 000) | 377 000 (139 000 à 675 000) |
| Appels, même boucle | 101 (51 à 266) | 119 (64 à 273) |
| Triangles, médiane, 1280 × 800 | 410 000 (163 000 à 723 000) | 447 000 (162 000 à 795 000) |
| Appels, même boucle | 138 (62 à 398) | 163 (78 à 403) |
| Croisière, 390 × 844 | 418 611 triangles, 102 appels | 466 109 triangles, 128 appels |
| Rasante | 528 120 triangles, 180 appels | 581 890 triangles, 197 appels |
| De dessus | 124 639 triangles, 73 appels | 147 823 triangles, 81 appels |
| Poids de `site/`, brut | 1 391 Ko | **941 Ko** |
| Code de l'habillage, brotli | 14 Ko | 16 Ko |

Ces comptes comprennent la passe d'ombre. Les pixels dessinés plusieurs fois augmentent avec les
grandes cartes, dans une proportion non mesurée. En rendu logiciel, le temps d'une image est proche de
celui de la passe 1 ; cela ne dit rien de l'iPhone.

### Ce qui reste raté

1. **Le fondu tramé fait des points** sur les arbres proches de 42 à 52 m, nets sur un écran de densité 1.
   Un temporal anti-aliasing les lisserait ; il coûterait une passe de plus.
2. **Loin du tronçon, le plateau reste vide** : des taches brunes et vertes, sans champ ni arbre, puisque
   rien n'est inventé. À la limite du tronçon, quelques coins plus sombres se voient de très haut.
3. **De dessus, les rangs restent des bandes régulières**, et la terre entre elles est très présente.
   L'écart et l'axe réels des rangs (section 5) n'étaient pas dans cette passe.
4. **Entre 46 et 140 m, les rangs se répètent** si on les regarde de face, tous les 3,6 m.
5. **Les aromatiques** gardent des touffes clairsemées sur un boudin visible, de près.

L'abeille jouet n'a pas été touchée : son contraste avec le décor demeure.

### Vérifié, et non vérifié

Dans un Chromium sans écran, à rendu logiciel :

- 390 × 844 et 1280 × 800 en repli WebGL2 : aucune erreur ; les seuls avertissements viennent de la
  relecture de l'image par les outils de capture et de comptage ;
- WebGPU dans une image hors écran, three.js chargé depuis le CDN : console vide ; temps CPU et GPU lus ;
- « Facettes » : 0 pixel d'écart avec l'assemblage, sur trois vues, avant et après un passage par le
  semi-réaliste (repli WebGL2) ;
- toucher un arbre : 27 essais sur 27 ; « Comparer » va au bout avec deux habillages ;
- `outils/check.mjs` de l'essai : tronçon identique à celui de E3.

Non vérifié : la passe 2 sur téléphone ; le scintillement du fondu en mouvement (vu en images fixes
seulement) ; Firefox et Android ; la mémoire graphique, dont la photo a disparu.

## 15. Passe 3, décidée par OshOEz, non commencée

Elle passera en revue tout le lexique de la section 7.1 des orientations, hors tableau du mode combat.
Chaque technique aura son interrupteur dans « Mesures », son coût mesuré et un verdict, sur le modèle
du banc E1. Rien n'en est construit. Le temps GPU et le temps CPU, dont elle a besoin pour voir la marge
sous le plafond de 60 i/s, sont déjà dans le relevé copié.

Constat tiré du code (choix de l'agent) : les techniques en image entière (bloom, crepuscular rays,
GTAO) demandent une chaîne de post-traitement que la page n'a pas ; elle est donc à construire en
premier et à mesurer seule, vide, avant d'y brancher quoi que ce soit.
