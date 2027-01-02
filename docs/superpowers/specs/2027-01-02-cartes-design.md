# Les deux cartes de France : conception (2027-01-02)

**État : construites sur `feat/cartes`, jouées dans Chrome aux tailles d'un ordinateur et d'un téléphone. Pas encore vues par OshOEz.**

## Ce qu'OshOEz a demandé

1. Une page avec une carte des lieux qui ont un village, grosses villes et villages, et les routes tracées. Toucher un lieu ouvre le vol libre dedans.
2. La même carte derrière un bouton du tableau de vol, sans lieu à toucher : les abeilles de tout le monde, leur pseudo et leur type au survol, et des chiffres
   d'ensemble (kilomètres, temps, arrivées, en vol).

## Le fond commun

- `referentiel/carte.json` (90 Ko, écrit par `outils/carte.mjs`) : les 46 lignes simplifiées par l'algorithme de Ramer-Douglas-Peucker, et 352 haltes, dont 36 grandes
  villes. Une halte y est si `aroundVillage`, la fonction même du vol libre, y trouve son village et son perchoir dans les carreaux de la ligne. 11 haltes sur 363 n'en ont pas : Saint-Pierre-de-Chartreuse,
  Essertines-en-Châtelneuf, une halte d'Aix-en-Provence (Roquefavour), Entraigues-sur-la-Sorgue, Bourmont-entre-Meuse-et-Mouzon, Haute-Goulaine, Roquefort-les-Pins, Rougon,
  Leucate, Meulan-en-Yvelines et Châteauvert.
- **`node outils/carte.mjs` est à relancer** quand une ligne change, ou quand une halte gagne ou perd son village. Un test échoue tant que ce n'est pas fait.
- `moteur/src/ui/country.ts` dessine ce fond en SVG, sur la carte à zoom sémantique du panneau (`pages/atlas.ts`). Les deux écrans s'en servent.

Choix de l'agent :

- un tracé s'écarte au plus de 100 m du vrai, soit 2 pixels au plus près (20 pixels par kilomètre) ;
- une grande ville est une commune de `villes.json`, plus Valensole ; elle porte son vrai nom. Un village porte son nom d'abeille, à partir de deux fois la
  France. L'étiquette au survol donne les deux noms ;
- de loin, un village est un petit point d'encre ; de près, un point blanc cerclé. À l'échelle de la France, quelques grandes villes trop serrées n'ont pas leur nom, comme Montpellier.

## La carte des villages, `?page=carte`

- Chaque lieu est un vrai lien vers `?page=plateau&ligne=…&village=…&de=carte`. Le vol libre porte alors un bouton « Carte » qui ramène ici.
- Aucun bouton du jeu n'y mène : c'est une page d'essai, comme `?page=plateau`.

Choix de l'agent :

- une page HTML à part (`carte.html`), que le serveur rend à l'adresse `/?page=carte` : `index.html` précharge three.js, celle-ci ne charge ni le moteur ni un carreau ;
- le lien prend la première ligne dont les carreaux contiennent le village ;
- au doigt, le lieu le plus proche à moins de 22 pixels ; s'il y en a plusieurs, la carte s'approche au lieu de choisir, sauf si une grande ville est à moins de 12 pixels ;
- au clavier, les grandes villes viennent avant les villages.

## La carte des abeilles, bouton « Carte de France »

- `GET /api/map`, avec le cookie d'une ruche : les totaux, et pour chaque abeille son pseudo, sa ville, « en vol » ou « se repose », sa position, si son joueur est en ligne,
  si elle est à toi. Ni numéro de ruche, ni rang, ni numéro secret, ni adresse. Un pseudo est toujours écrit comme un texte.
- Une abeille jamais partie n'y est pas ; une abeille arrivée n'est que dans le compteur.
- États : attente, pas de réseau (les dernières abeilles restent), aucune abeille en route.

Choix de l'agent :

- le serveur lit les abeilles au plus une fois par 30 s, pour tous les joueurs ; « à toi » est ajouté après. La carte redemande toutes les 45 s, ouverte et visible ;
- « en ligne » : une requête de ce joueur depuis moins de 5 minutes, gardée en mémoire ; un redémarrage du serveur l'oublie. Un anneau le marque, pas seulement une couleur ;
- la position est arrondie à trois décimales, une centaine de mètres ;
- au-delà de 2 000 abeilles, les moins récentes ne sont plus dessinées ; les tiennes le sont toujours, et les chiffres comptent tout le monde ;
- « Temps de vol » : les étapes finies, et le vol en cours ;
- les abeilles à moins de 26 pixels forment un seul repère avec leur nombre. Le survol en nomme 5 ; un toucher, un clic ou Entrée ouvre la liste entière ;
- le bouton est une icône, entre le profil et le Carnet. Sur un écran de moins de 389 pixels de large, le profil s'efface tant que « Recentrer » est là (c'était 352) ;
  la carte aussi sous 352.

## Pas vérifié

Un vrai téléphone, un lecteur d'écran, Safari, Firefox, et la carte avec des milliers d'abeilles.
