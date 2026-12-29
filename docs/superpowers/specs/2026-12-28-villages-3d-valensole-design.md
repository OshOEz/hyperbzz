# Les villages en 3D, premier village : Le Moulin des Lavandes, à Valensole — conception (2026-12-28)

**État : approuvé par OshOEz le 2026-12-28 (section 12). Réglage choisi le même jour : géométrie `latest`, texture `meshy-7`, 30 crédits la pièce (section 12).** Ce qui est entre guillemets et attribué à OshOEz vient de lui ; tout le
reste est un **choix de l'agent**, à corriger au besoin. Les mesures viennent de scripts hors du dépôt, sur les vrais carreaux, avec les fonctions du moteur, à
`a355415`.

## 1. Pourquoi

Les villages en ligne sont faits de boîtes. OshOEz, le 2026-12-28 : « On va passer sur la 3D en donnant un style photo-réaliste comme le reste des paysages. » Il
fournit vingt villages dessinés, un par région, chacun en quatre pièces de jour et de nuit, à passer en 3D par Meshy, « de manière répliquable », « village par
village », en commençant par celui des lavandes. Il veut être « économe au niveau des tokens », mais « il faut faire les choses bien ».

Sur Valensole : « Valensole est en fait le village d'arrivée et non un village étape. On commence par là. »

## 2. Buts, hors du sujet, à éviter

**Buts**

1. En sortant du tube, on voit un moulin au bord de la lavande, et on a envie d'y voler.
2. De près, de jour et de nuit, on reconnaît la fiche « Le Moulin des Lavandes ».
3. La recette sert aux dix-neuf autres villages : une nouvelle fiche et quatre modèles, pas de nouveau code de rendu.

**Hors du sujet**

- Une auberge jouable, une halte, de l'énergie, le serveur : Valensole reste le Terminus.
- Les seize haltes de la ligne : leur conception vient après, avec ce que ce village aura appris (section 9).
- La position variable des bâtiments : « quand on aura du temps et des tokens » (OshOEz).
- Les habitantes, les gags.
- Le reste du paysage : ses arbres restent à facettes. L'écart de style se jugera sur les images (section 8).

**À éviter**

- Toucher à une vraie parcelle : le village est inventé, le paysage autour est le vrai.
- Une image au-dessus du budget (450 000 triangles, 150 appels de dessin).
- Un second moteur de rendu pour les villages : même neige, mêmes ombres de nuages, même nuit que le reste.

## 3. Ce que montrent les archives

Vingt archives : une fiche PDF, deux ambiances (1 536 × 864), quatre pièces de jour et les mêmes de nuit (1 024 × 1 024, fond gris uni). Les originaux restent hors
du dépôt : ils sont lourds et ne servent qu'à fabriquer.

| Constat | Ce qu'on en fait |
|---|---|
| Une seule vue par pièce, de trois quarts | Meshy invente l'arrière. On le regarde sur la première pièce avant de lancer les autres |
| Les halos de nuit sont approximatifs : un en plein mur du moulin, un au milieu d'une porte | Ils disent quelles ouvertures s'allument. Les lampes sont placées à la main, dans la fiche |
| Quatre auberges sont coupées à droite : volcan (16), Alpes (17), Occitanie (18), Corse (20) | À refaire avant leur 3D. Sans effet ici |
| Seuls les styles 01 à 06 ont une route en ligne | Ils passent avant les quatorze autres |

Les quatre pièces de Valensole : **Auberge du Plateau**, **Tour-Moulin**, **Maison des Moissons**, **Séchoir à Lavande**. Aucune n'est coupée.

## 4. Le lieu

> **Remplacé le 2026-12-29** : le centre est (936 729 ; 6 310 156), au bord ouest du plateau, et la ligne finit à 445 m de là. Raisons dans [lieux.md](../../villages/lieux.md), « Fait ».

**Centre : (939 378 ; 6 308 808)** en Lambert-93, au bord nord du champ de lavande le plus proche du bout de la ligne.

| Mesure, dans un cercle de 17 m de rayon | Valeur |
|---|---|
| Dénivelé | 0,6 m |
| Cultures dessinées en rangs, arbres, bâtiments recouverts | aucun |
| Lavande, entre 20 et 70 m autour | 34 % |
| Distance de la sortie du tube | 367 m, soit 41 s de vol à 9 m/s |
| Vu depuis la sortie | le moulin, oui : son haut passe 8 m au-dessus de tout obstacle. Le pied des murs, non |

**Le cap de départ change** : le vol libre part aujourd'hui à 212,5°, vers le milieu du champ de lavande ; le village est à 225,2°. Sur un téléphone droit, il serait au bord
droit de la première image. `fabrique/make.py` donnera le cap du village quand la ligne en a un, et `plateau.json` portera 225,2.

**Ce que l'arrivée ne montre pas** : l'écran « Elle est arrivée » reste sur la vue tunnel, et la vue paysage y regarde vers l'est. Le village paraît quand on touche
« Sortir du tube ».

## 5. Le village

Les places sont en mètres depuis le centre, dans les axes du village : `droite` et `devant`, l'avant tourné vers la sortie du tube (43° depuis le nord de la grille).
Elles suivent l'image d'ambiance ; le constructeur les ajuste à l'image, sans sortir du cercle de 17 m.

| Pièce | Nombre | Taille (largeur × profondeur × hauteur) | Place | Tournée |
|---|---|---|---|---|
| Auberge du Plateau | 1 | 12 × 7 × 5 m | (−2 ; −5) | 0° |
| Tour-Moulin | 1 | 5 m de diamètre au pied, 15 m au faîte | (8 ; −9) | 0° |
| Maison des Moissons | 2 | 4,5 × 4 × 3,6 m | (−10 ; 6) et (12 ; −1) | 25° et −30° |
| Séchoir à Lavande | 1 | 6 × 3,5 × 3,6 m | (8 ; 8) | −20° |

- **L'échelle est celle des abeilles** : elle mesure environ 1 m, une porte 1,9 m. Les vraies maisons, à plus de 90 m, sont plus grandes. Une pièce se règle par sa
  hauteur ; ses autres dimensions suivent le modèle.
- **Le sol** : chaque pièce est posée au point le plus bas sous son emprise, donc enterrée de 0,3 m au plus. Une cour de terre claire couvre le centre, posée sur le relief.
- **La cour reste ouverte** : elle peut y descendre et regarder les portes. La grille des hauteurs a un point tous les 4 m, et le pilote monte avant l'obstacle : un essai fait
  voler l'abeille jusqu'au milieu de la cour, à moins de 4 m du sol. S'il échoue, on écarte les pièces avant de toucher à la grille.
- **Le décor autour** : quatre massifs de lavande et six amandiers, avec les formes déjà dans le moteur (`row` et `fruit`). Aucun modèle de plus.

### Ce qui bouge

Les ailes du moulin tournent : un tour en 12 s par vent moyen, plus lent ou plus vite selon `U.windForce`, jamais arrêtées. Avec « moins de mouvement », elles sont
immobiles.

### La nuit

Chaque pièce porte une liste de lampes : un point et un rayon, en mètres, dans ses axes. La surface proche d'une lampe émet une lumière chaude (`#ffb347`, celle des
fenêtres du jeu), multipliée par `U.night`. Technique : **emissive falloff**, un émissif calculé dans le matériau d'après la distance à des points fixes. Ni lumière
dynamique, ni texture de plus, ni bloom.

| Pièce | Lampes |
|---|---|
| Auberge | Les deux volets et la porte ronde |
| Moulin | La porte et la plateforme |
| Maison | La porte et la fenêtre |
| Séchoir | Les trois baies |
| Cour | Huit lampes basses le long du chemin |

Huit lampes au plus par matériau.

## 6. Les façons de faire

| | Ce que c'est | Ce que cela coûte |
|---|---|---|
| **A. Quatre pièces séparées, placées par des données** (retenu) | Quatre modèles Meshy, et un fichier qui dit où ils sont | 5 appels de dessin par village, 10 avec les ombres. Se répète, se déplace, et le moulin tourne |
| B. Le village entier en un modèle | L'image d'ambiance donnée à Meshy | Moins de crédits, mais une seule texture pour tout : flou de près. Rien ne bouge, rien ne se déplace, le relief est figé |
| C. Des bâtiments écrits en code | Les murs et les toits du moteur, avec ses surfaces calculées | Aucun crédit, mais un dessin par région à écrire, loin des images fournies |

A est le plan présenté à OshOEz le 2026-12-28, avant son « On commence par là ».

## 7. Ce qu'il faut construire

### La chaîne d'une pièce

1. Envoyer l'image de jour à Meshy ; télécharger le GLB brut dans un dossier que git ignore.
2. L'alléger par un petit script neuf, qui appelle `bake` de `explorations/e6-atelier/cuisson.mjs` (simplification, nouvelles UV, texture baking) avec la limite de la pièce,
   puis écrit le GLB : WebP de 1 024 px, normal map gardée, marqueurs d'IA gardés. **Ne pas lancer `alleger.mjs`** : il vise 8 000 triangles pour tout, retire la normal map sous
   10 000, et efface les modèles suivis par git dont le brut n'est pas là.
3. Le ranger dans `moteur/public/modeles/`, avec sa ligne dans `SOURCES.md` : image fournie par OshOEz, faite avec une IA ; 3D générée avec Meshy, puis modifiée ;
   CC BY 4.0.

**L'essai de la première pièce** décide du réglage pour les vingt villages. La maison est faite deux fois :

| Réglage | Crédits | Attendu |
|---|---|---|
| Géométrie `latest`, texture `meshy-7`, puis allégée par la cuisson | 30 | Le plus de détail |
| Géométrie `meshy-smart-topology-latest`, texture `meshy-7` | 20 | Des arêtes nettes, peu de triangles dès le départ |

À qualité égale, le second : les vingt villages coûteraient 1 600 crédits au lieu de 2 400. Le solde est de 1 582. OshOEz voit les deux côte à côte et choisit.

**Les ailes du moulin** sont découpées du modèle par le code. Si la coupe laisse un trou ou un moignon visible, deux images sont refaites à partir de la fiche, le fût
seul et les ailes seules (12 crédits l'image), puis passées en 3D.

**Plafond : 200 crédits pour ce village**, reprises comprises. Au-delà, l'agent demande.

### Les limites d'une pièce

| | Triangles au plus | Texture |
|---|---|---|
| Auberge | 8 000 | 1 024 px, couleur et normal map |
| Moulin, ailes comprises | 6 000 | 1 024 px, couleur et normal map |
| Maison | 4 000 | 1 024 px, couleur et normal map |
| Séchoir | 5 000 | 1 024 px, couleur et normal map |

Soit 27 000 triangles avec deux maisons, 54 000 avec les ombres. Avec le décor : **66 000 triangles et 16 appels de dessin au plus**.

**Le village n'est dessiné qu'à moins de 900 m** (le moulin y fait environ 12 px de haut). Plus loin, le paysage prend déjà presque tout le budget : 436 952 triangles à 2,3 km,
vers le village. Mesuré sans lui, en regardant vers lui, zoom et tenue compris, tous les 10° de 150 à 900 m et tous les 30° de 25 à 120 m :

| | Sans le village, au pire | Avec lui, au plus | Limite |
|---|---|---|---|
| Ordinateur | 345 426 triangles et 124 appels | 411 426 et 140 | 450 000 et 150 |
| Téléphone droit | 285 062 et 102 | 351 062 et 118 | 450 000 et 150 |

Le poids visé est de 2 Mo pour les quatre fichiers.

### Les données et le code

- **Où sont les pièces** : un fichier par ligne, `referentiel/lignes/lyon-valensole/decor.json` : le style (`valensole`), le centre, le cap, et pour chaque pièce son nom, sa
  place et son angle. Il dit ce qu'il y a et où, jamais comment le dessiner.
- **La fiche d'un style**, côté moteur : pour chaque pièce, le fichier du modèle, sa hauteur en mètres, l'angle de sa façade, ses lampes, et ce qui tourne. Les autres villages
  ajouteront la leur.
- **Le matériau** est fait dans `scene/materials.ts`, avec les fonctions du paysage : `cloudShadow`, `snowed`, `U.night`. Le brouillard de la scène s'applique seul.
- **Le chargement** : les modèles sont demandés quand elle est à moins de 2 km du village, et compilés avant de paraître, comme les objets du chemin (`find.ts`). Un modèle
  qui manque laisse le paysage sans le village et une ligne dans la console, jamais un écran d'erreur.
- **On ne le traverse pas** : ses pièces entrent dans la grille des hauteurs du vol libre (`joinTops`), comme les toits. Les ailes n'y comptent pas.
- **Texture et Poly** montrent les mêmes modèles : le but du voyage ne doit pas disparaître sur un petit téléphone.
- **Aucun texte** n'est ajouté à l'écran.

## 8. Comment on saura que c'est bon

1. OshOEz compare les deux maisons, puis voit le village : en sortant du tube, de près, de derrière, de jour, de nuit et sous la neige, sur téléphone et sur ordinateur.
2. `node outils/budget-plateau.mjs` et `node outils/budget.mjs` comptent le village et passent.
3. Un test tient les règles : pièces dans le cercle, aucune sur un rang, un arbre ou un bâtiment, triangles sous leur limite, lampes à la surface de leur pièce.
4. `node outils/capture.mjs --parcours plateau` passe, sans shader compilé en plein vol.
5. `node outils/check.mjs` est vert.
6. OshOEz l'essaie sur son téléphone : c'est le seul juge de la fluidité.

**Si le village jure avec les arbres à facettes**, on le dit avec les images, et OshOEz choisit : baisser le détail des modèles, ou reprendre les arbres (« Les modes
Texture et Poly » de la passation).

## 9. La suite, pour mémoire

- Ordre proposé : 05, 04, 03, 02, 01, puis les quatorze autres quand leur route ouvre.
- « Le même village pour tous » (OshOEz) est compris ainsi : toutes les haltes d'une région ont les mêmes pièces, posées sur les planchers déjà calculés dans `sites.json`.
  Confirmé par OshOEz (section 12).
- Là-bas, la terrasse où elle s'assoit, l'engin qui descend et ce qui porte les planchers restent ; les modèles remplacent les maisons-ruches, le mur de l'auberge et
  l'emblème. C'est l'objet d'une autre conception.

## 10. Ce qui est laissé au constructeur

- Le format exact de `decor.json` et de la fiche, et le nom des fichiers.
- La couleur de la cour, la place des massifs, des amandiers et des huit lampes basses.
- La coupe des ailes, et la façon de compter le village dans les outils de budget.

## 11. Ce qui n'est pas vérifié

- La qualité de Meshy sur un bâtiment : aucun essai dans ce projet, seulement des personnages et des objets.
- L'arrière des pièces, que l'image ne montre pas.
- La fluidité sur un vrai téléphone, et WebGPU.
- Le budget avec le village : calculé par addition, pas encore compté avec ses vrais modèles.
- Ce que la cuisson fait d'une texture de pierre ou de tuiles.
- Le nom de l'outil qui a fait les images : OshOEz en est propriétaire (section 12), l'agent n'a pas vérifié plus loin.

## 12. Les réponses d'OshOEz (2026-12-28, sur la page de revue)

| Question | Sa réponse |
|---|---|
| Lancer la 3D de Valensole ? | Oui, en commençant par l'essai de la maison : 50 crédits, puis il choisit le réglage. Plafond de 200 crédits |
| Les images | Il en est propriétaire |
| « Le même village pour tous » | Un modèle de village par région |
| Le réglage, après l'essai de la maison | « On part sur A » : le détaillé. Le plafond de 200 crédits est levé. Tout le village est à faire, « jour, nuit, lumières » |
| L'habillage, le même jour | « Je veux pas juste des bâtiments posés là en cercle ». Tout ce que montre la photo a une ligne et un sort dans `docs/villages/06-valensole.md` : à coder sans Meshy, à réutiliser, ou plus tard. La méthode devient le skill `creer-village`, éprouvé ici, puis repris pour les autres villages |
