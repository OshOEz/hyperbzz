---
name: creer-village
description: Use when créer, construire, habiller ou reprendre un village d'abeilles en 3D dans Hyperbzz à partir d'une archive de village (pièces jour/nuit, images d'ambiance, fiche), quand un village paraît vide ou réduit à ses bâtiments, ou quand OshOEz dit « on fait le village suivant ».
---

# Créer un village

**La photo d'ambiance est la cible, pas les quatre pièces.** Un village fini, c'est ses bâtiments, ce qui les entoure, ce qui vit au milieu et sa nuit.
**Quand la photo et le jeu se contredisent, la photo gagne** (OshOEz, 2026-12-28) : on change le terrain, l'eau, les champs et les objets du jeu autour du village, on n'enlève rien à la photo.
**Quand on peut, on reste dans le vrai paysage** (OshOEz, 2026-12-29) : le fond lointain est celui du vrai lieu, choisi pour ressembler à la photo ; on ne modèle que ce qui manque près du village, raccordé sans couture au vrai terrain, vu de la voie
compris. Le niveau de qualité à atteindre est celui de Valensole.
Restent seulement la voie, la gare, l'engin qui descend l'abeille et sa table ; on les place et on les habille pour qu'ils gênent le moins la vue de la photo.
Tout ce que montre la photo est écrit dans la **fiche d'habillage**, `docs/villages/<NN-nom>.md`, et chaque ligne y a un sort. Rien n'est écarté en silence.

Exemple complet : `docs/villages/06-valensole.md`. Règles du dépôt : `AGENTS.md`.

## Le suivi : en premier, puis après chaque étape

L'artefact « Suivi des villages 3D » montre à OshOEz où en est chaque village, et c'est là qu'il numérote ceux à construire. Il est privé : retrouve-le par son titre avec
`list_artifacts` (serveur `claude-artifacts`). Sa source est `referentiel/villages-3d.json`, que l'onglet « Les villages » de la page admin lit aussi.

**En premier :**

1. Ouvre l'artefact pour OshOEz : `open "<url>"`.
2. Lis l'ordre : `db_get`, chemin `suivi/ordre`, champ `order`. Le premier identifiant est le premier à construire.
3. Prends le premier de cet ordre qui n'est ni fini (`done` à 9) ni bloqué (`waits`). Un village qu'OshOEz nomme dans son message passe avant.

**Après chaque étape**, avant de commencer la suivante :

1. Dans `villages-3d.json`, sur la ligne du village : `done` = dernière étape finie sans trou (une étape faite en avance s'écrit dans `note`) ; `doing: true` tant qu'une étape est en cours ; `credits` = crédits Meshy dépensés pour ce village ; `waits: "…"` quand il ne reste que des étapes
   qui attendent une décision d'OshOEz, retiré dès qu'elle est prise ; à la fin de l'étape 2, `fixed: "site"` et le point exact du lieu (une halte garde `fixed: "halt"`).
2. Republie : `get_artifact` donne la version, puis `publish_files` avec le seul fichier `villages.json` (chemin : `referentiel/villages-3d.json`). Après une dépense Meshy, republie aussi `solde.json` (`{"left": …, "on": "29 décembre"}`, lu avec `get_balance`), écrit hors du dépôt. Les autres fichiers restent.
3. Dès le premier essai au cadrage de la photo (`trial: true` dans le JSON), puis à chaque tour, republie aussi les images du jeu au cadrage de la photo, en WebP de 1 280 px : `img/<NN-nom>-jeu-jour.webp` et `-nuit.webp` ; pour la page admin,
   copie-les dans `moteur/public/villages/` sous le nom `<NN-nom>-jour.webp` et `-nuit.webp`, sans `-jeu-`.
4. Commite le JSON avec l'étape. La page elle-même est `suivi/index.html`, dans ce dossier.

### Enchaîner sans s'arrêter

**Tant qu'un village numéroté n'est ni fini ni bloqué, continue.** OshOEz numérote la liste pour que le travail avance sans lui, la nuit comprise. Relis l'ordre à la fin de chaque
village : il a pu changer.

- Un numéro vaut accord pour construire ce village, crédits Meshy compris : 30 par pièce, et les pièces coupées à refaire. Vérifie le solde avant chaque village.
- Un numéro ne vaut accord ni pour pousser, ni pour ouvrir une PR, ni pour rouvrir une décision écrite.
- Une question ne t'arrête pas. Un choix qu'on peut défaire (lieu parmi les villes de la liste, détail d'une halte) : prends l'option que tu recommanderais, écris-la « choix de l'agent » dans la fiche et dans
  `note`, continue. Un choix qu'on ne peut pas défaire, ou qui rouvre une décision écrite : finis les étapes qui n'en dépendent pas, écris la question dans `waits`, passe au numéro suivant.
- Route pas encore construite : fais les étapes 1 et 3, puis `waits: "Construire la route"`. Ne la construis pas.
- Un appel refusé par le contrôle automatique ne se relance ni ne se confie à un autre agent : écris-le dans `note`, demande à OshOEz, continue le reste.
- Solde trop bas pour toutes les pièces du village : fais l'étape 1, puis `waits: "Recharger les crédits Meshy"`.
- À l'étape 9 sans OshOEz : prépare la comparaison, laisse `done` à 8 avec `waits: "Regarder la photo et le jeu côte à côte"`, et passe au suivant.
- Tu t'arrêtes quand tous les villages numérotés sont finis ou bloqués. Ton dernier message dit alors, par village : fini, ou bloqué par quelle question.

## Avant le deuxième village

Le moteur sait poser, au sol, l'arrivée d'une ligne des villages de halte (`halt` dans `decor.json`) et des villages qui se voient seulement en vol (`"halt": null`), chacun avec sa palette (`Style`) et des pièces à l'échelle voulue (`scale`), à 5 km au moins l'un de l'autre. Pour aller plus loin, fais d'abord ce qui te concerne, puis retire la ligne d'ici.
Ce tableau bloque l'étape 4 et les suivantes, jamais les étapes 1 à 3.

| Si le village est… | Il faut d'abord |
|---|---|
| une halte d'une ligne | Une conception validée par OshOEz : planchers en hauteur de `sites.json`, terrasse, maisons-ruches à retirer |

## Les étapes

Une tâche suivie par étape, et le suivi mis à jour après chacune. Les étapes 5, 7 et 8 vont à des sous-agents ; l'étape 6 va toujours à un agent neuf.

| # | Étape | Fini quand |
|---|---|---|
| 1 | **Inventorier la photo** | La fiche existe, copiée de [habillage-modele.md](habillage-modele.md), avant toute 3D |
| 2 | **Choisir le lieu** | Le centre et l'orientation sont mesurés, pas estimés |
| 3 | **Faire les bâtiments** (Meshy) | Chaque GLB a été vu sur ses quatre côtés |
| 4 | **Placer comme sur la photo** : un agent neuf reçoit [architecte.md](architecte.md), puis on pose son plan | Le plan est dans la fiche, `decor.json` le suit, et la vue prise au cadrage du plan se superpose à la photo |
| 5 | **Poser la nuit** | Chaque lumière de la photo de nuit a sa lampe ou sa ligne dans la fiche |
| 6 | **Comparer** : un agent neuf reçoit [comparateur.md](comparateur.md) | La fiche liste ce qui manque, avec l'effet et le sort de chaque ligne |
| 7 | **Habiller** : les lignes « code » et « réutiliser », les plus visibles d'abord | Ces lignes sont « fait », budget tenu |
| 8 | **Recomparer**, puis corriger | Aucune ligne d'effet fort n'est « à faire ». Trois tours au plus, puis OshOEz tranche (`waits`) |
| 9 | **Contrôler et montrer** | Les contrôles passent ; OshOEz a vu photo et jeu côte à côte |

### 1. Inventorier la photo

Les archives des vingt villages (pièces, images d'ambiance, fiche PDF) sont dans `explorations/e6-atelier/bruts/villages/<NN-nom>/`, ignoré par git ; absentes, demande-les à OshOEz.
Ouvre les deux images d'ambiance en pleine taille, une par une. Balaie par zones : premier plan, cour, pied des murs, entre les bâtiments, pourtour, arrière-plan. Puis la
nuit : chaque point de lumière. Une ligne par élément, même s'il paraît impossible à faire.

### 2. Choisir le lieu

- **Cherche d'abord un vrai lieu qui ressemble à la photo** : fleuve, falaise, montagne, plateau, port. Le village peut bouger pour cela, halte comprise, dans sa région et le long de sa ligne (OshOEz,
  2026-12-28). Liste ce que la photo exige (eau d'un côté, relief derrière, vue dégagée), note trois lieux au moins contre cette liste, garde le meilleur.
- **Modèle ensuite le terrain** pour ce qui manque encore. Un lieu qui a déjà le fleuve coûte moins qu'un fleuve inventé.
- Une halte déplacée emporte tout ce qui en dépend : `villages.json`, `sites.json`, arrêts, énergie, serveur, abeilles déjà en route. Cherche tous les lecteurs avant.
- Mesure sur les vrais carreaux avec les fonctions du moteur : ce qu'il faut changer autour du village pour retrouver la photo (relief, eau, champs, arbres, maisons voisines), jusqu'à l'horizon.
  Le cercle de 17 m et les 45 m d'habillage sont des repères de budget : la photo les dépasse si elle en a besoin.
- La façade principale regarde d'où elle arrive.

### 3. Faire les bâtiments

1. Regarde si une pièce est coupée : un bord tranché droit, même loin du bord de l'image, car les dessins rognés ont été recentrés. Un pied tranché bien à plat se pose au sol tel quel ; sinon elle est à refaire avant la 3D, avec `image_to_image` de Meshy, depuis la photo d'ambiance recadrée sur le bâtiment (4 crédits avec `nano-banana-3`, 12 par défaut).
   **Compare aussi chaque pièce au même bâtiment sur la photo d'ambiance** : nombre de baies et d'étages, longueur, toit. Si elle s'en écarte nettement, refais-la de la même façon avant la 3D :
   34 crédits en tout, contre 64 si on s'en aperçoit après. Une maison présente en plusieurs exemplaires mérite deux modèles différents si la photo en montre deux sortes.
2. Compte les crédits : 30 par pièce ; un village numéroté dans le suivi a déjà l'accord d'OshOEz, un autre l'attend. Réglage : géométrie `latest`, texture `meshy-7`, PBR. Pas de `smart-topology` : murs et toits y sortent troués.
   Meshy rend souvent les tuiles trop rouges et la pierre trop brune : `tuiles.mjs` ramène la couleur moyenne d'un toit à celle de la photo, avant `batiment.mjs`. Un sixième nombre, le contraste, de 1,3 à 2, marque les rangs. Pour les murs, le bois ou la roche, sur toutes les faces : `teinte.mjs`.
3. Range les bruts dans `explorations/e6-atelier/bruts/villages/<NN-nom>/` (ignoré par git).
4. Depuis `explorations/e6-atelier` : `node batiment.mjs` allège, met en mètres et tourne la façade vers +Z ; `--cut … --keep …` sépare ce qui bouge. L'échelle est celle des
   abeilles : une porte fait 1,6 à 1,9 m. Jamais `alleger.mjs`, qui efface des modèles suivis.
5. `node facades.mjs vue.png <fichiers.glb>` montre les quatre côtés et la grille des profondeurs : lis-y la place des lampes.
6. Si tu touches à la cuisson : `node --test cuisson.test.mjs`, que `check.mjs` ne lance pas.
7. Ajoute l'origine et les commandes dans `moteur/public/modeles/SOURCES.md`.

Limites : auberge 8 000 triangles, tour 6 000, séchoir ou équivalent 5 000, maison 4 000 ; textures de 1 024 px.

Haltes en bois (gare, ruches, chalet) : 320 pièces par village au plus, 420 pour le grand mât (`CAP`, `moteur/src/scene/village.ts`). Au-delà, la partie s'arrête à l'arrivée. Les bâtiments 3D n'y comptent pas.

### 4. Placer : le plan de l'Architecte d'abord

1. Donne à un agent neuf `architecte.md` et ce que sa première ligne demande. Il mesure la photo et rend un plan en mètres. Aucune place ne se décide avant, ni à l'œil.
2. Donne à chaque pièce de `decor.json` l'échelle du plan (`scale`). Sans vrai terrain pour tout tenir : `shrink` dans le relevé, le plus proche de 1 possible, puis un nouveau calcul.
3. Règle les points de « Ce qui ne passe pas ». Ordre à garder quand tout ne tient pas : qui cache qui, les vides, les angles, puis les distances. Un écart au plan s'écrit dans la fiche avec sa raison.
4. Recopie places, angles et tracés dans `decor.json`, puis prends la vue au cadrage `place` du plan et compare-la à `overlay.png`.
   - `scale` prend un nombre, ou trois : largeur, hauteur, profondeur. `up` donne sa hauteur, comptée depuis le `z` de `land`, le 0 du plan ; sans `up`, elle est posée sur le sol. Un élément d'habillage prend `up` aussi, et un point de `line` peut porter sa hauteur (`[droite, devant, haut]`), pour une volée ou un mur qui monte.
   - `land` retire autour du village ce que la photo ne montre pas (relief, champs, arbres, maisons ; l'eau reste, sauf avec `drained: true`) et met ses champs lointains à la place : un contour sans creux, une altitude, `crops`. S'il a plusieurs hauteurs : `levels` (étages et rampes, le dernier gagne), `water`, `woods`, et la couleur de la roche, `rock`, dans la palette du style ; format et coûts en section 4 de `docs/superpowers/specs/2026-12-28-villages-3d-haltes-design.md`.
   - `on` fait grandir l'objet avec sa pièce : pose sans `on` ce qui garde sa taille (banc, pots, charrette).
   - `tint`, dans la fiche de style, rapproche un modèle des couleurs de la photo. L'heure compte autant : essaie `soleil@6` à `soleil@9`.
5. Donne un `up` à la tour et un `land` au village, puis lance `node --test moteur/src/scene/perch.test.ts moteur/src/free/around.test.ts` : le replat est plat, dégagé, visible à l'arrivée avec le village, et le village a sa zone de vol.

### 4 et 5. Poser et éclairer

- Quoi et où : `referentiel/lignes/<ligne>/decor.json`. Comment : la fiche de style, `moteur/src/build/styles.ts`. Une forme nouvelle est un genre de plus dans `build/dressing.ts`.
- Ce que chaque village reçoit sans rien écrire : clair de lune, terre qui renvoie le soleil sur les murs, moellons sur ce qui est droit et couleur de pierre. L'ombre sous les toits est dans le GLB depuis `ombre.mjs` : un modèle plus ancien
  se refait avec sa commande de `SOURCES.md`, à géométrie identique.
- Genres de `decor.json` pour la lumière et l'ombre : `shade` (sous un toit, au pied des murs), `sconces` (appliques ; leur lampe dans `styles.ts`, au même point, rayon de 1 à 1,3), `bulbs`, `spill`. Une ampoule sur un mur trop éclairé ne se voit plus.
- Règle dans cet ordre : `tint` d'après les murs au soleil, puis les tuiles, qui passent par le même `tint`, puis les lampes.
- La lumière teinte la pierre ; elle ne la remplace pas par un aplat.
- Un bâtiment accepte huit lampes. Les ampoules, vitres, guirlandes et nappes au sol passent par le genre d'habillage `glow`.
- Le cadrage de comparaison est le `place` du plan. L'horizon peut tomber plus bas que sur la photo : ce sont les bâtiments qui doivent coïncider.

### 6. Comparer

Produis les vues avec la commande de capture du village, dont celle **au cadrage de la photo**. Donne à l'agent neuf : `comparateur.md`, les deux photos, les vues, la fiche. Ne lui
dis pas ce que tu penses avoir réussi. S'il demande de déplacer ou tourner un bâtiment, fais-le avant l'habillage tant que le cercle et la cour ouverte tiennent ; au-delà, OshOEz tranche.

### 7. Habiller : le sort de chaque ligne

Prends le premier sort qui donne un résultat reconnaissable à la distance où elle le voit.

| Sort | Quand | Exemple |
|---|---|---|
| **réutiliser** | La forme existe : genres d'habillage, arbres, rangs, objets, modèles déjà faits, même d'un autre village | Buissons, cyprès, lavande |
| **code** | Une forme simple ou répétée, faite par le moteur sans Meshy | Muret, barrière, pot, banc, chemin |
| **plus tard** | Une forme sculptée et unique, vue de près, que le code rendrait mal | Charrette détaillée |
| **écarté** | OshOEz l'a dit, ou l'élément n'est qu'un effet de l'appareil photo. Le vrai terrain n'est pas une raison. La raison est obligatoire | Une fleur floue collée à l'objectif |

Une ligne « code » ou « réutiliser » qui gagnerait à passer par Meshy un jour garde **« à reprendre : oui »**. Une ligne « plus tard » d'effet fort reçoit quand même une
version simple maintenant.

Pour que l'ensemble vive : groupes irréguliers plutôt que rangées, tailles et angles variés, objets au pied des murs et le long du chemin, vide gardé au milieu de la cour.

### 9. Contrôler et montrer

**Le vol libre du village**, avant le reste :

1. Vole autour : `npm run dev`, puis `?page=plateau&village=<style>` (et `&ligne=<ligne>` hors de Lyon-Valensole, `&ciel=nuit` pour la nuit). Elle est posée sur son replat ; décolle, fais le tour, regarde l'arrière des bâtiments, reviens t'y poser.
2. Compte toute sa zone : `node outils/budget-villages.mjs --village <style>` (et `--ligne`), `--coeurs 2` si d'autres agents travaillent. Le budget de 450 000 triangles et 150 appels ne se relève jamais : ce qui dépasse s'allège.

Rien d'autre à écrire : un village posé dans un `decor.json` gagne son vol libre tout seul.

Ensuite : `node outils/check.mjs`, `node outils/budget.mjs`, `node outils/budget-plateau.mjs`, la descente de l'abeille dans la cour, et une relecture du code par un agent neuf. Puis la photo et le jeu côte à côte, jour et nuit, la liste
« plus tard », les crédits dépensés, et ce qui n'est pas vérifié. Mets à jour `docs/passation.md`. Si une étape de ce skill a mal servi, corrige-la dans le même lot.

## Erreurs déjà faites

| Erreur | Ce qu'il fallait |
|---|---|
| « Murets, bancs et pots : hors du sujet », écrit dans la conception | Une ligne dans la fiche, avec un sort |
| Quatre bâtiments posés en cercle autour d'un vide | La composition de la photo, puis l'habillage |
| Des places « à l'œil » : à Valensole, l'auberge un tiers trop petite et une maison tournée à l'envers, jamais relevées en trois tours de comparaison | Le plan de l'Architecte, et les tests qui vérifient les places contre le vrai terrain |
| Juger sur une vue flatteuse | La vue au cadrage de la photo |
| Un budget « tenu » mesuré tous les 50 m, dépassé entre deux points | Une grille fine autour du village, et de la marge |
| Un budget « tenu » depuis la voie seulement, « l'abeille n'y va pas » | OshOEz, 2026-12-29 : vol libre dans tous les villages. Le budget tient aussi hors de la voie, sur la grille d'`outils/budget-villages.mjs`, et l'arrière des bâtiments se regarde |
| La cuisson floue la pierre | `cuisson.mjs` reçoit la normal map d'origine : `batiment.mjs` le fait |
