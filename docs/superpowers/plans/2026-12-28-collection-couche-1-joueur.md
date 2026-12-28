# La collection, couche 1 : le joueur — plan de construction

> **Pour les agents :** SOUS-SKILL OBLIGATOIRE : superpowers:subagent-driven-development (recommandé) ou superpowers:executing-plans, tâche par tâche. Les étapes se cochent (`- [ ]`).

**But :** le serveur sait tenir un joueur : de une à cinq abeilles à la fois, des cartes de villes, un sac, des niveaux, des badges, et il convertit les joueurs actuels sans rien leur prendre.

**Architecture :** les règles sont des fonctions pures dans `commun/`, le serveur tire et écrit sous le verrou de la ruchée (`withHive`), une abeille se nomme par son rang dans sa ruchée. Les récompenses passent par **une seule fonction qu'on peut rappeler sans risque**, `settle` : elle donne ce qui est dû et rien d'autre. La même sert à une arrivée, à une halte et à la reprise des joueurs actuels.

**Outils :** ceux du dépôt, sans dépendance de plus : TypeScript sur Node ≥ 22.18, `pg`, PGlite dans les essais, `node --test`.

**Conception :** [la collection d'abeilles](../specs/2026-12-28-collection-abeilles-design.md), sections 5, 9, 12, 13. **Plan d'ensemble :** [les sept couches](2026-12-28-collection-abeilles.md).

**Base de lecture :** `feat/ensemble` à `4d32dbe`. **Avant la tâche 1**, relire les fichiers cités sur `dev` du jour : les villages y seront entrés, et un nom a pu bouger. En cas d'écart, le code a raison sur les noms, ce plan a raison sur les règles.

## Contraintes générales

- Branche `feat/collection`, tirée de `dev`. **Rien ne va dans `dev` avant la couche 7.** Une PR par couche vers `feat/collection`.
- `node outils/check.mjs` vert avant chaque push ; jamais `--no-verify`.
- Code et commentaires en anglais ; aucun texte affiché au joueur n'est écrit en dur ; français et anglais ensemble.
- Aucun nom de personne ni détail personnel. Ni position, ni commune du joueur dans une requête, un journal ou la base : seulement la ville choisie.
- **Tous les chiffres à régler vont dans `commun/dosage.ts`**, nulle part ailleurs.
- **Une seule entrée de plus dans `VERSIONS`** pour toute la collection. Tant qu'elle n'est pas en production, les couches suivantes la modifient au lieu d'en ajouter une.
- La couche 1 n'a qu'une ligne, Lyon → Valensole : `open` n'est vrai que pour Lyon dans `villes.json`. Les essais se donnent leurs propres villes.

## Points de vigilance

Les cinq cas que la conception sous-entend et qui feraient mal à un joueur. Chacun a son essai dans la tâche citée.

1. **Deux touchers, ou deux téléphones, font partir la même ville** : une abeille, pas deux ; le second reçoit 409 et l'état à jour (tâche 5).
2. **Deux abeilles se posent au même instant et passent le même seuil** : un seul niveau, une seule carte (tâche 6).
3. **Le joueur a déjà l'objet fétiche** (lunettes d'aviateur, pot de miel) : il reçoit un objet de butin, pas une erreur de doublon (tâche 6).
4. **Un objet passe d'une abeille à l'autre en plein vol** : jamais sur deux abeilles à la fois, et l'image de celle qui est arrivée ne change pas (tâche 5).
5. **Un lien de passeport reçu ouvre une autre collection** : la sienne n'est pas remplacée sans un oui (tâche 7).

## Les fichiers

| Fichier | Rôle |
|---|---|
| `referentiel/villes.json` (nouveau) | Les 36 villes : où, quel groupe, quelle abeille, quel objet, ouverte ou non |
| `commun/towns.ts` (nouveau) | Le type d'une ville, la plus proche |
| `commun/levels.ts` (nouveau) | Le niveau d'après les kilomètres |
| `commun/gifts.ts` (nouveau) | Ce qu'une récompense donne : une carte, un objet, ou rien |
| `commun/badges.ts` (nouveau) | Ce qu'un vol ajoute aux badges, et leur rang |
| `commun/dosage.ts`, `commun/draws.ts`, `commun/api.ts` | Les chiffres ; un objet par jour ; les nouveaux types |
| `serveur/store.ts` | La nouvelle version de la base et ses lectures |
| `serveur/rewards.ts` (nouveau) | `settle` : ce qui est dû |
| `serveur/world.ts`, `serveur/http.ts`, `serveur/main.ts`, `serveur/admin.ts` | Une abeille par son rang ; les routes |
| `moteur/src/net.ts`, `pages/game.ts`, `ui/birth.ts`, `ui/trunk.ts` | Le strict nécessaire pour que le jeu d'aujourd'hui tourne sur la nouvelle API |

---

### Tâche 1 : Les 36 villes

**Fichiers :** créer `referentiel/villes.json`, `commun/towns.ts`, `commun/towns.test.ts` ; modifier `referentiel/SOURCES.md`.

**Produit :**

```ts
export type Town = { id: string; name: string; tier: 'main' | 'rare'; lon: number; lat: number; region: string; bee: string; item: string; open: boolean };
/** The open town closest to a place, as the crow flies. Throws when none is open. */
export function nearestTown(towns: Town[], lon: number, lat: number): Town;
```

`region` : code INSEE de la région. `bee` : son nom, un nom propre, jamais traduit. `item` : identifiant de `accessoires.json`. Son métier et sa phrase viendront dans `traductions/` (couche 5). `lon` et `lat` sont ceux de `reseau.json`.

| `id` | `bee` | `item` | région | | `id` | `bee` | `item` | région |
|---|---|---|---|---|---|---|---|---|
| **main** | | | | | **rare** | | | |
| `paris` | Odette | `zinc-roof-hat` | 11 | | `aix-en-provence` | Mireille | `paint-palette` | 93 |
| `marseille` | Josette | `petanque-balls` | 93 | | `clermont-ferrand` | Ginette | `firefighter-helmet` | 84 |
| `lyon` | Clarisse | `lyon-candle` | 84 | | `le-mans` | Sylvie | `racing-helmet` | 52 |
| `toulouse` | Paulette | `space-pack` | 76 | | `brest` | Soazig | `yellow-rain-hat` | 53 |
| `nice` | Carmen | `sunscreen-nose` | 93 | | `tours` | Blanche | `paper-crown` | 24 |
| `nantes` | Philomène | `acc-lunettes-aviateur` | 52 | | `amiens` | Julie | `diving-helmet` | 32 |
| `montpellier` | Inès | `school-bag` | 76 | | `annecy` | Perrine | `snorkel` | 84 |
| `strasbourg` | Liesel | `string-lights` | 44 | | `limoges` | Suzanne | `cheek-bandage` | 75 |
| `bordeaux` | Aliénor | `monocle` | 75 | | `metz` | Odile | `detective-hat` | 44 |
| `lille` | Martine | `sticker-suitcase` | 32 | | `perpignan` | Montserrat | `windsock` | 76 |
| `rennes` | Nolwenn | `pocket-guitar` | 53 | | `besancon` | Églantine | `wind-up-key` | 27 |
| `toulon` | Capucine | `captain-cap` | 93 | | `rouen` | Micheline | `earmuffs` | 28 |
| `reims` | Colette | `stinger-cork` | 44 | | `orleans` | Violette | `watering-can` | 24 |
| `saint-etienne` | Huguette | `tool-belt` | 84 | | `caen` | Mathilde | `kite` | 28 |
| `le-havre` | Simone | `hard-hat` | 28 | | `mulhouse` | Edwige | `tube-pass` | 44 |
| `dijon` | Bernadette | `acc-pot-miel` | 27 | | `nancy` | Désirée | `ladybug-brooch` | 44 |
| `angers` | Apolline | `dandelion-parasol` | 52 | | | | | |
| `grenoble` | Josiane | `snow-goggles` | 84 | | | | | |
| `nimes` | Flavia | `overalls` | 76 | | | | | |
| `ajaccio` | Letizia | `duck-swim-ring` | 94 | | | | | |

- [ ] **Étape 1 : écrire les essais** dans `commun/towns.test.ts`

```ts
test('the 36 towns: 20 and 16, each with a bee and an item of its own, on the network', () => {
  assert.deepEqual([towns.filter(x => x.tier === 'main').length, towns.filter(x => x.tier === 'rare').length], [20, 16]);
  for (const key of ['id', 'name', 'bee', 'item'] as const) assert.equal(new Set(towns.map(x => x[key])).size, 36, key);
  for (const { id, name, lon, lat, item } of towns) {
    assert.match(id, /^[a-z]+(-[a-z]+)*$/);
    assert.deepEqual(network.towns[name], [lon, lat], name);
    assert.ok(catalogue.some(x => x.id === item), item);
  }
  assert.equal(new Set(towns.map(x => x.region)).size, 13);
});
test('until the other lines are flown, bees leave from Lyon only', () => {
  assert.deepEqual(towns.filter(x => x.open).map(x => x.id), ['lyon']); // each line that enters the game changes this list
});
test('the nearest open town: a closed one is never given', () => {
  const all = towns.map(x => ({ ...x, open: x.id !== 'ajaccio' }));
  assert.equal(nearestTown(all, 5.45, 43.2).id, 'marseille');
  assert.equal(nearestTown(all, 8.74, 41.92).id, 'nice');       // in Corsica, before its line
  assert.equal(nearestTown(all, -4.1, 48.0).id, 'brest');       // Quimper: a rare one counts too
  assert.throws(() => nearestTown(all.map(x => ({ ...x, open: false })), 5, 45), /no town is open/);
});
```

- [ ] **Étape 2 :** `node --test commun/towns.test.ts` → échec, module absent.
- [ ] **Étape 3 :** écrire `villes.json` d'après le tableau, `nearestTown` par la formule de haversine.
- [ ] **Étape 4 :** `node --test commun/towns.test.ts` → 3 réussis.
- [ ] **Étape 5 :** dans `SOURCES.md`, une ligne : seuils lus sur `geo.api.gouv.fr` (population municipale) le 2026-12-28, coordonnées reprises de `reseau.json`. Commit « Pose les 36 villes de la collection ».

### Tâche 2 : Les niveaux et les récompenses

**Fichiers :** créer `commun/levels.ts`, `commun/gifts.ts` et leurs `.test.ts` ; modifier `commun/dosage.ts`, `commun/draws.ts:12` (`A_DAY`), `commun/draws.test.ts`.

**Consomme :** `Town` (tâche 1).

**Produit :**

```ts
// dosage.ts, with one comment line that sends to section 5 of the design
export const LEVEL_KM = [0, 100, 1500, 4000, 10_000], RARE = 1 / 10, SURE_AFTER = 12, OBJECTS_A_DAY = 1;

// levels.ts
export const LEVELS = ['stowaway', 'traveller', 'globetrotter', 'chief', 'legend'] as const; // keys of traductions/: level.stowaway…
/** From 1 to 5. The first arrival is worth the second level, however short the way was. */
export function levelOf(km: number, arrivals: number): number;
/** Bees on their way at once: as many as the level. */
export const seatsOf = (level: number): number => level;

// gifts.ts
export type Gift = { card: string } | { item: string }; // the id of a town, or of an accessory
export type Owned = { cards: ReadonlySet<string>; items: ReadonlySet<string> };
/** What a wheel or a level gives: a card of the twenty, then a rare one, then an object, then nothing. */
export function mainGift(towns: Town[], loot: string[], owned: Owned, random: () => number): Gift | null;
/** What a bee met at an inn has: a rare card or nothing. `quiet`: the talks in a row without one. */
export function rareGift(towns: Town[], owned: Owned, quiet: number, random: () => number): Gift | null;
/** The objects that can be found or given: with a model, and the pet object of no town. */
export function lootOf(accessories: Accessory[], towns: Town[]): string[];
```

- [ ] **Étape 1 : les essais**

```ts
test('the levels: at each threshold, not a metre before', () => {
  assert.deepEqual([[0, 0], [99.999, 0], [100, 0], [1499, 0], [1500, 0], [4000, 0], [9999, 40], [10_000, 0], [1e6, 0]].map(([km, n]) => levelOf(km, n)), [1, 1, 2, 2, 3, 4, 4, 5, 5]);
  assert.equal(levelOf(63, 1), 2); // Aix is nearer than a hundred kilometres
  assert.equal(levelOf(63, 9), 2); // arrivals alone give no more
});
// Four towns: a and b main, r rare, z main but closed. Two objects.
test('a gift is a card of the twenty as long as one is missing, then a rare one, then an object, then nothing', () => {
  const give = (cards: string[], items: string[] = [], at = 0) => mainGift(TOWNS, ['hat', 'bag'], { cards: new Set(cards), items: new Set(items) }, () => at);
  assert.deepEqual([give(['a']), give(['a', 'b']), give(['a', 'b', 'r']), give(['a', 'b', 'r'], ['hat']), give(['a', 'b', 'r'], ['hat', 'bag'])], [{ card: 'b' }, { card: 'r' }, { item: 'hat' }, { item: 'bag' }, null]);
  assert.deepEqual([give([], [], 0), give([], [], 0.999)], [{ card: 'a' }, { card: 'b' }]); // never z, whatever the draw
});
test('one talk in ten has a rare card, and the thirteenth has one for sure', () => {
  const none = { cards: new Set<string>(), items: new Set<string>() };
  assert.deepEqual([rareGift(TOWNS, none, 0, () => 0.0999), rareGift(TOWNS, none, 0, () => 0.1), rareGift(TOWNS, none, 11, () => 0.99), rareGift(TOWNS, none, 12, () => 0.99)], [{ card: 'r' }, null, null, { card: 'r' }]);
  assert.equal(rareGift(TOWNS, { ...none, cards: new Set(['r']) }, 40, () => 0), null); // all of them are hers
});
test('the loot of the real catalogue: 23 objects today, and no pet object', () => {
  const loot = lootOf(catalogue as Accessory[], towns);
  assert.equal(loot.length, 23);
  assert.ok(!loot.includes('acc-lunettes-aviateur') && !loot.includes('acc-pot-miel'));
});
```

Dans `draws.test.ts`, l'essai des trois objets par jour devient celui d'un seul : après un objet, tout tirage du même jour français rend `'nothing'` ; le lendemain, l'objet revient.

- [ ] **Étape 2 :** `node --test commun/levels.test.ts commun/gifts.test.ts commun/draws.test.ts` → échec.
- [ ] **Étape 3 :** écrire les fonctions. `draws.ts` importe `OBJECTS_A_DAY` à la place de sa constante `A_DAY`.
- [ ] **Étape 4 :** même commande → tout passe. **Étape 5 :** commit « Écrit les règles des niveaux et des cartes ».

### Tâche 3 : Les badges

**Fichiers :** créer `commun/badges.ts`, `commun/badges.test.ts` ; modifier `commun/dosage.ts`.

**Consomme :** `Sample`, `isDay` (`commun/flight.ts`), `headwind` (`commun/weather.ts`), `Town`.

**Produit :**

```ts
// dosage.ts. null: all there are, so the last step grows with the game
export const BADGES = {
  gatherer: [5, 20, null], digger: [10, 25, 50], chatter: [10, 50, 200], regular: [10, 40, 100],
  nightowl: [100, 1000, 3000], soaked: [5, 25, 100], windswept: [20, 35, 50], tour: [3, 8, null],
} as const;

// badges.ts
export type Tally = { hours: number; night: number; rain: number; tailwind: number }; // of flight; kilometres by night; hours in the rain; the best km/h in her back
/** Of several stages: `tailwind` is the best one, the others add up. */
export function addTallies(tallies: Tally[]): Tally;
/** What one stage adds. `samples`: from the take-off to the landing. */
export function tallyOf(line: Line, samples: Sample[]): Tally;
export type Counts = Record<keyof typeof BADGES, number>;
export type Badge = { id: keyof typeof BADGES; value: number; rank: 0 | 1 | 2 | 3; next: number | null };
/** `all`: how many open towns and open regions there are. The steps are climbed in order, and none asks for more than there is: with seven towns, 5 then 7 then 7. */
export function badgesOf(counts: Counts, all: { gatherer: number; tour: number }): Badge[];
```

- [ ] **Étape 1 : les essais**

```ts
test('a stage by night under the rain, with the wind in her back', () => {
  // 21 June 2026, near Lyon, 25 km between two samples: 02:00 and 03:00 UTC by night, 04:00 and 05:00 by day; rain on the second and the third
  assert.deepEqual(tallyOf(line, samples), { hours: 3, night: 50, rain: 2, tailwind: 30 });
  assert.deepEqual(tallyOf(line, samples.slice(0, 1)), { hours: 0, night: 0, rain: 0, tailwind: 0 });
  assert.deepEqual(addTallies([tallyOf(line, samples), tallyOf(line, samples)]), { hours: 6, night: 100, rain: 4, tailwind: 30 }); // two breezes are not a storm
});
test('the ranks: at the step, and « all » is what the game has today', () => {
  const of = (counts: Partial<Counts>, id: string) => badgesOf({ ...NONE, ...counts }, { gatherer: 35, tour: 12 }).find(x => x.id === id)!;
  assert.deepEqual([of({}, 'digger'), of({ digger: 10 }, 'digger'), of({ digger: 50 }, 'digger')].map(x => [x.rank, x.next]), [[0, 10], [1, 25], [3, null]]);
  assert.deepEqual([of({ gatherer: 34 }, 'gatherer').next, of({ gatherer: 35 }, 'gatherer').rank, of({ tour: 12 }, 'tour').rank], [35, 3, 3]);
  const few = (gatherer: number) => badgesOf({ ...NONE, gatherer }, { gatherer: 7, tour: 2 })[0];
  assert.deepEqual([few(1), few(5), few(7)].map(x => [x.rank, x.next]), [[0, 5], [1, 7], [3, null]]); // a game that has seven towns only
});
```

Un intervalle entre deux relevés prend l'heure, la pluie (`precipitation > 0`) et le vent de son **premier** relevé. Pour l'essai, choisir un relevé dont le vent souffle exactement dans le dos : `headwind` vaut −30.

- [ ] **Étape 2 :** `node --test commun/badges.test.ts` → échec. **Étape 3 :** écrire. **Étape 4 :** → 2 réussis. **Étape 5 :** commit « Compte ce qui fait les badges ».

Si `isDay` place le lever autrement à cet endroit, déplacer les quatre heures, pas les totaux.

### Tâche 4 : La base

**Fichiers :** modifier `serveur/store.ts`, `serveur/store.test.ts` ; supprimer `serveur/importer.ts`, `serveur/importer.test.ts` et le bloc `HYPERBZZ_IMPORT_SQLITE` de `serveur/main.ts` et de `.env.exemple`.

**Avant de commencer :** `importer.ts` se retire « once production has been migrated ». Vérifier dans `docs/passation.md` que la production tourne sur PostgreSQL. **Si ce n'est pas écrit noir sur blanc, s'arrêter et demander à OshOEz** : la reprise remplirait des colonnes que cette tâche retire.

**Produit** (dans `serveur/store.ts`) :

```ts
export type Bee = { id: number; pseudo: string; town: string; outfit: string[]; sister: number; lineVersion: number; flight: Flight; rewarded: boolean };
export type Born = { town: string; outfit: string[] };
// new or changed, all in `statements`
addHive(secretHash: string, pseudo: string, born: Born, lineVersion: number, flight: Flight): Promise<number>; // the hive, its first bee, its first card
addBee(hive: number, born: Born, lineVersion: number, flight: Flight): Promise<number>;                        // gives her rank, one more than the last
bee(hive: number, sister?: number): Promise<Bee | null>;       // without a rank: the last one still on her way, or else the last one that arrived
bees(hive: number): Promise<Bee[]>;                            // by rank
flying(): Promise<{ hive: number; sister: number }[]>;
hive(hive: number): Promise<{ pseudo: string; level: number; quiet: number; draws: DrawState }>;
setLevel(hive: number, level: number): Promise<void>;
setQuiet(hive: number, quiet: number): Promise<void>;
saveDraws(hive: number, bee: number, draws: DrawState, met?: Omit<Encounter, 'id'>): Promise<void>;            // the draws are the hive's now
landedMetres(hive: number): Promise<number>;                   // of all her bees, each one up to where she last landed
cards(hive: number): Promise<{ town: string; source: Source; t: number }[]>;
addCard(hive: number, town: string, source: Source, t: number): Promise<void>;
items(hive: number): Promise<string[]>;
addItem(hive: number, item: string, source: Source, t: number): Promise<void>;
wear(hive: number, sister: number, items: string[]): Promise<void>;       // and takes them off the others still on their way
moveFirst(hive: number, born: Born): Promise<void>;                       // the town of the first bee, before she has ever flown
reward(bee: number): Promise<void>;                                       // sets `rewarded`
addScene(hive: number, t: number, told: Told): Promise<void>;
scenes(hive: number): Promise<Scene[]>;                                   // those not seen, the oldest first
sawScene(hive: number, id: number): Promise<void>;
talk(bee: number, stage: number): Promise<{ gift: Gift | null; spoken: boolean } | null>;
addTalk(bee: number, stage: number, gift: Gift | null, spoken: boolean): Promise<void>;   // once written, `gift` never changes; `spoken` only goes from false to true
talks(hive: number): Promise<number>;                                     // spoken
tallies(hive: number): Promise<({ bee: number; stage: number } & Tally)[]>;
addTally(bee: number, stage: number, tally: Tally): Promise<void>;        // a second one changes nothing
export type Source = 'first' | 'arrival' | 'level' | 'talk' | 'road' | 'given' | 'pet';
```

`arrived(hive)` rend désormais la dernière **par instant d'arrivée** (`ORDER BY t DESC`), plus par rang : avec plusieurs abeilles, la dernière partie n'est pas la dernière arrivée. `addFind` écrit aussi dans `owned` (`'road'`), dans la même instruction, avec **`ON CONFLICT DO NOTHING`** : l'objet qui attend au bord du chemin a pu venir entre-temps d'une roulette. Le joueur garde alors le timbre et l'énergie. `Told` et `Scene` sont ceux de la tâche 6, à poser ici dans `commun/api.ts`.

**La nouvelle entrée de `VERSIONS`**, à la suite de celles de `dev` :

```ts
[ // the collection: several bees at once, cards, a trunk, levels
  "ALTER TABLE hive ADD COLUMN level integer NOT NULL DEFAULT 1, ADD COLUMN quiet integer NOT NULL DEFAULT 0, ADD COLUMN draws jsonb",
  'UPDATE hive SET draws = (SELECT draws FROM bee WHERE bee.hive = hive.id ORDER BY sister DESC LIMIT 1)',
  "ALTER TABLE bee ADD COLUMN town text NOT NULL DEFAULT 'lyon', ADD COLUMN outfit jsonb NOT NULL DEFAULT '[]', ADD COLUMN rewarded boolean NOT NULL DEFAULT false",
  'UPDATE bee SET outfit = hive.outfit FROM hive WHERE hive.id = bee.hive',
  'ALTER TABLE bee ALTER COLUMN town DROP DEFAULT, DROP COLUMN draws, DROP COLUMN landing',
  'ALTER TABLE hive DROP COLUMN outfit',
  "CREATE UNIQUE INDEX bee_town ON bee (hive, town) WHERE phase <> 'arrived'", // two touches cannot send the same bee twice
  'CREATE TABLE card (hive integer NOT NULL REFERENCES hive, town text NOT NULL, source text NOT NULL, t bigint NOT NULL, PRIMARY KEY (hive, town))',
  "INSERT INTO card SELECT hive, 'lyon', 'first', min(t) FROM bee GROUP BY hive",
  'CREATE TABLE owned (hive integer NOT NULL REFERENCES hive, item text NOT NULL, source text NOT NULL, t bigint NOT NULL, PRIMARY KEY (hive, item))',
  "INSERT INTO owned SELECT hive, item, 'road', t FROM find",
  `INSERT INTO owned SELECT hive.id, item, 'given', 0 FROM hive CROSS JOIN unnest(ARRAY[…les 20 ci-dessous…]) AS item ON CONFLICT DO NOTHING`,
  'CREATE TABLE scene (id integer GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY, hive integer NOT NULL REFERENCES hive, t bigint NOT NULL, told jsonb NOT NULL, seen boolean NOT NULL DEFAULT false)',
  'CREATE INDEX scene_hive ON scene (hive, id) WHERE NOT seen',
  'CREATE TABLE talk (bee integer NOT NULL REFERENCES bee, stage integer NOT NULL, gift jsonb, spoken boolean NOT NULL, PRIMARY KEY (bee, stage))',
  'CREATE TABLE tally (bee integer NOT NULL REFERENCES bee, stage integer NOT NULL, hours double precision NOT NULL, night double precision NOT NULL, rain double precision NOT NULL, tailwind double precision NOT NULL, PRIMARY KEY (bee, stage))',
]
```

Les 20 donnés, écrits en dur parce qu'une entrée publiée ne change jamais : `acc-casquette acc-bob acc-bonnet-pompon acc-couronne-miel acc-casque-scooter acc-casque-velo acc-lunettes-aviateur acc-casque-audio acc-echarpe acc-jetpack acc-pot-miel acc-manette acc-basket-montante acc-chaussure-course acc-doudoune acc-skateboard acc-surf acc-beret acc-baguette acc-bonnet-nuit`.

`landedMetres` : une abeille posée ou arrivée compte son `s` ; une abeille en vol compte le `s` de son dernier événement `landed`, ou 0.

- [ ] **Étape 1 : les essais.** Adapter ceux qui existent aux nouvelles signatures, puis ajouter :

```ts
test('a hive of before the collection keeps everything', async () => {
  const db = await freshDatabase(), before = VERSIONS.slice(0, -1);
  await openStore(db, before);
  // by plain SQL: hive 1 wears ['acc-beret'], has found 'acc-botte', and two bees: one arrived at 317 984 m, one that flies at 40 000 m after a landing at 20 000 m; hive 2 has one bee that never flew
  const store = await openStore(db);
  assert.deepEqual((await store.bees(1)).map(x => [x.sister, x.town, x.outfit, x.rewarded]), [[1, 'lyon', ['acc-beret'], false], [2, 'lyon', ['acc-beret'], false]]);
  assert.deepEqual([(await store.items(1)).length, (await store.items(2)).length], [21, 20]);
  assert.deepEqual((await store.cards(2)).map(x => [x.town, x.source]), [['lyon', 'first']]);
  assert.equal(await store.landedMetres(1), 317_984 + 20_000);
});
test('the same town never has two bees on their way, and a town left free can send again', async () => { /* addBee twice: the second rejects with /duplicate key/; after `phase` becomes 'arrived', it passes and gives rank 2 */ });
test('an item goes from one bee to the other, never to one that has arrived', async () => {
  // rank 1 arrived in ['hat'], rank 2 flies in ['hat', 'bag'], rank 3 rests
  await store.wear(hive, 3, ['hat']);
  assert.deepEqual((await store.bees(hive)).map(x => x.outfit), [['hat'], ['bag'], ['hat']]);
});
test('an object that waits by the road and came by another way: the stamp and the energy, no failure', async () => { /* addItem 'hat' as 'level', then addFind 'hat': finds() has it, items() has it once, energy went up */ });
test('the last arrived is the last to arrive, not the last to leave', async () => { /* rank 2 arrives at T, rank 1 at T + 1: arrived() gives sister 1 */ });
test('a talk is written once: speaking only marks it', async () => {
  // two levels won at one landing: (bee, 2, …, false) twice leaves it unspoken, with the first gift
  await store.addTalk(bee, 1, { card: 'brest' }, false); await store.addTalk(bee, 1, null, true);
  assert.deepEqual([await store.talk(bee, 1), await store.talks(hive)], [{ gift: { card: 'brest' }, spoken: true }, 1]);
});
```

- [ ] **Étape 2 :** `node --test serveur/store.test.ts` → échec. **Étape 3 :** écrire. **Étape 4 :** → tout passe. Les autres essais du serveur sont rouges : c'est attendu jusqu'à la tâche 7, le dire dans le message de commit.
- [ ] **Étape 5 :** commit « Range dans la base plusieurs abeilles, les cartes et le sac ».

### Tâche 5 : Plusieurs abeilles

**Fichiers :** modifier `serveur/world.ts`, `serveur/world.test.ts`, `serveur/main.ts` (lit `villes.json`, le passe en `towns`), `commun/api.ts` .

**Consomme :** le `Store` de la tâche 4, `seatsOf`, `lootOf`.

**Produit** (`World` ; ce qui n'est pas cité garde son rôle et prend `sister` après `hiveId`) :

```ts
create(secretHash: string, pseudo: string, town: unknown): Promise<number | null>;      // null: no such open town
state(hiveId: number, sister: number): Promise<State | null>;                            // null: this hive has no such bee
player(hiveId: number): Promise<Player>;                                                 // brings every bee up to the present first
/** Sends the bee of a town. `sent`: her rank. */
send(hiveId: number, town: unknown): Promise<{ sent: number | null; refused: SendRefusal | null; player: Player }>;
/** The other town of a player whose only bee has never flown. */
firstTown(hiveId: number, town: unknown): Promise<{ refused: 'bad-town' | 'too-late' | null; player: Player }>;
wear(hiveId: number, sister: number, items: unknown): Promise<'bad-outfit' | 'not-owned' | 'arrived' | 'no-bee' | null>;
```

```ts
// commun/api.ts
export type SendRefusal = 'bad-town' | 'no-card' | 'full' | 'on-her-way';
export type Brief = { sister: number; town: string; nth: number; phase: Flight['phase']; km: number; halt: string | null; landsAt: number | null; energy: number; outfit: string[]; arrivedAt: number | null; talk: boolean }; // `nth`: the first bee of her town, or a sister
export type Player = {
  now: number; pace: number; pseudo: string;
  level: number; km: number; nextAt: number | null;   // kilometres of all her bees, and those of the next level
  hours: number; villages: number;                     // of flight, in stages that are over; the villages where one of them has landed
  seats: number; bees: Brief[];                        // by rank
  cards: { town: string; source: Source; t: number }[]; items: string[];
  scenes: Scene[]; badges: Badge[];
  canMove: boolean;                                    // `firstTown` would accept
};
// State gains: town: string; talk: 'waits' | 'told' | null
```

**Les règles à tenir :**

- **Toute demande qui vérifie avant d'écrire (`send`, `firstTown`, `wear`, `touch`) passe par `withHive` et rattrape d'abord toutes les abeilles de la ruchée** : `catchUpAll(held, hive, t)`, que `player` emploie aussi. Aujourd'hui `wear` lit et écrit hors du verrou : ce n'est plus permis. Une abeille arrivée depuis trente secondes, encore en vol dans la base, perdrait sinon un objet sur son image d'arrivée, et `send` répondrait `full` à tort.
- **Tant que la première abeille d'une ville n'est pas arrivée, elle seule peut porter l'objet de cette ville**, même si le joueur l'a déjà dans son sac. Elle peut l'enlever et le remettre. À sa naissance, il quitte l'abeille en voyage qui le portait.

- `create` et `send` donnent la tenue de naissance : l'objet de la ville. Première abeille d'une ville : toujours. Sœur : seulement s'il est dans le sac et qu'aucune autre abeille en voyage ne le porte ; sinon `[]`.
- `send` refuse dans cet ordre : ville inconnue ou fermée (`bad-town`), pas de carte (`no-card`), une abeille de cette ville voyage (`on-her-way`), plus de place (`full`, places = `seatsOf(level)` moins les abeilles non arrivées).
- `wear` accepte ce qui est dans le sac, plus l'objet de sa propre ville. L'objet d'une ville dont la première abeille voyage encore : `not-owned` pour toutes les autres. Une abeille arrivée ne change plus de tenue : `arrived`.
- Les tirages au bord du chemin sont ceux de **la ruchée** (`hive.draws`) ; le butin est `lootOf(...)` moins `items`. `Accessory.given` n'est plus lu par le serveur.
- `tick` parcourt `store.flying()`, une abeille à la fois ; `player` charge la météo de toutes en parallèle (`Promise.all`), puis les rattrape sous un seul verrou.
- `firstTown` : une seule abeille, `stage` 0, posée. Remplace la carte `first`, la ville et la tenue.

- [ ] **Étape 1 : les essais** (`serveur/world.test.ts`, ligne d'essai de 232 km, quatre villes ouvertes qui y volent toutes)

```ts
test('two bees fly at once, each on her own way', async () => { /* level 2: `sent` is 2; both depart; after 1 h, state(1).flight.s ≠ state(2).flight.s ; player().bees has both, `landsAt` set */ });
test('why a bee does not leave', async () => {
  assert.deepEqual([(await world.send(hive, 'nowhere')).refused, (await world.send(hive, 'b')).refused, (await world.send(hive, 'a')).refused], ['bad-town', 'no-card', 'on-her-way']);
  await store.addCard(hive, 'b', 'talk', T);
  assert.equal((await world.send(hive, 'b')).refused, 'full'); // the first level has one seat
});
test('two touches send one bee', async () => { /* Promise.all of two send(hive, 'b'): ranks [2, null], refusals [null, 'on-her-way'], two bees in all */ });
test('a sister leaves without the object that another one wears', async () => { /* a1 arrived, its item worn by b2 in flight: send(a) is born in [] ; once b2 has arrived, the next sister of b is born in its item if it is free */ });
test('an object changes bee in flight, and she who has arrived keeps her picture', async () => { /* wear(1, [hat]), arrive, wear(2, [hat]): outfits [[hat], [hat]]; wear(3, [hat]): [[hat], [], [hat]] ; wear(1, []) → 'arrived' */ });
test('two bees dressed at once in the same object: one has it', async () => { /* Promise.all of wear(2, [hat]) and wear(3, [hat]): exactly one of the two wears it */ });
test('she who has just arrived, before any tick, keeps what she wore', async () => { /* bee 1 flies in [hat]; the clock passes her arrival; wear(2, [hat]) first of all: outfits [[hat], [hat]] */ });
test('the pet object of a bee on her way is hers alone', async () => { /* 'pet-b' is owned and worn by a1 in flight; send(b): b2 is born in it, a1 no longer has it; wear(1, ['pet-b']) → 'not-owned'; wear(2, []) then wear(2, ['pet-b']) → null */ });
test('one object a day for the player, whichever bee she looks at', async () => { /* an object drawn with bee 1; presence on bee 2 the same day, random 0: null */ });
test('the first town can change until she flies', async () => { /* firstTown 'b' → card b only, bee.town b, outfit [item of b]; after depart → 'too-late' */ });
test('another hive’s bee does not exist', async () => { assert.equal(await world.state(hive, 7), null); });
```

- [ ] **Étape 2 :** `node --test serveur/world.test.ts` → échec. **Étape 3 :** écrire ; `sister()` disparaît. **Étape 4 :** `node --test serveur/world.test.ts` → tout passe. **Restent rouges jusqu'à la tâche 7**, parce qu'ils passent par les routes : `find`, `sister`, `stage`, `out`, `http`, `admin`. Ne pas toucher `http.ts` ici.
- [ ] **Étape 5 :** commit « Fait voler plusieurs abeilles d'une même ruchée ».

### Tâche 6 : Ce qui est dû

**Fichiers :** créer `serveur/rewards.ts`, `serveur/rewards.test.ts` ; modifier `serveur/world.ts`, `commun/api.ts`.

**Consomme :** `Held` (tâche 4), `levelOf`, `mainGift`, `rareGift`, `tallyOf`, `badgesOf`.

**Produit :**

```ts
// commun/api.ts
export type Told =
  | { kind: 'arrived'; sister: number; town: string; item: string | null; first: boolean }
  | { kind: 'level'; level: number; gift: Gift | null }
  | { kind: 'wheel'; gift: Gift | null };
export type Scene = { id: number; t: number } & Told;

// serveur/rewards.ts
/** Gives what is due, and nothing twice: call it whenever. `landed`: the bee that has just landed, and her stage. */
export async function settle(held: Held, hive: number, t: number, rules: { towns: Town[]; loot: string[]; random: () => number }, landed: { bee: number; stage: number } | null): Promise<void>;

// World
/** What the bee of the inn says to this one. Null when nobody is there: in flight, never flown, or away from any village. */
talk(hiveId: number, sister: number): Promise<{ gift: Gift | null; first: boolean } | null>; // `first`: not told before
sawScene(hiveId: number, id: number): Promise<void>;
```

**`settle`, dans cet ordre :**

1. Pour chaque abeille arrivée et pas encore récompensée, par instant d'arrivée :
   - première de sa ville : son objet entre dans le sac (`pet`) ; si le joueur l'a déjà, un objet de `loot` qu'il n'a pas, ou rien. Sœur : pas d'objet ;
   - scène `arrived`, puis **les niveaux dus** (point 2), puis `mainGift` et la scène `wheel` ;
   - `reward(bee)`.
2. Les niveaux : tant que `levelOf(landedMetres / 1000, arrivées) > level`, un niveau de plus, un `mainGift`, une scène `level`. Si `landed` n'est pas nul, `addTalk(landed.bee, landed.stage, gift, false)` : l'abeille de l'auberge a cette carte à raconter. Si `landed` est nul (reprise d'un joueur actuel, ou récompense qui avait échoué), c'est l'abeille posée le plus récemment, `stage` ≥ 1, qui la raconte ; s'il n'y en a pas, la scène suffit.

**Où elle est appelée :** dans `catchUp`, après une étape qui finit, et dans `player`, avec `landed: null` (la reprise des joueurs actuels). Toujours par `held.attempt`, avec la même ligne de journal que la Feuille d'étape : **une récompense qui échoue ne défait jamais un atterrissage**, elle est due au prochain appel.

**`talk` :** une ligne existe pour (abeille, étape) → la rendre et la marquer dite. Sinon, si elle est posée dans un village, `stage` ≥ 1 : `rareGift` avec `quiet` ; `quiet` repasse à 0 avec une carte, augmente de 1 sans. Arrivée à Valensole : seulement si un niveau y a laissé une ligne. `State.talk` : `'waits'`, `'told'` ou `null`, selon les mêmes règles.

**Les comptes des badges :** à chaque lecture de `player`, écrire la `tally` de toute étape finie qui n'en a pas (`stagesOf`, `tallyOf` sur la ligne du jour), puis `addTallies`. `gatherer` : villes distinctes arrivées. `tour` : leurs régions. `regular` : villages distincts où elles se sont posées. `digger` : `items`. `chatter` : `talks`.

- [ ] **Étape 1 : les essais**

```ts
test('the first arrival: her object, the second level, two cards', async () => {
  // bee of a, 50 km line, a level reached by the arrival alone
  assert.deepEqual((await store.scenes(hive)).map(({ id, t, ...told }) => told), [
    { kind: 'arrived', sister: 1, town: 'a', item: 'hat', first: true }, { kind: 'level', level: 2, gift: { card: 'b' } }, { kind: 'wheel', gift: { card: 'c' } }]);
  assert.deepEqual([(await store.items(hive)), (await store.cards(hive)).map(x => x.source).sort()], [['hat'], ['arrival', 'first', 'level']]);
});
test('called ten times, it gives once', async () => { /* same scenes, cards and items after ten settle(…, null) */ });
test('a level is won where she lands, not in the air', async () => { /* 232 km line: at 120 km in flight, player().level is 1 and km > 100; after the landing, 2, and state.talk is 'waits' */ });
test('two bees land at the same instant past a threshold: one level, one card', async () => { /* Promise.all of two state() calls at that instant: one 'level' scene */ });
test('she had the object already: another one, and no failure', async () => { /* 'hat' owned as 'given': scene item is 'bag'; with every object owned: null */ });
test('a sister brings a card, not an object', async () => { /* second arrival of a: item null, first false, one 'wheel' */ });
test('the hive of before the collection: three arrivals, three cards, one level each time it is due', async () => { /* three bees arrived from 'lyon', 954 km: level 2, scenes arrived×3, level×1, wheel×3; then nothing more */ });
test('a reward that fails leaves the landing, and comes next time', async () => { /* random throws once: phase is 'resting' and saved, no scene; next player(): the scene is there */ });
test('someone to talk to at each inn: the same words however often', async () => { /* random 0.99: { gift: null, first: true } then first: false; twelve inns later a rare card; in flight and at stage 0: null */ });
test('the badges of a hive that has flown before they existed', async () => { /* no tally row: player() writes one for each stage that is over, and values are those of tallyOf */ });
```

- [ ] **Étape 2 :** `node --test serveur/rewards.test.ts` → échec. **Étape 3 :** écrire. **Étape 4 :** `node --test serveur/rewards.test.ts serveur/world.test.ts serveur/store.test.ts` → tout passe.
- [ ] **Étape 5 :** commit « Donne les cartes, les niveaux et les objets, une seule fois ».

### Tâche 7 : Les routes

**Fichiers :** modifier `serveur/http.ts`, `serveur/admin.ts`, et les essais `http`, `admin`, `find`, `stage`, `out` ; ceux de `sister.test.ts` passent sur `POST /api/bees`.

**Produit :**

| Route | Corps | Réponse |
|---|---|---|
| `POST /api/hive` | `{ pseudo, town, replace? }` | 201 `{ secret }` ; 400 `bad-town` |
| `POST /api/session` | `{ secret, replace? }` | 204 ; **409 `has-hive`** si le cookie ouvre une autre ruchée et que `replace` n'est pas `true` |
| `GET /api/player` | | 200 `Player` |
| `POST /api/bees` | `{ town }` | 201 ou 409 `{ sent, refused, player }` ; compté comme `sister` aujourd'hui |
| `PUT /api/first-town` | `{ town }` | 200 ou 409 `{ refused, player }` |
| `GET /api/bees/2` | | 200 `State` ; 404 `no-bee` |
| `POST /api/bees/2/depart`, `/presence`, `/out`, `/talk` | comme aujourd'hui ; `talk` sans corps | `talk` : 200, ou 409 `nobody` |
| `GET /api/bees/2/log`, `/api/bees/2/stages/3` | | comme aujourd'hui |
| `POST /api/bees/2/finds/7`, `PUT /api/bees/2/outfit` | comme aujourd'hui | 409 `arrived` de plus pour la tenue |
| `POST /api/scenes/12/seen` | | 204, même deux fois |
| `GET /api/finds`, `GET /api/secret`, `GET /api/version` | | inchangées |
| `GET /api/state` | | **pour une page d'avant** : la dernière abeille, avec `lineVersion: -1` |

- Une abeille se nomme par son **rang dans la ruchée du cookie** : celle d'un autre joueur n'a pas d'adresse. `numbered` accepte un ou deux nombres.
- `GET /api/state` porte `// shortcut: for the pages opened before the collection; remove at the release after`. À −1, la page d'avant se tait et affiche « La ligne a changé. Le jeu se met à jour. ». Elle ne se recharge pas seule : la mise en ligne doit le dire aux joueurs (couche 7).
- Le panneau du mainteneur garde l'abeille de plus haut rang de chaque ruchée. **`admin.bee` demande `store.bee(hive, told.sister)`** : sans le rang, il mêlerait la place de l'une et la tenue de l'autre ; plusieurs abeilles et plusieurs lignes y viennent en couche 3.

- [ ] **Étape 1 : les essais** : une ligne par route et par code du tableau, avec et sans cookie (401), puis :

```ts
test('a number that opens another hive asks first, and the same one does not', async () => {
  const other = await born('Butineuse');
  assert.deepEqual([(await call('POST /api/session', { secret: other.secret }, mine.cookie)).status, (await call('POST /api/session', { secret: mine.secret }, mine.cookie)).status], [409, 204]);
  assert.equal((await call('POST /api/session', { secret: other.secret, replace: true }, mine.cookie)).status, 204);
  assert.equal((await call('POST /api/session', { secret: '0000000000000000' }, mine.cookie)).status, 401); // unknown first: it must not say that it exists
});
test('nothing of where the player lives is written', async () => { /* birth with { town: 'lyon', lon: 4.83, lat: 45.76 }: the extra fields are ignored; neither figure is in the database nor in the journal */ });
test('a page of before the collection is told to stop, and does not fail', async () => { /* GET /api/state: 200, lineVersion −1, and `flight`, `outfit`, `stops` are there */ });
```

- [ ] **Étape 2 :** échec. **Étape 3 :** écrire. **Étape 4 :** `node --test "commun/**/*.test.ts" "serveur/**/*.test.ts"` → tout passe. **Étape 5 :** commit « Ouvre les routes du joueur et de ses abeilles ».

### Tâche 8 : Le jeu d'aujourd'hui sur la nouvelle API

Le but n'est pas un nouvel écran : c'est que la branche se joue, pour que chaque couche s'essaie en vrai.

**Fichiers :** modifier `moteur/src/net.ts`, `net.test.ts`, `pages/game.ts`, `ui/birth.ts`, `ui/trunk.ts`, `ui/arrival.ts` et leurs essais ; `traductions/fr.json`, `en.json` ; `outils/capture.mjs` là où il parle à l'API.

**Produit :** `createNet` tient `player: Player | null` et `sister: number | null`, l'abeille à l'écran (au départ : la dernière en voyage, sinon la dernière). Toutes les demandes d'une abeille passent par `bees/${sister}/…`. `net.send(town: string)` remplace `net.sister`. `net.watch(sister: number): void` change d'abeille et oublie l'état de la précédente (`epoch` augmente : une réponse en retard sur l'autre abeille ne compte pas).

Trois pièges de `net.ts` d'aujourd'hui : `askState` range tout 200 ou 409 comme un `State`, donc `send` a son propre traitement (201 et 409 portent un `Player`) ; `call` prend tout 404 sauf `no-sheet` pour une panne, donc `no-bee` s'ajoute à l'exception ; `opened()` remet `sister` à `null` et lit `player` avant l'état.

- [ ] **Étape 1 : les essais** de `net.test.ts` : adresses des demandes ; `watch(2)` pendant qu'un `GET bees/1` attend → sa réponse est ignorée ; `send` suivi d'un 201 → `sister` est la nouvelle ; `send` refusé → l'état affiché ne bouge pas ; ouvrir une ruchée d'une abeille en regardant la troisième d'une autre → `sister` vaut 1, et la page n'est pas « hors ligne ».
- [ ] **Étape 2 :** échec. **Étape 3 :** écrire. La naissance envoie `town: 'lyon'`. « Faire partir une sœur » envoie `net.state.town`. Le Sac montre `player.items` au lieu de `given` ; retirer `given` de `accessoires.json`, du type et de `lootOf` s'il y traîne.
- [ ] **Étape 4 :** `node outils/check.mjs` → vert. `node outils/capture.mjs` → les parcours d'aujourd'hui passent.
- [ ] **Étape 5 :** les codes `bad-town`, `no-card`, `full`, `on-her-way`, `arrived`, `nobody`, `has-hive`, `too-late`, `no-bee` ont leur phrase `error.*` dans les deux langues. Les 34 objets fétiches sans modèle ont leur nom `item.*` dans les deux langues, repris du catalogue : sans lui, `t()` lève une erreur et **le Sac ne s'ouvre plus dès la première arrivée**. Un essai : tout `item` de `villes.json` a son texte en français et en anglais. Commit « Joue sur la nouvelle API ».

### Tâche 9 : La répétition

**Fichiers :** modifier `docs/exploitation.md` (une section « La mise à jour de la collection », sur le modèle de celle des villages), `docs/passation.md`.

- [ ] **Étape 1 :** sur un vrai PostgreSQL 17 local, une base de la version d'avant avec au moins : une ruchée jamais partie, une en vol, une posée à une auberge de fortune, une avec trois arrivées, une qui a les 23 objets. Ouvrir la nouvelle version dessus.
- [ ] **Étape 2 :** vérifier pour chacune, par `GET /api/player` : mêmes objets, mêmes abeilles, mêmes kilomètres ; les cartes et les niveaux dus ; aucune ligne d'erreur au journal.
- [ ] **Étape 3 :** 300 voyages au hasard à cinq abeilles, horloge accélérée : aucune ne recule, jamais plus d'abeilles que de places, jamais un objet sur deux abeilles en voyage, album plein atteint.
- [ ] **Étape 4 : demander à OshOEz** une copie de la base de production pour refaire l'étape 2 dessus. La copie reste hors du dépôt et s'efface après.
- [ ] **Étape 5 :** `node outils/check.mjs`, commit, PR vers `feat/collection`.

**La couche 1 est finie quand** `check.mjs` est vert, que l'étape 3 passe, et que la copie de production s'est convertie sans perte.
