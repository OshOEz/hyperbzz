# E11 — L'habillage des écrans

Date : 2026-12-26. Statut : maquette faite, regardée par OshOEz sur son téléphone ; **choix fait : la carte
de voyage**.

Essai jetable : [`explorations/e11-habillage/`](../../explorations/e11-habillage/index.html), page privée
https://claude.ai/artifact/BJ7rpM88LZHYA2mJf1hT6f. Elle est la référence du lot 7 du
[plan](../superpowers/plans/2026-12-26-ligne-lyon-valensole.md).

## 1. La réponse courte

1. **OshOEz a répondu « A et A »** : la carte de voyage pour le tableau de vol et pour la feuille d'étape.
2. Par extension, elle habille tous les écrans d'information. Le vocabulaire, les encres et les polices sont
   dans les [règles du jeu](../superpowers/specs/2026-12-26-hyperbzz-regles-design.md), section 6.7.
3. **Le coût, qu'il a vu et accepté** : pendant le vol, le bandeau de papier cache le haut du ciel.

## 2. Ce qui a été comparé

Les mêmes valeurs, sur deux écrans réels du jeu, dans deux styles. Les valeurs sont des exemples.

| Style | Ce qu'il est | Choix |
|---|---|---|
| **A. Carte de voyage** | Encres à plat sur papier lavande : courbes de niveau, tracé à double trait, cadre gradué, rose des vents, cachet, talon de billet | **Retenu** pour les deux écrans |
| B. Affichage tête haute | Traits de lumière sur verre sombre : rubans gradués, anneau d'énergie autour de l'abeille | Non retenu ; il reste dans la page |

Un troisième écran montre le tube translucide en mode vision, avec son interrupteur. OshOEz a demandé cette
commande ; dans la maquette le tube est montré à l'ouverture, dans le jeu il sera caché par défaut (choix de
l'agent).

## 3. L'ouvrir

```sh
python3 -m http.server 8862 --directory explorations/e11-habillage
```

Puis ouvrir `http://localhost:8862/`. La page demande ses polices à Google Fonts ; sans réseau, elle s'affiche
avec celles de l'appareil. Le jeu, lui, servira les siennes.

## 4. À savoir avant de la reprendre

- **Le haut de l'écran n'est pas le nord.** Pendant le vol, le haut veut dire « devant elle » : la rose porte
  donc le S en haut quand elle vole vers le sud. Sur la carte de la feuille d'étape, le nord est en haut.
- Le fond est une image fixe, pas le moteur. Le tube est dessiné à plat, en SVG.
- Les textes sont écrits en dur, en français. Dans le jeu, ils passent par les fichiers de traduction.

## 5. Non vérifié

- **En plein jour** : l'agent ne l'a jamais vue sur un téléphone dehors.
- **Le contraste** : calculé sur les paires principales seulement ; le plus bas est de 5,2:1.
- Le carnet, l'étiquette et les crédits n'ont pas été dessinés.
- La lisibilité du bandeau et du tube au-dessus d'un décor qui bouge.
