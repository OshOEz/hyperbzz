# Relecture 1 — interrupteur « Réaliste (bêta) » (8012465 → 71643ea)

Chemins relatifs à `moteur/src/`, lignes au commit 71643ea.

## Conformité à la demande

❌ **Deux écarts**, tous deux dans `scene/surfaces.ts`, rendu réaliste seulement :

- « le grain ne mouchette pas la neige » et « la lavande de Valensole est toujours violette » : faux pour une partie des pixels (I1) ;
- « pas de tramage temporel » : aucun tramage écrit, mais les tuiles des toits portent un bruit par pixel qui dépend de la caméra (I2).

Le reste, vérifié dans le code :

- **Éteint par défaut** : `look.ts:9`. `?rendu=` ne gagne que pour la visite et n'écrit rien (`look.ts:8`, testé). Stockage sous `try/catch`.
- **Rendu par défaut inchangé** : chaque branche `real ? … : …` garde l'expression d'avant. `normalWorld` → `normalWorldGeometry` donne la même normale à facettes tant qu'il n'y a pas de `normalNode` (lu dans `Normal.js` de three 0.188). Le grain n'est calculé que dans `createSurfaces()`, jamais appelé en facettes.
- **Mêmes maillages, mêmes dix matériaux**, comparés sur de vrais carreaux (`scene/scene.test.ts:62`). `BUDGET` intact, aucune dépendance, aucun workflow.
- **Bascule par le chemin existant** (`main.ts:49`, `main.ts:85`) : même `director`, même `last.moment`. Une bascule pendant le chargement est entendue aussi.
- **Accessible** dans la rangée du vol et dans le panneau du vol libre, cibles de 2,75 rem, textes fr et en.
- **Périodes des motifs** (2,5, 4, 10, 50 et 500 m, dans les axes du carreau) : elles divisent 1 km, donc 30 km.

## Points forts

- `look.ts` : 18 lignes, un seul état, testé sur ses vrais cas (stockage refusé, adresse, choix du joueur).
- Les règles de couleur existantes tournent sur les deux rendus au lieu d'être recopiées.
- Le test des maillages lit les vrais carreaux et refuse un décor vide.

## Constats

### Critique

Aucun.

### Important

**I1. Le grain du sol devient négatif : points noirs dans la neige, points blancs dans la lavande** — `scene/surfaces.ts:65`, appliqué en `:69`, lu par `scene/materials.ts:109-113`

- Cause : `fine × 0,6 + coarse × 0,4 + (fine − behind) × 0,5` n'est pas borné et descend jusqu'à −0,6. La couleur passe sous zéro, et `isViolet` (`b ≥ 1,3 × g`) s'inverse : un pré passe pour violet, la lavande ne l'est plus.
- Scénario : 15 janvier, 30 cm de neige, rendu réaliste, vol bas. Mesuré en évaluant les nœuds du matériau avec les vraies textures (4 000 points, premier niveau de mipmap, soleil à 25°) :

| Sol | Facettes | Réaliste |
|---|---|---|
| Pré, blé | 100 % blanc | 97 % blanc, 3 % de couleur négative, donc noir |
| Lavande, sol des champs | 0 % blanchi | 1,5 à 1,6 % blanchi |

- Hors neige, les mêmes pixels sont des points noirs dans l'herbe, visibles au premier plan de `rendu-village-realiste.png`. De loin, les mipmaps atténuent l'effet.
- Les tests ne peuvent pas le voir : `scene/shader.fake.ts:26` rend toujours 0,5 pour une texture, soit un grain de 1 exactement. `scene/materials.test.ts:26` et `:42` ne prouvent donc la règle qu'au grain moyen.
- Correctif : borner le grain au-dessus de zéro (par exemple `max(…, 0.05)`), ou décider du violet et de la neige sur la couleur d'avant le grain. Rejouer ces deux tests avec un grain sombre et un grain clair.

**I2. Les tuiles se brouillent quand le toit est loin du coin de son carreau, et le brouillage change avec la caméra** — `scene/surfaces.ts:81-84`, `:105`

- Cause : `facet` est une normale tirée des dérivées d'écran, avec une petite erreur par pixel. `across` et `dot(here, uphill)` la multiplient par la position dans le carreau, jusqu'à 1 000 m, pour des tuiles de 0,24 m.
- Mesure (calcul simplifié, positions arrondies en float32) : écart-type de 0,03 tuile à 50 m du coin, de 0,5 tuile à 900 m.
- Visible sur `flip-4-realiste.png` : le toit de droite est moucheté et ses rangs sont déchiquetés, celui de gauche est net. L'image date d'avant 98e6ea1, qui rapproche les teintes sans toucher à la cause.
- Scénario : l'abeille passe près d'un village. L'erreur change à chaque image, donc les toits scintillent en vol. Le relief des tuiles (`wallNormal`) lit la même coordonnée.
- Correctif : ne plus multiplier une normale dérivée par une grande distance. Prendre une origine proche du bâtiment, ou une direction de pente stable. Vérifier de près sur un toit au bord nord-est d'un carreau.

### Mineur

**M1. Des tuiles sur ce qui n'en a pas** — `scene/surfaces.ts:104`. Tout ce qui a `facet.y > 0,35` dans le matériau `building` reçoit le motif : serres, silos, toits industriels (`build/buildings.ts:8-10`) et tabliers de ponts (`build/ground.ts:264`). Scénario : elle survole une serre ou un pont routier, couvert de tuiles canal. Sur un tablier presque plat, la direction de pente est en plus mal définie (voir I2).

**M2. Une demi-seconde sans réponse après le toucher** — `main.ts:85`. L'attente de 500 ms, faite pour une carte graphique perdue, s'applique aussi au choix du joueur : l'image se fige avant « Le décor se charge… », qui n'arrive qu'à la réouverture. Dire `scene.loading` dès la bascule, et ne pas attendre dans ce cas.

**M3. Basculer pendant le chargement montre un décor vide** — `main.ts:58-59`. L'ancien rendu finit de se compiler, le message disparaît et la toile vide s'affiche jusqu'à la réouverture. Tester `lost` avant ces deux lignes.

**M4. Après un échec d'ouverture, l'interrupteur ne répond plus** — `main.ts:42`, `:74`. Scénario : le rendu réaliste échoue sur un téléphone, et ce choix est mémorisé. Remettre l'interrupteur à « non » change le bouton mais ne rouvre rien ; il faut recharger, ce que le message demande déjà, sans parler du rendu.

**M5. Le contexte WebGL 2 de l'ancien rendu n'est pas rendu tout de suite** — `main.ts`, `finally` de `open()`. three ne libère le contexte que s'il a créé la toile lui-même (`WebGLBackend.dispose`), or `renderer.ts` lui en donne une. Avant, ce chemin ne servait qu'à un contexte déjà perdu. Scénario : plusieurs bascules de suite sur un téléphone sans WebGPU gardent d'anciens contextes jusqu'au ramasse-miettes. Textures et géométries, elles, sont libérées.

**M6. Rien ne rejoue la bascule elle-même.** Les images `flip-*.png` existent, mais aucune option d'`outils/capture.mjs` ne les produit et aucun test ne couvre `main.ts:49`. Une régression de « même moment, même joueur » passerait inaperçue.

**M7. Le test des deux rendus ne lit pas `BUDGET`** — `scene/scene.test.ts:62-82`. Il prouve l'égalité entre les deux rendus, pas le respect du plafond, laissé aux tests existants.

## ⚠️ Invérifiable depuis le diff

1. **`--parcours soir` en réaliste** : les images `soir-*.png` présentes sont en facettes et datent de 05:04. L'égalité entre rejeu et direct reste à montrer, surtout avec I2.
2. **`--page mesure` éteint puis allumé au même endroit** : des images existent, les chiffres sont attendus dans le rapport.
3. **Documents** (`docs/passation.md`, spec d'orientation, ligne de `SOURCES.md`) : absents à ce commit, annoncés en cours.
4. **Rangée sur deux lignes à 390 px et bouton du moment** : la règle CSS est cohérente à la lecture, mais je n'ai vu aucune image du vol du jeu avec la rangée. À regarder en fr et en en, à 360 et 390 px.
5. **Sur un vrai téléphone** : durée d'image en réaliste, durée d'une bascule, scintillement des toits.
6. **Fusion** avec `feat/objets` et `feat/villes` : hors de ce diff.

## Ce que j'ai fait en plus de lire le diff

- Extraction du commit dans un dossier temporaire, où j'ai évalué les nœuds de couleur avec les vraies textures (I1) et simulé l'erreur de normale (I2).
- Lecture d'images déjà produites et de three 0.188 (`Normal.js`, `dispose`, filtre d'ombre).
- Suite de tests non lancée, aucune capture, aucune modification du worktree.

## Verdict

**Qualité : à corriger.** La structure est saine et le rendu par défaut est protégé. I1 et I2 sont deux corrections locales dans `surfaces.ts`, avec un test à renforcer pour I1.
