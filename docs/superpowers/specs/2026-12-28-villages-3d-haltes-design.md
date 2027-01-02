# Les villages 3D aux haltes d'une ligne, Lyon en premier : conception (2026-12-28, révisée le 29)

**État : révisée.** OshOEz a tranché : le village colle à la photo, il n'est pas déformé pour coller au jeu, et une halte peut bouger pour trouver un vrai lieu qui lui ressemble. Tout le reste ici est un **choix de l'agent**,
qu'on peut défaire. Aucune question n'est ouverte. Les étapes 1 et 2 du travail sont faites (b3fe88f, 0e54377).

Mesures : vrais carreaux et fonctions du moteur ; vues et budgets : essai jetable, tiré de `ffe8d2b`. Le code de l'essai est gardé hors de git, sur la machine d'OshOEz : `fabrique/bruts/essai-lyon/` ; ses images :
`fabrique/bruts/captures/essai-lyon/`. Fiche et plan mesuré de la photo : [01-confluence](../../villages/01-confluence.md). Lieux des autres villages : [lieux.md](../../villages/lieux.md).

**Le fond de Lyon est le vrai (OshOEz, 2026-12-29).** On garde le Rhône à sa vraie largeur, 150 à 170 m, la vraie rive d'en face et la ville à l'horizon. On n'enlève que les bâtiments au pied du village. Cela remplace, partout dans ce
document, le lit élargi jusqu'à 1 250 m, l'île boisée et les bois inventés à la place de la ville ; les mesures de l'essai (sections 4 et 5) sont à refaire sans eux.

## 1. Ce que voit le joueur à Lyon
| | Avant | Après |
|---|---|---|
| Le lieu | La place Bellecour, une pelouse vide | La rive gauche du Rhône, 625 m plus au sud-est : le fleuve à droite et derrière, comme sur la photo |
| Descente (30 m) | Rien sous la cabine | Les toits, la place, le sentier, les arches au ras de l'eau. La vue passe par la hauteur et le côté de la photo |
| Assise à sa table | Un mur de planches, trois maisons-ruches | Le village entier : les maisons du passage, l'auberge, la tour, la maison de droite sur son rocher, puis l'eau. La tour en bois est au bord droit de l'image |
| Vue tournée | La ville | À droite, le fleuve et sa rive boisée ; à gauche, un pré, puis des arbres |
| Chalet | Mur et toit violet | **Partent.** Restent le plancher, la chaise, la table, la tasse et le garde-corps. Elle boit donc son café sous la pluie |
| Maisons-ruches, emblème « passage » | Trois maisons | **Partent** : onze maisons, l'auberge, la tour et trois passages les remplacent |
| Habitante qui balaie | Sur le plancher d'une ruche | Au sol, entre la terrasse et la place |

## 2. Le lieu de Lyon : la rive gauche du Rhône
**La photo exige** : 1. un fleuve large à droite et derrière ; 2. un village 5 à 6 m au-dessus de l'eau, sur un promontoire rocheux ; 3. aucune ville au pied ; 4. des collines basses au fond.

« Accord » : part des points d'eau et de terre du fond de la photo que l'on retrouve sur les vrais carreaux, dans la pose qu'une halte impose (section 3).

| Lieu | Accord (eau, terre) | Ce qui casse |
|---|---|---|
| Aujourd'hui, place Bellecour (842 395 ; 6 519 229), km 0 | 51 % (6, 96) | Rien, mais tout le fleuve est à inventer : l'eau est à 290 m, avec 31 bâtiments dans 100 m |
| **Rive gauche du Rhône (842 850 ; 6 518 800), km 0** | **85 % (82, 88)** | **Les 5 premiers km du tracé** |
| Port Édouard-Herriot, km 5,4 | 66 % (87, 45) | Le départ, l'écart avec Vienne, les abeilles nées à 0 |
| Km 3,75, puis km 8,1 | 72 %, 72 % | Idem |
| Vienne, km 25 | 50 % (0, 100) | L'écart est déjà au maximum ; la voie est 85 m au-dessus du Rhône, sans vue sur l'eau |
| 4 km après Sarras, km 67,1 | 92 % (95, 89) | Le plus ressemblant, mais ce n'est plus Lyon : Sarras et Tain seraient à refaire |

**Retenu, au format de `lieux.md`** : 01 Confluence, rive gauche du Rhône (842 846 ; 6 518 767), carreau `842_6518`, `lyon-valensole` km 0, voie à 25 m, façade 21°, regard 201°, ressemblance **forte**. Dénivelé 5,2 m dans 17 m et
6,5 m dans 45 m. Eau à 16 m, 5,6 m sous la place, 150 à 170 m de large ici. Trois bâtiments dans 45 m, dont un sous le village. À modeler d'abord : le promontoire, un Rhône plus large derrière, l'autre rive.

- **Fait le 2026-12-29, 59 m plus au sud sur le même quai** : (842 820 ; 6 518 713), regard 201°, choix de l'agent ; puis (842 829 ; 6 518 697) le 2027-01-01, avec le facteur 1,7 décidé par OshOEz. À la place ci-dessus, un immeuble de 20 m était dans la place de la gare. Voir [lieux.md](../../villages/lieux.md), « Fait ».
- **Effet sur les écarts : aucun.** Lyon reste au km 0, donc Vienne garde 25 km et la liste de `lieux.md` ne change pas : 15 à 25 km partout.
- **Comment** : les 50 premiers points de `ligne.json` deviennent une courbe de même longueur, qui rejoint l'ancien tracé au km 5 (pas de 99,92 à 100,06 m, 3,5° par 100 m au plus, 741 m d'écart au plus). Ne changent ni les
  distances, ni `villages.json`, ni l'énergie, ni le serveur ; une abeille en route avant le km 5 est seulement décalée de côté.
- **Cette recette ne vaut que pour un bout de ligne.** Entre deux points fixes, écarter la voie l'allonge : les lieux 02, 03 et 04 garderont ce coût.
- **À refaire par la fabrique, avec les autres déplacements** : `trace.json`, le nœud « lyon » de `noeuds.json`, `ligne.json`, `carreaux.json` (trois carreaux partent, aucun n'arrive), `lieux.json`, `emplacements.json`, les tables
  d'`outils/auberges.mjs`.

## 3. La voie, la gare, l'engin et la table
**Sa chaise est là où la photo est prise.** La vue au repos est au point (1,3 ; 29,5) du plan, celui de l'appareil. La voie fait 34° avec l'axe de la photo : c'est ce qui met la tour en bois juste hors du cadre, à droite.

- Dans les axes du village (droite ; devant) : chaise (1,8 ; 24,5), engin (7,9 ; 19), habitante (4,2 ; 14,8). La première maison est à 15 m de la chaise, la première arche à 12 m de l'engin.
- **Ce qui diffère** : assise, son œil est à 3,7 m au-dessus de la place, contre 9,2 m sur la photo. Une terrasse plus haute la mettrait au-dessus d'un vide que la photo n'a pas. C'est la descente qui montre la photo.
- La gare et la voie sont à 30 m de haut, derrière la vue. L'engin reste en bois : habillé de pierre, il cacherait la descente.
- `sites.json` ne change pas pour Lyon si `land` met le sol sous la terrasse et l'engin à l'altitude qu'il attend (167,7 m). `outils/villages.mjs --controle` doit donc lire le carreau remodelé, par `landed`.

**Assise, elle a son village en face, à toutes les haltes modelées (OshOEz, 2026-12-29).** Lyon l'obtient par la place de sa chaise ; ailleurs, la voie ne passe pas dans l'axe de la photo. Un seul mécanisme, sans cas par village (le comment : choix de l'agent) :

- **La règle** : `outils/villages.mjs` écrit `faces` dans `sites.json`, `[tour, inclinaison]` en degrés, pour toute halte qui a un village dans `decor.json`. Le tour met le milieu des bâtiments à côté d'elle (`aimAt`), dans les limites de `turn` ; sous 6°, il est nul : le village est déjà en face, et tourner n'ôterait que ce qui est à côté.
  Si la tour sort alors du champ d'un téléphone droit, la vue tourne encore, degré par degré, jusqu'à ce qu'elle y entre (Les Trois Restanques, choix de l'agent).
  L'inclinaison descend juste assez pour que le plus haut toit tienne sous le bord de l'image ; jamais plus bas que son propre œil, comme pour le joueur.
- **Ce qui tourne** : la vue seule. Ni la gare, ni la voie, ni sa chaise, ni sa table. Les sorties et les retours ne changent pas : à la fin de la sortie, la vue glisse du cadrage habituel jusqu'au village.
- **Le joueur** tourne toujours la vue ; le bouton de recentrage ramène au village. Devant son miroir, la vue habituelle. Sous le bulletin de l'auberge, le tour reste mais pas l'inclinaison : son visage passerait derrière le bandeau sur les petits écrans.
- **Aujourd'hui** : Lyon `[0, −10]`, Montélimar `[42, −4]`, Coteaux `[15, −15]`, Comtat `[88, −6]`, Durance `[−6, −14]`. Les onze autres haltes n'ont pas de `faces` : rien n'y change. À Lyon, la vue descend seulement : sur un téléphone, la tour, coupée avant, se voit en entier, et le Rhône reste à droite.
- **Après avoir déplacé une pièce** d'un village de halte : `node outils/villages.mjs <ligne>`. Un essai refuse un `sites.json` en retard, et un village hors du champ au repos.

## 4. Le terrain modelé
**Construit** (étape 1, 2026-12-29) : les chiffres de cette section sont ceux du code, sauf « essai ». **On étend `land`, écrit pour Valensole (ebc8e1e), sans second mécanisme.** Valensole ne change pas d'un octet : sans les clés neuves, tout se passe comme aujourd'hui.

```ts
land?: { z: number; line: Spot[]; crops: […];                                          // z : l'altitude du 0 du plan ; line : ce qui est vidé
  drained?: true;                                                                       // l'eau vraie part aussi de `line`
  levels?: { up: number; line: Spot[]; fade: number; crags?: number }                   // un étage : plat dans son contour, creux permis
         | { way: [droite, devant, haut][]; size: number; fade: number }[];             // un sentier ou une rampe
  water?: { up: number; line: Spot[]; dry?: Spot[][]; shore?: Spot[] }[];               // une eau plate, sa hauteur, ses îles et sa rive
  conifers?: true;                                                                      // tous les arbres du carreau sont des sapins
  woods?: { line: Spot[]; height: number; trees: number }[];                            // les bois du fond
  moor?: Spot[];                                                                        // un contour où le relief nu est une lande, sur tous les carreaux qu'il couvre
  cleared?: Spot[][] }                                                                  // des contours sans creux où seuls les vrais bois partent
```

| Besoin | Ce que fait le mécanisme |
|---|---|
| **Étages** | Avec `levels`, `z` n'aplanit plus tout `line` : chaque étage pose sa hauteur, **le dernier de la liste gagne**. On écrit donc du plus large au plus précis : le versant, la butte, les bancs, les terrasses |
| **Raccord, falaise** | `fade` : les mètres où l'étage rejoint ce qui est déjà là. 0,3 fait une falaise, 2 un talus, 25 une colline. Linéaire sous 6 m, `smoothstep` au-delà |
| **Falaise en blocs** | **`crags`** : le bord de l'étage est fait de blocs verticaux (Voronoi cells), chacun avancé ou reculé de tant de mètres au plus, avec des fentes entre eux (Les Terrasses du Parfum, choix de l'agent) |
| **Eau** | Le lit est un étage plus bas ; `water` pose au-dessus une eau plate, à sa propre hauteur `up`, un mètre au moins au-dessus du lit. **Changé** : posée 0,2 m au-dessus du sol, elle aurait grimpé les berges. Une île sort de l'eau d'elle-même ; `dry` la découpe en plus. L'eau vraie reste ; pour la rejoindre, donner sa hauteur. **`drained: true`** retire de `line` les ruisseaux et les plans d'eau réels, coupés au bord : pour un ruisseau que la photo ne montre pas |
| **Voisins** | Dans `line`, les bâtiments, arbres, haies, bois et champs sont retirés, les routes coupées au bord, comme aujourd'hui |
| **Vue ouverte** | **`cleared`** : loin de `line` aussi, les vrais bois partent de ces contours, et eux seuls : le vrai fleuve se voit alors depuis le coteau (Les Trois Restanques, choix de l'agent) |
| **Lande** | **`moor`** : dans ce contour, le relief nu prend les couleurs de la palette du style (`verge`, `leaf`, `grass`, `rock`) au lieu de celles du pays, sur le carreau du village et sur ses voisins ; le sol fin aussi, d'où aucune couture (La Couronne de Basalte, choix de l'agent) |
| **Sapins** | **`conifers: true`** : les bois du village, les vrais bois de son carreau et ses arbres isolés prennent la forme `fir`, au même endroit et en même nombre (Le Départ des Cimes, choix de l'agent) |
| **Rive** | **`shore`** : le long de cette ligne, l'eau est claire puis devient profonde en 7 m ; elle est alors découpée en carrés de 3,5 m, qui portent la profondeur (choix de l'agent) |
| **Sol fin** | Le relief IGN a un point tous les 5 ou 10 m. À moins de 46 m du 0 du plan, un maillage à part (`soil`) a un point tous les 0,5 m, réuni en carrés de 1, 2 ou 4 m là où c'est plat à 8 cm près (quadtree). Chaque carré est coupé aux coins de ses voisins plus petits : aucune fente. Le carreau descend dessous par blocs de 20 m, 0,5 m sous le point le plus bas : il ne perce ni de près, ni au loin. Autour, le sol fin reprend les carrés du carreau. **À plus de 66 m du bord du carreau** : plus près, le sol fin s'arrête de ce côté |
| **Loin** | Au-delà de 46 m, les étages à long `fade` agissent sur le relief du carreau : un coteau, un vallon, une île. Le relief lointain, hors des carreaux chargés, ne change pas |
| **Roche** | Le sol fin passe de l'herbe à la roche dès 60 % de pente (choix de l'agent). Chaque sommet porte sa **distance à la roche** (distance field, par chamfer transform), une normale lissée et la part de ciel qu'il voit (ambient occlusion cuite) : le bord suit cette distance, brouillée par un bruit, et non plus les carrés. La matière est une texture calculée, sans fichier : blocs de 3 × 2 m, fissures et trous (Voronoï, normal mapping), lue de trois côtés (triplanar mapping) à deux échelles, en bancs horizontaux (stratification). **Sa couleur est dans la palette du style**, pas dans `land` : `rock: ['#b98f62', '#fff2da']`, le creux puis la face ; sans elle, un calcaire pâle. La nuit, elle s'éteint, sauf près des lampes. La terre des cours et des chemins s'amincit là où le sol tombe : elle ne coule plus sur les parois. Au-delà de 46 m, le relief garde ses couleurs d'aujourd'hui |
| **Hauteur des pièces** | `up` compte **depuis `z`**, pas depuis le sol : c'est ce que rend `plan.mjs`, et Valensole donne le même résultat. Sans `up`, la pièce est posée sur le sol fin |
| **Éléments de sol** | `Item.up`, même sens : un mur de soutènement, une cour, un arbre se posent à `z + up`. Un point de `line` peut porter sa hauteur, pour une volée |

`landed` rend le carreau remodelé, `groundOf` le sol fin. Le worker, le budget et `outils/villages.mjs` passent par ces deux fonctions. La scène ne calcule plus le sol : elle envoie la boîte de chaque modèle au worker, qui rend les places des pièces et l'habillage. La page d'essai compte sa hauteur depuis `z`.

**Ce que coûte chaque forme**, en triangles, seule sur un sol plat sauf mention. Environ 1 000 sont le tour, compté une fois par village : deux formes voisines coûtent moins que leur somme. Une forme n'ajoute aucun appel : tout le sol fin d'un village en fait un seul, sans ombre portée.

| Forme | Triangles |
|---|---|
| Terrasse de 30 × 10 m, haute de 0,5 ou de 1,2 m | 1 900 |
| Falaise de 6 m autour d'un plateau de 30 × 10 m ; la même en talus de 2 m | 2 000 ; 3 100 |
| Butte de 6 m, fondue sur 25 m | 1 700 |
| Sentier en pente, 20 m de long | 1 300 |
| Plateau de 30 × 30 m taillé dans un versant de 20 %, `fade` de 0,3, 3, 8 ou 15 m | 3 000 ; 3 800 ; 2 800 ; 2 200. Un long fondu ne coûte plus rien : l'essai montait à 19 400 |
| Eau posée (Lyon, 1,2 km de fleuve) | quelques dizaines : elle est plate (1 300 dans l'essai) |
| Un arbre des bois du fond, ombres comprises, dans la pire vue | 15 |
| Un bâtiment retiré | rend des triangles : à Lyon, 467 bâtiments sur 1 116 restent |

**Les genres d'habillage communs aux villages à étages** (dans `build/dressing.ts`, choix de l'agent), comptés dans les blocs des fiches 01, 02, 03, 05, 08 et 10 :

| Genre | Ce que dit l'élément | Triangles |
|---|---|---|
| `rock` | `spots` : un rocher par point, de la hauteur dite ; ou `line` et `size` : une file. Il est dans le maillage du sol fin : même matière que la falaise, aucun appel de plus, pas d'ombre portée | 19 sous 0,65 m ; 67 jusqu'à 1,8 m ; 144 au-delà |
| `stairs`, `litStairs` | `line` : **toute la volée, du pied à la tête**, chaque point avec sa hauteur ; `size` : la largeur, 1,6 m par défaut. Marches de 0,2 m. `litStairs` pose une lampe toutes les quatre marches | 20 par marche ; 4 par lampe |
| `vineyard` | `line` : un rang ; `size` : la hauteur d'un cep. Un cep tous les 0,75 à 1,1 m, tronc nu et feuilles qui retombent. Les piquets d'une vigne palissée sont des `post` | 22 par cep |
| `wall` de 1,4 m et plus | pierres deux fois plus grosses et plus épaisses : un mur de soutènement, à rangs de 0,36 m ; ni bande sombre à son pied ni cœur sombre : la roche de la terrasse est derrière | 10 par pierre |
| `wall` de 1,4 m et plus, style avec `rubble` | les mêmes murs en petits moellons, larges de `rubble` mètres : dessinés sur les faces, seul le couronnement est en vraies pierres | 45 par mètre environ |
| `heath` | `line` : un contour. La lande sèche d'un village à niveaux, peinte sur son sol fin : elle tient sur les pentes jusqu'à la roche, là où `undergrowth` s'efface | aucun |
| `lantern` | `spots` : une lanterne sur son pied, de la hauteur dite, allumée la nuit | 74 |
| `tree` | un arbre à feuilles, seul | 148 |
| `post` | un piquet de bois | 18 |
| `crate` | une caisse à claire-voie, de la largeur dite | 130 |
| `silverOlive` | un olivier bas et argenté, sa couronne presque au ras du sol | 210 |
| `goldenBush`, `goldenTree` | un buisson, ou un arbre rond, doré comme un genêt | 77 ; 240 |
| `tuft` | une touffe d'herbe sèche | 12 |
| `scrub`, `hay` | une broussaille à tiges écartées, dans les verts du style ; une touffe d'herbe jaune | 30 à 48 ; 10 |
| `ropeway`, `mast` | `line` : un câble qui pend entre deux points, `rows` lanternes ; `spots` : des mâts à feu rouge, de la hauteur dite | 520 pour onze lanternes ; 70 |
| `rampart`, `garrigue`, `brush`, `carob` | rempart de brique et ses contreforts ; buissons de garrigue, un par point ou semés sur une pente ; arbre des jardins : voir la fiche 18 | 45 par mètre ; 65 à 190 ; 12 par buisson ; 280 |
| `gleam` avec `rows` | chaque reflet de lampe brisé en `rows` traînées inégales | 2 par traînée |
| `ledge` | `line` et `size` : une file de longs rochers bas, qui se touchent | selon la longueur |
| `paving` | avec `size` : des dalles le long de `line`, sur un lit de la couleur `track` ; sans `size` : dans le contour | selon la surface |
| `meadow` | un contour, `size` la hauteur : paille, feuilles grises, petits buissons, quelques fleurs pâles | selon la surface |
| `crag` | `line` : la crête d'une falaise, chaque point avec la hauteur de son sommet ; `size` : la largeur d'un pilier. Des piliers de calcaire côte à côte, dans le maillage du sol fin, de l'herbe ou un fourré sur certains | 80 par pilier |
| `vines` | `line` : un contour ; `size` : l'écart entre les rangs ; `rows` : leur sens. Une vigne vue de loin, sans tronc ni ombre portée ; de près, `vineyard` | 4 par tronçon |
| `dyke` | comme `wall`, en blocs de 0,95 m : un long muret que l'on ne voit que de loin | 10 par bloc |
| `copse` | `spots` : des fourrés de toute hauteur, sans ombre portée | 42 |
| `roses` | `spots` : un buisson bas et ses fleurs roses | 90 environ |
| `bed`, `meadow`, style avec `bloom` | les mêmes contours en lande : bruyère entre les deux tons de `bloom`, herbe verte et dorée, touffes plus fines et plus serrées | 6 par touffe |
| `masonry`, style avec `blocks` | le même mur, en assises de `blocks` mètres de haut au lieu de 0,3 | 2 par pierre |
| `scree` | `line` : un contour dont les points disent la hauteur ; `size` : la largeur des plus gros. Un éboulis vu de loin, sur un carreau voisin au besoin | 49 par bloc |
| `moonpath` | `line` : du fond au bord de l'eau ; `size` : la largeur ; `rows` : le nombre de tirets ; `up` : la hauteur de l'eau | 2 par tiret |

La palette d'une fiche de style accepte `grass` : la teinte du sol fin sous le village, fondue vers la vraie herbe entre 30 et 44 m (**vertex colour blending**).

**Les quatre villages, avec le même outil.** Calculé sur leurs vrais carreaux, avec les étages de leurs plans ; Lyon a été dessiné dans l'essai, la Durance dans le vrai moteur. Le carreau ne perce nulle part le sol fin.

| Village | Ce qui le demande | Sol fin | À savoir |
|---|---|---|---|
| Lyon | Lit élargi jusqu'à 1 250 m, place à 0, sentier de 0 à −3,6, creux à −1,1, île boisée | 7 600 | Ville retirée du champ de la photo, bois à la place |
| Coteaux | Sept niveaux de −2,6 à 6, la cour à 6,5 ; le fleuve | 8 100 | **Le lieu retenu est à 20 m du bord sud de son carreau : à éloigner d'au moins 46 m**, ou le sol fin y est coupé (le compte est fait 50 m plus au nord). Niveaux 6 et 7 (11 à 18 m) et crête : pas encore comptés. Rhône à 760 m : le rapprocher de 550 m est un lit de plus |
| Montélimar | Cour à 0, four à −0,5, garrigue à −0,9 ; coteau à +10, vallon à −30, talus de lavande sous la vue | 4 800 | Le coteau et le vallon se font sur le carreau. Le talus est une rampe (`way`) large de 28 m |
| Durance | Treize étages de 0 à 16,1 m, crête à 21,5, fleuve à −44 | 17 900 | Une maison creusée se pose à son `up` et s'enfonce dans la paroi : son modèle a déjà la roche derrière lui |

- **Un point tous les 1 m ne suffit pas** : les terrasses de 2 m de la Durance n'étaient plates qu'à moitié. À 0,5 m, elles le sont aux deux tiers ou plus ; le reste est le bord, que leurs murs cachent. Calcul : 0,01 à 0,08 s sur un ordinateur, hors de la scène.
- **Les plans ne donnent que le bord visible de chaque étage.** Entre ces bandes, le vrai versant réapparaît, 8 à 20 m plus bas à la Durance. L'Architecte doit fermer les contours sous les bâtiments, et ajouter deux ou trois larges étages dessous.
- **Un étage n'a qu'une hauteur.** La crête de la Durance va de 20,5 à 23 m, sue à 3 m près : un seul étage à 21,5 suffit. Un sol qui penche se fait avec `way`.

**Valensole n'a plus que 1 720 triangles** (448 280, mesuré par son constructeur) : sans `levels`, elle ne paie rien, et elle ne peut pas en recevoir sans alléger autre chose. Chaque village compte donc son sol fin avant son habillage.

**Pas couvert, et pas construit** : surplombs et vraies grottes, villages sur un toit, sur l'eau ou suspendus, mer à l'horizon, sommets enneigés.

## 5. Le budget à Lyon
Triangles et appels, au pire. Limites : 450 000 et 150. L'habillage est celui du plan, sans la prairie.

| Vue | Avant | Essai |
|---|---|---|
| Descente et remontée | 246 507 et 96 | 317 773 et 104 |
| Assise, vue tournée | 269 688 et 100 | 340 562 et 107 |
| En vol, km 0 à 3 | 287 097 et 121 | 331 314 et 116 |
| En vol, vue tournée de tous côtés, km 0 à 3 avant, 0 à 1 dans l'essai | 354 781 et 137 | **413 911 et 126** |

Il reste **36 000 triangles** au pire endroit, le km 0,44. Deux plafonds : **1 900 arbres** dans les bois inventés (avec 7 500, le budget est dépassé au km 0,44), et 14 000 triangles d'habillage en plus, ombres comprises ; le reste est gardé pour les modèles à refaire.
Le sol fin comptait 5 900 triangles dans ces mesures, à 4 cm près ; il en fait 7 600 dans le moteur, soit 1 700 de moins sur ce qui reste.

## 6. Ce qui reste différent de la photo, et pourquoi
1. **Les pièces** : le passage est trois fois trop profond, la maison n'a qu'un modèle, sans dos ni fenêtre de côté. C'est l'étape 3 du skill ; seize pièces ne feront pas illusion avec quatre modèles.
2. **L'avant** : une herbe vive et nue. La prairie en fleurs et les fleurs floues du premier plan ne sont pas faites.
3. **Le fond** : la ville reste à l'horizon à gauche, les collines sont plus basses, l'autre rive est un talus d'herbe. En tournant à gauche depuis la table, des immeubles passent entre les arbres : il faut un rideau serré, pas un bois étalé.
4. **L'engin en bois** au bord droit, quand elle est assise. C'est une des quatre choses du jeu qui restent.

## 7. Le travail qui reste, un commit par étape
1. **Le terrain** (fait) : `levels`, `water`, `woods` et le sol fin dans `build/land.ts`, `up` depuis `z`, `Item.up`. *Contrôle* : l'empreinte de Valensole inchangée ; un essai de `land.test.ts` par besoin de la section 4, dont « le carreau ne perce
   jamais le sol fin », avec les étages de la Durance comme cas ; le sol fin compté par les outils de budget ; `scene/decor.test.ts`.
2. **La ligne** : les 5 premiers km de Lyon, **dans le même passage de fabrique que les autres haltes** de `lieux.md`. *Contrôle* : `commun/referentiel.test.ts`, `commun/villages.test.ts`, `outils/villages.mjs --controle` ; longueur totale et km 5 et suivants inchangés.
3. **La halte, faite** : `modelled` sur une halte qui a un village ; ni ruches, ni emblème, ni chalet ; l'habitante au sol. *Contrôle* : `village`, `neighbours`, `terrace`, `station`, et tous les essais d'`acts`.
   Choix de l'agent : l'habitante est au sol sous la première ruche de `sites.json` ; le mât garde ses magasins de miel, les pilotis leur barque et leur plongeoir, la péniche sa coque ; les toits perdent leur linge, accroché à une ruche.
   Deux limites : au-dessus de l'eau (pilotis, péniche), « au sol » est la surface de l'eau ; dans les airs, les câbles du plancher pendaient de l'auvent et ne tiennent plus à rien. Un village 3D demande là un autre genre de halte.
4. **Lyon** : `decor.json` (place, `land`, pièces, habillage), la fiche de style `confluence`, les genres `lantern` et `rock`. *Contrôle* : un essai neuf « rien de haut à moins de 6,5 m de sa chaise » ; la vue au cadrage `1.3,29.5,9.2,2.5,15.3` contre la photo ;
   `outils/capture-animations.mjs --village lyon`, jour et nuit, ordinateur et téléphone.
5. **Les modèles qui manquent, la prairie, le fond** (section 6), puis comparer encore. *Contrôle* : `acts/budget.test.ts`, `outils/budget.mjs`, `outils/budget-tour.mjs`, `outils/check.mjs` ; relecture par un agent neuf.

Les étapes 1 et 3 ne dépendent de rien. L'étape 2 attend les autres haltes ; l'étape 4 attend les trois.

**Essais à adapter**, vus en les passant dans l'essai : « no building meets another » (les murs du passage se touchent, 0,3 m de recouvrement permis) ; « nothing stands on the floor of the emblem » et « she stands on the floor of the first home » (plus de ruche à
Lyon) ; « what the count adds » (la terrasse perd son chalet) ; « its buildings stand in their circle » et « she comes down in the yard » (écrits pour une arrivée). Dix autres échouent sur le tracé refait à la main : la fabrique doit les rendre verts.

## 8. Ce qui n'est pas vérifié
- **La ligne** : l'altitude de vol des 5 premiers km est approchée dans l'essai ; ni la fabrique ni le contrôle des haltes n'ont tourné sur le nouveau tracé.
- **`Item.up` et les volées** : vus sur une clôture, un muret, un chemin et les escaliers (`stairs`) de la Durance et des Coteaux, à l'essai.
- **Coteaux, Montélimar** : relief calculé, jamais dessiné dans le jeu ; pour la Durance aussi, les contours qui manquent sont posés par l'agent, et le budget entier de ces villages n'est pas compté.
- **Le sol fin** : aucune fente, ni au calcul (chaque arête a ses deux triangles) ni sur les images de près et à 600 m. Le coût de la matière de la roche par image n'est pas mesuré. Sous un bois ou près d'un ruisseau, il n'a pas leur teinte.
- **La tour de la Durance** et tout ce qui est à plus de 46 m du 0 du plan se posent sur le relief du carreau, à 5 ou 10 m près : leur donner un `up`.
- La pluie et la neige ; WebGPU ; un vrai téléphone, où le calcul du sol sera plus long.
- Le budget avec les futurs modèles et la prairie. À part Lyon, `budget-tour.mjs` dépasse déjà un peu sur `lille-amiens` et `paris-sens` : mesuré dans l'essai, sans lien avec ce village.
