# Couche 2 de la collection : les écrans

**But :** tout ce que la couche 1 calcule se voit et se touche : naître dans sa ville, passer d'une abeille à l'autre, parler, monter de niveau, ouvrir l'album, garder son passeport.

**Conception :** [2026-12-28-collection-abeilles-design.md](../specs/2026-12-28-collection-abeilles-design.md), sections 5.2 à 7. **Ensemble :** [2026-12-28-collection-abeilles.md](2026-12-28-collection-abeilles.md), section 4.

## Ce qui change par rapport au plan d'ensemble

- **Trois lots au lieu de dix tâches**, un constructeur et une relecture chacun. OshOEz, le 2026-12-28 : enchaîner sans s'arrêter, sans vérifications longues ni inutiles, avec des consignes bien cadrées.
- **Pas de maquettes avant** (choix de l'agent, d'après cette demande) : les écrans suivent la carte de voyage déjà choisie par OshOEz, et il corrige dans le jeu. Le style des badges est donc un choix de l'agent : cachet de la poste, encres à plat, forme d'alvéole.
- **R1, R2 et R9 ne bloquent plus.** Le passeport marche sans partage ni caméra quand le téléphone les refuse ; le saut d'une abeille à l'autre est un fondu. L'essai sur de vrais téléphones reste à faire, par OshOEz.
- **Aucune fausse donnée dans le jeu** : les écrans lisent `Player`. Les essais se donnent le leur.

## Règles des trois lots

- L'habillage est celui des écrans en place : `createSheet`, `adder`, `postmark`, les variables de `style.css`. Pas de bibliothèque, sauf `jsqr` 1.4.0 et `uqr` 0.1.3, chargées à l'ouverture du passeport seulement.
- Un écran = un fichier dans `moteur/src/ui/` et son essai. `pages/game.ts` ne fait que brancher.
- Chaque chose qui se touche est un vrai bouton nommé ; chaque résultat animé est dit en texte ; `prefers-reduced-motion` arrête les animations ; un état ne se lit jamais à la seule couleur.
- Tout texte est dans `fr.json` et `en.json`, dans le ton de la section 7. L'anglais est écrit, pas traduit mot à mot.
- **Contrôles, une fois chacun, à la fin du lot :** `node outils/check.mjs`, et les seuls parcours de `capture.mjs` que le lot touche ou ajoute. Pendant le travail : les essais des fichiers touchés. Rien d'autre.

## Lot 1 : voir ses abeilles, parler, gagner

**Le serveur d'abord, cinq retouches demandées par la relecture de la couche 1 :**

1. `Told` : `level` et `wheel` portent `sister` et `stage`. Le journal d'une abeille (`GET /api/bees/N/log`) rend aussi ses gains, lus dans les scènes et les conversations ; la feuille d'étape écrite à l'atterrissage ne change pas.
2. `Brief.canLeave: boolean` : au repos, une halte est à portée maintenant. Même règle que `stopsFrom`, pas une copie.
3. La migration date la première carte du premier événement de la ruchée, sinon de `woken_at`, sinon de `t`.
4. Un objet réservé à une abeille en voyage répond `reserved`, plus `not-owned`, avec sa phrase dans les deux langues.
5. Les départs se comptent par ruchée et non par réseau, et seulement quand une abeille part.

**Puis les écrans :**

| Fichier | Ce que voit le joueur |
|---|---|
| `ui/portraits.ts` | Une bande en haut : un bouton par abeille en voyage, « ! » sur celle qui attend (`talk` ou `canLeave`), les places libres. Toucher passe à elle, par un fondu. `player` se relit au retour sur la page et après chaque geste |
| `ui/talk.ts` | À l'auberge, quand `talk` vaut `waits` : une bulle « ! » et le bouton du moment « Parler ». Le dialogue combine salut, raison, transition et amie ; deux réponses, qui mènent toutes deux à la carte. Rang et étape choisissent les phrases : rejouer redit la même chose |
| `ui/scenes.ts` | Les scènes de `player.scenes`, dans l'ordre, une à la fois : l'arrivée tamponnée, « NIVEAU SUPÉRIEUR ! », la roulette. Toucher la passe. Chacune est marquée vue quand elle se ferme |

**Textes du lot :** les 5 saluts, 5 raisons, 3 transitions, 5 bêtises, une phrase d'amie commune à toutes les villes, le premier dialogue avec son explication, et les noms des niveaux. Le reste des 135 est en couche 5.

**Finie quand** une ruchée à deux abeilles passe de l'une à l'autre, parle, reçoit une carte, et qu'une arrivée joue ses scènes une seule fois.

## Lot 2 : naître et garder sa collection

| Fichier | Ce que voit le joueur |
|---|---|
| `ui/place.ts` | « Me localiser », la ville ouverte la plus proche, « Choisir moi-même ». Position refusée, lente (10 s) ou hors de France : la liste s'ouvre. La position reste dans le téléphone : aucune requête, aucun journal ne la contient |
| `ui/birth.ts` | Pseudo, ville, première carte, puis le passeport |
| `ui/passport.ts` | L'image : pseudo, niveau, numéro, QR code, « Garde-la pour toi. Qui l'a peut prendre ta collection. » « Enregistrer l'image » ; « Partager », qui demande un oui et n'apparaît que si le téléphone sait partager un fichier |
| `ui/scan.ts` | Rouvrir : caméra, image importée, ou 16 chiffres. Ce qui n'est pas un passeport du jeu le dit |
| `main.ts` | Un lien `#` ouvre la collection et la clé s'efface de l'adresse aussitôt lue. S'il y a déjà une autre collection, son passeport est montré et un oui demandé, par l'écran `kept` d'aujourd'hui |

La durée du voyage par ville attend les trajets de la couche 3 : elle ne s'affiche pas avant.

**Finie quand** une image produite par la page, importée dans un navigateur neuf, rouvre la même collection.

## Lot 3 : l'album, le profil, le Sac

| Fichier | Ce que voit le joueur |
|---|---|
| `ui/album.ts` | 36 cases, les 20 puis les rares, cinq états, « Bientôt, par la mer » pour Ajaccio |
| `ui/identity.ts` | Une abeille : nom, ville, métier et phrase s'ils sont écrits, son objet, ses voyages. « Faire partir », ou la raison si c'est refusé |
| `ui/profile.ts` | Niveau, ce qui manque pour le suivant (la barre s'arrête à 100 % : « au prochain village »), totaux, badges, puis « Album » et « Mon passeport ». Aucune clé n'y paraît |
| `ui/badges.ts` | 5 niveaux et 8 familles à trois rangs, dessinés par le code, lisibles à 32 pixels, le rang écrit en toutes lettres |
| `ui/trunk.ts` | La tenue de l'abeille à l'écran, « Porté par Mélissa », un oui avant de prendre l'objet d'une autre, un mot quand le Sac est vide |

**Finie quand** on part d'une case de l'album et que l'abeille apparaît dans la bande des portraits.

## La fin de la couche

Une relecture de la couche entière, limitée aux coutures entre les trois lots, à la clé du compte et aux textes. Puis la PR vers `feat/collection`, fusionnée par l'agent. **Rien ne va dans `dev`.**
