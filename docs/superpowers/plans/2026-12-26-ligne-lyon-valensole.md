# La ligne depuis Lyon — plan de construction du premier chantier

> **Pour les agents qui exécutent :** SOUS-SKILL OBLIGATOIRE : superpowers:subagent-driven-development
> (recommandé) ou superpowers:executing-plans, lot par lot. Les étapes sont des cases à cocher (`- [ ]`).

Date : 2026-12-26. Statut : **proposé par l'agent, pas encore lu par OshOEz**. Rien n'est construit.
Tout ce qui n'est pas attribué à OshOEz ou à un document est un **choix de l'agent**.

**But :** une abeille part de Lyon et vole en temps réel jusqu'à Valensole sous la vraie météo ; le joueur
la réveille le matin, la regarde trente secondes ou cinq minutes, relit sa journée le soir et ramasse un
objet au bord du chemin.

**Architecture :** une fabrique hors ligne écrit la ligne et ses carreaux dans le dépôt. Un serveur
minimal garde la ruchée et calcule le voyage. Le téléphone charge les carreaux au fil du vol et les met en
3D. Le calcul du voyage est une fonction pure, la même des deux côtés.

**Technique :** three.js 0.188.0 (WebGPURenderer, repli WebGL2, TSL), TypeScript, Vite ; Node 22 avec
`node:http` et `node:sqlite` ; Python 3 sans dépendance pour la fabrique.

**Documents d'origine :** les [règles du jeu](../specs/2026-12-26-hyperbzz-regles-design.md) (« les règles »),
le [document d'orientations](../specs/2026-12-26-hyperbzz-orientations-design.md) (« le cadrage ») et les
[résultats E1 à E8](../../explorations/) (« E1 »…). En cas de désaccord, ils l'emportent sur ce plan.

## 1. Le périmètre

Choix de l'agent principal, à confirmer : **les essais 1 à 3 de la section 18 des règles**.

| Dedans | Lots |
|---|---|
| Le tracé, la ligne et ses carreaux | 2, 3, 6 |
| Le moteur qui charge les carreaux au fil du vol, la vue tunnel et le mode vision | 4, 7 |
| Le voyage : soleil, vrai vent, Réveil, coucher, arrivée | 5, 8, 9 |
| Le serveur minimal : numéro secret, ruchée, état du voyage, tirages | 8, 13 |
| Bulletin de vol, tableau de vol, coup d'œil | 7, 9 |
| La météo et la saison dans le décor | 11 |
| Feuille d'étape et Cinq moments, avec leur rejeu | 12 |
| Un objet au bord du chemin, la Malle des 20 accessoires de départ | 13 |
| Le français et l'anglais | tous |

**Dehors, avec le point d'accroche laissé en place :**

| Hors périmètre | Pourquoi | Ce que ce chantier prépare |
|---|---|---|
| Combat, embuscades | E9 en cours | Le tirage sort déjà « embuscade » et la range ; `energy` et `landing: 'energy'` existent ; le bouton du moment accepte une entrée de plus |
| Vol libre à Valensole | E9 en cours. **OshOEz l'a demandé « dès le premier lot »** : il manque donc à ce chantier, et ouvre le suivant | La caméra et l'abeille prennent une position, pas un kilomètre ; les carreaux du plateau sont fabriqués |
| Course au souffle, tout temps réel, boosts | E10 en cours | Rien : le stade est un lieu à part |
| Amis, Rucher complet, pot, étiquette, classement, Sillage | Étape 5 du cadrage | Chaque sœur garde son rang et ses étapes dans la base |
| Accessoires au-delà des 20 de départ | Meshy débranché | La Malle lit un catalogue. Exception demandée : question 3 |
| Le chalet du café et sa nuit | Meshy débranché | Un remplaçant par le code, lot 9 : terrasse, table et tasse en primitives |
| Départ depuis la commune du joueur, carte | Étape 5 du cadrage | Tout le monde part de Lyon |
| Mode bêta semi-réaliste | Toujours en dernier (cadrage §10) | Les carreaux ne disent rien du dessin |
| Déplacer les objets, oiseaux, pause en diorama, carte postale, pronostic, série de matins, rappels, Entraînement, Livrée | Aucun des trois essais n'en dépend | Le rejeu d'un instant servira à la carte postale |

## 2. Les préalables que OshOEz n'a pas validés

Le plan avance avec l'hypothèse. La dernière colonne dit ce qui serait à refaire.

| Préalable | Hypothèse prise | Si elle est fausse |
|---|---|---|
| **Le tracé réel** | Les vallées du Rhône puis de la Durance, environ 305 km (section 3) | Avant le lot 6 : un fichier à changer. Après : refabriquer, environ trois heures de machine. Aucun code à changer |
| **L'hébergement** | Un petit serveur loué, avec sa propre adresse IP et HTTPS | Lot 10 à récrire. Une plateforme sans disque durable demande une autre base : `serveur/store.ts` |
| **Le téléphone le plus ancien** (reporté) | L'iPhone d'OshOEz, en WebGPU ; le repli WebGL2 doit s'afficher, sans cadence promise | Les nombres de `moteur/src/budget.ts` baissent ; au pire, un niveau de détail de plus (lot 4) |
| **E1 : rendu** | WebGPU et TSL ; GTAO éteint, seul effet qui faisait tomber la cadence | Réglages du lot 4 |
| **E2 : données** | IGN seul : RGE ALTI, BD TOPO, RPG, ADMIN EXPRESS | Une source de plus dans `fabrique/ign.py`, et refabriquer |
| **E3 : tronçon** | Carreaux fixes de 1 km × 1 km, alignés sur la grille Lambert-93, relief en grille | Lots 3 et 4 à reprendre : c'est l'hypothèse la plus chère |
| **E4 : météo** | Open-Meteo, `meteofrance_seamless`, maille 0,1°, cache de 3 h, usage non commercial | Une autre source derrière la même porte : `serveur/weather.ts` |
| **E5 : vitesse** | 25 km/h, plancher à 5 km/h | Deux constantes. Les étapes déjà volées gardent leurs chiffres |
| **E6 : abeille** | `abeille-r3a-athlete-t3` et le squelette maison ; 7 poses | Un fichier de modèle et ses ancres |
| **E7 : toucher** | Seul le geste rapide sur un arbre est repris (damped spring) | Un lot de plus |
| **E8 : commune** | Sans objet : départ de Lyon | Rien ici |

## 3. Le tracé : ce qui a été mesuré

La ligne droite de 232 km ne suit pas la vallée du Rhône : elle traverse le Vercors et le Diois, et passe à
environ 35 km de Valence et 64 km de Montélimar, deux villes que les règles citent en exemple. Mesures
faites pour ce plan, avec le relief et les communes de l'IGN ; les tracés sont des lignes brisées entre
villes, pas encore dessinés.

| Tracé | Longueur | Point le plus haut | Communes de plus de 1 000 hab. | Carreaux | Durée sans vent |
|---|---|---|---|---|---|
| Droite Lyon → Valensole | 232 km | 1 711 m, 56 km au-dessus de 1 000 m | 26 sur 67 | 722 | 9 h 17 |
| Rhône puis Baronnies, par Nyons | 267 km | 1 255 m | non compté | 860 | 10 h 41 |
| **Rhône puis Durance, par Orange, Cavaillon, Manosque** | **305 km** | **599 m** | **71 sur 82** | **977** | **12 h 11** |

**Retenu : Rhône puis Durance.** Le vent mesuré par E4 à Lyon et à Montélimar s'y applique jusqu'à
Orange, les lieux notés par les Cinq moments y sont plus nombreux, et le relief y est plus doux. Il coûte 73 km de plus : en
juin l'abeille arrive encore le jour même, en décembre le deuxième jour. C'est la question 1.

## 4. Contraintes globales

Elles s'appliquent à chaque lot.

- Vitesse au sol : `max(5, 25 + vent arrière)` km/h ; `vent arrière = −vent × cos(direction − cap)`.
- Jour et nuit : centre du soleil à −0,833°, à la position de l'abeille. Elle n'arrive jamais de nuit.
- La météo règle le ciel et la vitesse, jamais l'arrêt.
- La lavande est toujours violette.
- Un tronçon dit ce qu'il y a et où, jamais comment le dessiner.
- Aucun texte affiché au joueur en dur : `traductions/fr.json` et `traductions/en.json`.
- Documents en français, code et commentaires en anglais. Dossiers racine en français, comme `outils/`.
- Dépôt public : aucun nom de personne ; aucun nom de jeu, de personnage ou de franchise.
- Toute donnée ajoutée est citée dans `LICENSE-CONTENU.md` et `referentiel/SOURCES.md`, dans le même commit.
- Le lien « Météo : Open-Meteo.com » accompagne tout affichage de météo ; la page de crédits porte la
  mention complète d'E4, section 10.
- Aucune dépendance à l'exécution hors three.js. Pour construire et vérifier : Vite, TypeScript, les types,
  `playwright-core` pour les captures.
- Aucun fichier au-dessus de 2 Mo (`outils/check.mjs`) ; `bruts/` et `node_modules/` hors du dépôt.
- Les techniques de rendu portent leur nom du lexique (cadrage §7.1). Un terme neuf s'y ajoute dans le
  commit qui l'adopte : discrete LOD, skirts, floating origin, Web Worker.
- Branches `feat/<sujet>` → `dev`. `node outils/check.mjs` vert avant chaque push, jamais `--no-verify`.
- Aucun workflow GitHub Actions n'est ajouté ni modifié (question 4).
- `explorations/` ne change pas : on copie, on ne déplace pas.

## 5. Points de vigilance

Cinq situations que les règles ne décrivent pas, et que les joueurs rencontreront. Chacune a son test.

1. **L'iPhone met la page en veille et retire le GPU** (`device.lost`) : au retour, la scène se reconstruit à la position actuelle, sans écran noir. Test au lot 4.
2. **Deux touchers sur « Réveil », ou deux onglets** : un seul décollage, à la première heure. Test au lot 8.
3. **Le serveur s'arrête une nuit** : au redémarrage, chaque abeille est là où elle aurait été sans panne. Test aux lots 5 et 8.
4. **Le téléphone est à la mauvaise heure, ou hors de France** : la position suit l'heure du serveur, les heures s'affichent en heure de Paris. Test au lot 7.
5. **L'objet est touché à temps, mais la requête arrive en retard** : il est gagné ; un second envoi ne le donne pas deux fois. Test au lot 13.

## 6. L'architecture du dépôt

Le cadrage §6 demande cinq pièces dans un seul dépôt. Tous ces chemins sont **à créer**.

```text
fabrique/        Python, bibliothèque standard seule
  ign.py           appels IGN, cache bruts/, une requête par seconde
  geometry.py      découpe, simplification, Lambert-93
  tile.py          un carreau : construire, écrire, vérifier
  line.py          le tracé → ligne, profil de vol, lieux, emplacements
  far.py           le relief lointain
  make.py          la commande
  tests/
referentiel/     les données publiées, CC BY 4.0
  SOURCES.md
  lignes/lyon-valensole/  trace.json  ligne.json  lieux.json  emplacements.json
  carreaux/<x>_<y>.json   x et y : kilomètres Lambert-93 du coin sud-ouest
  lointain/<x>_<y>.json
commun/          TypeScript pur : ni réseau, ni 3D, ni horloge
  sun.ts  weather.ts  line.ts  flight.ts  moments.ts  draws.ts  snow.ts  api.ts  i18n.ts
serveur/         TypeScript lancé tel quel par Node 22
  main.ts  http.ts  store.ts  weather.ts  world.ts  secret.ts  scenarios/
moteur/          le site : Vite, TypeScript, three.js
  index.html  public/modeles/  src/
traductions/     fr.json  en.json
```

| Choix de l'agent | Raison | Coût |
|---|---|---|
| Un seul `package.json`, à la racine | Trois petites pièces, une seule version de TypeScript | Installer Vite pour travailler sur le serveur |
| `commun/`, une pièce que le cadrage ne nomme pas | La même règle du voyage sur le serveur et le téléphone : pas de double calcul | Ni horloge, ni réseau, ni `three` dedans |
| Node lance le TypeScript sans étape de build | Vérifié sur Node 22.23.5 ; `erasableSyntaxOnly` l'impose | Pas de `enum`, imports avec `.ts` |
| `node:sqlite` plutôt qu'un paquet natif | Rien à compiler. Vérifié : il marche, avec un `ExperimentalWarning` | Isolé dans `serveur/store.ts` pour pouvoir en changer |
| Pas de SunCalc, contre l'avis d'E4 | Vingt lignes d'équations NOAA donnent le tableau d'E4 à la minute | Vingt lignes à nous |
| Les carreaux dans le dépôt (cadrage §6.2) | Ouverts aux contributions | 50 à 80 Mo de JSON pour 305 km, estimé |

## 7. Les règles qui se calculent

| Règle | Où | Entrées | Fonction | Lot |
|---|---|---|---|---|
| Lever, coucher | Serveur et téléphone | Longitude, latitude, instant | `sunAt`, `sunTimes` | 5 |
| Vitesse avec vrai vent | Serveur ; le téléphone l'affiche | Maille météo, heure, cap | `weatherAt`, `groundSpeed` | 5 |
| Avance de l'abeille | **Serveur** ; le téléphone prolonge entre deux lectures | Ligne, état, météo | `advance` | 5 |
| Heure de pose, arrivée estimée | Serveur | Les mêmes, avec 48 h de prévision, puis 25 km/h | `forecast` | 5 |
| Réveil tardif, km perdus | **Serveur**, à son heure | Lever du jour, heure du Réveil | `wake` | 5 |
| Cinq moments | Serveur, à la pose | Relevés de l'étape, lieux, 240 h de météo passées | `chooseMoments` | 12 |
| Tirages d'objets | **Serveur** | Présence active, aléa injecté | `draw` | 13 |
| Objet touché à temps | **Serveur** | Heure de passage à l'emplacement | `canTouch` | 13 |
| Neige au sol | Téléphone | 240 h de météo passées | `snowDepth` | 11 |

**Le pas du serveur** : une minute, calée sur la minute UTC. Il avance toutes les abeilles réveillées à
chaque minute, et rattrape à la demande quand un joueur ouvre le jeu. Il garde un relevé toutes les cinq
minutes. Un relevé écrit ne change plus, même si la météo passée est corrigée.

## 8. Les risques, et l'ordre qui les lève

| # | Risque | Levé par |
|---|---|---|
| 1 | **Plusieurs carreaux sur l'iPhone.** Un tronçon de 2 km² pèse 233 865 triangles et 39,4 Mo de tampons, construits en 1,3 à 1,55 s sur la machine de travail. Rien n'a été essayé au-delà d'un tronçon | Lots 3 et 4, sur 6 km, avant de fabriquer 305 km |
| 2 | **Le raccord entre deux carreaux** : rangs qui changent d'angle, fentes de relief | Lots 3 et 4 |
| 3 | **Le tracé change après la fabrication** | Question 1, avant le lot 6 |
| 4 | **La règle du voyage est fausse** et tout l'affichage avec elle | Lot 5, avant le serveur |
| 5 | **Pas de serveur en ligne** : WebGPU exige HTTPS, et un vrai voyage exige un serveur allumé | Question 2 ; lot 10 dès que le matin marche |
| 6 | **Les Cinq moments ne plaisent pas** | Lot 12, sur de vraies étapes gardées depuis le lot 10 |
| 7 | **L'objet ne se voit pas à 25 km/h** | Lot 13, essai 3 |
| 8 | **Un tracé refait pendant un voyage** déplace l'abeille | Le numéro de version de la ligne est gardé avec l'abeille ; on ne republie une ligne qu'entre deux voyages |

Ordre et tailles relatives. Les lots 5 et 7 ne dépendent pas de la fabrication du lot 6.

| Lot | Titre | Taille | Dépend de |
|---|---|---|---|
| 1 | Le socle | petit | — |
| 2 | Le tracé et la ligne | moyen | 1 |
| 3 | Les carreaux des 6 derniers kilomètres | moyen | 2 |
| 4 | Le moteur au fil du vol | **grand** | 3 |
| 5 | Le voyage calculé | moyen | 2 |
| 6 | Toute la ligne | petit | 4, question 1 |
| 7 | La vue tunnel et le tableau de vol | moyen | 4, 5 |
| 8 | Le serveur | **grand** | 5 |
| 9 | Le matin et l'arrivée | moyen | 7, 8 |
| 10 | La mise en ligne → **essai 1** | moyen | 6, 9, question 2 |
| 11 | La météo et la saison dans le décor | moyen | 4, 8 |
| 12 | La Feuille d'étape et les Cinq moments → **essai 2** | **grand** | 10, 11 |
| 13 | Un objet au bord du chemin → **essai 3** | **grand** | 12, question 3 |

À la fin de chaque lot : `docs/passation.md` est mise à jour, et `node outils/check.mjs` est vert.

---

### Lot 1 : le socle

**Fichiers**
- Créer : `package.json`, `package-lock.json`, `tsconfig.json`, `moteur/vite.config.ts`, `moteur/index.html`, `moteur/src/main.ts`, `moteur/src/renderer.ts`, `commun/i18n.ts`, `traductions/fr.json`, `traductions/en.json`, `fabrique/__init__.py`, `fabrique/tests/__init__.py`
- Modifier : `outils/check.mjs`, `CONTRIBUTING.md`, `.gitignore` (`moteur/dist/`)
- Tests : `commun/i18n.test.ts`

**On réutilise** : le choix du moteur et le plafond de pixels d'`explorations/assemblage/site/js/main.js`.

**Interfaces — produit**
- `t(texts: Texts, key: string, values?: Record<string, string | number>): string` ; clé absente → erreur
- `createRenderer(canvas: HTMLCanvasElement): Promise<{ renderer: WebGPURenderer; backend: 'webgpu' | 'webgl2' }>`
- Commandes : `npm run dev`, `npm run build`, `npm test`, `node outils/check.mjs`

- [ ] **1. Écrire le test qui échoue**

```ts
test('fr and en have the same keys and the same placeholders', () => {
  assert.deepEqual(Object.keys(fr).sort(), Object.keys(en).sort());
  const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
  for (const key of Object.keys(fr)) assert.deepEqual(holes(fr[key]), holes(en[key]), key);
});
test('t fills placeholders and refuses an unknown key', () => {
  assert.equal(t({ hi: '{n} km' }, 'hi', { n: 3 }), '3 km');
  assert.throws(() => t({}, 'nope'), /nope/);
});
```

- [ ] **2. Le voir échouer** : `node --test 'commun/**/*.test.ts'` → `Cannot find module`.
- [ ] **3. Installer** three 0.188.0 en dépendance ; vite, typescript, `@types/three` 0.188.0 et `@types/node` en développement. Options de `tsconfig.json` : `strict`, `noEmit`, `erasableSyntaxOnly`, `allowImportingTsExtensions`, `resolveJsonModule`. `engines.node` : `>=22.18`.
- [ ] **4. Écrire** `t`, les deux fichiers de traduction (`engine.webgpu`, `engine.webgl2`, `engine.none`) et la page : elle dit quel moteur tourne, dans la langue du navigateur.
- [ ] **5. Étendre `outils/check.mjs`** : lancer `node --test` sur `commun`, `serveur` et `moteur`, `python3 -m unittest discover -s fabrique/tests -t .` et `tsc --noEmit`. Si `node_modules/` manque : cause « dependencies not installed », correctif « npm ci ». Mettre à jour son en-tête et l'étape 3 de « Ouvrir une PR » dans `CONTRIBUTING.md`, qui disent « sans installation ».
- [ ] **6. Vérifier** : `node outils/check.mjs` → `all good` ; ajouter une clé à `fr.json` seulement → échec qui nomme la clé ; la retirer.
- [ ] **7. Commit** : `feat: scaffold the game (TypeScript, Vite, translations, checks)`

**À montrer à OshOEz** : une page privée qui affiche « Moteur : WebGPU » sur son iPhone. Elle prouve que le site construit s'ouvre chez lui.

---

### Lot 2 : le tracé et la ligne

**Fichiers**
- Créer : `fabrique/ign.py`, `fabrique/geometry.py`, `fabrique/line.py`, `fabrique/make.py`, `referentiel/SOURCES.md`, `referentiel/lignes/lyon-valensole/{trace,ligne,lieux}.json`, `commun/line.ts`
- Modifier : `LICENSE-CONTENU.md` (« Données tierces »), `.gitignore` (`fabrique/bruts/`)
- Tests : `fabrique/tests/test_geometry.py`, `fabrique/tests/test_line.py`, `commun/line.test.ts`

**On réutilise** : `get`, `grid`, `features`, `lambert93`, `clip_line`, `simplify` d'`explorations/e3-troncon/generator.py`, et la forme d'`explorations/e3-troncon/SOURCES.md`.

**Interfaces — produit**
- `trace.json` : `{ id, version, points: [[lon, lat, name]] }`. C'est le **seul** fichier à changer pour un autre tracé.
- `ligne.json` : un point tous les 100 m, `s` en mètres comptés en plan, `z` l'altitude de vol, `heading` en degrés.
- `line.py` : `resample(points, step) -> list`, `flight_profile(ground, step, clear=…, slope=0.15) -> list`, `places(line) -> list`
- `make.py ligne lyon-valensole`

```ts
export type LinePoint = { s: number; x: number; y: number; z: number; lon: number; lat: number; heading: number };
export type Line = { id: string; version: number; length: number; points: LinePoint[] };
export type Place = { s: number; kind: 'commune' | 'water' | 'relief' | 'building'; name: string | null;
  department?: string; population?: number; width?: 15 | 50; drop?: number; height?: number; nature?: string };
export function pointAt(line: Line, s: number): LinePoint;            // clamps to both ends
export function communeAt(places: Place[], s: number): Place;         // the last one entered
```

- [ ] **1. Écrire les tests Python** : la conversion d'E3 retrouve ses points de contrôle ; `resample` garde les deux bouts et l'écart de 100 m ; le profil respecte ses deux bornes :

```python
def test_profile_stays_clear_and_gentle(self):
    ground = [100 + (85 if i > 1500 else 0) for i in range(3000)]      # an 85 m cliff
    z = flight_profile(ground, step=10, clear=40, slope=0.15)
    self.assertGreaterEqual(min(a - b for a, b in zip(z, ground)), 40 - 1e-6)
    self.assertLessEqual(max(abs(b - a) / 10 for a, b in zip(z, z[1:])), 0.15 + 1e-6)
```

- [ ] **2. Les voir échouer** : `python3 -m unittest discover -s fabrique/tests -t .`
- [ ] **3. Écrire `flight_profile`.** Essayé pour ce plan : il tient les deux bornes.

```python
# dilate, bound the slope both ways, then average over the same window: clearance and slope both survive
g = [max(ground[max(0, i - w):i + w + 1]) for i in range(n)]
for i in range(1, n): g[i] = max(g[i], g[i - 1] - slope * step)
for i in range(n - 2, -1, -1): g[i] = max(g[i], g[i + 1] - slope * step)
z = [clear + mean(g[max(0, i - w):i + w + 1]) for i in range(n)]
```

  `clear` part de la hauteur de vol de l'assemblage au-dessus des obstacles, réglée au lot 4.
- [ ] **4. Écrire `places`** : communes et population (ADMIN EXPRESS), eau dont `classe_de_largeur` vaut « Entre 15 et 50 m » ou « Plus de 50 m », dénivelé par kilomètre (RGE ALTI), bâtiments de plus de 30 m ou de nature remarquable à moins de 500 m. **Des faits, jamais une note** : les notes sont au lot 12.
- [ ] **5. Dessiner `trace.json`** : Lyon, Vienne, Tain, Valence, Montélimar, Orange, Cavaillon, Pertuis, Manosque, Valensole, puis assez de points pour suivre les vallées sans angle de plus de 30° entre deux segments. Lancer `python3 fabrique/make.py ligne lyon-valensole`.
- [ ] **6. Test de la vraie ligne**, en TypeScript : longueur entre 290 et 320 km ; `s` croissant ; aucun cap `NaN` ; premier point à Lyon, dernier à Valensole ; `communeAt` donne Lyon à `s = 0`.
- [ ] **7. Commit** : `feat: draw the Lyon–Valensole line from IGN data`

**Preuve** : `node outils/check.mjs`, puis `python3 fabrique/make.py ligne lyon-valensole --controle`, qui écrit `fabrique/bruts/controle.svg` avec le tracé, le profil et les lieux.

**À montrer à OshOEz** : les trois tracés du tableau 3 sur une image, avec leur profil. **C'est là que la question 1 se pose le mieux.**

---

### Lot 3 : les carreaux des 6 derniers kilomètres

**Fichiers**
- Créer : `fabrique/tile.py`, `fabrique/far.py`, `referentiel/carreaux/*.json` (une vingtaine), `referentiel/lointain/*.json`, `commun/tile.ts`
- Modifier : `fabrique/make.py`, `referentiel/SOURCES.md`
- Tests : `fabrique/tests/test_tile.py`, `commun/tile.test.ts`

**On réutilise** : `build`, `objects`, `plant`, `coarser`, `relief_error`, `quantized`, `clip_ring`, `spans`, `dumps`, `decode`, `check`, `picture` d'`explorations/e3-troncon/generator.py` ; `decode` et `Grid` d'`explorations/assemblage/site/js/tile.js`.

**Le format `hyperbzz-tile/1`** : celui d'E3 (`hyperbzz-tile/0`), avec quatre changements :
1. un carreau fait 1 km × 1 km, nommé par son coin ;
2. chaque parcelle porte `axis`, l'angle de ses rangs, calculé sur la parcelle **entière** avant la découpe. C'est un fait du lieu, pas un style ;
3. le pas du relief passe de 10 à 5 m quand l'erreur dépasse 5 m (E3, la falaise de 85 m) ;
4. les dates des sources sont écrites par département.

**Interfaces — produit**
- `tile.py` : `build(x: int, y: int) -> dict`, `check(tile) -> list[str]`, `tiles_along(line, margin=1000) -> list[tuple[int, int]]`
- `make.py carreaux lyon-valensole --de 299 --a 305 [--refaire]` : un carreau présent n'est **jamais** refait sans `--refaire`, pour garder les retouches à la main
- `commun/tile.ts` : `decodeTile(raw: RawTile): Tile`, `class Grid { height(x, y): number }`, `tileKey(x: number, y: number): string` (`"940_6308"`)
- `lointain/` : carreaux de 16 km au pas de 250 m

- [ ] **1. Écrire les tests** :

```python
def test_a_field_cut_by_an_edge_keeps_one_row_axis(self):
    west, east = cut_field(FIELD_ACROSS_EDGE, x=940), cut_field(FIELD_ACROSS_EDGE, x=941)
    self.assertEqual(west["axis"], east["axis"])
def test_neighbours_share_their_edge_heights(self):
    self.assertEqual(column(tile_a, last=True), column(tile_b, last=False))
def test_existing_tile_is_kept(self):
    make_tiles([(940, 6308)], out=tmp); touch_up(tmp); make_tiles([(940, 6308)], out=tmp)
    self.assertTrue(still_touched_up(tmp))
```

  Les données d'essai sont des formes écrites dans le test : aucun appel réseau.
- [ ] **2. Les voir échouer, puis écrire** `tile.py` et `far.py`.
- [ ] **3. Fabriquer** les carreaux des kilomètres 299 à 305. Attendu : 10 à 14 s par carreau (E3), `check` vide pour chacun.
- [ ] **4. Test sur les vrais fichiers**, en TypeScript : chaque carreau se décode, et deux voisins au même pas ont les mêmes hauteurs sur leur bord.
- [ ] **5. Commit** : `feat: build the last six kilometres of tiles`

**Preuve** : `node outils/check.mjs`, puis `python3 fabrique/make.py carreaux lyon-valensole --de 299 --a 305` une seconde fois → `0 built, N kept`.

**À montrer à OshOEz** : l'image de contrôle des carreaux assemblés, à côté de la photo aérienne de l'IGN.

---

### Lot 4 : le moteur au fil du vol

Le lot qui lève le risque n° 1. **Ne pas lancer le lot 6 avant sa mesure sur l'iPhone.**

**Fichiers**
- Créer, dans `moteur/src/` : `budget.ts`, `stream.ts`, `worker.ts`, `build/{ground,crops,trees,buildings,index}.ts`, `scene/{materials,sky,far,scene}.ts`, `camera.ts`, `bee/{bee,rig,gear,poses}.ts`, `touch.ts`, `bench.ts`
- Créer : `moteur/public/modeles/abeille-r3a-athlete-t3.{glb,json}` (copies), `outils/capture.mjs`
- Modifier : `package.json` (`playwright-core`), `moteur/src/main.ts`, `LICENSE-CONTENU.md`, le lexique 7.1 du cadrage
- Tests : `moteur/src/stream.test.ts`, `moteur/src/build/build.test.ts`

**On réutilise** : `explorations/assemblage/site/js/` (`tile.js`, `world.js`, `shapes.js`, `buildings.js`, `main.js` pour la caméra), `explorations/e6-squelette/site/js/` (`rig.js`, `gear.js`, `poses.js` et ses 7 poses), `explorations/e1-rendu/site/js/bench.js`, `explorations/assemblage/outils/capture.mjs`.

**Interfaces — produit**

```ts
// budget.ts — agent's choice, from what E1 held at 60 fps on the maintainer's iPhone
export const BUDGET = { triangles: 450_000, drawCalls: 150, fullTiles: 3, pixels: 1_500_000 };
// stream.ts — pure
export type Wanted = { key: string; level: 0 | 1 };
export function wantedTiles(line: Line, s: number, available: Set<string>): Wanted[];
// build/index.ts — pure, runs in the Web Worker
export type BuiltTile = { key: string; level: 0 | 1; meshes: MeshData[]; instances: InstanceData[] };
export function buildTile(tile: Tile, level: 0 | 1): BuiltTile;
// scene/scene.ts — one Moment draws one picture; live and replay use the same call
export type Moment = { s: number; t: number; weather: Weather };        // Weather: commun/weather.ts
export type View = 'tunnel' | 'vision';
export function createScene(renderer: WebGPURenderer, line: Line): Promise<GameScene>;
export interface GameScene { show(m: Moment, view: View, dt: number): void; dispose(): void }
```

`Weather` naît ici, dans `commun/weather.ts` : `{ temperature, precipitation, snowfall, cloudCover, windSpeed, windFrom, gusts, code }`, tous des nombres, aux unités d'E4 section 3.4. Le lot 5 y ajoute les fonctions.

**Les techniques** : Web Worker et tampons transférés ; discrete LOD à deux niveaux (niveau 1 : relief, bois et murs, sans rangs ni fenêtres) ; skirts au bord des carreaux ; InstancedMesh pour les rangs et les arbres ; floating origin, reposée au-delà de 20 km ; relief lointain dont les triangles sont retirés de l'index là où un carreau est chargé ; perspective aérienne. GTAO éteint. La graine des arbres vient du nom du carreau ; la phase des rangs, des coordonnées Lambert-93.

- [ ] **1. Écrire les tests** :

```ts
test('never more than three full tiles, the nearest ones first', () => {
  for (let s = 0; s < line.length; s += 250) {
    const wanted = wantedTiles(line, s, all);
    assert.ok(wanted.filter(w => w.level === 0).length <= BUDGET.fullTiles);
    assert.equal(wanted.find(w => w.key === keyAt(line, s))?.level, 0);
  }
});
test('a missing tile is skipped, not requested', () => assert.deepEqual(wantedTiles(line, 0, new Set()), []));
test('same tile, same scene', () => assert.deepEqual(buildTile(tile, 0), buildTile(tile, 0)));
test('rows line up across an edge', () => assert.ok(rowGapAcross(buildTile(west, 0), buildTile(east, 0)) < 0.05));
test('the worst six-kilometre window stays in budget', () => assert.ok(trianglesInWindow() <= BUDGET.triangles));
```

- [ ] **2. Les voir échouer, puis écrire** `stream.ts` et `build/`.
- [ ] **3. Écrire la scène** : reprendre les tables et matériaux de `world.js`. Le soleil prend l'azimut et la hauteur donnés par le `Moment` ; d'ici au lot 5, la page montre le 1er juillet à midi.
- [ ] **4. Le geste sur un arbre** : il plie et revient (damped spring), repris de l'assemblage.
- [ ] **5. Perte du GPU** : sur `device.lost`, recréer le moteur et la scène, puis `show` à la position courante. Test dans `outils/capture.mjs --perte-gpu` : il détruit le périphérique, attend, et vérifie que l'image n'est pas uniforme et que la console est sans erreur.
- [ ] **6. La page de mesure** : six kilomètres à 25 km/h, puis à ×20 pour forcer les chargements. Elle affiche la médiane et le 95e centile par image, la plus longue image, les triangles, les appels de dessin.
- [ ] **7. Commit**, séparé en trois : construction, scène, mesure.

**Preuve** : `npm test && npm run build && node outils/capture.mjs --page mesure` → captures à trois endroits, aucune erreur de console.

**À montrer à OshOEz** : la page de mesure. **Seuils pour continuer** (choix de l'agent) : 55 images par seconde de médiane, aucune image au-dessus de 50 ms au passage d'un carreau, dix minutes sans rechargement de la page. En dessous, baisser dans cet ordre : `fullTiles`, la longueur des rangs, le pas du relief au niveau 1.

---

### Lot 5 : le voyage calculé

**Fichiers**
- Créer : `commun/sun.ts`, `commun/flight.ts`, `serveur/scenarios/vent-de-face.json` et sa fiche `serveur/scenarios/SOURCES.md`, `moteur/src/pages/demo.ts`
- Modifier : `commun/weather.ts`, `LICENSE-CONTENU.md`
- Tests : `commun/sun.test.ts`, `commun/weather.test.ts`, `commun/flight.test.ts`

**On réutilise** : l'adresse d'appel et les scénarios d'E4 (sections 4.1 et 9). « Vent de face » s'enregistre jusque vers le 2027-03-20. Les autres scénarios dépendent d'une adresse qu'E4 n'a pas réussi à joindre : une tentative, puis on s'en passe.

**Interfaces — produit**

```ts
export function sunAt(lon: number, lat: number, t: number): { elevation: number; azimuth: number };
export function sunTimes(lon: number, lat: number, t: number): { sunrise: number; sunset: number }; // solar day of t
export type WeatherSeries = { cell: string; start: number; hours: Weather[] };
export function cellOf(lon: number, lat: number): string;                 // "43.8,6.0"
export function weatherAt(series: WeatherSeries, t: number): Weather;     // vector-interpolated wind, code of the hour
export function groundSpeed(w: Weather, heading: number): number;         // km/h
export type Flight = { phase: 'resting' | 'flying' | 'arrived'; s: number; t: number; stage: number;
  wokenAt: number | null; landing: 'sunset' | 'energy' | null; energy: number };   // stage 0: never flown
export type Sample = { t: number; s: number; speed: number; weather: Weather };
export type FlightEvent = { kind: 'wake' | 'landed' | 'arrived'; t: number; s: number };
export type WeatherLookup = (cell: string, t: number) => Weather;
export function wake(line: Line, f: Flight, t: number): { flight: Flight; lostKm: number } | { refused: 'night' | 'flying' | 'arrived' };
export function advance(line: Line, f: Flight, until: number, weather: WeatherLookup): { flight: Flight; samples: Sample[]; events: FlightEvent[] };
export function forecast(line: Line, f: Flight, weather: WeatherLookup, horizon: number): { landsAt: number; landsS: number; stagesLeft: number };
```

`horizon` est l'heure au-delà de laquelle la prévision vole à 25 km/h. `stagesLeft` suppose un Réveil au lever du soleil.

- [ ] **1. Tests du soleil**, à deux minutes près : Lyon (4,832 ; 45,7578), 2026-06-21 : 03:51Z et 19:35Z ; 2026-12-21 : 07:19Z et 15:59Z. Valensole (5,98 ; 43,84), 2026-06-21 : 03:54Z et 19:22Z ; 2026-12-21 : 07:07Z et 16:02Z. Ces valeurs viennent des équations NOAA et recoupent E4, section 6.
- [ ] **2. Tests du vent** :

```ts
test('tailwind, headwind and floor', () => {
  assert.equal(Math.round(groundSpeed(wind(36, 337), 157)), 61);
  assert.equal(Math.round(groundSpeed(wind(15, 157), 157)), 10);
  assert.equal(groundSpeed(wind(54.7, 157), 157), 5);
});
test('wind turns through north, not through south', () => {
  const w = weatherAt(series([wind(10, 350), wind(10, 10)]), HALF_PAST);
  assert.ok(Math.abs(w.windSpeed - 9.85) < 0.01 && Math.min(w.windFrom, 360 - w.windFrom) < 0.1);
});
```

- [ ] **3. Tests du voyage**, sur une droite d'essai de 232 km entre ces deux points, sans vent :

| Départ | Attendu, à 2 min et 1,5 km près |
|---|---|
| 2026-06-21, au lever, 03:51Z | Arrivée 13:08Z, sans se poser |
| 2026-06-21, 12:00Z | Posée au km 185 à 19:25Z |
| 2026-12-21, au lever, 07:19Z | Posée au km 218 à 16:02Z ; réveillée le 22 à 07:09Z, arrivée 07:43Z |

```ts
test('one long catch-up equals minute-by-minute steps', () => {
  let f = woken; for (let t = T0; t <= T0 + 10 * HOUR; t += MINUTE) f = advance(line, f, t, storm).flight;
  assert.deepEqual(advance(line, woken, T0 + 10 * HOUR, storm).flight, f);
});
test('a late wake-up loses the hours since sunrise', () => {
  assert.equal(lost(wake(line, rested, SUNRISE + 78 * MINUTE)), 32);     // the rules' own example
  assert.equal(lost(wake(line, rested, SUNRISE + 120 * MINUTE)), 50);
  assert.equal(lost(wake(line, newborn, NOON)), 0);                      // the first take-off loses nothing
});
test('no wake-up, no departure', () => assert.equal(advance(line, rested, T0 + 3 * DAY, calm).flight.s, rested.s));
test('sunset three kilometres short: she sleeps there', () => assert.equal(shortOfValensole.phase, 'resting'));
test('night refuses a wake-up', () => assert.deepEqual(wake(line, rested, MIDNIGHT), { refused: 'night' }));
```

- [ ] **4. Les voir échouer, puis écrire.** Dans `advance` : pas jusqu'à la minute UTC suivante ; à chaque pas, le soleil se lit à la position de l'abeille **avant** d'avancer ; `lostKm = floor(heures × 25)`.
- [ ] **5. La page de démonstration** : le voyage à ×600 sous « vent de face », puis sans vent. La scène suit le vrai soleil.
- [ ] **6. Commit** : `feat: compute the flight from sun and wind`

**Preuve** : `node --test 'commun/**/*.test.ts'`.

**À montrer à OshOEz** : la démonstration. Une journée de vol en une minute et demie : elle décolle, ralentit dans le vent, se pose au coucher.

---

### Lot 6 : toute la ligne

**Préalable : la question 1 a sa réponse**, ou OshOEz laisse l'hypothèse. Le lot 4 a tenu ses seuils.

**Fichiers**
- Créer : le reste de `referentiel/carreaux/` et `referentiel/lointain/`, `referentiel/lignes/lyon-valensole/emplacements.json`
- Modifier : `fabrique/line.py`, `fabrique/make.py`, `referentiel/SOURCES.md`
- Tests : `fabrique/tests/test_spots.py`, `commun/referentiel.test.ts`

**Interfaces — produit**
- `line.py` : `spots(line, tiles) -> list`
- `emplacements.json`, type TypeScript dans `commun/line.ts` : `Spot = { id: string; s: number; x: number; y: number; z: number; kind: 'roof' | 'tree' | 'bank' }`

- [ ] **1. Écrire les tests** : un toit à 40 m de la ligne est retenu, un autre à 80 m ne l'est pas, un toit caché derrière un plus haut non plus ; sur la vraie ligne, chaque carreau à moins de 1 km existe et se décode, et `Σ taille < 100 Mo`.
- [ ] **2. Écrire `spots`** : toits, arbres isolés et berges entre 15 et 60 m de la ligne, un par 200 m au plus.
- [ ] **3. Fabriquer**, en tâche de fond : environ 977 carreaux, trois heures de machine à une requête par seconde, 5 Go de `bruts/` hors dépôt (estimations). La commande reprend là où elle s'est arrêtée.
- [ ] **4. Relire** les carreaux que `check` signale, et les vingt plus lourds. Écrire le plus grand écart entre deux emplacements : le lot 13 en a besoin.
- [ ] **5. Voler toute la ligne** dans `outils/capture.mjs --page mesure --tous-les 5km` : budget tenu partout, aucune erreur.
- [ ] **6. Commit**, les carreaux seuls : `data: tiles of the Lyon–Valensole line`

**Preuve** : `node outils/check.mjs` ; `make.py carreaux lyon-valensole` → `0 built`.

**À montrer à OshOEz** : la page du lot 4 avec un curseur, de Lyon à Valensole.

---

### Lot 7 : la vue tunnel et le tableau de vol

**Fichiers**
- Créer, dans `moteur/src/` : `scene/tunnel.ts`, `live.ts`, `ui/{deck,buttons,format}.ts`, `style.css`
- Modifier : `moteur/src/scene/scene.ts`, `traductions/*.json`
- Tests : `moteur/src/live.test.ts`, `moteur/src/ui/format.test.ts`

**Interfaces**
- Consomme : `Flight`, `groundSpeed`, `communeAt`, `createScene`
- Produit :

```ts
// live.ts — between two server reads, the bee keeps her last speed
export type Reading = { serverNow: number; receivedAt: number; flight: Flight; speed: number; landsAt: number };
export function liveS(r: Reading, localNow: number, line: Line): number;
// ui/format.ts — every hour shown in Europe/Paris
export function clock(t: number, lang: 'fr' | 'en'): string;
export function speedSum(speed: number): { base: 25; wind: number; total: number };
```

- [ ] **1. Écrire les tests** :

```ts
test('a phone clock two hours off does not move the bee', () => {
  const r = { ...reading, receivedAt: reading.serverNow + 2 * HOUR };
  assert.equal(liveS(r, r.receivedAt + 60_000, line), liveS(reading, reading.serverNow + 60_000, line));
});
test('she never flies past sunset', () =>
  assert.equal(liveS(reading, reading.landsAt + HOUR, line), liveS(reading, reading.landsAt, line)));
test('hours are French hours anywhere', () => assert.equal(clock(Date.parse('2026-06-21T19:08Z'), 'fr'), '21 h 08'));
test('the sum on screen is the speed flown', () => assert.deepEqual(speedSum(5), { base: 25, wind: -20, total: 5 }));
```

- [ ] **2. Les voir échouer, puis écrire** `live.ts` et `format.ts`.
- [ ] **3. Le tube** : anneaux en InstancedMesh qui défilent à la vraie vitesse, paroi translucide, aucune donnée du lieu. En mode vision, il est caché ; la caméra de suivi est celle du lot 4.
- [ ] **4. Le tableau de vol** : le lieu, la vitesse décomposée avec la flèche du vent, le ciel, le reste, le soleil, et le lien Open-Meteo. **Cinq valeurs sur les six des règles** : l'énergie ne bouge pas tant que le combat n'existe pas, elle est donc cachée.
- [ ] **5. Les boutons** : Vision, Carnet, Malle, et le bouton du moment. Carnet et Malle n'apparaissent qu'avec leurs lots ; Carte reste absente. Zones de toucher de 44 px, contraste vérifié, `prefers-reduced-motion` respecté.
- [ ] **6. Commit** : `feat: tunnel view and flight deck`

**Preuve** : `npm test && node outils/capture.mjs --page demo --vue tunnel --vue vision`.

**À montrer à OshOEz** : les deux vues, avec le voyage de démonstration. La bascule doit tenir en une seconde.

---

### Lot 8 : le serveur

**Fichiers**
- Créer : `serveur/{main,http,store,weather,world,secret}.ts`, `commun/api.ts`, `.env.exemple`
- Modifier : `moteur/vite.config.ts` (relais de `/api`)
- Tests : `serveur/{http,store,weather,world,secret}.test.ts`

**Interfaces — produit**

```ts
// secret.ts
export function newSecret(): string;                       // 16 digits, crypto.randomInt
export function secretHash(secret: string, pepper: string): string;   // HMAC-SHA256; the only thing stored
// weather.ts — one door for real and recorded weather
export type WeatherSource = (cell: string) => Promise<WeatherSeries>;   // 240 h back, 48 h ahead
export const openMeteo: WeatherSource;
export function recorded(file: string, now: () => number): WeatherSource;
// world.ts
export function createWorld(o: { store: Store; source: WeatherSource; now: () => number; random: () => number; line: Line }): World;
export interface World { tick(): Promise<void>; state(hiveId: number): Promise<State>; wake(hiveId: number): Promise<State> }
// commun/api.ts
export type State = { now: number; pseudo: string; sister: number; flight: Flight; speed: number; weather: Weather;
  sunrise: number; sunset: number; lostKm: number; forecast: { landsAt: number; landsS: number; stagesLeft: number };
  wind48: { t: number; along: number }[]; outfit: string[] };
```

| Route | Rôle |
|---|---|
| `POST /api/hive` `{ pseudo }` | Crée la ruchée et sa première abeille ; rend le numéro **une fois** ; pose le cookie |
| `POST /api/session` `{ secret }` | Rouvre une ruchée ; dix essais par heure et par adresse |
| `GET /api/secret` | Redonne le numéro au joueur déjà connecté |
| `GET /api/state` | Rattrape l'abeille, rend `State` |
| `POST /api/wake` | Le Réveil |

**Les tables** : `hive`, `bee` (dont `line_version`), `sample`, `event`, `weather`. Un fichier SQLite, journal WAL, version dans `PRAGMA user_version`.

**Le numéro secret** (choix de l'agent) : 16 chiffres en quatre groupes ; cookie `HttpOnly`, `Secure`, `SameSite=Strict` d'un an. Pour que `GET /api/secret` fonctionne sans garder le numéro en base, c'est le cookie qui le porte. Le poivre du HMAC vit dans l'environnement, jamais dans le dépôt : le perdre, c'est perdre toutes les ruchées.

- [ ] **1. Écrire les tests**, avec horloge et météo injectées :

```ts
test('two wake-ups make one take-off', async () => {
  const [a, b] = await Promise.all([world.wake(hive), world.wake(hive)]);
  assert.equal(a.flight.wokenAt, b.flight.wokenAt);
  assert.equal(store.events(hive).filter(e => e.kind === 'wake').length, 1);
});
test('a server stopped overnight loses nothing', async () => {
  clock.advance(14 * HOUR); await reopened.tick();
  assert.deepEqual((await reopened.state(hive)).flight, (await neverStopped.state(hive)).flight);
});
test('weather down: last forecast, then calm, never a stop', async () => {
  source.fail(); clock.advance(3 * HOUR);  assert.ok((await world.state(hive)).speed > 25);   // cached tailwind
  clock.advance(60 * HOUR);                assert.equal((await wokenAgain()).speed, 25);
});
test('one fetch per cell every three hours', () => assert.equal(source.calls('45.8,4.8'), 1));
test('a stored sample is never rewritten', () => assert.throws(() => store.addSample(bee, sameMinute)));
test('the secret is not in the database file', () => assert.ok(!readFileSync(db).includes(secret)));
test('the eleventh guess is refused', async () => assert.equal((await guess(11)).status, 429));
```

- [ ] **2. Les voir échouer, puis écrire** dans cet ordre : `store`, `secret`, `weather`, `world`, `http`.
- [ ] **3. Entrées** : corps de 4 Ko au plus, JSON obligatoire, pseudo de 1 à 24 caractères sans caractère de contrôle, affiché par `textContent` seulement. Journaux sans numéro, ni pseudo, ni adresse.
- [ ] **4. Réglages** : `HYPERBZZ_PEPPER`, `HYPERBZZ_DB`, `HYPERBZZ_PORT`, `OPEN_METEO_URL`, `OPEN_METEO_KEY` ; pour les essais, `HYPERBZZ_SPEED` et `HYPERBZZ_SCENARIO`, refusés quand `NODE_ENV=production`.
- [ ] **5. Un vrai appel**, une fois, à la main : `node serveur/weather.ts 44.9,4.9` → 288 heures, aucune valeur vide.
- [ ] **6. Commit** : `feat: game server (hive, secret number, weather, flight)`

**Preuve** : `node --test 'serveur/**/*.test.ts'`, puis `HYPERBZZ_SPEED=600 HYPERBZZ_SCENARIO=vent-de-face node serveur/main.ts` et `curl` sur `/api/state` : `flight.s` avance.

**À montrer à OshOEz** : rien de neuf à l'écran ; le tableau de vol du lot 7 lit maintenant un vrai serveur. Une capture suffit.

---

### Lot 9 : le matin et l'arrivée

**Fichiers**
- Créer, dans `moteur/src/` : `net.ts`, `ui/{birth,bulletin,moment,arrival}.ts`, `scene/terrace.ts`
- Modifier : `moteur/src/bee/poses.ts`, `moteur/src/main.ts`, `serveur/http.ts`, `serveur/world.ts`, `traductions/*.json`
- Tests : `moteur/src/ui/moment.test.ts`, `serveur/sister.test.ts`

**Interfaces**
- Consomme : `State`, `GameScene`
- Produit : `momentAction(state: State, extra?: { glimmer?: boolean }): 'wake' | 'sheet' | 'glimmer' | 'vision' | 'sister' | 'sleep'` ; `POST /api/sister` (refusé tant qu'une sœur vole ou se repose en route)

- [ ] **1. Écrire les tests** : le bouton du moment suit le tableau 5.4 des règles, sans les lignes « embuscade » et « ami » ; la nuit, sans feuille d'étape, il dit l'heure du lever ; une sœur part de Lyon, garde la ruchée et prend le rang suivant ; deux sœurs en route : 409.
- [ ] **2. La naissance** : pseudo, numéro secret avec « Copier » et la phrase « Perdue, ta ruchée est perdue », puis le premier Envol. De nuit, elle naît endormie et le jeu dit l'heure du lever.
- [ ] **3. Le Bulletin de vol**, à chaque ouverture tant qu'elle attend : le temps déjà perdu ; la bande « pousse / freine » sur 48 h, avec un signe en plus de la couleur ; ce qui reste si on la réveille maintenant ; le bouton Réveil.
- [ ] **4. La terrasse, remplaçante du chalet** (sans modèle, par le code) : plancher en InstancedMesh de planches, avant-toit, table, tasse, vapeur en particle system ; une tasse vide par heure d'attente, cinq au plus. Elle est posée au bord du tube et se voit dans les deux vues. Quand le vrai chalet existera, il remplace `scene/terrace.ts` seul.
- [ ] **5. Deux poses** : `cafe`, tirée de `sommeil` (déjà assise), tête droite, un bras qui porte la tasse ; la nuit, `sommeil` telle quelle, sous l'avant-toit. Les règles la veulent suspendue par les griffes : cette pose attend le vrai chalet.
- [ ] **6. L'arrivée**, au plus simple : « Elle est arrivée à 13 h 08 », ses kilomètres, ses jours, et « Faire partir une sœur ». Ni Sortie, ni pot, ni étiquette.
- [ ] **7. Essai complet** dans `outils/capture.mjs --parcours matin`, serveur accéléré : naissance → vol → coucher → matin → Réveil → arrivée → sœur.
- [ ] **8. Commit** : `feat: wake-up, flight bulletin, morning terrace, arrival`

**Preuve** : `node outils/capture.mjs --parcours matin` → sept captures, aucune erreur.

**À montrer à OshOEz** : le parcours accéléré, un voyage entier en cinq minutes. Il juge la terrasse et le Bulletin.

---

### Lot 10 : la mise en ligne → essai 1

**Préalable : la question 2 a sa réponse.** Louer un serveur, acheter un nom ou ouvrir une page à d'autres se fait avec OshOEz, jamais sans lui.

**Fichiers**
- Créer : `outils/deployer.mjs`, `outils/hyperbzz.service`, `docs/exploitation.md`
- Modifier : `serveur/http.ts` (fichiers statiques, compression, en-têtes), `serveur/main.ts` (sauvegarde), `CONTRIBUTING.md`
- Tests : `serveur/static.test.ts`, `serveur/backup.test.ts`

- [ ] **1. Écrire les tests** : un chemin `../` rend 404 ; un carreau part en brotli avec un cache d'un an quand son adresse porte la version de la ligne ; `index.html` part sans cache ; CSP sans `unsafe-inline` ; une sauvegarde se rouvre et contient la ruchée.
- [ ] **2. Écrire** : le serveur sert `moteur/dist/` et `referentiel/` ; `VACUUM INTO` une fois par jour, sept copies gardées.
- [ ] **3. `docs/exploitation.md`** : installer, mettre à jour, restaurer, changer de poivre (impossible sans perdre les ruchées), lire les journaux. Un frontal gère HTTPS.
- [ ] **4. Installer avec OshOEz**, puis restaurer une sauvegarde sur une copie, pour de vrai.
- [ ] **5. Surveiller** un voyage entier de l'agent avant de donner l'adresse : aucun redémarrage, appels Open-Meteo comptés par `X-RateLimit-Cost`.
- [ ] **6. Commit** : `feat: serve and deploy the game`

**Preuve** : `node outils/capture.mjs --url <adresse>` → WebGPU, aucune erreur ; `docs/exploitation.md` suivi de bout en bout.

**À montrer à OshOEz : l'essai 1.** Un vrai voyage, sur son téléphone. Un départ l'après-midi donne une nuit et un Réveil. À lui demander ensuite : est-il revenu le matin ? Trente secondes suffisaient-elles ?

---

### Lot 11 : la météo et la saison dans le décor

**Fichiers**
- Créer : `commun/snow.ts`, `moteur/src/scene/{precipitation,season}.ts`, `moteur/src/pages/ciels.ts`
- Modifier : `moteur/src/scene/{materials,sky,scene}.ts`, `commun/api.ts` (`past: Weather[]`, 240 h de la maille)
- Tests : `commun/snow.test.ts`, `moteur/src/scene/season.test.ts`

**Interfaces — produit**
- `snowDepth(past: Weather[]): number` en cm
- `seasonOf(t: number, elevation: number): { leaves: number; green: number; lavender: 1 }`, chaque nombre de 0 à 1

- [ ] **1. Écrire les tests** :

```ts
test('snow piles up, then melts', () => {
  const day = (w: Partial<Weather>) => Array(24).fill({ ...calm, ...w });
  const fresh = snowDepth(day({ snowfall: 1, temperature: -2 }));
  assert.equal(fresh, 24);
  assert.ok(snowDepth([...day({ snowfall: 1, temperature: -2 }), ...day({ temperature: 6 })]) < fresh);
  assert.equal(snowDepth(day({ temperature: 20 })), 0);
});
test('lavender is violet every day of the year', () => {
  for (let d = 0; d < 365; d++) assert.equal(seasonOf(JAN_1 + d * DAY, 500).lavender, 1);
});
```

- [ ] **2. Les voir échouer, puis écrire.** Fonte de départ, à régler : 0,1 cm par degré au-dessus de zéro et par heure, plus 0,1 cm par millimètre de pluie.
- [ ] **3. Le décor** : pluie et neige en particle system ; densité des nuages selon `cloudCover` ; brouillard selon le code ; éclair selon le code d'orage, sans clignotement rapide ; neige au sol en couleur sur les faces tournées vers le haut ; feuillages par table de saison ; vent réel dans la vertex animation ; fenêtres allumées la nuit (emissive).
- [ ] **4. La page des ciels** : un même lieu sous dix temps, choisis par boutons.
- [ ] **5. Remesurer** le pire cas, pluie sur trois carreaux pleins : seuils du lot 4.
- [ ] **6. Commit** : `feat: real weather and season in the scenery`

**Preuve** : `npm test && node outils/capture.mjs --page ciels`.

**À montrer à OshOEz** : la page des ciels, et sa vraie abeille sous le vrai temps.

---

### Lot 12 : la Feuille d'étape et les Cinq moments → essai 2

**Fichiers**
- Créer : `commun/moments.ts`, `moteur/src/ui/{logbook,sheet,replay}.ts`
- Modifier : `serveur/{store,world,http}.ts` (table `stage`), `traductions/*.json`
- Tests : `commun/moments.test.ts`, `serveur/stage.test.ts`

**Interfaces — produit**

```ts
export type Slot = 'wake' | 'peak' | 'sky' | 'place' | 'landing' | 'find' | 'highest' | 'middle';
export type ChosenMoment = Sample & { slot: Slot; place: string | null; note: number };
export type StageInput = { line: Line; samples: Sample[]; places: Place[]; finds: Sample[];
  past: (cell: string) => Weather[] };                                   // 240 h
export function placeNote(p: Place): number;
export function skyClass(code: number): 'clear' | 'cloud' | 'fog' | 'rain' | 'snow' | 'storm';
export function chooseMoments(stage: StageInput): ChosenMoment[];         // in flight order, five at most
```

Routes : `GET /api/log`, `GET /api/stages/:n` → `{ title, km, hours, wokenAt, average, max, wind, finds, moments }`.

**La règle, complétée** (les cases, les notes et les distances sont dans les règles, section 6.5) :
1. Le réveil et le coucher sont placés d'abord et ne cèdent jamais.
2. Un objet trouvé prend la case 2, un second la case 3.
3. Une case plate laisse sa place au point le plus haut, puis au milieu de l'étape.
4. Les cases restantes se placent de la mieux notée à la moins bien notée. Chacune prend son meilleur relevé à 10 km **et** 20 minutes au moins de tous les moments déjà placés.
5. Une case sans relevé possible reste vide : une étape courte a moins de cinq moments. Si le réveil et le coucher sont eux-mêmes trop proches, seul le coucher reste.

Pour comparer les cases, chacune a une note de 0 à 10 : objet, 10 ; lieu, sa note ; pointe, `(vitesse − 30) / 3` ; ciel, `10 × (1 − part de cette classe dans les 240 h)`.

- [ ] **1. Écrire les tests** :

```ts
test('notes follow the rules', () => {
  assert.equal(placeNote(commune(120_000)), 10); assert.equal(placeNote(commune(12_000)), 6);
  assert.equal(placeNote(commune(1_500)), 3);    assert.equal(placeNote(commune(400)), 0);
  assert.equal(placeNote(water(50)), 10);        assert.equal(placeNote(water(15)), 6);
  assert.equal(placeNote(relief(210)), 10);      assert.equal(placeNote(building({ height: 31 })), 5);
});
test('a flat day falls back to the highest point, then the middle', () =>
  assert.deepEqual(slots(flatDay), ['wake', 'highest', 'middle', 'landing']));
test('never two within 10 km or 20 minutes', () => {
  for (const day of randomDays(500)) for (const [a, b] of pairs(chooseMoments(day)))
    assert.ok(Math.abs(a.s - b.s) >= 10_000 && Math.abs(a.t - b.t) >= 20 * MINUTE);
});
test('a tie of rare skies: storm, snow, fog, rain', () => assert.equal(skyOf(tied), 'storm'));
test('a find takes the peak slot, then the sky slot', () => assert.ok(slots(twoFinds).filter(s => s === 'find').length === 2));
test('a rest day has no sheet', async () => assert.equal((await get('/api/stages/2')).status, 404));
```

  Dans `flatDay`, le point le plus haut et le milieu sont assez éloignés pour être gardés tous les deux.
- [ ] **2. Les voir échouer, puis écrire** `chooseMoments`. Le serveur la calcule à la pose et enregistre le résultat : une feuille ne change plus.
- [ ] **3. Le carnet** : douze lignes par jour au plus, écrites par le serveur en données, mises en phrases par les traductions. En trop, les villes les moins peuplées tombent les premières.
- [ ] **4. Le rejeu** : toucher un moment appelle `scene.show` avec son relevé, puis avance trente secondes depuis cet instant. Revenir ramène au direct. Le même appel sert au carnet.
- [ ] **5. Vérifier le rejeu** : capturer un instant en direct, le rejouer, comparer les deux images. Les nuages et le vent dépendent de `t`, jamais du temps écoulé depuis l'ouverture.
- [ ] **6. Commit** : `feat: stage sheet, five moments and replay`

**Preuve** : `npm test && node outils/capture.mjs --parcours soir`.

**À montrer à OshOEz : l'essai 2.** Les feuilles de ses vraies étapes depuis le lot 10. Pour chaque moment, il répond « bon » ou « pas bon » ; les seuils se règlent là-dessus.

---

### Lot 13 : un objet au bord du chemin → essai 3

**Préalable : la question 3 a sa réponse.**

**Fichiers**
- Créer : `commun/draws.ts`, `referentiel/accessoires.json`, `moteur/public/modeles/acc-*.texture.glb` (25 copies), `moteur/src/scene/find.ts`, `moteur/src/ui/trunk.ts`, `moteur/src/presence.ts`
- Modifier : `serveur/{store,world,http}.ts` (tables `find`, `encounter`), `moteur/src/bee/gear.ts`, `LICENSE-CONTENU.md`, `traductions/*.json`
- Tests : `commun/draws.test.ts`, `serveur/find.test.ts`, `moteur/src/presence.test.ts`

**On réutilise** : `explorations/e6-atelier/site/modeles/ancres.json` et `resolveAnchors` d'`explorations/e6-atelier/site/atelier.js` ; les 20 du lot 1 et les 5 pilotes du lot 0 : canotier, masque concombre, sac à dos, ordinateur, botte.

**Interfaces — produit**

```ts
export type DrawState = { lastAt: number | null; activeMinutes: number; empty: number; today: number; day: string };
export type Drawn = 'ambush' | 'object' | 'nothing';
export function draw(d: DrawState, now: number, random: () => number): { state: DrawState; drawn: Drawn; delay: number } | null; // null: not due
export function pickSpot(spots: Spot[], s: number, speed: number, delay: number): { spot: Spot; passesAt: number };
export function canTouch(passesAt: number, now: number): boolean;         // from 30 s before to 20 s after
```

`POST /api/presence` `{ gestureAgo }` toutes les minutes, page visible → `{ glimmer: { id, spot, item, passesAt } | null }`. `POST /api/finds/:id` → l'objet et son tampon. `PUT /api/outfit` `{ items }`.

- [ ] **1. Écrire les tests** :

```ts
test('the very first draw is an object', () => assert.equal(draw(fresh, T0, () => 0.99)?.drawn, 'object'));
test('one draw per 30 active minutes, however often the page opens', () => assert.equal(opens(50, within(29 * MINUTE)), 1));
test('three empty draws, then an object', () => assert.equal(draw({ ...seen, empty: 3 }, T1, () => 0.99)?.drawn, 'object'));
test('a hidden ambush counts as empty', () => assert.equal(draw({ ...seen, empty: 1 }, T1, () => 0.1)?.state.empty, 2));
test('three objects a day at most', () => assert.notEqual(draw({ ...seen, today: 3 }, T1, () => 0.5)?.drawn, 'object'));
test('no gesture for five minutes: time stops counting', () => assert.equal(activeMinutes([...idle(60)]), 5));
test('a late request still wins, once', async () => {
  clock.set(passesAt + 15_000);
  assert.equal((await touch(id)).status, 200); assert.equal((await touch(id)).status, 409);
  assert.equal(trunk().filter(i => i === item).length, 1);
});
test('no draw while she rests', async () => assert.equal((await presence(resting)).glimmer, null));
test('never the same object twice', () => assert.equal(new Set(allFinds()).size, allFinds().length));
```

- [ ] **2. Les voir échouer, puis écrire.** Une embuscade tirée compte comme « rien » tant que le combat n'existe pas : elle est enregistrée, jamais montrée. Sans objet restant, le tirage « objet » devient « rien ».
- [ ] **3. L'objet dans le décor** : posé sur l'emplacement, lueur en emissive et anneau en particle system ; le bloom reste éteint, il n'est qu'« à tester » au lexique. Zone de toucher : au moins 44 px, quelle que soit la distance.
- [ ] **4. Au toucher** : l'objet vole vers l'abeille, le tampon s'affiche (« Trouvé à … »), la Malle s'ouvre d'un geste. Aucun texte sur l'énergie : elle est toujours à 100.
- [ ] **5. La Malle** : les 20 de départ, les objets trouvés, et une ligne « 200 accessoires à venir ». Les 180 silhouettes attendent leurs dessins. Un objet par ancre.
- [ ] **6. Essayer les 25 accessoires en vol**, dans les trois poses, sous WebGPU : aucun ne l'a jamais été. Noter ceux qui traversent l'abeille.
- [ ] **7. Commit** : `feat: roadside finds and the trunk`

**Preuve** : `npm test && node outils/capture.mjs --parcours objet`.

**À montrer à OshOEz : l'essai 3.** Il ouvre le jeu : le premier tirage donne toujours un objet. Le voit-il ? L'a-t-il touché au premier passage ?

---

## 9. Ce qui n'est pas vérifié

**Vérifié pour ce plan**, par des essais hors du dépôt : les heures de soleil, les trois voyages du lot 5, l'interpolation du vent, le profil de vol, les longueurs et carreaux des tracés, le temps et le poids de construction d'un tronçon sous Node, l'appel Open-Meteo, les champs de l'IGN, `node:sqlite` et le TypeScript sans build sous Node 22.23.5, le poids du code (308 Ko en brotli).

| Sujet | Ce qui n'est pas vérifié |
|---|---|
| **Le téléphone** | Rien de ce plan n'a tourné sur un téléphone. Plusieurs carreaux, le Web Worker et la mémoire de Safari sont l'inconnue principale. Les seuils du lot 4 sont des choix |
| Le repli WebGL2, Android | Aucune mesure |
| Vite et TypeScript | Vite 8.4.6 et TypeScript 7.1.2, lus sur npm, n'ont pas été lancés : le dossier d'essai interdit les programmes natifs. Vérifié à la place : esbuild et TypeScript 5.9.3 |
| Le tracé | Des lignes brisées entre villes. Le vent le long de la Durance n'a pas été étudié. La longueur bougera de quelques kilomètres une fois dessiné. La distance à Valence et à Montélimar est mesurée depuis la droite |
| La fabrication | Trois heures, 5 Go de bruts et 50 à 80 Mo de JSON sont extrapolés de peu de tronçons. Les villes denses, Lyon surtout, seront plus lourdes |
| Les rangs | `axis` vient du contour de la parcelle. Qu'il suive les vrais rangs n'est pas mesuré ; la photo aérienne le dirait |
| Les emplacements | Leur nombre et leur écart. Un vide de plusieurs kilomètres retarderait un objet |
| Les Cinq moments | Que la règle plaise. Mes notes de comparaison entre cases n'ont pas été essayées |
| Le rejeu | Qu'il ressemble à l'instant vécu |
| La fonte de la neige | Formule inventée, comme E4 le prévoyait |
| Les pages privées | Qu'elles acceptent un Web Worker et des centaines de fichiers. Sinon, montrer les lots 4 à 9 depuis un serveur en HTTPS |
| Le cookie d'un an | Que Safari le garde. De mémoire, il efface plus vite le stockage écrit par le code que les cookies posés par un serveur |
| Le droit | Le pseudo libre est une donnée personnelle. Suppression d'une ruchée, filtre de mots et mentions : à faire **avant** d'ouvrir le jeu à d'autres qu'OshOEz |

## 10. À valider par OshOEz

Le plan avance avec l'option recommandée tant qu'aucune réponse ne vient.

**1. Quel tracé ?** À trancher avant le lot 6.

| Option | Ce que voit le joueur | Coût |
|---|---|---|
| **A. Rhône puis Durance, 305 km** (recommandé) | Vienne, Valence, Montélimar, Orange, Manosque ; le mistral dans l'axe jusqu'à Orange | 977 carreaux ; 73 km de plus que la droite |
| B. Ligne droite, 232 km | Le Vercors et le Diois, à 1 711 m ; peu de villes | 722 carreaux ; les exemples de villes des règles à changer ; relief plus lourd |
| C. Rhône puis Baronnies, 267 km | Les villes du Rhône, puis la montagne | 860 carreaux ; relief lourd sur la fin |

**2. Où tourne le serveur ?** À trancher avant le lot 10.

| Option | Ce qu'elle donne | Coût |
|---|---|---|
| **A. Un petit serveur loué** (recommandé) | Allumé jour et nuit, adresse IP à lui, tout le jeu au même endroit | Quelques euros par mois (ordre de grandeur, non vérifié) ; des mises à jour à faire |
| B. Une machine d'OshOEz, avec un tunnel | Rien à louer | Le voyage s'arrête d'être servi si la machine s'éteint ; il se rattrape au retour |
| C. Une plateforme gérée | Aucune machine à entretenir | Base à changer si le disque n'est pas durable ; IP partagée, donc quota Open-Meteo partagé |

**3. Quels objets trouve-t-on au bord du chemin ?** Les 20 premiers sont donnés au départ : il ne reste rien à trouver. À trancher avant le lot 13.

| Option | Ce que voit le joueur | Coût |
|---|---|---|
| **A. Les 5 pilotes du lot 0** (recommandé) | Cinq objets à trouver, puis plus rien | Il faut qu'OshOEz les regarde ; un pas hors du périmètre |
| B. En donner 10 au départ, en cacher 10 | Dix objets, quinze avec A | Change une règle décidée : « 20 au départ » |
| C. Attendre les prochains accessoires | L'essai complet, plus tard | L'essai 3 attend Meshy, ou une première série par le code |

**4. Les tests tournent-ils aussi sur GitHub ?**

| Option | Ce qu'elle donne | Coût |
|---|---|---|
| **A. Seulement avant chaque push** (recommandé, l'état actuel) | Rien à changer | Une PR venue d'ailleurs se vérifie à la main |
| B. Un workflow GitHub Actions en plus | Chaque PR est vérifiée seule | Un fichier à accepter et à tenir ; un ou deux minutes par PR |

**5. Le vol libre attend-il le chantier suivant ?** OshOEz l'a demandé « dès le premier lot » ; ce plan ne l'a pas.

| Option | Ce que voit le joueur | Coût |
|---|---|---|
| **A. Le chantier suivant, dès qu'E9 a répondu** (recommandé) | Ici, l'arrivée est un écran simple | Son souhait arrive après les trois essais |
| B. Un lot 14 dans ce plan | On sort du tube et on pilote dès le premier voyage | Un grand lot, à écrire après le résultat d'E9 ; l'essai 1 n'est pas retardé |
