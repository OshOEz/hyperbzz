# Le Moulin des Lavandes — plan (2026-12-28)

Conception : `docs/superpowers/specs/2026-12-28-villages-3d-valensole-design.md`. Tout ce plan est un **choix de l'agent**.

## Le contrat entre les modèles et le moteur

- Cinq fichiers dans `moteur/public/modeles/` : `village-valensole-auberge.glb`, `-moulin.glb` (le fût), `-ailes.glb`, `-maison.glb`, `-sechoir.glb`.
- Les sommets sont **en mètres**, sans échelle de nœud. La base est à y = 0, le centre à x = z = 0, la façade regarde vers **+Z**.
- Les ailes ont leur moyeu à l'origine et tournent autour de **Z**. La fiche du style dit où est le moyeu, dans les axes du moulin.
- Une primitive, un matériau, couleur et normal map de 1 024 px en WebP.
- Les lampes sont dans la fiche du style, côté moteur : `[x, y, z, rayon]` en mètres, dans les axes de la pièce, huit au plus.

## Les tâches

- [ ] 1. Modèles : 3D par Meshy, `explorations/e6-atelier/batiment.mjs`, coupe des ailes, `SOURCES.md`, places des lampes.
- [ ] 2. Données : `decor.json`, son type et sa lecture, cap de départ dans `make.py` et `plateau.json`.
- [ ] 3. Moteur : fiche du style, matériau, chargement, pose, ombres, ailes, cour, massifs, amandiers, lampes basses, grille des hauteurs.
- [ ] 4. Tests et budgets : règles du village, descente dans la cour, `budget-plateau.mjs`, `budget.mjs`.
- [ ] 5. Images : sortie du tube, de près, de derrière, de nuit, sous la neige ; retouches des places et des lampes.
- [ ] 6. Relecture neuve, `check.mjs`, passation.
