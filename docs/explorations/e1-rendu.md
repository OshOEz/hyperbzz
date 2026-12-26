# E1 : le rendu WebGPU de three.js tient-il sur téléphone ?

Date : 2026-12-26. Statut : **oui sur un iPhone récent, en WebGPU** : l'essai complet y tient
60 images par seconde. La question reste ouverte pour l'appareil le plus ancien visé, et la mesure
par technique reste à faire.

L'essai est jetable. Il est dans `explorations/e1-rendu/` ; la page à publier est
`explorations/e1-rendu/site/`. Les choix de contenu et de réglage sont des choix de l'agent.

## Répondre à la question : 3 minutes sur le téléphone d'OshOEz

1. Ouvrir la page publiée. La pastille en haut à droite dit « WebGPU » ou « WebGL2 ».
2. Appuyer sur « Mesures », puis « Mesurer », et ne plus toucher l'écran pendant deux minutes.
3. Appuyer sur « Copier les mesures » et les coller dans la conversation.
4. Si la pastille disait « WebGPU », recommencer après « Forcer le repli WebGL2 ».

Un écran plafonne à 60 ou 120 images par seconde, ce qui cache le coût de tout ce qui tient dans ce
budget. Le banc augmente donc le nombre de pixels jusqu'à faire baisser la cadence, puis compare
chaque technique coupée et remise sous cette charge. Les coûts obtenus servent à classer les
techniques entre elles ; la ligne « Départ » donne la fluidité réelle. Un écart de moins de 1 ms est
à prendre comme du bruit.

## Première mesure sur téléphone (2026-12-26)

Relevé copié par la page et envoyé par OshOEz, après 5 minutes de vol selon lui.

| Donnée | Valeur |
|---|---|
| Moteur | WebGPU, le vrai : la page le lit dans `renderer.backend.isWebGPUBackend` |
| Appareil | iPhone, iOS 18.7 annoncé, vue web de l'application Claude (pas Safari) |
| Écran | 390 × 743 points, densité 3 |
| Cadence | 60 i/s ; 17,0 ms de médiane ; 17,0 ms au p95 |
| Charge | 382 493 triangles ; 137 appels de dessin ; 1,50 Mpx, le plafond de la page |
| Techniques actives | Les neuf actives par défaut : champs, arbres, vent, rivière, flow map, brouillard, ombres, nuages, particules. Bloom et GTAO sont coupés |
| Mesure par technique | **Pas lancée** |

Deux déductions de l'agent sur l'appareil :

- le modèle exact n'est pas connu ; 390 points de large correspondent aux iPhone 12, 13 ou 14 ;
- la version d'iOS est sans doute 26 ou plus : WebGPU n'est livré que depuis Safari 26, et depuis
  cette version l'identifiant du navigateur
  [n'annonce plus la vraie version du système](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/).

Ce que cette mesure dit (analyse de l'agent) :

1. Le diorama tient la cadence de l'écran sur cet iPhone, en WebGPU. Le relevé porte sur les
   10 dernières secondes : la cadence moyenne arrondie à 60 et un p95 égal à la médiane laissent
   place à quelques images en retard au plus, sur environ 600.
2. Elle ne dit pas la marge qui reste : la synchronisation verticale plafonne la cadence à 60 Hz.
   Seule la mesure par technique la donnera. Elle monte la résolution « en charge » et lit les temps
   CPU, et GPU si l'appareil les fournit.
3. Elle ne dit rien d'un téléphone Android, d'un appareil plus ancien, ni du repli WebGL2 sur
   téléphone.
4. L'[assemblage](assemblage-valensole.md) est dans le même ordre de grandeur : 340 000 triangles de
   médiane au format téléphone, 211 000 à 623 000 selon le point de vue. C'est bon signe, mais il
   n'a pas été mesuré lui-même.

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

- Le coût de chaque technique, la marge restante et la chauffe : aucune mesure n'a de sens sur cette
  machine, et le premier relevé sur téléphone ne les donne pas.
- La fluidité ailleurs que sur cet iPhone : Android, appareil plus ancien, repli WebGL2.
- Le comportement sous Safari et Firefox. L'accès à WebGPU depuis la page publiée est vérifié
  dans l'application Claude sur iPhone seulement.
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
