# Les villages abeilles, lot 1 : la route — plan de construction

> **Pour les agents qui exécutent :** SOUS-SKILL OBLIGATOIRE : superpowers:subagent-driven-development (recommandé) ou
> superpowers:executing-plans, tâche par tâche. Les étapes sont des cases à cocher (`- [ ]`).

**But :** le joueur choisit sa prochaine halte sur la carte, le vol lui coûte de l'énergie au kilomètre, et l'auberge la lui rend à l'heure.

**Architecture :** les villages sont un fichier de données à part de la ligne. La règle du vol reste une fonction pure dans `commun/`, avec
une destination au lieu du coucher du soleil. Le serveur garde la destination et l'énergie, décide de chaque départ, et envoie dans l'état les
haltes devant elle, déjà chiffrées ; la page les affiche et demande un départ.

**Technique :** TypeScript 7, Node 22 (`node --test`), PostgreSQL (PGlite dans les tests), SVG et `<dialog>` sans dépendance nouvelle.

**Conception :** `docs/superpowers/specs/2026-12-27-villages-abeilles-design.md` (« la conception »). Les règles qu'elle modifie :
`docs/superpowers/specs/2026-12-26-hyperbzz-regles-design.md` (« les règles »). En cas de désaccord, la conception l'emporte sur ce plan.

Tout ce qui n'est pas attribué à OshOEz est un choix de l'agent.

## Décisions du plan

1. **Les villages : `referentiel/lignes/lyon-valensole/villages.json`**, une ligne par village, `{ id, s, name, place }`, dans l'ordre de la
   ligne. `name` et `place` sont des noms propres, écrits dans la donnée comme les communes de `lieux.json` : une seule ligne à corriger.
2. **Valensole est la dernière entrée du fichier**, à `s` = longueur de la ligne : aucun cas particulier pour « le Terminus est à portée ».
3. **Aucune phase nouvelle** : `resting`, `flying`, `arrived` suffisent. `Flight` gagne `destination` (mètres) et `free` (vol non compté).
4. **La destination est gardée en mètres, pas en identifiant** : si OshOEz déplace ou retire un village, une abeille en vol garde un but valide,
   et une abeille posée se retrouve simplement à une auberge provisoire.
5. **Au repos, `flight.t` reste l'instant où elle s'est posée**, et `flight.energy` la jauge de cet instant. La jauge d'un instant se calcule
   (`energyAt`) et ne s'écrit jamais au repos : un serveur éteint ne perd rien, et le nombre de lectures ne change rien.
6. **L'énergie baisse à chaque pas du vol**, pas d'un coup au départ : c'est « au kilomètre », et un objet trouvé en route rend bien 10 points.
7. **La reprise se fait à la première lecture, par le serveur** : une abeille en vol sans destination vient d'avant les villages. Le SQL de la
   migration ne connaît pas les villages, et une base reprise de SQLite arrive après la migration.
8. **La colonne `landing` reste dans la base, plus lue ni écrite** : la retirer casserait la reprise de SQLite (`serveur/importer.ts`).
9. **Les codes déjà gardés en base ne changent pas de nom** : événements `wake` et `landed`, cases `wake` et `landing`, champ `wokenAt`. Seuls
   les mots du joueur deviennent « départ » et « arrivée ».
10. **Une route, `POST /api/depart`, `{ "village": "<id>" }`** : 200 si elle vole vers ce village, même demandé deux fois ; 409 et l'état si elle
    ne peut pas ; 400 `bad-village` si l'identifiant n'existe pas. `POST /api/wake` vit jusqu'à la tâche 8, pour que la page marche entre-temps.
11. **Les haltes voyagent dans l'état** (`State.stops`), pas dans un fichier que la page lirait : la carte ne contredit jamais le serveur.
12. **Le café se compte dans la portée affichée** : le joueur voit où il peut aller, café compris. Il est offert si elle n'est pas partie depuis
    le lever du soleil de ce jour français.
13. **La grande carte montre une jauge pleine devant elle** (100 km), avec, dessous, une liste de vrais boutons. À 15 km l'un de l'autre, des
    boutons posés sur la ligne entière se couvriraient. Toucher un point de la carte choisit le même village.
14. **Le bouton du moment** propose la Feuille d'étape tant que cet appareil ne l'a pas ouverte, puis « Choisir la prochaine halte ».
15. **La Feuille d'étape garde sa forme** ; ses deux noms sont ceux des villages. Entre deux moments, l'écart passe à un cinquième de l'étape,
    10 km et 20 minutes au plus : avec 10 km fixes, une étape de 20 km n'aurait que son départ et son arrivée.
16. **Les tasses vides de la terrasse sont retirées** (OshOEz, 2026-12-27 : « on les retire ») : il n'y a plus de temps perdu à compter. Sa
    tasse à elle et sa vapeur restent, avec la pose du café. De nuit, à l'auberge, elle garde la pose du sommeil.
17. **Le tiers des tirages qui donnait une embuscade ne donne plus rien** : les objets restent aussi fréquents qu'avant.
18. **La démonstration vole de Cavaillon à Valensole** et y arrive dans les deux cas ; le vent de face la fait arriver plus tard.

## Les villages proposés

OshOEz valide cette liste. Écart le plus grand : 25,0 km ; le plus petit : 15,0 km. « Pourquoi là » vient de `lieux.json`.

| km | Nom inventé | Lieu | Pourquoi là |
|---|---|---|---|
| 0 | Traboule-Miel | Lyon | Le départ ; églises et tours, le Rhône |
| 25,0 | Gradins-Dorés | Vienne | L'entrée de la ville, 1 km avant le théâtre antique et la Gère |
| 44,1 | Tuile-Rousse | Roussillon | Le château |
| 63,3 | Boucle-d’Ambre | Sarras | Un château, la Cance et le Rhône |
| 78,3 | Vigne-Bourdonne | Tain-l'Hermitage | La chapelle, la tour et le Rhône |
| 96,1 | Essaim-du-Midi | Valence | Un château, à la sortie sud |
| 114,1 | Gué-des-Butineuses | Loriol-sur-Drôme | La traversée de la Drôme |
| 137,9 | Nougat-la-Ruche | Montélimar | Le château et sa tour, le Roubion |
| 162,2 | Trois-Alvéoles | Saint-Paul-Trois-Châteaux | Un château, 1 km après la ville |
| 185,9 | Arc-en-Cire | Orange | 700 m après l'arc de triomphe, juste avant le théâtre |
| 203,6 | Entre-deux-Nectars | Entraigues-sur-la-Sorgue | La tour, entre les bras de la Sorgue |
| 224,0 | Pollen-les-Melons | Cavaillon | Des chapelles, un relief |
| 242,0 | Rive-Bourdonnante | Mérindol | La Durance |
| 262,3 | Château-Propolis | Villelaure | Un château |
| 281,0 | Passe-du-Dard | Mirabeau | Le relief au-dessus de la Durance |
| 301,6 | Mont-Nectar | Manosque | Les portes de la vieille ville, les collines |
| 317,8 | Valensole | Valensole | Le Terminus |

## Global Constraints

- Le serveur décide de l'énergie, de la position et de la destination ; la page ne fait qu'afficher et demander.
- Le dosage est en un seul endroit, `commun/dosage.ts` : jauge de 0 à 100, 1 point par kilomètre, 10 points par heure de repos, 10 points pour le
  café du matin, 10 points pour un objet trouvé. Aucun de ces nombres ailleurs dans le code, sauf le `100` figé dans le SQL de la migration.
- Aucune abeille en voyage ne recule ni ne se retrouve dans un état invalide à la reprise. En vol, elle continue jusqu'au prochain village, et ce
  vol n'est pas compté ; posée, elle reste où elle est ; toutes reprennent avec une jauge pleine.
- `VERSIONS` (`serveur/store.ts`) : on ajoute une entrée, on ne modifie jamais une entrée publiée.
- `ligne.json` ne change pas, ni sa version : le serveur refuserait de démarrer.
- On n'avance que vers Valensole. Deux villages voisins sont toujours à moins de 100 km.
- Aucun texte joueur en dur : tout dans `traductions/fr.json` et `traductions/en.json`, mêmes clés, mêmes `{trous}`.
- Un nom de village ne suit jamais « de » ni « le » dans une phrase : « d’Arc-en-Cire » demanderait une élision. Écrire « Vers {name} », « À
  l’auberge : {name} ».
- Chaque village de la carte est un vrai bouton, atteignable au clavier et nommé.
- TDD : un test rouge d'abord. `npm test` et `node outils/check.mjs` (qui relance `npm test`, les types et la fabrique) verts à la fin de chaque
  tâche ; un seul commit par tâche, en français, jamais `--no-verify`.
- Code et commentaires en anglais, documents en français. Aucun nom de personne ; le mainteneur est OshOEz.
- Hors du lot : vol libre près des villages, coffres, nourriture, spécialités, rencontres, armures, hauts lieux. Rien n'est préparé pour eux.
- Dans les blocs de tests, `…` tient la place d'un corps dont les assertions et leurs valeurs sont dans le commentaire qui suit : toutes sont à écrire.
- Un test qui fige une règle supprimée est réécrit ou supprimé par la tâche qui la change ; un test sans rapport garde ses assertions.

## Review Focus

1. **Un départ demandé deux fois** (double toucher, deux onglets) : un seul vol, une seule étape, l'énergie dépensée une fois, et le second
   demandeur n'a pas d'erreur. → tâche 3, « two departures to the same village make one flight » ; tâche 7, « two touches are one request ».
2. **Une abeille en vol ou posée au moment de la migration** : jamais en arrière, jauge pleine, vol gratuit jusqu'au prochain village. → tâche 3,
   « the bees on their way when the villages came ».
3. **Une destination hors de portée, derrière elle, ou là où elle est** : refus, rien ne change, l'état dit la vérité. → tâche 2, « what refuses a
   departure » ; tâche 3, « a departure that cannot be ».
4. **Le serveur éteint pendant un vol ou un repos** : au retour, même position, même jauge que s'il n'avait jamais arrêté. → tâche 3, « a server
   stopped in flight, then at rest, loses nothing ».
5. **Le vent de face qui allonge le vol** : plus long, pas plus cher ; elle ne tombe jamais en panne en route. → tâche 2, « a headwind makes
   the flight longer, not dearer ».
6. **Repartir à la milliseconde où elle se pose** : la table `sample` a pour clé `(bee, t)`, et deux relevés au même instant bloqueraient cette
   abeille pour toujours. → tâche 2, « she never leaves at the very instant she landed ».
7. **La page sans réseau quand elle se pose** : la page la montre posée, la jauge qui remonte, et n'offre aucun départ inventé. → tâche 6, « landed
   without the server ».

## Les fichiers

| Fichier | Rôle | Tâche |
|---|---|---|
| `referentiel/lignes/lyon-valensole/villages.json` | La liste | 1 |
| `commun/villages.ts` | Le village où elle est, le prochain, ceux devant elle avec leur coût | 1, 3 |
| `commun/villages.fake.ts` | Pour les tests : des villages réguliers sur une ligne d'essai | 1 |
| `commun/dosage.ts` | Toutes les valeurs du dosage | 2 |
| `commun/flight.ts` | La règle du vol, du repos et du départ | 2, 8 |
| `serveur/store.ts`, `world.ts`, `http.ts`, `main.ts` | La base, la reprise, le départ, l'état | 3, 8 |
| `serveur/stage.ts`, `commun/moments.ts` | La feuille d'étape par village | 4 |
| `commun/draws.ts` | Le tirage sans embuscade | 5 |
| `moteur/src/ui/bulletin.ts`, `deck.ts`, `moment.ts`, `live.ts` | L'auberge et la jauge vivante | 6 |
| `moteur/src/ui/halts.ts`, `map.ts`, `chart.ts`, `net.ts`, `pages/game.ts` | Choisir et partir | 7 |
| `serveur/admin.ts`, `moteur/src/pages/admin.ts`, `demo.ts` | Le retrait du Réveil | 8 |
| `outils/capture.mjs`, `docs/` | Les parcours, les documents | 6, 7, 8, 9 |

---

### Task 1: Les villages de la ligne

**Files:**
- Create: `referentiel/lignes/lyon-valensole/villages.json`, `commun/villages.ts`, `commun/villages.fake.ts`, `commun/villages.test.ts`
- Modify: `commun/line.ts` (à côté de `Spot`), `referentiel/SOURCES.md` (le tableau des fichiers de la ligne)

**Interfaces:**
- Produces, dans `commun/line.ts` :
  ```ts
  /** A halt of the line, with its inn; the last one of a line is its end, which has none. `name`: made up. `place`: the real commune it stands on. Both are proper names: never translated. */
  export type Village = { id: string; s: number; name: string; place: string };
  ```
- Produces, dans `commun/villages.ts` :
  ```ts
  export const villageAt = (villages: Village[], s: number): Village | null;     // the one at exactly `s`
  export const villagesAhead = (villages: Village[], s: number): Village[];      // strictly after `s`, in order
  ```
- Produces, dans `commun/villages.fake.ts` : `villagesEvery(line: Line, metres: number): Village[]` : `{ id: 'v0', s: 0, … }`, `v1`, `v2`… tous
  les `metres`, puis `{ id: 'end', s: line.length, … }`. `name` vaut `Village <n>`, `place` vaut `Place <n>` ; pour la fin, `End` et `End`.

- [ ] **Step 1: Écrire les tests rouges**, dans `commun/villages.test.ts`

  ```ts
  test('the villages of the real line: in order, from Lyon to its very end, 15 to 25 km apart', () => {
    assert.deepEqual([villages[0].s, villages[0].place, villages.at(-1)!.id, villages.at(-1)!.s], [0, 'Lyon', 'valensole', line.length]);
    villages.slice(1).forEach(({ s, id }, i) => { const gap = s - villages[i].s; assert.ok(gap >= 15_000 && gap <= 25_000, `${id}: ${gap} m`); });
  });
  test('each one has a name of its own, and stands on a commune of the line, less than 3 km away', () => {
    assert.equal(new Set(villages.map(v => v.id)).size, villages.length); assert.equal(new Set(villages.map(v => v.name)).size, villages.length);
    for (const { id, s, name, place } of villages) {
      assert.match(id, /^[a-z-]+$/); assert.doesNotMatch(name, /^Les? /); // « au », « aux »: the sentences do not know them
      assert.ok(places.some(p => p.kind === 'commune' && p.name === place && Math.abs(p.at - s) < 3000), id);
    }
  });
  test('where she is, and what is ahead', () => {
    assert.equal(villageAt(villages, 186_000)!.id, 'orange'); assert.equal(villageAt(villages, 186_001), null);
    assert.deepEqual(villagesAhead(villages, 281_000).map(v => v.id), ['manosque', 'valensole']); // not the one she is at
    assert.deepEqual(villagesAhead(villages, line.length), []);
  });
  ```
- [ ] **Step 2: Les voir échouer** — `node --test commun/villages.test.ts` ; attendu : le module n'existe pas.
- [ ] **Step 3: Écrire le fichier de données**, exactement :

  ```json
  [
    { "id": "lyon", "s": 0, "name": "Traboule-Miel", "place": "Lyon" },
    { "id": "vienne", "s": 25000, "name": "Gradins-Dorés", "place": "Vienne" },
    { "id": "roussillon", "s": 44100, "name": "Tuile-Rousse", "place": "Roussillon" },
    { "id": "sarras", "s": 63300, "name": "Boucle-d’Ambre", "place": "Sarras" },
    { "id": "tain", "s": 78300, "name": "Vigne-Bourdonne", "place": "Tain-l'Hermitage" },
    { "id": "valence", "s": 96100, "name": "Essaim-du-Midi", "place": "Valence" },
    { "id": "loriol", "s": 114100, "name": "Gué-des-Butineuses", "place": "Loriol-sur-Drôme" },
    { "id": "montelimar", "s": 137900, "name": "Nougat-la-Ruche", "place": "Montélimar" },
    { "id": "trois-chateaux", "s": 162200, "name": "Trois-Alvéoles", "place": "Saint-Paul-Trois-Châteaux" },
    { "id": "orange", "s": 186000, "name": "Arc-en-Cire", "place": "Orange" },
    { "id": "entraigues", "s": 203600, "name": "Entre-deux-Nectars", "place": "Entraigues-sur-la-Sorgue" },
    { "id": "cavaillon", "s": 224000, "name": "Pollen-les-Melons", "place": "Cavaillon" },
    { "id": "merindol", "s": 242000, "name": "Rive-Bourdonnante", "place": "Mérindol" },
    { "id": "villelaure", "s": 262300, "name": "Château-Propolis", "place": "Villelaure" },
    { "id": "mirabeau", "s": 281000, "name": "Passe-du-Dard", "place": "Mirabeau" },
    { "id": "manosque", "s": 301600, "name": "Mont-Nectar", "place": "Manosque" },
    { "id": "valensole", "s": 317804.8, "name": "Valensole", "place": "Valensole" }
  ]
  ```
- [ ] **Step 4: Écrire le type, `commun/villages.ts` et `commun/villages.fake.ts`** (signatures ci-dessus), puis la ligne de `SOURCES.md` :
  « `villages.json` | Les villages abeilles, inventés pour Hyperbzz, posés sur de vrais lieux ; le dernier est le bout de la ligne | `lieux.json` ».
- [ ] **Step 5: Vérifier** — `node --test commun/villages.test.ts`, puis `git add -A && node outils/check.mjs` ; attendu : `all good`.
- [ ] **Step 6: Commit** — « Pose les villages abeilles de Lyon à Valensole, dans un fichier à part de la ligne »

---

### Task 2: La règle du vol : une destination, l'énergie au kilomètre, le repos à l'heure

Pure, rien ne s'en sert encore : le vol sans destination reste celui d'aujourd'hui jusqu'à la tâche 8.

**Files:**
- Create: `commun/dosage.ts`
- Modify: `commun/flight.ts`, `serveur/world.ts` (`MEAL`, `newborn`, l'appel à `forecast`), `serveur/store.ts` (`addFind`), et tout littéral
  `Flight` que
  `tsc` signale (tests compris) : y ajouter `destination: null, free: false`
- Test: `commun/flight.test.ts`

**Interfaces:**
- Produces, `commun/dosage.ts` :
  ```ts
  // All that is to be tuned by playing (conception of the villages, section 5.2). Points of energy; nowhere else in the code.
  export const GAUGE = 100, PER_KM = 1, REST_PER_HOUR = 10, COFFEE = 10, FIND = 10;
  ```
- Produces, `commun/flight.ts` :
  ```ts
  export type Flight = {
    phase: 'resting' | 'flying' | 'arrived'; s: number; t: number; stage: number;
    wokenAt: number | null; landing: 'sunset' | 'energy' | null;
    /** Metres: where she flies to. Null unless she flies. */ destination: number | null;
    /** This flight costs nothing: it began before the villages. */ free: boolean;
    /** The gauge at `t`: ask `energyAt` for the one of now. */ energy: number;
  };
  export type Refusal = 'flying' | 'arrived' | 'behind' | 'far';
  export function costOf(from: number, to: number): number;                      // points, for metres
  export function energyAt(f: Flight, t: number, s?: number): number;            // at rest it climbs; in flight, `s` (f.s by default) says how far she is by now
  export function hasCoffee(line: Line, f: Flight, t: number): boolean;          // the first departure since today's sunrise where she is
  export function energyToLeave(line: Line, f: Flight, t: number): number;       // energyAt, and the coffee if she has it, GAUGE at most
  export function depart(line: Line, f: Flight, to: number, t: number): { flight: Flight } | { refused: Refusal };
  /** When she would be at each of `stops`, metres in order, if she left now for the last one. Past `horizon` she is counted at 25 km/h. */
  export function arrivals(line: Line, f: Flight, stops: number[], t: number, weather: WeatherLookup, horizon: number): number[];
  ```
- `advance` garde sa signature. Au repos, **`flight.t` ne suit plus l'horloge** : il reste l'instant de la pose, ou de la naissance.

- [ ] **Step 1: Écrire les tests rouges**, avec `line`, `calm`, `newborn`, `at` du fichier de tests (ligne droite de 232 km, cap 157)

  ```ts
  const T1 = at('2026-06-21T08:00'), left = (f: Flight, to: number, t: number) => { const done = depart(line, f, to, t); assert.ok('flight' in done, JSON.stringify(done)); return done.flight; };
  const inn = (facts: Partial<Flight> = {}): Flight => ({ ...newborn, s: 50_000, t: T1, stage: 1, wokenAt: T1 - 2 * HOUR, ...facts }); // she took off this morning: no coffee left

  test('she lands where she was sent, by night too, and a kilometre costs a point', () => {
    const evening = at('2026-06-21T21:00'), { flight, events } = advance(line, left(inn({ t: evening }), 90_000, evening), evening + 5 * HOUR, calm);
    assert.deepEqual(events.map(e => [e.kind, e.s]), [['wake', 50_000], ['landed', 90_000]]);
    assert.deepEqual([flight.phase, flight.s, flight.destination, flight.free, flight.t], ['resting', 90_000, null, false, events[1].t]);
    assert.ok(Math.abs(flight.energy - 60) < 1e-6 && Math.abs(flight.t - evening - 1.6 * HOUR) < MINUTE);
  });
  test('a headwind makes the flight longer, not dearer', () => {
    const go = (weather: WeatherLookup) => advance(line, left(inn(), 70_000, T1), T1 + DAY, weather).flight, against = go(() => ({ ...CALM, windSpeed: 20, windFrom: 157 })), none = go(calm);
    assert.deepEqual([Math.round((against.t - T1) / MINUTE), Math.round((none.t - T1) / MINUTE)], [240, 48]);
    assert.ok(Math.abs(against.energy - 80) < 1e-6 && Math.abs(none.energy - 80) < 1e-6);
  });
  test('the end of the line is an arrival', () => assert.deepEqual((({ phase, s, destination }) => [phase, s, destination])(advance(line, left(inn({ s: 200_000 }), line.length, T1), T1 + DAY, calm).flight), ['arrived', line.length, null]));
  test('a free flight costs nothing', () => assert.equal(advance(line, { ...left(inn(), 70_000, T1), free: true }, T1 + DAY, calm).flight.energy, 100));
  test('at rest the gauge climbs ten points an hour, to a hundred, and the row does not move', () => {
    const f = inn({ energy: 20 });
    assert.deepEqual([0, 6 * MINUTE, 3 * HOUR, 8 * HOUR, 72 * HOUR].map(rest => energyAt(f, T1 + rest)), [20, 21, 50, 100, 100]);
    assert.deepEqual(advance(line, f, T1 + 3 * DAY, calm).flight, f);
  });
  test('in flight the gauge follows her place, and never goes under zero', () => {
    const f = { ...inn({ energy: 30 }), phase: 'flying', destination: 80_000 } as Flight;
    assert.deepEqual([energyAt(f, T1), energyAt(f, T1, 62_000), energyAt(f, T1, 80_001), energyAt({ ...f, free: true }, T1, 62_000)], [30, 18, 0, 30]);
  });
  test('what refuses a departure', () => {
    const why = (f: Flight, to: number) => { const done = depart(line, f, to, T1); return 'refused' in done ? done.refused : 'left'; };
    assert.deepEqual([why(inn(), 50_000), why(inn(), 20_000), why(inn({ energy: 39 }), 90_000), why(inn({ energy: 40 }), 90_000)], ['behind', 'behind', 'far', 'left']);
    assert.deepEqual([why({ ...inn(), phase: 'flying', destination: 60_000 }, 90_000), why({ ...inn(), phase: 'arrived' }, 90_000)], ['flying', 'arrived']);
  });
  test('the coffee: the first departure after sunrise, once a day, a hundred at most', () => {
    const rise = dawnAt(50_000, '2026-06-21'), yesterday = { energy: 0, wokenAt: rise - 10 * HOUR };
    const coffee = (facts: Partial<Flight>, t: number) => hasCoffee(line, inn(facts), t);
    assert.deepEqual([coffee(yesterday, rise - 1), coffee(yesterday, rise), coffee(yesterday, rise + 15 * HOUR)], [false, true, true]);
    assert.deepEqual([coffee({ wokenAt: rise + HOUR }, rise + 5 * HOUR), coffee({ wokenAt: rise - HOUR }, rise + 5 * HOUR), coffee({ wokenAt: null, stage: 0 }, rise + HOUR)], [false, true, true]);
    assert.equal(coffee(yesterday, at('2026-06-21T22:30')), false); // half past midnight in France: that morning is over, the next one has not come
    assert.equal(energyToLeave(line, inn({ ...yesterday, t: rise, energy: 30 }), rise), 40);
    assert.equal(left(inn({ ...yesterday, t: rise, energy: 95 }), 60_000, rise).energy, 100);
  });
  test('she never leaves at the very instant she landed: two samples would have one key', () => {
    const landed = inn({ t: T1 });
    assert.deepEqual([left(landed, 60_000, T1).wokenAt, left(landed, 60_000, T1 + 5).wokenAt, left({ ...newborn, t: T1 }, 60_000, T1).wokenAt], [T1 + 1, T1 + 5, T1]);
  });
  test('the hours of arrival are those of the flight', () => {
    const real = advance(line, left(inn(), 90_000, T1), T1 + DAY, storm).flight.t, [near, far] = arrivals(line, inn(), [70_000, 90_000], T1, storm, Infinity);
    assert.ok(near < far && Math.abs(far - real) < MINUTE);
    assert.deepEqual(arrivals(line, inn(), [], T1, storm, Infinity), []);
  });
  ```
  `dawnAt(s, day)` : le lever du soleil au point `s` de la ligne, par `sunTimes` et `pointAt`. Étendre aussi « one long catch-up equals
  minute-by-minute steps » à un vol avec destination, l'énergie comprise dans l'égalité.
- [ ] **Step 2: Les voir échouer** — `node --test commun/flight.test.ts` ; attendu : `depart` n'est pas exporté.
- [ ] **Step 3: Écrire `commun/dosage.ts` et la règle.** Trois points que les signatures ne disent pas :
  - dans `advance`, le but est `flight.destination ?? line.length` ; le soleil et l'énergie n'arrêtent que le vol **sans** destination ; chaque
    pas retire `costOf(from, to)` si le vol est compté, jamais sous 0 ; se poser remet `destination: null, free: false` ;
  - `depart` : l'instant du départ est `f.stage ? Math.max(t, f.t + 1) : t` ; `behind` quand `to <= f.s` ; `far` quand
    `costOf(f.s, to) > energyToLeave(line, f, t)` ; le vol part avec `energyToLeave` ;
  - `hasCoffee` : `sunrise = sunTimes(<là où elle est>, t).sunrise`, et vrai si `t >= sunrise && dayOf(sunrise) === dayOf(t) && (f.wokenAt === null ||
    f.wokenAt < sunrise)`. Commentaire : `shortcut: in June a take-off in the two minutes after sunrise can count for the next inn's morning too;
    keep the instant of the coffee if that ever matters`.
- [ ] **Step 4: Brancher le dosage** : `MEAL` devient `FIND`, le `100` de `newborn` devient `GAUGE`, et le `least(100, …)` de `addFind` reçoit
  `GAUGE` en
  paramètre SQL. Dans `describe`, passer à l'ancien `forecast` une abeille posée avec `t` à l'heure courante : il compte depuis `f.t`.
- [ ] **Step 5: Vérifier** — `node --test commun/flight.test.ts serveur/world.test.ts`, puis `git add -A && node outils/check.mjs`.
- [ ] **Step 6: Commit** — « Écrit la règle de la route : une destination, un point par kilomètre, dix par heure de repos, le café du matin »

---

### Task 3: Le serveur : la reprise, le départ, les haltes dans l'état

**Files:**
- Modify: `serveur/store.ts` (`VERSIONS`, `FLIGHT`, `columns`, `addHive`, `addBee`, `save`), `serveur/world.ts`, `serveur/http.ts`,
  `serveur/main.ts:39,58`,
  `commun/api.ts`, `commun/villages.ts`, `outils/capture.mjs` (`startGame` : lire `villages.json` et le passer à `createWorld`)
- Test: `commun/villages.test.ts`, `serveur/{store,world,http,sister,find,out,stage,admin,importer}.test.ts` ; ajouter les champs neufs aux `State` de
  `moteur/src/{live,net}.test.ts` et `moteur/src/ui/moment.test.ts`

**Interfaces:**
- Consumes: tâche 1 (`Village`, `villageAt`, `villagesAhead`, `villagesEvery`), tâche 2 (`depart`, `arrivals`, `energyToLeave`, `hasCoffee`,
  `costOf`).
- Produces, `commun/api.ts` :
  ```ts
  /** A halt ahead of a bee at rest, as things stand at `State.now`. */
  export type Stop = Village & {
    km: number; cost: number;       // kilometres along the line, and points, neither rounded
    lasts: number;                  // milliseconds of flight if she leaves now, with the wind that is forecast
    inReach: boolean;               // the coffee of the morning included
    readyAt: number | null;         // when the rest will bring it in reach; null when it is, or when even a full gauge would not do
    visited: boolean;               // a bee of the hive has landed there
  };
  // in State:
  halt: Village | null;             // where she rests or where she flies to; null at an inn of fortune, away from any village
  stops: Stop[];                    // all the halts ahead, in order; empty unless she rests
  coffee: boolean;                  // her next departure, if it is now, has the coffee of the morning
  ```
- Produces, `commun/villages.ts` : `stopsFrom(line: Line, villages: Village[], f: Flight, t: number, weather: WeatherLookup, horizon: number):
  Omit<Stop, 'visited'>[]`
- Produces, `serveur/world.ts` : `createWorld` prend `villages: Village[]`, **obligatoire** ; `World.depart(hiveId: number, village: unknown):
  Promise<{ left: boolean; state: State } | null>`,
  null pour un identifiant inconnu, `left` vrai si elle vole vers ce village.
- Produces: `POST /api/depart`, selon la décision 10.
- `waitsSince`, `lostKm`, `forecast.stagesLeft` et `POST /api/wake` restent jusqu'à la tâche 8.

- [ ] **Step 1: Écrire les tests rouges de `stopsFrom`**, dans `commun/villages.test.ts`, sur une ligne droite, `villagesEvery(line, 20_000)`, sans
  vent, abeille
  posée à 40 km, énergie 50, déjà partie ce matin :

  ```ts
  assert.deepEqual(stops.slice(0, 6).map(v => [v.id, v.km, v.cost, v.inReach, v.readyAt]), [
    ['v3', 20, 20, true, null], ['v4', 40, 40, true, null], ['v5', 60, 60, false, T + HOUR], ['v6', 80, 80, false, T + 3 * HOUR], ['v7', 100, 100, false, T + 5 * HOUR], ['v8', 120, 120, false, null]]);
  assert.ok(Math.abs(stops[0].lasts - 48 * MINUTE) < MINUTE);
  // with the coffee: 60 is in reach, and 80 comes an hour sooner
  // `inReach` says the same as `depart`, for each stop and for energies 0, 19.9, 20, 50 and 100
  ```
- [ ] **Step 2: Écrire les tests rouges du serveur**

  ```ts
  // serveur/world.test.ts — line of 232 km, villagesEvery(line, 20_000)
  test('the bees on their way when the villages came: a free flight to the next one, a full gauge, never backwards', async () => {
    const db = await freshDatabase(); await openStore(db, VERSIONS.slice(0, 1));
    await db.query("INSERT INTO hive (secret_hash, pseudo) VALUES ('a', 'A'), ('b', 'B'), ('c', 'C')");
    await db.query(`INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, landing, energy) VALUES
      (1, 1, 7, 'flying', 61000, $1, 2, $2, NULL, 40), (2, 1, 7, 'resting', 33333, $2, 1, $2, 'sunset', 40), (3, 1, 7, 'flying', 225000, $1, 3, $2, NULL, 40)`, [MORNING, MORNING - 3 * HOUR]);
    // createWorld on it, no wind, the clock at MORNING + 5 minutes; `place(hive)` reads phase, s and energy in the state
    const { flight, halt } = await world.state(1);
    assert.deepEqual([flight.phase, flight.destination, flight.free, flight.energy, halt!.id], ['flying', 80_000, true, 100, 'v4']); assert.ok(flight.s > 61_000);
    const resting = await world.state(2);
    assert.deepEqual([resting.flight.phase, resting.flight.s, resting.flight.energy, resting.halt, resting.stops[0].id], ['resting', 33_333, 100, null, 'v2']);
    clock.advance(2 * HOUR); await world.tick();
    assert.deepEqual([await place(1), await place(3)], [['resting', 80_000, 100], ['arrived', line.length, 100]]); // phase, s, energy
    assert.equal((await world.depart(2, 'v2'))!.left, true); // an inn of fortune is an inn
  });
  const CALM_AIR = { weather: () => CALM };
  test('two departures to the same village make one flight', async () => {
    const { world, hive, store, clock } = await setup(CALM_AIR), both = await Promise.all([world.depart(hive, 'v3'), world.depart(hive, 'v3')]);
    assert.deepEqual(both.map(a => [a!.left, a!.state.flight.stage, a!.state.flight.energy, a!.state.flight.wokenAt]), Array(2).fill([true, 1, 100, MORNING]));
    clock.advance(MINUTE);
    const other = (await world.depart(hive, 'v4'))!;
    assert.deepEqual([other.left, other.state.flight.destination, (await store.events(hive)).filter(e => e.kind === 'wake').length], [false, 60_000, 1]);
  });
  test('a departure that cannot be changes nothing', async () => {
    const { world, hive, store, clock } = await setup(CALM_AIR), { id } = await store.bee(hive);
    const flight: Flight = { phase: 'resting', s: 60_000, t: clock.t, stage: 1, wokenAt: clock.t - HOUR, landing: null, destination: null, free: false, energy: 30 };
    await store.save(id, { flight, samples: [], events: [] });
    for (const to of ['v5', 'v1', 'v3']) assert.deepEqual([(await world.depart(hive, to))!.left, (await store.bee(hive)).flight], [false, flight], to); // 40 points away, behind her, here
    for (const to of ['nowhere', '__proto__', 7, null, undefined]) assert.equal(await world.depart(hive, to), null);
    assert.equal((await world.depart(hive, 'v4'))!.left, true);
  });
  test('a server stopped in flight, then at rest, loses nothing', async () => { // in place of « a server stopped overnight loses nothing »
    const t = at('2026-06-21T20:00'), stopped = await setup({ t, ...CALM_AIR }), other = await setup({ t, ...CALM_AIR });
    for (const { world, hive } of [stopped, other]) await world.depart(hive, 'v4'); // 80 km: 3 h 12
    for (let i = 0; i < 14 * 4; i++) { other.clock.advance(HOUR / 4); await other.world.tick(); }
    stopped.clock.advance(14 * HOUR);
    const store = await openStore(stopped.db), world = await stopped.open(store); await world.tick();
    const { flight } = await world.state(stopped.hive);
    assert.deepEqual(flight, (await other.world.state(other.hive)).flight);
    assert.deepEqual([flight.phase, flight.s, ...[0, 1, 9].map(h => Math.round(energyAt(flight, flight.t + h * HOUR)))], ['resting', 80_000, 20, 30, 100]);
    assert.deepEqual([await store.samples(1), await store.events(1)], [await other.store.samples(1), await other.store.events(1)]);
  });
  test('the state at the inn: the halts ahead, what they cost, those the hive has seen', …) // a first bee lands on v2 and arrives; her sister at v0 has visited true on v2 alone and on the end; in flight, stops is [] and halt is where she goes
  test('the page of before can still wake her: she flies to the next village', …) // goes with task 8
  // serveur/http.test.ts, in place of « two touches on the wake-up »
  test('two touches on the departure: one flight, two 200; too far, 409 and the state; an unknown village, 400', …) // body.error is 'bad-village'
  // serveur/store.test.ts: « from an empty database… » expects version 3 in its message; destination and free are read as they were written, null and 61_000.5, true and false
  ```
- [ ] **Step 3: Les voir échouer** — `node --test commun/villages.test.ts serveur/world.test.ts serveur/http.test.ts serveur/store.test.ts`
- [ ] **Step 4: La base.** Ajouter à `VERSIONS`, sans toucher à la première entrée :
  ```ts
  [ // the villages: where a flight goes, and whether it is counted. `landing` stays, unread: the import from SQLite still fills it
    'ALTER TABLE bee ADD COLUMN destination double precision, ADD COLUMN free boolean NOT NULL DEFAULT false',
    "UPDATE bee SET energy = 100 WHERE phase <> 'arrived'",
  ]
  ```
  Lire et écrire `destination` et `free` partout où `landing` l'est.
- [ ] **Step 5: La reprise, dans `catchUp`**, avant `advance` : une abeille en vol dont `destination` est null devient
  `{ …, destination: villagesAhead(villages, s)[0]?.s ?? line.length, free: true, energy: GAUGE }`. Le `save` qui suit l'écrit. C'est la même phrase
  qui fait voler `wake` jusqu'au prochain village d'ici la tâche 8.
- [ ] **Step 6: `World.depart`, la route, l'état.** `visited` : `held.events(hive)` contient un événement autre que `wake` à moins de 1 000 m du
  village.
  `describe` appelle `stopsFrom` avec l'horizon des 48 heures déjà utilisé pour `forecast`.
- [ ] **Step 7: Passer les tests du serveur au départ.** Dans chaque fichier, `villages: villagesEvery(line, …)` et `depart` au lieu de `wake`. Les
  tests qui
  comptaient sur le coucher du soleil (pose, repos, seconde étape) choisissent un village ; ceux qui volaient toute la ligne enchaînent des départs
  séparés
  par `10 * HOUR` de repos. Supprimer « she sleeps until a wake-up by day… » (`world.test.ts`) ; garder de « she waits since sunrise… »
  (`sister.test.ts`) ce qui précède son premier vol, jusqu'à la tâche 8. L'intention de chaque test reste celle de son nom.
- [ ] **Step 8: Vérifier** — `node --test "serveur/**/*.test.ts"`, puis `git add -A && node outils/check.mjs`. Essai à la main : `npm run build`, puis
  `node --env-file=.env serveur/main.ts` (`.env.exemple` dit quoi y mettre) ; la page s'ouvre et « Le Réveil » la fait voler vers le village suivant.
- [ ] **Step 9: Commit** — « Tient la route au serveur : la destination, le départ, les haltes chiffrées, et la reprise des abeilles en voyage »

---

### Task 4: La Feuille d'étape d'un village à l'autre

**Files:**
- Modify: `commun/moments.ts:13,69` (l'écart), `serveur/stage.ts`, `serveur/world.ts` (les deux appels), `traductions/fr.json`, `traductions/en.json`
- Test: `commun/moments.test.ts`, `serveur/stage.test.ts`, `moteur/src/ui/{sheet,logbook}.test.ts`

**Interfaces:**
- Produces: `writeSheet(line, places, villages: Village[], stage, samples, finds, past)` et `writeLog(places, villages: Village[], stages, now)`.
  `StageSheet` et `LogLine` ne
  changent pas de forme : les feuilles déjà écrites restent lisibles.

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // commun/moments.test.ts, in place of « exactly 10 km and 20 minutes… » and « a stage of under 10 km… »
  test('on a short stage the moments keep a fifth of it between them, 10 km and 20 minutes at most', () => {
    const short = day({ minutes: 48, speed: m => (m === 20 ? 40 : 25), places: [commune(6_000, 14_000)] }); // 20 km in 45 minutes
    assert.deepEqual(slots(short), ['wake', 'highest', 'peak', 'place', 'landing']);
    for (const [a, b] of pairs(chooseMoments(short))) assert.ok(Math.abs(a.s - b.s) >= 4_000 && Math.abs(a.t - b.t) >= 9 * MINUTE);
  });
  test('one sample is one moment, and none is none', () => {
    assert.deepEqual([slots(day({ minutes: 0 })), slots({ ...flatDay, samples: [] })], [['landing'], []]);
  });
  // serveur/stage.test.ts
  test('a sheet and the logbook name the villages, or the communes away from them', …) // from v0 to v2: title.from 'Village 0', title.to 'Village 2', and the `wake` and `landed` lines too; from 33_333 m, title.from is the commune of the test places
  ```
  Le test des 500 jours tirés au hasard compare à l'écart de chaque étape, pas à 10 km.
- [ ] **Step 2: Les voir échouer** — `node --test commun/moments.test.ts serveur/stage.test.ts`
- [ ] **Step 3: Écrire.** L'écart : `Math.max(1, Math.min(APART, (last.s - first.s) / 5))`, de même pour le temps ; le `1` garde un seul moment pour
  un seul relevé. Le nom d'un lieu :
  `villageAt(villages, s)?.name ?? communeOver(places, s)`, dans une seule fonction de `serveur/stage.ts`.
- [ ] **Step 4: Les mots**, fr puis en :

  | Clé | fr | en |
  |---|---|---|
  | `sheet.woken` | Départ | Departure |
  | `sheet.wake`, `logbook.wake` | Elle part | She leaves |
  | `sheet.landing`, `logbook.landed` | Elle arrive à l’auberge | She reaches the inn |
  | `sheet.arrival`, `logbook.arrived` | Elle arrive au bout de la ligne | She reaches the end of the line |

- [ ] **Step 5: Vérifier** — `node --test commun/moments.test.ts serveur/stage.test.ts moteur/src/ui/sheet.test.ts moteur/src/ui/logbook.test.ts`,
  puis `git add -A && node outils/check.mjs`.
- [ ] **Step 6: Commit** — « Écrit la Feuille d'étape de village en village, avec ses moments sur une étape courte »

---

### Task 5: La fin des embuscades en vol

**Files:**
- Modify: `commun/draws.ts`, `serveur/store.ts:33` (`Encounter`), `serveur/world.ts` (`presence`), `outils/capture.mjs` (le tirage fixe de
  `startGame`, 0,5 → 0,2)
- Test: `commun/draws.test.ts`, `serveur/find.test.ts`

**Interfaces:**
- Produces: `Drawn = 'object' | 'nothing'`. `Encounter.kind` devient `Drawn | 'ambush'` : les anciennes lignes restent dans la base et ne donnent
  rien.

- [ ] **Step 1: Écrire les tests rouges**, à la place de « a hidden ambush counts as empty » et « one chance in three each »

  ```ts
  test('an object one time in three, as before, and nothing else', () => {
    const kinds = Array.from({ length: 300 }, (_, i) => draw(due, T1, 0, () => (i + 0.5) / 300).drawn);
    assert.deepEqual([kinds.filter(k => k === 'object').length, kinds.filter(k => k === 'nothing').length], [100, 200]);
  });
  // serveur/find.test.ts, in place of « an ambush is kept and never shown »
  test('a draw that gives nothing leaves nothing in the database', …)          // encounters: ['object'] alone, draws.empty 1
  test('an ambush drawn before the villages waits for nobody', …)              // saveDraws with kind 'ambush', then presence gives glimmer null, and state answers
  ```
- [ ] **Step 2: Les voir échouer** — `node --test commun/draws.test.ts serveur/find.test.ts`
- [ ] **Step 3: Écrire** : un objet quand `chance < 1 / 3`, rien sinon ; le plafond, le premier tirage et les trois tirages vides ne changent pas.
  Dans les tests, le tirage qui
  donne un objet passe de 0,5 à 0,2, et l'objet attendu avec lui (`PILOTS[Math.floor(0.2 * 5)]`).
- [ ] **Step 4: Vérifier** — les deux fichiers, puis `git add -A && node outils/check.mjs`.
- [ ] **Step 5: Commit** — « Retire les embuscades du vol : le trajet se regarde, les objets restent »

---

### Task 6: L'auberge : la jauge vivante et le bulletin du départ

**Files:**
- Modify: `moteur/src/ui/bulletin.ts`, `moteur/src/ui/deck.ts`, `moteur/src/ui/moment.ts` (`restOf`), `moteur/src/scene/terrace.ts` et
  `moteur/src/scene/scene.ts` (les tasses vides retirées), `moteur/src/live.ts` (`stateAt`),
  `moteur/src/ui/replay.ts` (`replayAt`),
  `moteur/src/ui/map.ts` (l'appel à `journeyWords`), `moteur/src/pages/{game,demo}.ts` (les appels), `traductions/*.json`, `outils/capture.mjs`
  (parcours `auberge`)
- Test: `moteur/src/ui/{bulletin,deck,moment,replay,map}.test.ts`, `moteur/src/live.test.ts`, `moteur/src/scene/terrace.test.ts`

**Interfaces:**
- Consumes: `State.halt`, `State.stops`, `State.coffee`, `energyAt`, `GAUGE`, `COFFEE`, `REST_PER_HOUR`.
- Produces:
  ```ts
  // bulletin.ts, in place of waitWords. One sentence each; `coffee` is '' when there is none
  export function innWords(texts: Texts, state: State): { where: string; gauge: string; coffee: string; reach: string };
  // deck.ts: Outlook = { weather: Weather; halt: string | null }  — the name; journeyWords takes `halt: string | null` where it took stagesLeft, and gives `halt` where it gave `stages`
  // moment.ts: restOf(state): Rest | undefined — no cups any more. emptyCups stays exported, unused here, until task 8 deletes it with its last caller (pages/admin.ts)
  // terrace.ts: show(pose: Pose, rest: Rest | undefined, dt: number) — the empty cups (the InstancedMesh, CUPS) are gone; her own cup and its steam stay
  // scene.ts: Moment loses `cups`
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // bulletin.test.ts — now 09:00Z, at 'orange', landed at 07:00Z with 44 points: 64 now. `stop(name, facts)` builds a Stop
  assert.deepEqual(innWords(fr, state), { where: 'À l’auberge : Arc-en-Cire, Orange.', gauge: 'Énergie 64. Pleine dans 3 h 36.', coffee: '', reach: 'À portée : 3 haltes, jusqu’à Rive-Bourdonnante.' });
  // halt null → 'Auberge de fortune, au bord de la ligne.' ; 100 points → 'Énergie 100. La jauge est pleine.' ; coffee → 'Le café du matin est offert : 10 points de plus au départ.'
  // one stop in reach → 'À portée : une halte, Entre-deux-Nectars.' ; none, readyAt in 72 minutes → 'Aucune halte à portée. Entre-deux-Nectars dans 1 h 12 de repos.'
  // stops [] (landed without the server) → reach ''
  // deck.test.ts: at rest, 'Énergie 64' at the hour of the server, two hours after a row at 44; in flight 12 km after a row at 80: 'Énergie 68'; 63,9 shows 63: the gauge never promises a point she has not
  //   journeyWords(...).halt: 'Vers Arc-en-Cire' in flight, 'À l’auberge : Arc-en-Cire' at rest, 'Auberge de fortune' without a name, 'Elle est à Valensole' arrived
  // live.test.ts
  test('landed without the server: at rest where she went, the gauge down by the kilometres, no halt offered yet', () => {
    const there = stateAt(flying, receivedAt, receivedAt + 9 * HOUR, line); // from 100 km, 90 points, to 170 km
    assert.deepEqual([there.flight.phase, there.flight.s, there.flight.t, there.flight.destination, there.flight.free, there.stops], ['resting', 170_000, landsAt, null, false, []]);
    assert.ok(Math.abs(there.flight.energy - 20) < 1e-6 && energyAt(there.flight, landsAt + HOUR) > 29.9);
  });
  // moment.test.ts: restOf by day → 'coffee', by night → 'sleep', in flight → undefined, arrived → 'arrived'; the tests of the cups on her table are deleted
  // terrace.test.ts: no empty cup on the table whatever the rest; steam over her coffee only; one draw call fewer than with the cups
  // replay.test.ts: the end of a flight is drawn again with a coffee by day, asleep by night, arrived at the end of the line
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/live.test.ts "moteur/src/ui/*.test.ts"`
- [ ] **Step 3: Écrire.** Le bulletin garde son titre, le lien de la ruchée et la bande du vent ; `where`, `gauge`, `coffee` et `reach` remplacent
  `.late` et `.left`. La jauge se recalcule à chaque
  image depuis `state.now`, arrondie vers le bas ; les temps vers le haut, à la minute. `replayAt` prend la ligne entière et lit le soleil au point
  du relevé.
- [ ] **Step 4: Les mots.** Nouvelles clés `bulletin.{inn,camp,gauge,full,coffee,reachOne,reachMany,reachNone}` et `deck.{bound,inn,camp}`, avec les
  phrases ci-dessus ; retirer `bulletin.{late,waits,first,left,reach}` et
  `deck.{stages,stage,today}`. Réécrire :
  - `why.energy` : « Son endurance est inventée : une vraie butineuse vole environ 59 km par jour. Ici, un kilomètre coûte 1 point, et une heure
    d’auberge en rend 10. » ;
  - `why.rest` : « Les kilomètres qui restent le long de la ligne, et la halte où elle va. » ;
  - `why.sun` : « Elle vole jusqu’à la halte choisie, de jour comme de nuit. ».
  En anglais, les mêmes phrases ; les nombres viennent de `commun/dosage.ts` par des `{trous}`, pas du texte.
- [ ] **Step 5: Voir l'auberge.** Ajouter `auberge` à `JOURNEYS`, horloge arrêtée : naissance, `store.save` d'une abeille posée à Orange (186 000
  m), étape 2, 44 points, il y a deux heures ; images
  `telephone-jour`, `telephone-nuit` (l'horloge avance), `fortune` (posée à 190 000 m), `bureau-jour`. Lancer `npm run build && node
  outils/capture.mjs --parcours auberge`, attendu `console: no error`, et **regarder les quatre
  images** de `fabrique/bruts/captures/` : la terrasse se voit, aucune phrase ne déborde ni n'est coupée à 390 px, la jauge et la portée se lisent.
- [ ] **Step 6: Vérifier** — `git add -A && node outils/check.mjs`.
- [ ] **Step 7: Commit** — « Ouvre l'auberge : la jauge qui remonte, ce qu'elle permet, et plus aucun kilomètre perdu »

---

### Task 7: Choisir la halte sur la grande carte, et partir

**Files:**
- Create: `moteur/src/ui/halts.ts`, `moteur/src/ui/halts.test.ts`
- Modify: `moteur/src/ui/{map,chart,moment,birth,sheet}.ts`, `moteur/src/net.ts`, `moteur/src/pages/game.ts`, `moteur/src/style.css` (`.map`,
  `.chart`), `moteur/src/ui/dom.fake.ts` (`disabled`), `traductions/*.json`, `outils/capture.mjs`
- Test: `moteur/src/ui/{map,chart,moment,birth,credits}.test.ts`, `moteur/src/net.test.ts`

**Interfaces:**
- Consumes: `State.stops`, `State.halt`, `State.coffee`, `POST /api/depart`.
- Produces:
  ```ts
  // halts.ts — the halts ahead as a list of buttons, and the one that leaves
  export function createHalts(texts: Texts, picked: () => void, leave: (village: string) => void): {
    box: HTMLElement; readonly picked: string | null; pick(id: string | null): void; show(stops: Stop[], now: number): void };
  export function stopWords(texts: Texts, stop: Stop, now: number): string;
  // chart.ts
  export type Mode = 'near' | 'follow' | 'whole' | 'reach';          // 'reach': from her to one full gauge ahead, north up
  export function stopNear(stops: Stop[], frame: Frame, line: Line, at: { x: number; y: number }): string | null; // the nearest one drawn, 28 pixels away at most
  // map.ts
  type Offer = { stops: Stop[]; energy: number; coffee: boolean; halt: Village | null };
  createMap(texts, lang, line, places, sources, leave: (village: string) => void): { button; readonly on: boolean; open(): void; show(reading, ahead, localNow, offer: Offer | null): void; close(): void }
  // net.ts: depart: (body?: { village: string }) => Promise<string | null>   — by the same `once`, which now takes a body
  // moment.ts: MomentAction = 'depart' | 'sheet' | 'glimmer' | 'vision' | 'out' | 'sister'
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // halts.test.ts
  // stopWords: '18 km, 43 min de vol, 18 points' ; visited adds ', déjà visité' ; '38 km, 1 h 32 de vol. Il manque 8 points : à portée dans 48 min' ; cost over 100: '132 km, 5 h 17 de vol. Trop loin d’ici : plus d’une jauge pleine'
  //   (times, cost and missing rounded up, so 22.4 points never look like 22 against a gauge of 22)
  // each stop is a <button> whose text has its name, its place and stopWords; aria-pressed says which one is picked
  // nothing picked: the last button says 'Choisis une halte' and is disabled; picked in reach: 'Partir vers Entre-deux-Nectars', and a click gives leave('entraigues'); picked out of reach: disabled
  // show() with other numbers keeps the same button nodes, the pick and the focus; a picked stop that is gone is picked no more
  // chart.test.ts: 'reach' at Orange holds Rive-Bourdonnante and Château-Propolis and not Valensole; 50 m before the end of the line the scale is finite and she is in the picture
  //   stopNear: a point 10 px from a halt gives it, 40 px from every halt gives null
  // map.test.ts
  test('at the inn the big map is the choice: the halts, lit or grey, and a departure', …)   // open() before show(): opens at the next picture; circles of class 'stop' and 'stop far'; a departure calls leave once
  test('in flight, arrived or in an instant drawn again it offers no departure', …)          // no button of a halt in the dialog; the big map says what it said
  test('a click on the picture picks the halt under it, and the list shows it', …)
  // moment.test.ts: at rest → 'depart' at noon, at midnight, at sunrise ± 1; { sheet: true } → 'sheet'; the other rows as before
  // net.test.ts, in place of the three tests of the wake-up
  test('two touches are one request, with the village; a 409 brings the state and is no error', …) // asked: [{ route: 'POST depart', body: { village: 'orange' } }]
  // birth.test.ts: « born at night, the hour of the sunrise… » goes: nobody waits for the sun any more
  ```
- [ ] **Step 2: Les voir échouer** — `node --test moteur/src/net.test.ts "moteur/src/ui/*.test.ts"`
- [ ] **Step 3: Écrire la carte du choix.** Quand `offer` n'est pas null et qu'elle est posée :
  - la grande carte s'ouvre en `reach` ; « Toute la ligne » reste, et montre les mêmes haltes ; les noms écrits sont ceux des haltes, par `namesIn` ;
  - en tête : « À l’auberge » ou « Auberge de fortune », le nom du village ou de la commune, puis « Énergie 64 : 64 km de portée », et « , 10 de
    plus avec le café » s'il est offert ;
  - au pied, `halts.box` prend la place des kilomètres et du soleil ; la liste défile, le bouton du départ reste visible ;
  - le SVG reste `aria-hidden` : la liste est la version au clavier. `pointer-events` ne revient que sur la grande carte, pendant le choix.
- [ ] **Step 4: Relier dans `game.ts`.** `depart` : `map.open()`. `leave(village)` : `send(() => net.depart({ village }))`, puis fermer la carte si
  elle vole, sinon dire `error.not-left`. `map.show` est aussi appelé dans la vue tunnel quand
  `map.on`. `SCREENS` : `depart` et `sheet` donnent `waiting`, où le bulletin s'affiche. La Feuille d'étape lue est gardée sous `hyperbzz.sheet`
  dans `localStorage`, avec la valeur `String(flight.wokenAt)`, comme `hyperbzz.tube` : un stockage refusé ne casse rien, et
  une variable tient le temps de la page. `writeSheet` (`ui/sheet.ts`) perd son argument `note`, qui disait l'heure du lever. Retirer `sleepsUntil`
  de la naissance (le ciel d'avant la naissance garde la nuit), `nextSunrise`, `asleep`, et l'argument `sunrise` de `createBirth`.
- [ ] **Step 5: Les mots.** `moment.depart` « Choisir la prochaine halte », `moment.takeoff` reste pour la première étape ;
  `map.{inn,camp,energy,coffee}`, `halts.{label,plain,visited,missing,never,pick,leave}`, `error.not-left` « Elle n’a pas pu partir. La carte est à
  jour : choisis encore. »,
  `error.bad-village` « Cette halte n’existe plus. Recharge la page. ». Retirer `moment.{wake,sleep,asleep}`.
- [ ] **Step 6: Voir la carte.** Parcours `carte` : l'abeille posée à Orange, 44 points, il y a deux heures ; images `choix-telephone`,
  `choix-petit` (360 × 640), `choix-couche` (844 × 390), `choix-bureau`, `choix-pris` (une halte choisie) ; puis Tab jusqu'à une halte, Entrée, Tab,
  Entrée : elle vole.
  Parcours `matin` : naissance, choix de la halte la plus lointaine à portée, vol, arrivée et feuille d'étape, nuit, matin avec le café, jusqu'à
  Valensole, puis la sœur ; aucune attente du soleil. Retirer `twin.wake` de `soir`, et faire de sa journée un vol de Lyon à Tain-l'Hermitage.
  Lancer `npm run build`, puis `node outils/capture.mjs --parcours carte`, `--parcours matin`, `--parcours soir`, et `node outils/capture.mjs --page
  rangee`. Attendu : `console: no error`. **Regarder chaque image de `choix-…`** : les haltes allumées et grises se distinguent sans la
  couleur seule, aucun nom n'en couvre un autre, chaque bouton fait 44 px au moins, le bouton du départ se voit sans défiler.
- [ ] **Step 7: Vérifier** — `git add -A && node outils/check.mjs`.
- [ ] **Step 8: Commit** — « Fait choisir la prochaine halte sur la grande carte, à toute heure »

---

### Task 8: Le retrait du Réveil

**Files:**
- Modify: `commun/flight.ts`, `commun/api.ts`, `serveur/{world,http,store,admin}.ts`, `moteur/src/pages/{demo,admin,game}.ts`,
  `moteur/src/{live,net}.ts`, `moteur/src/ui/map.ts` (`Ahead`), `traductions/*.json`, `outils/capture.mjs` (la démonstration, et les `landing: null`
  écrits à la main)
- Test: tous ceux que `tsc` et `npm test` désignent

**Interfaces:**
- Retirés : `emptyCups` (`moteur/src/ui/moment.ts`, son dernier appelant est `pages/admin.ts`) et le mot `{cups}` de `admin.lost`, `wake`, `lostKm`, `Flight.landing`, la branche du vol sans destination dans `advance`, `World.wake`, `POST /api/wake`, `waitsSince`,
  `State.waitsSince`, `State.lostKm`, `forecast.stagesLeft`.
- Produces:
  ```ts
  /** Where and when she lands; where and since when she is there, when she does not fly. Past `horizon` she is counted at 25 km/h. */
  export function forecast(line: Line, f: Flight, weather: WeatherLookup, horizon: number): { landsAt: number; landsS: number };
  export type BeeStatus = Flight['phase'];                             // the panel counts resting, flying, arrived
  // AdminReport.hives.recent[]: restsSince: number | null             // flight.t while she rests, in place of waitsSince
  ```

- [ ] **Step 1: Écrire les tests rouges**

  ```ts
  // flight.test.ts: the forecast is what then happens (storm, 40 km); past the horizon the weather is not asked and she is counted at 25 km/h; at rest { landsAt: f.t, landsS: f.s }
  // admin.test.ts: phases { resting: 2, flying: 1, arrived: 1 }; the resting ones have restsSince = the instant they landed or were born; at night the counts do not change
  // pages/admin.test.ts: 'se repose depuis 2 h 00', and no cup
  // http.test.ts: 'POST /api/wake' gives 404
  // demo.test.ts
  test('with or without the wind she arrives; the headwind takes her three quarters of an hour more', () => { // about 4 h 32 and 3 h 46
    assert.deepEqual([windy.phase, calm.phase], ['arrived', 'arrived']); assert.ok(windy.t - calm.t > 0.5 * HOUR && windy.t - calm.t < HOUR);
  });
  // a day lasts under a minute: map ≤ 12 s, landscape between 20 and 36 s, rest ≤ 13 s
  ```
- [ ] **Step 2: Les voir échouer** — `node --test commun/flight.test.ts serveur/admin.test.ts "moteur/src/pages/*.test.ts"`
- [ ] **Step 3: Retirer**, en suivant `node_modules/.bin/tsc --noEmit` jusqu'à zéro erreur. `perTenKm`, `seenAt` et `flown` du panneau ne changent
  pas. La base garde sa colonne `landing` : ni lecture ni écriture.
- [ ] **Step 4: La démonstration** : `START = 224_000`, `REST_SPEED = 4000`, le vol construit par `depart(line, <posée à START, jauge pleine>,
  line.length, sunrise)`, et l'autre journée après l'arrivée. Son tableau de vol reçoit `halt: t(texts, 'demo.to')`. Dans `capture.mjs`, `vent-pose`
  et `vent-crepuscule` attendent une arrivée, et les heures des images suivent les nouvelles journées. `demo.flying` devient « Partie au lever du
  soleil, elle vole. » ; `demo.landed` disparaît.
- [ ] **Step 5: Les mots du panneau** : `admin.waiting` et `admin.night` deviennent `admin.resting` « À l’auberge » ; `admin.one.resting` « à
  l’auberge » ; `admin.lost` devient `admin.rests` « se repose depuis {time} ».
- [ ] **Step 6: Chercher les restes** — `grep -rnE "lostKm|waitsSince|stagesLeft|'sunset'|/api/wake|nextSunrise|waitWords" commun serveur moteur/src
  outils` ne rend rien ; toute clé de `traductions/fr.json` retirée du code l'est aussi des deux fichiers.
- [ ] **Step 7: Vérifier** — `git add -A && node outils/check.mjs`, puis `npm run build && node outils/capture.mjs --page demo` ; attendu :
  `console: no error`.
- [ ] **Step 8: Commit** — « Retire le Réveil, le coucher automatique et les kilomètres perdus »

---

### Task 9: Tous les parcours, et les documents

**Files:**
- Modify: `outils/capture.mjs` (l'en-tête, et ce que les parcours révèlent), `docs/passation.md`, `docs/exploitation.md`,
  `docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md`, `docs/superpowers/specs/2026-12-26-hyperbzz-regles-design.md`,
  `docs/superpowers/specs/2026-12-27-villages-abeilles-design.md` (l'état, la section 11)

- [ ] **Step 1: Jouer tous les parcours** après `npm run build` : `--parcours` `matin`, `soir`, `objet`, `plateau`, `vue`, `carte`, `reglages`,
  `auberge`, puis `--page rangee` et `--page demo`. Attendu : `console: no error` à chacun. Un défaut du jeu se corrige avec un test ; un parcours
  qui attendait l'ancienne règle se réécrit.
- [ ] **Step 2: `docs/passation.md`** : la ligne « Règles du jeu » du premier tableau ; « Le matin et l'arrivée » devient « L'auberge, le choix et
  l'arrivée » ; « Le carnet et la Feuille d'étape », « Les objets au bord du chemin » (plus d'embuscade) et « La carte du voyage » suivent ; la «
  Prochaine action » : OshOEz valide la liste des villages, puis règle le dosage en jouant ; ce qui n'est pas vérifié.
  Y dire comment changer un village : une ligne de `villages.json`, `node --test commun/villages.test.ts`, et une abeille posée à l'ancienne place y
  reste, à une auberge de fortune.
- [ ] **Step 3: Le document d'orientations, section 4** : une ligne « Villages abeilles (2026-12-27) », avec la décision d'OshOEz et le lien vers la
  conception ; noter « remplacé le 2026-12-27 » sur « Durée du voyage » (pas de halte), « Nuit », « Soir et matin », « Rencontres » et « Énergie »,
  sans effacer l'ancienne décision.
- [ ] **Step 4: Les règles du 2026-12-26** : un encadré en tête (« la conception des villages l'emporte »), puis, au début de 5.1, 5.2, 5.3, 5.4,
  5.7, 5.8, 6.4, 6.5, 7.1, 7.2, 8.3, 8.4 et 11.4, une phrase qui dit ce que la section 6 de la conception y remplace. Le lexique (section 15) : « le
  Réveil » retiré, « l'auberge » et « la halte » ajoutés.
- [ ] **Step 5: `docs/exploitation.md`** : la base passe en version 2 au premier démarrage, donc **une sauvegarde juste avant** (« Revenir en
  arrière après une migration ») ; les abeilles en voyage reprennent seules ; un joueur dont la page était ouverte pendant la mise à jour la
  recharge.
- [ ] **Step 6: La conception** : l'état devient « lot 1 construit », et la section 11 perd ce qui est vérifié.
- [ ] **Step 7: Vérifier** — `git add -A && node outils/check.mjs` ; `git grep -nE "Réveil" docs/passation.md docs/exploitation.md` ne montre plus
  que des passages qui racontent le passé.
- [ ] **Step 8: Commit** — « Inscrit la route des villages dans les documents, et ce qu'elle remplace »

## Ce que ce plan n'a pas vérifié

- La règle de la tâche 2 et l'écart de la tâche 4 ont été essayés dans un brouillon jeté : leurs tests, tels qu'écrits ici, passent, et ceux
  d'aujourd'hui aussi, sauf les trois que la tâche 4 réécrit. Rien d'autre de ce plan n'a tourné. Les durées de la démonstration viennent d'un
  calcul à part, au pas d'une minute, sur la vraie ligne et le vrai scénario de vent.
- Le budget du moteur à l'auberge : la passation relève 493 385 triangles au kilomètre 25, pour 450 000 permis. C'est là qu'est posée Vienne. Si la
  vue de l'auberge y saccade, déplacer ce village d'un ou deux kilomètres suffit.
- Ce qu'on voit de chaque auberge : la terrasse a été vue là où une abeille s'était posée au hasard, pas à ces seize endroits.
- Une vraie base PostgreSQL de production : la migration est essayée sur PGlite.
- Les noms inventés : aucune recherche d'un lieu réel qui porterait déjà ce nom.
