# Les animations, lot A : la gare — plan de construction

> **Pour les agents qui exécutent :** SOUS-SKILL OBLIGATOIRE : superpowers:subagent-driven-development (recommandé) ou
> superpowers:executing-plans, tâche par tâche. Les étapes sont des cases à cocher (`- [ ]`).

**But :** l'abeille sort du tube par une porte et rejoint une auberge posée dehors, puis repart par le même chemin, et OshOEz rejoue tout cela
d'un bouton sur `?page=animations`.

**Architecture :** un acte est un tableau de repères, lu par une fonction pure (`stagedAt`) ; un lecteur (`createPlayer`) le déroule, le passe et
le finit ; la scène reçoit le résultat dans `Moment.staged` et place l'abeille, la caméra, la porte et les anneaux. La gare, l'auberge et la porte
se posent toutes par une seule fonction, `placeAt`, donc le dernier repère d'un acte et l'image suivante du jeu tombent au même endroit.

**Technique :** TypeScript 7, three.js 0.188 (TSL), Vite 8, `node --test`, playwright-core pour les images. Rien de nouveau.

**Conception :** `docs/superpowers/specs/2026-12-28-animations-design.md` (« la conception »), sections 1 à 5, 7, 8 (lot A) et 9. Là où les
« Décisions du plan » s'en écartent, elles l'emportent : chacune vient d'une vérification dans le code.

Tout ce qui n'est pas attribué à OshOEz est un choix de l'agent.

**Deux parties.** Les tâches 1 à 10 ne dépendent de rien et se construisent d'abord. Les tâches 11 à 13 attendent la fusion du lot 1 des
villages **et** le feu vert de celui qui orchestre.

## Décisions du plan

Ce que la conception affirme et que le code dément :

1. **Le repli du budget change.** « Un seul carreau complet au lieu de trois » n'allège pas : un carreau de niveau 1 est un seul mesh, jamais
   découpé au cadre. Calculé à la caméra habituelle : Lyon passe de 415 000 à 479 000 triangles, Orange de 497 000 à 579 000. Le repli devient **un
   carreau complet et une portée de 1 000 m** au lieu de 2 500 (au-delà, le relief lointain) : calculé à chaque repère des deux actes longs,
   aux seize villages, téléphone droit et couché, ordinateur : 435 000 triangles et 130 appels au plus. Il reste la place de la gare. **À montrer.** *Changé à la
   construction : un seul carreau complet pour tout acte, dès sa première image ; la portée de 1 000 m en ville seulement ; voir `docs/passation.md`.*
2. **La porte s'ouvre vers l'intérieur : du quai, on la pousse.** La conception écrit « elle tire » au retour, ce qui est impossible. Au retour,
   pose `push`, et la porte cède du premier coup : elle a appris. La plaque « TIREZ » n'est qu'à l'intérieur. **À montrer.**
3. **Le centre de la porte est 1,4 m devant l'axe de la gare.** À l'aplomb de l'axe, le battant de 2,4 m la balayait. Elle se range derrière la
   poignée avant de tirer. Les repères de la tâche 1 ont été calculés : jamais moins de 0,7 m entre son axe et le battant.
4. **Au retour, la caméra ne tourne pas de 1,7.** Ce nombre est celui du miroir d'une abeille qui vole ; assise, elle est déjà face à la vue, et
   1,7 la montrerait de profil. Même direction qu'au repos, plus basse : `tilt` −0,15, `back` 5.
5. **Le freinage est un ease-out**, pas un ease-in-out : 9 m en 2,4 s partent à 7,5 m/s, la vitesse du vol (6,9). Un ease-in-out l'arrêterait net
   avant de la relancer. `Cue` gagne `ease`.
6. **`ahead` se mesure le long de la ligne**, et `up` depuis sa hauteur à cet endroit : le premier repère de la sortie est alors exactement la
   pose du vol, même dans un virage. La gare, le quai et l'auberge sont d'aplomb ; la porte suit la pente du tube (0,15 rad à Cavaillon).
7. **Les temps d'une boucle de vol restent à l'heure de l'air.** Seules les poses jouées une fois (`push`, `pull`, `puzzled`, `stretch`, `glance`,
   `taken`) ont leur horloge ; sinon `cruise` sauterait au raccord avec le vol.

Ce que la conception laisse ouvert :

8. **Une gare est un `Halt = { s, name }`** dans `Moment.station`, au lieu d'un nombre : l'enseigne a besoin du nom. Au repos
   sans gare donnée, la scène en pose une sans nom ; le jeu d'avant la partie 2 continue donc de marcher, avec l'auberge déjà dehors.
9. **Sans exploration, la sortie finit assise.** Les durées de la conception (9,4 ; 5,2 ; 3,6 s) vont jusqu'au vol sur place dehors ; 1,2 s de plus
   la mènent à sa chaise. « Explorer » et « À l'auberge » ne paraissent pas dans ce lot.
10. **Cinq versions, les mêmes pour les deux actes** : `long` (la première fois), `wink` (une étape sur six), `short`, `quick`, `calm`. Au retour,
    `quick` est le départ en journée et `short` celui du matin ; `wink` joue à toute heure une étape sur six, sinon le déséquilibre ne reviendrait
    presque jamais.
11. **Le voile et les images fixes suivent l'horloge des images**, pas une transition CSS : une capture tombe toujours au même endroit.
12. **« D'un toucher » veut dire partout** : `#act` couvre l'écran et reçoit le doigt. Un toucher dans les 0,7 premières secondes ne passe rien : c'est
    la fin du double toucher qui a lancé l'acte (`DOUBLE`, comme `ui/moment.ts`).
13. **La règle du quai** : l'auberge et la gare restent en place après son départ jusqu'à 60 m, dans la scène et non plus dans `terrace.ts`.
14. **Pendant un acte et au repos, le tube est fixe et ses anneaux sont au sol** ; pendant l'aspiration il la suit. Le recul de 20 m est un
    uniform, pas un déplacement du groupe : la porte reste au point de tangence, donc ajustée même à Manosque.
15. **L'aspiration est une fonction du temps et de la position réelle**, `pulled`, hors du tableau de repères : elle finit à la position réelle par
    construction, quelle que soit la vitesse.
16. **Orange est à la fin de la partie 1** (tâche 10). Jusque-là, `&village=orange` montre la gare dans les murs du théâtre : c'est attendu.

## Global Constraints

- **Une animation est un habillage** : la position, l'énergie et le départ sont décidés par le serveur et ne dépendent jamais de sa fin. Tout se passe
  d'un toucher, d'Échap ou du bouton « Passer », et passer mène au même état que regarder.
- **« Moins de mouvement »** (`prefers-reduced-motion`) : la version `calm`, sans mouvement de caméra, sans gag, sans vitesse. Chaque temps est dit au
  lecteur d'écran par un `role="status"`. Tout marche au clavier. Téléphone à 390 px comme ordinateur. Les deux rendus, Texture et Poly.
- **Budget** (`moteur/src/budget.ts`) : 450 000 triangles et 150 appels de dessin, pendant chaque plan, gare comprise. La gare, la porte et la tasse
  posée ajoutent 6 000 triangles et 12 appels au plus, ombres comprises.
- **Les gags** jouent la première fois, puis une étape sur six (`stage % 6 === 0`) ; vue cent fois, une animation reste courte : 3,6 s jusqu'à
  dehors, 3,4 s pour repartir.
- Aucun texte joueur en dur : `traductions/fr.json` et `en.json`, mêmes clés, mêmes `{trous}`. Aucun son.
- Aucune dépendance nouvelle, aucun modèle 3D importé : des boîtes à facettes, des bois de `terrace.ts`, du papier, de l'encre et du miel de
  `style.css:7-9`. Les mêmes objets dans les deux rendus.
- Chaque technique de rendu adoptée est nommée au lexique 7.1 de `docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md`, sous « Techniques de la
  gare (choix de l'agent), pas encore mesurées sur un téléphone », par la tâche qui l'adopte.
- Tout objet entre dans la scène visible au départ (`scene.ts:187-190`), pour que ses shaders soient compilés avant la première image.
- **Interdits en partie 1** : `moteur/src/pages/game.ts`, `moteur/src/ui/moment.ts`, `moteur/src/ui/birth.ts`, `outils/capture.mjs`.
- TDD pour toute logique : un test rouge d'abord. Le dessin et le jeu d'acteur se jugent à l'image : **l'exécutant ouvre et regarde chaque planche**
  avant de committer, et règle les durées, angles et couleurs qui ne vont pas, sans casser les tests de la tâche 1.
- À la fin de chaque tâche : `git add -A && node outils/check.mjs` vert (il relance `npm test`, les types et la fabrique), et `?page=animations` marche
  (dès la tâche 3). Un commit par tâche, en français ; jamais `--no-verify`.
- Code, noms et commentaires en anglais ; documents en français. Aucun nom de personne ; le mainteneur est OshOEz.
- Hors du lot : vol libre près des villages, zone, flèche, énergie dehors (B) ; Gazette et tutoriel (C) ; journal en 3D (D). Rien n'est préparé pour eux.

## Review Focus

1. **Le doigt qui a lancé l'acte le touche une seconde fois** : il ne le passe pas. → tâche 4, « the end of a double touch does not skip ».
2. **Le téléphone s'éteint pendant l'acte** : au retour elle est où l'acte finit, sans reprise ni image figée. → tâche 4, « a page that slept ends the act ».
3. **Vent de face à 5 km/h** : le tube la prendrait avant que la vraie abeille ait atteint la porte ; elle attend, ne recule jamais, et finit à sa
   place. → tâche 1, « the tube takes her to where she truly is » ; tâche 3, « at 5 km/h she waits for herself ».
4. **Le joueur avait tourné ou zoomé la vue** : l'acte est cadré quand même. → tâche 3, « a turned view does not frame an act ».
5. **À 390 px la plaque « TIREZ » ne se lit pas, ou l'abeille la cache** : le gag n'existe plus. → tâche 6, « on a phone the plate is read above her head ».
6. **Une auberge de fortune n'a pas de nom** : ni « sous null », ni ligne vide sur l'enseigne. → tâche 4, « without a name it says so » ; tâche 5, « the sign ».
7. **Les polices arrivent après l'enseigne** : elle est repeinte. → tâche 5, « the sign waits for its letters ».

## Les fichiers

| Fichier | Rôle |
|---|---|
| `moteur/src/acts/act.ts` (nouveau) | `Cue`, `Staged`, `stagedAt`, `pulled`, `veilAt`, le choix de la version. Pur |
| `moteur/src/acts/exit.ts`, `join.ts` (nouveaux) | Les tableaux de repères. Des données |
| `moteur/src/acts/play.ts` (nouveau) | Le lecteur : dérouler, passer, dire, voiler |
| `moteur/src/scene/station.ts` (nouveau) | `placeAt`, les cotes, le quai, l'enseigne, l'horloge, la porte |
| `moteur/src/scene/{terrace,tunnel,scene}.ts` | L'auberge suspendue ; le trou, le recul et l'onde ; `staged` |
| `moteur/src/bee/{poses,bee}.ts` | Six poses, et une pose jouée à la place du repos |
| `moteur/src/pages/animations.ts` (nouveau) | La page d'essai |
| `outils/capture-animations.mjs` (nouveau) | Les planches. En partie 2, `--parcours animations` la complète dans `capture.mjs` |

---

# Partie 1 : la gare et sa page d'essai

### Task 1: Le jeu d'un acte, en fonctions pures

**Files:**
- Create: `moteur/src/acts/act.ts`, `moteur/src/acts/exit.ts`, `moteur/src/acts/join.ts`, `moteur/src/acts/act.test.ts`
- Modify: `moteur/src/bee/poses.ts`

**Interfaces:**
- Produces:
  ```ts
  // bee/poses.ts — POSES gains push, pull, puzzled, stretch, glance, taken: here all { fade: 0.3, at: hover, once: true }, Task 7 acts them
  export type PoseName = keyof typeof POSES;                 // the entries gain `once?: true`: played from its start, by its own clock
  // acts/act.ts
  export type Place = [right: number, up: number, ahead: number]; // metres from the line, `ahead` along it from the axis of the station
  export type Framing = Aim & { back: number };
  /** What holds at an instant; `posture`, `say` begin there. yaw: radians from the line, positive to her left. door: 0 shut, 1 open by 100°. chair: radians, tipped backwards. wave: metres ahead that the light of the rings has reached. `ease`: how she comes TO this cue, both ends slow when absent. */
  export type Cue = { at: number; place: Place; yaw: number; posture: PoseName | 'rest'; view: Framing; door?: number; chair?: number; wave?: number; ease?: 'in' | 'out'; say?: string };
  /** `posture.at`: seconds since it began. `long`: how much the tube stretches her, 1 for none. */
  export type Staged = { place: Place; yaw: number; posture: { name: PoseName | 'rest'; at: number }; view: Framing; door: number; chair: number; wave: number | null; long: number };
  export function stagedAt(cues: Cue[], seconds: number, stills?: boolean): Staged; // stills: the last cue begun, nothing between
  export function pulled(since: number, lasts: number, real: number): number;       // metres ahead of the axis; `real`: where she truly is, 0 or more
  export const VEIL = 0.25;                                                         // seconds to go up, and to come down
  export const veilAt = (fromCut: number): number;                                  // 1 at the cut, 0 at VEIL from it on either side
  export type Version = 'long' | 'wink' | 'short' | 'quick' | 'calm';
  export function exitVersion(o: { seen: number; stage: number; calm: boolean }): Version;                   // seen: exits already played on this device
  export function joinVersion(o: { seen: number; stage: number; morning: boolean; calm: boolean }): Version; // seen: long ones only
  // acts/exit.ts: EXIT, and acts/join.ts: JOIN — Record<Version, Cue[]> ; PULL: Record<Version, number> in join.ts
  ```

- [ ] **Step 1: Écrire les tests rouges** dans `act.test.ts`

  ```ts
  const PLAYED = ['long', 'wink', 'short', 'quick'] as const;
  test('between two cues everything glides, a posture keeps its clock, and past the last cue nothing moves', () => {
    // stagedAt(EXIT.long, 0) is its first cue, and at 60 s its last; at 3.7 the posture is { name: 'push', at: 0.7 }: five cues in a row are one push
    // ease 'out' at half way is 0.75 of the way, 'in' 0.25, none 0.5; a wave is null unless both cues around have one; door and chair are 0 when absent
  });
  test('no act jumps: under 0.4 m and 0.2 rad between two pictures at 60 per second', …);           // the eight PLAYED ones; cues in strict order of `at`
  test('the acts last what the conception says', () => {
    // instants of the cue at LOW: long 9.4, short 5.2, quick 3.6. End of EXIT: 10.6, 7.2, 6.4, 4.8, 2.4. JOIN + PULL: 8, 5.6, 4.6, 3.4, 2.4
  });
  test('each act begins where the other ends: on the line, 9 m before the axis, or on her chair', () => {
    // the PLAYED ones. EXIT[v][0]: place [0,0,-9], yaw 0, view WAY; EXIT[v].at(-1): place INN, yaw ≡ SEATED, posture 'rest', view WAY; JOIN[v][0].place INN; JOIN[v].at(-1): AXIS, yaw ≡ 0 modulo a whole turn
  });
  test('she goes through the door and not through the wall, the panel, the platform nor the eaves', () => {
    // every 1/60 s of the eight, in metres of the station: her axis is 0.65 or more from the panel, a segment of 2.4 from the hinge (-3.28, 2.6) at door × 100°;
    // over up −1.5, 0.65 or more from the wall right = −3.28 outside 0.2 < ahead < 2.6; a box 0.9 wide, from up −0.78 to +0.70 (+0.3 on both when she hovers), meets neither
    // the platform [−5.85..−3.45, −1..−0.9, 0.1..2.7], nor the eaves [−9.4..−6.35, −1.9..−1.3, −1.65..3.45], nor the table [−6.72..−6.1, −4.4..−3.67, −0.32..0.32], nor the sign [−5.85..−3.45, 0.3..1.5, 2.7..2.8]
  });
  test('the tube takes her to where she truly is, and never back', () => {
    for (const speed of [5, 25, 60]) { // km/h: real(t) = 1 + speed / 3.6 * t
      // pulled(0, 2.1, real) = 0; pulled(2.1, 2.1, real) === real, to the last digit; it never goes down in 126 pictures; past 2.1 s it is `real`
    }
  });
  test('the veil covers the cut', …);  // veilAt(0) 1, veilAt(±0.125) 0.5, veilAt(±0.25) 0, veilAt(-9) 0
  test('which version of the exit', …);
  // calm first, whatever the rest. seen 0 → long, even at stage 6; stage 6, 12 → wink; seen 1..3 → short; seen 4 → quick (the fifth time)
  test('which version of the way back', …);
  // calm first. morning: seen 0 → long, stage 6 → wink, else short. Not morning: stage 6 → wink, else quick, even when seen is 0
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/acts/act.test.ts`
- [ ] **Step 3: Écrire les tableaux.** Ils ont été calculés contre les tests ci-dessus (pas maximal 0,33 m, battant à 0,73 m) ; les durées se règlent plus
  tard à l'image, tant que les tests passent.

  ```ts
  // moteur/src/acts/act.ts
  export const LEFT = Math.PI / 2, SEATED = Math.PI + 0.3, RIGHT = 1.5 * Math.PI, ROUND = 2 * Math.PI; // yaws: she always turns to her left, once round in all
  export const WAY = { turn: 0, tilt: 0, back: 5.2 }; // the usual view
  export const AXIS: Place = [0, 0, 0], INSIDE: Place = [-2.1, 0, 1.4], ASTERN: Place = [-6, 0.1, -2.6], LOW: Place = [-6.6, -2.9, -3.2], INN: Place = [-7.5, -3.2, 0];
  // moteur/src/acts/exit.ts
  const PUSH: Place = [-2.5, 0, 0.7], HANDLE: Place = [-2.6, 0, -0.45], BACKED: Place = [-2, 0, -1], DECK: Place = [-5, 0.1, 1.4], OVER: Place = [-7.5, -2.9, -0.3];
  const AT_DOOR = { turn: 1.2, tilt: 0.15, back: 6 }, OPEN = { turn: 0.5, tilt: 0.15, back: 7 }, DOWN = { turn: 0, tilt: 0.35, back: 7 };
  const brake = (stop: number): Cue[] => [
    { at: 0, place: [0, 0, -9], yaw: 0, posture: 'cruise', view: WAY, say: 'act.exit.brake' },
    { at: stop, place: AXIS, yaw: 0, posture: 'hover', view: WAY, ease: 'out' }];
  const pull = (at: number, open: number): Cue[] => [
    { at, place: HANDLE, yaw: LEFT, posture: 'pull', view: AT_DOOR, say: 'act.exit.door' },
    { at: open, place: BACKED, yaw: LEFT, posture: 'cruise', view: AT_DOOR, door: 1 }];
  const leave = (inside: number, deck: number, astern: number, low: number): Cue[] => [
    { at: inside, place: INSIDE, yaw: LEFT, posture: 'cruise', view: OPEN, door: 1, ease: 'in' },
    { at: deck, place: DECK, yaw: LEFT, posture: 'hover', view: OPEN, door: 1, ease: 'out', say: 'act.exit.out' },
    { at: astern, place: ASTERN, yaw: 2.6, posture: 'hover', view: DOWN, ease: 'in' },
    { at: low, place: LOW, yaw: SEATED, posture: 'hover', view: DOWN, ease: 'out' },
    { at: low + 0.8, place: OVER, yaw: SEATED, posture: 'rest', view: WAY },
    { at: low + 1.2, place: INN, yaw: SEATED, posture: 'rest', view: WAY }];
  const shove = (at: number, door = 0): Cue => ({ at, place: PUSH, yaw: LEFT, posture: 'push', view: AT_DOOR, door });
  export const EXIT: Record<Version, Cue[]> = {
    long: [...brake(2.4), shove(3), shove(3.4, 0.005), shove(3.5), shove(4, 0.005), shove(4.1), { ...shove(4.4), posture: 'puzzled' }, { ...shove(4.9), posture: 'puzzled' }, ...pull(5.2, 6), ...leave(6.6, 7.2, 8.3, 9.4)],
    wink: [...brake(2), { ...shove(2.4), place: HANDLE }, ...pull(3.2, 3.8), ...leave(4.3, 4.8, 5.4, 6)],
    short: [...brake(2), ...pull(2.4, 3), ...leave(3.5, 4, 4.6, 5.2)],
    quick: [...brake(1.6), ...pull(1.8, 2.1), ...leave(2.4, 2.7, 3.15, 3.6)],
    calm: [
      { at: 0, place: AXIS, yaw: 0, posture: 'hover', view: WAY, say: 'act.exit.brake' },
      { at: 0.6, place: AXIS, yaw: 0, posture: 'hover', view: WAY, say: 'act.exit.door' },
      { at: 1.2, place: LOW, yaw: SEATED, posture: 'hover', view: DOWN, say: 'act.exit.out' },
      { at: 2.4, place: LOW, yaw: SEATED, posture: 'hover', view: DOWN }],
  };
  // moteur/src/acts/join.ts
  const DOORSTEP: Place = [-4.4, 0.1, 1.2];
  const FACE = { turn: 0, tilt: -0.15, back: 5 }, RISE = { turn: 0, tilt: 0.2, back: 6 }, IN = { turn: 0, tilt: -0.1, back: 5.2 };
  const seat = (at: number, posture: Cue['posture'], chair = 0): Cue => ({ at, place: INN, yaw: SEATED, posture, view: FACE, chair });
  const rise = (at: number, low: number, astern: number, step: number, say: string): Cue[] => [
    { ...seat(at, 'hover'), say },
    { at: low, place: LOW, yaw: 4, posture: 'hover', view: RISE, ease: 'in' },
    { at: astern, place: ASTERN, yaw: RIGHT, posture: 'hover', view: RISE, ease: 'out' },
    { at: step, place: DOORSTEP, yaw: RIGHT, posture: 'push', view: RISE }];
  const enter = (open: number, inside: number, axis: number, taken: number): Cue[] => [
    { at: open, place: DOORSTEP, yaw: RIGHT, posture: 'hover', view: RISE, door: 1, say: 'act.join.in' },
    { at: inside, place: INSIDE, yaw: RIGHT, posture: 'hover', view: IN, door: 1, ease: 'in' },
    { at: axis, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, door: 0.6, ease: 'out', wave: 0 },
    { at: taken, place: AXIS, yaw: ROUND, posture: 'taken', view: IN, wave: 70, say: 'act.join.gone' }];
  const topple = [seat(1.4, 'stretch'), seat(1.8, 'stretch', 0.105)];
  export const JOIN: Record<Version, Cue[]> = {
    long: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, seat(2.2, 'glance'), ...rise(3, 3.5, 3.95, 4.4, 'act.join.rise'), ...enter(4.7, 5.05, 5.4, 5.9)],
    wink: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...topple, ...rise(2.2, 2.6, 3, 3.4, 'act.join.rise'), ...enter(3.65, 3.95, 4.25, 4.4)],
    short: [{ ...seat(0, 'stretch'), say: 'act.join.up' }, ...rise(1.2, 1.6, 2, 2.4, 'act.join.rise'), ...enter(2.65, 2.95, 3.25, 3.4)],
    quick: [...rise(0, 0.4, 0.8, 1.2, 'act.join.rise'), ...enter(1.45, 1.75, 2.05, 2.2)],
    calm: [
      { at: 0, place: DOORSTEP, yaw: RIGHT, posture: 'hover', view: RISE, say: 'act.join.rise' },
      { at: 1.2, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.in' },
      { at: 2.4, place: AXIS, yaw: ROUND, posture: 'hover', view: WAY, say: 'act.join.gone' }],
  };
  export const PULL: Record<Version, number> = { long: 2.1, wink: 1.2, short: 1.2, quick: 1.2, calm: 0 }; // seconds
  ```
- [ ] **Step 4: Écrire `act.ts`** jusqu'au vert. `pulled` = `real` × ease-in-out(`since / lasts`).
- [ ] **Step 5: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 6: Commit** — « Écrit le jeu des deux actes : la sortie du tube et le retour, en repères »

---

### Task 2: L'auberge sort du tube

**Files:**
- Create: `moteur/src/scene/station.ts`, `moteur/src/scene/station.test.ts`
- Modify: `moteur/src/scene/terrace.ts` (`boards`, `show`), `moteur/src/scene/scene.ts` (`Moment`, `set`, `show`), `moteur/src/scene/{terrace,scene}.test.ts`

**Interfaces:**
- Consumes: `Place`, `INN` (tâche 1).
- Produces:
  ```ts
  // station.ts
  export type Halt = { s: number; name: string | null };                       // name: null at an inn of fortune
  export const BEFORE = 9;                                                     // metres from the halt to the axis of its station: what she takes to brake
  export function placeAt(line: Line, s: number, place: Place): Pose;          // from poseAt(line, s + BEFORE + ahead), moved sideways on the level; keeps its heading and pitch
  // scene.ts
  Moment gains `station?: Halt`                                                // the station to show; at rest without one, an unnamed station at `s`
  // terrace.ts
  show(at: Pose | null, steam: boolean, chair?: number): void                  // null hides it
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // station.test.ts
  test('a place is counted from the line: ahead along it, right and up from there', () => {
    // on ligne.json, at s = 0, 63_300, 301_600: placeAt(line, s, [0,0,-9]) equals poseAt(line, s) to 1e-9, x, y, z, heading and pitch;
    // placeAt(line, s, [-7.5,-3.2,0]) is 7.5 m to the left of poseAt(line, s + 9), measured on the map with yawOf, and 3.2 m lower
  });
  // terrace.test.ts: shown at a pose, hidden by null; steam only when told; five draw calls at most (the cup on the table comes in Task 8), 900 triangles at most;
  //   no box reaches lower than 0.3 m under the floor: the stilts are gone
  // scene.test.ts — `away()` of the two tests about the zoom at rest is now measured from placeAt(line, S, INN)
  test('she rests outside the tube, seen from the same place, and flies on the line', …); // rest 'coffee': the bee's group at placeAt(line, S, INN); no rest: at poseAt(line, S)
  test('at rest the card shows the landscape through the tube; in flight it shows the tube alone', …); // view 'tunnel': the tiles' groups and the far relief visible with rest, hidden without; 'vision' at rest: no tube
  test('the inn stays behind her until she is 60 m away, and a cut takes it at once', …); // rest at S, then flight at S+20, S+68 (dt 0.02): there; S+70: gone; back to S+20: still gone; rest again then a cut to S+20: gone
  test('at Valensole nothing changes', …);                                       // rest 'arrived': no terrace, her pose is poseAt(line, line.length)
  ```
- [ ] **Step 2: Les voir échouer** — `node --test "moteur/src/scene/*.test.ts"`
- [ ] **Step 3: `station.ts` et `scene.ts`.** Dans `set`, `standing: Halt | null` suit la décision 13 : `moment.station`, sinon `{ s, name: null }` quand `rest` est
  `coffee` ou `sleep`, sinon la dernière jusqu'à 60 m après son axe, `null` après une coupe ou en vol libre. Assise, `pose` devient `placeAt(line, s, INN)` avant tout le
  reste : la caméra, la vapeur, les carreaux suivent sans autre changement. La vue `tunnel` devient `vision-tube` tant qu'elle est assise ; `outside` se calcule
  après. Le tube et la pluie reçoivent la pose de l'axe, `placeAt(line, s, AXIS)`, pas la sienne.
- [ ] **Step 4: `terrace.ts`.** Retirer les quatre pilotis et leur `shortcut`. Deux haubans vers la paroi, un devant et un derrière (`z` = `AHEAD + 0.15` et
  `BACK - 0.15`) : de (0,95 ; 1,30) à (4,60 ; 1,90) dans ses axes, soit une boîte de 3,70 × 0,06 × 0,06 inclinée de 0,163. `show` ne garde plus de place :
  c'est la scène qui la dit.
- [ ] **Step 5: Vérifier** — `git add -A && node outils/check.mjs` ; puis `node outils/capture.mjs --page tenues --tenue acc-bob --pose cafe` : la terrasse a
  ses haubans et plus de pilotis. Le reste se voit à la tâche suivante.
- [ ] **Step 6: Commit** — « Pose l'auberge dehors, suspendue sous le tube »

---

### Task 3: La page d'essai, et le premier acte à l'écran

**Files:**
- Create: `moteur/src/acts/play.ts`, `moteur/src/acts/play.test.ts`, `moteur/src/pages/animations.ts`, `moteur/src/pages/animations.test.ts`, `outils/capture-animations.mjs`
- Modify: `moteur/src/scene/scene.ts`, `moteur/src/scene/scene.test.ts`, `moteur/src/bee/bee.ts`, `moteur/src/main.ts` (la route `animations`), `moteur/src/style.css`,
  `traductions/{fr,en}.json`, `docs/passation.md` (une phrase : l'adresse et l'outil)

**Interfaces:**
- Consumes: tâches 1 et 2.
- Produces:
  ```ts
  // scene.ts: Moment gains `staged?: Staged`, which needs `station`
  // bee.ts: update(seconds, dt, roll, wind, rest?, played?: { name: PoseName; at: number; long: number })   — SCALE is stretched by `long` on her length, and by 1/√long on the two others
  // play.ts
  export type Act = { cues: Cue[]; stills: boolean; pull: number };                                           // pull: seconds, 0 for none
  export type Picture = { staged: Staged; cut: boolean };
  export function createPlayer(texts: Texts): {
    box: HTMLElement; readonly on: boolean;
    start(act: Act, name: string | null, done?: () => void): void;                                            // name: of the village, for the words
    stop(): void;                                                                                             // at once, no veil: the hive is gone
    next(seconds: number, real?: number): Picture | null;                                                     // real: s − halt.s − BEFORE, where she truly is
    back(): boolean;                                                                                          // true once: the picture after the act must cut
    drawn(pending: number): void };
  // pages/animations.ts
  export function createActs(texts: Texts, line: Line, villages: Village[], query: URLSearchParams): Director & { view(): View };
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // play.test.ts, with fakePage() and fr.json
  test('it waits for the landscape, four seconds at most, on its first picture', …); // drawn(5): next(1) four times gives the staged of 0; the fifth has moved. drawn(0): it moves at the next picture
  test('it ends by itself, once: null, `done` called once, `back` false', …);      // EXIT.quick by steps of 0.1
  test('at 5 km/h she waits for herself, then the tube takes her', () => {
    // JOIN.quick, pull 1.2, real(t) = -9 + 5/3.6 t by steps of 1/60: place[2] stays 0 until real >= 0, never goes down after, and the last picture is within 0.05 m of real
  });
  test('too far for the tube: over 300 m at the moment it takes her, it cuts', …); // real = 301: null at once after the last cue, back() true
  // animations.test.ts
  test('three villages, day or night, five versions, two acts: each button replays at once', () => {
    // buttons: Traboule-Miel, Boucle-d’Ambre, Passe-du-Dard; Jour, Nuit; Longue, Clin d’œil, Courte, Éclair, Calme; La sortie, Le retour. aria-pressed on the chosen ones; the first Moment has a `staged` and the station of Lyon
    // a click on Nuit, a village or a version replays the last act there. After the exit: rest 'coffee' by day, 'sleep' by night, at the s of the village. After the way back: no rest, s > the axis, and it grows
  });
  test('the address chooses: ?village=orange&heure=nuit&version=courte&acte=retour&vitesse=5', …);
  // scene.test.ts
  test('an act places her, turns her, and frames her from the line', () => {
    // staged = stagedAt(EXIT.long, 4.8), dt 0: the bee's group at placeAt(line, S, staged.place), rotation.y = yawOf + π + π/2; the view 6 m away; view 'tunnel' draws the landscape
  });
  test('a turned view does not frame an act', …); // turn(200, 0), zoom(1.5), then a staged picture: the same view as without
  test('the end of the exit is the picture of the rest that follows', …); // the bee and the view: under 1 mm apart between stagedAt(EXIT.long, 10.6) and rest 'coffee', both cut
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/acts/play.test.ts moteur/src/pages/animations.test.ts moteur/src/scene/scene.test.ts`
- [ ] **Step 3: La scène.** Avec `staged` : `pose = placeAt(line, station.s, staged.place)`, `facing = (π + staged.yaw) mod 2π` posé sans adoucir, `aim` et `back` de
  `staged.view`, `orbit.centre(true)` à la première image, aucun `lift`, vue `vision-tube`. Le tube : posé à `AXIS`, sauf quand le lecteur est dans l'aspiration
  (`place[2] > 0`, `right` nul) : à sa pose. `bee.update` reçoit `played` sauf si la posture est `rest` ; l'objet en main et la planche sont cachés comme au repos ; une
  pose `once` lit `played.at`, les autres l'heure de l'air.
- [ ] **Step 4: Le lecteur.** Sans bouton ni voile, qui viennent à la tâche 4. La posture `rest` est celle du moment : qui joue un acte donne aussi `rest` dans son `Moment`. Après le dernier repère, si `pull` : `real` < 0 garde ce repère ; ensuite `place` = `[0, 0, pulled(…)]`,
  posture `cruise`, vue `WAY`.
- [ ] **Step 5: La page.** `main.ts` lit `lignes/lyon-valensole/villages.json` et l'ouvre pour `?page=animations`. Panneau `#acts` calqué sur `#skies` (`pages/ciels.ts`), trois lignes de choix et deux gros boutons miel. Elle joue la sortie longue dès l'ouverture. Jour :
  `Date.UTC(2026, 5, 21, 8)` ; nuit : `Date.UTC(2026, 5, 21, 22)` ; météo `JULY`. Vitesse 25 km/h, ou `vitesse`. `village` accepte tout id de `villages.json`. Elle écrit
  `document.body.dataset.at` (secondes de l'acte, deux décimales, vide hors d'un acte) et `dataset.cost` (« triangles appels », les plus grands depuis le début de l'acte).
  Dans le CSS, `body[data-act]`, posé par le lecteur, cache tout sauf `canvas`, `#engine`, `#act` et `#veil`, sur le modèle de `data-free`.
- [ ] **Step 6: Les mots**, dans les deux fichiers :

  | Clé | Français | English |
  |---|---|---|
  | `acts.title` | Page d’essai des animations | Trial page of the animations |
  | `acts.village`, `acts.hour`, `acts.version` | Village ; Heure ; Version | Village; Hour; Version |
  | `acts.day`, `acts.night` | Jour ; Nuit | Day; Night |
  | `acts.long`, `acts.wink`, `acts.short`, `acts.quick`, `acts.calm` | Longue ; Clin d’œil ; Courte ; Éclair ; Calme | Long; Wink; Short; Quick; Calm |
  | `acts.exit`, `acts.join` | La sortie ; Le retour | The way out; The way back |

- [ ] **Step 7: L'outil d'images**, `outils/capture-animations.mjs` : `--acte sortie|retour`, `--version`, `--village` (répétable, `tous` pour les seize), `--heure`,
  `--ecran telephone|bureau`, `--rendu texture|poly`, `--instants 2.4,4,4.8`. Par défaut : les instants de la conception (sortie 2,4 ; 4,0 ; 4,8 ; 5,8 ; 7,0 ; 9,4 et 10,6 ;
  retour 1,2 ; 1,9 ; 2,6 ; 5,2 ; 5,8 ; 6,6), téléphone 390 × 844. Il sert `moteur/dist` par `preview` de Vite, ouvre Chromium avec les options de `capture.mjs:78`, et remplace
  `requestAnimationFrame` avant la page : chaque image avance l'horloge de 100 ms, lit un pixel pour freiner, et, quand `dataset.at` atteint l'instant demandé, **ne dessine
  plus** jusqu'à la photo (une image d'un pas nul serait une coupe). Une planche par village dans `fabrique/bruts/captures/animations/`. Il échoue sur une erreur de
  console, une image de moins de huit couleurs, ou un shader compilé après la première image, et écrit `dataset.cost`. Mesuré ici : 0,4 s par image, donc une minute par acte.
- [ ] **Step 8: Regarder** — `npm run build && node outils/capture-animations.mjs --acte sortie`, puis `--acte retour`, puis `--ecran bureau`. Sans gare ni porte encore : elle
  freine, se tourne, traverse la paroi à gauche, descend en contournant l'auberge, s'assoit face à nous. Elle ne traverse pas l'avant-toit, la vue ne passe pas dans un mur.
- [ ] **Step 9: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 10: Commit** — « Ouvre la page d'essai des animations : la sortie et le retour s'y rejouent »

---

### Task 4: Passer, dire, et moins de mouvement

**Files:**
- Modify: `moteur/src/acts/play.ts`, `moteur/src/acts/play.test.ts`, `moteur/src/pages/animations.ts`, `moteur/src/style.css`, `moteur/src/ui/dom.fake.ts` (seulement ce qui manque),
  `traductions/{fr,en}.json`

**Interfaces:**
- Produces: `createPlayer` gagne `veil: HTMLElement` et `skip(): void`. `box` (`#act`) couvre l'écran : un bouton « Passer » en bas, un `<p role="status" class="unseen">`.

- [ ] **Step 1: Écrire les tests rouges**, `play.test.ts`

  ```ts
  test('a touch, Escape or the button skips: the veil goes up, then the act is over, at the same place', …);
  // each of the three at 2 s: 0.25 s later next() is null, back() true once, done called once, veil opacity 1 then 0 after 0.25 s more; a second skip does nothing
  test('the end of a double touch does not skip', …);        // a click on the box 0.5 s after start: still on; at 0.8 s: skipped. Counted on the time of the pictures
  test('a page that slept ends the act', …);                 // next(1.2) once it plays: null, back() true, no veil
  test('stills: a picture holds, the veil goes from one place to the next, and none of it glides', …);
  // EXIT.calm by steps of 1/60: two places only; cut true on the first picture of each; the veil is 1 at 1.2 s, 0 at 0.6 s, where two cues share a place; at the end the veil and back() true
  test('each beat is said once', …);                         // EXIT.long: the status goes through act.exit.brake, .door, .out, in that order, with « Passe-du-Dard »
  test('without a name it says so', …);                      // name null: 'Elle est dehors.'
  test('the button has the focus while it plays, and the page has it back', …); // start: focus on the button; done is where the caller gives it back
  // animations.test.ts: with matchMedia reduce, the version chosen at the start is Calme; after an act the focus is on the button that began it
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/acts/play.test.ts`
- [ ] **Step 3: Écrire.** Le lecteur est créé une fois : Échap s'écoute sur la fenêtre et ne fait rien hors d'un acte. `#veil` est papier lavande (`--paper`), au-dessus du canvas et sous
  `#act`, `pointer-events: none`. « Passer » est un bouton de papier, 44 px au moins, à la place de la rangée. Un acte en images fixes se finit comme un acte passé : voile, coupe. La coupe des
  300 m (tâche 3) prend le voile elle aussi : son test attend alors 0,25 s de plus.
- [ ] **Step 4: Les mots** (conception, 6.2 et 6.3, plus trois) : `act.skip` ; `act.exit.brake`, `.door`, `.out` ; `act.exit.camp` « Elle est dehors. » / “She is outside.” ;
  `act.join.up` « Elle s’étire. » / “She stretches.” ; `act.join.rise` « Elle rejoint le quai. » / “She flies to the platform.” ; `act.join.in` ; `act.join.gone`. La phrase unique de
  la conception est coupée en deux : en journée, elle ne s'étire pas.
- [ ] **Step 5: Regarder** — `node outils/capture-animations.mjs --version calme` pour les deux actes, puis la page à la main au clavier : Tab, Entrée, Échap.
- [ ] **Step 6: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 7: Commit** — « Passe une animation d'un toucher, la dit au lecteur d'écran, et la montre en images fixes à qui le demande »

---

### Task 5: Le quai, l'enseigne et l'horloge

**Files:**
- Modify: `moteur/src/scene/station.ts`, `moteur/src/scene/station.test.ts`, `moteur/src/scene/scene.ts` (`createScene`), `moteur/src/scene/scene.test.ts`, `moteur/src/main.ts:74`,
  `traductions/{fr,en}.json`, le lexique 7.1

**Interfaces:**
- Produces:
  ```ts
  export type Signs = { station: string; platform: string; pull: string };      // the words on the boards, already in the language of the player
  export function createStation(signs: Signs): { group: Group; show(line: Line, halt: Halt | null, t: number, door: number): void; dispose(): void }; // t: the instant of the clock; door: used by Task 6
  export function handsAt(t: number): { hour: number; minute: number };         // radians, clockwise from noon, in Europe/Paris
  export function createScene(renderer, line, textured: boolean, signs: Signs): Promise<GameScene>;
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  test('the clock tells the hour of France, summer and winter', …);              // 2026-06-21T07:30Z → 9 h 30: hour 9.5/12 × 2π, minute π; 2026-12-21T07:30Z → 8 h 30
  test('the sign', …);        // a fake canvas that notes fillText: 'Gare', 'Passe-du-Dard', 'Quai A'; with name null: 'Gare', 'Quai A' and nothing else; painted again only when the name changes
  test('the sign waits for its letters', …);                                     // document.fonts.load resolves later: painted once at once, and once more after
  test('what it adds stays small', …);                                           // with the door of Task 6: 6 000 triangles and 11 draw calls at most, shadows counted
  // scene.test.ts: the station is there at rest and in an act, hidden in the closed tube, gone in the free flight
  ```
  Le faux document de `scene.test.ts` gagne un `createElement('canvas')` dont le contexte ne fait rien et `fonts: { load: async () => [] }` ; ses quatre `createScene` reçoivent `signs`.
- [ ] **Step 2: Les voir échouer** — `node --test "moteur/src/scene/*.test.ts"`
- [ ] **Step 3: Dessiner**, en mètres de la gare, centré à 1,4 m devant l'axe et d'aplomb. Le quai : trois planches des bois de la terrasse, de −5,85 à −3,45 en largeur, de 0,1 à 2,7 en
  longueur, dessus à −0,9 ; une ligne miel de 8 cm au bord du vide ; un paillasson devant la porte ; deux jambes de force vers la paroi. L'enseigne : 2,4 × 1,2 m, au bout du quai (2,7 m
  devant), de 0,3 à 1,5 en hauteur, face à qui arrive ; papier lavande, cadre d'encre, « GARE » en capitales Sofia Sans, le nom en Gentium italique, « Quai A ». Sa texture de 512 × 256 est
  un `CanvasTexture` ; sa couleur est multipliée par `U.light × 0,55 + 0,45`, pour se lire de nuit. L'horloge : un cylindre à douze pans au-dessus de l'enseigne, deux boîtes pour les
  aiguilles. Boîtes en `InstancedMesh` à couleur par exemplaire, comme `terrace.ts:60`.
- [ ] **Step 4: Les mots** : `station.sign` « Gare » / “Station”, `station.platform` « Quai A » / “Platform A”, `station.pull` « Tirez » / “Pull”.
- [ ] **Step 5: Regarder** — les deux actes à Lyon, Sarras et Mirabeau, de jour, puis `--heure nuit` et `--rendu poly`, puis `--village loriol --instants 7` (le nom le plus long
  de `villages.json` tient-il ?). L'enseigne se lit à 390 px quand elle sort ; les bois sont ceux de l'auberge.
- [ ] **Step 6: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 7: Commit** — « Construit la gare : le quai, l'enseigne et l'horloge à l'heure de France »

---

### Task 6: La porte, et le tube vu de dehors

**Files:**
- Modify: `moteur/src/scene/tunnel.ts`, `moteur/src/scene/tunnel.test.ts`, `moteur/src/scene/station.ts`, `moteur/src/scene/station.test.ts`, `moteur/src/scene/scene.ts`,
  `moteur/src/scene/scene.test.ts`, le lexique 7.1

**Interfaces:**
- Produces:
  ```ts
  // station.ts
  export const DOOR = { ahead: 1.4, width: 2.4, low: -0.9, high: 1.5, swing: 100 * Math.PI / 180, plate: { up: 1.2, width: 1, height: 0.34 } } as const; // hinge at the far edge, inwards
  // tunnel.ts
  /** While it stands at a station. door: metres ahead of the group where its hole is. s: metres of the line under the group, which hold the rings to the ground. set: 1 when it reaches 20 m further back and both its ends fade. */
  export type Held = { door: number; s: number; set: 0 | 1; wave: number | null };
  show(view: View, pose: Pose, speed: number, dt: number, held?: Held): void
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // tunnel.test.ts
  test('held, its rings stand on the ground', …);         // s 100, then 103 with any speed: phase 0, then 3; s 107.5: 2.5. Without `held` the phase goes on from there by the speed, as before
  test('it has a hole only where a station stands', …);   // the uniform of the hole is far away (≥ 1e6) without `held`
  // station.test.ts
  test('the panel fills its hole when shut, and turns inwards', …); // door 0: its far corners on the wall, radius 4.2 around (0.9, 0.45), within 1 cm; door 1: its free edge at right −0.92 ± 0.05, ahead 3.02 ± 0.05
  // scene.test.ts
  test('on a phone the plate is read above her head', () => {
    // 390 × 844, stagedAt(EXIT.long, 4.8), a cut: the corners of DOOR.plate, projected by the view, are 90 px apart or more in width, all on the screen, and its lower edge is higher than the tip of her antennas
  });
  ```
  Calculé avec la vraie caméra : 117 × 34 px, bord bas à 372 px, haut de sa tête à 391.
- [ ] **Step 2: Les voir échouer** — `node --test "moteur/src/scene/*.test.ts"`
- [ ] **Step 3: Le tube.** Le trou : un masque rectangulaire (angle de `uv().x` et mètres devant) multiplié dans `glass.opacityNode`. Le recul : un uniform de 0 ou 20 m retranché de `ahead` dans
  `bent`, pour la paroi et les anneaux ; quatre intervalles exactement. Les deux bouts : à `set` 1, le fondu avant commence plus loin (de 50 à 67,5 m locaux) et un second éteint les dix derniers mètres
  derrière. À `set` 0, l'image du vol est la même qu'aujourd'hui, au pixel. La scène donne `held` dès qu'il y a une gare debout ; `set` 1 tant que le tube est posé à l'axe, 0 quand il la suit.
- [ ] **Step 4: La porte**, dans `station.ts`, dans les axes du tube (cap et pente) : un segment de `CylinderGeometry` du verre du tube, un cadre miel en boîtes, une poignée au bord proche, la plaque
  « TIREZ » en capitales, dans la même texture que l'enseigne, côté intérieur seulement. Elle tourne de `staged.door × DOOR.swing` ; fermée hors d'un acte.
- [ ] **Step 5: Regarder** — la sortie aux trois villages, téléphone et ordinateur : la plaque se lit à 4,0 et 4,8 s ; la porte ne traverse pas l'abeille à 5,8 ; à 7,0 et 9,4 le tube continue derrière et
  devant elle, ses deux bouts s'effacent. Puis `--village manosque --village cavaillon` : la porte est dans la paroi, en virage et en pente. Puis `node outils/capture.mjs --page demo --vue tunnel
  --vue vision-tube` : le vol n'a pas changé. Si le tube ne se voit pas de dehors (sa paroi est dessinée en `BackSide`), ce sont ses anneaux et une opacité plus forte à `set` 1 qui le disent.
- [ ] **Step 6: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 7: Commit** — « Perce la porte dans la paroi du tube, et la plaque qu'elle n'a pas lue »

---

### Task 7: Les poses

**Files:**
- Modify: `moteur/src/bee/poses.ts`, `moteur/src/bee/poses.test.ts`, `moteur/src/bee/bee.fake.ts` (`pose` accepte `played`), le lexique 7.1

**Interfaces:**
- Consumes: les six noms de la tâche 1, `bee.update(…, played)` de la tâche 3.
- Produces: rien de nouveau ; chaque pose lit `t` depuis son début.

- [ ] **Step 1: Écrire les tests rouges**, avec le vrai corps (`openBee`), mesures en mètres du groupe

  ```ts
  test('a pose played once begins the same at any hour, a flight does not', …);   // bee.update at two instants of the air 7 s apart: 'push' at 0.5 has the same bones, 'cruise' has not
  test('she pushes with both hands, then with her whole body, and freezes in between', …); // hands ahead of her chest from 0.4 s; torso still from 0.4 to 0.8 (the wink stops there), and leaning 0.25 rad more at 1.4
  test('she pulls: her hands come back to her', …);                               // hands further ahead at 0 than at 0.6
  test('puzzled: her head goes up, and one antenna falls', …);                    // at 0.5 head[0] < -0.25; antennaR[0] > 0.5 and antennaL[0] < 0.15
  test('she stretches under the eaves, both feet on the chair, and loses her balance after 1.4 s', …);
  // every 0.1 s of 0..2.2: no point of her body over 1.40 m (the eaves are at 1.45 over her chair); her soles at −0.78 ± 0.06 until 1.4; fold from 1 to 0 within 1.2 s; torso[0] ≤ −0.3 at 1.8 and |torso[0]| < 0.1 at 2.2
  test('a look to her left, a look to her right, and nobody', …);                 // glance: standing; head[1] near +0.6 at 0.3, near −0.6 at 0.6; antennas moving only after 0.6
  test('the tube takes her antennas first', …);                                   // taken: both antennas ≥ 1.1 rad forward within 0.3 s, her torso as in `hover`
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/bee/poses.test.ts`
- [ ] **Step 3: Jouer.** Partir de `hover` pour `push`, `pull`, `puzzled` et `taken`, de `stand` pour `stretch` et `glance`. Fondus : 0,25 s pour `push` et `pull`, 0,3 pour `puzzled` et `glance`, 0,2 pour
  `taken`, 0,5 pour `stretch`. Les antennes sont ses sourcils : dans l'étirement elles montent en dernier. Le temps de `puzzled` est le gag : rien d'autre ne bouge.
- [ ] **Step 4: Regarder de près** — `node outils/capture-animations.mjs --instants 3.2,3.6,4.2,4.7,5.0,5.5` et `--acte retour --instants 0.4,1.0,1.4,1.8,2.1,2.4,2.8`, téléphone et ordinateur. Ses mains
  touchent le panneau sans le traverser ; on comprend sans texte qu'elle pousse, qu'elle lit, qu'elle tire ; le regard à gauche et à droite se voit. Régler jusqu'à ce que ce soit drôle.
- [ ] **Step 5: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 6: Commit** — « Lui apprend à pousser, à lire, à tirer, à s'étirer, et à vérifier que personne n'a vu »

---

### Task 8: Fop : l'aspiration, la chaise et la tasse

**Files:**
- Modify: `moteur/src/acts/play.ts` (`long`), `moteur/src/acts/play.test.ts`, `moteur/src/scene/{tunnel,terrace,scene}.ts`, `moteur/src/scene/{tunnel,terrace}.test.ts`, le lexique 7.1

**Interfaces:**
- Consumes: `Staged.{long,wave,chair}` (tâche 1), `Held.wave` (tâche 6), `terrace.show(at, steam, chair)` (tâche 2).

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // play.test.ts: during the pull `long` starts at 1, reaches 1.2 half way (± 0.01), and is 1 again at the end; 1 everywhere else
  // tunnel.test.ts: held.wave null turns the pulse off, a number places it; two calls with 10 then 30 move it by 20 m
  // terrace.test.ts: chair 0.105 lifts the front legs of the seat and leaves the two back ones where they were, within 1 mm; chair 0 gives the first matrices back, bit for bit
  // terrace.test.ts: a cup stands on the table when she is not there and none is in her hand; hidden at rest 'coffee'. Five draw calls, 1 100 triangles at most
  ```
- [ ] **Step 2: Les voir échouer** — `node --test "moteur/src/{acts,scene}/*.test.ts"`
- [ ] **Step 3: Écrire.** L'onde : `hoop.colorNode` × (1 + 2 × une bosse de 4 m autour de `wave`). La chaise : les cinq boîtes du siège tournent autour des pieds arrière, sans mesh de plus. La tasse
  posée partage la géométrie et la matière de l'autre, sans ombre, sur `TABLE`.
- [ ] **Step 4: Regarder** — `--acte retour --instants 1.2,1.8,2.2,5.4,5.6,5.8,6.2,6.6,7.4`, puis la page à la main avec `&vitesse=5` et `&vitesse=60` : aucun saut quand l'acte rend la main au vol. Les cinq
  versions du retour l'une après l'autre.
- [ ] **Step 5: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 6: Commit** — « Fop : le tube l'aspire jusqu'à sa vraie place »

---

### Task 9: Le budget, aux seize gares

**Files:**
- Create: `moteur/src/build/cost.fake.ts`, `moteur/src/acts/budget.test.ts`
- Modify: `moteur/src/build/build.test.ts` (sa fonction `wanted` part dans `cost.fake.ts`), `moteur/src/budget.ts`, `moteur/src/stream.ts`, `moteur/src/stream.test.ts`, `moteur/src/scene/scene.ts`,
  `moteur/src/scene/scene.test.ts`, `outils/capture-animations.mjs`, `docs/passation.md`

**Interfaces:**
- Produces:
  ```ts
  // budget.ts
  /** During an act that would go over: fewer whole tiles, and nearer. A tile of level 1 is one mesh that no view cuts, so fewer whole tiles alone would draw more. */
  export const LEAN = { fullTiles: 1, reach: 1000 };
  // stream.ts
  export function wantedTiles(x: number, y: number, available: Set<string>, limits?: { fullTiles: number; reach: number }): Wanted[]; // absent: BUDGET.fullTiles and 2500 m
  // cost.fake.ts — what one picture draws, for the tests
  export function pictureCost(pose: Pose, screen: [width: number, height: number], look: { aim?: Aim; back?: number }, held: Wanted[]): { triangles: number; calls: number };
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // budget.test.ts
  test('lean, both acts keep to the budget at the heaviest stations, their own objects included', () => {
    // lyon, vienne, roussillon, valence, orange (185_900), cavaillon; [390, 844], [844, 390] and [1280, 800]; every cue of EXIT.long and JOIN.long; wantedTiles(…, LEAN):
    // triangles ≤ 450_000 − 6_000 and calls ≤ 150 − 12
  });
  // stream.test.ts: with LEAN one tile of level 0, the one under the place, and no centre over 1 000 m away; without, as before
  // scene.test.ts, published tiles, a renderer whose info.render says what the test wants
  test('an act that weighs too much goes lean, and stays so until it ends', …); // 0.86 × BUDGET.triangles in one picture: the next one holds LEAN's tiles, even when the info falls back; the first picture without `staged` asks for all of them again. Under 0.85: nothing changes
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/acts/budget.test.ts moteur/src/stream.test.ts moteur/src/scene/scene.test.ts`
- [ ] **Step 3: Écrire.** Après `renderer.render`, pendant un acte, la scène lit `renderer.info.render` ; au-dessus de 85 % de l'un des deux budgets, elle passe en `LEAN` jusqu'à la fin de l'acte. L'attente du
  décor, sur la première image, en absorbe la plupart. `build.test.ts` garde ses assertions et leurs valeurs.
- [ ] **Step 4: Mesurer** — l'outil échoue si `dataset.cost` dépasse le budget sur une image **après** le passage en `LEAN`. `npm run build && node outils/capture-animations.mjs --village tous --acte sortie`,
  puis `--acte retour`, puis les deux en `--ecran bureau`. Regarder les trente-deux planches du téléphone : rien ne traverse la gare (sauf Orange, tâche 10), et le décor qui se retire au-delà de 1 km ne se
  remarque pas. Un cadrage qui dépasse encore se change, pas le budget.
- [ ] **Step 5: `docs/passation.md`** : le tableau des seize gares, ce qui passe en `LEAN`, et que le repos et le vol, eux, dépassent déjà par endroits comme avant ce lot.
- [ ] **Step 6: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 7: Commit** — « Tient le budget pendant les animations, aux seize gares »

---

### Task 10: Orange sort du théâtre

**Files:**
- Modify: `referentiel/lignes/lyon-valensole/villages.json:11` (`186000` → `185900`), `commun/villages.test.ts:27`, `moteur/src/ui/bulletin.test.ts:22-23`, `moteur/src/ui/map.test.ts:74`,
  `docs/superpowers/plans/2026-12-27-villages-abeilles-lot-1.md` (tableau, ligne 65 : « 185,9 », « 700 m après l'arc de triomphe, juste avant le théâtre »), `docs/passation.md`
- Test: `moteur/src/scene/station.test.ts`

**Tout ce qui cite 186 000**, relevé à `7b5c069` et dans l'arbre du lot 1 :

| Où | Ici | Que faire |
|---|---|---|
| `commun/villages.test.ts:27` | oui | casse : `185_900` et `185_901` |
| `bulletin.test.ts:22-23`, `map.test.ts:74` (`:79` dans le lot 1) | oui | ne casse pas ; suivre la donnée |
| `outils/capture.mjs:565, 576, 583` (`auberge`) | **interdit ici** | casse le parcours : l'auberge deviendrait de fortune. Tâche 13 |
| Lot 1 : `outils/capture.mjs`, `rests(…, 186_000, …)` des parcours `auberge` et `carte` | à la fusion | tâche 13 |
| Lot 1 : `chart.test.ts:64-78`, `halts.test.ts:11` | à la fusion | ne casse pas ; suivre la donnée, tâche 11 |

- [ ] **Step 1: Écrire le test rouge**

  ```ts
  test('no station is in a building: at least 5.5 m of air under the line, wherever the platform and the inn go', () => {
    // the sixteen villages but the last; right from −10.5 to 2, ahead from −4 to 5, every metre; buildTop(tile).height against poseAt(line, s + BEFORE).z
  });
  ```
  Attendu : échoue sur `orange` seul, 11,7 m **sous** le haut du mur. À 185 900 : 25,6 m de vide ; le plus bas des autres est Entraigues, 6,2 m. Le calcul prend moins d'une seconde.
- [ ] **Step 2: Déplacer le village**, puis les trois tests. Les écarts deviennent 23,7 et 17,7 km, entre les 15 et 25 que `villages.test.ts` exige.
- [ ] **Step 3: Regarder** — `npm run build && node outils/capture-animations.mjs --village orange`, les deux actes : le théâtre est devant, la gare est dans le vide.
- [ ] **Step 4: `docs/passation.md`** : une abeille déjà posée à 186 000 y reste, à une auberge de fortune, dans le mur. Aucune en production tant que le lot 1 n'y est pas : les deux partent ensemble.
- [ ] **Step 5: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 6: Commit** — « Déplace Orange de cent mètres : son auberge était dans le Théâtre antique »

---

# Partie 2 : dans le jeu — après la fusion du lot 1, et sur feu vert

Ce que ces tâches attendent du lot 1 : la tâche 7 (`net.depart({ village })`, la carte qui part, `restBy`, `read`, `SCREENS` avec `depart` et `sheet`), la tâche 8 (plus de Réveil), et la tâche 9 finie. Fusionner
la branche d'intégration dans `feat/animations` d'abord, et relire `game.ts` : les noms ci-dessous sont ceux de son écriture en cours.

### Task 11: Ce que cet appareil a vu, et quand un acte joue

**Files:**
- Create: `moteur/src/acts/seen.ts`, `moteur/src/acts/seen.test.ts`
- Modify: les tests du lot 1 qui citent 186 000 (tableau de la tâche 10)

**Interfaces:**
- Produces:
  ```ts
  /** The one key `hyperbzz.acts`, in JSON. Refused or broken storage: nothing seen, and what is noted holds as long as the page. */
  export function createSeen(): {
    /** Is there an arrival to play for this state? The first time this version meets a bee that landed over a day ago, it notes her as seen. */
    lands(flight: Flight, now: number): boolean;
    exit(flight: Flight, calm: boolean): Version;       // notes the arrival and counts it: call it when the act starts, not when it ends
    join(stage: number, morning: boolean, calm: boolean): Version; // counts the long ones
  };
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // lands: resting, stage ≥ 1, wokenAt not the one noted → true; after exit() → false, and still false in a new createSeen() (a page loaded again)
  // stage 0 (just born), flying, arrived → false. Nothing noted yet and landed 25 h ago → false, for good; 23 h ago → true
  // a sister at stage 1 with another wokenAt → true
  // exit: long, then short three times, then quick; stage 6 → wink; the count goes on through all of them
  // join: long on the first morning even after a departure by day (quick); then short
  // storage that throws, and JSON that is not ours ('{', '3', '{"exits":"x"}') → as if nothing had been seen, and no error
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/acts/seen.test.ts`
- [ ] **Step 3: Écrire**, sur le modèle de `ui/birth.ts:6-8`.
- [ ] **Step 4: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 5: Commit** — « Retient ce que cet appareil a déjà vu des animations »

---

### Task 12: La sortie à l'arrivée, le retour au départ

**Files:**
- Modify: `moteur/src/pages/game.ts`, `moteur/src/style.css` ; `moteur/src/ui/moment.ts` seulement s'il faut cacher son bouton autrement que par `data-act`
- Create: `moteur/src/acts/stage.ts`, `moteur/src/acts/stage.test.ts`

**Interfaces:**
- Consumes: `createPlayer`, `createSeen`, `BEFORE`, `EXIT`, `JOIN`, `PULL`.
- Produces: la règle, hors de `game.ts` pour être testée sans la page entière :
  ```ts
  export function createStage(texts: Texts, calm: boolean): {
    box: HTMLElement; veil: HTMLElement; readonly on: boolean;
    /** Just before the request leaves: how she rested, and where. */
    leaving(state: State): () => void;                       // the function to call once the departure is granted
    stop(): void;                                            // no hive any more
    /** `idle`: neither a birth, a replay, the free flight, nor a sheet of paper over the picture. */
    next(state: State, s: number, idle: boolean, seconds: number): (Picture & { station: Halt }) | null;
    back(): boolean; drawn(pending: number): void };
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  test('an arrival plays when she lands under the eyes of the player, and at the first look after one that nobody saw', …); // flying → resting; or resting on the first state
  test('never twice, never for a birth, never at Valensole, never over a replay', …);       // idle false: it waits, and plays once idle
  test('a departure plays only when it was granted', …);                                     // `leaving` without its call: nothing. A state that flies without `leaving` (another screen, a page loaded again): nothing
  test('the long stretch is for the first departure of the day', …);                         // coffee true, or asleep, before the request → long, then short; at noon without coffee → quick
  test('from an inn of fortune the station has no name', …);                                 // halt null → { s: flight.s, name: null }
  test('the act never touches the state: what is asked of the server is the same with it, without it, and skipped', …); // the list of requests of a fake net
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/acts/stage.test.ts`
- [ ] **Step 3: Relier `game.ts`.** Dans `next`, après le vol libre et le rejeu : si l'acte joue, rendre `{ s, t: state.now, weather, air, outfit, rest: restOf(state), staged, station, cut }` ; sinon le moment d'aujourd'hui, avec
  `station: { s: flight.s, name: state.halt?.name ?? null }` au repos, et `cut` si `back()`. Au départ accepté, la carte se ferme et l'acte part avant l'image suivante. La Feuille d'étape et « Choisir la prochaine
  halte » reviennent avec la fiche, puisque `data-act` les cache ; le focus revient à `#moment button`, ou à `#vision` en vol. `if (!action)` arrête aussi l'acte. L'objet au bord du chemin et la présence ne
  changent pas.
- [ ] **Step 4: Vérifier** — `git add -A && node outils/check.mjs`, puis jouer un vrai départ et une vraie arrivée contre un serveur local accéléré.
- [ ] **Step 5: Commit** — « Joue la sortie quand elle arrive, et le retour quand elle part »

---

### Task 13: Les parcours et les documents

**Files:**
- Modify: `outils/capture.mjs`, `docs/passation.md`, `docs/superpowers/specs/2026-12-26-hyperbzz-regles-design.md` (5.8), `docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md` (section 4),
  `docs/superpowers/specs/2026-12-28-animations-design.md` (l'état, et les décisions 1 à 7 de ce plan là où elles la corrigent)

- [ ] **Step 1: `--parcours animations`** : naissance, départ choisi sur la carte, le retour joué (images à 1,2 et 5,8 s), l'arrivée, la sortie jouée (4,8 et 9,4 s), la page rechargée au milieu d'une sortie
  (elle est à l'auberge), une arrivée sans témoin, un acte passé par Échap, moins de mouvement. Il vérifie dans `game.heard` qu'aucune requête de plus n'est partie.
- [ ] **Step 2: Les parcours existants** : `186_000` → `185_900` partout ; `auberge` change d'image (l'auberge est dehors) ; `matin`, `soir`, `objet`, `carte` et `vue` passent les actes par Échap, ou les attendent,
  avant de chercher leurs écrans. Tous rejoués : `console: no error`.
- [ ] **Step 3: Les documents** : les règles, 5.8 (« posé là où elle s'arrête » devient « à 8 m de là », choix de l'agent) ; les orientations, une ligne « Animations (2026-12-28) » ; la passation, ce qui est fait et
  ce qu'OshOEz doit juger ; la conception, « lot A construit ».
- [ ] **Step 4: Vérifier** — `git add -A && node outils/check.mjs`
- [ ] **Step 5: Commit** — « Rejoue tous les parcours avec la gare, et l'inscrit dans les documents »

## À montrer à OshOEz

- Le décor au-delà d'un kilomètre se simplifie pendant un acte, là où il est trop lourd (décision 1).
- Au retour, elle pousse la porte au lieu de la tirer (décision 2).
- Au repos, l'enseigne et l'horloge sont hors du cadre, à droite et au-dessus : on ne les voit qu'en tournant la vue ou pendant un acte. Les montrer demanderait de déplacer la caméra du repos.
- L'arrivée finit assise, sans choix à l'écran, tant que l'exploration n'existe pas (décision 9).

## Ce que ce plan n'a pas vérifié

- **Aucune image de la gare n'a été vue.** Les repères ont été essayés dans un brouillon jeté : continuité, porte, paroi, quai, avant-toit, place de la plaque à 390 px et coût des décors sont calculés. Le jeu d'acteur
  et l'humour ne le sont pas.
- Le coût calculé ne compte pas les objets de la gare, d'où la marge de 6 000 triangles et 12 appels ; et il ne vaut qu'aux repères, pas entre eux.
- La paroi du tube est dessinée en `BackSide` : vue de dehors, on n'en voit que le fond. L'effet est à juger à la tâche 6.
- Un vrai téléphone, un vrai lecteur d'écran, WebGPU. L'outil d'images a été essayé sur une page existante, en WebGL 2 logiciel.
- La partie 2 a été écrite d'après le lot 1 en cours, pas d'après sa version finale.
