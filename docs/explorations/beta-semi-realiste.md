# Bêta semi-réaliste : le même kilomètre, un autre habillage

Date : 2026-12-26. Statut : premier essai construit et vérifié sur ordinateur, **à regarder et à
mesurer sur téléphone**. Tout ce qui n'est pas une donnée ou une mesure est un « choix de l'agent ».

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
   Seul le téléphone dira si cela passe.
4. **Le téléchargement est négligeable** : 14 Ko de code compressé en plus. La photo aérienne, elle,
   pèse 457 Ko et n'apporte pas assez (section 6).

![Comparaison des trois habillages](../../explorations/beta-semi-realiste/captures/comparaison.jpg)

## 2. Regarder en trois minutes

1. Ouvrir la page et passer de « Facettes » à « Semi-réaliste ». Le premier passage fige l'image une à
   quelques secondes, le temps de fabriquer l'habillage.
2. Choisir « Rasante, fixe » dans la liste, et comparer d'un geste.
3. Ouvrir « Mesures », appuyer sur « Comparer », ne plus toucher l'écran pendant une minute, puis
   « Copier les mesures ».

« Comparer » refait le même vol pour chaque habillage, puis avec quatre fois plus de pixels : l'écran
plafonne la cadence à 60 images par seconde, ce qui cacherait la différence.

| Captures | Ce qu'elles montrent |
|---|---|
| `croisiere-*`, `rasante-*`, `dessus-*` | Trois caméras fixes, une image par habillage, 390 × 844, repli WebGL2 |
| [bourg-semi-realiste](../../explorations/beta-semi-realiste/captures/bourg-semi-realiste.jpg), [riviere-semi-realiste](../../explorations/beta-semi-realiste/captures/riviere-semi-realiste.jpg) | Le bourg et la rivière, sur WebGPU |

## 3. Ce qui a été construit

Trois états : « Facettes » (l'[assemblage](assemblage-valensole.md), inchangé), « Semi-réaliste » et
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

## 6. La variante avec la photo aérienne (choix de l'agent)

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

Raté ou faible :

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

- **Le téléphone** : fluidité, chauffe, mémoire, temps de fabrication de l'habillage au premier passage,
  copie des mesures. C'est la question principale de l'essai, et elle reste ouverte.
- **WebGPU affiché directement** : il fait tomber ce Chromium, comme dans E1.
- **Safari et Firefox**, et la page chez l'hébergeur. Les masques alpha sont dessinés puis relus par un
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
