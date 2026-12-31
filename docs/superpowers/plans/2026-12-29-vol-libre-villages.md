# Vol libre dans tous les villages — plan de construction

> **Pour les agents qui exécutent :** SOUS-SKILL REQUIS : superpowers:subagent-driven-development, un sous-agent neuf par tâche, chaque tâche relue avant la suivante. Les étapes sont des cases à cocher (`- [ ]`).

**But :** à chaque halte, l'abeille sort du tube, se pose en haut de la tour du village, et le premier geste du joueur la fait voler librement autour.

**Architecture :** un seul type, `Around` (`moteur/src/free/around.ts`), dit où elle peut voler : la zone, le point de repos, le décollage, le bord. Il se calcule pour n'importe quelle halte et n'importe quel village de `decor.json`, sans liste ni code
par village. Le vol libre du plateau (`moteur/src/free/`) est gardé et reçoit cet `Around`. Le replat de la tour est une donnée de la pièce dans `styles.ts`, vérifiée contre la vraie géométrie.

**Technique :** TypeScript 7, Vite 8, three.js 0.188 (WebGPU et TSL, repli WebGL 2), `node --test`, playwright-core.

**Conception :** `docs/superpowers/specs/2026-12-28-animations-design.md`, sections 4.2 (encadré du 2026-12-29, qui l'emporte), 4.3, 4.5, 7, 8, 9 et 11.

## Le code : des rustines à côté du plan

Chaque tâche a son code complet dans `docs/superpowers/plans/2026-12-29-vol-libre-villages/` : `tache-N-essais.patch`, puis `tache-N.patch`. Il a été écrit et essayé hors du dépôt, sur le tronc `17ade763`, puis réappliqué sur `e9268d52` : types sans erreur et tous les essais du dossier `commun` et du moteur verts après chaque tâche.
Ce plan dit ce que chaque rustine fait, et ce qui doit être vrai après elle. **Lis la rustine avant de l'appliquer** : elle est une proposition vérifiée, pas une autorité. La conception l'emporte.

```sh
P=docs/superpowers/plans/2026-12-29-vol-libre-villages
rtk git apply --3way $P/tache-1-essais.patch   # les essais d'abord : ils échouent
rtk git apply --3way $P/tache-1.patch          # puis le code
```

Si une rustine ne s'applique plus, le tronc a bougé : refais le même changement à la main, le plus petit possible, sans défaire celui de l'autre.

## Global Constraints

- Budget par vue : **450 000 triangles et 150 appels de dessin**, jamais relevé. Ce qui dépasse s'allège.
- **Plateau de Valensole inchangé** : marge de 30 m, point de départ de `plateau.json`, `?page=plateau` sans `&village=`.
- Aucun fichier de `serveur/`. L'énergie dehors (conception, 4.4) n'est pas dans ce plan.
- Aucune liste ni code par village. Un village posé dans un `decor.json` gagne son vol libre ; sans replat ou sans zone, un essai échoue et le nomme.
- D'autres agents modifient `scene/scene.ts`, `commun/kinds.ts`, `outils/villages.mjs`, `sites.json`, `build/dressing.ts`, `styles.ts` et `decor.json` : garde des changements petits.
- `moteur/src/pages/game.ts` : la tâche 6 seule le change (la tâche 5 n'y ajoute que l'argument `line` de `createStage`).
- Dépôt public : aucun nom de personne ni chemin local ; le mainteneur est OshOEz. Documents en français avec leurs accents, code et commentaires en anglais, aucun texte du joueur en dur : `traductions/fr.json` et `en.json`.
- Aucun push, aucune PR, jamais `--no-verify`. Un commit par tâche. `rtk` devant les commandes. Un seul calcul lourd à la fois sur la machine.
- La scène assise à table n'est pas jouée dans les villages en 3D. OshOEz, 2026-12-29 : « on la garde à l'auberge mais pour le moment on va pas l'utiliser. On la réutilisera plus tard quand on fera l'intérieur de l'auberge. » Son code, ses poses et ses essais restent ; rien n'est effacé, rien de plus n'est préparé.

## Review Focus

Ce que la conception ne dit pas et qui gênerait un joueur. Chaque ligne a son essai dans `moteur/src/free/village.test.ts` (tâche 6).

1. Réseau coupé pendant qu'elle est posée : elle attend sur son replat, la page le dit au premier geste, et elle part quand il revient.
2. Une fiche s'ouvre pendant qu'un doigt ou une flèche est tenu : elle ne doit pas tourner sans fin après la fermeture.
3. Flèche du clavier pour faire défiler le bulletin : elle ne décolle pas.
4. Moins de mouvement : départ et retour immédiats, avec une coupe.
5. Auberge de fortune, voyage, page sans ruche : le doigt ne la fait pas voler.

## Structure des fichiers

| Fichier | Rôle |
|---|---|
| `moteur/src/scene/perch.ts` (créé) | Du replat d'une pièce à sa place, son cap et la vue |
| `moteur/src/free/around.ts` (créé) | Où elle peut voler, autour d'un village ou d'une halte |
| `moteur/src/free/glide.ts` (créé) | Décollage et pose : deux courbes de Bézier quadratiques |
| `moteur/src/free/home.ts` (créé) | Le retour : flèche, distance, « elle est rentrée » |
| `moteur/src/free/free.ts` | Le déroulé : posée, décolle, vole, se pose |
| `outils/budget-villages.mjs` | Le comptage de toute une zone, `--village` |

---

### Task 0 : mettre la branche à jour

- [ ] **1.** `rtk git merge feat/villages-3d` (au moins `17ade763` ; `e9268d52` essayé sans conflit).
- [ ] **2.** `rtk tsc --noEmit -p .` : aucune erreur.

### Task 1 : posée sur le replat d'un village, décoller et voler autour (page d'essai)

C'est la première version jouable : `?page=plateau&village=confluence`.

**Files :**
- Create : `moteur/src/scene/perch.ts`, `moteur/src/scene/perch.test.ts`, `moteur/src/free/around.ts`, `moteur/src/free/glide.ts`, `moteur/src/free/village.test.ts`
- Modify : `moteur/src/build/styles.ts`, `moteur/src/free/free.ts`, `moteur/src/bee/bee.ts`, `moteur/src/bee/poses.ts`, `moteur/src/scene/scene.ts`, `moteur/src/pages/plateau.ts`, `moteur/src/main.ts`, `traductions/fr.json`, `traductions/en.json`

**Interfaces — produit :**

```ts
// build/styles.ts : en mètres dans les axes du modèle, comme les lampes. `way` : le côté du vide, degrés depuis la façade, positif vers +x.
export type Ledge = { at: Triple; way: number };             // Piece gagne `ledge?: Ledge`
// scene/perch.ts
export type Perch = { pose: Pose; view: Framing };
export function perchOf(decor: Decor): Perch | null;         // null sans `ledge`, sans `up` de la tour, ou sans `land`
// free/around.ts
export type Around = Plateau & { off?: { x; y; z }; perch?: Perch };
export function overPerch(perch: Perch): Pick<Around, 'start' | 'off' | 'perch'>;
export function aroundPerch(tiles: ReadonlySet<string>, perch: Perch): Around | null;
// free/free.ts
createFree(texts, here: Around | null = null, { ahead, home, calm } = {})
//   .rest(there: Around | null) : où elle se repose et d'où elle peut partir ; le même objet tant que c'est le même lieu
//   .on : vrai du décollage à la pose
```

**Replats notés** (`at`, `way`) : moulin de Valensole `[2.89, 10.61, -0.84]` 90 ; tours : Confluence `[0, 12.27, 1.3]` 0, Durance `[0, 13.23, 2.6]` 0, Montélimar `[0, 8.96, 1.63]` 0, Zinc `[0, 10.09, 1.65]` 0, Tuffeau `[1.87, 4.41, -0.58]` 90.

**Ce que la rustine fait :** vue posée à 9 m et 0,65 rad au-dessus d'elle, le milieu du village derrière. Décollage en 1,4 s jusqu'à 6 m devant et 1,5 m plus haut, sans toucher à la carte des hauteurs, qui tient une tour à son sommet. Les hauteurs se chargent dès le repos.

- [ ] **1. Essais.** Applique `tache-1-essais.patch`. Ce qu'ils exigent :
  - `perch.test.ts`, pour **chaque** village de `DECORS` : replat plat à 10 cm près sur 1 m le long du vide × 80 cm, 1,9 m libres au-dessus, décollage et retour sans rien toucher, rien qui la cache, milieu du village dans l'image sur les cinq écrans. Une dalle en saillie ou une galerie autour de la tour passent toutes deux.
  - `village.test.ts` : « she stands on the ledge, the page ready, until the first gesture; then she is off, without a jump » (moins de 0,4 m par image) ; « an arrow of the keyboard sends her off too… two fingers that zoom do not » ; « off before the heights are known, she waits on her ledge, then goes » ; « Escape brings her home at once, with a cut; another place ends the flight ».
- [ ] **2.** `rtk node --test moteur/src/scene/perch.test.ts moteur/src/free/village.test.ts` : ÉCHEC, modules `perch.ts` et `around.ts` absents.
- [ ] **3. Code.** Applique `tache-1.patch`.
- [ ] **4.** `rtk tsc --noEmit -p .` : 0 erreur. `rtk node --test moteur/src/scene/*.test.ts moteur/src/free/*.test.ts moteur/src/bee/*.test.ts` : tout passe.
- [ ] **5. À l'œil.** `rtk npm run dev`, puis `?page=plateau&village=confluence`, `&village=zinc&ligne=chartres-paris`, `&village=tuffeau&ligne=chartres-paris&ciel=nuit`, et `?page=plateau` seul. Attendu : debout sur la tour, sans tasse, le village derrière ; la nuit elle y dort ; `?page=plateau` comme avant.
- [ ] **6.** Commit : `Vol libre d'un village, tâche 1 : posée sur le replat de la tour, elle décolle au premier geste (page d'essai)`.

### Task 2 : toutes les haltes ont leur zone, et le vrai coût de chacune

**Files :** Create : `moteur/src/free/around.test.ts`. Modify : `moteur/src/free/around.ts`, `outils/budget-villages.mjs`. Peut-être : `moteur/src/scene/scene.ts` (étape 6).

**Interfaces — produit :** `aroundHalt(line: Line, tiles: ReadonlySet<string>, halt: Halt): Around | null`, depuis sa chaise à l'auberge. L'outil : `node outils/budget-villages.mjs --village <style ou halte> [--ligne lyon-valensole] [--coeurs 1]`, code de sortie 1 s'il y a un dépassement.

- [ ] **1.** Applique `tache-2-essais.patch`. `around.test.ts` lit chaque dossier de `referentiel/lignes/`, sans aucun nom écrit : « around every halt and every village she may fly, and nowhere is she near the edge when she takes off » (plus de 800 m), et « every decor.json… is among DECORS ».
- [ ] **2.** `rtk node --test moteur/src/free/around.test.ts` : ÉCHEC, `aroundHalt` absent.
- [ ] **3.** Applique `tache-2.patch`, relance : tout passe (7 lignes, 26 haltes).
- [ ] **4. Compte**, un lieu après l'autre, un cœur, environ un quart d'heure chacun. Le comptage couvre toute la zone : tous les 250 m et 15°, à 8 m et à 70 m, téléphone et ordinateur, trois zooms, tous les 50 m là où il reste peu, plus la vue posée. Les lieux : les identifiants de chaque `villages.json` et le `style` de chaque `decor.json`.
- [ ] **5. Donne la vraie liste** des dépassements dans le rapport et dans `docs/passation.md` : lieu, triangles, appels, endroit. **N'allège aucun village** : c'est le travail de l'agent qui le tient.
- [ ] **6. Seulement si une halte sans village en 3D dépasse** : pendant le vol autour d'une gare, `wantedTiles` reçoit `leanLimits(false, upright)` (`moteur/src/stream.ts`) au lieu de rien, pour toutes ces haltes, sans exception nommée ; l'outil compte avec les mêmes limites ; un essai de `stream.test.ts` ou `scene.test.ts` le tient. Sinon, n'y touche pas.
- [ ] **7.** `rtk node outils/budget-plateau.mjs` : résultat inchangé. Commit : `Vol libre d'un village, tâche 2 : une zone autour de chaque halte, et le comptage de toute la zone`.

### Task 3 : le bord, une vitre

**Files :** Modify : `moteur/src/free/pilot.ts`, `controls.ts`, `around.ts`, `free.ts`, `moteur/src/bee/bee.ts`, `moteur/src/scene/scene.ts`, `traductions/*.json`. Test : `pilot.test.ts`, `village.test.ts`.

**Interfaces — produit :** `Below` gagne `margin?: number` (30 m sans rien dire) et `ceiling?: number` (70 m) ; `PilotState` gagne `bump` (secondes depuis la butée) ; `BUMP = 0.4` ; `FreeMoment.bump?: number` ; `Around` gagne `station?`, `axis?` et `margin?`, qui vaut 6 m autour d'un village.

**Ce que la rustine fait :** à 6 m du bord elle bute, recule un instant à 2 m/s, puis se retourne sur place et repart. Ses antennes se plaquent (additive pose, 0,4 s). « Ici s'arrête la carte. » s'affiche 4 s, une fois par vol. Plafond : `max(70, hauteur de la gare + 15)`.

- [ ] **1.** Applique `tache-3-essais.patch` : « near the edge of a village she meets it, once, goes back a breath and turns round; 30 m from it, as over the plateau, she never does » ; « the ceiling is that of the place, 70 m where it says nothing » ; « at the edge the page says where the map ends, once in a flight ».
- [ ] **2.** `rtk node --test moteur/src/free/*.test.ts` : ÉCHEC des trois.
- [ ] **3.** Applique `tache-3.patch`, relance avec `moteur/src/bee/*.test.ts` : tout passe, **y compris l'ancien « she turns round by herself 30 m before each edge »**.
- [ ] **4.** Commit : `Vol libre d'un village, tâche 3 : au bord elle bute et se retourne, « Ici s'arrête la carte. »`.

### Task 4 : retrouver la tour et s'y poser

**Files :** Create : `moteur/src/free/home.ts`, `home.test.ts`. Modify : `moteur/src/free/around.ts`, `free.ts`, `moteur/src/ui/free.ts`, `moteur/src/style.css`, `moteur/src/scene/scene.ts`, `moteur/src/scene/find.ts`, `traductions/*.json`. Test : `village.test.ts`.

**Interfaces — produit :**

```ts
export function wayHome(s: PilotState, home: Spot, shown: boolean): { angle: number; metres: number; higher: number } | null;
export const leftHome: (s: Spot, home: Spot) => boolean;             // plus de 12 m
export const isHome: (s: Spot, home: Spot, roof: number) => boolean; // moins de 6 m à plat
// Around gagne home?: 'tower' | 'inn' ; FreeMoment gagne station? et home? ; le panneau gagne show(said, thumb, way?) et tell(text)
```

**Ce que la rustine fait :**
- La gare et son village restent dessinés pendant le vol ; le tube, non.
- Au replat : l'anneau d'étincelles des objets du chemin (particle system de `find.ts`, réutilisé) et une colonne de lumière de 60 m (cylindre ouvert, alpha blending).
- Une flèche dès 25 m, cachée sous 20 : « Tour 240 m » ou « Auberge 240 m », et une seconde ligne au-delà de 10 m de hauteur. La touche G le dit à un lecteur d'écran.
- Revenue à moins de 6 m après s'être éloignée de 12, elle se pose en 1,2 s, le nez vers le vide.

- [ ] **1.** Applique `tache-4-essais.patch` : « home again she lands by herself, on her ledge, her nose to the void, and may go again » (moins de 0,6 m par image, sans coupe) ; `home.test.ts`, quatre cas : la flèche paraît à 25 m et part sous 20, 243 m donne 240 et 47 m donne 45, un retour à sa droite donne un angle positif, elle est rentrée par le haut comme par le côté.
- [ ] **2.** `rtk node --test moteur/src/free/village.test.ts moteur/src/free/home.test.ts` : ÉCHEC, `home.ts` absent.
- [ ] **3.** Applique `tache-4.patch`.
- [ ] **4.** `rtk node --test moteur/src/free/*.test.ts moteur/src/scene/*.test.ts moteur/src/ui/*.test.ts` : tout passe.
- [ ] **5. À l'œil,** `?page=plateau&village=durance` à 390 × 844 et 844 × 390 : la flèche ne couvre ni l'abeille ni le panneau, la colonne se voit au-dessus des toits. Elle rentre et se pose.
- [ ] **6.** Commit : `Vol libre d'un village, tâche 4 : la flèche, la colonne de lumière et l'anneau la ramènent, elle se pose seule`.

### Task 5 : la sortie du tube finit sur le replat, le départ en part

**Files :** Create : `moteur/src/acts/ledge.test.ts`. Modify : `moteur/src/acts/act.ts`, `exit.ts`, `join.ts`, `stage.ts`, `moteur/src/scene/station.ts`, `scene.ts`, `village.fake.ts`, `moteur/src/pages/animations.ts`, `moteur/src/pages/game.ts` (l'argument `line`), `traductions/*.json`. Test : `stage.test.ts`, `play.test.ts`, `perch.test.ts`, `village.test.ts`, `animations.test.ts`.

**Interfaces — produit :**

```ts
Halt.perch?: Perch                                                              // posé par haltOf
export function perchOn(line, s, perch): { place: Place; yaw: number; view: Framing }; // le replat dans les axes de la gare
exitOf(version, site?, kind?, ledge?: Ledge); joinOf(version, site?, kind?, ledge?: Ledge);
createStage(texts, sites, line, calm?)
```

**Ce que la rustine fait :** du quai elle vole au-dessus du village jusqu'au replat ; une halte modelée la montre posée dessus au repos. Le matin elle s'y étire, puis rejoint la porte. Là où il n'y a pas de tour, rien ne change. La scène à table reste entière, et les haltes sans village en 3D la jouent toujours.

- [ ] **1.** Applique `tache-5-essais.patch` : « at a halt with a tower she ends on its ledge, her nose to the void, and leaves from there » ; « on neither way does she jump: under 0.4 m and 0.2 rad between two pictures » (toutes les versions, tous les villages posés) ; « in the axes of a station a perch is the same place, the same nose and the same view ».
- [ ] **2.** `rtk node --test moteur/src/acts/*.test.ts moteur/src/scene/perch.test.ts` : ÉCHEC, `perchOn` absent.
- [ ] **3.** Applique `tache-5.patch`, relance avec `moteur/src/scene/*.test.ts moteur/src/pages/*.test.ts` : tout passe.
- [ ] **4. À l'œil,** `?page=animations&village=lyon`, `montelimar` et `mirabeau`, sortie et retour. À Montélimar, regarde le trajet du quai à la tour : **personne n'a vérifié qu'il ne traverse aucun toit** (Lyon et la Durance, si). S'il en traverse un, relève le point de passage `before` pour tous, avec un essai.
- [ ] **5.** Commit : `Vol libre d'un village, tâche 5 : elle sort du tube et se pose en haut de la tour, elle en repart`.

### Task 6 : dans le jeu

**Files :** Modify : `moteur/src/pages/game.ts`, `moteur/src/free/around.ts`, `free.ts`, `moteur/src/ui/moment.ts`, `moteur/src/style.css`, `outils/capture.mjs` (parcours `plateau`). Test : `village.test.ts`.

**Interfaces — consomme :** `aroundHalt`, `overPerch`, `perchOf`, `stationOf`, `free.rest`. **Produit :** `createMoment().show(label, busy, hint?)`.

**Ce que la rustine fait :**
- À chaque image, `free.rest(lieu)` : la halte où elle se repose ; à Valensole, le moulin une fois sortie ; rien pendant un acte, un moment rejoué, une naissance ou un voyage.
- Posée, l'écran reste celui d'aujourd'hui (bulletin, Feuille, choix de la halte), avec une ligne sous le bouton : comment décoller. Page rouverte : elle est sur le replat.
- En vol, le même bouton du moment est dans la barre. Pendant le choix elle fait du surplace. Partir de l'air : coupe, puis l'acte de retour depuis le replat.
- « Plateau », pendant qu'une sœur voyage : comme avant, et rentrer ramène à la sœur.

**Point d'accroche de l'énergie (4.4) :** `free.on` passe à vrai au décollage et à faux à la pose, à « Rentrer » ou au départ. Rien d'autre n'est préparé.

- [ ] **1.** Applique `tache-6-essais.patch` : la halte avec tour, le surplace pendant le choix, les coupes entre deux lieux, et les cinq essais de « Review Focus ».
- [ ] **2.** `rtk node --test moteur/src/free/village.test.ts` : ÉCHEC des nouveaux.
- [ ] **3.** Applique `tache-6.patch`. `rtk tsc --noEmit -p .` : 0 erreur. `rtk node --test moteur/src/free/*.test.ts moteur/src/ui/*.test.ts moteur/src/acts/*.test.ts` : tout passe.
- [ ] **4.** `rtk npm run build && node outils/capture.mjs --parcours plateau` : aucune ligne d'erreur. Regarde `replat`, `premiere`, `retour`, `nuit`, `visite`, `village` et `village-retour`. Ce parcours a été réécrit avec le code mais **n'a pas encore tourné** (la machine était prise) : `game.ts` n'est tenu que par les types et les essais de `free`. C'est donc l'étape qui compte ici.
- [ ] **5.** Commit : `Vol libre d'un village, tâche 6 : dans le jeu, elle se pose sur la tour et part au premier geste`.

### Task 7 : captures, budget final et documents

**Files :** Modify : `outils/capture.mjs`, `docs/passation.md`, `docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md` (7.1).

- [ ] **1.** Parcours `vue` : au repos dans un village en 3D, le doigt la fait décoller au lieu de tourner la vue. `waits()` la met donc à Orange (`rests(1, 186_400, 5)`), qui n'a pas de tour ; choisis ensuite une halte à portée d'Orange pour `leaveFor`.
- [ ] **2.** Parcours `animations` : le premier départ est à Lyon, depuis le replat. Reprends les instants de `stops` sur la durée réelle de l'acte (retour 4,4 à 10,4 s) et ajoute une arrivée à Montélimar, `arrivee-tour`, finie sur la tour (7,8 à 12,6 s).
- [ ] **3.** Lance `matin`, `soir`, `objet`, `auberge`, `plateau`, `vue`, `carte`, `reglages`, `route` et `animations`, un à la fois. Aucun ne doit signaler d'erreur ; regarde les images.
- [ ] **4.** `rtk node outils/budget.mjs`, `node outils/budget-plateau.mjs`, puis `node outils/budget-villages.mjs --village lyon`, `montelimar` et `mirabeau` : sous le budget, ou listés.
- [ ] **5.** `docs/passation.md` : ce qui marche, les dépassements, les choix de l'agent ci-dessous, ce qui reste à voir sur un vrai téléphone. Lexique 7.1, trois lignes : colonne de lumière (cylindre ouvert, alpha blending), courbe de Bézier quadratique (décollage et pose), additive pose (antennes à la butée).
- [ ] **6. Avec l'accord d'OshOEz seulement**, ajoute à l'étape 3 de `.claude/skills/creer-village/SKILL.md` : « Repère le replat de la tour, dalle ou galerie, et note-le dans la fiche de style : `ledge: { at: [x, y, z], way }`, en mètres dans les axes du modèle comme les lampes ; `way` est le côté du vide, en degrés depuis la façade, positif vers +x. Il faut 1 m de plat le long du vide sur 80 cm, et 1,9 m libres au-dessus. S'il manque, corrige le modèle. » Le skill renvoie déjà à l'essai, pas encore à la donnée.
- [ ] **7.** `rtk node outils/check.mjs` : vert. Commit : `Vol libre d'un village, tâche 7 : captures, budget et passation`.

---

## Choix de l'agent

OshOEz peut corriger chacun.

| Choix | Raison |
|---|---|
| Premier geste : doigt glissé de 8 px, doigt levé, ou flèche du clavier | Le pincement zoome encore. Prix : posée dans un village, la vue ne se tourne plus au doigt |
| Debout sur le replat le jour, sans tasse ; assise endormie la nuit | Le repos se voit sans la table. Sur la fiche, bulletin, Feuille et choix de la halte sont ceux d'aujourd'hui |
| En vol, le bouton du moment passe dans la barre et ouvre la même carte | Un seul choix de halte dans le jeu. Il montre la Feuille d'abord si elle n'est pas lue, comme au sol |
| Vue posée calculée : 9 m, 0,65 rad, à l'opposé du village | 0,6 échoue à la Durance, 0,7 à Zinc ; aucune donnée de plus par village |
| Décollage 1,4 s et pose 1,2 s hors de la carte des hauteurs | Elle tient une tour à son sommet : elle jetterait l'abeille en l'air |
| Flèche dès 25 m, cachée sous 20 ; arrondi à 5 puis 10 m | Conception 4.3 ; elle ne clignote pas |
| « Tour » aussi pour le moulin de Valensole | Un seul mot à traduire |
| Auberge de fortune : pas de vol libre | Pas de village, et les règles n'y promettent rien |
| Le gag de la porte et la chaise qui bascule restent aux haltes sans tour ; sur une tour, la version « première fois » n'a pas la nacelle qui part sans elle | Elle ne prend plus la nacelle pour descendre |
| Les hauteurs se chargent dès le repos | Elle répond au premier geste. Prix : les carreaux de la zone sont téléchargés même si elle ne vole pas |
| « Plateau » disparaît une fois arrivée à Valensole | Elle est déjà posée dessus |

**Limites connues.** Elle traverse la gare et les maisons en bois des haltes sans village en 3D : la carte des hauteurs ne les connaît pas. Les villages modelés pas encore posés n'ont pas de replat noté : l'essai échouera le jour où on les pose sans `ledge`. D'après une mesure
plus ancienne, la tour du Comtat est trop étroite (0,3 m), celle du Doubs n'a rien trouvé ; le Beffroi et l'Anse des Brisants ont une galerie, à mesurer.

**Hors du plan.** L'énergie dehors (4.4, côté serveur), l'intérieur de l'auberge, l'allègement des villages.
