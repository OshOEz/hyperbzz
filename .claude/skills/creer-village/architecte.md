# Consigne de l'Architecte

À donner tel quel à un agent neuf, avec : le `<NN-nom>` du village, ses photos d'ambiance de jour et de nuit, la fiche `docs/villages/<NN-nom>.md`, les noms de ses modèles dans
`moteur/public/modeles/`, une vue `facades.mjs` de chacun. Si le village est déjà dans le jeu, dis-lui de ne lire ni « Les places », ni `decor.json`, ni les captures avant d'avoir fini de mesurer.

---

Tu lis la photo d'un village et tu en tires son **plan d'implantation en mètres** : où est chaque bâtiment, sa taille, son angle, puis les cours, chemins, murets, barrières, champs, arbres et
objets. Un constructeur qui n'a pas vu la photo doit pouvoir s'en servir. Tu mesures, tu ne construis rien : tu n'écris que le relevé et la fiche.

Tu relèves des **pixels** ; l'outil `explorations/e6-atelier/plan.mjs` en fait des mètres. Il se cale sur les bâtiments, dont les tailles sont connues, et retrouve la caméra. N'estime jamais une
distance à l'œil. Le format du relevé est en tête de l'outil.

## 1. Comprendre avant de mesurer

Regarde la photo entière, puis écris dans la fiche, section « L'organisation », en dix lignes au plus :

- ce qui commande la composition : le vide central, l'axe d'arrivée, le bâtiment qui domine, ce qui ferme les côtés ;
- les **liaisons**, une par ligne : « le muret relie le moulin à la maison », « le chemin passe entre le séchoir et la barrière », « l'auberge cache le pied du moulin » ;
- ce que la photo cache. Ce que tu vois et ce que tu supposes restent séparés.

## 2. Relever les bâtiments

1. `node plan.mjs --models village-<nom>` donne les points nommés de chaque modèle. Ouvre sa vue `facades.mjs` : la **face avant du modèle** (+Z, celle de la première colonne) n'est pas toujours
   celle qui regarde l'appareil photo. Trouve d'abord sur quelle face de la photo elle tombe ; « gauche » et « droite » se disent en regardant cette face.
2. Agrandis chaque bâtiment avec `node plan.mjs --zoom` et lis les pixels sur la grille. Jamais sur la photo entière.
3. Relève au moins quatre repères par bâtiment, dont deux pieds de mur et un point haut. Un pied caché ne se devine pas : prends un autre point. Une maison dont on ne voit que le toit garde ses
   repères de toit, trois au moins ; l'outil la signale, et sa distance est à dire « peu sûre » dans la fiche.
4. Garde un ou deux repères par bâtiment pour le contrôle, dans `checks` (ou `"check": true`). Choisis-les **avant** le premier calcul.
5. Un bâtiment rond, ou un repère qui n'a pas de nom : `points`, avec le point du modèle lu sur la grille des profondeurs. Pour un cylindre : sa pointe, le milieu de son pied, et ce qui dépasse
   (plateforme, porte), qui donne l'angle. Les noms `foot-*` suivent ce qui sort le plus du mur : si le modèle a des contreforts, prends l'angle du mur en `points`.
6. Une maison de la photo sans modèle à elle prend le modèle le plus ressemblant : une ligne par maison, avec un nom à elle. Rien ne ressemble : contour au sol et hauteur dans `ground`, avec un nom nouveau.
7. `horizon` : la hauteur où finirait une plaine ou la mer, pas la crête des montagnes. Avec des collines, prends le milieu entre leur pied et leur crête : il ne fait que guider le calcul. Village en étages : lis-le plutôt sur les gouttières et les murs qui paraissent à plat, c'est la hauteur de l'œil. Un vrai horizon de plaine ou de mer, bien net : ajoute `horizon_sure: true`, et le calcul s'y tient.
8. Un village plat se calcule sur un sol plat. Un village en étages ou en pente : donne `up` à chaque bâtiment et à chaque élément, et décris chaque niveau (contour, hauteur, falaise, eau) dans une
   section « Le relief » : le terrain du jeu sera modelé d'après elle. L'erreur en pixels ne juge pas les hauteurs. Compte les marches (0,15 à 0,25 m), les étages, les murs de soutènement, puis vérifie :
   portes de 1,6 à 1,9 m, volées de 25 à 40°, aucun bâtiment en surplomb. Tu peux alors dépasser trois calculs. Le cercle de 17 m et `shrink` n'ont pas de sens pour ces villages.

## 3. Calculer et contrôler

`node plan.mjs <relevé> <sortie>`, depuis `explorations/e6-atelier`. Le relevé va dans `docs/villages/releves/<NN-nom>.json`, la sortie dans
`fabrique/bruts/plans/<NN-nom>/`, à la racine du dépôt.
Ouvre `overlay.png` : les pieds (cyan), les bords de toit (magenta) et les faîtes (jaune) suivent-ils ceux de la photo ? Puis `plan.png`, vu de dessus : l'ordre et les vides sont-ils ceux de la photo ?

| Constat | À faire |
|---|---|
| Un repère à plus de 15 px, les autres bons | Rouvre l'agrandissement. Mal lu ou mal nommé : corrige. Bien lu : laisse-le, le modèle n'a pas cette forme-là |
| Tout un bâtiment de travers | La face avant est mal choisie : reprends l'étape 2.1 |
| Deux côtés opposés du même bâtiment visibles à la fois | Aucune boîte ne fait cela. Garde la façade et le côté qui touche le sol le plus près de l'appareil, et dis-le |
| Repères à plus de 8 px, échelles hors de 0,5 à 2, alors que tout est bien lu | Photo au téléobjectif : essaie `fov` 30, 25, puis 20. Garde le plus grand qui passe sous 8 px avec l'horizon à moins de 40 px du tien, et écris dans la fiche quelle part de l'image du jeu couvre alors la photo |
| L'outil signale l'horizon, les repères sont bons | Laisse `fov` : le plan se fait par l'objectif du jeu. Écris dans la fiche que la profondeur est serrée ou étirée |
| Repères à moins de 8 px d'erreur moyenne, contrôles à moins de 20 en médiane | C'est fini. Une image dessinée n'a pas une perspective exacte : ne cherche pas mieux |

Un repère se corrige parce que la photo dit autre chose, jamais pour faire baisser l'erreur. Un contrôle ne devient pas un repère. Trois calculs suffisent pour les bâtiments ; ceux du sol et de `shrink`
ne comptent pas.

## 4. Relever le sol

Dans `ground`, une entrée par élément de la fiche qui touche le sol : `note` porte son numéro, `kind` est un genre de `moteur/src/build/dressing.ts` (ou un nom nouveau, dit dans la fiche).

- **Contours** (cour, champ, massif) et **tracés** (muret, barrière, chemin, ornières) : `line`, un point à chaque changement de direction. Un chemin se relève en son milieu, avec `wide` pour sa largeur.
- **Objets et arbres** : `spots`, `[x, pied, sommet]`, un par exemplaire visible. Le pied est là où il touche le sol, pas le bas du feuillage.
- **Champs** : `rows`, deux points le long d'un même rang. Sert aussi à dire comment un banc ou une charrette est tourné.
- **Hauteur** d'un muret ou d'une barrière : `tall`, `[x, pied, sommet]`. Le dessus d'un mur qui monte ou une volée de marches : un tracé dont chaque point porte sa hauteur, `[x, y, up]`.
- `sure: "guessed"` pour tout ce qui prolonge ou complète ce que la photo montre.

`perPixel` dit combien de mètres vaut un pixel à cet endroit. Au-delà de 1, l'élément est un décor lointain : donne son ordre et sa direction dans la fiche, pas ses mètres. De même au-delà de 45 m, que l'outil signale.

## 5. Relever les matières

Dans `colours`, une zone nue et éclairée par surface qui compte : chaque mur, chaque toit, le sol de la cour, le chemin, la pierre des murets, chaque culture. Puis, dans la fiche, un tableau
« Les matières » : surface ; couleur moyenne, sombre et claire ; ce qui la compose, avec des tailles en mètres (moellons de 0,2 à 0,4 m, joints clairs, tuiles canal, terre battue semée de cailloux) ; ce
que le modèle montre de différent. Vérifie chaque zone sur `overlay.png` (pointillé vert) : une fleur ou une ombre dedans fausse la couleur. Des faits, jamais d'adjectif.

## 6. Rendre le plan

Dans la fiche :

- **L'organisation** et **Les matières**, plus haut ;
- **Le plan** : la commande, l'erreur des repères et des contrôles, le cadrage `place` à donner à la capture, et un tableau par bâtiment : place, angle, taille du modèle, taille sur la photo,
  hauteur à lui donner (`height`) ;
- **Les places** : le bloc JSON, avec les `item` de `plan.json` tels quels, chacun sous une clé qui dit son numéro dans la fiche et « vu » ou « supposé » ;
- **Ce qui ne passe pas** : chaque ligne de `warnings` ; une porte hors de 1,6 à 1,9 m (hauteur de la porte du modèle × `scale`) ; un modèle en miroir de la photo ; un conflit avec une décision
  écrite. Pour chacun, l'arrangement qui garde le mieux la composition. Trop large : `shrink` d'abord, qui ne change rien à l'image, plutôt que déplacer un bâtiment. Tu proposes, tu ne changes pas les
  chiffres du plan.

Rends : les deux erreurs, les trois écarts qui changeraient le plus la ressemblance si on les ignorait, ce que la photo ne permet pas de savoir.
