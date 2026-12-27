# Paramètres, mode Texture par défaut, sac à dos, boutons fixes, zoom — rapport

Branche `feat/reglages`, partie de `e7cea16` (= `origin/main`), tête `4db285f`. Consigne : `task-reglages-brief.md`.
**Le code des sept points est écrit et commité. Rien n'a encore été vu dans un navigateur** : le verrou des captures
n'est jamais venu. La mise en page et le zoom à l'image restent donc à vérifier. Il reste aussi la fusion du tronc et `docs/passation.md`.

## État à l'arrêt

### Fait et commité
1. `f4d9c3b` renomme les deux rendus « Texture » et « Poly » (code, textes, `?rendu=texture|poly`, `--rendu texture|poly|paires`).
2. `6f5b223` Texture par défaut, et le filet : si elle ne s'ouvre pas, le jeu rouvre une fois en Poly et le dit.
3. `7ba512d` panneau « Paramètres » (engrenage du tableau de vol et du panneau du vol libre) ; l'interrupteur quitte la page.
4. `72c419f` veille des images : propose Poly, ne bascule jamais seule.
5. `cd1adf9` Malle → Sac à dos, icône SVG.
6. `94a67ac` bouton de la vue et sac dans le même rectangle dans les deux vues ; `--page rangee` pour le contrôler.
7. `bca4a75` zoom : deux doigts, molette, touches `+` et `-` ; « Recentrer » défait rotation et zoom.
8. `4db285f` « En cours : » `--parcours reglages` (jamais lancé), captures ouvertes en Texture par l'adresse, `touch-action` sur les boutons.

Contrôles à l'arrêt :
- `npm test` : 589 tests, 589 passent (554 à `e7cea16`). Lancé en même temps que la dernière modification de `capture.mjs` et de `style.css`, que ces tests ne chargent pas dans un navigateur.
- `node outils/check.mjs` : vert, 1849 fichiers. `npm run build` : passe. `node --check outils/capture.mjs` : passe.
- `tsc --noEmit` : propre au commit 7, pas relancé depuis (le commit 8 ne touche pas de TypeScript).

### Où le travail s'arrête
- **Aucune capture n'a tourné.** Le code neuf d'`outils/capture.mjs` n'a que sa syntaxe de contrôlée : `rangee` (ligne 222), `reglages` (chercher `options.parcours === 'reglages'`), les pas injectés `globalThis.step`. S'attendre à des erreurs de script avant des erreurs du jeu.
- **Rectangles d'aujourd'hui : non mesurés**, ni avant ni après. Le tableau demandé par la consigne manque.
- **Budget aux bornes du zoom : non mesuré.** `FARTHEST = 9` (`moteur/src/camera.ts:28`) est une hypothèse. Le premier des trois comptages (`--pas 1000`, distance habituelle) n'avait rien rendu quand je l'ai arrêté.
- **Fusion non commencée** : `origin/main` est encore à `e7cea16` ; `feat/minicarte` (`93673d1`) n'y est pas.
- **`docs/passation.md` n'est à jour que pour les noms** (sac à dos, Texture, Poly).

### Suite, dans l'ordre
La branche n'est pas poussée : elle doit d'abord être transportée sur l'autre machine.
1. `npm ci && npm run build && npm test && node outils/check.mjs`.
2. Rectangles d'avant : bâtir `e7cea16` dans un second arbre, servir son `moteur/dist` (`vite preview --outDir … --port 5199`), puis, depuis `feat/reglages`,
   `node outils/capture.mjs --page rangee --url http://127.0.0.1:5199/`. Elle doit échouer : c'est la preuve que le contrôle voit l'écart.
3. Rectangles d'après : `node outils/capture.mjs --page rangee`. Corriger `moteur/src/style.css` (lignes 89 à 125, 226, 307) jusqu'au vert, et regarder les images `fabrique/bruts/captures/rangee-<taille>-<état>-<card|landscape>.png`. La rangée pendant la naissance n'est pas couverte : la regarder aussi.
4. Budget : `node outils/budget-tour.mjs --pas 1000`, puis avec `--recul 9`, puis `--recul 2.6`. Le budget est déjà dépassé dans des villes à la distance habituelle (passation : 713 102 triangles / 148 appels debout, 997 689 / 203 sur ordinateur) : la question est si 9 m **aggrave** ce pire cas. Si oui, baisser `FARTHEST` et corriger son commentaire.
5. `node outils/capture.mjs --parcours reglages` (tableau de vol et paysage à 360 px, Paramètres, sac, proposition, zoom, vol libre, filet), puis `--parcours soir --rendu texture`, `--parcours soir --rendu poly`, `--parcours vue`, `--parcours objet`. Regarder chaque image citée.
6. `git fetch origin && git merge origin/main` (« Reprend le tronc »), tout garder du tronc. Essai à blanc avec `feat/minicarte` : deux conflits, `moteur/src/style.css` et `moteur/src/ui/dom.fake.ts` (`ariaLabel` y serait en double). Ajouter `#minimap` à la liste `touch-action` (`style.css:39`). Vérifier qu'elle ne touche ni la rangée ni `#notice`. `--parcours reglages` essaie déjà molette et pincement sur `#minimap` s'il existe.
7. `docs/passation.md` : ligne 17 du tableau des lots, « Les deux vues et le tableau de vol » (l. 178 : ordre, engrenage), « Tourner autour d'elle » (l. 214 ; **« Sans zoom », l. 231, est devenu faux**), « Les modes Texture et Poly » (l. 677 : défaut, Paramètres, filet, veille), et ce qui n'est pas vérifié.
8. `npm test`, `node outils/check.mjs`, puis compléter ce rapport (rectangles, budget, images).

### Carte du code (`moteur/src/`)
| Partie | Où |
|---|---|
| Choix du rendu | `look.ts` : `visitLook` l. 10 (adresse), `isTexture` l. 11, `chooseLook` l. 15, `keepTexture` l. 21, `mayOfferPoly` l. 23, `fallBack` l. 25 (Poly pour la visite, rien de retenu) |
| Ouverture et filet | `opening.ts` : `PICTURES`/`PATIENCE` l. 5, `watchOpening` l. 8, `keepOpen` l. 23 ; `main.ts` l. 60 à 114. `renderer.compileAsync` avale les refus de shader et ne fait que les écrire : ils sont pris à la console de three |
| Mesure des images | `frames.ts` : seuils `WATCH` l. 10, `createFrameWatch` l. 14, sur `FrameTimes` de `bench.ts` ; appel dans `main.ts:92` ; avis dans `ui/notice.ts` |
| Paramètres | `ui/settings.ts:10`, posé par `ui/buttons.ts:29` et par `ui/free.ts` |
| Boutons des deux vues | `ui/buttons.ts` (sac l. 12 et 34, vue l. 36 à 38) ; `style.css` : `--row` l. 11, `nav` l. 89 à 109, avis l. 128 à 136, `#recentre` l. 123 et 204 |
| Distance de la caméra | `camera.ts` : `BACK` 5,2 m l. 22, `nearest` l. 27, `FARTHEST` l. 28, `createOrbit` l. 52, `follow` l. 80 ; `scene/scene.ts` : `AROUND` l. 178, distance retenue l. 277, `zoom` l. 353 |
| Gestes | `touch.ts` (écoute la toile seule : un geste né sur un bouton n'arrive pas) ; `free/free.ts:25` (deux doigts lâchent la direction) |

### Ce que la consigne demande de dire
- **Anciennes valeurs** : la clé `hyperbzz.realistic` est gardée. `1` → Texture ; `0` (bêta allumée puis éteinte) → **reste en Poly** ; rien → n'y a jamais touché → Texture.
- Les identifiants du code gardent `trunk`.
- « Sac à dos » et « Sac à dos de randonnée » se rencontrent dans le panneau du sac (titre et objet), et sur la carte de tampons.
- Le retour automatique de la vue défait aussi le zoom.
- L'avis sera forcé par `globalThis.step = 900` dans `--parcours reglages` (images espacées de 0,9 s par l'horloge simulée). Pas encore exercé dans un navigateur ; la règle l'est par `frames.test.ts`.

### Choix de l'agent
- Filet : 10 images à voir, 60 s de patience ; texte de l'avis de repli.
- Veille : en pause pendant le chargement des tuiles, remise à zéro en quittant le paysage ; la proposition se cache sur le tableau de vol.
- Rangée : sur écran étroit avec le plateau ouvert, Crédits et Plateau passent au-dessus. C'est un **écart à « une seule rangée »** ; la rangée du bas ne bouge pas. Rangée en bas à droite sur ordinateur, même en attente ; bouton de la vue toujours large comme « Tableau de vol ».
- Zoom : au plus près 1,5 / tan(champ/2) (environ 2,6 m debout, 3,5 m sur ordinateur, 4,8 m téléphone couché) ; au plus loin 9 m ; jamais sous 4,4 m quand elle se repose sur la terrasse (coin le plus loin à 4,37 m) ; ignoré dans le tunnel et sac ouvert ; pas de 1,15 par touche ; en vol libre, deux doigts lâchent la direction.

### Pièges
- Le verrou des captures est partagé : lancer en arrière-plan, jamais au premier plan (délai dépassé une fois).
- Ne pas rebâtir `moteur/dist` pendant une capture en attente : elle photographierait le nouveau code.
- Sans `?rendu=`, une machine lente reçoit la proposition de Poly : les captures forcent Texture, sauf `--parcours reglages`.
- Faux DOM des tests : affecter `innerHTML` ne vide pas les enfants.
- `--url` et `--parcours` sont incompatibles.

### Non vérifié
Un vrai téléphone (pincement, Safari, encoches) ; WebGPU en Texture ; les seuils de la veille sur de vrais appareils ; toute image ; le filet dans un navigateur ; le rejeu identique au direct dans les deux rendus ; le budget aux bornes du zoom.

### Fichiers non suivis
Rien de long à refaire. `fabrique/bruts/tmp/` (ignoré) contient des scripts, journaux et images de travail, dont ceux d'une tâche précédente dans le même arbre, et `dist-avant/`, le jeu bâti à `e7cea16` (3,3 Mo, refait par l'étape 2). Rien n'est à emporter. Aucun code n'a été jeté.

### Temps mesurés ici (4 cœurs, 7 Go, sans carte graphique, partagée avec quatre agents ; charge 9 à 12 à la fin)
| Travail | Durée |
|---|---|
| `npm ci` | non mesuré (déjà installé) |
| `npm run build` | 1,5 s (Vite 0,75 s) |
| `npm test`, 589 tests, à l'arrêt, en même temps que `check.mjs` | 2 min 50 s |
| `npm test` à `e7cea16`, 554 tests | non isolé : plus de 2 min avec le build |
| `node outils/check.mjs`, en même temps que `npm test` | 4 min 08 s (dont 4 min 03 s de calcul) |
| `node outils/budget-tour.mjs --a 4 --pas 500` | moins de 11 s |
| `node outils/budget-tour.mjs --pas 1000` | non mesuré : arrêté après environ 2 min 30 s, sans résultat |
| Captures | non mesuré : aucune n'a démarré, 3 lancements de `--page rangee` |
| Attente du verrou | 1 min 50 s, puis arrêt au délai ; plus de 7 min au dernier essai, sans l'obtenir |
