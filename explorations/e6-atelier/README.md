# Atelier des modèles (exploration E6)

Essai jetable : alléger les modèles GLB de Meshy, les regarder en 3D sur téléphone, leur
mettre des ailes dessinées par le code et leur accrocher des accessoires.

Deux écarts voulus avec le futur jeu, parce que ce code sera jeté :

- JavaScript en modules simples, sans étape de build, alors que le projet sera en TypeScript ;
- textes de la page écrits en français dans le code, sans fichiers de traduction.

## Commandes

À lancer dans ce dossier, avec node 22.

```sh
npm ci                     # une seule fois
node alleger.mjs           # bruts/*.glb -> site/modeles/ ; ne refait que ce qui a changé
node alleger.mjs --tout    # refait tout
node alleger.mjs --test    # auto-test de la couleur par face

. /data/.local/share/chromium-libs/env.sh   # bibliothèques de Chromium, sur cette machine
node captures.mjs test     # contrôle de la page en 390 × 844
node captures.mjs          # toutes les planches, dans planches/
node captures.mjs tenues   # seulement les abeilles avec leurs accessoires
node captures.mjs porte    # chaque accessoire qui nomme ses ancres, porté par l'athlète (porte-<nom> : un seul)
node captures.mjs r3a      # seulement les modèles dont le nom contient « r3a »
```

Voir la page : `python3 -m http.server 8812 --directory site`. Le dossier à publier est
`site/`, tel quel.

## Ajouter un modèle

Déposer le GLB dans `bruts/` (ignoré par git), puis relancer `node alleger.mjs`. Le début du
nom décide du groupe dans la liste :

| Préfixe | Groupe |
|---|---|
| `abeille-` | Finalistes |
| `peluche-` | Modèle détaillé |
| `adv-` | Adversaires |
| `acc-` | Accessoires, proposés aussi sur les ancres |
| `a-`, `c-`, `d-` | Premier essai, rejeté |
| autre | Autres essais |

Une image `bruts/images/r3-a-….png` est montrée à côté des modèles `abeille-r3a-…`.

## Ce que fait la chaîne

Chaque modèle donne deux fichiers :

- `<nom>.texture.glb` : la texture, réduite en WebP (512 px sous 5 000 triangles, 1024 px
  au-dessus) ;
- `<nom>.faces.glb` : aucune texture, une couleur par triangle, lue dans la texture au centre
  de ses UV. Sans normales, three.js ombre ce fichier à facettes.

Les 63 modèles du lot 1, du combat et de l'armure Exo n'ont que leur texture dans le dépôt : le style
retenu est le jouet lisse, et l'autre fichier doublerait leur poids. Leur entrée de `modeles.json` n'a donc
pas de variante `faces` ; en « Couleur par face », la page les montre avec leur texture, à facettes. La
chaîne écrit toujours les deux fichiers : pour un nouvel accessoire ou un nouvel adversaire, retirer
`faces` de son entrée avant de commiter. `explorations/.gitignore` écarte déjà le fichier.

Les positions, normales et UV sont quantifiées (`KHR_mesh_quantization`), ce que three.js lit
sans décodeur.

Au-dessus de 10 000 triangles, `cuisson.mjs` prépare d'abord un modèle de 8 000 triangles :

1. simplification de la forme par meshoptimizer, qui tient compte de la couleur ;
2. nouvelles UV (`watlas`, un portage de xatlas) ;
3. « texture baking » : couleur, rugosité, métal et relief du modèle dense sont reportés dans
   des textures de 1024 px (normal map comprise).

Le détour par de nouvelles UV est nécessaire : les UV d'un modèle dense de Meshy sont
découpées en milliers de petits îlots, et une simplification qui les respecte s'arrête à
40 000 triangles sur la peluche.

Limites de la cuisson : une seule primitive par modèle dense, pas de texture émissive ni
d'occlusion, pas de transparence.

### Pourquoi pas de compression meshopt

Son décodeur est en WebAssembly, et rien ne garantit que l'hébergeur l'autorise. Les fichiers
livrés ne sont donc pas compressés. Le gain perdu est mesuré pour chaque fichier dans
`modeles.json` (`poidsMeshopt`).

## Marqueurs d'IA : ce qui est gardé, ce qui est perdu

Les conditions de Meshy interdisent de retirer les marqueurs d'IA. Meshy les écrit dans les
métadonnées XMP des images contenues dans le GLB (`AIGenerated`, `ContentID`…).

| Élément du GLB brut | Après la chaîne |
|---|---|
| XMP des images | Gardé dans les images WebP, et recopié dans `asset.extras.provenance_xmp`, donc présent aussi dans la variante sans texture |
| `asset.generator` | Remplacé par celui de glTF-Transform |
| `asset.extras` | Gardé, complété par `transformed` |
| `extras` des maillages | Gardés, sauf `face_material` (une valeur par triangle d'origine, fausse après simplification) et `source_glb` (un chemin interne à un serveur de Meshy) |
| Filigrane caché dans les pixels, s'il existe | Non vérifié ; la réduction et le WebP peuvent l'abîmer |

Les bruts restent la référence : ne pas les supprimer.

## Ancres et accessoires

`site/modeles/ancres.json` contient quatre parties :

- `defaut` : ailes et ancres de toute abeille. `position` sert de repli ; une règle place
  l'ancre sur la surface du modèle affiché. `rayon` lance un rayon, `milieu` prend le milieu du
  corps à une hauteur donnée, `extremite` prend le bout d'un membre.
- `accessoires` : la pose de chaque accessoire par rapport à son ancre. `ancres` nomme celles où il
  se porte (lu par `captures.mjs`) ; `etirement` l'étire sur ses trois axes, en plus de `echelle`.
  Facultatifs : `matiere` (facteur de `couleur`, `rugosite`) règle le matériau, `decalque` projette une
  image de `site/marques/` sur l'avant du modèle (`position` et `taille` dans les unités du GLB),
  `fuseau` rétrécit la pièce en largeur et en profondeur selon la hauteur, `corps` nomme les parties
  de l'abeille qui maigrissent tant que la pièce est portée.
- `modeles` : ce qui change pour une abeille donnée. Facultatif : `corps`, le réglage de chaque partie
  qui peut maigrir.
- `finitions` : le métal, rangé par début d'identifiant ; le plus long complète le plus court, `null` retire
  une finition. Chaque finition nomme les `couleurs` peintes qui la désignent, puis `metal`, `rugosite`, et au
  besoin `teinte` et `force`, `vernis` (clearcoat), `lumiere` (émissif). Aucune image de plus.

`fuseau` vaut `[hauteur basse, facteur, hauteur haute, facteur]` : au-dessous et au-dessus, le facteur
est constant ; entre les deux, il change en douceur. Pour un accessoire, la hauteur se lit avant
`echelle` et `etirement` (la pièce tient dans une boîte de côté 1).

`corps` sert aux armures : l'abeille maigrit dessous, puis reprend sa forme exacte quand on les
retire. Dans `modeles`, chaque morceau séparé du maillage suit la partie dont le `repere` est le plus
proche ; `echelle` et `fuseau` s'appliquent autour de `pivot`, le long de `axe` (degrés), puis
`decalage` déplace le tout. Les réglages sont ceux du côté gauche, le côté droit est leur miroir.

- Des pièces de plusieurs armures se mélangent : chacune ne fait maigrir que ce qu'elle couvre.
- Seule `abeille-r3a-athlete-t3` a un `corps`. Les autres abeilles ne maigrissent pas et percent les
  six armures, réglées pour elle. `abeille-r3a-athlete-m75` est d'un seul morceau : elle ne peut pas
  recevoir de `corps`.

Une abeille et un accessoire se règlent donc séparément. Tout est exprimé dans une boîte de
côté 1 centrée sur le modèle ; `miroir` retourne l'accessoire, ce qui fait la botte droite à
partir de la gauche.

Sur la page, les curseurs enregistrent dans le navigateur. « Copier les réglages » donne un
JSON de même forme, à reporter dans `ancres.json`.

## Choix de l'agent

- « Tel quel », « Facettes » et « Couleur par face » réunissent en un seul réglage le choix de
  la variante et celui du mode d'affichage.
- La taille de jeu vaut 72 pixels de haut.
- Les ailes par le code sont éteintes par défaut sur les modèles qui ont déjà des ailes.
- La foule recopie en instances tout ce que porte la première abeille ; les ailes y battent
  donc ensemble.
