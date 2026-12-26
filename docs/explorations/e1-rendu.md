# E1 : le rendu WebGPU de three.js tient-il sur téléphone ?

Date : 2026-12-26. Statut : **oui sur un iPhone récent, en WebGPU** : les neuf techniques actives par
défaut y tiennent 60 images par seconde, même à 6,00 Mpx, quatre fois les pixels de la page. **Une seule
technique fait tomber la cadence : le GTAO** (60 → 34 i/s à 6,00 Mpx), coupé par défaut. La question
reste ouverte pour l'appareil le plus ancien visé, Android et le repli WebGL2.

L'essai est jetable. Il est dans `explorations/e1-rendu/` ; la page à publier est
`explorations/e1-rendu/site/`. Les choix de contenu et de réglage sont des choix de l'agent.

## Répondre à la question : 3 minutes sur le téléphone d'OshOEz

1. Ouvrir la page publiée. La pastille en haut à droite dit « WebGPU » ou « WebGL2 ».
2. Appuyer sur « Mesures », puis « Mesurer », et ne plus toucher l'écran pendant deux minutes.
3. Appuyer sur « Copier les mesures » et les coller dans la conversation.
4. Si la pastille disait « WebGPU », recommencer après « Forcer le repli WebGL2 ».

Un écran plafonne à 60 ou 120 images par seconde, ce qui cache le coût de tout ce qui tient dans ce
budget. Le banc augmente donc le nombre de pixels jusqu'à faire baisser la cadence, dans la limite de
6 Mpx, puis compare chaque technique coupée et remise sous cette charge. Les coûts obtenus servent à classer les
techniques entre elles ; la ligne « Départ » donne la fluidité réelle. Un écart de moins de 1 ms est
à prendre comme du bruit.

## Premières mesures sur téléphone (2026-12-26)

Trois relevés copiés par la page et envoyés par OshOEz, faits sur son iPhone. Le premier vient
après 5 minutes de vol, selon lui.

| Donnée | 1. Navigateur intégré de l'application Claude | 2. Safari | 3. Safari |
|---|---|---|---|
| Moteur | WebGPU, le vrai : la page le lit dans `renderer.backend.isWebGPUBackend` | WebGPU | WebGPU |
| Version annoncée | iOS 18.7 | Safari 27.2, iOS 18.7 | Safari 27.2, iOS 18.7 |
| Écran, densité 3 | 390 × 743 points | 390 × 651 points : la barre de Safari prend de la hauteur | 390 × 651 points |
| Cadence | 60 i/s | 60 i/s | 60 i/s |
| Temps par image, médiane | 17,0 ms | 17,0 ms | 17,0 ms |
| Temps par image, p95 | 17,0 ms | 19,0 ms | 17,0 ms |
| Triangles | 382 493 | 224 111 | 439 483 |
| Appels de dessin | 137 | 102 | 73 |
| Pixels | 1,50 Mpx, le plafond de la page | 1,50 Mpx | 1,50 Mpx |
| Mesure par technique | « Pas encore lancée » | « Pas encore lancée » | « Pas encore lancée » |

Dans ces trois relevés, la mesure par technique n'arrive jamais dans le texte copié, malgré la consigne
d'appuyer sur « Mesurer ». La cause est restée inconnue. Deux hypothèses de l'agent, non vérifiées :
l'écran est passé à une autre application pendant la mesure, ou la page s'est rechargée pendant la mise
en charge. Le banc a été corrigé depuis : il garde l'écran allumé, plafonne la charge à 6 Mpx, reprend
un échantillon interrompu, garde les résultats partiels et dit la raison d'un arrêt. Le quatrième relevé,
plus bas, va au bout.

Techniques actives, les mêmes dans les trois cas : champs, arbres, vent, rivière, flow map,
brouillard, ombres, nuages, particules. Bloom et GTAO sont coupés par défaut.

Sur l'appareil :

- le modèle exact n'est pas connu ; 390 points de large correspondent aux iPhone 12, 13 ou 14
  (déduction de l'agent) ;
- « iOS 18.7 » n'est pas la vraie version : depuis Safari 26, l'identifiant du navigateur
  [n'annonce plus celle du système](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/).
  Le relevé de Safari le confirme : il annonce Safari 27.2 à côté d'iOS 18.7.

Ce que ces mesures disent (analyse de l'agent) :

1. Le diorama tient la cadence de l'écran sur cet iPhone, en WebGPU, dans les deux navigateurs.
   Chaque relevé porte sur les 10 dernières secondes, soit environ 600 images : une moyenne
   arrondie à 60 laisse place à quelques images sautées au plus.
2. Le p95 de 19,0 ms du deuxième relevé montre une cadence un peu moins régulière : environ une image
   sur vingt arrive 2 ms ou plus après la médiane. Une image sautée compterait environ 33 ms. Le
   troisième relevé, dans le même Safari, ne le montre plus, avec près de deux fois plus de triangles.
3. Les triangles diffèrent sans doute parce que les relevés sont pris à des endroits différents du
   vol. Les trois nombres sont dans la plage déjà connue, 200 000 à 530 000. Les temps des deux
   navigateurs ne se comparent donc pas directement.
4. Elles ne disent pas la marge qui reste : la synchronisation verticale plafonne la cadence à 60 Hz.
   La mesure par technique, dans le quatrième relevé, en donne une première idée.
5. Elles ne disent rien d'un téléphone Android, d'un appareil plus ancien, ni du repli WebGL2 sur
   téléphone.
6. L'[assemblage](assemblage-valensole.md) est dans le même ordre de grandeur : 340 000 triangles de
   médiane au format téléphone, 211 000 à 623 000 selon le point de vue. C'est bon signe, mais il
   n'a pas été mesuré lui-même.

## Quatrième relevé, la première mesure par technique terminée (2026-12-26)

Même iPhone d'OshOEz, dans Safari, avec le banc corrigé. Texte copié par la page, tel quel :

```text
Hyperbzz, essai E1
Moteur : WebGPU
Appareil : Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1
Écran : 390 × 651, densité 3
En ce moment : 55 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; 460141 triangles ; 100 appels ; 1.50 Mpx
Techniques actives : champs, arbres, vent, riviere, flowmap, brouillard, ombres, nuages, particules
Mesure par technique : terminée.
Départ (1.50 Mpx) : 49 i/s ; 17.0 ms médiane ; 27.5 ms p95 ; CPU 1.0 ms ; GPU 7.4 ms
En charge (6.00 Mpx) : 60 i/s ; 17.0 ms médiane ; 17.0 ms p95 ; CPU 4.0 ms ; GPU 12.0 ms
La cadence n’est pas descendue sous celle de l’écran (de 49 à 60 i/s) ; l’écran plafonne la cadence : les coûts ci-dessous sont minorés.
technique | sans (i/s) | avec (i/s) | coût (ms) | CPU sans | CPU avec | GPU sans | GPU avec
champs | 60.2 | 60.0 | 0.05 | 3.0 | 4.0 | 11.5 | 12.0
arbres | 60.6 | 59.3 | 0.37 | 3.0 | 4.0 | 11.5 | 11.8
vent | 60.1 | 60.0 | 0.03 | 2.0 | 4.0 | 9.7 | 12.5
riviere | 60.0 | 60.0 | -0.00 | 4.0 | 4.0 | 12.3 | 12.2
flowmap | 60.0 | 60.0 | 0.00 | 4.0 | 4.0 | 12.6 | 12.6
brouillard | 60.0 | 60.0 | -0.00 | 4.0 | 4.0 | 12.6 | 12.4
ombres | 60.0 | 60.0 | 0.00 | 3.0 | 4.0 | 11.3 | 12.7
nuages | 60.0 | 59.9 | 0.03 | 4.0 | 4.0 | 12.5 | 12.5
particules | 59.6 | 60.0 | -0.11 | 2.0 | 4.0 | 10.7 | 12.6
bloom | 60.3 | 60.0 | 0.07 | 3.0 | 2.0 | 11.6 | 10.5
gtao | 60.2 | 34.4 | 12.49 | 1.0 | 3.0 | 7.5 | 54.3
```

Ce que cette mesure dit (analyse de l'agent, relue contre `bench.js` et `main.js`) :

1. **La mesure va au bout**, 13 étapes sur 13 : départ, mise en charge, onze techniques.
2. **Les neuf techniques de base tiennent 60 i/s à 6,00 Mpx**, avec un p95 égal à la médiane. C'est quatre
   fois les pixels de la page, plafonnée à 1,50 Mpx, et 2,6 fois ceux de l'écran (390 × 651 à densité 3,
   soit 2,29 Mpx). Le temps GPU lu reste entre 11,6 et 12,7 ms sous cette charge, sauf une lecture à
   7,5 ms : il reste de la marge sous les 16,7 ms d'une image.
3. **Seul le GTAO (ground truth ambient occlusion) fait tomber la cadence** : 60 → 34 i/s, au moins 12,5 ms
   de plus par image à 6,00 Mpx. « Au moins », parce que sans lui l'écran plafonne déjà la cadence. Ce coût
   comprend une seconde passe de la géométrie opaque, pour la profondeur et les normales. Son coût à
   1,50 Mpx n'est pas mesuré.
4. **Le bloom ne fait pas tomber la cadence**, même à 6,00 Mpx. Son coût exact est caché par le plafond de
   l'écran.

**Conséquence proposée (choix de l'agent, à décider par OshOEz)** : le GTAO reste éteint par défaut sur
téléphone, comme il l'est déjà dans l'essai. Le calculer en demi-résolution n'est pas une piste nouvelle :
c'est déjà le cas (`resolutionScale = 0.5`). Pour le garder, il faudrait l'alléger autrement et le mesurer
à nouveau : moins d'échantillons, quart de résolution, ou occlusion appliquée après le rendu, sans la
seconde passe de géométrie.

Les limites :

- **La colonne « coût » des dix autres techniques est écrasée par le plafond de l'écran** : tout ce qui
  tient dans 16,7 ms y vaut à peu près zéro.
- **Les colonnes GPU ne classent pas les techniques.** Les écarts les plus grands sont ceux du vent
  (+2,8 ms), des particules (+1,9 ms) et des ombres (+1,4 ms), mais une même scène, les neuf techniques à
  6,00 Mpx, a été lue douze fois : onze lectures entre 11,6 et 12,7 ms, et une à 7,5 ms (« gtao, sans »).
  Le bruit peut donc dépasser 4 ms. Le temps CPU bouge en même temps : il passe de 4 à 2 ms quand on coupe
  les particules, ce qui n'enlève pourtant qu'un seul objet à dessiner. Hypothèse de l'agent, non
  vérifiée : le téléphone change la fréquence de ses puces selon la charge. L'écart entre « Départ »
  (7,4 ms) et « En charge » (12,0 ms) peut en venir en partie.
- **Le temps GPU du GTAO, 54,3 ms, dépasse la durée d'une image**, 29 ms à 34 i/s. Explication probable,
  tirée du code de `GPUTimer` (three.js 0.188.0) et non vérifiée : il mesure le temps écoulé entre le début
  de la première passe et la fin de la dernière, pas le travail fait. Si deux images sont en cours à la
  fois sur la puce, l'intervalle couvre une partie de l'image voisine.
- **La ligne « Départ », 49 i/s et p95 de 27,5 ms, n'est pas expliquée.** C'est le premier échantillon,
  juste après l'appui sur « Mesurer », mais le banc attend 1,3 s avant de compter : la mise en route n'est
  donc pas censée y entrer. Les trois premiers relevés donnent 60 i/s à la même résolution.
- Un seul téléphone, un seul passage, d'un modèle inconnu : l'identifiant du navigateur est figé. La
  chauffe sur une longue durée n'est pas mesurée.

## Ce que l'essai contient

| Technique | Ce qu'elle fait dans la page | Statut |
|---|---|---|
| Relief à facettes (`flatShading`, couleurs par sommet) | 2 km de côté au pas de 10,4 m, couleur selon la pente, l'altitude et la distance à l'eau | Faite |
| Grilles emboîtées fixes | Trois niveaux (2 km, 16 km, 128 km) raccordés par leurs bords : les montagnes à l'horizon sont vraies | Partielle : pas de vraies geometry clipmaps, les niveaux ne suivent pas la caméra |
| `InstancedMesh` | 89 parcelles, environ 68 000 tronçons de rang (lavande et blé), 2 700 arbres et buissons | Faite |
| LOD continu | Les rangs s'enfoncent dans le sol avant de disparaître à 330 m ; des rayures filtrées par `fwidth()` prennent le relais | Faite |
| Fractal trees | Branches récursives pour le chêne et l'amandier ; le cyprès et le genêt sont des formes simples | Faite |
| Vertex displacement (vent) | Arbres et rangs plient sous des rafales qui avancent ; direction, force et temps en uniforms | Faite |
| Flow map | Vitesse de l'eau portée par les sommets, deux échantillons décalés et fondus, écume selon la profondeur et la pente | Faite, sans image de flow map |
| Exponential height fog, extinction par canal | Bleuit les lointains et se réchauffe vers le soleil. Remplace le Rayleigh scattering, qui n'est **pas** calculé | Faite |
| Ciel en dégradé, position solaire | Vraie course du soleil à Valensole un 1er juillet, heure réglable | Faite |
| Quaternion rotation | L'abeille s'incline dans les virages, la caméra suit par interpolation (slerp) | Faite |
| Raycasting sur instances | Toucher un arbre le secoue | Faite |
| Shadow map (filtre PCF) | Ombres sur 170 m autour de la vue | Faite, sans PCSS |
| Ombres de nuages | Bruit qui défile avec le vent, multiplié dans la couleur ; indépendant des nuages visibles | Faite |
| Particle system | 700 grains de pollen instanciés, calculés dans le vertex shader | Faite |
| Emissive + bloom | La lavande rayonne au crépuscule | Faite, coupée par défaut |
| GTAO | Occlusion à demi-résolution. Effet discret à cette échelle | Faite, coupée par défaut |
| Planar reflection, crepuscular rays, image-based lighting, wave function collapse, wingtip vortices, texture splatting | | Non faites |

Aussi : pause en diorama (l'abeille continue, la vue la rattrape), pincement pour zoomer, nombre de
pixels plafonné à 1,5 million sur mobile. Allure par défaut de 12 m/s ; la vraie, 7 m/s, est au
bout du curseur.

## Ce qui est vérifié, et par quoi

Dans un Chromium sans écran, à rendu logiciel, en 390 × 844 et 1280 × 800 :

- le repli WebGL2 et WebGPU natif affichent la même scène, sans erreur ni avertissement de three.js ;
- les 11 interrupteurs et le changement de moteur à chaud fonctionnent sur les deux moteurs ;
- par différence d'images à caméra fixe : l'eau s'arrête sans flow map, les arbres sans vent, un
  toucher secoue le bon arbre ;
- le banc va au bout et rétablit les réglages (essayé en WebGL2, horloge ralentie) ;
- la rivière descend toujours, reste au-dessus de son lit, et les parcelles ne se chevauchent pas
  (`node outils/check.mjs`).

Charge selon le point de vue : 200 000 à 530 000 triangles et 70 à 240 appels de dessin, 630 000 et
310 avec GTAO.

## Ce qui n'est pas vérifié

- Le coût des dix techniques autres que le GTAO, que le plafond de l'écran cache, celui du GTAO à la
  résolution de la page, et la chauffe.
- La fluidité ailleurs que sur cet iPhone : Android, appareil plus ancien, repli WebGL2.
- Le comportement sous Firefox. L'accès à WebGPU depuis la page publiée est vérifié sur iPhone
  seulement, dans Safari et dans l'application Claude.
- La présentation WebGPU à l'écran sur ordinateur : elle fait tomber ce Chromium, même avec un
  simple cube. L'image a été relue depuis une texture.
- Le pincement à deux doigts et le plein écran, écrits mais jamais essayés sur un vrai écran tactile.

## Le relief

- Source : IGN, RGE ALTI®, par le service de calcul altimétrique de la Géoplateforme (ressource
  `ign_rge_alti_wld`), extrait une seule fois le 2026-12-26. La page n'appelle pas ce service.
- Centre : 43,8535° N, 6,0095° E, entre Valensole et Puimoisson. Le point 43,84° N, 5,98° E
  tombe sur le bourg ; ce carré-ci a du plateau des deux côtés d'un vallon.
- Licence Ouverte 2.0, qui permet la republication en citant la source et la date de mise à jour.
  La page affiche « Relief : IGN, RGE ALTI®, 26/12/2026, Licence Ouverte 2.0 » : cette date est
  celle de l'extraction, le service ne donnant pas celle des données.
- **Inventé** : les parcelles, les arbres, les deux cabanons et la rivière. Le vallon est réel et son
  thalweg est calculé, mais un cours d'eau aussi large n'y coule pas ; son lit a été creusé dans le
  relief.

Sources :

- https://geoservices.ign.fr/documentation/services/services-geoplateforme/altimetrie
- https://www.data.gouv.fr/datasets/rge-alti
- https://github.com/etalab/licence-ouverte/blob/master/LO.md

## À ajouter au lexique (section 7.1 des orientations)

- **Nested grids** : grilles de relief emboîtées et fixes, l'étape simple avant les geometry clipmaps.
- **Vertex displacement** : le vent dans les arbres et les champs.
- **Exponential height fog, per-channel extinction** : ce qui remplace le Rayleigh scattering ici.
- **Continuous LOD** et **`fwidth()` filtering** : fondre les rangs lointains sans scintillement.
- **Scrolling noise cloud shadows** : ombres de nuages.
- **Priority flood** : trouver le thalweg dans un relief, utile à la fabrique.

## Ce que l'essai a appris

Par rapport aux orientations :

- le service de l'IGN suffit pour un tronçon d'essai : 37 249 points en 10 requêtes, 186 Ko en JSON
  pour 4 km². C'est un premier repère pour E3, sans compression ;
- « Rayleigh scattering, à adopter » est à reformuler : le brouillard à extinction par canal donne
  l'effet demandé pour quelques instructions.

Par rapport aux skills et à la documentation, constaté dans `three@0.188.0` :

- sous 1 024 instances environ, three.js range les matrices d'un `InstancedMesh` dans un uniform
  buffer dont la taille est écrite dans le shader : chaque effectif différent compile alors son propre
  programme. L'essai agrandit les tableaux pour l'éviter. Les skills n'en parlent pas ;
- dans la passe d'ombre, `cameraPosition` est celle de la lumière : un LOD calculé dans le shader doit
  recevoir la position de l'œil par un uniform ;
- three.js pèse environ 800 Ko compressés, sans version minifiée dans le paquet : pour le jeu, il
  faudra un bundler.
