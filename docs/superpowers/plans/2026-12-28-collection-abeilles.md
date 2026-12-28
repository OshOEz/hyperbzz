# La collection d'abeilles : plan d'ensemble

**But :** passer d'une abeille qui fait Lyon → Valensole à une collection de 35 abeilles venues de toute la France, lancée d'un coup quand tout est prêt.

**Conception :** [2026-12-28-collection-abeilles-design.md](../specs/2026-12-28-collection-abeilles-design.md), validée par OshOEz le 2026-12-28.

**Ce plan :** accepté par OshOEz le 2026-12-28. La couche 1 se construira par sous-agents, un par tâche, chacun relu par un agent neuf.

**Rien ne se construit avant la section 1.** Ce document dit l'ordre, ce que chaque couche livre à la suivante, et à quoi on voit qu'elle est finie.

## 0. Comment ce plan est fait

- **La couche 1 est détaillée** tâche par tâche : [collection-couche-1-joueur.md](2026-12-28-collection-couche-1-joueur.md). Ses règles ne dépendent d'aucune maquette.
- **Les couches 2 à 7 ont ici leurs tâches, leurs entrées et leurs sorties**, pas encore leurs essais ligne à ligne. Leur plan détaillé s'écrit au début de chacune : l'écrire aujourd'hui, ce serait deviner des maquettes qu'OshOEz n'a pas choisies et des mesures qui n'existent pas (choix de l'agent).
- Une tâche = un sous-agent ou un ticket Escouade, puis une relecture par un agent neuf.
- **◆ marque ce qui attend OshOEz.** Les onze rendez-vous qui bloquent la suite sont en section 11.

```text
 Prérequis ─► 1 Le joueur ─► 2 Les écrans ─┐
                    │                      ├─► 4 Les cartes ◆ partie jouée ─► 7 Le lancement ◆
                    └──────► 3 Les routes ─┘             ▲                         ▲
 En parallèle dès maintenant : cartographie ─► 6 Les villes ───────────────────────┤
 En parallèle après la couche 1 :              5 Le contenu ───────────────────────┘
```

## 1. Avant de commencer

| Ce qui doit être vrai | Où ça en est le 2026-12-28 |
|---|---|
| Villages, lot 1 : jouer de halte en halte | Dans `dev` (PR #45), pas en production ; pas encore joué par OshOEz ◆ |
| Le village sous la gare (V1 à V5), avec ses deux ou trois habitantes | `feat/village-suite`, en cours ; l'abeille à qui l'on parle est l'une d'elles |
| Villages, lot 2 : le vol libre au village et les coffres | Pas commencé |
| La production tourne sur PostgreSQL, la reprise de SQLite est faite | OshOEz ne sait pas (2026-12-28) : à vérifier avec lui avant la couche 1 ◆ ; la couche 1 retire `serveur/importer.ts` |
| La mer à 0 m et les nœuds du réseau | Dans `dev` |

**Le lot 2 peut finir après le début de la couche 1**, pas après la couche 4, qui met des cartes dans les coffres.

**La branche :** `feat/collection`, tirée de `dev` ce jour-là. `dev` y est fusionnée au moins une fois par semaine. Elle ne rejoint `dev` qu'à la couche 7. Les routes, les villages et les modèles 3D, eux, vont dans `dev` au fil de l'eau.

## 2. Les recherches, prêtes à lancer

Chaque ligne est une mission pour un agent. Il écrit `docs/explorations/<nom>.md` : la réponse d'abord, puis ce qui est mesuré, puis ce qui ne l'est pas. Aucun code du jeu.

| Mission | La question exacte | Finie quand | Avant |
|---|---|---|---|
| **R1** `c1-passeport.md` | Une page d'essai, ouverte par OshOEz ◆ sur son iPhone et sur un Android : lire un QR à la caméra (`getUserMedia` et `jsqr`), lire une image importée, dessiner le QR (`uqr`), enregistrer l'image, la partager (`navigator.share` avec un fichier). Et la même image passée par une messagerie, puis relue | Un tableau essai × téléphone. Si `navigator.share` refuse un fichier, la solution de repli est écrite. Poids des deux bibliothèques | Couche 2 |
| **R2** `c2-saut.md` | Sur la page d'aujourd'hui, combien de temps entre « autre abeille, 200 km plus loin » et une image complète, réseau bridé à 10 Mbit/s ? Qu'est-ce qui reste en mémoire (`stream.ts`) ? | Médiane et pire cas sur 10 sauts ; un avis : fondu, tunnel fermé, ou carte pendant l'attente | Couche 2 |
| **R9** `c2-rucher.md` | Cinq abeilles habillées au plateau : triangles et appels, avec `outils/budget-plateau.mjs` | Les chiffres face à 450 000 triangles et 150 appels ; sinon, combien d'abeilles tiennent | Couche 2 |
| **R3** `c3-jonctions.md` | À Manosque, Sisteron, Avignon et Lyon : de combien diffèrent l'altitude et le cap de deux lignes au même nœud ? Un raccord de 500 m suffit-il à tenir la hauteur de sécurité ? | Un tableau par nœud, et la règle de raccord avec ses nombres | Couche 3 |
| **R4** `c3-meteo.md` | 35 trajets, 5 abeilles par joueur, 1 000 joueurs : combien d'appels par jour si l'on charge jusqu'à la prochaine halte et non jusqu'à Valensole ? Que coûte l'offre payante d'Open-Meteo, avec sa source ? | Le nombre d'appels face aux 10 000 permis ; la distance d'avance à garder | Couche 3 |
| **R7** `c6-poids.md` | Où ranger 1,3 à 1,6 Go de carreaux : dépôt, Git LFS, paquet attaché à une version, stockage objet ? | Pour chacun : coût par mois, limite du service, ce que devient `git clone`, et une recommandation ◆ | Couche 6, **le plus tôt possible** : la cartographie s'en rapproche chaque semaine |
| **R5** `c5-allures.md` | Une seule abeille 3D, 36 allures : quelles teintes et quelles rayures se distinguent à la taille de l'écran, daltonisme compris, sans texture de plus ? | Une planche de 36 vignettes, montrée à OshOEz ◆ | Couche 5 |
| **R6** `c5-objets.md` | Les 33 objets fétiches : pour les 16 « risqués » par le code, un essai chacun, ou le passage à Meshy avec son coût | Par objet : code ou Meshy, triangles, image | Couche 5 |
| **R8** `c5-noms.md` | Les 36 noms, métiers et phrases : marque, personne réelle connue sous ce couple nom-métier-ville, cliché blessant ? | Une ligne par abeille : bon, ou à changer avec une proposition | Couche 5 |

**R3, R7 et R8 sont faites (2026-12-28) :**

- **[R3, les raccords](../../explorations/c3-jonctions.md)** : pas de longueur fixe. On remonte la ligne la plus basse à 15 % de pente, on ne descend jamais l'autre ; virage de 60° au plus au nœud. Les tracés doivent donc arriver dans le bon sens : [consigne pour la cartographie](2026-12-28-caps-aux-noeuds.md). À remesurer dès que de vraies lignes arrivent.
- **[R7, le poids](../../explorations/c6-poids.md)** : rester dans git ◆. Toute la France y ferait 0,5 Go (1,7 Go décompressée). Seuil pour changer : 1 Go, contre 0,07 aujourd'hui.
- **[R8, les noms](../../explorations/c5-noms.md)** : 22 abeilles bonnes, 14 à changer ◆ (12 prénoms, 2 phrases).

## 3. Couche 1 : le joueur

Plan détaillé à part, neuf tâches. **Livre aux suivantes** : `Player`, `Scene`, `Gift`, `Badge`, `Town` (`commun/`), les routes `/api/player` et `/api/bees/N/…`. **Finie quand** les règles passent en essais, que le jeu d'aujourd'hui tourne dessus, et qu'une copie de la production s'est convertie ◆.

## 4. Couche 2 : les écrans

Tout se dessine avec de fausses données (`moteur/src/ui/player.fake.ts`, un `Player` par cas), sans attendre les couches 3 et 5.

| Tâche | Fichiers | Livre | Finie quand |
|---|---|---|---|
| 2.1 Les maquettes | une page privée | Dix écrans au téléphone et en grand, dans l'habillage « carte de voyage » ; 13 badges, trois propositions de style | ◆ OshOEz a choisi. **Rien d'autre ne commence avant** |
| 2.2 La naissance | `ui/birth.ts`, `ui/place.ts` | Pseudo, « Me localiser », la ville proposée avec sa durée, « Choisir moi-même » | Position refusée, lente (10 s), hors de France : la liste s'ouvre. Aucune requête ne contient de coordonnées |
| 2.3 La bande des portraits | `ui/portraits.ts`, `pages/game.ts` | Passer d'une abeille à l'autre, voir qui attend, la place libre | Un vrai bouton par abeille ; le saut fait ce que R2 recommande |
| 2.4 Le dialogue | `ui/talk.ts`, `ui/moment.ts` | L'habitante qui fait signe, la bulle « ! », le bouton « Parler », le texte et ses deux réponses | On comprend sans explication qu'on peut lui parler ◆ ; rejouer donne les mêmes mots (rang et étape choisissent la phrase) |
| 2.5 Les scènes | `ui/scenes.ts` | L'arrivée tamponnée, « NIVEAU SUPÉRIEUR ! », la roulette, dans l'ordre du serveur, une à la fois | Un toucher passe la roulette ; sans animation si le système le demande ; le résultat est dit en texte |
| 2.6 L'album et la carte d'identité | `ui/album.ts`, `ui/identity.ts` | 36 cases, cinq états, plus « Bientôt, par la mer » pour Ajaccio ; faire partir depuis la carte | Les états se distinguent sans la couleur |
| 2.7 Le profil et les badges | `ui/profile.ts`, `ui/badges.ts` | Niveau, reste à faire, totaux, badges | Une capture d'écran du profil ne contient aucune clé |
| 2.8 Le passeport | `ui/passport.ts`, `ui/scan.ts` | L'image, « Enregistrer », « Partager », « Scanner », « Importer une image » | La clé est après `#`, effacée de l'adresse dès sa lecture ; ouvrir une autre collection demande un oui ; essayé sur les deux téléphones de R1 ◆ |
| 2.9 Le Sac | `ui/trunk.ts` | Tenue par abeille, « Porté par Josette », l'avertissement, le sac vide | Prendre un objet à une autre demande un oui |
| 2.10 Les deux langues et les parcours | `traductions/`, `outils/capture.mjs` | Un parcours par écran, au téléphone et en grand, en français et en anglais | `check.mjs` et tous les parcours verts ; clavier et lecteur d'écran parcourus |

**Dépendances nouvelles, à confirmer par R1 :** `jsqr` 1.4.0 (Apache 2.0) et `uqr` 0.1.3 (MIT), chargées seulement à l'ouverture du passeport.

## 5. Couche 3 : les routes

**Principe :** un trajet est la suite des morceaux de lignes d'une ville à Valensole, vus comme une seule `Line`. Aucun tronçon ne sert dans les deux sens (vérifié sur les 59 utiles) : on ne retourne jamais une ligne.

| Tâche | Fichiers | Livre | Finie quand |
|---|---|---|---|
| 3.1 Les trajets | `referentiel/trajets.json` | `{ "id": "marseille", "version": 1, "parts": [{ "line": "marseille-manosque", "from": 0, "to": 73400 }, { "line": "lyon-valensole", "from": 301600, "to": null }] }` | Un essai : chaque ville ouverte a un trajet qui finit à Valensole |
| 3.2 L'assemblage | `commun/journey.ts` | `joinLines(parts: Part[]): { line: Line; places: Place[]; spots: Spot[]; villages: Village[] }`, pur, avec la règle de R3 (section 1 de `c3-jonctions.md`) | Au raccord : altitude et cap continus, jamais sous la hauteur de sécurité ; une ligne seule rendue telle quelle |
| 3.3 Le serveur | `serveur/world.ts`, `main.ts`, `store.ts` | `createWorld` reçoit `journeys: Map<string, Journey[]>` (toutes les versions encore volées) au lieu de `line` ; `bee.lineVersion` désigne la version de son trajet | Deux abeilles sur deux trajets ; une version retirée tant qu'une abeille y vole : refus de démarrer, comme aujourd'hui |
| 3.4 La météo | `serveur/weather.ts`, `world.ts` | Charger jusqu'à la prochaine halte et l'avance de R4, pas jusqu'à Valensole | Le nombre d'appels d'une journée simulée à 1 000 joueurs tient dans R4 |
| 3.5 La page | `pages/game.ts`, `stream.ts`, `scene/scene.ts` | Le décor suit l'abeille à l'écran ; plus aucun chemin `lyon-valensole` en dur. Trois pièges : `scene/blocked.ts` compte ses mètres le long de cette ligne, `scene.ts` lit `carreaux.json` dans le dossier `line.id`, et `plateau.json` n'existe que dans son dossier alors que trois autres lignes arrivent à Valensole | 20 sauts de suite : la mémoire revient à son niveau |
| 3.6 La carte | `ui/map.ts` | Toutes ses abeilles, le trajet de chacune, celle qu'on regarde en avant | Lisible avec cinq abeilles au téléphone |
| 3.7 Le panneau | `serveur/admin.ts`, `pages/bees.ts`, `ground.ts` | Toutes les abeilles, par ligne ; les villes ouvertes | Les compteurs et les listes disent la même chose |
| 3.8 Le poids en production | `serveur/static.ts`, `Dockerfile` | Une limite à la réserve de carreaux gardée en mémoire (jusqu'à 0,46 Go sinon) ; `carreaux/` et `lointain/` dans une couche d'image à part | La mémoire plafonne quand on demande tous les carreaux ; changer un texte ne renvoie plus les carreaux |

**Villes d'essai :** Lyon, plus les premières de la section 8. **Finie quand** une abeille de Marseille rejoint la ligne à Manosque pendant qu'une autre vole depuis Lyon.

## 6. Couche 4 : la boucle

| Tâche | Livre | Finie quand |
|---|---|---|
| 4.1 La réunion | Les écrans de la couche 2 sur les vraies réponses ; `player.fake.ts` ne sert plus qu'aux essais | Du pseudo à la deuxième arrivée, sans fausse donnée |
| 4.2 Les coffres | Une rare dans un coffre sur quarante : `CHEST_RARE = 1 / 40` dans `dosage.ts`, tirée là où le lot 2 ouvre un coffre, `source: 'chest'` | L'essai du lot 2 la connaît |
| 4.3 Le petit Rucher | Cinq abeilles arrivées au plateau, dans leur tenue, tirées à chaque visite | Dans le budget de R9 ; avec une seule arrivée, elle est seule et ce n'est pas triste |
| 4.4 L'essai accéléré | `HYPERBZZ_SPEED` et un réglage d'essai qui ouvre des villes de plus, refusé en production comme les autres | Un album de sept villes se remplit en une heure |
| 4.5 La partie jouée ◆ | OshOEz joue. Les réglages changent dans `dosage.ts` seulement | **Il dit que c'est amusant.** Sinon, on corrige ici, avant d'écrire le reste |

## 7. Couche 5 : le contenu

Peut commencer dès la fin de la couche 1. Va dans `dev` au fil de l'eau.

| Tâche | Quantité | Méthode | Finie quand |
|---|---|---|---|
| 5.1 Les objets fétiches | 33, dont 12 par Meshy (240 à 276 crédits) et 21 par le code | D'après R6, par lots de cinq, dans l'atelier d'`explorations/e6-atelier/` | Une planche par objet, porté ; budget tenu |
| 5.2 Le butin | 25 par Meshy (500 à 575 crédits) | Tous « faciles » au catalogue : `acorn-hat alpine-bell aviator-cap belt-bag boombox boxing-gloves caving-helmet chef-hat croissant cuddly-bear earflap-hat espadrilles foam-hand mail-satchel mushroom-hat plush-slippers pumpkin-hat rocket-boots rubber-duck-hat skep-pack ski-boots snail-shell starry-hat travel-camera vr-headset` | `lootOf` rend 48 |
| 5.3 Les allures | 36 | D'après R5 | ◆ La planche est choisie |
| 5.4 Les personnages | 36 métiers et phrases ; nom et métier corrigés par R8 | Clés `bee.<ville>.job`, `bee.<ville>.about` ; `town.<ville>` pour les noms de villes en anglais | Une planche par abeille ◆ |
| 5.5 Les dialogues | 5 saluts, 20 raisons, 8 transitions, 36 amies, 36 réponses, 30 bêtises : 135 par langue | Écrits dans le ton validé ; l'anglais est écrit, pas traduit | Tirage de 200 dialogues au hasard relu : aucun ne se contredit |
| 5.6 Les badges | 5 niveaux et 8 familles | Le style choisi en 2.1 | Lisibles à 32 pixels |

**Solde Meshy :** 740 à 851 crédits en tout, pour 1 594 au dernier relevé (2026-12-26). Le vérifier avant le premier lot ◆ : Meshy est à rebrancher.

## 8. Couche 6 : les villes

**4 223 km estimés à tracer**, sur 50 tronçons, un tiers de plus environ une fois tracés. C'est la couche la plus longue ; elle a commencé avec la cartographie.

**L'ordre, accepté par OshOEz le 2026-12-28 : toujours la ville la plus proche du réseau déjà fait.** Il ouvre une ville nouvelle à chaque pas, et **sept villes avec 288 km** : assez pour la partie jouée de la couche 4.

| Rang | Villes, dans l'ordre | Km à tracer |
|---|---|---|
| 1 à 7 | Lyon (faite), Nîmes, Saint-Étienne, Aix-en-Provence, Marseille, Montpellier, Toulon | 288 |
| 8 à 14 | Clermont-Ferrand, Nice, Perpignan, Toulouse, Limoges, Grenoble, Annecy | 918 |
| 15 à 21 | Dijon, Besançon, Mulhouse, Strasbourg, Nancy, Metz, Paris | 952 |
| 22 à 28 | Rouen, Le Havre, Amiens, Lille, Reims, Bordeaux, Orléans | 1 180 |
| 29 à 35 | Tours, Le Mans, Angers, Nantes, Rennes, Caen, Brest | 885 |

- **La file de cartographie appartient à un autre chantier** (`docs/carto/file.md`, sur `reprise-carto`). La consigne qui la change est [2026-12-28-ordre-des-routes.md](2026-12-28-ordre-des-routes.md) : les douze routes déjà commencées se finissent, puis 28 routes dans cet ordre. OshOEz l'a transmise le 2026-12-28.
- **La route 2 (Sens → Lyon) est la plus attendue** : Paris, Rouen, Amiens, Lille, Le Havre, Reims, Dijon et tout l'est en dépendent. Elle est réservée à l'autre machine, et aucune branche n'existait le 2026-12-28 ◆.
- **Après le lancement**, aucune des 35 villes n'en a besoin : Dieppe → Rouen, Poitiers → Tours, La Rochelle → Bordeaux, Bayonne → Pau → Toulouse, et la Corse. Gap → Sisteron est dans le même cas, mais déjà en fabrication : elle se finit.

**Une ville est ouverte quand**, dans l'ordre :

1. ses tronçons sont tracés, fabriqués et relus (la méthode de `docs/carto/`) ;
2. ses villages sont posés, un tous les 15 à 25 km, avec leur nom ◆ et leur sorte (`outils/villages.mjs`) ;
3. son trajet est dans `trajets.json`, et l'essai du raccord passe ;
4. le budget de rendu tient sur tout le trajet ;
5. une abeille l'a volée d'un bout à l'autre en accéléré, sans erreur au journal, et `open` passe à `true`.

**Les villages :** près de 300 noms. Proposés par route, une page à cocher par route, pas 300 d'un coup.

## 9. Couche 7 : le lancement

| Tâche | Finie quand |
|---|---|
| 7.1 `feat/collection` rejoint `dev`, par une PR relue en entier | `check.mjs` et tous les parcours verts sur `dev` |
| 7.2 La répétition sur une copie de la production, avec sauvegarde | La section d'`exploitation.md` écrite en couche 1 est suivie à la lettre |
| 7.3 L'essai sur téléphones ◆ | Un iPhone et un Android, une vraie journée, cinq abeilles |
| 7.4 Dire aux joueurs : la collection arrive, leurs abeilles et leurs objets restent, **recharger la page** | Le texte est prêt dans les deux langues ◆ |
| 7.5 Les documents : règles, orientations, passation, README | Plus une phrase ne dit « une seule abeille à la fois » |
| 7.6 `dev` → `main`, en merge commit | **Seulement sur demande d'OshOEz** ◆ |

## 10. Ce qui peut mal tourner

| Risque | Signe | Parade |
|---|---|---|
| On ne s'amuse pas, et on l'apprend tard : c'est le défaut de l'ordre choisi | La partie de 4.5 | Aucun texte ni dessin de la couche 5 au-delà des sept premières villes avant 4.5 |
| Les routes prennent beaucoup plus de temps que le code | Moins d'une ville ouverte par semaine | Le dire à OshOEz avec les chiffres : lancer à 20 reste possible, `open` suffit |
| `feat/collection` s'éloigne de `dev` | Une fusion hebdomadaire qui prend plus d'une demi-journée | Fusionner plus souvent ; faire entrer d'abord ce qui est neutre |
| La météo dépasse le gratuit | R4 | Charger moins loin, puis l'offre payante ◆ |
| Le dépôt devient trop lourd | `gh repo view --json diskUsage` approche 1 000 000 | Passer aux archives attachées à une version, sans réécrire l'historique (R7) |

## 11. Ce qui attend OshOEz, dans l'ordre

1. Jouer le lot 1 des villages, qui est dans `dev`.
2. Confirmer que la production est passée sur PostgreSQL.
3. Quelle machine fait la route 2 (Sens → Lyon).
4. Les 14 abeilles à changer (R8), et laisser les carreaux dans git (R7).
5. Une copie de la base de production (couche 1).
6. L'essai du passeport sur ses téléphones (R1).
7. Les maquettes et le style des badges (2.1).
8. Rebrancher Meshy, puis les planches des abeilles (couche 5).
9. Les noms des villages, route par route (couche 6).
10. La partie jouée (4.5).
11. Le oui du lancement (7.6).

## 12. Ce que ce plan ne sait pas

- Les kilomètres des routes non tracées sont estimés, et avec eux le poids et le nombre de villages.
- La forme du lot 2 des villages (les coffres) n'est pas écrite : 4.2 s'y adaptera.
- Aucune durée n'est donnée : aucune ne serait mesurée. La première vraie mesure sera le temps des six premières routes.
