# Reprise du développement sur une autre machine (2026-12-27)

Le développement quitte le serveur partagé pour une machine locale, pour voir si le travail y va plus vite. Ce dossier dit où
chaque chantier s'arrête et comment le reprendre avec le seul dépôt. Il vit sur la branche `reprise`, qui n'est fusionnée nulle
part : le lire par `git fetch origin && git checkout reprise`, ou `git show origin/reprise:docs/reprise/README.md`.

Il complète `AGENTS.md` (les règles) et `docs/passation.md` (l'histoire et les décisions) ; il ne les remplace pas.

## 1. En deux minutes

1. `main` est en ligne et saine. Le dernier commit en ligne au départ du serveur est dans le tableau de la section 2.
2. Chaque chantier ouvert a sa branche poussée et sa fiche `lot-*.md` ici. Rien d'utile n'est resté seulement sur le serveur.
3. Une fusion dans `main` met en ligne toute seule (GitHub Actions). Il n'y a plus aucun geste à faire sur le serveur de
   production, et la machine locale n'a besoin d'aucun accès à lui.
4. L'ordre conseillé est en section 4. Les mesures à refaire en local pour comparer les deux machines sont dans `mesures.md`.

## 2. Ce qui est en ligne

| Depuis (UTC, 2026-12-27) | Quoi | Branche d'origine |
|---|---|---|
| 13:05 | Tourner autour de l'abeille, bouton « Recentrer », Malle sur la vue paysage, « Crédits » à la place du lien météo | `fix/vue` |
| 14:08 | Mise en ligne par GitHub Actions à chaque fusion dans `main` (image construite sur GitHub) | `feat/deploiement` |
| 14:47 | Données du jeu dans PostgreSQL, reprises de l'ancien fichier ; une sauvegarde par jour | `feat/postgres` |
| 15:16 | Interrupteur « Réaliste (bêta) » dans la rangée du vol et le vol libre | `feat/realiste` |
| 17:07 | Petite carte sur le paysage ; touchée, elle ouvre la carte qui guide | `feat/minicarte` |
| 17:29 | Objets replacés sur l'abeille (ailes, bras sur une planche), banc d'essai des tenues | `feat/accessoires` |

Au départ du serveur, `main` et le site sont à `47509b4`, et `dev` contient la même chose.

Contrôle de ce qui tourne : `GET /api/version` sur le site rend le commit. Le workflow n'est vert que si cette réponse est le
commit construit.

## 3. Les chantiers ouverts

| Lot | Branche | État au départ | Fiche |
|---|---|---|---|
| Villes (budget du moteur) | `feat/villes` `8684713` | code fini, tests verts, relecture rendue : 4 points importants à corriger | `lot-villes.md` |
| Réglages (Texture par défaut, Paramètres, sac à dos, boutons, zoom) | `feat/reglages` `4db285f` | codé, jamais vu à l'écran, jamais relu | `lot-reglages.md` |
| Réseau, route Paris → Sens | `feat/reseau` `58ff6f4` | tracée, 207 carreaux sur 503 | `lot-reseau-paris-sens.md` |
| Combat (trois modes d'essai) | `feat/combat-realiste` `89108b0` | attend l'essai d'OshOEz : ne pas y toucher | `docs/passation.md` |

Chaque fiche renvoie à ses pièces dans `pieces/<lot>/` : la consigne donnée à l'agent (les exigences, avec les mots d'OshOEz), son
rapport (dont la section « État à l'arrêt » : commits, étapes suivantes avec leurs commandes, pièges, temps mesurés), et les
relectures. `pieces/relectures-en-ligne/` garde les relectures des lots déjà en ligne, pour leurs défauts mineurs remis à plus tard.

## 4. Ordre conseillé

1. Installer et contrôler (section 6), puis lancer les mesures de `mesures.md` une fois : c'est la comparaison demandée.
2. **Villes** : corriger les quatre points de la relecture, refaire les contrôles arrêtés, livrer. Le lot « réglages » et la
   route Paris → Sens en dépendent pour le budget. La branche doit d'abord reprendre `main` (mini-carte et objets y sont entrés
   après elle).
3. **Réglages** : c'est sur une machine avec une carte graphique qu'il se finit vite (tout ce qui manque se voit à l'écran). Le
   reprendre après les villes ; il doit absorber la mini-carte et les objets, déjà dans `main` (la rangée de boutons, la malle
   devenue sac à dos, la petite carte).
4. **Route Paris → Sens**, à côté, sans bloquer le jeu.
5. Passe de documentation, relecture d'ensemble de la ligne Lyon → Valensole, puis le bilan pour OshOEz (section 8).

Deux lots finis le jour du départ n'ont plus rien à livrer ; leurs fiches gardent ce qui a été remis à plus tard :
`lot-minicarte.md` et `lot-accessoires.md`.

## 5. Méthode (demandée par OshOEz, toujours en vigueur)

- Le travail de fond passe par des sous-agents ; la réflexion, les décisions d'architecture et la conception du jeu restent à
  l'agent principal. OshOEz décide le jeu : on lui présente des options avec leur coût, on ne refuse rien par principe.
  L'architecture technique est à l'agent : il décide, dit en trois lignes quoi, pourquoi et à quel coût, et avance.
- Un lot = un agent qui implémente d'après une consigne écrite, puis un agent qui relit le diff (conformité à la consigne et
  qualité), puis une boucle de correction : l'implémenteur reprend, le relecteur revérifie seulement ce qui a bougé ; cinq tours
  au plus ; les défauts mineurs sont notés et remis. Le relecteur ne reçoit jamais la conclusion de l'agent principal, seulement
  la consigne, le rapport et le diff.
- Avant de dire « fait » : relecture approuvée, `npm test` lancé par l'agent principal, images regardées par lui, puis contrôle
  du site après la mise en ligne. OshOEz l'a redit le 2026-12-27 : « il faut vérifier que ça marche bien ».
- Flux git : `feat/<sujet>` → `dev` → `main`, `dev` → `main` en merge commit, jamais `--no-verify`, `node outils/check.mjs`
  verte avant chaque push (le hook la lance). OshOEz a donné le 2026-12-27 un accord durable pour fusionner dans `main` et
  mettre en ligne sans redemander ; il attend un seul bilan quand tout est fini et en ligne.
- Ne pas donner de gestes d'exploitation à OshOEz : trouver la voie, ou nommer l'accès qui manque.
- Répondre en français avec tous les accents ; réponse ou action d'abord, étapes numérotées, listes courtes, dire ce qui n'est
  pas vérifié.

## 6. Installer sur la machine neuve

```sh
git clone https://github.com/OshOEz/hyperbzz && cd hyperbzz
npm ci
npm run build
npm test
node outils/check.mjs
```

- Node 22 (le serveur de développement avait 22.23.5 ; l'image de production épingle sa version dans le `Dockerfile`), Python 3
  pour la fabrique (bibliothèque standard seule ; 3.13 sur le serveur).
- Les captures (`outils/capture.mjs`) pilotent un Chromium par `playwright-core` : donner son chemin par la variable `CHROMIUM`
  si l'outil ne le trouve pas. Sur le serveur, Chromium tournait en rendu logiciel, une capture à la fois derrière un verrou
  (`flock fabrique/bruts/tmp/capture.lock …`). Sur une machine avec une carte graphique, le verrou ne sert que si plusieurs
  agents capturent en même temps ; garder l'habitude tant que ce n'est pas mesuré.
- Les tests du serveur de jeu tournent sur PGlite (PostgreSQL embarqué) : aucun PostgreSQL à installer. Lancer le jeu en local :
  `docs/exploitation.md`.
- Un arbre de travail par lot (`git worktree add ../hyperbzz-<lot> feat/<lot>`), `npm ci` dans chacun : un arbre sans les
  dépendances fait échouer les tests du serveur sur « Cannot find package '@electric-sql/pglite' ».
- Les données brutes de la fabrique (téléchargements de l'IGN) ne sont pas dans le dépôt : `fabrique/make.py` retélécharge ce
  qui manque.

## 7. Ce qui reste sur le serveur, et ce que cela change

- **La production** : la machine locale n'y touche pas. Mettre en ligne = fusionner dans `main` et regarder le run du workflow
  (`gh run watch`). Revenir en arrière = un revert fusionné dans `main` (jamais le revert des commits qui ont apporté le compose
  et le workflow). `docs/exploitation.md` dit tout, sans aucune valeur de la cible.
- **L'accès à la plateforme d'hébergement** (jeton, alias SSH) reste sur le serveur de développement, hors dépôt. En local, on ne
  peut donc ni lancer une sauvegarde à la main avant une mise en ligne risquée, ni changer une variable de l'application, ni
  lire l'état d'un déploiement autrement que par le workflow. Si un lot en a besoin, le dire à OshOEz : c'est l'accès qui manque.
- **Les réglages faits à la main le 2026-12-27**, à connaître : la variable de reprise de l'ancien fichier a été vidée (plus
  aucun import ne se relance) ; l'ancien fichier et son volume sont gardés comme chemin de retour ; la sauvegarde quotidienne
  reste sur le même serveur que la base (aucune copie ailleurs tant qu'un stockage externe n'est pas déclaré).
- **Le carnet de suivi de la session** (journal des décisions, paquets de relecture) et **les images** des captures sont restés
  sur le serveur, hors dépôt. Tout ce qui sert à reprendre a été recopié ici ; les images se refont par les commandes des rapports.
- **La mémoire de l'agent** (préférences d'OshOEz) est propre à chaque machine : ses points utiles sont repris en section 5.

## 8. Pour le bilan à OshOEz, quand tout sera en ligne

Décisions à lui présenter, avec des images quand il y en a :

1. Le rendu : Texture est-il le rendu qu'il voulait, ou faut-il aller plus loin (touffes d'herbe, arbres feuillus), ce qui
   demande un budget plus haut pour ce mode ? Les arbres proches plus anguleux et les toits plats au loin du lot « villes ».
2. Les objets : les bottes à refaire (modèle trop large), l'abdomen qui sort par le dos de la doudoune, ce que les ailes
   traversent encore, la baguette sur une planche au virage le plus serré du vol libre (`lot-accessoires.md`).
3. La mini-carte : les villes sont posées sur la ligne et non à leur vraie place ; les grands fleuves seraient l'ajout le plus utile.
4. La météo : le lien vers la source n'est plus que dans les crédits ; la règle de la source veut le lien à côté de la météo.
   Option : la valeur météo porte le lien.
5. L'hébergement : trois points qui ne s'écrivent pas dans un dépôt public ; ils sont dans la note privée remise à OshOEz
   avec ce dossier.
6. Les seuils de la proposition « Passer en Poly », à régler sur de vrais appareils.
7. Les points de jeu restés ouverts dans `docs/passation.md` (« Questions ouvertes pour OshOEz »).

Essais qu'il est seul à pouvoir faire : un vrai téléphone (iPhone en WebGPU, Safari, encoche, pincement), les trois modes de combat.

## 9. Ce qui n'est vérifié nulle part

Un vrai téléphone, WebGPU avec le rendu réaliste, Safari, un lecteur d'écran, le nombre d'images par seconde des deux rendus ;
une restauration de sauvegarde faite sur la plateforme d'hébergement elle-même (elle a été répétée sur un vrai PostgreSQL 17, à
part) ; le chemin de retour de la bascule vers la mise en ligne par GitHub Actions (deux de ses étapes sont des déductions).
