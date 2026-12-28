# La jauge de nectar : conception (2026-12-28)

**État : les dessins sont choisis par OshOEz sur maquette ; construit sur `feat/villages-abeilles`, réuni aux animations et à `dev` sur `feat/ensemble`, pas encore joué par OshOEz.** Le plan de construction est
[ici](../plans/2026-12-28-jauge-nectar.md). Ce document change les mots et le dessin de la jauge, pas sa règle : le dosage reste celui
des [villages abeilles](2026-12-27-villages-abeilles-design.md), section 5.2.

## 1. Pourquoi

Le jeu écrit « Énergie 64 », « 24 points », et dessine une barre rayée : des mots de tableau de bord, sans rapport avec une abeille.
OshOEz : « On va vouloir trouver un autre nom pour les "points" et mettre une espece de jauge dans la DA du lore abeille sur l'ecran de
vol ». Et, d'une halte qui porte un nom inventé et le nom d'une vraie commune : « A cote du nom du village on va mettre une icone
représentant un "village d'abeille" pour comprendre que c'est le nom ».

## 2. Ce qu'OshOEz a décidé

| Sujet | Ses mots, ou l'option qu'il a choisie sur la maquette |
|---|---|
| La jauge est un rayon de dix alvéoles | « A » |
| Sa disposition | « En bande » : les alvéoles emboîtées en zigzag |
| Son remplissage | « Une alvéole après l'autre » |
| Le nombre | « Avec le nombre » |
| L'icône d'un village | « La ruche en paille » |
| L'unité | « Créé une currency N avec une icone reconnaissable » |
| Ce que le N compte | « pour l'instant c'est que la jauge » : rien ne s'achète avec |
| Le signe | « la goute avec le N dedans mais le N ecris de maniere plus stylisée », puis « go N a la plume » |

## 3. Les mots et le signe

Tout ce qui suit est un **choix de l'agent**, avec ce que coûterait l'autre option.

| Choix | L'autre option, et son coût |
|---|---|
| La jauge s'appelle « Nectar », en français et en anglais. « Énergie », « Energy », « point » disparaissent des textes du joueur | « Miel » en cuillerées : 71 cuillerées, c'est beaucoup pour une abeille. « Réserve » en alvéoles : 24 km s'arrondiraient à 3, et on ne verrait plus qu'il manque un kilomètre |
| Les identifiants ne changent pas : `energy` reste `energy` dans le code, l'API et la base | Tout renommer : une migration et une API cassée, pour un mot que le joueur ne lit jamais |
| Le signe suit le nombre, après une espace insécable, comme un prix en français. Une seule règle, dans les deux langues | Le mettre devant en anglais, comme « $24 » : deux règles, et deux dessins de phrase à vérifier |
| Un nectar vaut un kilomètre, dix par heure d'auberge, dix pour le café (« +10 » suivi du signe) | — : c'est le dosage actuel |
| Au-delà de 100 : « plus d'un plein » | « plus d'une jauge pleine » : le mot jauge n'est plus à l'écran |

**Ce n'est pas une seconde ressource.** Les villages abeilles disent « pas de monnaie » (section 2, « À éviter »). Le N est le signe de la
jauge qui existe : rien ne s'achète, rien ne s'ajoute. OshOEz l'a confirmé le 2026-12-28 : « pour l'instant c'est que la jauge ». Dépenser du
nectar pour autre chose que voler serait une nouvelle décision, à prendre avec lui.

**Le signe a deux dessins** (choix de l'agent). La plume entière se brouille dans une phrase. Le réduit est dessiné sur une grille de
14 × 16 pixels et ne s'affiche jamais plus petit : une diagonale pleine, deux jambes fines, la seule attaque à gauche. On y lit un N ; il ne
fait plus penser à un éclair, parce que ses jambes sont droites. Sur un écran en densité simple, l'attaque n'est plus qu'une tache. L'entier
sert à partir de 23 px : aujourd'hui, seulement à côté du grand nombre du tableau de vol.

**Le « N » du nord ne change pas** (choix de l'agent), ni sur la rose des vents, ni dans la latitude, ni sur la carte : c'est une petite
lettre nue, le signe est une goutte de miel collée à un nombre.

## 4. Le rayon

- **Dix alvéoles, dix nectars chacune.** Pleine : trait épais, miel et reflet. Entamée : le miel jusqu'à son niveau, blanc au-dessus. Vide :
  plus petite, sans fond, en pointillés. Ce qu'un vol coûtera : hachuré. Rien ne se lit par la couleur seule.
- **Le nombre est toujours écrit.** Il est arrondi vers le bas, comme aujourd'hui : une goutte seule ne se voit presque pas dans une alvéole.
- **Où** : le tableau de vol, à la place de la barre ; le bulletin de l'auberge ; l'en-tête de la carte du choix.
- **Une halte choisie et à portée** hachure ce que le vol coûtera, et l'en-tête dit « 38 [N] pour y aller, il en restera 36 avec le café ». Le café du
  matin y est compté, puisqu'elle le boit avant de partir, et nommé. Le prix est celui de la liste. Une halte hors de portée ne hachure rien.
- **Aucune animation** : le rayon est redessiné quand un nombre change. « Moins de mouvement » n'a donc rien à couper.
- **Sur le miel de l'en-tête, le rayon a un cartouche lavande** (choix de l'agent) : du miel sur du miel ne se verrait pas. L'en-tête grandit
  de 70 px environ, pris à la carte. Sur un téléphone de 704 px de haut ou moins, et sur un écran large, il est en petit dans le coin de l'en-tête et
  ne prend pas de hauteur ; sur un téléphone couché, il disparaît, et le texte dit la même chose.
- **Dans le bulletin il est à côté de sa phrase** (choix de l'agent) : sur une ligne à lui, il cachait le visage de l'abeille et sa tasse. La vue
  monte aussi un peu plus sur un téléphone, pour les mettre entre le bandeau et le bulletin ; en vue paysage, sans bulletin, elle reste où les animations l'ont mise. Sur une tablette debout, où la colonne est étroite et
  l'abeille à côté, il a sa propre ligne. À 352 px de large ou moins, il disparaît : à 11 px de
  haut, il ne se lirait pas. Le nombre reste.

## 5. La ruche en paille

- Devant chaque nom de village : la liste des haltes, l'en-tête de l'auberge, la carte, les phrases du bulletin, « Vers … » et « À
  l'auberge : … » du tableau de vol. Jamais devant une commune.
- **Une seule ruche** (choix de l'agent). La maquette la décline en trois : au sol, sur pilotis, accrochée au tube. La sorte d'un village
  n'existe pas encore dans les données : cette déclinaison viendra avec elle.
- **Valensole la porte aussi** (choix de l'agent), bien que ce soit un vrai nom : l'en exclure demanderait un cas particulier dans chaque phrase.
- Elle ne va pas sur le bouton « Partir vers … », ni dans la Feuille d'étape et le carnet (choix de l'agent) : là, aucune commune n'est à
  côté du nom.
- **Sur la carte, la ruche prend 22 px par nom.** Un nom a donc huit places possibles autour de son village, au lieu de quatre, et la halte choisie est
  nommée la première (choix de l'agent). Un nom qui se
  lirait à côté d'une autre halte n'est pas écrit : la liste les dit tous.

## 6. Le repère dans les traductions

Les textes sont des chaînes à trous (`{km}`), lues par `t()`. On y ajoute **deux caractères**, sans toucher à `t()` (choix de l'agent) :
`¤` tient la place du signe, `⌂` celle de la ruche.

```json
"halts.missing": "{km} km, {time} de vol. Il manque {points}\u00a0¤ : à portée dans {wait}",
"deck.bound": "Vers ⌂{name}"
```

`writeText` les remplace par les dessins au moment d'écrire dans la page, comme `writeLinks` le fait déjà des liens des crédits. Les
fonctions qui font les phrases rendent toujours du texte, et leurs tests restent des comparaisons de chaînes. L'autre option, un trou
`{sign}` rempli de HTML, ferait passer du HTML dans toutes les phrases.

## 7. Pour un lecteur d'écran

- « 24 [N] » se lit « 24 de nectar », « 24 nectar » en anglais. Juste après le mot « Nectar », le nombre se lit seul.
- Le rayon de l'auberge et du choix est un `role="meter"`, nommé « Nectar », de 0 à 100. Celui du tableau de vol est dans un bouton, où un
  rôle ne serait pas lu : il est décoratif, et le bouton dit le nombre.
- La ruche est décorative : la liste s'appelle déjà « Les haltes devant elle ».

## 8. Hors du sujet

Le panneau du mainteneur (il garde « Énergie »), le serveur, les animations, les sortes de villages, et tout usage du nectar autre que voler.

## 9. Ce qui est vérifié, et ce qui ne l'est pas

Construit : types, tests, et les parcours « route » (français et anglais), « carte », « auberge » et « matin », sous Chromium, sans erreur.
Restent à vérifier : un vrai téléphone, un vrai lecteur d'écran, Safari et Firefox, et la ressemblance du signe avec une marque existante.
