# L'écran de chargement : « Le rayon précis »

Choisi par OshOEz le 2026-12-28, devant trois versions animées : « Ok c bis 1 ». Dix-neuf alvéoles en amas se remplissent en spirale depuis le
centre, sur fond papier ; « Hyperbzz » au-dessus, un mot court qui tourne dessous. Ce qui n'est pas de lui est marqué « choix de l'agent ».

## Ce qui charge vraiment

Dans l'ordre d'arrivée. Une alvéole se remplit quand la chose est là, et pas avant. La répartition est un choix de l'agent.

| Étape | Ce qui est arrivé | Alvéoles |
|---|---|---|
| `words` | Le petit script `start.ts` et les traductions | 1 |
| `engine` | Le script du jeu, avec three.js (1,1 Mo, 320 ko compressés) | 1 |
| `state` | La réponse du serveur ; « aucune ruche ici » en est une | 1 |
| `line`, `places`, `plateau` | Le tracé ; les communes et les villages d'abeilles, deux fichiers pour une alvéole ; le plateau | 3 |
| `card` | La carte graphique est ouverte | 1 |
| `index` | La liste des carreaux | 1 |
| `bee` | Le modèle de l'abeille (450 ko) et son squelette | 1 |
| `far` | Les 179 carrés de relief lointain, comptés un par un | 8 |
| `warm` | Tous les programmes de la carte graphique sont compilés | 1 |
| `picture` | La première image est dessinée | 1 |

Le relief lointain a huit alvéoles parce que c'est la plus longue étape qui se mesure : près de la moitié de l'attente à 2 Mbit/s.

**Ce qui ne se mesure pas** : le téléchargement du script du jeu et la compilation. Aucun des deux ne dit où il en est. Pendant ce temps, rien ne se
remplit : le miel de l'alvéole suivante monte et redescend un peu, au fond, pour dire que quelque chose vient. Aucun pourcentage n'est inventé.

L'avancement ne recule jamais, même si le décor échoue en Texture et rouvre en Poly. Les carreaux proches de l'abeille arrivent après
la première image, comme avant : les attendre retarderait le jeu.

## Où il vit

- Le dessin est dans `moteur/index.html`, sa feuille de style est `moteur/src/loading.css` : il s'affiche sans aucun script. La politique de
  sécurité refuse tout style écrit dans la page : l'avancement est l'attribut `data-done`, de 0 à 19, que la feuille de style lit.
- `moteur/src/start.ts`, premier script et petit, donne la langue et les mots, puis lance le jeu. `ui/loading.ts` tient le compte.
- Le script du jeu est demandé dès la lecture de la page (module preload, posé par `vite.config.ts`), et « Hyperbzz » est un tracé tiré de Gentium Book
  Plus : sa police pèse 368 ko et passait avant le moteur. Première image du jeu, médiane de cinq ouvertures, par rapport au jeu sans cet écran :
  +46 ms à 10 Mbit/s et +6 ms à 2 Mbit/s ; sans ces deux choix, +247 et +336 ms.
- **Il paraît** après 0,3 s. Avant, la page est couleur papier, vide. **Il part** à la première image : le rayon est plein, puis un fondu, 0,4 s
  en tout, pendant que le jeu tourne déjà dessous et répond au doigt.
- **Les pages** : le jeu et toutes les pages d'essai `?page=…`, qui partagent la même page. Elles demandent moins de choses : les alvéoles qui manquent
  se remplissent d'un coup à la fin (choix de l'agent). Le panneau du mainteneur et `tenues.html` ne l'ont pas : ils n'ouvrent pas ce décor.

## Les cas

| Cas | Ce qu'on voit |
|---|---|
| Avant les traductions | Le dessin et « Hyperbzz », aucun mot |
| Ensuite | Un des vingt mots, 1,8 s chacun (choix de l'agent), dans le désordre ; aucun ne revient avant les vingt |
| Moins de mouvement | Rien ne bouge : les alvéoles pleines, « Le décor se charge… » et le pourcentage d'alvéoles pleines |
| Lecteur d'écran | Une barre de progression nommée « Le décor se charge… », de 0 à 100. Les mots sont muets pour lui ; l'échec est une alerte |
| Un fichier manque | « Panne de miel. », la phrase d'échec du jeu, et « Recharger », au clavier aussi |
| Le serveur du jeu ne répond pas | Pas une panne : le jeu s'ouvre quand même, comme avant, et le dit lui-même ; un serveur muet le retarde de 15 s |
| Aucun moteur 3D | Le message d'avant reste : recharger n'y changerait rien |
| Le script n'arrive jamais | Après 20 s, une phrase et un lien « Recharger » dans les deux langues, par une animation CSS retardée. Leurs mots viennent des traductions, copiés dans la page à la construction |
| Un fichier reste suspendu | Après 20 s sans rien de neuf, la même phrase et le même lien, dans la langue du joueur. Le chargement continue : si le fichier arrive, la phrase repart et le jeu s'ouvre |

## Fluidité, mesurée

Chromium sans écran sur un Mac, carte graphique réelle, images montrées d'après la trace ; le processeur est aussi bridé pour imiter un appareil lent.

| Processeur | Images par seconde pendant la compilation | Plus longue pause à l'écran | Plus long blocage du script |
|---|---|---|---|
| Entier | 60 | 20 ms | 161 ms |
| Quatre fois plus lent | 60 | 31 ms | 653 ms |
| Six fois plus lent | 60 | 28 ms | 1 038 ms |

Pendant l'arrivée des fichiers, le script se bloque aussi : 126, 521 et 804 ms ; la plus longue pause à l'écran y est de 159 ms, au cran quatre.
Le navigateur continue ce qui bouge déjà, même quand le script est bloqué deux secondes. Mais ce qui doit commencer attend : une alvéole de plus, ou un nouveau mot. Sur un
appareil lent, plusieurs alvéoles se remplissent alors d'un coup. Ni Safari ni un téléphone n'ont été mesurés.
