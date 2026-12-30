<!-- Remplace la section 7 de `cahier-du-traceur.md` quand l'outil est dans `dev`. Tirée de la conception du village (docs/superpowers/specs/2026-12-28-village-design.md, section 6), accordée à l'outil construit. -->

## 7. Les gares et les villages d'une route

**Il te faut l'outil** : `outils/villages.mjs`, dans ton arbre, avec `npm ci` déjà fait. S'il n'y est pas, ne pose **aucune** gare, n'écris aucun `villages.json`, et dis-le dans ton rapport. Les routes déjà fabriquées sans gares sont reprises par
**un seul** traceur, que l'agent principal désigne : si ce n'est pas toi, n'y touche pas.

L'ordre du travail, en cinq commandes, lancées depuis la racine de ton arbre (il ne lit que des fichiers, aucun réseau) :

```sh
node outils/villages.mjs <id> --autour 60000    # une par gare à poser : ce qu'il y a dessous, 1 km de part et d'autre. 25 à 40 s
node outils/villages.mjs <id> --options         # villages.json écrit sans les sortes : il les propose toutes, avec la répartition. 10 s
node outils/villages.mjs <id>                   # les sortes recopiées : il écrit sites.json
node outils/villages.mjs <id> --image           # une vue de dessus par village, à regarder
node outils/villages.mjs <id> --controle        # refuse, une phrase par faute, code 1 ; ou « every check holds », code 0
```

L'outil parle anglais, comme le code. Il ne modifie jamais `villages.json` ni la feuille de route : c'est toi.

Une gare est un point de la ligne ; un village abeille est posé dessous, sur ce que le terrain offre. Tu dis ce qu'il y a et où ; jamais comment le dessiner. Mot d'OshOEz : « garder un ensemble cohérent (pas trop en l'air, pas trop à terre, des innovations, des
nouveautés). Une réflexion globale et non locale ».

### 7.1 Poser les gares

1. La ligne et ses carreaux d'abord, contrôlés. Les gares ne changent jamais le tracé.
2. **La première gare est au premier point de la route**, `s` = 0. Ce point est un nœud, il ne bouge pas. Si le contrôle y trouve un virage trop fort ou une zone trop petite, il le signale sans refuser : écris-le dans ton rapport et continue.
3. **Combien de gares** : divise la longueur par 25 km et arrondis au-dessus ; c'est le nombre d'écarts, donc de villages, le premier compris. Exception : une route de 25 à 30 km n'a qu'un écart, d'un seul tenant. Une route de 28 km a un village ; de 44 km, deux ; de 114 km, cinq au moins. Tu peux en mettre plus, tant qu'aucun
   écart ne descend sous 15 km. `--options`, sur une route sans `villages.json`, donne les deux bornes : « chartres-paris has no villages.json yet. 114.2 km: 5 to 7 villages, the first at 0 ».
4. Chaque gare est près d'un lieu qui vaut le détour, choisi parmi tes lieux remarquables : confluence, pont, château, relief, bord d'une ville. À côté du monument, jamais au-dessus : on doit le voir. La commune citée passe à moins de 3 km le long de la ligne.

   **Découpe d'abord, cherche ensuite.** Pose des repères au crayon avant de lancer `--autour`. Exemple, 114,2 km : cinq villages, donc cinq écarts de 22,8 km en moyenne, soit des repères à 0 ; 22,8 ; 45,7 ; 68,5 ; 91,4, et le bout à 114,2. Tire chaque repère vers ton lieu remarquable le plus proche : Maintenon (22), Rambouillet (45),
   Chevreuse (68), Versailles (92). Vérifie les écarts, dernier compris : 22 ; 23 ; 23 ; 24 ; 22,2, tous entre 15 et 25. Alors seulement, lance `--autour` à chacun. Plus la moyenne est près de 25, moins tu as de jeu : prends un village de plus si une gare te bloque.
5. **Choisis la gare en regardant ce qu'il y a dessous** : `node outils/villages.mjs <id> --autour <s>` essaie tous les 20 m, jusqu'à 1 km de part et d'autre, et donne pour chaque endroit les sortes permises et les contrôles qui passent. Préfère celui qui en permet plusieurs, et celle qui manque à ta route. Le long d'un fleuve, écarte-toi parfois
   de l'eau : sinon toute la route est sur pilotis. Ce qu'il répond :

   ```text
   Named near 60.0 km: Melun (commune, 57446), Maincy (commune, 60753).
   *    59180  void  12.7  turn  4.6  zone 1194  drop  14  clearing, canopy, air
        59200  void  39.1  turn  5.1  zone 1190  drop  13  clearing, canopy, air
   ```

   Le nombre après l'étoile est `s`, à recopier dans `villages.json`. `air`, à la fin d'une ligne, dit qu'un village en l'air y a la place. **`*`** : tous les contrôles du lieu passent et le sol porte autre chose que l'air ; ici, à 59200, la ligne tourne trop. `void` : le vide sous la gare, en mètres. `turn` : le virage, en degrés. `zone` : mètres jusqu'au bord des carreaux. `drop` : de combien le sol
   tombe autour, à 150 m ; un grand nombre fait un beau village en l'air. En tête, ce qui porte un nom à côté, avec le `s` où la ligne en passe le plus près : pour une commune, c'est ce nombre qui doit être à moins de 3 km de ta gare. **Une commune n'a parfois qu'un seul point**, même très étendue : Versailles n'a que 93001, alors que la ligne y entre dès 86592. Une gare à 88000, pourtant dans la commune, est donc refusée : rapproche-la de ce point, ou cite une
   autre commune de la liste. L'écart entre deux gares n'est pas contrôlé ici.
6. **Une fois la route en production, une gare ne bouge plus** : des abeilles y dorment.

### 7.2 Choisir la sorte de chaque village

| Étage | Sorte | Il faut dessous |
|---|---|---|
| En bas | `clearing` | un sol sec et dégagé, presque plat |
| | `mast` | la même chose, plus de 60 m plus bas |
| | `stilts` | une rivière, un lac, un étang |
| | `barge` | un plan d'eau d'au moins 60 m de large |
| Entre deux | `roofs` | des toits |
| | `canopy` | des arbres serrés |
| | `ledge` | une pente raide |
| En haut | `air` | rien de ce qui précède, ou une grande vue |

1. Écris `villages.json` sans les sortes, puis lance `node outils/villages.mjs <id> --options` : il mesure chaque gare et propose une sorte pour toutes (deuxième colonne ; ensuite, ce que le terrain permet : la passerelle, le trajet, les maisons qui tiendraient). Il tient compte des lignes déjà faites, de toutes les routes qui finissent à ton premier nœud et de celle qui part du dernier.

   ```text
   vienne          air       drop 114 m   canopy (gangway 9, ride 14.3, 8 homes)  ledge (gangway 0, ride 32.0, 31 homes)
   The rule: 16 villages, low 44 %, between 44 %, in the air 13 %. In range.
   The network with this line: low 44 %, between 44 %, in the air 13 %. In range.
   Emblems still free: nothing.
   ```

   « the rule gave way at … » : le terrain n'a pas permis de tenir la règle à cette gare. Déplace-la, ou sa voisine.

   **Quand l'air n'a pas de place** (« no room in the air », ou pas de `air` dans `--autour`) : un arbre ou un toit monte jusqu'aux planchers suspendus. Prends une sorte du sol s'il y en a une ; l'outil n'y propose jamais `air`. S'il n'y en a pas non plus (« nothing holds there, not even in the air »), ou si tu tiens à un
   village en l'air, glisse la gare de 20 à 100 m : le plus souvent cela suffit (à 66040 sur `chartres-paris`, 20 m).
2. Recopie sa proposition. Tu peux t'en écarter **une fois par route**, pour une autre sorte permise, si le lieu ou le nom l'appelle : écris pourquoi dans la feuille de route. L'outil ne compte pas ces écarts : `--options` les montre (« villages.json says … »), à toi de n'en faire qu'un.
3. Regarde la répartition qu'il affiche. Vise la fourchette. Entre la fourchette et la limite, cela passe si une phrase de la feuille de route dit pourquoi. Au-delà de la limite (« OVER THE LIMIT »), déplace une gare (7.1, point 5), jamais le seuil.
   **La phrase a une forme fixe**, sinon le contrôle ne la voit pas : une ligne de `feuille-de-route.md` qui commence par `Écart <mot> :`, suivi de la raison, en trois mots au moins (le gras et la minuscule sont acceptés). Le contrôle te donne le mot : `low` (en bas), `middle` (entre deux), `high` (en l'air), une sorte, ou `kinds` (sortes différentes). Exemple : `Écart low : la vallée est nue du
   km 60 au km 110, il n'y a ni bois ni toits sous la ligne.` La ligne du réseau (« The network with this line ») est pour information.

| Villages sur la route | En bas | Entre deux | En l'air | Une même sorte | Sortes différentes |
|---|---|---|---|---|---|
| 8 et plus | 35 à 50 % ; limite 60 % | 35 à 55 % ; limite 25 % | 5 à 15 % | 30 % au plus | cinq au moins |
| 4 à 7 | un au moins | un au moins | un au plus | deux fois au plus | trois au moins |
| 2 ou 3 | — | — | aucun, sauf si rien d'autre ne tient | une fois | toutes différentes |
| 1 | — | — | idem | — | — |

Jamais deux fois la même sorte de suite, ni d'une route à la suivante. Et un seul grand mât (`mast`) par route. Si le terrain ne le permet nulle part, ne force rien et ne change pas le seuil : écris-le dans le rapport, avec la mesure ; le contrôle reste rouge et l'agent principal tranche.

**Une sorte neuve ?** Si ta route a un terrain qu'aucune sorte ne raconte (une dune, un col, une écluse, un grand pont), propose-en **une**, pas plus : le terrain en termes mesurables dans les données de l'IGN, et ce qu'elle apporte de neuf au joueur en une phrase. En attendant, donne au village une
sorte existante. L'agent principal tranche.

### 7.3 Le nom, et l'emblème s'il y en a un

- **Le nom** est inventé : un trait du vrai lieu et un mot d'abeille (miel, cire, nectar, pollen, alvéole, essaim, propolis, dard). Unique sur tout le réseau. Pas de « Le », « La » ni « Les » en tête. Ni nom de personne, ni marque, ni nom de jeu ou de film. Si un lieu réel porte déjà ce nom, changes-en.
- **L'emblème est facultatif.** Sans lui, le village a la ruche en paille de tous les villages, et rien ne manque. Si une idée s'impose, note-la dans la feuille de route : un objet de 2 à 3 m qui fait comprendre le nom sans le lire. N'écris une clé dans `villages.json` que si elle est dans la liste « Emblems still free » de `--options`. Aujourd'hui cette liste est vide : Lyon → Valensole a pris les seize. N'écris donc pas `emblem`.

### 7.4 Ce que tu écris

`referentiel/lignes/<id>/villages.json`, dans l'ordre du voyage (deux entrées inventées pour l'exemple) :

```json
[
  { "id": "fontainebleau", "s": 78300, "name": "Cire-la-Forêt", "place": "Fontainebleau", "kind": "canopy" },
  { "id": "sens", "s": 156490.2, "name": "Pollen-sur-Yonne", "place": "Sens", "end": true }
]
```

- `id` : lettres minuscules et tirets. `s` : mètres le long de la ligne ; `0` pour la première, et pour la dernière le `length` de `ligne.json`, au chiffre près. `place` : la commune, telle que l'IGN l'écrit.
- **La dernière entrée est le bout de la route** (`"end": true`, sans `kind` ni `emblem`) : on y arrive, on n'y dort pas. Elle recopie `id`, `name` et `place` du premier village de la route suivante. Elle seule échappe à la règle « unique sur le réseau », et le contrôle vérifie qu'elle est identique à ce premier village dès qu'il existe. Si
  la route suivante n'est pas encore faite, invente ces trois valeurs : elle les reprendra.
- `sites.json`, à côté, est écrit par `node outils/villages.mjs <id>`. Il porte les places des planchers et, là où un arbre bouche la vue au repos derrière elle, `turn` : de combien de degrés le joueur peut la tourner. À une halte qui a un village dans `decor.json`, `faces` tourne cette vue vers lui. Ne le modifie jamais à la main. Relance la commande dès que tu changes une gare, une sorte, la ligne, un carreau ou une pièce de `decor.json`.
- Dans `feuille-de-route.md`, un tableau : km, nom, commune, sorte, autres sortes possibles, pourquoi. Et la répartition obtenue, en face de la fourchette.

### 7.5 Les contrôles

`node outils/villages.mjs <id> --controle` refuse, pour chaque gare, et dit laquelle (« twice in a row, at valence: move the station, or take another kind that holds there ») :

| Contrôle | Seuil |
|---|---|
| Première gare et bout | à `s` = 0 ; à la longueur exacte de la ligne ; `"end"` sur la dernière entrée, et elle seule |
| Écart avec la suivante | 15 à 25 km ; jusqu'à 30 si la route n'a qu'un écart |
| Commune citée | à moins de 3 km le long de la ligne |
| Vide sous la gare, de 2 m à droite à 10,5 m à gauche | 5,5 m au moins |
| Virage, sur les 40 m autour | 5° au plus (signalé seulement à la première gare) |
| Zone de vol libre : du village au bord des carreaux présents | 900 m au moins (signalé seulement à la première gare) |
| Sorte | permise par le terrain ; jamais deux de suite ; plafonds et limites tenus ; hors de la fourchette, une phrase « Écart … : » dans la feuille de route |
| `id`, nom, emblème | un nom à chaque entrée ; uniques sur le réseau, sauf la dernière entrée ; emblème connu |
| `sites.json` | à jour |

« note, not refused » : à recopier dans le rapport, sans plus. Puis `node outils/check.mjs`.

Regarde aussi chaque village : `node outils/villages.mjs <id> --image` écrit `fabrique/bruts/villages/<village>.svg`, une vue de dessus par gare, 80 m de côté (ajoute l'`id` d'un village pour n'avoir que lui ; `sips -s format png x.svg --out x.png` en fait une image sur Mac), avec ce que disent les carreaux (bâti, routes, eau, arbres, pente) et, par-dessus, la ligne, la passerelle et les planchers. Le sens du voyage est vers le haut ; le nombre écrit dans un plancher est le vide dessous, jusqu'au point le plus bas. Un plancher qui a l'air mal
posé se signale dans le rapport.

### 7.6 Ce que tu rends, et ce que tu ne touches pas

- Commits sur `feat/reseau-<id>`, comme au § 5 : `villages.json`, `sites.json` et la feuille de route.
- Tu ne modifies pas `referentiel/SOURCES.md` (§ 5) : donne la ligne dans ton rapport (« villages inventés pour Hyperbzz ; places calculées depuis les carreaux par `outils/villages.mjs` »).
- Dans le rapport : le nombre de villages, la répartition, ce qui n'a pas tenu, la sorte proposée s'il y en a une.
- **Tu ne touches pas à `referentiel/reseau.json`.** L'agent principal met à jour l'état et les kilomètres du tronçon quand il fusionne ta route ; la carte du panneau le lit toute seule. Donne-lui dans le rapport les deux valeurs : l'état et les kilomètres.
