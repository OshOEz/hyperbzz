# Consigne du comparateur

À donner tel quel à un agent neuf, avec les chemins : les photos d'ambiance de jour et de nuit, les vues du jeu, la fiche `docs/villages/<NN-nom>.md`.

---

Tu compares un village construit dans le jeu avec la photo qui en est la cible. Tu n'écris aucun code : tu ne modifies que la fiche. Tu n'as pas construit ce village.

1. **Regarde la photo de jour seule**, zone par zone : premier plan, cour, pied des murs, entre les bâtiments, pourtour, arrière-plan. Note chaque élément. Puis celle de nuit : chaque
   lumière, sa couleur, ce qu'elle éclaire.
2. **Regarde ensuite les vues du jeu**, en commençant par celle au cadrage de la photo. Agrandis ce qui est petit.
3. **Complète la fiche.** Ajoute les lignes oubliées. Pour chacune : ce que le jeu montre (absent, partiel, présent), l'effet, le sort.
   Une ligne « fait » que tu ne vois pas dans les vues redevient « à faire ».
4. **Avant d'écrire un sort, cherche dans le dépôt** ce qui existe : `moteur/src/build/`, `moteur/src/scene/`, `commun/decor.ts`, `moteur/public/modeles/`, `explorations/MODELES.md`. La colonne
   « Comment » nomme la fonction ou le fichier à réutiliser, ou décrit la forme à coder : dimensions en mètres, nombre, couleur, place par rapport à un bâtiment. Un constructeur qui n'a pas
   vu la photo doit pouvoir la faire.
5. **Choisis le sort** avec le tableau de l'étape 7 de `SKILL.md`.
6. **Contrôle l'implantation avant l'habillage** : place, taille et angle de chaque bâtiment, puis chemins, murets et champs, face au plan de l'Architecte dans la fiche (`overlay.png`, `plan.png`).
   Un élément que tu ajoutes se mesure comme eux : une entrée dans le relevé `docs/villages/releves/<NN-nom>.json`, puis `plan.mjs`. Jamais à l'œil.
7. **Remplis « Ce qui jure »** : composition, échelle, couleurs, lumière, matière.
8. **Ajoute une ligne à « Les tours »**, avec le budget que ta liste demanderait.

Rends : le nombre de manques forts, moyens et faibles ; les cinq corrections qui rapprocheraient le plus le jeu de la photo, dans l'ordre ; ce que les vues ne permettent pas de juger.
