# Contribuer à Hyperbzz

Merci de t'intéresser au projet. Tout le monde peut proposer une idée, signaler un
problème ou ouvrir une PR.

## Où en est le projet

Le projet est en conception. Avant d'écrire du code, lis le
[document d'orientations](docs/superpowers/specs/2026-12-26-hyperbzz-orientations-design.md) :
il dit ce qui est décidé, ce qui est hors périmètre et ce qui reste ouvert.

## Proposer une idée ou signaler un problème

Ouvre une issue avec le modèle adapté (« Idée » ou « Problème »). En français ou en
anglais, comme tu préfères.

Une bonne idée dit ce que le joueur verrait ou ferait, et pourquoi ça rend le jeu
meilleur. Pas besoin de savoir comment la construire.

## Ouvrir une PR

1. Pour tout changement qui dépasse une correction, ouvre d'abord une issue et attends un
   retour : tu évites de travailler sur quelque chose qui ne sera pas retenu.
2. Pars de la branche `dev` et ouvre ta PR vers `dev`. La branche `main` est la version en
   production : seul le mainteneur y fusionne `dev`.
3. Dans ton clone, installe une fois les dépendances (`npm ci`) et active la vérification avant
   push : `git config core.hooksPath .githooks`. Elle demande node 22.18 ou plus récent et python3,
   lance aussi les tests et le contrôle des types, et se lance à la main :
   `node outils/check.mjs`.
   Sur macOS, deux tests du serveur sont sautés : ils appellent depuis `127.0.0.2`, que seul Linux
   a d'office. Pour les lancer : `sudo ifconfig lo0 alias 127.0.0.2 up`, puis `.3` et `.4`.
4. Une PR fait une seule chose et explique laquelle.
5. Le mainteneur (OshOEz) relit et fusionne toutes les PR. Il peut demander des changements
   ou refuser une PR qui s'écarte des orientations.

## Ce à quoi tu pourras contribuer

Ces portes s'ouvriront au fur et à mesure que les pièces existent :

- **Tronçons** : retoucher un paysage, en proposer un nouveau.
- **Familles d'objets** : un nouvel arbre, une maison, un oiseau.
- **Accessoires d'abeille** : chapeaux, jetpacks et autres.
- **Sources de données** : une donnée extérieure qui influence le voyage.
- **Traductions** : les textes du jeu existent en français et en anglais ; d'autres langues
  sont bienvenues.

## Règles du dépôt

- Les documents du dépôt sont en français. Le code et ses commentaires sont en anglais.
- Aucun texte affiché au joueur n'est écrit en dur : tout passe par les fichiers de
  traduction, en français et en anglais.
- Pour le rendu 3D, nomme la technique précise (« flow map », « particle system ») plutôt
  qu'un adjectif (« plus beau », « cinématique »). Le lexique est dans le document
  d'orientations, section 7.1.
- N'ajoute aucune donnée ni aucun modèle dont la licence interdit la republication.

## La base de données

Les tests et `npm run dev` n'ont rien à installer : PGlite, le même PostgreSQL compilé pour Node, vient avec `npm ci`. Écris donc un
seul SQL, celui de PostgreSQL 17, dans `serveur/store.ts`. Une version publiée de `VERSIONS` ne se modifie plus : ajoute la suivante.

## La mise en ligne

Le mainteneur met le jeu en ligne lui-même, avec `outils/deployer.mjs`. [docs/exploitation.md](docs/exploitation.md) dit comment
l'installer, le mettre à jour, le sauvegarder et le restaurer ; il sert aussi à qui veut faire tourner sa propre copie. N'écris
dans le dépôt ni adresse de machine, ni nom d'hôte, ni réglage secret.

## Licence de tes contributions

En contribuant, tu acceptes que ton code soit publié sous licence [MIT](LICENSE) et tes
contenus (tronçons, modèles, textes) sous licence [CC BY 4.0](LICENSE-CONTENU.md).
