# <Nom du village> (<NN-nom>) : fiche d'habillage

Ce que montre la photo, ce que montre le jeu, et le sort de chaque écart. Tenue par le skill `creer-village`.

- **Ligne et lieu** :
- **Bâtiments** (pièce, modèle, crédits) :
- **Dernière comparaison** : <date>, tour <n>, vues produites par `<commande>`

## L'organisation

Ce qui commande la composition, les liaisons entre éléments, ce que la photo cache. Écrit par l'Architecte.

## Le plan

- **Relevé** : `docs/villages/releves/<NN-nom>.json` ; commande ; erreur des repères et des contrôles, en pixels
- **Cadrage de la photo** (`--place`) :

| Bâtiment | Place [droite, devant] | Angle | Taille du modèle | Taille sur la photo | Hauteur à donner | Écart retenu, et pourquoi |
|---|---|---|---|---|---|---|

**Ce qui ne passe pas** : constat, puis arrangement.

## Les matières

| Surface | Moyenne, sombre, claire | De quoi elle est faite | Ce que le modèle montre d'autre |
|---|---|---|---|

## Les éléments

| N° | Élément | Où, sur la photo | Jour ou nuit | Dans le jeu | Effet | Sort | Comment | À reprendre | État |
|---|---|---|---|---|---|---|---|---|---|
| 1 | | | | absent / partiel / présent | fort / moyen / faible | réutiliser / code / plus tard / écarté | forme, taille, nombre, fonction ou fichier réutilisé | oui / non | à faire / fait / simple fait, Meshy plus tard / attend OshOEz |

Toutes les colonnes sont remplies, pour chaque ligne. « Effet » : ce que l'œil perd si l'élément n'y est pas.

## Les places

Un bloc JSON : pour chaque numéro qui en a besoin, ses points `[droite, devant]` en mètres dans les axes du village, avec une hauteur ou une taille au besoin.
Tous sont à moins de 45 m du centre, hors des vraies cultures en rangs, des arbres et des bâtiments.

## Ce qui jure, sans être un manque

Échelle, couleurs, lumière, matière, alignement : constat, puis correction.

## Plus tard, par Meshy

| N° | Élément | Image à fournir ou à générer | Crédits estimés | Autres villages qui s'en serviraient |
|---|---|---|---|---|

## Les tours

| Tour | Manques d'effet fort | Faits | Triangles et appels de dessin |
|---|---|---|---|
