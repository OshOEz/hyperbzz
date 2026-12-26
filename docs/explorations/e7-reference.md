# E7 — Que reprend-on de la référence « Weatherglass » ?

Date : 2026-12-26. Statut : observation terminée, verdicts à valider par OshOEz.

La référence est un artefact public : https://claude.ai/artifact/3bhygX763cPdpcHQYmfrPk. Son
auteur et sa licence sont inconnus : on s'en inspire, on ne copie rien. Ce document décrit les
effets avec des mots et ne contient aucune ligne de son code.

« **Vu** » : constaté à l'écran, dans un navigateur sans écran. « **Lu** » : compris dans le code,
pas vu à l'image. Les verdicts et les coûts chez nous sont des choix et des estimations de l'agent.

## 1. La réponse en dix lignes

1. **La référence n'est pas à facettes.** C'est un diorama sous verre semi-réaliste : roche et
   herbe détaillées dans les shaders, ombrage lisse. On garde nos facettes et on lui prend ses
   mouvements et ses gestes, pas ses matières.
2. **Le toucher : à reprendre, mais il ne fait pas ce qu'on croyait.** On y déplace les nuages, le
   soleil et la lune. Un arbre tiré plie autour de sa racine et revient : il ne change pas de place.
   Déplacer un arbre ou une maison est à inventer chez nous.
3. **Les oiseaux : à reprendre.** 5 à 9 hirondelles de 81 triangles, en un seul appel de dessin.
   Elles volent en groupe, se posent, s'abritent de la pluie et fuient quand on touche.
4. **La rivière : à adapter.** Un ruban qui porte le temps de parcours de l'eau, avec de l'écume là
   où la pente est forte. C'est plus simple que notre flow map tant que la rivière est un seul bras.
5. **L'idée la plus précieuse : une seule carte de vent partagée.** Arbres, herbe, feuilles et fumée
   la lisent tous, et le doigt souffle dedans.
6. **À laisser :** la vitrine, les nuages en ray marching, l'herbe brin par brin, le flou de
   maquette. Trop chers sur téléphone, ou hors de notre style.

## 2. Comment elle a été observée

- La page (1,5 Mo, three.js r186, sans aucune dépendance externe) a tourné hors du dépôt, dans un
  Chromium sans écran à rendu logiciel, réseau coupé. Aucune erreur.
- Sept ambiances essayées : printemps, orage, neige, crépuscule, nuit, brouillard et automne, plus
  trois points de vue rapprochés. Les gestes ont été faits avec de vrais événements de souris.
- Dix captures sont dans `explorations/e7-reference/captures/`. Ce sont des images d'une œuvre
  tierce : Git les ignore, et elles ne sont pas dans le dépôt tant qu'OshOEz n'a pas tranché
  (question 5).

Charge relevée par la page elle-même, scène de printemps :

| Qualité | Appels de dessin | Triangles | Herbe | Arbres et buissons | Oiseaux |
|---|---|---|---|---|---|
| Basse, celle qu'elle choisit sur téléphone (lu) | 74 | 438 000 | 20 000 brins | 45 | 5 |
| Haute | 77 | 2 146 000 | 120 000 brins | 86 | 9 |

Pour comparer, notre essai E1 affiche 73 à 137 appels et 224 000 à 439 000 triangles sur l'iPhone
d'OshOEz, à 60 images par seconde. En qualité basse, la référence est dans le même ordre de
grandeur : son prix est dans ses shaders, calculés pour chaque pixel.

**Corrigé dans la passation :** elle attribuait à la référence `flatShading` et `FogExp2`. Dans la
scène en marche, aucun des 91 matériaux n'est à facettes et aucun brouillard three.js n'est posé.
Ces deux mots ne viennent que de la bibliothèque three.js, incluse dans la page.

## 3. Les trois effets relevés par OshOEz

### 3.1 Déplacer les objets au doigt

Ce que chaque geste fait dans la référence :

| On touche | Ce qui se passe | Statut |
|---|---|---|
| Un nuage | Il suit le doigt à altitude constante, garde son élan au lâcher et fusionne avec un nuage voisin | Vu ; l'élan est lu |
| Un nuage, sans bouger | Il se presse et pleut : flocons en haut, pluie plus bas, selon la température à chaque altitude | Vu |
| Un nuage, secoué | Il se charge, puis l'éclair part | Lu |
| Le soleil ou la lune | On règle l'heure en les tirant | Lu |
| Un arbre | Il plie vers le doigt, puis revient en ressort. Sa racine ne bouge pas | Vu |
| Un arbre, d'un petit coup | Il tremble et perd des feuilles | Lu |
| La rivière ou le lac | Gouttes et rides sous le doigt ; les poissons fuient | Vu faiblement : une petite gerbe |
| Le sol, avec l'outil vent | Le geste pousse l'air ; l'herbe et les arbres plient au passage | Geste fait, effet peu lisible sur une image fixe |

Comment c'est probablement fait :

- **Picking par sphères englobantes.** Chaque arbre est testé comme une boule, pas triangle par
  triangle. La cible est large, donc facile à toucher, et le test est presque gratuit.
- **Liste de priorités.** Le soleil passe avant les nuages, puis viennent les arbres et l'eau. Si
  rien n'est touché, le doigt tourne la caméra ; un second doigt annule le geste et sert au zoom.
- **Drag plane.** Le doigt est projeté sur un plan horizontal à la hauteur de l'objet saisi. Le
  décalage du premier contact est conservé, pour que l'objet ne saute pas sous le doigt.
- **Damped spring.** L'inclinaison de chaque arbre est un ressort amorti, calculé en JavaScript et
  envoyé au shader par une petite texture : une case par arbre.

**Verdict : adapter.** Notre version va plus loin, puisqu'OshOEz veut déplacer les objets :

1. appui court ou glisser rapide : l'objet réagit sur place (l'arbre plie, l'eau s'écarte) ;
2. appui maintenu, puis glisser : l'objet se soulève, suit le relief, et se repose au lâcher avec
   un rebond ;
3. le déplacement reste dans le navigateur, comme décidé. Le même geste servira au mode atelier.

Coût estimé : aucun appel de dessin de plus au repos, un seul pendant le geste. L'objet tenu sort de
son `InstancedMesh`, devient un mesh seul, puis y revient au lâcher ; sinon la boîte englobante de
son groupe serait fausse et il pourrait disparaître au bord de l'écran. L'essai E1 sait déjà
désigner un arbre et le secouer.

### 3.2 Les oiseaux

Ce que ça donne : de petites hirondelles bleu nuit, à queue fourchue, qui traversent le décor, puis
se posent au sommet d'un arbre. **Vu** en vol et posées. Un clic sur le décor a fait passer leur
vitesse d'environ 1,4 à 2,5 (unités de la scène par seconde) : la dispersion est vérifiée.

Comment c'est probablement fait :

- **Une géométrie de 81 triangles** par oiseau, couleurs portées par les sommets, en
  `InstancedMesh`. C'est la partie de la référence la plus proche de notre style.
- **Vertex displacement pour les ailes.** Le shader fait tourner chaque aile autour du corps, avec
  un retard au bout, et la replie quand l'oiseau est posé. Pas de squelette.
- **Boids, version courte.** Groupe, alignement et écart entre voisins, un but qui change toutes les
  quelques secondes, et une hauteur minimale au-dessus du sol. Calculés en JavaScript.
- **Machine à états** : en vol, en approche, posé. La nuit, la pluie et la neige envoient les
  oiseaux à l'abri ; un éclair ou un toucher les fait fuir.
- **Battre puis planer.** L'amplitude des ailes change avec la montée et la peur ; l'oiseau
  s'incline dans les virages.

**Verdict : reprendre l'idée, réécrire le tout.** Coût estimé : un appel de dessin par espèce, plus
un pour l'ombre, et moins de 2 000 triangles pour 20 oiseaux. Trois changements chez nous :

- le but du groupe est une position près de l'abeille, pas au centre d'une boîte ;
- les perchoirs viennent des arbres et des toits du tronçon affiché ;
- au-delà d'une vingtaine d'oiseaux, les plus lointains suivent une simple courbe. Un vol de
  centaines d'oiseaux demanderait du GPU compute, à garder pour plus tard.

### 3.3 Les rivières

Ce que ça donne : une eau bleue et transparente, des traits d'écume blancs qui filent dans le sens du
courant, une chute, puis un lac turquoise avec des reflets de lumière au fond. En hiver, tout gèle et
la neige recouvre la glace. **Vu**, y compris le mouvement, entre deux captures à 0,3 s d'écart.

Comment c'est probablement fait :

- **Un ruban de triangles** le long du lit. Chaque sommet porte la direction du courant, la pente, la
  distance à la berge et surtout le **temps de parcours** de l'eau depuis la source.
- **Streamline-parameterized flow.** Le motif défile le long de ce temps. Il va donc vite où l'eau va
  vite, ralentit près des berges, et ne se déforme jamais.
- **Écume selon la pente**, la chute et le trait de rive, tirée d'un bruit étiré dans le courant.
- **Couleur par absorption (Beer-Lambert)** : plus l'eau est profonde, plus elle verdit et cache le
  fond. **Fresnel** : elle réfléchit davantage le ciel quand on la regarde de côté.
- **Planar reflection à faible résolution** sur le lac, prolongée dans le bas de la rivière.
- **Rides par heightfield ripple simulation** sur le lac : deux petites textures qui se nourrissent
  l'une l'autre. Dans la rivière, ce sont de simples anneaux calculés, emportés par le courant.
- **Gel par la température** : la glace part des berges et gagne le milieu.

**Verdict : adapter.** Notre essai E1 a déjà le ruban et la vitesse par sommet, avec une flow map à
deux échantillons fondus. À essayer dans cet ordre :

1. remplacer ce fondu par le temps de parcours sur les bras simples : un échantillon au lieu de deux,
   sans l'effet de pulsation que donne le fondu ;
2. garder la flow map aux confluences, aux îles et dans les lacs, où ce temps n'est pas défini ;
3. ajouter l'absorption selon la profondeur et l'écume selon la pente, puis le gel ;
4. ne tenter la planar reflection que sur les lacs : elle redessine la scène une seconde fois.

Coût estimé : un appel de dessin par tronçon de rivière ; le prix est dans les pixels couverts. Le
temps de parcours se calcule au chargement, à partir du tracé et de la pente : rien de plus à écrire
dans le tronçon.

## 4. Inventaire des autres effets

| Effet | Technique précise | Ce que ça donne | Coût chez nous (estimé) | Verdict |
|---|---|---|---|---|
| Vent partagé | Wind field texture : grille de 48 × 32 vecteurs, simulée en JavaScript | Tout plie dans le même sens, par vagues. Vu sur la fumée | Une petite texture par image ; une lecture par sommet | **Reprendre** : la vraie direction du vent y entre, le doigt aussi |
| Arbres au vent | Vertex displacement par « flex », de 0 au tronc à 1 au bout des branches | Le tronc tient, les feuilles frémissent. Vu en tirant l'arbre | Quelques instructions par sommet ; déjà dans E1 | **Adapter** : garder l'idée du flex |
| Saisons | Couleurs et feuillage pilotés par un seul uniform de saison | Fleurs, vert, orange, branches nues. Vu | Presque rien | **Reprendre** |
| Neige au sol | Snow accumulation mask : quantité par lieu et selon la pente | Les replats blanchissent, la roche raide reste nue. Vu | Une texture ; quelques instructions | **Reprendre** : couleur par face chez nous |
| Pluie et neige | Particle system instancié sous chaque nuage, phase selon l'altitude | Flocons sur les sommets, pluie en bas. Vu | Un appel par type ; attention à l'overdraw | **Adapter** : autour de la caméra, pas sous une boîte |
| Nuages | Volumetric ray marching dans une texture 3D, metaballs, diffusion simple | Nuages épais et sculptés. Vu | Très cher par pixel | **Laisser** : bouffées à facettes instanciées, comme E1 |
| Ombres de nuages | Cloud shadow map projetée selon le soleil | Lu, non distingué à l'image | Une lecture de texture | **Garder la nôtre** (bruit qui défile, E1) |
| Brouillard de vallée | Volumetric fog en ray marching, et particules | Nappe posée dans la vallée. Vu | Très cher par pixel | **Adapter** : exponential height fog d'E1, plus quelques grands billboards |
| Rayons dans l'air | Volumetric light scattering | Faisceau clair au-dessus de la vallée. Vu | Cher | **À tester** au lever et au coucher (`GodraysNode` existe) |
| Soleil et halo | Billboard, lens glare, bloom | Soleil en étoile. Vu | Un appel, plus le bloom | **Adapter**, sans l'étoile |
| Nuit | Étoiles en points, fenêtres émissives, lucioles en billboards additifs | Maison éclairée, lucioles vertes. Vu | Deux ou trois appels | **Reprendre** : l'abeille dort, le décor vit |
| Fumée de cheminée | Particle system instancié qui lit le vent | Elle monte droit ou se couche. Vu | Un appel, une vingtaine de particules | **Reprendre** : montre le vent réel d'un coup d'œil |
| Herbe | Geometry grass : un brin par instance | Prairie fournie. Vu | 20 000 à 120 000 brins | **Laisser** ; nos rangs de lavande et de blé suffisent |
| Roche et sol | Procedural textures et bump mapping dans le shader | Strates, fissures, mousse. Vu | Cher par pixel ; contraire aux facettes | **Laisser** ; utile au mode bêta semi-réaliste |
| Lumière au fond du lac | Procedural caustics | Mailles claires sous l'eau. Vu | Quelques bruits par pixel | **À tester**, seulement près de la caméra |
| Vitrine et maquette | Verre avec Fresnel, condensation, tilt-shift blur, vignette, film grain | Objet précieux sous verre. Vu | Plusieurs passes plein écran | **Laisser** : nous volons dans le paysage, nous ne le regardons pas de dehors |
| Tenue de la fluidité | Dynamic resolution scaling | Baisse la résolution sous 50 images par seconde, puis coupe le bloom et le flou. Lu | Rien | **Reprendre** |
| Son | Son de synthèse, sans fichier : vent, pluie, eau, oiseaux | Lu, pas écouté | Rien en 3D | **À discuter** plus tard |

Lus dans le code mais jamais vus : arc-en-ciel, aurore, éclair, étoile filante, grêle, papillons et
libellules, feuilles arrachées par le vent.

## 5. De WebGL et GLSL à WebGPU et TSL

La référence écrit des shaders GLSL et modifie ceux de three.js au vol. Rien de cela ne tourne avec
notre moteur : même avec le droit de copier, il faudrait tout réécrire. Vérifié dans les sources de
`three@0.188.0`, installées par l'essai E1 ; aucun portage n'a été essayé.

| Dans la référence | Chez nous |
|---|---|
| Matériaux three.js modifiés par `onBeforeCompile` | Ignoré par `WebGPURenderer`. On utilise des node materials : `positionNode`, `normalNode`, `colorNode` |
| Matériau d'ombre séparé (`customDepthMaterial`) | Inutile : la passe d'ombre reprend `positionNode`. `castShadowPositionNode` ne sert que si l'ombre doit différer |
| Fonctions GLSL ajoutées en tête de chaque shader | Fonctions TSL (`Fn`) partagées dans un module |
| Vent, sol et arbres dans des textures mises à jour par le JavaScript | Même principe : `DataTexture` lue par `texture()` ou `textureLoad()` |
| Rides par deux render targets échangées | À garder ainsi : le repli WebGL2 n'a pas de storage texture. Un compute shader ne marcherait qu'en WebGPU |
| Oiseaux simulés en JavaScript | Pareil jusqu'à quelques dizaines |
| Miroir du lac fait à la main | `reflector()` |
| `EffectComposer` : bloom, flou, grain | Pipeline de post-traitement en nodes : `BloomNode`, `GodraysNode` |

## 6. À ajouter au lexique (section 7.1 des orientations)

L'agent n'a pas modifié le document d'orientations.

- **Wind field texture** : une carte de vent lue par tout le décor. À adopter.
- **Streamline-parameterized flow** : motif d'eau qui suit le temps de parcours. À tester contre la
  flow map.
- **Beer-Lambert absorption** et **Fresnel** : couleur et reflet de l'eau. À adopter.
- **Snow accumulation mask** : neige selon la pente et l'historique météo. À adopter.
- **Boids** et **perching state machine** : les oiseaux. À adopter.
- **Bounding-sphere picking**, **drag plane**, **damped spring** : le toucher. À adopter.
- **Dynamic resolution scaling** : tenir la cadence sur les appareils modestes. À adopter.
- **Heightfield ripple simulation** et **procedural caustics** : lacs. À tester.
- **Volumetric ray marching** (nuages, brouillard) et **geometry grass** : écartés sur téléphone.

## 7. Ce qui n'est pas vérifié

- **La fluidité.** Rendu logiciel, moins d'une image par seconde. Aucune mesure de temps n'a de sens
  ici, et les « cher » du tableau sont des estimations.
- **Le rendu en qualité haute.** Il a été compté, pas regardé : toutes les captures sont en qualité
  basse. Le grain carré visible sur la rivière peut venir de là.
- **Le vrai mouvement.** Les effets ont été vus par images fixes, le temps avancé pas à pas.
- **Le toucher réel.** Aucun téléphone, aucun essai à deux doigts : des gestes de souris simulés.
- **Le son**, jamais écouté, et les effets de la liste « jamais vus » en fin de section 4.
- **Le portage.** Le temps de parcours comme remplaçant de la flow map n'a pas été construit.

## 8. Questions pour OshOEz

1. **La référence est semi-réaliste : garde-t-on les facettes ?** Recommandation : oui. On lui prend
   le mouvement, l'eau et le toucher ; ses matières iront au mode bêta semi-réaliste.
2. **Que fait le doigt sur un arbre ?** Le plier sur place, comme la référence, le déplacer
   vraiment, ou les deux ? Recommandation : les deux. Un geste rapide le plie, un appui maintenu le
   soulève. Cela coûte un appui d'une demi-seconde à apprendre au joueur.
3. **Peut-on pousser et presser les nuages, alors que la météo est réelle ?** Recommandation : oui,
   comme un jeu. L'averse dure quelques secondes, sans effet sur l'abeille, puis le vrai ciel revient.
4. **Les oiseaux accompagnent-ils l'abeille ?** Recommandation : par moments. Un petit groupe la
   rejoint, vole avec elle, puis va se poser ; une présence constante lasserait.
5. **Les dix captures peuvent-elles entrer dans le dépôt public ?** Recommandation : non, la licence
   est inconnue et le lien suffit. Elles restent alors hors de Git, ou sont supprimées.
