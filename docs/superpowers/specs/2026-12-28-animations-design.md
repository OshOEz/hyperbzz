# Trois animations : la sortie du tube, le retour au tube, le jour du départ — conception (2026-12-28)

**État : lot A construit et branché dans le jeu (2026-12-28) ; les lots B, C et D restent à construire.** Là où ce texte et le code diffèrent, les « Décisions du
[plan](../plans/2026-12-28-animations-lot-a.md) » disent pourquoi : la porte s'ouvre vers l'intérieur, donc du quai on la pousse ; sans exploration, la sortie finit assise ; le freinage part à la vitesse du vol.

**Écrite par l'agent pendant le sommeil d'OshOEz, qui a demandé de construire sans le consulter et jugera sur pièce. Ses quatre
questions de la section 11 prennent leur réponse recommandée, comme « choix de l'agent ».** Sa demande : « ne prends pas tout comme argent
comptant mais réfléchis, imagine, mets un peu d'humour si possible et garde la même DA ». Tout ce qui n'est pas entre
guillemets et attribué à OshOEz est un **choix de l'agent**, qu'il peut corriger. Les numéros de ligne sont ceux de l'arbre
`feat/villages-abeilles` au commit `7b5c069`, avec la tâche 7 du lot 1 en cours d'écriture : ils peuvent bouger de quelques lignes.

## 0. La réponse courte

- **Un seul lieu nouveau porte les trois animations : la gare.** Une porte dans la paroi du tube, un quai de trois planches, une horloge, une
  pancarte. L'auberge quitte l'intérieur du tube et s'installe juste en dessous.
- **Sortie** : elle freine dans le tube, pousse la porte, rien ; elle lit « TIREZ » ; elle tire. Dehors, le joueur prend la main, ou elle rentre à
  l'auberge.
- **Retour** : elle s'étire debout sur sa chaise, trop ; elle se rattrape, vérifie que personne n'a vu, monte au quai, et le tube l'aspire.
- **Début** : un journal plus grand qu'elle. On ne voit que deux antennes, qui se dressent au titre. On tourne trois pages ; la quatrième est
  un bon à remplir : c'est là qu'on donne le pseudo. Le numéro secret est imprimé sur le talon du billet.
- **Premier lot à construire** : la gare et les deux trajets, avec une page d'essai `?page=animations` où tout se rejoue d'un bouton.

## 1. Ce qui guide la mise en scène

1. **Les antennes sont ses sourcils.** Son visage est peint : ses yeux ne se ferment pas (`moteur/src/bee/poses.ts:110`). Tout son jeu
   passe par les antennes, la tête, et le temps qu'elle met. Chaque gag tient à un arrêt d'une demi-seconde.
2. **L'humour vient du sérieux.** L'hyperloop est une administration ferroviaire complète, pour une seule voyageuse. Une horloge, un « Quai A »
   sans quai B, un tampon. Personne n'est moqué et rien n'est expliqué.
3. **Un gag par animation, la première fois.** Ensuite la version courte. Il revient, abrégé, une étape sur six (`stage % 6 === 0` : le même
   résultat à chaque rechargement, donc des captures stables).
4. **Tout se passe** d'un toucher, de la touche Échap ou du bouton « Passer ». L'état du jeu ne dépend jamais de la fin d'une animation.
5. **La même direction artistique.** Écrans et textes : papier lavande, encre, miel, courbes de niveau, Sofia Sans Condensed et Gentium Book
   Plus (règles, 6.7), donc les variables de `moteur/src/style.css:7-9`. Objets : des boîtes à facettes et les bois de la terrasse
   (`moteur/src/scene/terrace.ts:16`), identiques dans les deux rendus, comme la terrasse aujourd'hui. Aucun son : le jeu n'en a pas.

## 2. Ce que la lecture du code a révélé

| Constat | Preuve | Conséquence |
|---|---|---|
| L'auberge est **dans** le tube : la terrasse est posée sur la ligne elle-même | `scene/terrace.ts:15-17` et `:93` ; paroi de 4,2 m de rayon, `scene/tunnel.ts:8` | « Elle sort » et « elle retrouve la loop » n'ont pas de sens tant que l'auberge n'est pas dehors : on la déplace (section 3.2) |
| **À Orange, la ligne traverse le Théâtre antique.** Au kilomètre 186,0 elle passe 11 m sous le haut de ses murs (36,5 m) | Calcul de l'agent sur le carreau `844_6339` | Déplacer le village à `s = 185900` : 27 m de vide. Une ligne de `villages.json`, plus `commun/villages.test.ts` et les parcours qui citent 186 000 |
| À Cavaillon et à Mirabeau, la ligne est à **77 et 110 m** du sol ; le vol libre plafonne à 70 m | Même calcul ; `free/pilot.ts:20` et `:70` | Sans correction, elle tomberait d'un coup au départ et ne pourrait plus remonter à la gare. Le plafond devient un réglage de la zone |
| Le vol libre ne dessine ni tube ni terrasse | `scene/scene.ts:39-40`, `:323` | Le moment libre doit pouvoir porter une gare |
| Le jeu s'ouvre sur la fiche, sans paysage ; au repos le bulletin couvre le bas | `ui/buttons.ts:15`, `:49` ; `style.css:324` | Une animation impose la vue « paysage à travers le tube » et cache la fiche |
| La naissance se joue déjà devant elle, assise à Lyon, sans aucun état du serveur | `pages/game.ts:154-157` | Le journal n'a besoin d'aucun changement au serveur |
| Une pose reçoit l'heure de l'air, pas le temps depuis son début | `bee/bee.ts:44` ; `land` attend pourtant un temps parti de 0, `poses.ts:138` | Les poses jouées reçoivent leur propre horloge |

**Autour de chaque gare**, l'espace est libre : au-dessous de la zone où l'on pose le quai et l'auberge (jusqu'à 10 m à gauche de la ligne), il y a
au moins 5,7 m de vide aux seize villages, une fois Orange déplacé (Entraigues : 5,7 ; Manosque : 7,0 ; tous les autres : 7,9 et plus). C'est
la règle de la fabrique (5,5 m au-dessus de tout ce qui est à 10 m, `fabrique/make.py:31`) qui le donne.

## 3. Le socle commun

### 3.1 Le jeu d'une animation : une liste de repères

Pas de moteur d'animation. Un **acte** est un tableau de repères ; entre deux repères, tout s'interpole (keyframe interpolation, ease-in-out).

```ts
// moteur/src/acts/act.ts — pure, tested without a scene
/** right, up, ahead: metres from the axis of the tube at the station. yaw: radians from the line, positive to her left. */
type Cue = { at: number; place: [right: number, up: number, ahead: number]; yaw: number; posture: Posture; view: Aim & { back: number }; door: number; say?: string };
type Staged = Omit<Cue, 'at' | 'say' | 'posture'> & { posture: { name: Posture; at: number }; paper?: number; pull?: number };
export function stagedAt(cues: Cue[], seconds: number): Staged;
```

- **Fichiers** : `acts/act.ts` (la fonction ci-dessus), `acts/exit.ts`, `acts/join.ts`, `acts/paper.ts` (les tableaux), `acts/play.ts` (lancer,
  passer, savoir ce qui a été vu), `scene/station.ts`, `scene/paper.ts`, `pages/animations.ts`.
- **`Moment` gagne** `staged?: Staged` et `station?: number` (le `s` du village) ; **`FreeMoment` gagne** `station?: number`.
- **Dans `scene.set`** (`scene.ts:254`) : avec `staged`, l'abeille est placée depuis `poseAt(line, station + 9)` et tournée de `yaw`. La caméra reçoit
  la position de l'abeille mais **le cap de la ligne** : elle ne pivote pas quand l'abeille se tourne vers la porte. Le cadrage passe par
  l'`aim` et le `back` que `follow` adoucit déjà (`camera.ts:84-98`) : c'est la courbe de caméra (orbit camera à cibles successives), sans autre code.
  Le doigt ne tourne pas la vue pendant un acte.
- **Les poses** : `bee.update` accepte une posture jouée à la place de `rest`. Le passage de l'une à l'autre est le fondu existant (`rig.ts:53-73`,
  quaternion slerp).
- **`acts/play.ts`** a la forme de `ui/replay.ts` : `next(seconds)` rend un `Staged` ou `null`, `drawn(pending)` retient le départ tant que le
  décor charge (4 s au plus). Une image arrivée plus d'une seconde après la précédente (page en veille) termine l'acte.
- **Ce qui a été vu** : une seule clé, `hyperbzz.acts`, en JSON : combien de sorties, combien de retours, le journal lu, et le `wokenAt` du dernier vol dont l'arrivée a
  été jouée (pas le numéro d'étape : une sœur repart de l'étape 1 ; `pages/game.ts:52` fait déjà ainsi pour la Feuille). Stockage refusé : tout se rejoue, rien ne casse (même garde que `ui/birth.ts:6-7`).
- **À l'écran** : `body[data-act]` cache tout sauf l'image, comme `data-free` (`style.css:244`), et montre « Passer » à la place de la rangée de
  boutons. Un paragraphe `role="status"`, invisible, dit chaque temps au lecteur d'écran (`say`).
- **Le voile** : un élément papier lavande, opacité 0 → 1 → 0 en 0,5 s. Il sert à tous les raccords : passer, rentrer, moins de mouvement.

### 3.2 La gare et l'auberge

Repère : l'axe du tube, 9 m après le `s` du village. x à droite, y en haut, « devant » dans le sens du voyage. Ces 9 m sont la distance où elle
freine : elle s'arrête sans jamais reculer.

```text
        vue de dessus                                vue de derrière
   ═══════════╤══ PORTE ══╤═══════════  tube              ╭───────╮
              │  quai     │                         quai  │   ♦   │  tube, rayon 4,2 m
              └───────────┘                      ▔▔▔▔▔▔▔▔ ╰───────╯
          ┌───────────────┐                    ┌────────┐
          │   auberge     │                    │auberge │  7,5 m à gauche, 3,2 m plus bas
          └───────────────┘                    └────────┘
```

| Objet | Dessin | Technique |
|---|---|---|
| La porte | Un panneau courbe de la paroi, 2,4 m de large et de haut, cadre miel, poignée, plaque « TIREZ ». Charnière au bord avant, s'ouvre **vers l'intérieur** | Segment de `CylinderGeometry` ; le trou est un masque rectangulaire (angle et distance) dans l'`opacityNode` de la paroi (`tunnel.ts:33`), ouvert par un uniform |
| Le quai | Trois planches, une ligne miel « à ne pas dépasser », un paillasson | `InstancedMesh` à couleur par exemplaire, comme `terrace.ts:60` |
| L'enseigne | « GARE », le nom du village en italique, « Quai A » | `CanvasTexture` 512 × 256, avec les deux polices du jeu ; ses mots viennent de `traductions/` |
| L'horloge | Ronde, à l'heure vraie du lieu | Deux boîtes tournées depuis l'heure du moment |
| Le tube vu de dehors | Il doit continuer derrière elle | Le groupe du tube recule de 20 m : quatre intervalles d'anneaux exactement, donc aucun saut visible (`RINGS.gap` = 5) ; ses deux bouts s'effacent |

- **L'auberge** : au repos, la scène décale la pose de `right −7,5 ; up −3,2 ; ahead +9`. La caméra, la vapeur et la terrasse suivent sans changement
  (`scene.ts:267-272`), à une exception : après son départ, l'auberge reste à sa dernière place.
- **La vue au repos** : tant qu'elle se repose, la fiche montre le paysage à travers le tube au lieu du tube seul, sinon l'auberge flotterait dans le
  vide. Si le joueur est en vue paysage, son choix de cacher le tube est respecté ; la gare reste.
- **Rejouer un moment d'arrivée** depuis le carnet montre l'auberge à sa nouvelle place : le décalage est dans la scène, pas dans la page.
- **Une auberge de fortune** a la même gare, sans nom. **Valensole** ne change pas dans ces lots.
- **Limite connue** : les pilotis font 40 m (`terrace.ts:25`) ; à Cavaillon et à Mirabeau ils pendent dans le vide. Remplacés ici par deux
  haubans vers le tube : l'auberge est suspendue, et la hauteur n'importe plus.

### 3.3 Moins de mouvement

Aucun travelling, aucun gag, aucune vitesse. Chaque acte devient deux ou trois images fixes reliées par le voile, 1,2 s chacune, avec les mêmes phrases pour
le lecteur d'écran. Sortie : dans le tube, puis dehors. Retour : sur le quai, puis dans le tube. Journal : la page s'ouvre directement. Le code lit
déjà ce réglage (`scene.ts:196`).

## 4. Animation 1 — La sortie

### 4.1 Le déroulé, la première fois (9,7 s jusqu'à dehors, 10,9 s jusqu'à sa chaise)

« Droite » négatif = à gauche. Le tableau est celui de la conception ; réglé à l'image, il a changé (choix de l'agent) : l'antenne tombée, elle reste un instant de plus devant la
plaque et ne tire qu'à 5,5 s ; ses mains sont sur la poignée quand la porte part, et la porte résiste avant de céder ; faute d'exploration, elle finit assise. Les vrais temps sont
dans `moteur/src/acts/exit.ts`.

| Temps | Ce qu'on voit | Caméra | Pose et passage | Objets | Le joueur |
|---|---|---|---|---|---|
| 0,0–2,4 | Elle freine et glisse sur 9 m. Les anneaux ralentissent avec elle | La vue du vol, puis glisse sur sa droite | `cruise` → `hover`, fondu 0,7 s | La porte apparaît devant à gauche, cadre miel | Passer |
| 2,4–3,0 | Elle se tourne vers la porte | Trois quarts dos : elle en bas, la plaque lisible au-dessus d'elle (`turn` 1,2 ; `tilt` 0,15 ; `back` 6) | `hover` | — | Passer |
| 3,0–4,4 | **Elle pousse.** Rien. Elle pousse plus fort, tout le corps penché. Rien | Fixe | `push` (nouvelle) : bras tendus, torse en avant, ailes qui accélèrent | La porte tremble de 2 cm | Passer |
| 4,4–5,2 | Elle s'arrête. La tête monte vers la plaque « TIREZ ». Une antenne se baisse | Fixe. C'est le temps du gag : ne pas le raccourcir | `hover`, tête levée, `antennaR` tombante | — | Passer |
| 5,2–6,0 | Elle tire. La porte s'ouvre d'un doigt | Fixe | `pull` (nouvelle) : bras vers soi, recul de 0,6 m | La porte tourne de 100° vers l'intérieur | Passer |
| 6,0–7,2 | Elle sort, au-dessus du quai. Le ciel et le pays s'ouvrent | Suit, `back` 7, `turn` revient à 0,5 : le paysage entre par le côté | `cruise`, vitesse basse | Quai, enseigne, horloge à l'heure | Passer |
| 7,2–9,4 | Elle descend de 3 m et se retourne vers le pays | Descend avec elle, `tilt` 0,35 : on découvre le sol | `hover` | La porte se referme seule. L'auberge à côté | « Explorer », « À l'auberge » |

- **Ensuite** : le choix reste 4 s. « Explorer » donne les commandes sur place, sans coupure : la caméra du vol libre part de là où elle est. Sinon elle se pose
  sur sa chaise (1,2 s, `hover` → `coffee` ou `sleep`), et le bulletin revient.
- **À partir de la deuxième fois : 5,2 s.** Elle tire tout de suite. Une étape sur six, elle lève les bras pour pousser, se fige 0,4 s, et tire.
- **À partir de la cinquième : 3,6 s.** Le freinage dure 1,6 s et la porte s'ouvre pendant qu'elle se tourne.

### 4.2 Quand elle joue

> **Changé par OshOEz le 2026-12-29 ; ceci l'emporte sur 4.1, 4.2, 4.3 et 5 partout où ils disent autre chose.** Ses mots : « on va faire du vol libre dans tous les villages […] tout de suite et
> à chaque nouveau village », puis « en fait je veux pas de bouton explorer. Je veux que quand je sors de la loop, j'arrive en haut de la tour sur le replat présent à chaque fois dans les designs 3D. Et à
> partir de ce moment-là je peux me balader directement comme je veux. »
>
> - **Remplacé** : les boutons « Explorer » et « À l'auberge », et les quatre secondes de choix. Il n'y a plus rien à toucher pour voler : le premier geste sur l'image, ou la première flèche du clavier, la fait décoller.
> - **Remplacé** : la fin de la sortie, dans un village en 3D. Du quai elle vole jusqu'au **replat de la tour**, la petite plateforme près de son sommet, s'y pose face au vide, et la vue montre le village derrière elle.
> - **Remplacé** : le point où revenir. C'est le replat, et non plus le quai. S'y reposer, c'est être à l'abri : elle se repose. Elle en repart aussi pour rejoindre le tube.
> - **Page rouverte pendant une halte** : elle est sur le replat, prête à voler.
> - **Halte sans village en 3D** : pas de tour, donc sa chaise à l'auberge, comme aujourd'hui, d'où elle décolle de la même façon.
> - **Valensole** : l'arrivée se fait sur le replat du moulin. La marge de 30 m et `?page=plateau` ne changent pas.
> - **La scène assise à table**, dans les villages en 3D : « on la garde à l'auberge mais pour le moment on va pas l'utiliser. On la réutilisera plus tard quand on fera l'intérieur de l'auberge. » (OshOEz, 2026-12-29)
>   Elle n'y est donc pas jouée ; son code, ses poses et ses essais restent, et rien de plus n'est préparé.
>
> Le [plan](../plans/2026-12-29-vol-libre-villages.md) dit comment, et ce que l'agent a choisi. L'énergie dehors (4.4) n'en fait pas partie.

| Cas | Ce qui se passe |
|---|---|
| Elle arrive à un village, page ouverte | L'acte part quand l'état passe de `flying` à `resting` |
| Elle est arrivée sans témoin | L'acte joue **au premier regard** depuis cette arrivée, sous le ciel de maintenant. C'est le cas le plus fréquent : sans lui, presque personne ne verrait la porte |
| Page rechargée au milieu, ou acte passé | L'étape est notée vue dès la première image : on la retrouve sur le replat de la tour, ou à l'auberge là où il n'y en a pas (2026-12-29) |
| Premier geste ou première flèche, plus tard (2026-12-29, à la place de « Explorer ») | Pas de porte, elle est déjà dehors : elle s'élance de là où elle est (1,4 s), puis les commandes |
| Naissance, arrivée à Valensole, moment rejoué, abeille déjà en voyage avant cette version | Jamais. À la première ouverture de cette version, l'étape en cours est notée vue si elle date de plus d'un jour |

La Feuille d'étape attend la fin : son bouton (`ui/moment.ts:13`) revient avec la fiche. ~~« Explorer » est un second bouton dans la barre du moment.~~ Remplacé le
2026-12-29 : cette barre garde son seul bouton, et une ligne dessous dit comment décoller.

### 4.3 Le vol libre autour du village

**La zone.** Le plus grand rectangle de carreaux tous présents autour de la gare, cinq carreaux de côté au plus, en préférant d'abord la distance au bord.

```ts
// commun/zone.ts
export function zoneAround(tiles: Set<string>, x: number, y: number): { x: number; y: number; w: number; d: number } | null; // null: nearest edge under 300 m
```

Calculé sur les vrais carreaux : 2 à 3 km sur 3 à 5 km partout (Mirabeau : 5 sur 2), le bord le plus proche entre 928 et 1 498 m. Rien à
fabriquer. Le type `Plateau` sert tel quel, ainsi que `openPlateau` (`scene.ts:359`) : 9 à 15 carreaux à charger, contre 25 au plateau. L'acte
masque l'attente ; sinon « Les environs se préparent… », comme `free.ts:121`.

**Les barrières invisibles** (OshOEz). Elle vole, et bute contre rien, **comme une abeille contre une vitre** : les antennes se plaquent, elle recule d'un
souffle, elle fait demi-tour. La première fois de chaque sortie : « Ici s'arrête la carte. » Dans le code, un seul nombre : la marge du demi-tour
passe de 30 m (`pilot.ts:20`) à 6 m dans un village. Avec un rayon de virage de 3,7 m elle touche toujours la butée des 5 m
(`pilot.ts:57`) avant de tourner. Le plateau de Valensole garde ses 30 m. En mode « Toucher », un but trop loin reste ramené dans la zone
(`controls.ts:82`).

**Le plafond** : `max(70, hauteur de la gare au-dessus du sol + 15)`, un champ optionnel de `Below`.

**Le point où revenir** est le **replat de la tour**, ou sa chaise à l'auberge là où aucun village en 3D n'est posé (OshOEz, 2026-12-29 ; c'était le quai). La flèche dit donc
« **Tour 240 m** » ou « **Auberge 240 m** », en anglais « Tower » et « Inn », là où ce qui suit écrit « Gare ».
- *De près* : l'anneau d'étincelles des objets du chemin (`scene/find.ts:23-34`), en miel, 3 m, et une colonne de lumière de 60 m, un cylindre transparent
  qu'on voit au-dessus des toits (alpha blending). Il tourne lentement, sauf en moins de mouvement.
- *Dès 25 m*, une **petite flèche** paraît en haut au centre, sous la barre du vol libre ; elle part sous 20 m. Une flèche miel cernée d'encre qui tourne :
  en haut = droit devant. Dessous : « **Gare 240 m** », et si l'écart de hauteur passe 10 m : « 38 m plus haut ». Sans cette seconde ligne, on
  chercherait en vain une gare suspendue à 110 m.
- *Sans la couleur* : la forme, le mot et le nombre suffisent. Distance en ligne droite, arrondie à 5 m, puis à 10 m au-delà de 100.
- *Lecteur d'écran* : la flèche n'est pas annoncée en continu. La touche `G` dit « Gare à 240 m, à droite, plus haut », et « Rentrer » ramène sans piloter.

```ts
// moteur/src/free/home.ts — pure
export function wayHome(s: PilotState, home: Spot, shown: boolean): { angle: number; metres: number; higher: number } | null;
```

**Rentrer.** À moins de 6 m du replat ou de sa chaise, une fois qu'elle s'en est éloignée de plus de 12 m, les commandes s'éteignent et elle s'y pose en 1,2 s. « Choisir la prochaine halte »
l'attend, et reste à portée pendant le vol. « Rentrer » ou Échap l'y ramène aussitôt. ~~Elle se pose sur le quai, s'essuie les pieds sur le paillasson, puis va s'asseoir.~~ Remplacé le 2026-12-29 : le quai n'est plus le retour.

### 4.4 L'énergie : ce que sait le serveur

1 point par minute (conception des villages, 5.2). Le serveur ne reçoit que des signes de vie, jamais une position.

- **Une colonne** : `ALTER TABLE bee ADD COLUMN outside boolean NOT NULL DEFAULT false`, en version 3 de `serveur/store.ts:11-31`. `Flight` gagne
  `outside`. Rien d'autre : dehors, `flight.t` et `flight.energy` sont réécrits à chaque signe, donc `t` est l'instant du dernier signe.
- **Une route** : `POST /api/explore { out: boolean }`. `true` commence, ou dit « toujours dehors » ; `false` rentre. Réponse : l'état. 409 si elle
  vole, est arrivée, ou n'a plus un point. La page envoie un signe toutes les 30 s, l'un après l'autre : ne pas passer par `once` (`net.ts:71`),
  qui confondrait un retour avec le signe en attente.
- **Une règle pure**, dans `commun/flight.ts`, que `energyAt` applique : dehors, la jauge baisse d'un point par minute depuis `t`. Si elle
  touche zéro, elle est rentrée à cet instant. Si 90 s passent sans signe, elle est rentrée **au dernier signe**, et se repose depuis. Aucune minuterie au serveur.
- **À surveiller** : au repos, `flight.t` voulait dire « l'instant où elle s'est posée, ou sa naissance » (`flight.ts:10`). Sortir avant le premier vol
  déplacerait donc la date de naissance que lit le panneau du mainteneur (`seenAt`, `store.ts:85-88`). Il faut soit garder cette date à part, soit
  accepter et écrire l'écart ; un test doit le fixer.
- **À toute heure et par tous les temps** : elle « vole et explore de nuit comme de jour » (OshOEz, villages, section 10). La Sortie de
  Valensole est libre elle aussi depuis le 2026-12-28.
- `depart` la fait rentrer d'abord. Deux constantes dans `commun/dosage.ts` : `EXPLORE_PER_MINUTE = 1`, `SILENCE = 90` secondes.

| Cas | Ce que voit le joueur |
|---|---|
| Jauge à 5 | « Elle fatigue : encore 5 minutes. » |
| Jauge à zéro | « Elle rentre se reposer. » Le voile, l'auberge |
| Page fermée, téléphone en poche | Au retour elle est à l'auberge ; seules les minutes jusqu'au dernier signe ont compté |
| Réseau coupé | « Pas de réseau : elle rentrera dans une minute. » Le vol continue, puis le voile à 90 s |
| Refus au départ | L'erreur habituelle ; elle ne quitte pas sa chaise |
| Autre écran ouvert en même temps | Il la montre à l'auberge. Limite acceptée |

**Ici** : la zone, le point, la flèche, les barrières, l'énergie. **Au lot 2** : coffres, nourriture, plats. **Au lot 3** : hautes herbes et rencontres. Une
zone vide reste une promenade : le texte ne promet rien à trouver.

### 4.5 Ce que j'ai changé à la demande, et pourquoi (choix de l'agent)

| Ses mots | Ma version | Raison |
|---|---|---|
| « elle ouvre comme une porte du tuyau » | Une vraie porte, et elle se trompe de sens | Un geste que tout le monde a fait. C'est ce qu'on racontera |
| « Puis apparition des contrôles libres » | ~~D'abord deux boutons, quatre secondes~~ **Annulé par OshOEz le 2026-12-29** : les commandes répondent dès qu'elle est posée sur le replat | Le premier geste vaut un oui |
| Une sortie « pour faire une exploration » | La porte joue à l'arrivée ; depuis l'auberge, elle s'élance | L'auberge est dehors : rentrer pour ressortir serait absurde |
| « une petite flèche […] avec la distance en m » | J'ajoute « plus haut / plus bas » | Les gares sont entre 6 et 110 m du sol |
| « bloqué par des barrières invisibles » | Elle bute puis se retourne seule | Blocage gardé ; le demi-tour vient de la conception qu'il a approuvée, et évite de rester collée |

## 5. Animation 2 — Le retour dans la loop

### 5.1 Le déroulé, le premier matin (8,9 s)

**Dans un village en 3D (2026-12-29)**, elle part du replat de la tour et non de sa chaise : le matin elle s'y étire, sans la chaise qui bascule, puis vole jusqu'au quai. La suite, de la porte à
l'aspiration, est celle du tableau, qui vaut tel quel partout ailleurs.

Réglé à l'image après la première écriture (choix de l'agent) ; les vrais temps sont dans `moteur/src/acts/join.ts` et `play.ts`.

| Temps | Ce qu'on voit | Caméra | Pose et passage | Objets | Le joueur |
|---|---|---|---|---|---|
| 0,0–1,4 | Elle se met debout **sur sa chaise** et s'étire : les bras montent, les ailes se déplient, les antennes en dernier | De face, un peu basse (`turn` 1,7 ; `back` 5), lumière du matin | `stretch` (nouvelle), depuis `sleep` ou `coffee` : `fold` 1 → 0 | Tasse posée | Passer |
| 1,4–2,2 | Encore un peu plus haut, sur la pointe des pieds. **Trop** : elle bascule en arrière, mouline, se rattrape | Passe un peu sur le côté : de face, la bascule ne se voit pas | `stretch`, suite : torse à −0,35 rad, bras en moulinet, `flap` d'un coup | La chaise penche de 10°, reste là 0,15 s, et retombe | Passer |
| 2,2–3,0 | Immobile. Un regard à gauche, un regard à droite. Personne. Les antennes se lissent | Fixe : c'est nous, le témoin | `stand`, tête à +0,6 puis −0,6 rad | — | Passer |
| 3,0–4,4 | Elle s'envole jusqu'au quai | Tourne derrière elle, `tilt` 0,2 | `hover` | Enseigne, horloge à l'heure du départ | Passer |
| 4,3–5,25 | Au dos de la plaque, « POUSSEZ ». Elle lit, hoche la tête, bombe le torse : cette fois, c'est juste | De trois quarts, la plaque et son torse dans l'image | `proud` (nouvelle) | La plaque dit « POUSSEZ » de ce côté | Passer |
| 5,25–6,4 | Elle pousse la porte des deux mains, qui cède du premier coup, et entre dans l'axe | Suit dans le tube, sur sa gauche | `push` → `hover` → `taken` | La porte se referme derrière elle | Passer |
| 6,4–6,8 | Les anneaux s'allument, couleur miel, un à un, vers l'avant. Ses antennes sont tirées les premières | De profil : on voit ses antennes | `taken`, antennes à l'horizontale | Onde de lumière dans l'`opacityNode` des anneaux (emissive pulse) | Passer |
| 6,8–8,9 | **Fop.** Elle se tasse 0,2 s, puis le tube l'aspire comme un pneumatique ; elle s'étire d'un tiers en partant, puis le vol normal reprend | Elle reste sur place pendant qu'elle part, jusqu'à 12 m, puis la rattrape | `cruise`, squash and stretch sur l'axe avant | Les anneaux défilent à sa vitesse réelle | Passer |

- **Le raccord exact.** Le serveur l'a fait partir au toucher : pendant l'acte elle a parcouru une cinquantaine de mètres. L'aspiration l'amène, en accélérant puis
  en freinant, **à sa position réelle**, qui n'est jamais modifiée. La plus petite vitesse est 5 km/h (`commun/weather.ts:64`) : si la vraie abeille
  n'a pas encore atteint la porte, celle de l'écran attend, en vol sur place, qu'elle y soit. Si l'écart dépasse 300 m (partie accélérée), le voile coupe.
- **Tous les autres départs : 3,4 s.** Pas d'étirement en journée : quai, porte, aspiration. Au réveil d'une nuit ou au café du matin, un étirement simple de
  1,2 s s'ajoute. Une étape sur six, le déséquilibre revient, sans les regards.

### 5.2 Quand elle joue

- **Depuis sa chaise, sans coupe** : la tasse à la main, elle la pose d'abord (0,5 s de plus, choix de l'agent), puis l'acte commence.
- **Juste après un départ accepté** : la carte se ferme (`pages/game.ts:65-70`), l'acte part. Le matin n'est plus un rendez-vous (conception des villages,
  5.7) : l'étirement complet est réservé au premier départ du jour, quand `state.coffee` était vrai avant l'envoi, ou quand elle dormait.
- **Jamais** au rechargement ni sur un autre écran : ils la montrent en vol. Un départ refusé ne joue rien.
- L'aspiration n'est pas une vitesse du jeu : le tableau de vol, caché pendant l'acte, n'affiche jamais ce nombre.

### 5.3 Ce que j'ai changé à la demande, et pourquoi (choix de l'agent)

| Ses mots | Ma version | Raison |
|---|---|---|
| « le matin » | À chaque départ ; l'étirement complet le matin seulement | Le lot 1 permet plusieurs départs par jour, à toute heure |
| « s'étire » | Trop, debout sur une chaise, puis elle vérifie qu'on ne l'a pas vue | Le regard gêné donne un caractère à une abeille au visage peint |
| « retrouve la loop » | La loop l'aspire | C'est le seul moment où l'hyperloop se comporte comme tel, et cela résout le raccord avec la position du serveur |

## 6. Animation 3 — Le jour du départ

### 6.1 Le déroulé

| Temps | Ce qu'on voit | Caméra | Pose et passage | Objets | Le joueur |
|---|---|---|---|---|---|
| 0,0–1,4 | Lyon, l'auberge, sous le ciel d'aujourd'hui. Sur la chaise, **un journal ouvert, et rien d'autre** : deux antennes dépassent en haut, deux pieds en bas | De face, `back` 6 | `read` (nouvelle) : assise, bras ouverts | Le journal, 1,5 m de haut : aussi grand qu'elle. La une est tournée vers nous | Passer |
| 1,4–2,4 | Une page tourne. Les antennes suivent les lignes, gauche, droite | Avance lentement | `read` : antennes balayées | La page se plie (vertex displacement) | Passer |
| 2,4–3,2 | **Les deux antennes se dressent d'un coup** | S'arrête | `read`, antennes à +0,5 rad | — | Passer |
| 3,2–4,4 | Le journal descend lentement. Deux yeux. Elle nous regarde. Le journal remonte | Fixe | `read`, bras baissés de 0,3 m puis relevés | On lit le titre : « Le jour du départ ! » | Passer |
| 4,4–5,2 | On entre dans la une | Avance jusqu'au papier (dolly) | — | Fondu vers la page, même titre, même place | Lire |
| Pages | Trois pages, puis le bon à remplir | Derrière, elle attend, immobile | `read` | Panneau de papier | Tourner, passer |
| Après le numéro, 3,6 s | Elle plie le journal en deux, en quatre, en huit, avec un sérieux total, le pose, et part **pour la gare… à huit mètres**. Elle s'arrête derrière la ligne miel | Large : l'auberge et la gare dans la même image | `read` → `hover` → `stand` sur le quai | Le journal rétrécit pli par pli | Passer |
| Attente | Sur le quai, droite, elle regarde l'horloge. Toutes les 6 s, une antenne bat | Fixe | `stand` | L'enseigne « Traboule-Miel, Quai A » | La carte s'ouvre |
| Première halte choisie | La porte, tirée du premier coup, et l'aspiration : la fin de l'animation 2 | Comme en 5.1 | — | — | Passer |

### 6.2 Le tutoriel : le journal, puis trois bulles

**Le modèle retenu** : le classique « une page par idée, puis un premier geste guidé ». Trois pages de journal avant de jouer, et **trois bulles** au premier
usage réel d'un écran.

| Forme | Retenue ? | Raison |
|---|---|---|
| Pages du journal | **Oui** | C'est son image ; lisible à 390 px ; se passe ; marche sans ruchée ni serveur |
| Bulles sur l'écran réel | **Oui, trois** | On apprend une carte en la touchant. Avant la naissance, il n'y a encore rien à montrer |
| Tutoriel joué pas à pas | Non | Une étape dure une heure réelle : on ne peut pas attendre qu'elle vole pour expliquer l'auberge |

Le journal est une étape `paper` ajoutée à `ui/birth.ts:26`, avant `new` : même panneau, même gestion du focus (`:33-39`). Chaque page a un `<h2>` qui prend
le focus, « 2 sur 4 », « Page suivante », « Page précédente » et « Passer ». Flèches gauche et droite au clavier. Les chiffres viennent de `commun/dosage.ts` :
un réglage change le texte tout seul.

**La Gazette de la Ruche**

| Clé | Français | English |
|---|---|---|
| `paper.name` | La Gazette de la Ruche | The Hive Gazette |
| `paper.price` | Une goutte de miel | One drop of honey |
| `paper.1.title` | Le jour du départ ! | Departure day! |
| `paper.1.text` | La ruche est pleine, et la lavande est à {km} km. Il faut bien que quelqu'un y aille. Aux dernières nouvelles, c'est toi. | The hive is full, and the lavender is {km} km away. Someone has to go. According to our sources, it is you. |
| `paper.1.weather` | Météo : la vraie. | Weather: the real one. |
| `paper.2.title` | De village en village | From village to village |
| `paper.2.text` | Chaque kilomètre coûte {point} point d'énergie. Choisis une halte à ta portée : elle y vole seule, en temps réel, même quand tu n'es pas là. On ne fait pas demi-tour. | Each kilometre costs {point} point of energy. Choose a halt within reach: she flies there alone, in real time, even when you are away. There is no turning back. |
| `paper.3.title` | À l'étape | At the halt |
| `paper.3.text` | L'auberge rend {rest} points par heure : une nuit, et la jauge est pleine. En attendant, sors explorer. Une minute dehors coûte {explore} point ; la lumière dorée montre la gare. | The inn gives back {rest} points an hour: one night, and the gauge is full. Meanwhile, go and explore. A minute outside costs {explore} point; the golden light shows the station. |
| `paper.3.rumour` | Rumeur. Des herbes qui bougent près des villages ? « C'est le vent », assure la gare. | Rumour. Grass moving near the villages? “It is the wind,” says the station. |
| `paper.4.title` | On demande une voyageuse | Traveller wanted |
| `paper.4.text` | Expérience : aucune. Bagage : un sac à dos. Se présenter à la gare. | Experience: none. Luggage: one backpack. Report to the station. |
| `paper.next`, `paper.back`, `paper.page` | Page suivante ; Page précédente ; Page {n} sur {count} | Next page; Previous page; Page {n} of {count} |
| `act.skip` | Passer | Skip |

- **Les combats** : la rumeur, et elle seule. Elle ne dit pas qu'ils existent, elle n'est pas fausse, et la gare a l'air de ne pas en être
  sûre. Au lot 3, cette clé devient une vraie consigne.
- **La page 4 est la naissance.** Le champ « Ton pseudo » et le bouton de `birth.new` deviennent un **bon à découper**, au bord en pointillés. « J'ai déjà un numéro
  secret » reste dessous. La règle ne change pas : c'est le pseudo de la ruchée que le serveur garde (`serveur/world.ts:139`), pas un prénom d'abeille.
- **Le numéro secret est un billet** : « Lyon → Valensole, aller simple », et le numéro sur le talon (vocabulaire 6.7). `writeNumber` (`birth.ts:17`) garde son texte
  d'avertissement et « Copier », sans humour : perdre ce numéro n'est pas drôle. « C'est noté » devient « En route ! » / “On my way!”.
- Si la page 3 est livrée avant l'exploration, retirer les deux phrases qui en parlent.

**Les trois bulles**, une fois par appareil, dans le bandeau de papier (`#news`, `style.css:285`), jamais par-dessus ce qu'elles montrent :

| Clé | Quand | Français | English |
|---|---|---|---|
| `hint.map` | Première carte ouverte au repos | Les villages pleins sont à ta portée. Touches-en un. | The filled villages are within reach. Tap one. |
| `hint.flight` | Premier vol | Elle vole seule. Tu peux fermer la page, elle ne t'en voudra pas. | She flies alone. You can close the page, she will not mind. |
| `hint.home` | Première exploration | Elle est à toi. La lumière dorée, c'est la gare. | She is yours. The golden light is the station. |

### 6.3 Les autres textes

| Clé | Français | English |
|---|---|---|
| `station.sign`, `station.platform`, `station.pull` | Gare ; Quai A ; Tirez | Station; Platform A; Pull |
| `moment.explore`, `moment.inn` | Explorer ; À l'auberge | Explore; To the inn |
| `act.exit.brake` / `.door` / `.out` | Elle s'arrête dans le tube. / Elle ouvre la porte. / Elle est dehors, sous {name}. | She stops in the tube. / She opens the door. / She is outside, below {name}. |
| `act.join.up` / `.in` / `.gone` | Elle s'étire et rejoint le quai. / Elle entre dans le tube. / Elle est repartie. | She stretches and flies to the platform. / She enters the tube. / She is on her way. |
| `act.paper` / `act.station` | Elle lit le journal. / Elle attend sur le quai. | She is reading the paper. / She is waiting on the platform. |
| `free.near.loading`, `free.near.edge` | Les environs se préparent… ; Ici s'arrête la carte. | The surroundings are getting ready…; The map ends here. |
| `free.home.far`, `free.home.higher`, `free.home.lower` | Gare {m} m ; {m} m plus haut ; {m} m plus bas | Station {m} m; {m} m higher; {m} m lower |
| `free.tired`, `free.spent`, `free.cut` | Elle fatigue : encore {count} minutes. ; Elle rentre se reposer. ; Pas de réseau : elle rentrera dans une minute. | She is getting tired: {count} minutes left. ; She goes home to rest. ; No network: she will go home in a minute. |
| `settings.paper` | Relire la Gazette | Read the Gazette again |

« Tirez » : la gare vouvoie, le jeu tutoie. C'est voulu.

### 6.4 Qui voit quoi

| Joueur | Ce qu'il voit |
|---|---|
| Nouveau | Tout |
| Il passe tout | « Passer » pendant la scène ouvre la page 1 ; « Passer » dans le journal mène au bon. Deux touchers, et il tape son pseudo |
| Il recharge avant de naître | S'il a fini ou passé le journal, directement le bon ; sinon la page 1, sans la scène |
| Il recharge après le numéro | L'auberge, à Lyon, jauge pleine. La gare et la porte joueront à son premier départ |
| Son appareil a déjà connu une ruchée | Le numéro secret d'abord, comme aujourd'hui (`birth.ts:94`), sans journal |
| Ruchée ouverte, en voyage | Rien ne s'impose. Les bulles viennent à leur moment ; « Relire la Gazette » est dans les paramètres |
| Une sœur vient de naître | La scène du journal seule, 4,4 s, avec le titre « À qui le tour ? » / “Who’s next?” (`paper.sister`), puis le quai. Pas de pages |
| Il fait nuit à Lyon | La même scène, à la lampe. Elle lit : elle ne dort pas pour son grand jour |

La première halte se choisit sur la carte du lot 1, qui s'ouvre **seule** quand elle atteint le quai. La fermer ramène la fiche et « L'Envol ». Rien n'est envoyé
au serveur avant « Partir vers… ».

### 6.5 Ce que j'ai changé à la demande, et pourquoi (choix de l'agent)

| Ses mots | Ma version | Raison |
|---|---|---|
| « On voit notre abeille qui prend un journal » | Le journal est déjà ouvert et la cache toute | Saisir un objet est un geste long et peu lisible. Une feuille à deux antennes fait sourire dès la première image |
| Journal, explication, « puis nom de l'abeille, code » | Une seule chose : le bon à remplir est la dernière page, le code est sur le billet | On ne quitte pas l'histoire pour un formulaire |
| « les combats » | Une rumeur | Ils n'existent pas encore : ne rien promettre |
| « elle se rend à la gare » | À huit mètres, avec solennité | Le voyage le plus court avant le plus long |
| « c'est parti » puis elle part | Elle attend sur le quai qu'on choisisse sa halte | Depuis le lot 1, il n'y a pas de départ sans destination |

## 7. Ce qu'il faut fabriquer

| Pièce | Où | Technique, à ajouter au lexique 7.1 |
|---|---|---|
| Poses `push`, `pull`, `stretch`, `read`, `stand` | `bee/poses.ts:94` ; `stand` existe (`:73`) mais n'est pas publiée | Interpolation de poses par quaternion slerp. Assise, le siège est à la hauteur de ses pieds (−0,78 m) : debout sur la chaise ne demande aucun décalage |
| Bute contre la vitre | `free/free.ts`, quand `back` commence | Pose additive de 0,4 s sur les antennes |
| Gare, quai, enseigne, horloge | `scene/station.ts` | InstancedMesh à couleur par exemplaire ; canvas texture |
| Porte | `scene/station.ts`, `scene/tunnel.ts` | Alpha masking dans le shader de la paroi ; rotation autour d'une charnière |
| Onde des anneaux, bouts effacés | `scene/tunnel.ts` | Emissive pulse ; alpha blending |
| Journal | `scene/paper.ts` | Deux plans de 8 × 6 facettes, vertex displacement pour la page, canvas texture pour la une |
| Colonne et anneau de la gare | `scene/station.ts`, d'après `find.ts` | Particle system sur la carte graphique ; screen-space constant size |
| Voile, flèche | DOM et CSS | — |

- Dessins originaux, faits par le code : aucune question de licence.
- Tout entre dans la scène visible au départ, comme `scene.ts:187-190`, pour que les shaders soient compilés avant la première image.
- **Le journal n'est tenu par aucun os** : il est placé devant son torse et ses mains vont à ses bords. À vérifier à l'image.
- Les tenues restent, sauf ce qu'elle a en main et la planche, cachés pendant un acte comme au repos (`bee.ts:46-49`). Un grand chapeau dépassera du journal : tant mieux.

**Le budget.** L'ensemble ajoute **6 000 triangles et 12 appels de dessin au plus** (visé, à compter par un test). Le décor n'a pas partout cette place : à
la position d'auberge d'aujourd'hui, un calcul de `outils/budget-tour.mjs` donne, vue habituelle, téléphone droit : 415 000 triangles et 101 appels à Lyon,
447 000 et 90 à Vienne, 220 000 et 120 à Villelaure, et **497 000 et 82 à Orange**, déjà au-dessus. Sur ordinateur, sept villages dépassent déjà
450 000. Règle construite : pendant tout acte et au repos, un seul carreau complet au lieu de trois, plus ceux à moins de 60 m sur un écran droit ; là où les autres pèsent plus de 285 000 triangles, et aux auberges de fortune, rien de
détaillé au-delà de 950 m ; les trois carreaux reviennent en vol (`LEAN`, `moteur/src/budget.ts`). Depuis le lot « villes », aucun village n'atteint ces 285 000 et le budget tient partout, tenue comprise. Un cadrage qui dépasse encore se change, pas le budget.

**Téléphone à 390 px.** À 5 m, l'écran droit ne montre que 2,7 m de large : c'est pourquoi la porte se filme de trois quarts dos, avec la plaque **au-dessus** d'elle, et
non de profil. La flèche passe sous les deux lignes de la barre. Le bon et le billet défilent si le clavier est ouvert.

## 8. L'ordre de construction

| Lot | Contenu | Se joue quand il est fini | Dépend de |
|---|---|---|---|
| **A. La gare** | `acts/`, la gare, la porte, l'auberge dehors, sorties et départs, `?page=animations` avec un bouton par version, Orange déplacé | On voit les animations 1 et 2 à la demande, puis dans le jeu, sans l'exploration | La page d'essai : rien. Le départ dans le jeu : tâche 7 du lot 1 |
| **B. Dehors** | Zone, barrières, plafond, flèche, retour, route et énergie, « Explorer » | On explore chaque village | A ; la règle d'énergie du lot 1 (faite) |
| **C. La Gazette** | Les pages, le bon, le billet, les bulles | On découvre le jeu par le journal, sur le fond d'aujourd'hui | Tâche 8 du lot 1, qui touche `birth.ts` |
| **D. Le grand jour** | Le journal en 3D, le pliage, la marche vers la gare, la sœur | L'ouverture complète | A et C |

- **En premier : A, et d'abord la page d'essai.** C'est ce qu'OshOEz peut ouvrir demain matin même si le reste n'est pas prêt : une vraie arrivée demande sinon une
  heure de vol.
- **En parallèle** : la partie serveur et les fonctions pures de B, et tout C, ne touchent aucun fichier de A. `pages/game.ts` est le seul point de rencontre : une
  personne à la fois.
- **Si la nuit est courte** : A et C. B vient ensuite, D en dernier. Sans B, l'arrivée finit à l'auberge et « Explorer » ne paraît pas.
- **À attendre** : la fin des tâches 7 et 8 du lot 1 avant de modifier `game.ts`, `moment.ts`, `birth.ts` et `capture.mjs`.

**La page d'essai** : trois villages (Lyon, Sarras au ras de l'eau, Mirabeau à 110 m), jour ou nuit, version longue, courte ou calme. Réutilise le modèle de
`pages/plateau.ts`.

### Ce qui se vérifie par un test

- `stagedAt` : chaque acte est continu (moins de 0,4 m entre deux images à 60 i/s, aspiration à part), finit où le suivant commence, et passer mène au même endroit.
- Le choix de la version selon ce qui a été vu ; l'aspiration finit exactement à la position réelle, y compris à 5 km/h.
- `zoneAround` sur les seize vrais villages ; aucun à moins de 900 m du bord ; `null` si la zone est trop petite.
- `wayHome` : droit devant, derrière, au-dessus, passage du nord, seuils de 20 et 25 m.
- Le pilote : la butée est touchée, jamais franchie ; le plafond de Mirabeau laisse revenir à la gare ; le plateau est inchangé.
- L'énergie dehors : par minute, à zéro, au silence, au retour, au départ depuis dehors ; deux signes en désordre. La migration en version 3.
- Aucune requête ne contient une position ; toutes les clés existent en français et en anglais.
- Aucun village n'est dans un bâtiment : au moins 5,5 m de vide sous la gare. Ce test aurait trouvé Orange.

### Ce qui se vérifie à l'image

Un parcours `--parcours animations` dans `outils/capture.mjs`, sur téléphone et ordinateur, en Texture et en Poly :
1. la sortie à 2,4 ; 4,0 ; 4,8 ; 5,8 ; 7,0 et 9,4 s, en une planche ;
2. le retour à 1,2 ; 1,9 ; 2,6 ; 5,2 ; 5,8 et 6,6 s ;
3. le journal à 0,8 ; 2,8 et 3,8 s, les quatre pages, le billet, le quai ;
4. la gare aux seize villages, de près : rien ne la traverse ;
5. la flèche à 30 et 600 m, sous la gare de Mirabeau, puis la butée ; moins de mouvement ; de nuit.

Les parcours existants à adapter : `matin`, `soir`, `objet` et `plateau` attendent `.birth input` à l'ouverture (il faut passer le journal), et `auberge` change d'image.

## 9. Ce qui se heurte à une décision existante

1. **« Le chalet est posé là où elle s'arrête »** (règles, 5.8). Il passe à 8 m de là. L'arrivée reste au même `s`, aucune distance ne change.
2. **Le vol libre « n'est pas envoyé au serveur »** : toujours vrai pour les positions. Le serveur apprend seulement qu'elle est dehors.
3. **« Le matin »** : l'animation 2 joue à chaque départ, puisque le lot 1 a retiré le réveil imposé.
4. **Le demi-tour au bord** (villages, 5.5) devient une butée suivie d'un demi-tour, pour ses mots du 2026-12-28.
5. **« Choisir et confirmer lance le vol »** (villages, 5.3) : inchangé. L'acte habille un départ déjà fait.

## 10. Ce qui n'est pas vérifié

- **Rien n'a été vu.** Durées, cadrages, poses et angles sont des intentions chiffrées, à régler à l'image.
- Les gags : drôles sur le papier. Le premier à surveiller est la plaque « TIREZ » : si elle ne se lit pas à 390 px, le gag n'existe pas.
- Les vides sous les gares et la taille des zones viennent d'un calcul sur les carreaux publiés, avec Orange à 185 900. Le budget ne compte ni les objets nouveaux ni
  l'auberge déplacée.
- Le vol libre n'a jamais tourné sur des carreaux du couloir. Au-delà d'un carreau absent, l'image montre le relief lointain, plus grossier : la couture n'a pas été regardée.
- La queue du tube et la porte dans un virage : Manosque est la gare la plus courbe.
- Un vrai téléphone, un vrai lecteur d'écran, WebGPU.
- La traduction anglaise n'a pas été relue par un anglophone.

## 11. Questions pour OshOEz (aucune ne bloque)

1. **Le gag de la porte** : à garder la première fois, plus souvent, ou jamais ? *Recommandé : la première fois, puis une étape sur six.*
2. ~~**À l'arrivée**, deux boutons ou les commandes tout de suite ?~~ **Répondu par OshOEz le 2026-12-29** : aucun bouton. Elle sort du tube, se pose sur le replat en haut de la tour, « et à partir de ce moment-là je
   peux me balader directement comme je veux ». Voir 4.2.
3. **La rumeur** sur les hautes herbes : la garder avant que les rencontres existent ? *Recommandé : oui, elle ne promet rien.*
4. **Le nom demandé** est aujourd'hui celui de la ruchée. Un prénom pour chaque abeille ? *Recommandé : plus tard ; il faudrait un champ de plus au serveur.*
