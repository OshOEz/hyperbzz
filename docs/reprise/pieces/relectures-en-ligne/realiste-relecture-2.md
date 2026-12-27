# Relecture 2 — réaliste, tour 1 (71643ea → dbe37f9)

**APPROUVÉ.** I1 et I2 sont corrigés, la reprise du tronc n'a rien perdu. Reste : 0 critique, 0 important, 2 mineurs.

Chemins relatifs à `moteur/src/`, lignes au commit dbe37f9.

## 1. I1, le grain sous zéro : corrigé

- `lit()` borne à 0,05 le grain du sol et celui des rangs (`scene/surfaces.ts`). Les autres multiplicateurs (`broad`, feuilles, enduit, tuiles, pied des rangs) restent au-dessus de zéro. Un facteur positif garde le rapport bleu / vert, donc la neige et le violet se décident comme sans grain.
- Le nouveau test échoue bien sur l'ancien code. J'ai évalué ses 3 000 points au sol avec l'ancien, puis le nouveau `surfaces.ts` :

| Sol, sous la neige | Ancien | Nouveau |
|---|---|---|
| Pré mal blanchi | 149 | 0 |
| Couleur la plus basse du pré | −0,23 | 0,82 |
| Lavande qui perd son violet | 95 | 0 |

- Le test lit les vraies textures et vérifie qu'il rencontre des grains très sombres et très clairs.

## 2. I2, les tuiles qui scintillent : corrigé

- Les tuiles et l'enduit lisent `uv`, en mètres du bâtiment. La normale d'écran ne sert plus qu'à orienter le relief des tuiles, sans être multipliée par une distance : son erreur reste infime.
- Le relief est aussi dans le bon sens maintenant : le haut arrondi des tuiles est la partie claire.
- M1 tombe avec : serres, silos, toits industriels et ponts n'ont plus de tuiles.

**Ce que paie un joueur qui n'allume jamais le mode : 0 octet par bâtiment.** `uv` existait déjà sur chaque sommet de bâtiment au niveau 0 ; seules ses valeurs changent. Ancien et nouveau `buildings.ts` comparés sur 27 carreaux du dépôt, 7 669 bâtiments, 716 337 sommets :

| | Résultat |
|---|---|
| Taille des tampons | 17 192 088 octets avant et après |
| Positions et couleurs différentes | 0 |
| `uv` des murs à fenêtres différents | 0 |
| Triangles sans ouverture mal rangés | 0 |

- **Image** : le matériau des facettes n'a pas changé, et il masque tout ce qui a `uv.y < 0`. Sa couleur, évaluée sur 6 000 points avec les anciennes et les nouvelles valeurs, est identique. La lumière des fenêtres est masquée de la même façon (lu, pas évalué).
- **Compilation** : rien de plus, le shader est le même.
- **Temps de construction** : 770 ms avant, 810 ms après pour ces 27 carreaux, une seule passe, donc dans le bruit de la mesure ; ce travail se fait dans le Worker.
- **`BUDGET`, format des carreaux, niveau 1** : inchangés.

## 3. La reprise du tronc : rien de perdu

Comparé au tronc (`d3a6242`) et à la branche d'avant (`71643ea`) :

- **Du tronc** : « Recentrer », l'orbite (`scene.turn` passé à `bindTouch`), « Malle » dans les deux vues, « Crédits » sur la carte du vol. Plus aucun lien météo, ni dans la rangée ni au vol libre. `touch.ts`, `camera.ts`, `credits.ts` et `pages/` sont ceux du tronc.
- **De la branche** : `visitLook`, `onLook`, `isRealistic()` donné à la scène, les deux interrupteurs, la rangée sur deux lignes, `--rendu`.
- **À 360 px**, les deux images du vol montrent quatre commandes sur deux lignes, sans chevauchement ni coupure. Elles ne montrent pas le bouton du moment ; son décalage se cumule bien avec la nouvelle marge du tronc (lu dans le CSS).

## 4. Les images : elles soutiennent la correction

J'ai agrandi le toit de droite dans les trois images, la troisième comprise, que le rapport dit non regardée. Rangs et tuiles sont nets et gardent leur place sur le toit d'une image à l'autre. C'est le toit déchiqueté de `flip-4-realiste.png`. Au loin, le motif s'efface dans la couleur du toit.

Limite : trois images fixes en rendu logiciel ne montrent pas un vol continu sur un téléphone.

## Mineurs de ce tour

- **m1. Basculer remet la vue droite** (`main.ts`, `open()`). L'orbite du tronc vit dans la scène, que la bascule rouvre. Scénario : le joueur tourne la vue vers un village, allume « Réaliste », et se retrouve derrière l'abeille. Une carte graphique perdue fait déjà pareil dans le tronc. Le moment et le joueur sont bien gardés.
- **m2. L'enduit des ponts n'a plus de motif en largeur** (`build/ground.ts:262`, `scene/surfaces.ts`). Leurs `uv` valent toujours `(0, -1)`, donc `metres` vaut 0 partout : l'enduit ne varie plus qu'avec l'altitude, en fines bandes horizontales sur les parapets. Réaliste seulement.

## Hors tour

- M2 à M7 de la première relecture sont toujours là, laissés selon la consigne.
- Non vérifiés, le rapport le dit : un vrai téléphone, WebGPU en réaliste, un moment rejoué en réaliste, le temps d'image des deux rendus, la planche et les ciels après I1 et I2.

## Méthode

Lecture du paquet, du rapport, du code au commit dbe37f9 et des cinq images. Petits calculs sur des copies des deux commits, dans un dossier temporaire. Ni suite de tests, ni Chromium, ni capture ; worktree non modifié.
