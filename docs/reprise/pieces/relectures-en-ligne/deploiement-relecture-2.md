# Relecture des corrections, `3ed773d..f0b886d`

**APPROUVÉ**

## Important 1, les variables du compose : ADDRESSED

Jugé d'après la section 11 de `coolify-image-externe.md`. Ma première explication était fausse : Coolify donne bien `SOURCE_COMMIT` et le poivre à l'étape `build`. Le vrai blocage était `:?` dans le nom du volume.

| Ce que demande la section 11 | Où |
|---|---|
| Nom du volume sans `:?` | `docker-compose.yml:23` |
| Garde `:?` déplacée dans `environment:`, donc un échec avant l'arrêt | `docker-compose.yml:13` |
| `SOURCE_COMMIT` dans `image:` seul, jamais créé comme réglage | `docker-compose.yml:8`, `docs/exploitation.md:305` |
| Poivre en `:?`, sans texte après | `docker-compose.yml:12` |
| Réglages disponibles à l'exécution, aucun besoin à la construction | `docs/exploitation.md:290` |
| Contrôles avant la bascule : `compose_parsing_version`, entrée `<identifiant>_donnees`, nom du volume copié | `docs/exploitation.md:448-452` |

Le test fige ces formes, y compris l'absence de `SOURCE_COMMIT` dans `environment` (`outils/deploiement.test.mjs`, test « the platform pulls the image… »).

## Important 2, le retour de la bascule : ADDRESSED

- Ce qu'il faut relever vient avant tout changement (`docs/exploitation.md:444`).
- « Revenir de la bascule » (`:464-476`) suit un ordre juste : arrêter le conteneur compose, qui tient le dossier ; remettre le build pack et l'emplacement du `Dockerfile`, que la bascule efface (recherche, 7.1) ; vérifier le volume, avec ordre de ne pas déployer s'il manque ; domaine et `HYPERBZZ_FRONT` ; déployer.
- Rien n'est à défaire dans `main`, et le document dit que les exécutions finiront rouges jusqu'à la prochaine tentative (`:475`).
- Le retour courant ne défait que le changement fautif, liste ce qu'il ne faut jamais défaire, et renvoie vers la bascule (`:419-426`).
- La procédure est dite « Pas essayé », ce qui est exact.

## Les trois points mineurs : corrects

- **Groupe par branche** (`deploiement.yml:16`) : un lancement manuel ailleurs ne prend plus la place d'une mise en production. La limite d'une seule exécution en attente est écrite (`docs/exploitation.md:376`).
- **Retour à un ancien commit** (`docs/exploitation.md:428`) : la raison donnée est la vraie, et conforme à la section 5 de la recherche.
- **Liste qui croit tout le monde** (`docs/exploitation.md:329`) : écrit.

## L'environnement `production` : correct

En supposant l'environnement créé, limité à `main`, et les secrets absents du dépôt lui-même.

| Depuis une autre branche | Workflow tel qu'il est | Workflow modifié sur cette branche, par quelqu'un qui a le droit d'écrire |
|---|---|---|
| Lire un des quatre secrets | Non | **Non** : GitHub refuse le travail avant sa première étape ; sans `environment:`, les secrets sont vides |
| Lancer un déploiement | Non : `image` est sauté (`:27`), donc `deploiement` aussi | **Non**, faute de jeton |
| Déplacer l'étiquette `main` de l'image | Non, même raison | **Oui** : voir Minor 1 |

Une pull request venue d'un fork ne peut rien de tout cela.

## Nouveaux constats dans la correction

- **Critical** : aucun.
- **Important** : aucun.
- **Minor 1 — l'environnement ne protège pas l'image.** Un workflow modifié sur une branche peut demander `packages: write` pour son propre `GITHUB_TOKEN`, puis réécrire `main`, le cache, et surtout `sha-<commit>`. Coolify tirerait cette image au déploiement suivant du même commit : un chemin indirect vers la production. Il existait avant la correction, et suppose déjà le droit d'écrire dans le dépôt. Le document ne promet rien de faux (`:389-390` ne parle que des secrets). Une phrase suffit : « le droit d'écrire dans le dépôt permet de remplacer l'image ; ne le donner qu'à qui peut mettre en production ».

## Hors périmètre

- **Re-run** d'une vieille exécution de `main` pendant qu'une autre attend : même groupe, elle prend sa place, et la tête de `main` reste sans image jusqu'à un **Run workflow**. Le document déconseille déjà **Re-run**, pour une autre raison.
- Si le workflow part avant que l'environnement existe, GitHub le crée tout seul, **sans règle de branche**. Vérifier la règle `main` seule après la création, et de nouveau après la première exécution.
- Mes Minor 4, 5 et 8 du premier tour restent reportés, selon le coordinateur.

## Ce qui n'est pas vérifié

L'environnement et sa règle sur GitHub, la bascule, son retour et le premier déploiement : rien de cela ne peut tourner ici. Les tests n'ont pas été relancés ; le rapport donne 528 réussis et `check.mjs` vert. Le comportement de GitHub (environnement, groupes, droits du jeton) est écrit de mémoire, sans appel réseau.
